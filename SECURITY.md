# Security

Haven Food is a static page: no logins, no database, no server-side code, and a Content Security
Policy that blocks every outside connection. The areas in scope are the page's input handling
(ZIP codes, numbers, saved picks in the browser) and the install scripts that read the USDA CSV files.

Report vulnerabilities privately with GitHub's **Report a vulnerability** button on the
**Security** tab of this repository, not in a public issue. Include what you found, how to reproduce
it, and the version (`VERSION`). Reports are answered as time permits. Reporters can be credited in the release
notes on request.

Only the latest release gets fixes.
