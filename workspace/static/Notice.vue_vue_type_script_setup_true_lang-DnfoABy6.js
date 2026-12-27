import { ref as v, defineComponent as $, onMounted as U, watch as N, onBeforeUnmount as T, openBlock as m, createElementBlock as y, createElementVNode as w, createTextVNode as F, toDisplayString as C, createCommentVNode as B, normalizeClass as V, createBlock as D, unref as E, renderSlot as I, createVNode as R } from "vue";
import { api as d, loadByTagName as L } from "@wippy-fe/proxy";
import { Icon as x } from "@iconify/vue";
const p = "/api/v1/workspace/entries";
function S(e, s) {
  const o = e?.response?.data ?? e?.data;
  return typeof o?.error == "string" && o.error ? o.error : e instanceof Error ? e.message : s;
}
function Y() {
  const e = v([]), s = v("");
  async function o() {
    try {
      const { data: n } = await d.get(`${p}/types`);
      n.success && (e.value = n.types ?? []);
    } catch (n) {
      s.value = S(n, "failed to load types");
    }
  }
  async function u(n) {
    const t = n ? `${p}?parent_id=${encodeURIComponent(n)}` : p;
    try {
      const { data: a } = await d.get(t);
      if (!a.success) throw new Error(a.error || "Could not load this folder.");
      return a.entries ?? [];
    } catch (a) {
      throw new Error(S(a, "Could not load this folder."));
    }
  }
  async function i(n) {
    const { data: t } = await d.get(`${p}/${encodeURIComponent(n)}`);
    return t.success ? t.entry : null;
  }
  async function c(n) {
    const { data: t } = await d.get(`${p}/${encodeURIComponent(n)}/breadcrumbs`);
    return t.success ? t.breadcrumbs ?? [] : [];
  }
  async function k(n) {
    const { data: t } = await d.post(p, n);
    if (!t.success) throw new Error(t.error || "failed to create");
    return t.entry;
  }
  async function r(n, t) {
    const a = new FormData();
    a.append("file", n), a.append("metadata", JSON.stringify({ target_parent_id: t ?? "", filename: n.name }));
    const { data: f } = await d.post("/api/v1/uploads", a, { headers: { "Content-Type": "multipart/form-data" } }), A = f.uuid || f.upload_id || f.id || f.upload?.id;
    if (!A) throw new Error(f.error || "upload failed");
    return String(A);
  }
  async function b(n, t) {
    const { data: a } = await d.put(`${p}/${encodeURIComponent(n)}`, t);
    if (!a.success) throw new Error(a.error || "failed to update");
    return a.entry;
  }
  async function g(n) {
    const { data: t } = await d.post(
      "/api/v1/transfer/export",
      { component_ids: [n] },
      { responseType: "blob" }
    );
    return t;
  }
  async function _(n, t) {
    const { data: a } = await d.post(`${p}/${encodeURIComponent(n)}/move`, { parent_id: t ?? "" });
    if (!a.success) throw new Error(a.error || "failed to move");
  }
  async function l(n) {
    const { data: t } = await d.delete(`${p}/${encodeURIComponent(n)}`);
    if (!t.success) throw new Error(t.error || "failed to delete");
    return { in_progress: t.in_progress === !0, job_id: t.job_id };
  }
  async function h(n) {
    const t = await u(n);
    let a = t.length;
    for (const f of t)
      (f.type === "folder" || f.container) && (a += await h(f.id));
    return a;
  }
  return { types: e, error: s, loadTypes: o, list: u, get: i, breadcrumbs: c, create: k, uploadFile: r, update: b, move: _, remove: l, countDescendants: h, exportEntry: g };
}
const j = { class: "wc-iconfield" }, M = {
  key: 0,
  role: "status"
}, O = {
  key: 1,
  role: "alert"
}, Z = /* @__PURE__ */ $({
  __name: "IconField",
  props: {
    modelValue: {},
    fallback: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: s }) {
    const o = e, u = s, i = v(null), c = v(!1), k = v("");
    let r = null, b = 0;
    function g(l) {
      u("update:modelValue", String(l.detail || ""));
    }
    async function _() {
      const l = ++b, h = i.value;
      if (h) {
        if (c.value = !0, k.value = "", !customElements.get("wc-icon-picker"))
          try {
            await L("wc-icon-picker", { timeoutMs: 8e3 });
          } catch {
            l === b && (k.value = "Icon picker is unavailable."), l === b && (c.value = !1);
            return;
          }
        l !== b || i.value !== h || (r = document.createElement("wc-icon-picker"), r.setAttribute("value", o.modelValue || ""), o.fallback && r.setAttribute("fallback", o.fallback), r.addEventListener("select", g), h.replaceChildren(r), c.value = !1);
      }
    }
    return U(() => {
      _();
    }), N(() => o.modelValue, (l) => {
      r && r.getAttribute("value") !== l && r.setAttribute("value", l || "");
    }), N(() => o.fallback, (l) => {
      r && (l ? r.setAttribute("fallback", l) : r.removeAttribute("fallback"));
    }), T(() => {
      b += 1, r && r.removeEventListener("select", g), r = null;
    }), (l, h) => (m(), y("div", j, [
      w("div", {
        ref_key: "host",
        ref: i
      }, null, 512),
      c.value ? (m(), y("span", M, "Loading icon picker…")) : k.value ? (m(), y("span", O, [
        F(C(k.value) + " ", 1),
        w("button", {
          type: "button",
          onClick: _
        }, "Retry")
      ])) : B("", !0)
    ]));
  }
}), P = ["type", "disabled"], z = {
  key: 0,
  class: "km-spin",
  "aria-hidden": "true"
}, ee = /* @__PURE__ */ $({
  __name: "Button",
  props: {
    icon: {},
    variant: { default: "primary" },
    type: { default: "button" },
    loading: { type: Boolean },
    disabled: { type: Boolean },
    small: { type: Boolean }
  },
  emits: ["click"],
  setup(e, { emit: s }) {
    const o = s;
    return (u, i) => (m(), y("button", {
      type: e.type,
      class: V(["km-btn", [`km-btn-${e.variant}`, e.small && "sm"]]),
      disabled: e.disabled || e.loading,
      onClick: i[0] || (i[0] = (c) => o("click"))
    }, [
      e.loading ? (m(), y("span", z)) : e.icon ? (m(), D(E(x), {
        key: 1,
        icon: e.icon,
        "aria-hidden": "true"
      }, null, 8, ["icon"])) : B("", !0),
      I(u.$slots, "default")
    ], 10, P));
  }
}), G = { class: "km-field" }, J = { class: "km-field-label" }, W = {
  key: 0,
  class: "km-field-help"
}, te = /* @__PURE__ */ $({
  __name: "FormField",
  props: {
    label: {},
    help: {}
  },
  setup(e) {
    return (s, o) => (m(), y("label", G, [
      w("span", J, C(e.label), 1),
      I(s.$slots, "default"),
      e.help ? (m(), y("small", W, C(e.help), 1)) : B("", !0)
    ]));
  }
}), q = ["type", "value", "placeholder", "readonly", "disabled", "autocomplete", "min", "max", "step"], ne = /* @__PURE__ */ $({
  __name: "TextInput",
  props: {
    modelValue: {},
    type: { default: "text" },
    placeholder: {},
    readonly: { type: Boolean },
    disabled: { type: Boolean },
    autocomplete: {},
    min: {},
    max: {},
    step: {},
    mono: { type: Boolean }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: s }) {
    const o = s;
    function u(i) {
      const c = i.target;
      o("update:modelValue", c.value);
    }
    return (i, c) => (m(), y("input", {
      class: V(["km-input", e.mono && "mono"]),
      type: e.type,
      value: e.modelValue,
      placeholder: e.placeholder,
      readonly: e.readonly,
      disabled: e.disabled,
      autocomplete: e.autocomplete,
      min: e.min,
      max: e.max,
      step: e.step,
      onInput: u
    }, null, 42, q));
  }
}), H = { class: "km-notice-text" }, ae = /* @__PURE__ */ $({
  __name: "Notice",
  props: {
    tone: { default: "info" }
  },
  emits: ["dismiss"],
  setup(e, { emit: s }) {
    const o = s;
    return (u, i) => (m(), y("div", {
      class: V(["km-notice", `t-${e.tone}`]),
      role: "status"
    }, [
      R(E(x), {
        icon: e.tone === "error" ? "tabler:alert-triangle" : "tabler:info-circle",
        "aria-hidden": "true"
      }, null, 8, ["icon"]),
      w("span", H, [
        I(u.$slots, "default")
      ]),
      w("button", {
        class: "km-notice-x",
        "aria-label": "Dismiss",
        onClick: i[0] || (i[0] = (c) => o("dismiss"))
      }, [
        R(E(x), {
          icon: "tabler:x",
          "aria-hidden": "true"
        })
      ])
    ], 2));
  }
});
export {
  te as _,
  Z as a,
  ne as b,
  ae as c,
  ee as d,
  Y as u
};
//# sourceMappingURL=Notice.vue_vue_type_script_setup_true_lang-DnfoABy6.js.map
