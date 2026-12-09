# -*- coding: utf-8 -*-
from odoo import fields, models


class ResUsers(models.Model):
    _inherit = "res.users"

    glass_theme_mode = fields.Selection(
        [("light", "Light"), ("dark", "Dark")],
        string="Backend colour scheme",
        default="light",
        help="Colour scheme of the backend. It can also be switched from the user menu.",
    )
    glass_accent_color = fields.Char(
        string="Backend accent colour",
        help="Personal accent colour of the backend theme. Leave empty to use the "
        "accent colour defined in the General Settings.",
    )
