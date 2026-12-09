# -*- coding: utf-8 -*-
from odoo import http
from odoo.http import request


class GlassUiController(http.Controller):
    @http.route("/odoo_glass_ui/set_theme", type="jsonrpc", auth="user")
    def set_theme(self, mode=None):
        """Remember the colour scheme chosen in the user menu.

        Stored on the user so that the choice follows the user to another
        browser; the browser also keeps a local copy so that the first paint
        already uses the right colours.
        """
        if mode not in ("light", "dark"):
            return False
        request.env.user.sudo().glass_theme_mode = mode
        return True
