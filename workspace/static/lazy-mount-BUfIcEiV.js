import { u as ue, a as de, s as ce, B as on, b as Pn, c as be, d as rn, f as Mt, R as pe, P as ve } from "./wc-runtime-B0OetHdg.js";
import { defineComponent as Z, openBlock as a, createElementBlock as b, normalizeClass as q, createBlock as z, unref as s, createVNode as f, createElementVNode as i, createCommentVNode as h, renderSlot as st, toDisplayString as $, withCtx as P, createTextVNode as x, ref as C, onMounted as Lt, watch as bt, onBeforeUnmount as Ot, withDirectives as $t, vShow as fe, nextTick as nn, withModifiers as j, normalizeStyle as nt, Fragment as M, withKeys as xt, computed as N, renderList as ot, mergeProps as G, resolveComponent as xn, resolveDirective as ge, resolveDynamicComponent as me, reactive as $n, onUnmounted as ye } from "vue";
import { Icon as A } from "@iconify/vue";
import { d as F, c as St, u as ke, _ as Sn, a as we, b as he } from "./Notice.vue_vue_type_script_setup_true_lang-DnfoABy6.js";
import { loadByTagName as In, on as Ce } from "@wippy-fe/proxy";
const xe = ["aria-label", "title", "disabled"], $e = {
  key: 0,
  class: "km-spin",
  "aria-hidden": "true"
}, O = /* @__PURE__ */ Z({
  __name: "IconButton",
  props: {
    icon: {},
    label: {},
    active: { type: Boolean },
    disabled: { type: Boolean },
    variant: { default: "plain" },
    tone: {},
    size: { default: "md" },
    spin: { type: Boolean }
  },
  emits: ["click"],
  setup(n, { emit: r }) {
    const l = r;
    return (u, p) => (a(), b("button", {
      class: q(["km-iconbtn", [n.variant !== "plain" && n.variant, n.size !== "md" && n.size, n.active && "on", n.tone && `tone-${n.tone}`]]),
      "aria-label": n.label,
      title: n.label,
      disabled: n.disabled,
      onClick: p[0] || (p[0] = (d) => l("click"))
    }, [
      n.spin ? (a(), b("span", $e)) : (a(), z(s(A), {
        key: 1,
        icon: n.icon,
        "aria-hidden": "true"
      }, null, 8, ["icon"]))
    ], 10, xe));
  }
}), Se = { class: "km-search" }, De = ["value", "placeholder"], Ee = /* @__PURE__ */ Z({
  __name: "SearchField",
  props: {
    modelValue: {},
    placeholder: {}
  },
  emits: ["update:modelValue"],
  setup(n, { emit: r }) {
    const l = r;
    return (u, p) => (a(), b("div", Se, [
      f(s(A), {
        icon: "tabler:search",
        class: "km-search-ico",
        "aria-hidden": "true"
      }),
      i("input", {
        class: "km-search-input",
        value: n.modelValue,
        placeholder: n.placeholder || "Search",
        onInput: p[0] || (p[0] = (d) => l("update:modelValue", d.target.value))
      }, null, 40, De),
      n.modelValue ? (a(), b("button", {
        key: 0,
        class: "km-search-clear",
        "aria-label": "Clear search",
        onClick: p[1] || (p[1] = (d) => l("update:modelValue", ""))
      }, [
        f(s(A), {
          icon: "tabler:x",
          "aria-hidden": "true"
        })
      ])) : h("", !0)
    ]));
  }
}), _e = {
  key: 0,
  class: "km-pill-dot",
  "aria-hidden": "true"
}, Dn = /* @__PURE__ */ Z({
  __name: "Pill",
  props: {
    tone: { default: "muted" },
    dot: { type: Boolean },
    icon: {}
  },
  setup(n) {
    return (r, l) => (a(), b("span", {
      class: q(["km-pill", `t-${n.tone}`])
    }, [
      n.dot ? (a(), b("span", _e)) : n.icon ? (a(), z(s(A), {
        key: 1,
        icon: n.icon,
        "aria-hidden": "true"
      }, null, 8, ["icon"])) : h("", !0),
      st(r.$slots, "default")
    ], 2));
  }
}), Ae = { class: "km-loading" }, ze = { key: 0 }, En = /* @__PURE__ */ Z({
  __name: "Spinner",
  props: {
    label: {}
  },
  setup(n) {
    return (r, l) => (a(), b("div", Ae, [
      l[0] || (l[0] = i("span", {
        class: "km-spin lg",
        "aria-hidden": "true"
      }, null, -1)),
      n.label ? (a(), b("span", ze, $(n.label), 1)) : h("", !0)
    ]));
  }
}), Pe = { class: "km-empty" }, Ie = { class: "km-empty-title" }, Te = {
  key: 0,
  class: "km-empty-hint"
}, Zt = /* @__PURE__ */ Z({
  __name: "EmptyState",
  props: {
    icon: {},
    title: {},
    hint: {},
    cta: {},
    ctaIcon: {}
  },
  emits: ["cta"],
  setup(n, { emit: r }) {
    const l = r;
    return (u, p) => (a(), b("div", Pe, [
      f(s(A), {
        icon: n.icon,
        class: "km-empty-ico",
        "aria-hidden": "true"
      }, null, 8, ["icon"]),
      i("div", Ie, $(n.title), 1),
      n.hint ? (a(), b("p", Te, $(n.hint), 1)) : h("", !0),
      n.cta ? (a(), z(F, {
        key: 1,
        icon: n.ctaIcon,
        onClick: p[0] || (p[0] = (d) => l("cta"))
      }, {
        default: P(() => [
          x($(n.cta), 1)
        ]),
        _: 1
      }, 8, ["icon"])) : h("", !0)
    ]));
  }
}), je = [
  { label: "Accent", value: "var(--p-primary-color)" },
  { label: "Muted", value: "var(--p-text-muted-color)" },
  { label: "Soft accent", value: "color-mix(in srgb, var(--p-primary-color) 45%, var(--p-text-color))" },
  { label: "Medium accent", value: "color-mix(in srgb, var(--p-primary-color) 70%, var(--p-text-color))" },
  { label: "Strong accent", value: "color-mix(in srgb, var(--p-primary-color) 85%, var(--p-text-color))" }
];
function Re(n, r) {
  return {
    "entry-id": n.id,
    route: n.id,
    mode: r,
    "read-only": String(n.access_level != null && (n.access_level & 2) !== 2)
  };
}
const Ne = () => ue(), Be = () => de();
function Me(n) {
  return n === 0 ? "Deletes this folder. It is empty." : `Deletes this folder and ${n === null ? "everything in it" : n === 1 ? "1 entry" : `${n} entries`}. Uploaded files stay in Files.`;
}
const Le = {
  key: 0,
  class: "ws-renderer-fail"
}, wt = /* @__PURE__ */ Z({
  __name: "EntryRenderer",
  props: {
    tag: {},
    attrs: {},
    fill: { type: Boolean, default: !0 },
    submitNonce: { default: "" }
  },
  setup(n) {
    const r = n, l = C(null), u = C(!1);
    let p = null, d = 0;
    async function S(w) {
      if (!customElements.get(w) && (await In(w, { timeoutMs: 8e3 }), !customElements.get(w)))
        throw new Error("Content is unavailable.");
    }
    async function _() {
      const w = ++d, k = l.value, g = r.tag, c = { ...r.attrs }, y = r.fill;
      if (u.value = !1, p?.remove(), p = null, !!k) {
        k.replaceChildren();
        try {
          if (await S(g), w !== d || l.value !== k) return;
          const m = customElements.get(g);
          Promise.resolve().then(() => m.preloadImplementation?.()).catch(() => {
          });
          const I = k.ownerDocument.createElement(g);
          for (const [E, U] of Object.entries(c))
            U != null && U !== "" && I.setAttribute(E, String(U));
          r.submitNonce && I.setAttribute("submit-nonce", r.submitNonce), I.style.display = "block", I.style.width = "100%", y === !1 || (I.style.height = "100%"), I.style.minHeight = "0", p = I, k.replaceChildren(I);
        } catch {
          w === d && l.value === k && (u.value = !0);
        }
      }
    }
    return Lt(_), bt(() => [r.tag, JSON.stringify(r.attrs), r.fill], _), bt(() => r.submitNonce, (w) => {
      p && (w ? p.setAttribute("submit-nonce", w) : p.removeAttribute("submit-nonce"));
    }), Ot(() => {
      d++, p?.remove(), p = null;
    }), (w, k) => (a(), b("div", {
      class: q(["ws-renderer-host", { "ws-renderer-flow": n.fill === !1 }])
    }, [
      u.value ? (a(), b("div", Le, [
        f(s(St), { tone: "error" }, {
          default: P(() => [
            k[1] || (k[1] = x("Content is unavailable. ", -1)),
            f(s(F), { onClick: _ }, {
              default: P(() => [...k[0] || (k[0] = [
                x("Retry", -1)
              ])]),
              _: 1
            })
          ]),
          _: 1
        })
      ])) : h("", !0),
      $t(i("div", {
        ref_key: "host",
        ref: l,
        class: "ws-renderer-mount"
      }, null, 512), [
        [fe, !u.value]
      ])
    ], 2));
  }
}), Oe = /* @__PURE__ */ Z({
  __name: "MenuLayer",
  props: {
    x: {},
    y: {}
  },
  emits: ["close"],
  setup(n, { emit: r }) {
    const l = n, u = C(null), p = C(null), d = C({ left: "0px", top: "0px", visibility: "hidden" });
    function S() {
      const w = u.value?.getBoundingClientRect(), k = p.value?.getBoundingClientRect();
      if (!w || !k) return;
      const g = Math.max(0, Math.min(l.x - w.left, w.width - k.width)), c = Math.max(0, Math.min(l.y - w.top, w.height - k.height));
      d.value = { left: `${g}px`, top: `${c}px`, visibility: "visible" };
    }
    bt(() => [l.x, l.y], () => {
      nn(S);
    }), Lt(() => {
      nn(S), window.addEventListener("resize", S);
    }), Ot(() => window.removeEventListener("resize", S));
    const _ = r;
    return (w, k) => (a(), b("div", {
      ref_key: "layer",
      ref: u,
      class: "ws-menu-layer",
      onClick: k[1] || (k[1] = (g) => _("close")),
      onContextmenu: k[2] || (k[2] = j((g) => _("close"), ["prevent"]))
    }, [
      i("div", {
        ref_key: "panel",
        ref: p,
        class: "ws-menu",
        style: nt(d.value),
        onClick: k[0] || (k[0] = j(() => {
        }, ["stop"]))
      }, [
        st(w.$slots, "default")
      ], 4)
    ], 544));
  }
}), We = ["onKeydown"], Fe = {
  class: "ws-dialog",
  role: "dialog",
  "aria-modal": "true",
  "aria-label": "Sharing"
}, Ue = { class: "ws-dialog-foot" }, Ve = /* @__PURE__ */ Z({
  __name: "ShareHost",
  props: {
    config: {}
  },
  emits: ["close", "changed"],
  setup(n, { emit: r }) {
    const l = n, u = r, p = C(null);
    let d = null;
    const S = C(!1);
    function _() {
      u("close");
    }
    function w(g) {
      u("changed", g.detail);
    }
    async function k() {
      if (S.value = !1, !!p.value)
        try {
          if (await In("kickside-share", { timeoutMs: 8e3 }), !customElements.get("kickside-share")) throw new Error("Sharing is unavailable.");
          d = document.createElement("kickside-share"), l.config && d.setAttribute("config", l.config), d.addEventListener("close", _), d.addEventListener("changed", w), p.value.appendChild(d);
        } catch {
          S.value = !0;
        }
    }
    return Lt(k), bt(() => l.config, (g) => {
      d && g && d.setAttribute("config", g);
    }), Ot(() => {
      d && (d.removeEventListener("close", _), d.removeEventListener("changed", w), d.remove(), d = null);
    }), (g, c) => (a(), b(M, null, [
      i("div", {
        ref_key: "host",
        ref: p,
        class: "ws-share-host"
      }, null, 512),
      S.value ? (a(), b("div", {
        key: 0,
        class: "ws-modal",
        onKeydown: xt(j(_, ["stop"]), ["esc"]),
        onClick: j(_, ["self"])
      }, [
        i("section", Fe, [
          f(s(St), {
            tone: "error",
            onDismiss: _
          }, {
            default: P(() => [...c[0] || (c[0] = [
              x("Sharing is unavailable.", -1)
            ])]),
            _: 1
          }),
          i("div", Ue, [
            f(s(F), {
              "aria-label": "Retry sharing",
              onClick: k
            }, {
              default: P(() => [...c[1] || (c[1] = [
                x("Retry", -1)
              ])]),
              _: 1
            }),
            f(s(F), {
              variant: "ghost",
              onClick: _
            }, {
              default: P(() => [...c[2] || (c[2] = [
                x("Close", -1)
              ])]),
              _: 1
            })
          ])
        ])
      ], 40, We)) : h("", !0)
    ], 64));
  }
}), Ke = { class: "ws-cv-section" }, He = { class: "ws-cv-row" }, qe = { class: "ws-cv-v" }, Ge = { class: "ws-cv-row" }, Xe = { class: "ws-cv-v" }, Je = { class: "ws-cv-row" }, Ye = { class: "ws-cv-v" }, Ze = {
  key: 0,
  class: "ws-cv-section"
}, Qe = {
  key: 0,
  class: "ws-cv-row"
}, to = { class: "ws-cv-v" }, no = {
  key: 1,
  class: "ws-cv-row"
}, eo = { class: "ws-cv-v" }, oo = {
  key: 1,
  class: "ws-cv-section"
}, ro = { class: "ws-cv-k" }, lo = { class: "ws-cv-v" }, _n = /* @__PURE__ */ Z({
  __name: "ComponentView",
  props: {
    entry: {},
    mode: {}
  },
  setup(n) {
    const r = n, l = /* @__PURE__ */ new Set(["title", "name", "icon", "type", "status", "color", "renderer"]);
    function u(g) {
      if (g == null || g === "") return null;
      if (typeof g == "number") return new Date(g < 2e10 ? g * 1e3 : g);
      const c = new Date(String(g));
      return isNaN(c.getTime()) ? null : c;
    }
    function p(g) {
      const c = u(g);
      return c ? c.toLocaleString(void 0, { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }) : "";
    }
    const d = N(() => ((r.entry.type || "item").split(".").pop() || "item").replace(/[_-]/g, " ").toUpperCase()), S = N(() => p(r.entry.created_at)), _ = N(() => p(r.entry.updated_at)), w = N(() => {
      const g = r.entry.access_level;
      if (g == null) return "Full (owner)";
      const c = [];
      return g & 1 && c.push("Read"), g & 2 && c.push("Write"), g & 4 && c.push("Delete"), g & 8 && c.push("Admin"), c.length ? c.join(" · ") : "None";
    }), k = N(() => {
      const g = r.entry.meta || {}, c = [];
      for (const [y, m] of Object.entries(g)) {
        if (l.has(y) || m == null || typeof m == "object") continue;
        const I = String(m);
        I !== "" && c.push({ k: y.replace(/[_-]/g, " "), v: I });
      }
      return c;
    });
    return (g, c) => (a(), b("div", {
      class: q(["ws-cv", `ws-cv--${n.mode || "preview"}`])
    }, [
      i("div", Ke, [
        i("div", He, [
          c[0] || (c[0] = i("span", { class: "ws-cv-k" }, "Type", -1)),
          i("span", qe, $(d.value), 1)
        ]),
        i("div", Ge, [
          c[1] || (c[1] = i("span", { class: "ws-cv-k" }, "Status", -1)),
          i("span", Xe, $(n.entry.status || "active"), 1)
        ]),
        i("div", Je, [
          c[2] || (c[2] = i("span", { class: "ws-cv-k" }, "Access", -1)),
          i("span", Ye, $(w.value), 1)
        ])
      ]),
      S.value || _.value ? (a(), b("div", Ze, [
        S.value ? (a(), b("div", Qe, [
          c[3] || (c[3] = i("span", { class: "ws-cv-k" }, "Created", -1)),
          i("span", to, $(S.value), 1)
        ])) : h("", !0),
        _.value ? (a(), b("div", no, [
          c[4] || (c[4] = i("span", { class: "ws-cv-k" }, "Updated", -1)),
          i("span", eo, $(_.value), 1)
        ])) : h("", !0)
      ])) : h("", !0),
      k.value.length ? (a(), b("div", oo, [
        c[5] || (c[5] = i("div", { class: "ws-cv-sec-title" }, "Metadata", -1)),
        (a(!0), b(M, null, ot(k.value, (y) => (a(), b("div", {
          key: y.k,
          class: "ws-cv-row"
        }, [
          i("span", ro, $(y.k), 1),
          i("span", lo, $(y.v), 1)
        ]))), 128))
      ])) : h("", !0)
    ], 2));
  }
});
var Tn = {
  name: "SpinnerIcon",
  extends: ce
};
function ao(n) {
  return co(n) || uo(n) || so(n) || io();
}
function io() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function so(n, r) {
  if (n) {
    if (typeof n == "string") return en(n, r);
    var l = {}.toString.call(n).slice(8, -1);
    return l === "Object" && n.constructor && (l = n.constructor.name), l === "Map" || l === "Set" ? Array.from(n) : l === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(l) ? en(n, r) : void 0;
  }
}
function uo(n) {
  if (typeof Symbol < "u" && n[Symbol.iterator] != null || n["@@iterator"] != null) return Array.from(n);
}
function co(n) {
  if (Array.isArray(n)) return en(n);
}
function en(n, r) {
  (r == null || r > n.length) && (r = n.length);
  for (var l = 0, u = Array(r); l < r; l++) u[l] = n[l];
  return u;
}
function bo(n, r, l, u, p, d) {
  return a(), b("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, n.pti()), ao(r[0] || (r[0] = [i("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Tn.render = bo;
var po = `
    .p-badge {
        display: inline-flex;
        border-radius: dt('badge.border.radius');
        align-items: center;
        justify-content: center;
        padding: dt('badge.padding');
        background: dt('badge.primary.background');
        color: dt('badge.primary.color');
        font-size: dt('badge.font.size');
        font-weight: dt('badge.font.weight');
        min-width: dt('badge.min.width');
        height: dt('badge.height');
    }

    .p-badge-dot {
        width: dt('badge.dot.size');
        min-width: dt('badge.dot.size');
        height: dt('badge.dot.size');
        border-radius: 50%;
        padding: 0;
    }

    .p-badge-circle {
        padding: 0;
        border-radius: 50%;
    }

    .p-badge-secondary {
        background: dt('badge.secondary.background');
        color: dt('badge.secondary.color');
    }

    .p-badge-success {
        background: dt('badge.success.background');
        color: dt('badge.success.color');
    }

    .p-badge-info {
        background: dt('badge.info.background');
        color: dt('badge.info.color');
    }

    .p-badge-warn {
        background: dt('badge.warn.background');
        color: dt('badge.warn.color');
    }

    .p-badge-danger {
        background: dt('badge.danger.background');
        color: dt('badge.danger.color');
    }

    .p-badge-contrast {
        background: dt('badge.contrast.background');
        color: dt('badge.contrast.color');
    }

    .p-badge-sm {
        font-size: dt('badge.sm.font.size');
        min-width: dt('badge.sm.min.width');
        height: dt('badge.sm.height');
    }

    .p-badge-lg {
        font-size: dt('badge.lg.font.size');
        min-width: dt('badge.lg.min.width');
        height: dt('badge.lg.height');
    }

    .p-badge-xl {
        font-size: dt('badge.xl.font.size');
        min-width: dt('badge.xl.min.width');
        height: dt('badge.xl.height');
    }
`, vo = {
  root: function(r) {
    var l = r.props, u = r.instance;
    return ["p-badge p-component", {
      "p-badge-circle": be(l.value) && String(l.value).length === 1,
      "p-badge-dot": Pn(l.value) && !u.$slots.default,
      "p-badge-sm": l.size === "small",
      "p-badge-lg": l.size === "large",
      "p-badge-xl": l.size === "xlarge",
      "p-badge-info": l.severity === "info",
      "p-badge-success": l.severity === "success",
      "p-badge-warn": l.severity === "warn",
      "p-badge-danger": l.severity === "danger",
      "p-badge-secondary": l.severity === "secondary",
      "p-badge-contrast": l.severity === "contrast"
    }];
  }
}, fo = on.extend({
  name: "badge",
  style: po,
  classes: vo
}), go = {
  name: "BaseBadge",
  extends: rn,
  props: {
    value: {
      type: [String, Number],
      default: null
    },
    severity: {
      type: String,
      default: null
    },
    size: {
      type: String,
      default: null
    }
  },
  style: fo,
  provide: function() {
    return {
      $pcBadge: this,
      $parentInstance: this
    };
  }
};
function Dt(n) {
  "@babel/helpers - typeof";
  return Dt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(r) {
    return typeof r;
  } : function(r) {
    return r && typeof Symbol == "function" && r.constructor === Symbol && r !== Symbol.prototype ? "symbol" : typeof r;
  }, Dt(n);
}
function An(n, r, l) {
  return (r = mo(r)) in n ? Object.defineProperty(n, r, { value: l, enumerable: !0, configurable: !0, writable: !0 }) : n[r] = l, n;
}
function mo(n) {
  var r = yo(n, "string");
  return Dt(r) == "symbol" ? r : r + "";
}
function yo(n, r) {
  if (Dt(n) != "object" || !n) return n;
  var l = n[Symbol.toPrimitive];
  if (l !== void 0) {
    var u = l.call(n, r);
    if (Dt(u) != "object") return u;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (r === "string" ? String : Number)(n);
}
var jn = {
  name: "Badge",
  extends: go,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return Mt(An(An({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, ko = ["data-p"];
function wo(n, r, l, u, p, d) {
  return a(), b("span", G({
    class: n.cx("root"),
    "data-p": d.dataP
  }, n.ptmi("root")), [st(n.$slots, "default", {}, function() {
    return [x($(n.value), 1)];
  })], 16, ko);
}
jn.render = wo;
var ho = `
    .p-button {
        display: inline-flex;
        cursor: pointer;
        user-select: none;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        position: relative;
        color: dt('button.primary.color');
        background: dt('button.primary.background');
        border: 1px solid dt('button.primary.border.color');
        padding: dt('button.padding.y') dt('button.padding.x');
        font-size: 1rem;
        font-family: inherit;
        font-feature-settings: inherit;
        transition:
            background dt('button.transition.duration'),
            color dt('button.transition.duration'),
            border-color dt('button.transition.duration'),
            outline-color dt('button.transition.duration'),
            box-shadow dt('button.transition.duration');
        border-radius: dt('button.border.radius');
        outline-color: transparent;
        gap: dt('button.gap');
    }

    .p-button:disabled {
        cursor: default;
    }

    .p-button-icon-right {
        order: 1;
    }

    .p-button-icon-right:dir(rtl) {
        order: -1;
    }

    .p-button:not(.p-button-vertical) .p-button-icon:not(.p-button-icon-right):dir(rtl) {
        order: 1;
    }

    .p-button-icon-bottom {
        order: 2;
    }

    .p-button-icon-only {
        width: dt('button.icon.only.width');
        padding-inline-start: 0;
        padding-inline-end: 0;
        gap: 0;
    }

    .p-button-icon-only.p-button-rounded {
        border-radius: 50%;
        height: dt('button.icon.only.width');
    }

    .p-button-icon-only .p-button-label {
        visibility: hidden;
        width: 0;
    }

    .p-button-icon-only::after {
        content: " ";
        visibility: hidden;
        width: 0;
    }

    .p-button-sm {
        font-size: dt('button.sm.font.size');
        padding: dt('button.sm.padding.y') dt('button.sm.padding.x');
    }

    .p-button-sm .p-button-icon {
        font-size: dt('button.sm.font.size');
    }

    .p-button-sm.p-button-icon-only {
        width: dt('button.sm.icon.only.width');
    }

    .p-button-sm.p-button-icon-only.p-button-rounded {
        height: dt('button.sm.icon.only.width');
    }

    .p-button-lg {
        font-size: dt('button.lg.font.size');
        padding: dt('button.lg.padding.y') dt('button.lg.padding.x');
    }

    .p-button-lg .p-button-icon {
        font-size: dt('button.lg.font.size');
    }

    .p-button-lg.p-button-icon-only {
        width: dt('button.lg.icon.only.width');
    }

    .p-button-lg.p-button-icon-only.p-button-rounded {
        height: dt('button.lg.icon.only.width');
    }

    .p-button-vertical {
        flex-direction: column;
    }

    .p-button-label {
        font-weight: dt('button.label.font.weight');
    }

    .p-button-fluid {
        width: 100%;
    }

    .p-button-fluid.p-button-icon-only {
        width: dt('button.icon.only.width');
    }

    .p-button:not(:disabled):hover {
        background: dt('button.primary.hover.background');
        border: 1px solid dt('button.primary.hover.border.color');
        color: dt('button.primary.hover.color');
    }

    .p-button:not(:disabled):active {
        background: dt('button.primary.active.background');
        border: 1px solid dt('button.primary.active.border.color');
        color: dt('button.primary.active.color');
    }

    .p-button:focus-visible {
        box-shadow: dt('button.primary.focus.ring.shadow');
        outline: dt('button.focus.ring.width') dt('button.focus.ring.style') dt('button.primary.focus.ring.color');
        outline-offset: dt('button.focus.ring.offset');
    }

    .p-button .p-badge {
        min-width: dt('button.badge.size');
        height: dt('button.badge.size');
        line-height: dt('button.badge.size');
    }

    .p-button-raised {
        box-shadow: dt('button.raised.shadow');
    }

    .p-button-rounded {
        border-radius: dt('button.rounded.border.radius');
    }

    .p-button-secondary {
        background: dt('button.secondary.background');
        border: 1px solid dt('button.secondary.border.color');
        color: dt('button.secondary.color');
    }

    .p-button-secondary:not(:disabled):hover {
        background: dt('button.secondary.hover.background');
        border: 1px solid dt('button.secondary.hover.border.color');
        color: dt('button.secondary.hover.color');
    }

    .p-button-secondary:not(:disabled):active {
        background: dt('button.secondary.active.background');
        border: 1px solid dt('button.secondary.active.border.color');
        color: dt('button.secondary.active.color');
    }

    .p-button-secondary:focus-visible {
        outline-color: dt('button.secondary.focus.ring.color');
        box-shadow: dt('button.secondary.focus.ring.shadow');
    }

    .p-button-success {
        background: dt('button.success.background');
        border: 1px solid dt('button.success.border.color');
        color: dt('button.success.color');
    }

    .p-button-success:not(:disabled):hover {
        background: dt('button.success.hover.background');
        border: 1px solid dt('button.success.hover.border.color');
        color: dt('button.success.hover.color');
    }

    .p-button-success:not(:disabled):active {
        background: dt('button.success.active.background');
        border: 1px solid dt('button.success.active.border.color');
        color: dt('button.success.active.color');
    }

    .p-button-success:focus-visible {
        outline-color: dt('button.success.focus.ring.color');
        box-shadow: dt('button.success.focus.ring.shadow');
    }

    .p-button-info {
        background: dt('button.info.background');
        border: 1px solid dt('button.info.border.color');
        color: dt('button.info.color');
    }

    .p-button-info:not(:disabled):hover {
        background: dt('button.info.hover.background');
        border: 1px solid dt('button.info.hover.border.color');
        color: dt('button.info.hover.color');
    }

    .p-button-info:not(:disabled):active {
        background: dt('button.info.active.background');
        border: 1px solid dt('button.info.active.border.color');
        color: dt('button.info.active.color');
    }

    .p-button-info:focus-visible {
        outline-color: dt('button.info.focus.ring.color');
        box-shadow: dt('button.info.focus.ring.shadow');
    }

    .p-button-warn {
        background: dt('button.warn.background');
        border: 1px solid dt('button.warn.border.color');
        color: dt('button.warn.color');
    }

    .p-button-warn:not(:disabled):hover {
        background: dt('button.warn.hover.background');
        border: 1px solid dt('button.warn.hover.border.color');
        color: dt('button.warn.hover.color');
    }

    .p-button-warn:not(:disabled):active {
        background: dt('button.warn.active.background');
        border: 1px solid dt('button.warn.active.border.color');
        color: dt('button.warn.active.color');
    }

    .p-button-warn:focus-visible {
        outline-color: dt('button.warn.focus.ring.color');
        box-shadow: dt('button.warn.focus.ring.shadow');
    }

    .p-button-help {
        background: dt('button.help.background');
        border: 1px solid dt('button.help.border.color');
        color: dt('button.help.color');
    }

    .p-button-help:not(:disabled):hover {
        background: dt('button.help.hover.background');
        border: 1px solid dt('button.help.hover.border.color');
        color: dt('button.help.hover.color');
    }

    .p-button-help:not(:disabled):active {
        background: dt('button.help.active.background');
        border: 1px solid dt('button.help.active.border.color');
        color: dt('button.help.active.color');
    }

    .p-button-help:focus-visible {
        outline-color: dt('button.help.focus.ring.color');
        box-shadow: dt('button.help.focus.ring.shadow');
    }

    .p-button-danger {
        background: dt('button.danger.background');
        border: 1px solid dt('button.danger.border.color');
        color: dt('button.danger.color');
    }

    .p-button-danger:not(:disabled):hover {
        background: dt('button.danger.hover.background');
        border: 1px solid dt('button.danger.hover.border.color');
        color: dt('button.danger.hover.color');
    }

    .p-button-danger:not(:disabled):active {
        background: dt('button.danger.active.background');
        border: 1px solid dt('button.danger.active.border.color');
        color: dt('button.danger.active.color');
    }

    .p-button-danger:focus-visible {
        outline-color: dt('button.danger.focus.ring.color');
        box-shadow: dt('button.danger.focus.ring.shadow');
    }

    .p-button-contrast {
        background: dt('button.contrast.background');
        border: 1px solid dt('button.contrast.border.color');
        color: dt('button.contrast.color');
    }

    .p-button-contrast:not(:disabled):hover {
        background: dt('button.contrast.hover.background');
        border: 1px solid dt('button.contrast.hover.border.color');
        color: dt('button.contrast.hover.color');
    }

    .p-button-contrast:not(:disabled):active {
        background: dt('button.contrast.active.background');
        border: 1px solid dt('button.contrast.active.border.color');
        color: dt('button.contrast.active.color');
    }

    .p-button-contrast:focus-visible {
        outline-color: dt('button.contrast.focus.ring.color');
        box-shadow: dt('button.contrast.focus.ring.shadow');
    }

    .p-button-outlined {
        background: transparent;
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined:not(:disabled):hover {
        background: dt('button.outlined.primary.hover.background');
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined:not(:disabled):active {
        background: dt('button.outlined.primary.active.background');
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined.p-button-secondary {
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-secondary:not(:disabled):hover {
        background: dt('button.outlined.secondary.hover.background');
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-secondary:not(:disabled):active {
        background: dt('button.outlined.secondary.active.background');
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-success {
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-success:not(:disabled):hover {
        background: dt('button.outlined.success.hover.background');
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-success:not(:disabled):active {
        background: dt('button.outlined.success.active.background');
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-info {
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-info:not(:disabled):hover {
        background: dt('button.outlined.info.hover.background');
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-info:not(:disabled):active {
        background: dt('button.outlined.info.active.background');
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-warn {
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-warn:not(:disabled):hover {
        background: dt('button.outlined.warn.hover.background');
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-warn:not(:disabled):active {
        background: dt('button.outlined.warn.active.background');
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-help {
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-help:not(:disabled):hover {
        background: dt('button.outlined.help.hover.background');
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-help:not(:disabled):active {
        background: dt('button.outlined.help.active.background');
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-danger {
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-danger:not(:disabled):hover {
        background: dt('button.outlined.danger.hover.background');
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-danger:not(:disabled):active {
        background: dt('button.outlined.danger.active.background');
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-contrast {
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-contrast:not(:disabled):hover {
        background: dt('button.outlined.contrast.hover.background');
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-contrast:not(:disabled):active {
        background: dt('button.outlined.contrast.active.background');
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-plain {
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-outlined.p-button-plain:not(:disabled):hover {
        background: dt('button.outlined.plain.hover.background');
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-outlined.p-button-plain:not(:disabled):active {
        background: dt('button.outlined.plain.active.background');
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-text {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text:not(:disabled):hover {
        background: dt('button.text.primary.hover.background');
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text:not(:disabled):active {
        background: dt('button.text.primary.active.background');
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text.p-button-secondary {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-secondary:not(:disabled):hover {
        background: dt('button.text.secondary.hover.background');
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-secondary:not(:disabled):active {
        background: dt('button.text.secondary.active.background');
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-success {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-success:not(:disabled):hover {
        background: dt('button.text.success.hover.background');
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-success:not(:disabled):active {
        background: dt('button.text.success.active.background');
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-info {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-info:not(:disabled):hover {
        background: dt('button.text.info.hover.background');
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-info:not(:disabled):active {
        background: dt('button.text.info.active.background');
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-warn {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-warn:not(:disabled):hover {
        background: dt('button.text.warn.hover.background');
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-warn:not(:disabled):active {
        background: dt('button.text.warn.active.background');
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-help {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-help:not(:disabled):hover {
        background: dt('button.text.help.hover.background');
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-help:not(:disabled):active {
        background: dt('button.text.help.active.background');
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-danger {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-danger:not(:disabled):hover {
        background: dt('button.text.danger.hover.background');
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-danger:not(:disabled):active {
        background: dt('button.text.danger.active.background');
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-contrast {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-contrast:not(:disabled):hover {
        background: dt('button.text.contrast.hover.background');
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-contrast:not(:disabled):active {
        background: dt('button.text.contrast.active.background');
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-plain {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-text.p-button-plain:not(:disabled):hover {
        background: dt('button.text.plain.hover.background');
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-text.p-button-plain:not(:disabled):active {
        background: dt('button.text.plain.active.background');
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-link {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.color');
    }

    .p-button-link:not(:disabled):hover {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.hover.color');
    }

    .p-button-link:not(:disabled):hover .p-button-label {
        text-decoration: underline;
    }

    .p-button-link:not(:disabled):active {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.active.color');
    }
`;
function Et(n) {
  "@babel/helpers - typeof";
  return Et = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(r) {
    return typeof r;
  } : function(r) {
    return r && typeof Symbol == "function" && r.constructor === Symbol && r !== Symbol.prototype ? "symbol" : typeof r;
  }, Et(n);
}
function tt(n, r, l) {
  return (r = Co(r)) in n ? Object.defineProperty(n, r, { value: l, enumerable: !0, configurable: !0, writable: !0 }) : n[r] = l, n;
}
function Co(n) {
  var r = xo(n, "string");
  return Et(r) == "symbol" ? r : r + "";
}
function xo(n, r) {
  if (Et(n) != "object" || !n) return n;
  var l = n[Symbol.toPrimitive];
  if (l !== void 0) {
    var u = l.call(n, r);
    if (Et(u) != "object") return u;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (r === "string" ? String : Number)(n);
}
var $o = {
  root: function(r) {
    var l = r.instance, u = r.props;
    return ["p-button p-component", tt(tt(tt(tt(tt(tt(tt(tt(tt({
      "p-button-icon-only": l.hasIcon && !u.label && !u.badge,
      "p-button-vertical": (u.iconPos === "top" || u.iconPos === "bottom") && u.label,
      "p-button-loading": u.loading,
      "p-button-link": u.link || u.variant === "link"
    }, "p-button-".concat(u.severity), u.severity), "p-button-raised", u.raised), "p-button-rounded", u.rounded), "p-button-text", u.text || u.variant === "text"), "p-button-outlined", u.outlined || u.variant === "outlined"), "p-button-sm", u.size === "small"), "p-button-lg", u.size === "large"), "p-button-plain", u.plain), "p-button-fluid", l.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(r) {
    var l = r.props;
    return ["p-button-icon", tt({}, "p-button-icon-".concat(l.iconPos), l.label)];
  },
  label: "p-button-label"
}, So = on.extend({
  name: "button",
  style: ho,
  classes: $o
}), Do = {
  name: "BaseButton",
  extends: rn,
  props: {
    label: {
      type: String,
      default: null
    },
    icon: {
      type: String,
      default: null
    },
    iconPos: {
      type: String,
      default: "left"
    },
    iconClass: {
      type: [String, Object],
      default: null
    },
    badge: {
      type: String,
      default: null
    },
    badgeClass: {
      type: [String, Object],
      default: null
    },
    badgeSeverity: {
      type: String,
      default: "secondary"
    },
    loading: {
      type: Boolean,
      default: !1
    },
    loadingIcon: {
      type: String,
      default: void 0
    },
    as: {
      type: [String, Object],
      default: "BUTTON"
    },
    asChild: {
      type: Boolean,
      default: !1
    },
    link: {
      type: Boolean,
      default: !1
    },
    severity: {
      type: String,
      default: null
    },
    raised: {
      type: Boolean,
      default: !1
    },
    rounded: {
      type: Boolean,
      default: !1
    },
    text: {
      type: Boolean,
      default: !1
    },
    outlined: {
      type: Boolean,
      default: !1
    },
    size: {
      type: String,
      default: null
    },
    variant: {
      type: String,
      default: null
    },
    plain: {
      type: Boolean,
      default: !1
    },
    fluid: {
      type: Boolean,
      default: null
    }
  },
  style: So,
  provide: function() {
    return {
      $pcButton: this,
      $parentInstance: this
    };
  }
};
function _t(n) {
  "@babel/helpers - typeof";
  return _t = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(r) {
    return typeof r;
  } : function(r) {
    return r && typeof Symbol == "function" && r.constructor === Symbol && r !== Symbol.prototype ? "symbol" : typeof r;
  }, _t(n);
}
function W(n, r, l) {
  return (r = Eo(r)) in n ? Object.defineProperty(n, r, { value: l, enumerable: !0, configurable: !0, writable: !0 }) : n[r] = l, n;
}
function Eo(n) {
  var r = _o(n, "string");
  return _t(r) == "symbol" ? r : r + "";
}
function _o(n, r) {
  if (_t(n) != "object" || !n) return n;
  var l = n[Symbol.toPrimitive];
  if (l !== void 0) {
    var u = l.call(n, r);
    if (_t(u) != "object") return u;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (r === "string" ? String : Number)(n);
}
var Rn = {
  name: "Button",
  extends: Do,
  inheritAttrs: !1,
  inject: {
    $pcFluid: {
      default: null
    }
  },
  methods: {
    getPTOptions: function(r) {
      var l = r === "root" ? this.ptmi : this.ptm;
      return l(r, {
        context: {
          disabled: this.disabled
        }
      });
    }
  },
  computed: {
    disabled: function() {
      return this.$attrs.disabled || this.$attrs.disabled === "" || this.loading;
    },
    defaultAriaLabel: function() {
      return this.label ? this.label + (this.badge ? " " + this.badge : "") : this.$attrs.ariaLabel;
    },
    hasIcon: function() {
      return this.icon || this.$slots.icon;
    },
    attrs: function() {
      return G(this.asAttrs, this.a11yAttrs, this.getPTOptions("root"));
    },
    asAttrs: function() {
      return this.as === "BUTTON" ? {
        type: "button",
        disabled: this.disabled
      } : void 0;
    },
    a11yAttrs: function() {
      return {
        "aria-label": this.defaultAriaLabel,
        "data-pc-name": "button",
        "data-p-disabled": this.disabled,
        "data-p-severity": this.severity
      };
    },
    hasFluid: function() {
      return Pn(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return Mt(W(W(W(W(W(W(W(W(W(W({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return Mt(W(W({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return Mt(W(W({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: Tn,
    Badge: jn
  },
  directives: {
    ripple: pe
  }
}, Ao = ["data-p"], zo = ["data-p"];
function Po(n, r, l, u, p, d) {
  var S = xn("SpinnerIcon"), _ = xn("Badge"), w = ge("ripple");
  return n.asChild ? st(n.$slots, "default", {
    key: 1,
    class: q(n.cx("root")),
    a11yAttrs: d.a11yAttrs
  }) : $t((a(), z(me(n.as), G({
    key: 0,
    class: n.cx("root"),
    "data-p": d.dataP
  }, d.attrs), {
    default: P(function() {
      return [st(n.$slots, "default", {}, function() {
        return [n.loading ? st(n.$slots, "loadingicon", G({
          key: 0,
          class: [n.cx("loadingIcon"), n.cx("icon")]
        }, n.ptm("loadingIcon")), function() {
          return [n.loadingIcon ? (a(), b("span", G({
            key: 0,
            class: [n.cx("loadingIcon"), n.cx("icon"), n.loadingIcon]
          }, n.ptm("loadingIcon")), null, 16)) : (a(), z(S, G({
            key: 1,
            class: [n.cx("loadingIcon"), n.cx("icon")],
            spin: ""
          }, n.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : st(n.$slots, "icon", G({
          key: 1,
          class: [n.cx("icon")]
        }, n.ptm("icon")), function() {
          return [n.icon ? (a(), b("span", G({
            key: 0,
            class: [n.cx("icon"), n.icon, n.iconClass],
            "data-p": d.dataIconP
          }, n.ptm("icon")), null, 16, Ao)) : h("", !0)];
        }), n.label ? (a(), b("span", G({
          key: 2,
          class: n.cx("label")
        }, n.ptm("label"), {
          "data-p": d.dataLabelP
        }), $(n.label), 17, zo)) : h("", !0), n.badge ? (a(), z(_, {
          key: 3,
          value: n.badge,
          class: q(n.badgeClass),
          severity: n.badgeSeverity,
          unstyled: n.unstyled,
          pt: n.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : h("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[w]]);
}
Rn.render = Po;
var Io = `
    .p-progressspinner {
        position: relative;
        margin: 0 auto;
        width: 100px;
        height: 100px;
        display: inline-block;
    }

    .p-progressspinner::before {
        content: '';
        display: block;
        padding-top: 100%;
    }

    .p-progressspinner-spin {
        height: 100%;
        transform-origin: center center;
        width: 100%;
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        right: 0;
        margin: auto;
        animation: p-progressspinner-rotate 2s linear infinite;
    }

    .p-progressspinner-circle {
        stroke-dasharray: 89, 200;
        stroke-dashoffset: 0;
        stroke: dt('progressspinner.colorOne');
        animation:
            p-progressspinner-dash 1.5s ease-in-out infinite,
            p-progressspinner-color 6s ease-in-out infinite;
        stroke-linecap: round;
    }

    @keyframes p-progressspinner-rotate {
        100% {
            transform: rotate(360deg);
        }
    }
    @keyframes p-progressspinner-dash {
        0% {
            stroke-dasharray: 1, 200;
            stroke-dashoffset: 0;
        }
        50% {
            stroke-dasharray: 89, 200;
            stroke-dashoffset: -35px;
        }
        100% {
            stroke-dasharray: 89, 200;
            stroke-dashoffset: -124px;
        }
    }
    @keyframes p-progressspinner-color {
        100%,
        0% {
            stroke: dt('progressspinner.color.one');
        }
        40% {
            stroke: dt('progressspinner.color.two');
        }
        66% {
            stroke: dt('progressspinner.color.three');
        }
        80%,
        90% {
            stroke: dt('progressspinner.color.four');
        }
    }
`, To = {
  root: "p-progressspinner",
  spin: "p-progressspinner-spin",
  circle: "p-progressspinner-circle"
}, jo = on.extend({
  name: "progressspinner",
  style: Io,
  classes: To
}), Ro = {
  name: "BaseProgressSpinner",
  extends: rn,
  props: {
    strokeWidth: {
      type: String,
      default: "2"
    },
    fill: {
      type: String,
      default: "none"
    },
    animationDuration: {
      type: String,
      default: "2s"
    }
  },
  style: jo,
  provide: function() {
    return {
      $pcProgressSpinner: this,
      $parentInstance: this
    };
  }
}, Nn = {
  name: "ProgressSpinner",
  extends: Ro,
  inheritAttrs: !1,
  computed: {
    svgStyle: function() {
      return {
        "animation-duration": this.animationDuration
      };
    }
  }
}, No = ["fill", "stroke-width"];
function Bo(n, r, l, u, p, d) {
  return a(), b("div", G({
    class: n.cx("root"),
    role: "progressbar"
  }, n.ptmi("root")), [(a(), b("svg", G({
    class: n.cx("spin"),
    viewBox: "25 25 50 50",
    style: d.svgStyle
  }, n.ptm("spin")), [i("circle", G({
    class: n.cx("circle"),
    cx: "50",
    cy: "50",
    r: "20",
    fill: n.fill,
    "stroke-width": n.strokeWidth,
    strokeMiterlimit: "10"
  }, n.ptm("circle")), null, 16, No)], 16))], 16);
}
Nn.render = Bo;
const Mo = { key: 0 }, zn = /* @__PURE__ */ Z({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(n) {
    const r = n, l = N(() => r.state.deletion_job === null || ["dead", "cancelled"].includes(r.state.deletion_job?.status || ""));
    return (u, p) => n.state.deleting_at ? (a(), b("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: p[1] || (p[1] = j(() => {
      }, ["stop"])),
      onKeydown: p[2] || (p[2] = j(() => {
      }, ["stop"]))
    }, [
      l.value ? (a(), b(M, { key: 0 }, [
        i("span", null, [
          p[3] || (p[3] = x("Deletion failed", -1)),
          n.state.deletion_job?.last_error ? (a(), b("span", Mo, ": " + $(n.state.deletion_job.last_error), 1)) : h("", !0)
        ]),
        f(s(Rn), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: p[0] || (p[0] = j((d) => u.$emit("retry"), ["stop"]))
        })
      ], 64)) : (a(), b(M, { key: 1 }, [
        f(s(Nn), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        p[4] || (p[4] = i("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : h("", !0);
  }
});
function ht(n) {
  return !!n && typeof n == "object" && !Array.isArray(n);
}
function Lo(n, r) {
  return n;
}
function Oo(n, r, l) {
  const u = ht(n) ? n : {}, p = [
    u,
    ht(u.data) ? u.data : null,
    ht(u.payload) ? u.payload : null,
    ht(u.detail) ? u.detail : null
  ].filter(Boolean);
  for (const d of p) {
    if (d.event !== "component.meta.changed" && d.event !== "component.deleting" && d.event !== "component.deleted") continue;
    const S = String(d.component_id || ""), _ = String(u.topic || d.topic || "");
    if (!S && (!_.startsWith("component.") || _ === "component.")) continue;
    const w = S || r || _.slice(10);
    return d.event === "component.deleting" && typeof d.deletion_job_id == "string" && d.deletion_job_id ? { event: d.event, component_id: w, deletion_job_id: d.deletion_job_id } : d.event !== "component.meta.changed" ? { event: d.event, component_id: w } : {
      event: "component.meta.changed",
      component_id: w,
      meta: Lo(ht(d.meta) ? d.meta : {}),
      deleted: Array.isArray(d.deleted) ? d.deleted.map(String) : []
    };
  }
  return null;
}
function Wo(n, r) {
  const l = Oo(n, r);
  return l && l.event !== "component.meta.changed" ? l : null;
}
function Fo(n, r, l, u) {
  const p = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Map();
  function S(k, g) {
    const c = n.value.find((L) => r(L) === k), y = d.get(k), m = g?.job_id || y?.state.deletion_job_id || c?.deletion_job_id, I = y ? y.state.deletion_job_id : c?.deleting_at ? c.deletion_job_id : void 0;
    if ((y || c?.deleting_at) && m === I || m && y?.superseded.has(m)) return;
    const E = {
      deleting_at: y?.state.deleting_at || c?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: m
    }, U = new Set(y?.superseded);
    for (const L of [y?.state.deletion_job_id, c?.deletion_job_id])
      L && L !== m && U.add(L);
    d.set(k, { state: E, superseded: U }), c && (Object.assign(c, E), c.deletion_job = void 0);
  }
  const _ = bt(() => n.value, (k, g = []) => {
    const c = k.filter((y) => !p.has(r(y)));
    for (const y of g)
      p.has(r(y)) || c.some((m) => r(m) === r(y)) || (l?.(r(y)), y.deleting_at && u?.(r(y)));
    if (c.length !== k.length) {
      n.value = c;
      return;
    }
    for (const y of k) {
      y.deleting_at && y.deletion_job === void 0 && !g.includes(y) && (y.deletion_job = null);
      const m = d.get(r(y));
      if (m) {
        const E = y.deletion_job_id;
        y.deleting_at && E && E !== m.state.deletion_job_id && !m.superseded.has(E) && (m.state.deletion_job_id && m.superseded.add(m.state.deletion_job_id), m.state.deletion_job_id = E), E !== m.state.deletion_job_id && (y.deletion_job = void 0), Object.assign(y, m.state);
      }
      const I = g.find((E) => r(E) === r(y));
      y.deletion_job === void 0 && I?.deletion_job_id === y.deletion_job_id && (y.deletion_job = I?.deletion_job);
    }
  }, { immediate: !0 }), w = Ce("@message", (k) => {
    const g = Wo(k);
    if (!g) return;
    const c = n.value.find((y) => r(y) === g.component_id);
    g.event === "component.deleted" ? (c && !p.has(g.component_id) && (l?.(g.component_id), u?.(g.component_id)), p.add(g.component_id), d.delete(g.component_id), n.value = n.value.filter((y) => r(y) !== g.component_id)) : c && S(g.component_id, { job_id: g.deletion_job_id });
  });
  return Ot(() => {
    _(), typeof w == "function" && w();
  }), { acceptDeletion: S };
}
const Ct = "data-kx-cut-title";
function Uo(n) {
  return n.scrollWidth > n.clientWidth + 1 ? !0 : n.scrollHeight > n.clientHeight + 1;
}
function Qt(n, r) {
  const l = (r ?? n.textContent ?? "").replace(/\s+/g, " ").trim();
  if (l && Uo(n))
    n.hasAttribute(Ct) || n.setAttribute(Ct, n.getAttribute("title") ?? ""), n.setAttribute("title", l);
  else if (n.hasAttribute(Ct)) {
    const u = n.getAttribute(Ct) ?? "";
    u ? n.setAttribute("title", u) : n.removeAttribute("title"), n.removeAttribute(Ct);
  }
}
const tn = {
  mounted(n, r) {
    const l = { observer: null, text: r.value };
    n.__kxCut = l, typeof ResizeObserver < "u" && (l.observer = new ResizeObserver(() => Qt(n, l.text)), l.observer.observe(n)), Qt(n, l.text);
  },
  updated(n, r) {
    const l = n.__kxCut;
    l && (l.text = r.value), Qt(n, r.value);
  },
  unmounted(n) {
    n.__kxCut?.observer?.disconnect(), delete n.__kxCut;
  }
}, Vo = { class: "ws-strip" }, Ko = { class: "ws-crumbs" }, Ho = ["title", "onClick", "onDragover", "onDrop"], qo = { class: "ws-body" }, Go = {
  key: 0,
  class: "ws-drop-hint"
}, Xo = {
  key: 2,
  class: "ws-list"
}, Jo = ["draggable", "onDragstart", "onDragover", "onDrop", "onClick", "onDblclick", "onKeydown", "onContextmenu"], Yo = { class: "ws-row-name kx-cut" }, Zo = { class: "ws-age" }, Qo = ["aria-label", "onClick"], tr = {
  key: 3,
  class: "ws-grid"
}, nr = ["draggable", "onDragstart", "onDragover", "onDrop", "onClick", "onDblclick", "onKeydown", "onContextmenu"], er = ["aria-label", "onClick"], or = ["title"], rr = { class: "ws-preview-head" }, lr = { class: "ws-preview-title kx-cut" }, ar = {
  key: 5,
  class: "ws-menu-div"
}, ir = { class: "ws-dialog" }, sr = {
  class: "ws-dialog-head",
  id: "ws-new-heading"
}, ur = { class: "ws-type-grid" }, dr = ["title", "onClick"], cr = ["aria-label"], br = { class: "ws-dialog-head" }, pr = { class: "ws-create-body" }, vr = { class: "ws-dialog-foot" }, fr = {
  key: 1,
  class: "ws-create-panel"
}, gr = { class: "ws-dialog" }, mr = { class: "ws-dialog-head" }, yr = {
  key: 0,
  class: "ws-confirm-body"
}, kr = {
  key: 1,
  class: "ws-confirm-body"
}, wr = {
  key: 2,
  class: "ws-confirm-body"
}, hr = { class: "ws-dialog-foot" }, Cr = { class: "ws-dialog-head" }, xr = { class: "ws-name-row" }, $r = { class: "ws-swatches" }, Sr = ["title", "aria-label", "onClick"], Dr = { class: "ws-meta-grid" }, Er = { class: "ws-dialog-foot" }, _r = { class: "ws-dialog" }, Ar = { class: "ws-dialog-head" }, zr = { class: "ws-move-crumbs" }, Pr = ["onClick"], Ir = { class: "ws-move-list" }, Tr = ["onClick"], jr = {
  key: 0,
  class: "ws-move-none"
}, Rr = { class: "ws-dialog-foot" }, Nr = {
  key: 9,
  class: "ws-manage"
}, Br = { class: "ws-manage-head" }, Mr = { class: "ws-manage-title kx-cut" }, Lr = "wc-entry-create", Or = /* @__PURE__ */ Z({
  __name: "Workspace",
  setup(n) {
    const r = ke(), l = Ne(), u = Be(), p = { READ: 1, WRITE: 2, DELETE: 4, ADMIN: 8 };
    function d(o, t) {
      const e = o?.access_level;
      return e == null || (Number(e) & t) === t;
    }
    function S(o) {
      return !!o && (o.type === "folder" || !!o.container);
    }
    function _(o) {
      if (o == null) return "Full";
      const t = Number(o), v = [[p.READ, "Read"], [p.WRITE, "Write"], [p.DELETE, "Delete"], [p.ADMIN, "Admin"]].filter(([H]) => (t & H) === H).map(([, H]) => H);
      return v.length ? v.join(" · ") : "None";
    }
    const w = C([]), k = C(""), g = C([]), c = C(null), y = C(null), m = C(null), I = C(!1), E = C(""), U = C(localStorage.getItem("ws-view") || "list"), L = C(!1), B = C(null), pt = C(0), ut = C(!1), ln = C(null), Wt = C(!1), dt = C(!1), vt = N(() => {
      const o = {};
      for (const t of r.types.value) o[t.value] = t;
      return o;
    }), Bn = N(() => {
      const o = /* @__PURE__ */ new Set(), t = /* @__PURE__ */ new Set();
      for (const e of r.types.value) (o.has(e.value) ? t : o).add(e.value);
      return t;
    }), Mn = N(() => r.types.value.filter((o) => o.creatable && !o.picker_excluded && o.create?.view).sort((o, t) => o.value === "folder" ? -1 : t.value === "folder" ? 1 : (o.label || "").localeCompare(t.label || ""))), Ft = N(() => d(y.value, p.WRITE)), At = N(() => {
      const o = k.value.trim().toLowerCase();
      return (o ? w.value.filter((e) => (e.name || "").toLowerCase().includes(o)) : [...w.value]).sort((e, v) => {
        const H = S(e) ? 0 : 1, kt = S(v) ? 0 : 1;
        return H !== kt ? H - kt : (e.name || "").localeCompare(v.name || "", void 0, { sensitivity: "base" });
      });
    });
    function ft(o) {
      return o.icon || o.meta?.icon || vt.value[o.type]?.icon || "tabler:file";
    }
    function gt(o) {
      return o.meta?.color || vt.value[o.type]?.color || "var(--km-muted)";
    }
    function Ut(o) {
      const t = Bn.value.has(o.type) ? "" : vt.value[o.type]?.label;
      return t ? t.toUpperCase() : ((o.type || "item").split(".").pop() || "item").replace(/[_-]+/g, " ").toUpperCase();
    }
    function an(o) {
      if (o == null || o === "") return null;
      if (typeof o == "number") return new Date(o < 2e10 ? o * 1e3 : o);
      const t = new Date(String(o));
      return isNaN(t.getTime()) ? null : t;
    }
    function Ln(o) {
      const t = an(o);
      if (!t) return "";
      const e = Math.floor((Date.now() - t.getTime()) / 1e3);
      return e < 60 ? "now" : e < 3600 ? Math.floor(e / 60) + "m" : e < 86400 ? Math.floor(e / 3600) + "h" : Math.floor(e / 86400) + "d";
    }
    function sn(o) {
      const t = an(o);
      return t ? t.toLocaleString(void 0, { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }) : "—";
    }
    function zt(o) {
      const t = o.renderer || vt.value[o.type]?.renderer;
      return t ? t.startsWith("/c/") ? t.slice(3) : t : "";
    }
    function un(o, t) {
      const e = Re(o, t), v = o.meta?.upload_id;
      return v && (e["source-url"] = `/api/v1/uploads/${encodeURIComponent(v)}/raw`, e["content-type"] = o.meta?.content_type || "", e.filename = o.name), e;
    }
    const R = C(null), dn = N(() => String(l.value.route || "").replace(/^\/+|\/+$/g, "").split("/")[0] || "");
    function Pt(o) {
      X(), u("navigate", o.id);
    }
    function It() {
      u("navigate", c.value || "");
    }
    async function cn() {
      const o = dn.value;
      if (!o) {
        R.value = null, (c.value !== null || w.value.length === 0) && await V(null);
        return;
      }
      let t = w.value.find((v) => v.id === o) || null;
      if (!t)
        try {
          t = await r.get(o);
        } catch (v) {
          E.value = v instanceof Error ? v.message : "failed to open entry";
          return;
        }
      if (!t) {
        E.value = "entry not found";
        return;
      }
      if (S(t)) {
        R.value = null, c.value !== o && await V(o);
        return;
      }
      const e = t.parent_id ?? null;
      (c.value !== e || w.value.length === 0) && await V(e), R.value = t;
    }
    bt(dn, cn);
    let mt = 0;
    async function V(o) {
      const t = o === c.value && w.value.length > 0;
      c.value = o, t || (m.value = null, k.value = "", I.value = !0), X(), E.value = "";
      const e = ++mt;
      try {
        const v = await r.list(o);
        if (e !== mt) return;
        w.value = v;
        const H = m.value;
        if (H && !v.some((kt) => kt.id === H.id) && (m.value = null), g.value = o ? await r.breadcrumbs(o) : [], y.value = o ? await r.get(o) : null, e !== mt) return;
      } catch (v) {
        if (e !== mt) return;
        E.value = v instanceof Error ? v.message : "failed to load", t || (w.value = []);
      } finally {
        e === mt && (I.value = !1);
      }
    }
    function rt(o) {
      if (S(o)) {
        u("navigate", o.id);
        return;
      }
      m.value = m.value?.id === o.id ? null : o;
    }
    const Vt = N(() => ({
      type: B.value?.value || "",
      "parent-id": c.value || "",
      mode: "create"
    })), On = N(
      () => B.value?.create?.submit_nonce && pt.value ? String(pt.value) : ""
    ), Wn = N(() => B.value?.create?.view === Lr), Fn = N(() => B.value?.create?.submit_nonce === !0);
    function Un(o) {
      L.value = !1, pt.value = 0, ut.value = !1, B.value = o;
    }
    function lt() {
      B.value = null, pt.value = 0, ut.value = !1;
    }
    function Vn() {
      ut.value || (pt.value += 1);
    }
    function Kn(o) {
      const t = o.detail;
      ut.value = t?.saving === !0;
    }
    function bn() {
      lt(), V(c.value);
    }
    function Hn() {
      V(c.value);
      for (const o of [900, 2200, 4500]) setTimeout(() => V(c.value), o);
    }
    async function pn(o, t) {
      Wt.value = !0, E.value = "";
      try {
        for (const e of o) await r.uploadFile(e, t);
        Hn();
      } catch (e) {
        E.value = e instanceof Error ? e.message : "upload failed";
      } finally {
        Wt.value = !1;
      }
    }
    async function vn(o, t) {
      await pn(o, t);
    }
    function qn(o) {
      pn(Array.from(o), c.value);
    }
    function Gn(o) {
      const t = o.target;
      t.files?.length && qn(t.files), t.value = "";
    }
    function Xn(o) {
      if (o.preventDefault(), dt.value = !1, Q.value || !Ft.value) return;
      const t = o.dataTransfer?.files;
      t?.length && vn(Array.from(t), c.value);
    }
    const Q = C(null), K = C(null);
    function fn(o, t) {
      if (!d(t, p.WRITE)) {
        o.preventDefault();
        return;
      }
      Q.value = t.id, o.dataTransfer?.setData("text/plain", t.id);
    }
    function gn() {
      Q.value = null, K.value = null;
    }
    async function Kt(o, t) {
      const e = Q.value;
      if (Q.value = null, K.value = null, !(!e || e === o) && !(t && !d(t, p.WRITE)))
        try {
          await r.move(e, o), V(c.value);
        } catch (v) {
          E.value = v instanceof Error ? v.message : "move failed";
        }
    }
    function mn(o, t) {
      if (o.preventDefault(), o.stopPropagation(), dt.value = !1, !S(t)) return;
      if (Q.value) {
        Kt(t.id, t);
        return;
      }
      const e = o.dataTransfer?.files;
      e?.length && d(t, p.WRITE) && vn(Array.from(e), t.id);
    }
    function yn(o, t) {
      S(t) && (o.preventDefault(), K.value = t.id);
    }
    const T = $n({ entry: null, x: 0, y: 0 });
    function Tt(o, t) {
      t.preventDefault(), t.stopPropagation(), T.entry = o, T.x = t.clientX, T.y = t.clientY;
    }
    function X() {
      T.entry = null;
    }
    const yt = C("");
    let kn;
    function Jn(o) {
      yt.value = o, clearTimeout(kn), kn = setTimeout(() => {
        yt.value = "";
      }, 1800);
    }
    const J = C(null), Ht = C(null), qt = C([]), Gt = C([]), Xt = C(!1);
    async function jt(o) {
      Xt.value = !0;
      try {
        Ht.value = o;
        const t = await r.list(o);
        Gt.value = t.filter((e) => S(e) && e.id !== J.value?.id && d(e, p.WRITE)), qt.value = o ? await r.breadcrumbs(o) : [];
      } catch (t) {
        E.value = t instanceof Error ? t.message : "failed to browse";
      } finally {
        Xt.value = !1;
      }
    }
    function Yn(o) {
      X(), J.value = o, jt(c.value);
    }
    async function Zn() {
      const o = J.value;
      if (!o) return;
      const t = Ht.value;
      if (J.value = null, t !== (o.parent_id ?? null))
        try {
          await r.move(o.id, t), Jn(`Moved to ${qt.value.at(-1)?.name || "root"}`), V(c.value);
        } catch (e) {
          E.value = e instanceof Error ? e.message : "move failed";
        }
    }
    async function Qn(o) {
      X();
      try {
        const t = await r.exportEntry(o.id), e = URL.createObjectURL(t), v = document.createElement("a");
        v.href = e, v.download = `${o.name || "entry"}.kxb`, v.click(), setTimeout(() => URL.revokeObjectURL(e), 1e3);
      } catch (t) {
        E.value = t instanceof Error ? t.message : "export failed";
      }
    }
    function wn(o, t) {
      if (o.key === "ArrowDown" || o.key === "ArrowUp") {
        o.preventDefault();
        const e = o.currentTarget, v = [...e.parentElement?.children || []].filter((se) => se.matches?.(".ws-row, .ws-tile")), H = v.indexOf(e);
        v[o.key === "ArrowDown" ? H + 1 : H - 1]?.focus();
      } else o.key === "F2" && d(t, p.WRITE) ? (o.preventDefault(), Nt(t)) : o.key === "Delete" && d(t, p.DELETE) && (o.preventDefault(), Rt(t));
    }
    const Y = C(null), at = C(null);
    async function Rt(o) {
      if (X(), Y.value = o, at.value = null, S(o))
        try {
          at.value = await r.countDescendants(o.id);
        } catch (t) {
          E.value = t instanceof Error ? t.message : "failed to inspect folder";
        }
    }
    async function te() {
      const o = Y.value;
      if (Y.value = null, at.value = null, !!o)
        try {
          const t = await r.remove(o.id);
          t.in_progress && ne(o.id, t), m.value?.id === o.id && (m.value = null), R.value?.id === o.id && It(), V(c.value);
        } catch (t) {
          E.value = t instanceof Error ? t.message : "failed to delete";
        }
    }
    const { acceptDeletion: ne } = Fo(
      w,
      (o) => o.id,
      (o) => {
        m.value?.id === o && (m.value = null);
      },
      () => V(c.value)
    ), D = $n(
      { open: !1, entry: null, name: "", icon: "", color: "" }
    ), ee = [{ label: "Default", value: "" }, ...je], ct = C(""), hn = C(null);
    function Nt(o) {
      X(), D.entry = o, D.name = o.name, D.icon = o.meta?.icon || "", D.color = o.meta?.color || "", ct.value = "", D.open = !0, nn(() => {
        const t = hn.value?.querySelector('.ws-name-row input[type="text"], .ws-name-row input:not([type])');
        t?.focus(), t?.select();
      });
    }
    async function oe() {
      if (D.entry) {
        ct.value = "";
        try {
          await r.update(D.entry.id, { name: D.name.trim() || D.entry.name, icon: D.icon, color: D.color }), D.open = !1, V(c.value);
        } catch (o) {
          ct.value = o instanceof Error ? o.message : "failed to save";
        }
      }
    }
    function re() {
      U.value = U.value === "list" ? "grid" : "list", localStorage.setItem("ws-view", U.value);
    }
    const et = C(null), le = N(() => {
      const o = et.value;
      return o ? JSON.stringify({
        resource_id: o.id,
        title: o.name,
        access_url: `/api/v1/component-access/grants/${encodeURIComponent(o.id)}`,
        share_url: `/api/v1/component-access/share/${encodeURIComponent(o.id)}`
      }) : "";
    }), Bt = C(parseInt(localStorage.getItem("ws-panel-w") || "440", 10)), Jt = C(!1);
    let it = null;
    function ae(o) {
      o.preventDefault(), it = { pointerId: o.pointerId, x: o.clientX, width: Bt.value }, Jt.value = !0, o.currentTarget.setPointerCapture(o.pointerId);
    }
    function ie(o) {
      if (!it || o.pointerId !== it.pointerId) return;
      const t = it.width + it.x - o.clientX;
      Bt.value = Math.max(280, Math.min(Math.floor(window.innerWidth * 0.92), t));
    }
    function Yt() {
      it && (it = null, Jt.value = !1, localStorage.setItem("ws-panel-w", String(Bt.value)));
    }
    function Cn(o) {
      o.key === "Escape" && (X(), Y.value ? (Y.value = null, at.value = null) : L.value ? L.value = !1 : B.value ? B.value = null : et.value ? et.value = null : J.value ? J.value = null : D.open ? D.open = !1 : R.value && It());
    }
    return Lt(async () => {
      window.addEventListener("keydown", Cn), await r.loadTypes(), r.error.value && (E.value = r.error.value), await cn();
    }), ye(() => window.removeEventListener("keydown", Cn)), (o, t) => (a(), b("div", {
      class: "ws",
      onClick: X
    }, [
      i("div", Vo, [
        i("button", {
          class: q(["ws-home", { "ws-crumb--drop": Q.value && K.value === "" }]),
          title: "Workspace root",
          "aria-label": "Workspace root",
          onClick: t[0] || (t[0] = (e) => s(u)("navigate", "")),
          onDragover: t[1] || (t[1] = j((e) => K.value = "", ["prevent"])),
          onDragleave: t[2] || (t[2] = (e) => K.value = null),
          onDrop: t[3] || (t[3] = (e) => Kt(null))
        }, [
          f(s(A), { icon: "tabler:home" })
        ], 34),
        i("div", Ko, [
          (a(!0), b(M, null, ot(g.value, (e) => (a(), b(M, {
            key: e.id
          }, [
            t[49] || (t[49] = i("span", { class: "ws-sep" }, "/", -1)),
            i("button", {
              class: q(["ws-crumb", { "ws-crumb--drop": Q.value && K.value === e.id }]),
              title: e.name,
              onClick: (v) => s(u)("navigate", e.id),
              onDragover: j((v) => K.value = e.id, ["prevent"]),
              onDragleave: t[4] || (t[4] = (v) => K.value = null),
              onDrop: (v) => Kt(e.id)
            }, $(e.name), 43, Ho)
          ], 64))), 128))
        ]),
        t[51] || (t[51] = i("span", { class: "ws-spacer" }, null, -1)),
        f(s(Ee), {
          modelValue: k.value,
          "onUpdate:modelValue": t[5] || (t[5] = (e) => k.value = e),
          placeholder: "Filter this folder",
          class: "ws-filter"
        }, null, 8, ["modelValue"]),
        f(s(O), {
          icon: U.value === "list" ? "tabler:layout-grid" : "tabler:list",
          label: U.value === "list" ? "Grid view" : "List view",
          size: "sm",
          onClick: re
        }, null, 8, ["icon", "label"]),
        f(s(O), {
          icon: "tabler:upload",
          label: "Upload files",
          size: "sm",
          spin: Wt.value,
          disabled: !Ft.value,
          onClick: t[6] || (t[6] = (e) => ln.value?.click())
        }, null, 8, ["spin", "disabled"]),
        f(s(F), {
          icon: "tabler:plus",
          small: "",
          onClick: t[7] || (t[7] = (e) => L.value = !0)
        }, {
          default: P(() => [...t[50] || (t[50] = [
            x("New", -1)
          ])]),
          _: 1
        }),
        i("input", {
          ref_key: "fileInput",
          ref: ln,
          type: "file",
          multiple: "",
          hidden: "",
          onChange: Gn
        }, null, 544)
      ]),
      E.value ? (a(), z(s(St), {
        key: 0,
        tone: "error",
        onDismiss: t[9] || (t[9] = (e) => E.value = "")
      }, {
        default: P(() => [
          x($(E.value) + " ", 1),
          f(s(F), {
            variant: "ghost",
            small: "",
            onClick: t[8] || (t[8] = (e) => V(c.value))
          }, {
            default: P(() => [...t[52] || (t[52] = [
              x("Retry", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      })) : h("", !0),
      yt.value ? (a(), z(s(St), {
        key: 1,
        onDismiss: t[10] || (t[10] = (e) => yt.value = "")
      }, {
        default: P(() => [
          x($(yt.value), 1)
        ]),
        _: 1
      })) : h("", !0),
      i("div", qo, [
        i("div", {
          class: q(["ws-list-pane", { "ws-list-pane--aside": m.value, "ws-list-pane--drop": dt.value }]),
          onDragover: t[15] || (t[15] = j((e) => dt.value = !Q.value, ["prevent"])),
          onDragleave: t[16] || (t[16] = (e) => dt.value = !1),
          onDrop: Xn
        }, [
          dt.value ? (a(), b("div", Go, [
            f(s(A), { icon: "tabler:upload" }),
            t[53] || (t[53] = x(" Drop to upload", -1))
          ])) : h("", !0),
          I.value ? (a(), z(s(En), {
            key: 1,
            label: "Loading…"
          })) : At.value.length && U.value === "list" ? (a(), b("div", Xo, [
            (a(!0), b(M, null, ot(At.value, (e) => (a(), b("div", {
              key: e.id,
              class: q(["ws-row", {
                "ws-row--sel": m.value?.id === e.id,
                "ws-row--drop": K.value === e.id,
                "ws-row--drag": Q.value === e.id
              }]),
              draggable: d(e, p.WRITE),
              role: "button",
              tabindex: "0",
              onDragstart: (v) => fn(v, e),
              onDragend: gn,
              onDragover: (v) => yn(v, e),
              onDragleave: t[11] || (t[11] = (v) => K.value = null),
              onDrop: (v) => mn(v, e),
              onClick: (v) => rt(e),
              onDblclick: (v) => S(e) ? s(u)("navigate", e.id) : Pt(e),
              onKeydown: [
                xt((v) => rt(e), ["enter"]),
                xt(j((v) => rt(e), ["prevent"]), ["space"]),
                (v) => wn(v, e)
              ],
              onContextmenu: (v) => Tt(e, v)
            }, [
              t[54] || (t[54] = i("span", { class: "ws-edge" }, null, -1)),
              f(s(A), {
                icon: ft(e),
                class: "ws-row-ico",
                style: nt({ color: gt(e) })
              }, null, 8, ["icon", "style"]),
              $t((a(), b("span", Yo, [
                x($(e.name), 1)
              ])), [
                [s(tn)]
              ]),
              f(zn, {
                state: e,
                onRetry: (v) => Rt(e)
              }, null, 8, ["state", "onRetry"]),
              f(s(Dn), { tone: "muted" }, {
                default: P(() => [
                  x($(Ut(e)), 1)
                ]),
                _: 2
              }, 1024),
              i("span", Zo, $(Ln(e.updated_at)), 1),
              i("button", {
                class: "ws-row-menu",
                title: "Actions",
                "aria-label": `Actions for ${e.name}`,
                onClick: j((v) => Tt(e, v), ["stop"])
              }, [
                f(s(A), { icon: "tabler:dots" })
              ], 8, Qo)
            ], 42, Jo))), 128))
          ])) : At.value.length ? (a(), b("div", tr, [
            (a(!0), b(M, null, ot(At.value, (e) => (a(), b("div", {
              key: e.id,
              class: q(["ws-tile", {
                "ws-tile--sel": m.value?.id === e.id,
                "ws-row--drop": K.value === e.id
              }]),
              draggable: d(e, p.WRITE),
              role: "button",
              tabindex: "0",
              onDragstart: (v) => fn(v, e),
              onDragend: gn,
              onDragover: (v) => yn(v, e),
              onDragleave: t[12] || (t[12] = (v) => K.value = null),
              onDrop: (v) => mn(v, e),
              onClick: (v) => rt(e),
              onDblclick: (v) => S(e) ? s(u)("navigate", e.id) : Pt(e),
              onKeydown: [
                xt((v) => rt(e), ["enter"]),
                xt(j((v) => rt(e), ["prevent"]), ["space"]),
                (v) => wn(v, e)
              ],
              onContextmenu: (v) => Tt(e, v)
            }, [
              i("button", {
                class: "ws-row-menu ws-tile-menu",
                title: "Actions",
                "aria-label": `Actions for ${e.name}`,
                onClick: j((v) => Tt(e, v), ["stop"])
              }, [
                f(s(A), { icon: "tabler:dots" })
              ], 8, er),
              f(s(A), {
                icon: ft(e),
                class: "ws-tile-ico",
                style: nt({ color: gt(e) })
              }, null, 8, ["icon", "style"]),
              i("span", {
                class: "ws-tile-name",
                title: e.name
              }, $(e.name), 9, or),
              f(zn, {
                state: e,
                onRetry: (v) => Rt(e)
              }, null, 8, ["state", "onRetry"])
            ], 42, nr))), 128))
          ])) : w.value.length ? (a(), z(s(Zt), {
            key: 4,
            icon: "tabler:search-off",
            title: "No matches",
            hint: `Nothing here matches “${k.value}”.`,
            cta: "Clear filter",
            "cta-icon": "tabler:x",
            onCta: t[13] || (t[13] = (e) => k.value = "")
          }, null, 8, ["hint"])) : Ft.value ? (a(), z(s(Zt), {
            key: 5,
            icon: "tabler:folder-open",
            title: "Empty",
            hint: "Create a folder or entry, or upload files.",
            cta: "New entry",
            "cta-icon": "tabler:plus",
            onCta: t[14] || (t[14] = (e) => L.value = !0)
          })) : (a(), z(s(Zt), {
            key: 6,
            icon: "tabler:folder-open",
            title: "Empty",
            hint: "Nothing has been shared into this folder yet."
          }))
        ], 34),
        m.value && !R.value ? (a(), b(M, { key: 0 }, [
          i("div", {
            class: q(["ws-divider", { resizing: Jt.value }]),
            onPointerdown: ae,
            onPointermove: ie,
            onPointerup: Yt,
            onPointercancel: Yt,
            onLostpointercapture: Yt
          }, null, 34),
          i("aside", {
            class: "ws-preview",
            style: nt({ "--ws-preview-width": Bt.value + "px" })
          }, [
            i("div", rr, [
              f(s(A), {
                icon: ft(m.value),
                style: nt({ color: gt(m.value) })
              }, null, 8, ["icon", "style"]),
              $t((a(), b("span", lr, [
                x($(m.value.name), 1)
              ])), [
                [s(tn)]
              ]),
              t[55] || (t[55] = i("span", { class: "ws-spacer" }, null, -1)),
              m.value.type !== "folder" ? (a(), z(s(O), {
                key: 0,
                icon: "tabler:maximize",
                label: "Open",
                size: "sm",
                onClick: t[17] || (t[17] = (e) => Pt(m.value))
              })) : h("", !0),
              d(m.value, p.ADMIN) ? (a(), z(s(O), {
                key: 1,
                icon: "tabler:share-3",
                label: "Share",
                size: "sm",
                onClick: t[18] || (t[18] = (e) => et.value = m.value)
              })) : h("", !0),
              f(s(O), {
                icon: "tabler:adjustments",
                label: "Properties",
                size: "sm",
                onClick: t[19] || (t[19] = (e) => Nt(m.value))
              }),
              f(s(O), {
                icon: "tabler:x",
                label: "Close",
                size: "sm",
                onClick: t[20] || (t[20] = (e) => m.value = null)
              })
            ]),
            zt(m.value) ? (a(), z(wt, {
              key: 0,
              tag: zt(m.value),
              attrs: un(m.value, "preview"),
              class: "ws-renderer"
            }, null, 8, ["tag", "attrs"])) : (a(), z(_n, {
              key: 1,
              entry: m.value,
              mode: "preview",
              class: "ws-renderer"
            }, null, 8, ["entry"]))
          ], 4)
        ], 64)) : h("", !0)
      ]),
      T.entry ? (a(), z(Oe, {
        key: 2,
        x: T.x,
        y: T.y,
        onClose: X
      }, {
        default: P(() => [
          S(T.entry) ? (a(), b("button", {
            key: 0,
            class: "ws-menu-item",
            onClick: t[21] || (t[21] = (e) => {
              s(u)("navigate", T.entry.id), X();
            })
          }, [
            f(s(A), { icon: "tabler:folder-open" }),
            t[56] || (t[56] = x(" Open", -1))
          ])) : (a(), b(M, { key: 1 }, [
            i("button", {
              class: "ws-menu-item",
              onClick: t[22] || (t[22] = (e) => {
                rt(T.entry), X();
              })
            }, [
              f(s(A), { icon: "tabler:eye" }),
              t[57] || (t[57] = x(" Preview", -1))
            ]),
            i("button", {
              class: "ws-menu-item",
              onClick: t[23] || (t[23] = (e) => Pt(T.entry))
            }, [
              f(s(A), { icon: "tabler:maximize" }),
              t[58] || (t[58] = x(" Open", -1))
            ])
          ], 64)),
          d(T.entry, p.WRITE) ? (a(), b("button", {
            key: 2,
            class: "ws-menu-item",
            onClick: t[24] || (t[24] = (e) => Nt(T.entry))
          }, [
            f(s(A), { icon: "tabler:cursor-text" }),
            t[59] || (t[59] = x(" Rename…", -1))
          ])) : h("", !0),
          d(T.entry, p.WRITE) ? (a(), b("button", {
            key: 3,
            class: "ws-menu-item",
            onClick: t[25] || (t[25] = (e) => Yn(T.entry))
          }, [
            f(s(A), { icon: "tabler:folder-symlink" }),
            t[60] || (t[60] = x(" Move to…", -1))
          ])) : h("", !0),
          d(T.entry, p.ADMIN) ? (a(), b("button", {
            key: 4,
            class: "ws-menu-item",
            onClick: t[26] || (t[26] = (e) => {
              et.value = T.entry, X();
            })
          }, [
            f(s(A), { icon: "tabler:user-plus" }),
            t[61] || (t[61] = x(" Share…", -1))
          ])) : h("", !0),
          i("button", {
            class: "ws-menu-item",
            onClick: t[27] || (t[27] = (e) => Qn(T.entry))
          }, [
            f(s(A), { icon: "tabler:package-export" }),
            t[62] || (t[62] = x(" Export", -1))
          ]),
          d(T.entry, p.DELETE) ? (a(), b("div", ar)) : h("", !0),
          d(T.entry, p.DELETE) ? (a(), b("button", {
            key: 6,
            class: "ws-menu-item ws-menu-danger",
            onClick: t[28] || (t[28] = (e) => Rt(T.entry))
          }, [
            f(s(A), { icon: "tabler:trash" }),
            t[63] || (t[63] = x(" Delete", -1))
          ])) : h("", !0)
        ]),
        _: 1
      }, 8, ["x", "y"])) : h("", !0),
      L.value ? (a(), b("div", {
        key: 3,
        class: "ws-modal",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "ws-new-heading",
        onClick: t[30] || (t[30] = j((e) => L.value = !1, ["self"]))
      }, [
        i("div", ir, [
          i("div", sr, [
            t[64] || (t[64] = x("New entry", -1)),
            t[65] || (t[65] = i("span", { class: "ws-spacer" }, null, -1)),
            f(s(O), {
              icon: "tabler:x",
              label: "Close new entry",
              size: "sm",
              onClick: t[29] || (t[29] = (e) => L.value = !1)
            })
          ]),
          i("div", ur, [
            (a(!0), b(M, null, ot(Mn.value, (e) => (a(), b("button", {
              key: e.value,
              type: "button",
              class: "ws-type-btn",
              title: e.description || e.label,
              onClick: (v) => Un(e)
            }, [
              f(s(A), {
                icon: e.icon,
                style: nt({ color: e.color })
              }, null, 8, ["icon", "style"]),
              i("span", null, $(e.label), 1)
            ], 8, dr))), 128))
          ])
        ])
      ])) : h("", !0),
      B.value?.create?.view && Wn.value ? (a(), b("div", {
        key: 4,
        class: "ws-modal",
        onCreated: bn,
        onClose: lt,
        onClick: j(lt, ["self"])
      }, [
        f(wt, {
          tag: B.value.create.view,
          attrs: Vt.value
        }, null, 8, ["tag", "attrs"])
      ], 32)) : B.value?.create?.view ? (a(), b("div", {
        key: 5,
        class: "ws-modal",
        onCreated: bn,
        onClose: lt,
        onSubmitState: Kn,
        onClick: j(lt, ["self"])
      }, [
        Fn.value ? (a(), b("div", {
          key: 0,
          class: "ws-create-panel ws-create-panel--form",
          role: "dialog",
          "aria-modal": "true",
          "aria-label": `New ${B.value.label}`
        }, [
          i("div", br, [
            x("New " + $(B.value.label), 1),
            t[66] || (t[66] = i("span", { class: "ws-spacer" }, null, -1)),
            f(s(O), {
              icon: "tabler:x",
              label: `Close new ${B.value.label}`,
              size: "sm",
              onClick: lt
            }, null, 8, ["label"])
          ]),
          i("div", pr, [
            f(wt, {
              tag: B.value.create.view,
              attrs: Vt.value,
              "submit-nonce": On.value,
              fill: !1,
              class: "ws-create-mount"
            }, null, 8, ["tag", "attrs", "submit-nonce"])
          ]),
          i("div", vr, [
            f(s(F), {
              variant: "ghost",
              disabled: ut.value,
              onClick: lt
            }, {
              default: P(() => [...t[67] || (t[67] = [
                x("Cancel", -1)
              ])]),
              _: 1
            }, 8, ["disabled"]),
            f(s(F), {
              icon: "tabler:check",
              disabled: ut.value,
              onClick: Vn
            }, {
              default: P(() => [...t[68] || (t[68] = [
                x("Create", -1)
              ])]),
              _: 1
            }, 8, ["disabled"])
          ])
        ], 8, cr)) : (a(), b("div", fr, [
          f(wt, {
            tag: B.value.create.view,
            attrs: Vt.value,
            fill: !1,
            class: "ws-create-mount"
          }, null, 8, ["tag", "attrs"])
        ]))
      ], 32)) : h("", !0),
      Y.value ? (a(), b("div", {
        key: 6,
        class: "ws-modal",
        onClick: t[32] || (t[32] = j((e) => {
          Y.value = null, at.value = null;
        }, ["self"]))
      }, [
        i("div", gr, [
          i("div", mr, "Delete " + $(S(Y.value) ? "folder" : "entry"), 1),
          S(Y.value) ? (a(), b("div", yr, $(s(Me)(at.value)), 1)) : Y.value.type === "file" ? (a(), b("div", kr, "Removes it from the workspace. The file stays in Files.")) : (a(), b("div", wr, "Deletes this entry from the workspace.")),
          i("div", hr, [
            f(s(F), {
              variant: "ghost",
              onClick: t[31] || (t[31] = (e) => {
                Y.value = null, at.value = null;
              })
            }, {
              default: P(() => [...t[69] || (t[69] = [
                x("Cancel", -1)
              ])]),
              _: 1
            }),
            f(s(F), {
              icon: "tabler:trash",
              onClick: te
            }, {
              default: P(() => [...t[70] || (t[70] = [
                x("Delete", -1)
              ])]),
              _: 1
            })
          ])
        ])
      ])) : h("", !0),
      D.open && D.entry ? (a(), b("div", {
        key: 7,
        class: "ws-modal",
        onClick: t[38] || (t[38] = j((e) => D.open = !1, ["self"]))
      }, [
        i("div", {
          ref_key: "propsDialogEl",
          ref: hn,
          class: "ws-dialog"
        }, [
          i("div", Cr, [
            t[71] || (t[71] = x("Properties", -1)),
            t[72] || (t[72] = i("span", { class: "ws-spacer" }, null, -1)),
            f(s(O), {
              icon: "tabler:x",
              label: "Close",
              size: "sm",
              onClick: t[33] || (t[33] = (e) => D.open = !1)
            })
          ]),
          ct.value ? (a(), z(s(St), {
            key: 0,
            tone: "error",
            onDismiss: t[34] || (t[34] = (e) => ct.value = "")
          }, {
            default: P(() => [
              x($(ct.value), 1)
            ]),
            _: 1
          })) : h("", !0),
          f(s(Sn), { label: "Name" }, {
            default: P(() => [
              i("div", xr, [
                f(s(we), {
                  modelValue: D.icon,
                  "onUpdate:modelValue": t[35] || (t[35] = (e) => D.icon = e),
                  fallback: vt.value[D.entry.type]?.icon
                }, null, 8, ["modelValue", "fallback"]),
                f(s(he), {
                  modelValue: D.name,
                  "onUpdate:modelValue": t[36] || (t[36] = (e) => D.name = e)
                }, null, 8, ["modelValue"])
              ])
            ]),
            _: 1
          }),
          f(s(Sn), { label: "Color" }, {
            default: P(() => [
              i("div", $r, [
                (a(), b(M, null, ot(ee, (e) => i("button", {
                  key: e.value,
                  type: "button",
                  class: q(["ws-swatch", { on: D.color === e.value }]),
                  title: e.label,
                  "aria-label": `Use color ${e.label}`,
                  style: nt({ background: e.value || "transparent" }),
                  onClick: (v) => D.color = e.value
                }, [
                  e.value ? h("", !0) : (a(), z(s(A), {
                    key: 0,
                    icon: "tabler:ban"
                  }))
                ], 14, Sr)), 64))
              ])
            ]),
            _: 1
          }),
          i("div", Dr, [
            i("div", null, [
              t[73] || (t[73] = i("span", null, "Type", -1)),
              i("span", null, $(Ut(D.entry)), 1)
            ]),
            i("div", null, [
              t[74] || (t[74] = i("span", null, "Status", -1)),
              i("code", null, $(D.entry.status), 1)
            ]),
            i("div", null, [
              t[75] || (t[75] = i("span", null, "Access", -1)),
              i("code", null, $(_(D.entry.access_level)), 1)
            ]),
            i("div", null, [
              t[76] || (t[76] = i("span", null, "Created", -1)),
              i("code", null, $(sn(D.entry.created_at)), 1)
            ]),
            i("div", null, [
              t[77] || (t[77] = i("span", null, "Updated", -1)),
              i("code", null, $(sn(D.entry.updated_at)), 1)
            ])
          ]),
          i("div", Er, [
            f(s(F), {
              variant: "ghost",
              onClick: t[37] || (t[37] = (e) => D.open = !1)
            }, {
              default: P(() => [...t[78] || (t[78] = [
                x("Close", -1)
              ])]),
              _: 1
            }),
            d(D.entry, p.WRITE) ? (a(), z(s(F), {
              key: 0,
              icon: "tabler:device-floppy",
              onClick: oe
            }, {
              default: P(() => [...t[79] || (t[79] = [
                x("Save", -1)
              ])]),
              _: 1
            })) : h("", !0)
          ])
        ], 512)
      ])) : h("", !0),
      J.value ? (a(), b("div", {
        key: 8,
        class: "ws-modal",
        onClick: t[42] || (t[42] = j((e) => J.value = null, ["self"]))
      }, [
        i("div", _r, [
          i("div", Ar, [
            x("Move “" + $(J.value.name) + "”", 1),
            t[80] || (t[80] = i("span", { class: "ws-spacer" }, null, -1)),
            f(s(O), {
              icon: "tabler:x",
              label: "Close",
              size: "sm",
              onClick: t[39] || (t[39] = (e) => J.value = null)
            })
          ]),
          i("div", zr, [
            i("button", {
              class: "ws-crumb",
              onClick: t[40] || (t[40] = (e) => jt(null))
            }, [
              f(s(A), { icon: "tabler:home" })
            ]),
            (a(!0), b(M, null, ot(qt.value, (e) => (a(), b(M, {
              key: e.id
            }, [
              t[81] || (t[81] = i("span", { class: "ws-sep" }, "/", -1)),
              i("button", {
                class: "ws-crumb",
                onClick: (v) => jt(e.id)
              }, $(e.name), 9, Pr)
            ], 64))), 128))
          ]),
          i("div", Ir, [
            Xt.value ? (a(), z(s(En), {
              key: 0,
              label: "Loading…"
            })) : (a(), b(M, { key: 1 }, [
              (a(!0), b(M, null, ot(Gt.value, (e) => (a(), b("button", {
                key: e.id,
                class: "ws-move-folder",
                onClick: (v) => jt(e.id)
              }, [
                f(s(A), {
                  icon: ft(e),
                  style: nt({ color: gt(e) })
                }, null, 8, ["icon", "style"]),
                i("span", null, $(e.name), 1),
                f(s(A), {
                  icon: "tabler:chevron-right",
                  class: "ws-move-into"
                })
              ], 8, Tr))), 128)),
              Gt.value.length ? h("", !0) : (a(), b("p", jr, "No folders here."))
            ], 64))
          ]),
          i("div", Rr, [
            f(s(F), {
              variant: "ghost",
              onClick: t[41] || (t[41] = (e) => J.value = null)
            }, {
              default: P(() => [...t[82] || (t[82] = [
                x("Cancel", -1)
              ])]),
              _: 1
            }),
            f(s(F), {
              icon: "tabler:folder-symlink",
              disabled: Ht.value === (J.value.parent_id ?? null),
              onClick: Zn
            }, {
              default: P(() => [...t[83] || (t[83] = [
                x("Move here", -1)
              ])]),
              _: 1
            }, 8, ["disabled"])
          ])
        ])
      ])) : h("", !0),
      R.value ? (a(), b("div", Nr, [
        i("div", Br, [
          f(s(O), {
            icon: "tabler:arrow-left",
            label: "Back",
            size: "sm",
            onClick: t[43] || (t[43] = (e) => It())
          }),
          f(s(A), {
            icon: ft(R.value),
            style: nt({ color: gt(R.value) })
          }, null, 8, ["icon", "style"]),
          $t((a(), b("span", Mr, [
            x($(R.value.name), 1)
          ])), [
            [s(tn)]
          ]),
          f(s(Dn), { tone: "muted" }, {
            default: P(() => [
              x($(Ut(R.value)), 1)
            ]),
            _: 1
          }),
          t[84] || (t[84] = i("span", { class: "ws-spacer" }, null, -1)),
          d(R.value, p.ADMIN) ? (a(), z(s(O), {
            key: 0,
            icon: "tabler:share-3",
            label: "Share",
            size: "sm",
            onClick: t[44] || (t[44] = (e) => et.value = R.value)
          })) : h("", !0),
          f(s(O), {
            icon: "tabler:adjustments",
            label: "Properties",
            size: "sm",
            onClick: t[45] || (t[45] = (e) => Nt(R.value))
          }),
          f(s(O), {
            icon: "tabler:x",
            label: "Close",
            size: "sm",
            onClick: t[46] || (t[46] = (e) => It())
          })
        ]),
        zt(R.value) ? (a(), z(wt, {
          key: 0,
          tag: zt(R.value),
          attrs: un(R.value, "full"),
          class: "ws-manage-body"
        }, null, 8, ["tag", "attrs"])) : (a(), z(_n, {
          key: 1,
          entry: R.value,
          mode: "full",
          class: "ws-manage-body"
        }, null, 8, ["entry"]))
      ])) : h("", !0),
      et.value ? (a(), z(Ve, {
        key: 10,
        config: le.value,
        onClose: t[47] || (t[47] = (e) => et.value = null),
        onChanged: t[48] || (t[48] = (e) => V(c.value))
      }, null, 8, ["config"])) : h("", !0)
    ]));
  }
}), Hr = {
  rootComponent: Or,
  plugins: [ve]
};
export {
  Hr as mountConfig
};
//# sourceMappingURL=lazy-mount-BUfIcEiV.js.map
