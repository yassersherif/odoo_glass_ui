# -*- coding: utf-8 -*-
{
    "name": "Glass UI Backend Theme",
    "summary": "A clean glass-style backend for Odoo 19: app rail, collapsible menu sidebar, light and dark modes, configurable accent colour, full RTL support.",
    "description": """
Glass UI Backend Theme
======================

A backend theme for Odoo 19 Community that gives the web client a modern,
soft-glass look:

* a slim left app rail with the installed applications;
* a collapsible sidebar showing the menus of the current app, with search;
* light mode by default and a dark mode, switchable from the user menu and
  remembered per user;
* a configurable accent colour (Settings > General Settings, or per user in
  the user form);
* correct behaviour in right-to-left languages (Arabic, Hebrew).

No external dependency: everything is implemented against Odoo 19's own web
client services and components.
""",
    "version": "19.0.1.0.0",
    "category": "Themes/Backend",
    "license": "LGPL-3",
    "author": "yasser sherif",
    "depends": ["web", "base_setup"],
    "data": [
        "views/res_config_settings_views.xml",
        "views/res_users_views.xml",
    ],
    "assets": {
        "web.assets_backend": [
            "odoo_glass_ui/static/src/scss/glass_tokens.scss",
            "odoo_glass_ui/static/src/scss/glass_layout.scss",
            "odoo_glass_ui/static/src/scss/glass_sidebar.scss",
            "odoo_glass_ui/static/src/scss/glass_components.scss",
            "odoo_glass_ui/static/src/scss/glass_dark.scss",
            "odoo_glass_ui/static/src/js/*.js",
            "odoo_glass_ui/static/src/xml/*.xml",
        ],
    },
    "uninstall_hook": "uninstall_hook",
    "installable": True,
    "application": False,
    "auto_install": False,
}
