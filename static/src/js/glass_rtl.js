/** @odoo-module **/

// Core's contact kanban renders the phone as a bare <span> with no class, so
// there is no selector to hang a direction rule on. A number is a run of
// digits with a leading "+": digits are bidi-weak and "+" is neutral, so in an
// RTL paragraph the groups get reordered ("1084 212 1012 20+" instead of
// "+20 1012 212 1084"). Tagging just those spans with an isolated LTR run
// keeps the number readable without touching any other text.

const PHONE_RE = /^[+]?[\d][\d\s()\-./]{6,}$/;

function isRtl() {
    const el = document.body || document.documentElement;
    return getComputedStyle(el).direction === "rtl";
}

function tagPhones(root) {
    if (!isRtl()) {
        return;
    }
    for (const el of root.querySelectorAll(".o_kanban_record span, .o_kanban_record div")) {
        if (el.children.length || el.dataset.glassBidi) {
            continue;
        }
        const text = (el.textContent || "").trim();
        if (!PHONE_RE.test(text)) {
            continue;
        }
        el.dataset.glassBidi = "1";
        el.style.direction = "ltr";
        el.style.unicodeBidi = "isolate";
    }
}

let pending = false;
function schedule() {
    if (pending) {
        return;
    }
    pending = true;
    requestAnimationFrame(() => {
        pending = false;
        tagPhones(document.body);
    });
}

if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", schedule);
    new MutationObserver(schedule).observe(document.documentElement, {
        childList: true,
        subtree: true,
    });
    schedule();
}
