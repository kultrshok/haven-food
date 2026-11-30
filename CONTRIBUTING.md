# Contributing

Thanks for helping. Haven Food lives or dies on getting the facts right, so the rules are strict.

## Facts and plants

- **One fact, one source.** Every plant, number, date and warning cites where it came from.
- **Primary sources only:** university Extension services, USDA, NIH, state agriculture departments,
  the Xerces Society. Not blogs, forums, nurseries or "everyone knows".
- **Don't add a plant because it sounds right.** Find the Extension page that recommends it for that region first.
- **No doses, ever,** in the medicine cabinet. Uses, evidence and cautions only.
- **Metric first,** imperial in parentheses: 1.2 × 2.4 m (4 × 8 ft); °C (°F).

Spotted a wrong fact or a dead link? Open a **Wrong fact or source** issue with the region, the plant
or card, and the source that says otherwise.

## Code

- Open an issue before a big change, so we can agree on the shape first.
- Comments go on their own line, never at the end of a line of code. Tabs for indentation.
  Descriptive names in the language's normal casing (camelCase in JavaScript).
- Everything that comes from a person, the browser's storage or a CSV gets validated and escaped.
  Data never goes into `innerHTML` without `esc()`.
- Test by opening `www/index.html` and by serving it (`python3 -m http.server` in `www/`), in Firefox
  and Chrome, and at phone width (390 px) with no sideways scrolling.
- `ai-readme.md` has the deeper rules and the region-routing details.

By contributing you agree that your contribution is released under the MIT License.
