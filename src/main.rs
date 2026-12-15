use std::{env, net::SocketAddr, path::PathBuf};

use axum::{
    Router,
    extract::OriginalUri,
    http::{HeaderName, HeaderValue},
    response::Redirect,
    routing::get,
};
use tower_http::{
    services::{ServeDir, ServeFile},
    set_header::SetResponseHeaderLayer,
};

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let address: SocketAddr = env::var("WEAVATRIX_BIND")
        .unwrap_or_else(|_| "127.0.0.1:18943".into())
        .parse()?;
    let site = PathBuf::from(env::var_os("WEAVATRIX_DIST").unwrap_or_else(|| "dist".into()));
    if !site.join("index.html").is_file() {
        return Err(format!(
            "Build the website first. No index.html in {}",
            site.display()
        )
        .into());
    }

    let mut app = Router::new().route("/healthz", get(|| async { "ok\n" }));
    for line in include_str!("../deploy/redirects.tsv").lines() {
        let (old, new) = line
            .split_once('\t')
            .expect("a path and a redirect destination");
        for path in [old.to_owned(), format!("{old}/")] {
            app = app.route(
                &path,
                get(move |OriginalUri(uri): OriginalUri| async move {
                    if let Some(query) = uri.query().filter(|_| new.starts_with('/')) {
                        let (target, anchor) = new.split_once('#').unwrap_or((new, ""));
                        let anchor = if anchor.is_empty() {
                            String::new()
                        } else {
                            format!("#{anchor}")
                        };
                        Redirect::permanent(&format!("{target}?{query}{anchor}"))
                    } else {
                        Redirect::permanent(new)
                    }
                }),
            );
        }
    }
    if let Some(preview) = env::var_os("WEAVATRIX_PREVIEW_DIST") {
        let preview = PathBuf::from(preview);
        app = app
            .route_service("/weavatrix/", ServeFile::new(preview.join("index.html")))
            .nest("/weavatrix", pages(&preview));
    }

    let app = app
        .merge(pages(&site))
        .layer(SetResponseHeaderLayer::if_not_present(
            HeaderName::from_static("x-content-type-options"),
            HeaderValue::from_static("nosniff"),
        ));
    let listener = tokio::net::TcpListener::bind(address).await?;
    eprintln!("Weavatrix listening on {address}");
    axum::serve(listener, app)
        .with_graceful_shutdown(async {
            let _ = tokio::signal::ctrl_c().await;
        })
        .await?;
    Ok(())
}

fn pages(directory: &std::path::Path) -> Router {
    let routes = [
        "/rust",
        "/refactor",
        "/hetero",
        "/cortex",
        "/blog",
        "/apps",
        "/desktop",
        "/ios",
        "/libraries",
        "/license",
        "/privacy",
        "/security",
    ];
    let mut router = Router::new();
    for route in routes {
        router = router.route_service(
            route,
            ServeFile::new(directory.join(&route[1..]).join("index.html")),
        );
    }
    if let Ok(articles) = std::fs::read_dir(directory.join("blog")) {
        for article in articles.flatten() {
            let name = article.file_name();
            let Some(slug) = name.to_str() else { continue };
            let index = article.path().join("index.html");
            if index.is_file()
                && slug
                    .bytes()
                    .all(|byte| byte.is_ascii_lowercase() || byte == b'-')
            {
                router = router.route_service(&format!("/blog/{slug}"), ServeFile::new(index));
            }
        }
    }
    router.fallback_service(
        ServeDir::new(directory).not_found_service(ServeFile::new(directory.join("404.html"))),
    )
}
