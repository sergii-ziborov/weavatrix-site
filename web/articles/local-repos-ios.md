## Begin with a checkout the app owns

The native iPhone and iPad repository graph appeared in September 2026 under the RepoLens repository name. Its purpose was straightforward. A developer could open a codebase on the device and explore its structure without keeping an analysis session running elsewhere. The current implementation makes the distinction between connecting to a Git host and analyzing a repository explicit. The link establishes the source of the checkout. The analysis runs against files stored in the app on the phone or tablet.

That division changes the experience of browsing code on a mobile device. After a successful checkout and graph build, the app can open the stored graph and point the user to local source when available. The app can display files, packages and symbols without waiting for a remote indexing service. A clone needs network access to the chosen host. Once the desired files are present, local browsing and analysis do not require that host to stay reachable. This is particularly useful when a commute or travel connection makes repeated remote fetches inconvenient.

A repository URL is different from a ZIP archive. A real Git clone leaves a working tree and Git metadata, including a commit that identifies the source snapshot. A direct archive import gives you the files included by the exporter and may omit that history. An imported graph provides an even smaller input, which can be enough to explore a topology without the source files. The app can use all these inputs, but the available source operations and the confidence about their revision vary. The library view should make each item's origin legible.

### Paste a precise URL

Start with a repository HTTPS URL from a host you already use. For a public project, a link to the repository is usually sufficient. For private GitHub repositories, use the app's supported GitHub connection or token flow and keep the credentials in Keychain. The clone path scopes GitHub credentials to the GitHub origin. Other repositories need the access modes supported by the app and host. Avoid credentials embedded in pasted URLs because they can be retained by shell history, screenshots or clipboard managers even if the client rejects them.

If you give the app a supported branch link, the branch identifies the checkout you intend to analyze. Otherwise the remote's default branch is the usual selection. Record the commit after the clone, because a branch can advance between two visits. Be precise in a report about whether you are browsing the head of a branch as of the checkout or a particular commit. This distinction matters when two developers compare the same method's source on different dates.

The current Git workflow uses a shallow HTTPS clone. This fetches the starting snapshot without requiring the entire repository history on the phone. That is a reasonable trade-off for current-source navigation on a constrained device. A question about when a declaration first appeared may require more history than the shallow checkout holds. A question about current callers can still be answered well if the needed source and the analysis features are present. Treat sparse history as a boundary of the input rather than as evidence that older changes did not occur.

### Keep the graph stage separate from the network stage

Reading repository metadata, cloning and indexing are three tasks that can fail independently. Metadata discovery may fail because the service is unreachable or the account lacks access. Cloning may fail because a branch is missing, the connection is interrupted or the remote cannot provide the object data. Indexing may fail because the checkout contains no supported files or because a local resource limit is reached. Show the active stage so the user can choose a recovery action that fits what happened.

For example, a credentials error should lead to account or token review. An invalid branch URL should lead to checking the branch name. A successful clone with an indexing error should let a developer distinguish the stored source from the missing graph. A working on-device index may still provide partial coverage when generated files, optional dependencies or language-specific structure are not available in the checkout. Communicating the input and the output separately makes such a result easier to repair.

<!-- figure -->

## What happens after the source is local

The Swift app calls into a linked Weavatrix Rust engine for analysis. This is a regular native application integration. The networking used to obtain the repository is handled separately from the engine, and the analysis runs on the device. A linked engine can produce typed data for the Swift interface. The app aligns source identifiers with paths it can open within its storage, then presents a graph and summary statistics. This lets someone inspect the data without needing to interpret the raw engine payload.

Do not assume every visual relationship in the graph has the same strength. A package containing a file is a different fact from a reference between functions. A module view can combine many file edges into a summary. Use the overview to locate candidate components, then open an individual node to see its source path and related evidence. A code graph viewed on a phone has less screen area than a workstation editor, which makes this movement between overview and detail especially important.

The app can also show information such as the distribution of languages, connections among modules or potential hubs. A large node can indicate that many relationships meet at one place. It can also be a natural entry point with legitimate responsibility. Use the summary to decide where to read and whether a component deserves review. A graph impression is useful when it points to evidence. It is weaker when the visual size alone is used to judge a component without reading its callers or the repository's architecture documentation.

### Explore one question at a time

A good first investigation is “where is the main entry point for this feature.” Open a known repository, search its graph for the relevant symbol or module, and inspect the selected node. Open the available source excerpt to read context and follow the closest important edge. On a phone, a short sequence of precise questions usually works better than exploring every node and every layout mode at once. Save the file and relevant line when you find the code you will need later.

For a small bug investigation, locate the public entry point and the function that contains the behavior. Check whether the graph includes a relationship from one to the other. If the link depends on a route table, registration or runtime dispatch, inspect that source directly where possible. A code graph can show static evidence that supports a claim, and the absence of an edge may indicate limited coverage. Keep that distinction visible if you share the conclusion with a teammate.

A simple handoff after mobile browsing might include the repository revision, the file you inspected and a line range or symbol name. Add the next test or additional checkout needed to finish verification. The app gives you a practical way to browse a repository away from the workstation. A later coding session can pick up the source question using the same commit, rather than trying to reconstruct it from a screenshot of a graph with no path or revision attached.

### Account for the constraints of mobile storage

A large repository can need more disk and memory than its compressed download suggests. Files are expanded into a working tree, Git objects use extra space, and the graph may have additional representations for persistence and visualization. A shallow clone reduces history. It does not make a repository with thousands of large tracked files small. Choose a representative checkout for first use and pay attention to available device storage before cloning several projects at once.

Clean up temporary or incomplete work when a clone fails. The implementation can use an incoming directory for a new attempt. After cloning and analysis succeed, write the graph and update the catalog. Only replace an existing library entry after that catalog write succeeds. If the connection fails in the middle of a new checkout, the old entry remains an ordinary working repository. This order is more useful than clearing a prior copy before a retry, particularly when the phone cannot preserve a reliable network connection for the full job.

The device app records local source and graph as distinct assets. When a user deletes a catalog entry, the app's own copy of the code and graph are removed. Remote Git repositories are outside that local deletion. An imported graph may have no local file data to remove. An app operator should also distinguish a user-visible deletion from the operating system's handling of backup, files and Keychain entries. Review the actual app privacy statement and the device settings for these details.

<!-- figure -->

## Make the trust boundary visible

A Git host receives network requests related to browsing and cloning. Private GitHub requests use credentials provided to that service. The app can store the credential in Keychain and should avoid using it beyond the intended host and purpose. Local analysis reads the files on the device. A screen that displays the repository origin, the checkout and the graph together should still let the user understand which of those actions touched the network. This matters when repository contents cannot be sent to an unrelated service.

The clone implementation disables checkout filters and turns off repository symlink checkout for this workflow. The graph viewer works on the local files collected by the app. The app should not treat every file as content to execute. Inspecting code in a checkout and running its build or dependencies are separate actions with different prerequisites. A locally processed repository may still contain arbitrary data that requires careful handling by parsers and preview components. Keep imported file handling scoped to app storage.

An authenticated source connection does not grant new rights in the remote project. A collaborator can clone only repositories they are allowed to access. A local graph may retain information after the remote access changes, because the app has previously acquired the source data. Device owners should manage local copies according to their project's policies. Removing an account from the app and deleting a local repository are different operations. Preserve that distinction in product language so users know what action they performed.

### Verify the real checkout rather than just a success label

A simulator check used a small public GitHub repository. The test requested the normal clone workflow, confirmed that the local tree held a Git HEAD and the known README file, and used the graph builder to confirm that a graph with nodes could be produced from those files. It checked more than a visually successful status. A download-and-unzip implementation could have provided the README without establishing the Git metadata required by the checkout contract. Checking both made the mechanism visible.

The simulator also ran through parsing and local engine tests. An unsigned device build verified compatibility with the device compilation target. Those are useful checks for a source change. They do not by themselves install a release on a physical iPhone or qualify all private-host configurations. To test a team deployment, run the same workflow under the account and network conditions expected in ordinary use. Use a tiny public repo and then a permitted private fixture. Confirm the app can reopen the local graph and source with the network unavailable.

Check a stale or failed retry as well. Clone a repository successfully, then try a branch that does not exist or use an unavailable network against a replacement. Confirm the existing catalog entry still opens. Try adding two repositories with the same name from different owners or hosts. The interface should select the right item based on repository identity. These cases reveal mistakes in catalog keys and state management that a single successful clone cannot catch.

<!-- figure -->

## Decide when mobile browsing is the right entry point

On-device browsing makes sense when you want to orient yourself, check a source relationship or take a code review question back to the workstation. It is less convenient for tasks that expect an entire development toolchain, test runner, private dependencies and several worktrees. The mobile product's value is in the source and evidence it can hold locally. A developer can ask a narrower question and preserve the answer as a path and commit for later investigation.

A local import is useful when cloning directly is unavailable. A ZIP of a known working tree can provide the files needed for analysis. Record who supplied it and whether the revision is known. A graph import can be useful when you only want to share topology or browse an exported graph. Check whether the export includes the paths and source evidence you care about. Opening an import and expecting the same history operations as in a Git checkout can lead to confusion.

For a team trying the app, start with one representative repository small enough to fit comfortably on the device. Choose a known symbol and a known caller. Compare the app's view to the source checked out on a workstation at the same commit. Then check one unsupported or dynamic case to see how the interface communicates an incomplete result. From there, try the larger project only if the first case meets your needs and you understand how data is stored.

A sensible review note from a phone is short. Include the exact branch and commit, the source path, the graph relationship or excerpt, and what still needs execution or checking. The person reviewing your note on a workstation can open the same file and reproduce the paths you followed. A data-rich interface helps when it reduces that handoff cost. Saving every graph image is less useful than recording the two calls or policies that actually informed your decision.

### Track the version of the companion application

The mobile companion has its own release, repository terms and installation path. The Weavatrix Rust engine it links has its own MIT license. Consult the app repository for the terms that apply to the Swift client and its distribution. A phone build can package a particular engine version and feature set. Do not assume it exposes all desktop MCP operations or that a new engine release has already been bundled into the app.

Consult the [RepoLens repository and privacy notes](https://github.com/sergii-ziborov/RepoLens) for the current app and its source boundary. The [Weavatrix Rust page](/rust) explains the shared engine separately. An on-device code graph is valuable when the source and revision stay close to what the visualization claims. A true clone preserves the identity of the input. A locally linked engine makes the graph available where the developer is already looking at it.

### Review the stored revision before comparing a result

A mobile library is often opened days after the initial checkout. Before sharing a graph finding with someone on the latest branch, read the stored commit and compare it to the source they are using. If they changed a file after your checkout, your graph can still describe the earlier state correctly. Clone the intended branch again or ask them to open the recorded commit. This small check avoids disputes about whether a declaration disappeared in the analyzer or was simply moved by an intervening change.

If the graph came from a file import, label its revision as unknown when the exporter did not record one. A repository name in an uploaded graph is useful context and still does not identify a unique source snapshot. For iterative review, retain the exact source provenance as close as possible to the graph. You can then tell which insights are durable observations and which require another analysis on the current checkout.
