/** @odoo-module **/

import { browser } from "@web/core/browser/browser";
import { registry } from "@web/core/registry";
import { rpc } from "@web/core/network/rpc";
import { session } from "@web/session";

const MODE_KEY = "glass_theme_mode";
const DEFAULT_ACCENT = "#6b2f7f";
let currentAccent = DEFAULT_ACCENT;

/** Mix a hex colour towards white; used for accent text on dark surfaces. */
function lighten(hex, amount) {
    const clean = (hex || "").replace("#", "");
    if (clean.length !== 6) {
        return hex;
    }
    const n = parseInt(clean, 16);
    const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) =>
        Math.round(v + (255 - v) * amount)
    );
    return "#" + ch.map((v) => v.toString(16).padStart(2, "0")).join("");
}

function applyAccentText() {
    const dark = document.documentElement.getAttribute("data-glass-theme") === "dark";
    document.documentElement.style.setProperty(
        "--glass-accent-text",
        dark ? lighten(currentAccent, 0.46) : currentAccent
    );
}

/**
 * Applies a colour scheme to the document. The choice is kept in the browser
 * (so that the very first paint is already correct) and mirrored in a cookie
 * Odoo itself reads for colour-scheme aware widgets (graphs, ace editor...).
 */
export function applyThemeMode(mode) {
    const dark = mode === "dark";
    const root = document.documentElement;
    root.setAttribute("data-glass-theme", dark ? "dark" : "light");
    root.style.colorScheme = dark ? "dark" : "light";
    document.cookie = `color_scheme=${dark ? "dark" : "light"}; path=/; max-age=31536000; samesite=lax`;
    applyAccentText();
}

export function applyAccent(color) {
    const root = document.documentElement;
    currentAccent = color || DEFAULT_ACCENT;
    root.style.setProperty("--glass-accent", color);
    // Bootstrap derives link and primary colours from an "r, g, b" triplet.
    const hex = (color || "").replace("#", "");
    if (hex.length === 6) {
        const n = parseInt(hex, 16);
        root.style.setProperty("--glass-accent-rgb", `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`);
    }
    applyAccentText();
}

// Run as soon as the bundle is loaded: before the web client is mounted, so
// the user never sees a flash of the wrong colour scheme.
applyThemeMode(browser.localStorage.getItem(MODE_KEY) || "light");

export const glassThemeService = {
    dependencies: [],
    start(env) {
        let mode = browser.localStorage.getItem(MODE_KEY) || session.glass_theme_mode || "light";
        applyThemeMode(mode);
        applyAccent(session.glass_accent || DEFAULT_ACCENT);

        const service = {
            get mode() {
                return mode;
            },
            get isDark() {
                return mode === "dark";
            },
            setMode(value) {
                mode = value === "dark" ? "dark" : "light";
                browser.localStorage.setItem(MODE_KEY, mode);
                applyThemeMode(mode);
                env.bus.trigger("GLASS-THEME:CHANGED");
                rpc("/odoo_glass_ui/set_theme", { mode }).catch(() => {
                    // The browser keeps the choice; failing to store it on the
                    // user is not worth interrupting the user for.
                });
            },
            toggle() {
                service.setMode(service.isDark ? "light" : "dark");
            },
            setAccent(color) {
                if (color) {
                    applyAccent(color);
                }
            },
        };
        return service;
    },
};

registry.category("services").add("glass_theme", glassThemeService);
