# -*- coding: utf-8 -*-
from odoo import fields, models

from .ir_http import ACCENT_PARAM, DEFAULT_ACCENT


class ResConfigSettings(models.TransientModel):
    _inherit = "res.config.settings"

    glass_accent_color = fields.Char(
        string="Accent colour",
        config_parameter=ACCENT_PARAM,
        default=DEFAULT_ACCENT,
        help="Accent colour used by the backend theme (buttons, links, active "
        "menu entries, highlights). Hex notation, e.g. #6B2F7F.",
    )
