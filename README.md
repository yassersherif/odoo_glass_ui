# Glass UI Backend Theme (Odoo 19)

A backend theme for Odoo 19 Community: soft glass surfaces, a slim app rail, a
collapsible menu sidebar with search, light and dark modes, a configurable
accent colour, and full RTL support.

## Install

1. Copy the `odoo_glass_ui` folder into your Odoo addons path.
2. Restart the Odoo service.
3. Apps > Update Apps List, then install **Glass UI Backend Theme**.

No extra Python package, no OCA module: it depends on `web` and `base_setup`
only.

## Features

* **App rail** on the inline-start side with every installed app; the current
  app is highlighted.
* **Menu panel** for the current app, with a search field that filters the whole
  menu tree and shows the parent path of each result. Collapse it with the
  arrow at the bottom of the rail; the choice is remembered in the browser.
* **All apps view**: the grid button at the top of the rail lists every app.
* **Light and dark mode**: user menu (avatar) > *Dark mode*. The choice is
  stored per user and re-applied before the first paint.
* **Accent colour**: Settings > General Settings > Backend Theme. Users can
  override it in their own preferences (Preferences tab of the user form).
  Reload the page after changing the company colour.
* **RTL**: the whole layout is built on logical properties, so the rail and the
  panel move to the right side in Arabic/Hebrew and the icons are not mirrored.

## Technical notes

* The sidebar is registered in the `main_components` registry, so the DOM of
  the web client is not restructured: every core view keeps its own scrolling,
  sticky headers and drag & drop.
* The colour scheme is a `data-glass-theme` attribute on `<html>`, driven by
  CSS custom properties; nothing is recompiled when the user switches.
* Only three Python additions: a user preference (`glass_theme_mode`,
  `glass_accent_color`), a settings field (`glass_accent_color`, stored as a
  system parameter) and a small session-info / controller pair to expose the
  accent and store the chosen colour scheme.
* No core view or business field is modified.

## License

LGPL-3.
