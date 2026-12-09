# -*- coding: utf-8 -*-
from . import models
from . import controllers


def uninstall_hook(env):
    """Remove the theme's global settings on uninstall.

    Odoo drops the module's records by itself, but a plain ir.config_parameter
    written through set_param() is not tied to the module, so it would survive
    the uninstall and linger in a backend that no longer has the theme.
    """
    env["ir.config_parameter"].sudo().search(
        [("key", "=like", "odoo_glass_ui.%")]
    ).unlink()
