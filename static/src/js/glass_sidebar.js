/** @odoo-module **/

import { Component, onWillDestroy, useEffect, useState } from "@odoo/owl";
import { browser } from "@web/core/browser/browser";
import { router, routerBus } from "@web/core/browser/router";
import { registry } from "@web/core/registry";
import { useBus, useService } from "@web/core/utils/hooks";
import { _t } from "@web/core/l10n/translation";

const COLLAPSED_KEY = "glass_sidebar_collapsed";

/**
 * App rail + menu panel of the Glass UI backend theme.
 *
 * The component is mounted through the "main_components" registry, so it does
 * not alter the web client DOM structure: it is a fixed panel next to the
 * action manager, which keeps its own scrolling and layout untouched.
 */
export class GlassSidebar extends Component {
    static template = "odoo_glass_ui.Sidebar";
    static props = {};

    setup() {
        this.menuService = useService("menu");
        this.actionService = useService("action");
        this.ui = useState(useService("ui"));
        this.state = useState({
            collapsed: browser.localStorage.getItem(COLLAPSED_KEY) === "1",
            appsMode: false,
            search: "",
        });

        // Set the layout attribute before the first paint of the web client.
        this._syncRootAttribute();

        const rerender = () => this.render();
        this.env.bus.addEventListener("MENUS:APP-CHANGED", rerender);
        onWillDestroy(() => this.env.bus.removeEventListener("MENUS:APP-CHANGED", rerender));
        useBus(routerBus, "ROUTE_CHANGE", rerender);
        useEffect(
            () => this._syncRootAttribute(),
            () => [this.state.collapsed]
        );
    }

    _syncRootAttribute() {
        document.documentElement.setAttribute(
            "data-glass-sidebar",
            this.state.collapsed ? "collapsed" : "expanded"
        );
    }

    // ------------------------------------------------------------------ data
    get apps() {
        return this.menuService.getApps();
    }

    get currentApp() {
        return this.menuService.getCurrentApp();
    }

    get isAppsMode() {
        return this.state.appsMode || !this.currentApp;
    }

    get panelTitle() {
        if (this.isAppsMode || !this.currentApp) {
            return _t("Apps");
        }
        return this.currentApp.name;
    }

    get panelIcon() {
        return this.isAppsMode ? false : this.currentApp && this.currentApp.webIconData;
    }

    get searchPlaceholder() {
        return this.isAppsMode ? _t("Search apps...") : _t("Search menu...");
    }

    get appSections() {
        const app = this.currentApp;
        if (!app) {
            return [];
        }
        return this.menuService.getMenuAsTree(app.id).childrenTree || [];
    }

    get searchResults() {
        const query = this.state.search.trim().toLowerCase();
        if (!query) {
            return [];
        }
        if (this.isAppsMode) {
            return this.apps
                .filter((app) => app.name.toLowerCase().includes(query))
                .map((app) => ({ item: app, path: "" }));
        }
        const results = [];
        const walk = (items, parents) => {
            for (const item of items) {
                if (item.actionID && item.name.toLowerCase().includes(query)) {
                    results.push({ item, path: parents.join(" / ") });
                }
                if (item.childrenTree && item.childrenTree.length) {
                    walk(item.childrenTree, [...parents, item.name]);
                }
            }
        };
        walk(this.appSections, []);
        return results;
    }

    // --------------------------------------------------------------- helpers
    isCurrentApp(app) {
        return Boolean(this.currentApp && this.currentApp.id === app.id);
    }

    isActive(menu) {
        const controller = this.actionService.currentController;
        const action = controller && controller.action;
        const current = action ? action.path || action.id : router.current.action;
        if (!current) {
            return false;
        }
        return menu.actionID === current || menu.actionPath === current;
    }

    // ---------------------------------------------------------------- events
    toggleCollapsed() {
        this.state.collapsed = !this.state.collapsed;
        browser.localStorage.setItem(COLLAPSED_KEY, this.state.collapsed ? "1" : "0");
    }

    toggleApps() {
        this.state.appsMode = !this.state.appsMode;
        this.state.search = "";
    }

    onSearchInput(ev) {
        this.state.search = ev.target.value;
    }

    clearSearch() {
        this.state.search = "";
    }

    async onAppClick(app) {
        this.state.appsMode = false;
        this.state.search = "";
        if (this.isCurrentApp(app)) {
            return;
        }
        await this.menuService.selectMenu(app);
    }

    async onMenuClick(menu) {
        if (!menu.actionID) {
            return;
        }
        this.state.search = "";
        await this.menuService.selectMenu(menu);
    }
}

registry.category("main_components").add("odoo_glass_ui.sidebar", {
    Component: GlassSidebar,
});
