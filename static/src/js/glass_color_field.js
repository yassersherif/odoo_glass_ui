/** @odoo-module **/

import { Component } from "@odoo/owl";
import { registry } from "@web/core/registry";
import { standardFieldProps } from "@web/views/fields/standard_field_props";

/**
 * Small colour field: a native colour swatch next to a free text input, used
 * for the accent colour in the settings and in the user preferences.
 */
export class GlassColorField extends Component {
    static template = "odoo_glass_ui.GlassColorField";
    static props = {
        ...standardFieldProps,
        placeholder: { type: String, optional: true },
    };

    get value() {
        return this.props.record.data[this.props.name] || "";
    }

    get swatchValue() {
        const value = this.value.trim();
        return /^#[0-9a-fA-F]{6}$/.test(value) ? value : "#6b2f7f";
    }

    update(value) {
        if (this.props.readonly) {
            return;
        }
        this.props.record.update({ [this.props.name]: value });
    }

    onSwatchInput(ev) {
        this.update(ev.target.value);
    }

    onTextInput(ev) {
        this.update(ev.target.value.trim());
    }
}

export const glassColorField = {
    component: GlassColorField,
    displayName: "Colour",
    supportedTypes: ["char"],
    extractProps: ({ attrs }) => ({ placeholder: attrs.placeholder }),
};

registry.category("fields").add("glass_color", glassColorField);
