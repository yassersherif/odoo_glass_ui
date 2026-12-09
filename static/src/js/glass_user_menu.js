/** @odoo-module **/

import { registry } from "@web/core/registry";
import { _t } from "@web/core/l10n/translation";

/**
 * Adds the light / dark switch to the user menu.
 */
function themeSwitchItem(env) {
    const theme = env.services.glass_theme;
    return {
        type: "switch",
        id: "glass_theme_switch",
        description: _t("Dark mode"),
        isChecked: theme.isDark,
        callback: () => theme.toggle(),
        sequence: 12,
    };
}

registry.category("user_menuitems").add("glass_theme_switch", themeSwitchItem);
