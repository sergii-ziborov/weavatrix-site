use std::{env, net::SocketAddr, path::PathBuf};

use axum::{
    Router,
    http::{HeaderName, HeaderValue, StatusCode},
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
    for (old, new) in [
        ("/products", "/#products"),
        ("/ecosystem", "/#products"),
        ("/weavatrix-rust", "/rust"),
        ("/cortex-loom", "/cortex"),
        ("/blog.html", "/blog"),
        ("/index.html", "/"),
    ] {
        app = app.route(old, get(move || async move { Redirect::permanent(new) }));
    }
    for removed in [
        "/seo",
        "/md",
        "/online",
        "/settings",
        "/n8n",
        "/dify",
        "/parsers",
    ] {
        app = app.route(removed, get(|| async { StatusCode::GONE }));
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
    router.fallback_service(
        ServeDir::new(directory).not_found_service(ServeFile::new(directory.join("404.html"))),
    )
}
