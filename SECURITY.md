# Security

Haven Food is a static page: no logins, no database, no server-side code, and a Content Security
Policy that blocks every outside connection. The parts worth a look are the page's input handling
(ZIP codes, numbers, saved picks in the browser) and the install scripts that read the USDA CSV files.

**Found something?** Please report it privately with GitHub's **Report a vulnerability** button on the
**Security** tab of this repository, not in a public issue. Include what you found, how to reproduce
it, and the version (`VERSION`). You'll get a reply as soon as I can manage, and credit in the release
notes if you'd like it.

Only the latest release gets fixes.
