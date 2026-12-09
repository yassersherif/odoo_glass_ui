# -*- coding: utf-8 -*-
from odoo import models

DEFAULT_ACCENT = "#6B2F7F"
ACCENT_PARAM = "odoo_glass_ui.accent_color"


class IrHttp(models.AbstractModel):
    _inherit = "ir.http"

    def session_info(self):
        """Expose the theme preferences to the web client.

        The accent colour and the colour scheme are needed as soon as the web
        client boots (the accent has to be known before the first paint, and
        the colour scheme is used to restore the user's choice on a new
        device), so they travel with the session information.
        """
        info = super().session_info()
        user = self.env.user
        accent = (
            user.sudo().glass_accent_color
            or self.env["ir.config_parameter"].sudo().get_param(ACCENT_PARAM, DEFAULT_ACCENT)
            or DEFAULT_ACCENT
        )
        info["glass_accent"] = accent
        info["glass_theme_mode"] = user.sudo().glass_theme_mode or "light"
        return info
