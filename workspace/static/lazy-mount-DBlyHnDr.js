import { u as ee, a as oe, s as re, B as Qt, b as An, c as le, d as tn, f as Rt, R as ae, P as ie } from "./wc-runtime-B0OetHdg.js";
import { defineComponent as Z, openBlock as a, createElementBlock as p, normalizeClass as H, createBlock as z, unref as c, createVNode as f, createElementVNode as i, createCommentVNode as h, renderSlot as it, toDisplayString as S, withCtx as P, createTextVNode as C, ref as x, onMounted as Bt, watch as Ct, onBeforeUnmount as Mt, withDirectives as kt, vShow as se, nextTick as Yt, withModifiers as I, normalizeStyle as nt, Fragment as B, withKeys as yt, computed as M, renderList as ot, mergeProps as q, resolveComponent as wn, resolveDirective as ue, resolveDynamicComponent as de, reactive as hn, onUnmounted as ce } from "vue";
import { Icon as _ } from "@iconify/vue";
import { d as J, c as wt, u as be, _ as xn, a as pe, b as ve } from "./Notice.vue_vue_type_script_setup_true_lang-Cz2etgDv.js";
import { loadByTagName as _n, on as fe } from "@wippy-fe/proxy";
const ge = ["aria-label", "title", "disabled"], me = {
  key: 0,
  class: "km-spin",
  "aria-hidden": "true"
}, K = /* @__PURE__ */ Z({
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
    return (s, v) => (a(), p("button", {
      class: H(["km-iconbtn", [n.variant !== "plain" && n.variant, n.size !== "md" && n.size, n.active && "on", n.tone && `tone-${n.tone}`]]),
      "aria-label": n.label,
      title: n.label,
      disabled: n.disabled,
      onClick: v[0] || (v[0] = (u) => l("click"))
    }, [
      n.spin ? (a(), p("span", me)) : (a(), z(c(_), {
        key: 1,
        icon: n.icon,
        "aria-hidden": "true"
      }, null, 8, ["icon"]))
    ], 10, ge));
  }
}), ye = { class: "km-search" }, ke = ["value", "placeholder"], we = /* @__PURE__ */ Z({
  __name: "SearchField",
  props: {
    modelValue: {},
    placeholder: {}
  },
  emits: ["update:modelValue"],
  setup(n, { emit: r }) {
    const l = r;
    return (s, v) => (a(), p("div", ye, [
      f(c(_), {
        icon: "tabler:search",
        class: "km-search-ico",
        "aria-hidden": "true"
      }),
      i("input", {
        class: "km-search-input",
        value: n.modelValue,
        placeholder: n.placeholder || "Search",
        onInput: v[0] || (v[0] = (u) => l("update:modelValue", u.target.value))
      }, null, 40, ke),
      n.modelValue ? (a(), p("button", {
        key: 0,
        class: "km-search-clear",
        "aria-label": "Clear search",
        onClick: v[1] || (v[1] = (u) => l("update:modelValue", ""))
      }, [
        f(c(_), {
          icon: "tabler:x",
          "aria-hidden": "true"
        })
      ])) : h("", !0)
    ]));
  }
}), he = {
  key: 0,
  class: "km-pill-dot",
  "aria-hidden": "true"
}, $n = /* @__PURE__ */ Z({
  __name: "Pill",
  props: {
    tone: { default: "muted" },
    dot: { type: Boolean },
    icon: {}
  },
  setup(n) {
    return (r, l) => (a(), p("span", {
      class: H(["km-pill", `t-${n.tone}`])
    }, [
      n.dot ? (a(), p("span", he)) : n.icon ? (a(), z(c(_), {
        key: 1,
        icon: n.icon,
        "aria-hidden": "true"
      }, null, 8, ["icon"])) : h("", !0),
      it(r.$slots, "default")
    ], 2));
  }
}), xe = { class: "km-loading" }, $e = { key: 0 }, Cn = /* @__PURE__ */ Z({
  __name: "Spinner",
  props: {
    label: {}
  },
  setup(n) {
    return (r, l) => (a(), p("div", xe, [
      l[0] || (l[0] = i("span", {
        class: "km-spin lg",
        "aria-hidden": "true"
      }, null, -1)),
      n.label ? (a(), p("span", $e, S(n.label), 1)) : h("", !0)
    ]));
  }
}), Ce = { class: "km-empty" }, Se = { class: "km-empty-title" }, De = {
  key: 0,
  class: "km-empty-hint"
}, Gt = /* @__PURE__ */ Z({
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
    return (s, v) => (a(), p("div", Ce, [
      f(c(_), {
        icon: n.icon,
        class: "km-empty-ico",
        "aria-hidden": "true"
      }, null, 8, ["icon"]),
      i("div", Se, S(n.title), 1),
      n.hint ? (a(), p("p", De, S(n.hint), 1)) : h("", !0),
      n.cta ? (a(), z(J, {
        key: 1,
        icon: n.ctaIcon,
        onClick: v[0] || (v[0] = (u) => l("cta"))
      }, {
        default: P(() => [
          C(S(n.cta), 1)
        ]),
        _: 1
      }, 8, ["icon"])) : h("", !0)
    ]));
  }
}), Ee = [
  { label: "Accent", value: "var(--p-primary-color)" },
  { label: "Muted", value: "var(--p-text-muted-color)" },
  { label: "Soft accent", value: "color-mix(in srgb, var(--p-primary-color) 45%, var(--p-text-color))" },
  { label: "Medium accent", value: "color-mix(in srgb, var(--p-primary-color) 70%, var(--p-text-color))" },
  { label: "Strong accent", value: "color-mix(in srgb, var(--p-primary-color) 85%, var(--p-text-color))" }
];
function Ae(n, r) {
  return {
    "entry-id": n.id,
    route: n.id,
    mode: r,
    "read-only": String(n.access_level != null && (n.access_level & 2) !== 2)
  };
}
const _e = () => ee(), ze = () => oe(), Pe = {
  key: 0,
  class: "ws-renderer-fail"
}, It = /* @__PURE__ */ Z({
  __name: "EntryRenderer",
  props: {
    tag: {},
    attrs: {},
    fill: { type: Boolean, default: !0 }
  },
  setup(n) {
    const r = n, l = x(null), s = x(!1);
    let v = null, u = 0;
    async function $(w) {
      if (!customElements.get(w) && (await _n(w, { timeoutMs: 8e3 }), !customElements.get(w)))
        throw new Error("Content is unavailable.");
    }
    async function A() {
      const w = ++u, k = l.value, g = r.tag, d = { ...r.attrs }, y = r.fill;
      if (s.value = !1, v?.remove(), v = null, !!k) {
        k.replaceChildren();
        try {
          if (await $(g), w !== u || l.value !== k) return;
          const m = customElements.get(g);
          Promise.resolve().then(() => m.preloadImplementation?.()).catch(() => {
          });
          const j = k.ownerDocument.createElement(g);
          for (const [E, W] of Object.entries(d))
            W != null && W !== "" && j.setAttribute(E, String(W));
          j.style.display = "block", j.style.width = "100%", y === !1 || (j.style.height = "100%"), j.style.minHeight = "0", v = j, k.replaceChildren(j);
        } catch {
          w === u && l.value === k && (s.value = !0);
        }
      }
    }
    return Bt(A), Ct(() => [r.tag, JSON.stringify(r.attrs), r.fill], A), Mt(() => {
      u++, v?.remove(), v = null;
    }), (w, k) => (a(), p("div", {
      class: H(["ws-renderer-host", { "ws-renderer-flow": n.fill === !1 }])
    }, [
      s.value ? (a(), p("div", Pe, [
        f(c(wt), { tone: "error" }, {
          default: P(() => [
            k[1] || (k[1] = C("Content is unavailable. ", -1)),
            f(c(J), { onClick: A }, {
              default: P(() => [...k[0] || (k[0] = [
                C("Retry", -1)
              ])]),
              _: 1
            })
          ]),
          _: 1
        })
      ])) : h("", !0),
      kt(i("div", {
        ref_key: "host",
        ref: l,
        class: "ws-renderer-mount"
      }, null, 512), [
        [se, !s.value]
      ])
    ], 2));
  }
}), Te = /* @__PURE__ */ Z({
  __name: "MenuLayer",
  props: {
    x: {},
    y: {}
  },
  emits: ["close"],
  setup(n, { emit: r }) {
    const l = n, s = x(null), v = x(null), u = x({ left: "0px", top: "0px", visibility: "hidden" });
    function $() {
      const w = s.value?.getBoundingClientRect(), k = v.value?.getBoundingClientRect();
      if (!w || !k) return;
      const g = Math.max(0, Math.min(l.x - w.left, w.width - k.width)), d = Math.max(0, Math.min(l.y - w.top, w.height - k.height));
      u.value = { left: `${g}px`, top: `${d}px`, visibility: "visible" };
    }
    Ct(() => [l.x, l.y], () => {
      Yt($);
    }), Bt(() => {
      Yt($), window.addEventListener("resize", $);
    }), Mt(() => window.removeEventListener("resize", $));
    const A = r;
    return (w, k) => (a(), p("div", {
      ref_key: "layer",
      ref: s,
      class: "ws-menu-layer",
      onClick: k[1] || (k[1] = (g) => A("close")),
      onContextmenu: k[2] || (k[2] = I((g) => A("close"), ["prevent"]))
    }, [
      i("div", {
        ref_key: "panel",
        ref: v,
        class: "ws-menu",
        style: nt(u.value),
        onClick: k[0] || (k[0] = I(() => {
        }, ["stop"]))
      }, [
        it(w.$slots, "default")
      ], 4)
    ], 544));
  }
}), je = ["onKeydown"], Ie = {
  class: "ws-dialog",
  role: "dialog",
  "aria-modal": "true",
  "aria-label": "Sharing"
}, Re = { class: "ws-dialog-foot" }, Be = /* @__PURE__ */ Z({
  __name: "ShareHost",
  props: {
    config: {}
  },
  emits: ["close", "changed"],
  setup(n, { emit: r }) {
    const l = n, s = r, v = x(null);
    let u = null;
    const $ = x(!1);
    function A() {
      s("close");
    }
    function w(g) {
      s("changed", g.detail);
    }
    async function k() {
      if ($.value = !1, !!v.value)
        try {
          if (await _n("kickside-share", { timeoutMs: 8e3 }), !customElements.get("kickside-share")) throw new Error("Sharing is unavailable.");
          u = document.createElement("kickside-share"), l.config && u.setAttribute("config", l.config), u.addEventListener("close", A), u.addEventListener("changed", w), v.value.appendChild(u);
        } catch {
          $.value = !0;
        }
    }
    return Bt(k), Ct(() => l.config, (g) => {
      u && g && u.setAttribute("config", g);
    }), Mt(() => {
      u && (u.removeEventListener("close", A), u.removeEventListener("changed", w), u.remove(), u = null);
    }), (g, d) => (a(), p(B, null, [
      i("div", {
        ref_key: "host",
        ref: v,
        class: "ws-share-host"
      }, null, 512),
      $.value ? (a(), p("div", {
        key: 0,
        class: "ws-modal",
        onKeydown: yt(I(A, ["stop"]), ["esc"]),
        onClick: I(A, ["self"])
      }, [
        i("section", Ie, [
          f(c(wt), {
            tone: "error",
            onDismiss: A
          }, {
            default: P(() => [...d[0] || (d[0] = [
              C("Sharing is unavailable.", -1)
            ])]),
            _: 1
          }),
          i("div", Re, [
            f(c(J), {
              "aria-label": "Retry sharing",
              onClick: k
            }, {
              default: P(() => [...d[1] || (d[1] = [
                C("Retry", -1)
              ])]),
              _: 1
            }),
            f(c(J), {
              variant: "ghost",
              onClick: A
            }, {
              default: P(() => [...d[2] || (d[2] = [
                C("Close", -1)
              ])]),
              _: 1
            })
          ])
        ])
      ], 40, je)) : h("", !0)
    ], 64));
  }
}), Me = { class: "ws-cv-section" }, Le = { class: "ws-cv-row" }, Oe = { class: "ws-cv-v" }, Ne = { class: "ws-cv-row" }, We = { class: "ws-cv-v" }, Fe = { class: "ws-cv-row" }, Ve = { class: "ws-cv-v" }, Ue = {
  key: 0,
  class: "ws-cv-section"
}, Ke = {
  key: 0,
  class: "ws-cv-row"
}, He = { class: "ws-cv-v" }, qe = {
  key: 1,
  class: "ws-cv-row"
}, Ge = { class: "ws-cv-v" }, Xe = {
  key: 1,
  class: "ws-cv-section"
}, Je = { class: "ws-cv-k" }, Ye = { class: "ws-cv-v" }, Sn = /* @__PURE__ */ Z({
  __name: "ComponentView",
  props: {
    entry: {},
    mode: {}
  },
  setup(n) {
    const r = n, l = /* @__PURE__ */ new Set(["title", "name", "icon", "type", "status", "color", "renderer"]);
    function s(g) {
      if (g == null || g === "") return null;
      if (typeof g == "number") return new Date(g < 2e10 ? g * 1e3 : g);
      const d = new Date(String(g));
      return isNaN(d.getTime()) ? null : d;
    }
    function v(g) {
      const d = s(g);
      return d ? d.toLocaleString(void 0, { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }) : "";
    }
    const u = M(() => ((r.entry.type || "item").split(".").pop() || "item").replace(/[_-]/g, " ").toUpperCase()), $ = M(() => v(r.entry.created_at)), A = M(() => v(r.entry.updated_at)), w = M(() => {
      const g = r.entry.access_level;
      if (g == null) return "Full (owner)";
      const d = [];
      return g & 1 && d.push("Read"), g & 2 && d.push("Write"), g & 4 && d.push("Delete"), g & 8 && d.push("Admin"), d.length ? d.join(" · ") : "None";
    }), k = M(() => {
      const g = r.entry.meta || {}, d = [];
      for (const [y, m] of Object.entries(g)) {
        if (l.has(y) || m == null || typeof m == "object") continue;
        const j = String(m);
        j !== "" && d.push({ k: y.replace(/[_-]/g, " "), v: j });
      }
      return d;
    });
    return (g, d) => (a(), p("div", {
      class: H(["ws-cv", `ws-cv--${n.mode || "preview"}`])
    }, [
      i("div", Me, [
        i("div", Le, [
          d[0] || (d[0] = i("span", { class: "ws-cv-k" }, "Type", -1)),
          i("span", Oe, S(u.value), 1)
        ]),
        i("div", Ne, [
          d[1] || (d[1] = i("span", { class: "ws-cv-k" }, "Status", -1)),
          i("span", We, S(n.entry.status || "active"), 1)
        ]),
        i("div", Fe, [
          d[2] || (d[2] = i("span", { class: "ws-cv-k" }, "Access", -1)),
          i("span", Ve, S(w.value), 1)
        ])
      ]),
      $.value || A.value ? (a(), p("div", Ue, [
        $.value ? (a(), p("div", Ke, [
          d[3] || (d[3] = i("span", { class: "ws-cv-k" }, "Created", -1)),
          i("span", He, S($.value), 1)
        ])) : h("", !0),
        A.value ? (a(), p("div", qe, [
          d[4] || (d[4] = i("span", { class: "ws-cv-k" }, "Updated", -1)),
          i("span", Ge, S(A.value), 1)
        ])) : h("", !0)
      ])) : h("", !0),
      k.value.length ? (a(), p("div", Xe, [
        d[5] || (d[5] = i("div", { class: "ws-cv-sec-title" }, "Metadata", -1)),
        (a(!0), p(B, null, ot(k.value, (y) => (a(), p("div", {
          key: y.k,
          class: "ws-cv-row"
        }, [
          i("span", Je, S(y.k), 1),
          i("span", Ye, S(y.v), 1)
        ]))), 128))
      ])) : h("", !0)
    ], 2));
  }
});
var zn = {
  name: "SpinnerIcon",
  extends: re
};
function Ze(n) {
  return eo(n) || no(n) || to(n) || Qe();
}
function Qe() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function to(n, r) {
  if (n) {
    if (typeof n == "string") return Zt(n, r);
    var l = {}.toString.call(n).slice(8, -1);
    return l === "Object" && n.constructor && (l = n.constructor.name), l === "Map" || l === "Set" ? Array.from(n) : l === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(l) ? Zt(n, r) : void 0;
  }
}
function no(n) {
  if (typeof Symbol < "u" && n[Symbol.iterator] != null || n["@@iterator"] != null) return Array.from(n);
}
function eo(n) {
  if (Array.isArray(n)) return Zt(n);
}
function Zt(n, r) {
  (r == null || r > n.length) && (r = n.length);
  for (var l = 0, s = Array(r); l < r; l++) s[l] = n[l];
  return s;
}
function oo(n, r, l, s, v, u) {
  return a(), p("svg", q({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, n.pti()), Ze(r[0] || (r[0] = [i("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
zn.render = oo;
var ro = `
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
`, lo = {
  root: function(r) {
    var l = r.props, s = r.instance;
    return ["p-badge p-component", {
      "p-badge-circle": le(l.value) && String(l.value).length === 1,
      "p-badge-dot": An(l.value) && !s.$slots.default,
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
}, ao = Qt.extend({
  name: "badge",
  style: ro,
  classes: lo
}), io = {
  name: "BaseBadge",
  extends: tn,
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
  style: ao,
  provide: function() {
    return {
      $pcBadge: this,
      $parentInstance: this
    };
  }
};
function ht(n) {
  "@babel/helpers - typeof";
  return ht = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(r) {
    return typeof r;
  } : function(r) {
    return r && typeof Symbol == "function" && r.constructor === Symbol && r !== Symbol.prototype ? "symbol" : typeof r;
  }, ht(n);
}
function Dn(n, r, l) {
  return (r = so(r)) in n ? Object.defineProperty(n, r, { value: l, enumerable: !0, configurable: !0, writable: !0 }) : n[r] = l, n;
}
function so(n) {
  var r = uo(n, "string");
  return ht(r) == "symbol" ? r : r + "";
}
function uo(n, r) {
  if (ht(n) != "object" || !n) return n;
  var l = n[Symbol.toPrimitive];
  if (l !== void 0) {
    var s = l.call(n, r);
    if (ht(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (r === "string" ? String : Number)(n);
}
var Pn = {
  name: "Badge",
  extends: io,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return Rt(Dn(Dn({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, co = ["data-p"];
function bo(n, r, l, s, v, u) {
  return a(), p("span", q({
    class: n.cx("root"),
    "data-p": u.dataP
  }, n.ptmi("root")), [it(n.$slots, "default", {}, function() {
    return [C(S(n.value), 1)];
  })], 16, co);
}
Pn.render = bo;
var po = `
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
function xt(n) {
  "@babel/helpers - typeof";
  return xt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(r) {
    return typeof r;
  } : function(r) {
    return r && typeof Symbol == "function" && r.constructor === Symbol && r !== Symbol.prototype ? "symbol" : typeof r;
  }, xt(n);
}
function tt(n, r, l) {
  return (r = vo(r)) in n ? Object.defineProperty(n, r, { value: l, enumerable: !0, configurable: !0, writable: !0 }) : n[r] = l, n;
}
function vo(n) {
  var r = fo(n, "string");
  return xt(r) == "symbol" ? r : r + "";
}
function fo(n, r) {
  if (xt(n) != "object" || !n) return n;
  var l = n[Symbol.toPrimitive];
  if (l !== void 0) {
    var s = l.call(n, r);
    if (xt(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (r === "string" ? String : Number)(n);
}
var go = {
  root: function(r) {
    var l = r.instance, s = r.props;
    return ["p-button p-component", tt(tt(tt(tt(tt(tt(tt(tt(tt({
      "p-button-icon-only": l.hasIcon && !s.label && !s.badge,
      "p-button-vertical": (s.iconPos === "top" || s.iconPos === "bottom") && s.label,
      "p-button-loading": s.loading,
      "p-button-link": s.link || s.variant === "link"
    }, "p-button-".concat(s.severity), s.severity), "p-button-raised", s.raised), "p-button-rounded", s.rounded), "p-button-text", s.text || s.variant === "text"), "p-button-outlined", s.outlined || s.variant === "outlined"), "p-button-sm", s.size === "small"), "p-button-lg", s.size === "large"), "p-button-plain", s.plain), "p-button-fluid", l.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(r) {
    var l = r.props;
    return ["p-button-icon", tt({}, "p-button-icon-".concat(l.iconPos), l.label)];
  },
  label: "p-button-label"
}, mo = Qt.extend({
  name: "button",
  style: po,
  classes: go
}), yo = {
  name: "BaseButton",
  extends: tn,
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
  style: mo,
  provide: function() {
    return {
      $pcButton: this,
      $parentInstance: this
    };
  }
};
function $t(n) {
  "@babel/helpers - typeof";
  return $t = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(r) {
    return typeof r;
  } : function(r) {
    return r && typeof Symbol == "function" && r.constructor === Symbol && r !== Symbol.prototype ? "symbol" : typeof r;
  }, $t(n);
}
function N(n, r, l) {
  return (r = ko(r)) in n ? Object.defineProperty(n, r, { value: l, enumerable: !0, configurable: !0, writable: !0 }) : n[r] = l, n;
}
function ko(n) {
  var r = wo(n, "string");
  return $t(r) == "symbol" ? r : r + "";
}
function wo(n, r) {
  if ($t(n) != "object" || !n) return n;
  var l = n[Symbol.toPrimitive];
  if (l !== void 0) {
    var s = l.call(n, r);
    if ($t(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (r === "string" ? String : Number)(n);
}
var Tn = {
  name: "Button",
  extends: yo,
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
      return q(this.asAttrs, this.a11yAttrs, this.getPTOptions("root"));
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
      return An(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return Rt(N(N(N(N(N(N(N(N(N(N({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return Rt(N(N({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return Rt(N(N({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: zn,
    Badge: Pn
  },
  directives: {
    ripple: ae
  }
}, ho = ["data-p"], xo = ["data-p"];
function $o(n, r, l, s, v, u) {
  var $ = wn("SpinnerIcon"), A = wn("Badge"), w = ue("ripple");
  return n.asChild ? it(n.$slots, "default", {
    key: 1,
    class: H(n.cx("root")),
    a11yAttrs: u.a11yAttrs
  }) : kt((a(), z(de(n.as), q({
    key: 0,
    class: n.cx("root"),
    "data-p": u.dataP
  }, u.attrs), {
    default: P(function() {
      return [it(n.$slots, "default", {}, function() {
        return [n.loading ? it(n.$slots, "loadingicon", q({
          key: 0,
          class: [n.cx("loadingIcon"), n.cx("icon")]
        }, n.ptm("loadingIcon")), function() {
          return [n.loadingIcon ? (a(), p("span", q({
            key: 0,
            class: [n.cx("loadingIcon"), n.cx("icon"), n.loadingIcon]
          }, n.ptm("loadingIcon")), null, 16)) : (a(), z($, q({
            key: 1,
            class: [n.cx("loadingIcon"), n.cx("icon")],
            spin: ""
          }, n.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : it(n.$slots, "icon", q({
          key: 1,
          class: [n.cx("icon")]
        }, n.ptm("icon")), function() {
          return [n.icon ? (a(), p("span", q({
            key: 0,
            class: [n.cx("icon"), n.icon, n.iconClass],
            "data-p": u.dataIconP
          }, n.ptm("icon")), null, 16, ho)) : h("", !0)];
        }), n.label ? (a(), p("span", q({
          key: 2,
          class: n.cx("label")
        }, n.ptm("label"), {
          "data-p": u.dataLabelP
        }), S(n.label), 17, xo)) : h("", !0), n.badge ? (a(), z(A, {
          key: 3,
          value: n.badge,
          class: H(n.badgeClass),
          severity: n.badgeSeverity,
          unstyled: n.unstyled,
          pt: n.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : h("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[w]]);
}
Tn.render = $o;
var Co = `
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
`, So = {
  root: "p-progressspinner",
  spin: "p-progressspinner-spin",
  circle: "p-progressspinner-circle"
}, Do = Qt.extend({
  name: "progressspinner",
  style: Co,
  classes: So
}), Eo = {
  name: "BaseProgressSpinner",
  extends: tn,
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
  style: Do,
  provide: function() {
    return {
      $pcProgressSpinner: this,
      $parentInstance: this
    };
  }
}, jn = {
  name: "ProgressSpinner",
  extends: Eo,
  inheritAttrs: !1,
  computed: {
    svgStyle: function() {
      return {
        "animation-duration": this.animationDuration
      };
    }
  }
}, Ao = ["fill", "stroke-width"];
function _o(n, r, l, s, v, u) {
  return a(), p("div", q({
    class: n.cx("root"),
    role: "progressbar"
  }, n.ptmi("root")), [(a(), p("svg", q({
    class: n.cx("spin"),
    viewBox: "25 25 50 50",
    style: u.svgStyle
  }, n.ptm("spin")), [i("circle", q({
    class: n.cx("circle"),
    cx: "50",
    cy: "50",
    r: "20",
    fill: n.fill,
    "stroke-width": n.strokeWidth,
    strokeMiterlimit: "10"
  }, n.ptm("circle")), null, 16, Ao)], 16))], 16);
}
jn.render = _o;
const zo = { key: 0 }, En = /* @__PURE__ */ Z({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(n) {
    const r = n, l = M(() => r.state.deletion_job === null || ["dead", "cancelled"].includes(r.state.deletion_job?.status || ""));
    return (s, v) => n.state.deleting_at ? (a(), p("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: v[1] || (v[1] = I(() => {
      }, ["stop"])),
      onKeydown: v[2] || (v[2] = I(() => {
      }, ["stop"]))
    }, [
      l.value ? (a(), p(B, { key: 0 }, [
        i("span", null, [
          v[3] || (v[3] = C("Deletion failed", -1)),
          n.state.deletion_job?.last_error ? (a(), p("span", zo, ": " + S(n.state.deletion_job.last_error), 1)) : h("", !0)
        ]),
        f(c(Tn), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: v[0] || (v[0] = I((u) => s.$emit("retry"), ["stop"]))
        })
      ], 64)) : (a(), p(B, { key: 1 }, [
        f(c(jn), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        v[4] || (v[4] = i("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : h("", !0);
  }
});
function gt(n) {
  return !!n && typeof n == "object" && !Array.isArray(n);
}
function Po(n, r) {
  return n;
}
function To(n, r, l) {
  const s = gt(n) ? n : {}, v = [
    s,
    gt(s.data) ? s.data : null,
    gt(s.payload) ? s.payload : null,
    gt(s.detail) ? s.detail : null
  ].filter(Boolean);
  for (const u of v) {
    if (u.event !== "component.meta.changed" && u.event !== "component.deleting" && u.event !== "component.deleted") continue;
    const $ = String(u.component_id || ""), A = String(s.topic || u.topic || "");
    if (!$ && (!A.startsWith("component.") || A === "component.")) continue;
    const w = $ || r || A.slice(10);
    return u.event === "component.deleting" && typeof u.deletion_job_id == "string" && u.deletion_job_id ? { event: u.event, component_id: w, deletion_job_id: u.deletion_job_id } : u.event !== "component.meta.changed" ? { event: u.event, component_id: w } : {
      event: "component.meta.changed",
      component_id: w,
      meta: Po(gt(u.meta) ? u.meta : {}),
      deleted: Array.isArray(u.deleted) ? u.deleted.map(String) : []
    };
  }
  return null;
}
function jo(n, r) {
  const l = To(n, r);
  return l && l.event !== "component.meta.changed" ? l : null;
}
function Io(n, r, l, s) {
  const v = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map();
  function $(k, g) {
    const d = n.value.find((L) => r(L) === k), y = u.get(k), m = g?.job_id || y?.state.deletion_job_id || d?.deletion_job_id, j = y ? y.state.deletion_job_id : d?.deleting_at ? d.deletion_job_id : void 0;
    if ((y || d?.deleting_at) && m === j || m && y?.superseded.has(m)) return;
    const E = {
      deleting_at: y?.state.deleting_at || d?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: m
    }, W = new Set(y?.superseded);
    for (const L of [y?.state.deletion_job_id, d?.deletion_job_id])
      L && L !== m && W.add(L);
    u.set(k, { state: E, superseded: W }), d && (Object.assign(d, E), d.deletion_job = void 0);
  }
  const A = Ct(() => n.value, (k, g = []) => {
    const d = k.filter((y) => !v.has(r(y)));
    for (const y of g)
      v.has(r(y)) || d.some((m) => r(m) === r(y)) || (l?.(r(y)), y.deleting_at && s?.(r(y)));
    if (d.length !== k.length) {
      n.value = d;
      return;
    }
    for (const y of k) {
      y.deleting_at && y.deletion_job === void 0 && !g.includes(y) && (y.deletion_job = null);
      const m = u.get(r(y));
      if (m) {
        const E = y.deletion_job_id;
        y.deleting_at && E && E !== m.state.deletion_job_id && !m.superseded.has(E) && (m.state.deletion_job_id && m.superseded.add(m.state.deletion_job_id), m.state.deletion_job_id = E), E !== m.state.deletion_job_id && (y.deletion_job = void 0), Object.assign(y, m.state);
      }
      const j = g.find((E) => r(E) === r(y));
      y.deletion_job === void 0 && j?.deletion_job_id === y.deletion_job_id && (y.deletion_job = j?.deletion_job);
    }
  }, { immediate: !0 }), w = fe("@message", (k) => {
    const g = jo(k);
    if (!g) return;
    const d = n.value.find((y) => r(y) === g.component_id);
    g.event === "component.deleted" ? (d && !v.has(g.component_id) && (l?.(g.component_id), s?.(g.component_id)), v.add(g.component_id), u.delete(g.component_id), n.value = n.value.filter((y) => r(y) !== g.component_id)) : d && $(g.component_id, { job_id: g.deletion_job_id });
  });
  return Mt(() => {
    A(), typeof w == "function" && w();
  }), { acceptDeletion: $ };
}
const mt = "data-kx-cut-title";
function Ro(n) {
  return n.scrollWidth > n.clientWidth + 1 ? !0 : n.scrollHeight > n.clientHeight + 1;
}
function Xt(n, r) {
  const l = (r ?? n.textContent ?? "").replace(/\s+/g, " ").trim();
  if (l && Ro(n))
    n.hasAttribute(mt) || n.setAttribute(mt, n.getAttribute("title") ?? ""), n.setAttribute("title", l);
  else if (n.hasAttribute(mt)) {
    const s = n.getAttribute(mt) ?? "";
    s ? n.setAttribute("title", s) : n.removeAttribute("title"), n.removeAttribute(mt);
  }
}
const Jt = {
  mounted(n, r) {
    const l = { observer: null, text: r.value };
    n.__kxCut = l, typeof ResizeObserver < "u" && (l.observer = new ResizeObserver(() => Xt(n, l.text)), l.observer.observe(n)), Xt(n, l.text);
  },
  updated(n, r) {
    const l = n.__kxCut;
    l && (l.text = r.value), Xt(n, r.value);
  },
  unmounted(n) {
    n.__kxCut?.observer?.disconnect(), delete n.__kxCut;
  }
}, Bo = { class: "ws-strip" }, Mo = { class: "ws-crumbs" }, Lo = ["title", "onClick", "onDragover", "onDrop"], Oo = { class: "ws-body" }, No = {
  key: 0,
  class: "ws-drop-hint"
}, Wo = {
  key: 2,
  class: "ws-list"
}, Fo = ["draggable", "onDragstart", "onDragover", "onDrop", "onClick", "onDblclick", "onKeydown", "onContextmenu"], Vo = { class: "ws-row-name kx-cut" }, Uo = { class: "ws-age" }, Ko = ["aria-label", "onClick"], Ho = {
  key: 3,
  class: "ws-grid"
}, qo = ["draggable", "onDragstart", "onDragover", "onDrop", "onClick", "onDblclick", "onKeydown", "onContextmenu"], Go = ["aria-label", "onClick"], Xo = ["title"], Jo = { class: "ws-preview-head" }, Yo = { class: "ws-preview-title kx-cut" }, Zo = {
  key: 5,
  class: "ws-menu-div"
}, Qo = { class: "ws-dialog" }, tr = {
  class: "ws-dialog-head",
  id: "ws-new-heading"
}, nr = { class: "ws-type-grid" }, er = ["title", "onClick"], or = { class: "ws-create-panel" }, rr = { class: "ws-dialog" }, lr = { class: "ws-dialog-head" }, ar = {
  key: 0,
  class: "ws-confirm-body"
}, ir = {
  key: 1,
  class: "ws-confirm-body"
}, sr = {
  key: 2,
  class: "ws-confirm-body"
}, ur = { class: "ws-dialog-foot" }, dr = { class: "ws-dialog-head" }, cr = { class: "ws-name-row" }, br = { class: "ws-swatches" }, pr = ["title", "aria-label", "onClick"], vr = { class: "ws-meta-grid" }, fr = { class: "ws-dialog-foot" }, gr = { class: "ws-dialog" }, mr = { class: "ws-dialog-head" }, yr = { class: "ws-move-crumbs" }, kr = ["onClick"], wr = { class: "ws-move-list" }, hr = ["onClick"], xr = {
  key: 0,
  class: "ws-move-none"
}, $r = { class: "ws-dialog-foot" }, Cr = {
  key: 9,
  class: "ws-manage"
}, Sr = { class: "ws-manage-head" }, Dr = { class: "ws-manage-title kx-cut" }, Er = "wc-entry-create", Ar = /* @__PURE__ */ Z({
  __name: "Workspace",
  setup(n) {
    const r = be(), l = _e(), s = ze(), v = { READ: 1, WRITE: 2, DELETE: 4, ADMIN: 8 };
    function u(o, t) {
      const e = o?.access_level;
      return e == null || (Number(e) & t) === t;
    }
    function $(o) {
      return !!o && (o.type === "folder" || !!o.container);
    }
    function A(o) {
      if (o == null) return "Full";
      const t = Number(o), b = [[v.READ, "Read"], [v.WRITE, "Write"], [v.DELETE, "Delete"], [v.ADMIN, "Admin"]].filter(([U]) => (t & U) === U).map(([, U]) => U);
      return b.length ? b.join(" · ") : "None";
    }
    const w = x([]), k = x(""), g = x([]), d = x(null), y = x(null), m = x(null), j = x(!1), E = x(""), W = x(localStorage.getItem("ws-view") || "list"), L = x(!1), O = x(null), nn = x(null), Lt = x(!1), st = x(!1), dt = M(() => {
      const o = {};
      for (const t of r.types.value) o[t.value] = t;
      return o;
    }), In = M(() => {
      const o = /* @__PURE__ */ new Set(), t = /* @__PURE__ */ new Set();
      for (const e of r.types.value) (o.has(e.value) ? t : o).add(e.value);
      return t;
    }), Rn = M(() => r.types.value.filter((o) => o.creatable && !o.picker_excluded && o.create?.view).sort((o, t) => o.value === "folder" ? -1 : t.value === "folder" ? 1 : (o.label || "").localeCompare(t.label || ""))), Ot = M(() => u(y.value, v.WRITE)), St = M(() => {
      const o = k.value.trim().toLowerCase();
      return (o ? w.value.filter((e) => (e.name || "").toLowerCase().includes(o)) : [...w.value]).sort((e, b) => {
        const U = $(e) ? 0 : 1, ft = $(b) ? 0 : 1;
        return U !== ft ? U - ft : (e.name || "").localeCompare(b.name || "", void 0, { sensitivity: "base" });
      });
    });
    function ct(o) {
      return o.icon || o.meta?.icon || dt.value[o.type]?.icon || "tabler:file";
    }
    function bt(o) {
      return o.meta?.color || dt.value[o.type]?.color || "var(--km-muted)";
    }
    function Nt(o) {
      const t = In.value.has(o.type) ? "" : dt.value[o.type]?.label;
      return t ? t.toUpperCase() : ((o.type || "item").split(".").pop() || "item").replace(/[_-]+/g, " ").toUpperCase();
    }
    function en(o) {
      if (o == null || o === "") return null;
      if (typeof o == "number") return new Date(o < 2e10 ? o * 1e3 : o);
      const t = new Date(String(o));
      return isNaN(t.getTime()) ? null : t;
    }
    function Bn(o) {
      const t = en(o);
      if (!t) return "";
      const e = Math.floor((Date.now() - t.getTime()) / 1e3);
      return e < 60 ? "now" : e < 3600 ? Math.floor(e / 60) + "m" : e < 86400 ? Math.floor(e / 3600) + "h" : Math.floor(e / 86400) + "d";
    }
    function on(o) {
      const t = en(o);
      return t ? t.toLocaleString(void 0, { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }) : "—";
    }
    function Dt(o) {
      const t = o.renderer || dt.value[o.type]?.renderer;
      return t ? t.startsWith("/c/") ? t.slice(3) : t : "";
    }
    function rn(o, t) {
      const e = Ae(o, t), b = o.meta?.upload_id;
      return b && (e["source-url"] = `/api/v1/uploads/${b}/raw`, e["content-type"] = o.meta?.content_type || "", e.filename = o.name), e;
    }
    const R = x(null), ln = M(() => String(l.value.route || "").replace(/^\/+|\/+$/g, "").split("/")[0] || "");
    function Et(o) {
      G(), s("navigate", o.id);
    }
    function At() {
      s("navigate", d.value || "");
    }
    async function an() {
      const o = ln.value;
      if (!o) {
        R.value = null, (d.value !== null || w.value.length === 0) && await F(null);
        return;
      }
      let t = w.value.find((b) => b.id === o) || null;
      if (!t)
        try {
          t = await r.get(o);
        } catch (b) {
          E.value = b instanceof Error ? b.message : "failed to open entry";
          return;
        }
      if (!t) {
        E.value = "entry not found";
        return;
      }
      if ($(t)) {
        R.value = null, d.value !== o && await F(o);
        return;
      }
      const e = t.parent_id ?? null;
      (d.value !== e || w.value.length === 0) && await F(e), R.value = t;
    }
    Ct(ln, an);
    let pt = 0;
    async function F(o) {
      const t = o === d.value && w.value.length > 0;
      d.value = o, t || (m.value = null, k.value = "", j.value = !0), G(), E.value = "";
      const e = ++pt;
      try {
        const b = await r.list(o);
        if (e !== pt) return;
        w.value = b;
        const U = m.value;
        if (U && !b.some((ft) => ft.id === U.id) && (m.value = null), g.value = o ? await r.breadcrumbs(o) : [], y.value = o ? await r.get(o) : null, e !== pt) return;
      } catch (b) {
        if (e !== pt) return;
        E.value = b instanceof Error ? b.message : "failed to load", t || (w.value = []);
      } finally {
        e === pt && (j.value = !1);
      }
    }
    function rt(o) {
      if ($(o)) {
        s("navigate", o.id);
        return;
      }
      m.value = m.value?.id === o.id ? null : o;
    }
    const sn = M(() => ({
      type: O.value?.value || "",
      "parent-id": d.value || "",
      mode: "create"
    })), Mn = M(() => O.value?.create?.view === Er);
    function Ln(o) {
      L.value = !1, O.value = o;
    }
    function un() {
      O.value = null, F(d.value);
    }
    function On() {
      F(d.value);
      for (const o of [900, 2200, 4500]) setTimeout(() => F(d.value), o);
    }
    async function dn(o, t) {
      Lt.value = !0, E.value = "";
      try {
        for (const e of o) await r.uploadFile(e, t);
        On();
      } catch (e) {
        E.value = e instanceof Error ? e.message : "upload failed";
      } finally {
        Lt.value = !1;
      }
    }
    async function cn(o, t) {
      await dn(o, t);
    }
    function Nn(o) {
      dn(Array.from(o), d.value);
    }
    function Wn(o) {
      const t = o.target;
      t.files?.length && Nn(t.files), t.value = "";
    }
    function Fn(o) {
      if (o.preventDefault(), st.value = !1, Q.value || !Ot.value) return;
      const t = o.dataTransfer?.files;
      t?.length && cn(Array.from(t), d.value);
    }
    const Q = x(null), V = x(null);
    function bn(o, t) {
      if (!u(t, v.WRITE)) {
        o.preventDefault();
        return;
      }
      Q.value = t.id, o.dataTransfer?.setData("text/plain", t.id);
    }
    function pn() {
      Q.value = null, V.value = null;
    }
    async function Wt(o, t) {
      const e = Q.value;
      if (Q.value = null, V.value = null, !(!e || e === o) && !(t && !u(t, v.WRITE)))
        try {
          await r.move(e, o), F(d.value);
        } catch (b) {
          E.value = b instanceof Error ? b.message : "move failed";
        }
    }
    function vn(o, t) {
      if (o.preventDefault(), o.stopPropagation(), st.value = !1, !$(t)) return;
      if (Q.value) {
        Wt(t.id, t);
        return;
      }
      const e = o.dataTransfer?.files;
      e?.length && u(t, v.WRITE) && cn(Array.from(e), t.id);
    }
    function fn(o, t) {
      $(t) && (o.preventDefault(), V.value = t.id);
    }
    const T = hn({ entry: null, x: 0, y: 0 });
    function _t(o, t) {
      t.preventDefault(), t.stopPropagation(), T.entry = o, T.x = t.clientX, T.y = t.clientY;
    }
    function G() {
      T.entry = null;
    }
    const vt = x("");
    let gn;
    function Vn(o) {
      vt.value = o, clearTimeout(gn), gn = setTimeout(() => {
        vt.value = "";
      }, 1800);
    }
    const X = x(null), Ft = x(null), Vt = x([]), Ut = x([]), Kt = x(!1);
    async function zt(o) {
      Kt.value = !0;
      try {
        Ft.value = o;
        const t = await r.list(o);
        Ut.value = t.filter((e) => $(e) && e.id !== X.value?.id && u(e, v.WRITE)), Vt.value = o ? await r.breadcrumbs(o) : [];
      } catch (t) {
        E.value = t instanceof Error ? t.message : "failed to browse";
      } finally {
        Kt.value = !1;
      }
    }
    function Un(o) {
      G(), X.value = o, zt(d.value);
    }
    async function Kn() {
      const o = X.value;
      if (!o) return;
      const t = Ft.value;
      if (X.value = null, t !== (o.parent_id ?? null))
        try {
          await r.move(o.id, t), Vn(`Moved to ${Vt.value.at(-1)?.name || "root"}`), F(d.value);
        } catch (e) {
          E.value = e instanceof Error ? e.message : "move failed";
        }
    }
    async function Hn(o) {
      G();
      try {
        const t = await r.exportEntry(o.id), e = URL.createObjectURL(t), b = document.createElement("a");
        b.href = e, b.download = `${o.name || "entry"}.kxb`, b.click(), setTimeout(() => URL.revokeObjectURL(e), 1e3);
      } catch (t) {
        E.value = t instanceof Error ? t.message : "export failed";
      }
    }
    function mn(o, t) {
      if (o.key === "ArrowDown" || o.key === "ArrowUp") {
        o.preventDefault();
        const e = o.currentTarget, b = [...e.parentElement?.children || []].filter((ne) => ne.matches?.(".ws-row, .ws-tile")), U = b.indexOf(e);
        b[o.key === "ArrowDown" ? U + 1 : U - 1]?.focus();
      } else o.key === "F2" && u(t, v.WRITE) ? (o.preventDefault(), Tt(t)) : o.key === "Delete" && u(t, v.DELETE) && (o.preventDefault(), Pt(t));
    }
    const Y = x(null), lt = x(null);
    async function Pt(o) {
      if (G(), Y.value = o, lt.value = null, $(o))
        try {
          lt.value = await r.countDescendants(o.id);
        } catch (t) {
          E.value = t instanceof Error ? t.message : "failed to inspect folder";
        }
    }
    async function qn() {
      const o = Y.value;
      if (Y.value = null, lt.value = null, !!o)
        try {
          const t = await r.remove(o.id);
          t.in_progress && Gn(o.id, t), m.value?.id === o.id && (m.value = null), R.value?.id === o.id && At(), F(d.value);
        } catch (t) {
          E.value = t instanceof Error ? t.message : "failed to delete";
        }
    }
    const { acceptDeletion: Gn } = Io(
      w,
      (o) => o.id,
      (o) => {
        m.value?.id === o && (m.value = null);
      },
      () => F(d.value)
    ), D = hn(
      { open: !1, entry: null, name: "", icon: "", color: "" }
    ), Xn = [{ label: "Default", value: "" }, ...Ee], ut = x(""), yn = x(null);
    function Tt(o) {
      G(), D.entry = o, D.name = o.name, D.icon = o.meta?.icon || "", D.color = o.meta?.color || "", ut.value = "", D.open = !0, Yt(() => {
        const t = yn.value?.querySelector('.ws-name-row input[type="text"], .ws-name-row input:not([type])');
        t?.focus(), t?.select();
      });
    }
    async function Jn() {
      if (D.entry) {
        ut.value = "";
        try {
          await r.update(D.entry.id, { name: D.name.trim() || D.entry.name, icon: D.icon, color: D.color }), D.open = !1, F(d.value);
        } catch (o) {
          ut.value = o instanceof Error ? o.message : "failed to save";
        }
      }
    }
    function Yn() {
      W.value = W.value === "list" ? "grid" : "list", localStorage.setItem("ws-view", W.value);
    }
    const et = x(null), Zn = M(() => {
      const o = et.value;
      return o ? JSON.stringify({
        resource_id: o.id,
        title: o.name,
        access_url: `/api/v1/component-access/grants/${o.id}`,
        share_url: `/api/v1/component-access/share/${o.id}`
      }) : "";
    }), jt = x(parseInt(localStorage.getItem("ws-panel-w") || "440", 10)), Ht = x(!1);
    let at = null;
    function Qn(o) {
      o.preventDefault(), at = { pointerId: o.pointerId, x: o.clientX, width: jt.value }, Ht.value = !0, o.currentTarget.setPointerCapture(o.pointerId);
    }
    function te(o) {
      if (!at || o.pointerId !== at.pointerId) return;
      const t = at.width + at.x - o.clientX;
      jt.value = Math.max(280, Math.min(Math.floor(window.innerWidth * 0.92), t));
    }
    function qt() {
      at && (at = null, Ht.value = !1, localStorage.setItem("ws-panel-w", String(jt.value)));
    }
    function kn(o) {
      o.key === "Escape" && (G(), Y.value ? (Y.value = null, lt.value = null) : L.value ? L.value = !1 : O.value ? O.value = null : et.value ? et.value = null : X.value ? X.value = null : D.open ? D.open = !1 : R.value && At());
    }
    return Bt(async () => {
      window.addEventListener("keydown", kn), await r.loadTypes(), r.error.value && (E.value = r.error.value), await an();
    }), ce(() => window.removeEventListener("keydown", kn)), (o, t) => (a(), p("div", {
      class: "ws",
      onClick: G
    }, [
      i("div", Bo, [
        i("button", {
          class: H(["ws-home", { "ws-crumb--drop": Q.value && V.value === "" }]),
          title: "Workspace root",
          "aria-label": "Workspace root",
          onClick: t[0] || (t[0] = (e) => c(s)("navigate", "")),
          onDragover: t[1] || (t[1] = I((e) => V.value = "", ["prevent"])),
          onDragleave: t[2] || (t[2] = (e) => V.value = null),
          onDrop: t[3] || (t[3] = (e) => Wt(null))
        }, [
          f(c(_), { icon: "tabler:home" })
        ], 34),
        i("div", Mo, [
          (a(!0), p(B, null, ot(g.value, (e) => (a(), p(B, {
            key: e.id
          }, [
            t[53] || (t[53] = i("span", { class: "ws-sep" }, "/", -1)),
            i("button", {
              class: H(["ws-crumb", { "ws-crumb--drop": Q.value && V.value === e.id }]),
              title: e.name,
              onClick: (b) => c(s)("navigate", e.id),
              onDragover: I((b) => V.value = e.id, ["prevent"]),
              onDragleave: t[4] || (t[4] = (b) => V.value = null),
              onDrop: (b) => Wt(e.id)
            }, S(e.name), 43, Lo)
          ], 64))), 128))
        ]),
        t[55] || (t[55] = i("span", { class: "ws-spacer" }, null, -1)),
        f(c(we), {
          modelValue: k.value,
          "onUpdate:modelValue": t[5] || (t[5] = (e) => k.value = e),
          placeholder: "Filter this folder",
          class: "ws-filter"
        }, null, 8, ["modelValue"]),
        f(c(K), {
          icon: W.value === "list" ? "tabler:layout-grid" : "tabler:list",
          label: W.value === "list" ? "Grid view" : "List view",
          size: "sm",
          onClick: Yn
        }, null, 8, ["icon", "label"]),
        f(c(K), {
          icon: "tabler:upload",
          label: "Upload files",
          size: "sm",
          spin: Lt.value,
          disabled: !Ot.value,
          onClick: t[6] || (t[6] = (e) => nn.value?.click())
        }, null, 8, ["spin", "disabled"]),
        f(c(J), {
          icon: "tabler:plus",
          small: "",
          onClick: t[7] || (t[7] = (e) => L.value = !0)
        }, {
          default: P(() => [...t[54] || (t[54] = [
            C("New", -1)
          ])]),
          _: 1
        }),
        i("input", {
          ref_key: "fileInput",
          ref: nn,
          type: "file",
          multiple: "",
          hidden: "",
          onChange: Wn
        }, null, 544)
      ]),
      E.value ? (a(), z(c(wt), {
        key: 0,
        tone: "error",
        onDismiss: t[9] || (t[9] = (e) => E.value = "")
      }, {
        default: P(() => [
          C(S(E.value) + " ", 1),
          f(c(J), {
            variant: "ghost",
            small: "",
            onClick: t[8] || (t[8] = (e) => F(d.value))
          }, {
            default: P(() => [...t[56] || (t[56] = [
              C("Retry", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      })) : h("", !0),
      vt.value ? (a(), z(c(wt), {
        key: 1,
        onDismiss: t[10] || (t[10] = (e) => vt.value = "")
      }, {
        default: P(() => [
          C(S(vt.value), 1)
        ]),
        _: 1
      })) : h("", !0),
      i("div", Oo, [
        i("div", {
          class: H(["ws-list-pane", { "ws-list-pane--aside": m.value, "ws-list-pane--drop": st.value }]),
          onDragover: t[15] || (t[15] = I((e) => st.value = !Q.value, ["prevent"])),
          onDragleave: t[16] || (t[16] = (e) => st.value = !1),
          onDrop: Fn
        }, [
          st.value ? (a(), p("div", No, [
            f(c(_), { icon: "tabler:upload" }),
            t[57] || (t[57] = C(" Drop to upload", -1))
          ])) : h("", !0),
          j.value ? (a(), z(c(Cn), {
            key: 1,
            label: "Loading…"
          })) : St.value.length && W.value === "list" ? (a(), p("div", Wo, [
            (a(!0), p(B, null, ot(St.value, (e) => (a(), p("div", {
              key: e.id,
              class: H(["ws-row", {
                "ws-row--sel": m.value?.id === e.id,
                "ws-row--drop": V.value === e.id,
                "ws-row--drag": Q.value === e.id
              }]),
              draggable: u(e, v.WRITE),
              role: "button",
              tabindex: "0",
              onDragstart: (b) => bn(b, e),
              onDragend: pn,
              onDragover: (b) => fn(b, e),
              onDragleave: t[11] || (t[11] = (b) => V.value = null),
              onDrop: (b) => vn(b, e),
              onClick: (b) => rt(e),
              onDblclick: (b) => $(e) ? c(s)("navigate", e.id) : Et(e),
              onKeydown: [
                yt((b) => rt(e), ["enter"]),
                yt(I((b) => rt(e), ["prevent"]), ["space"]),
                (b) => mn(b, e)
              ],
              onContextmenu: (b) => _t(e, b)
            }, [
              t[58] || (t[58] = i("span", { class: "ws-edge" }, null, -1)),
              f(c(_), {
                icon: ct(e),
                class: "ws-row-ico",
                style: nt({ color: bt(e) })
              }, null, 8, ["icon", "style"]),
              kt((a(), p("span", Vo, [
                C(S(e.name), 1)
              ])), [
                [c(Jt)]
              ]),
              f(En, {
                state: e,
                onRetry: (b) => Pt(e)
              }, null, 8, ["state", "onRetry"]),
              f(c($n), { tone: "muted" }, {
                default: P(() => [
                  C(S(Nt(e)), 1)
                ]),
                _: 2
              }, 1024),
              i("span", Uo, S(Bn(e.updated_at)), 1),
              i("button", {
                class: "ws-row-menu",
                title: "Actions",
                "aria-label": `Actions for ${e.name}`,
                onClick: I((b) => _t(e, b), ["stop"])
              }, [
                f(c(_), { icon: "tabler:dots" })
              ], 8, Ko)
            ], 42, Fo))), 128))
          ])) : St.value.length ? (a(), p("div", Ho, [
            (a(!0), p(B, null, ot(St.value, (e) => (a(), p("div", {
              key: e.id,
              class: H(["ws-tile", {
                "ws-tile--sel": m.value?.id === e.id,
                "ws-row--drop": V.value === e.id
              }]),
              draggable: u(e, v.WRITE),
              role: "button",
              tabindex: "0",
              onDragstart: (b) => bn(b, e),
              onDragend: pn,
              onDragover: (b) => fn(b, e),
              onDragleave: t[12] || (t[12] = (b) => V.value = null),
              onDrop: (b) => vn(b, e),
              onClick: (b) => rt(e),
              onDblclick: (b) => $(e) ? c(s)("navigate", e.id) : Et(e),
              onKeydown: [
                yt((b) => rt(e), ["enter"]),
                yt(I((b) => rt(e), ["prevent"]), ["space"]),
                (b) => mn(b, e)
              ],
              onContextmenu: (b) => _t(e, b)
            }, [
              i("button", {
                class: "ws-row-menu ws-tile-menu",
                title: "Actions",
                "aria-label": `Actions for ${e.name}`,
                onClick: I((b) => _t(e, b), ["stop"])
              }, [
                f(c(_), { icon: "tabler:dots" })
              ], 8, Go),
              f(c(_), {
                icon: ct(e),
                class: "ws-tile-ico",
                style: nt({ color: bt(e) })
              }, null, 8, ["icon", "style"]),
              i("span", {
                class: "ws-tile-name",
                title: e.name
              }, S(e.name), 9, Xo),
              f(En, {
                state: e,
                onRetry: (b) => Pt(e)
              }, null, 8, ["state", "onRetry"])
            ], 42, qo))), 128))
          ])) : w.value.length ? (a(), z(c(Gt), {
            key: 4,
            icon: "tabler:search-off",
            title: "No matches",
            hint: `Nothing here matches “${k.value}”.`,
            cta: "Clear filter",
            "cta-icon": "tabler:x",
            onCta: t[13] || (t[13] = (e) => k.value = "")
          }, null, 8, ["hint"])) : Ot.value ? (a(), z(c(Gt), {
            key: 5,
            icon: "tabler:folder-open",
            title: "Empty",
            hint: "Create a folder or entry, or upload files.",
            cta: "New entry",
            "cta-icon": "tabler:plus",
            onCta: t[14] || (t[14] = (e) => L.value = !0)
          })) : (a(), z(c(Gt), {
            key: 6,
            icon: "tabler:folder-open",
            title: "Empty",
            hint: "Nothing has been shared into this folder yet."
          }))
        ], 34),
        m.value && !R.value ? (a(), p(B, { key: 0 }, [
          i("div", {
            class: H(["ws-divider", { resizing: Ht.value }]),
            onPointerdown: Qn,
            onPointermove: te,
            onPointerup: qt,
            onPointercancel: qt,
            onLostpointercapture: qt
          }, null, 34),
          i("aside", {
            class: "ws-preview",
            style: nt({ "--ws-preview-width": jt.value + "px" })
          }, [
            i("div", Jo, [
              f(c(_), {
                icon: ct(m.value),
                style: nt({ color: bt(m.value) })
              }, null, 8, ["icon", "style"]),
              kt((a(), p("span", Yo, [
                C(S(m.value.name), 1)
              ])), [
                [c(Jt)]
              ]),
              t[59] || (t[59] = i("span", { class: "ws-spacer" }, null, -1)),
              m.value.type !== "folder" ? (a(), z(c(K), {
                key: 0,
                icon: "tabler:maximize",
                label: "Open",
                size: "sm",
                onClick: t[17] || (t[17] = (e) => Et(m.value))
              })) : h("", !0),
              u(m.value, v.ADMIN) ? (a(), z(c(K), {
                key: 1,
                icon: "tabler:share-3",
                label: "Share",
                size: "sm",
                onClick: t[18] || (t[18] = (e) => et.value = m.value)
              })) : h("", !0),
              f(c(K), {
                icon: "tabler:adjustments",
                label: "Properties",
                size: "sm",
                onClick: t[19] || (t[19] = (e) => Tt(m.value))
              }),
              f(c(K), {
                icon: "tabler:x",
                label: "Close",
                size: "sm",
                onClick: t[20] || (t[20] = (e) => m.value = null)
              })
            ]),
            Dt(m.value) ? (a(), z(It, {
              key: 0,
              tag: Dt(m.value),
              attrs: rn(m.value, "preview"),
              class: "ws-renderer"
            }, null, 8, ["tag", "attrs"])) : (a(), z(Sn, {
              key: 1,
              entry: m.value,
              mode: "preview",
              class: "ws-renderer"
            }, null, 8, ["entry"]))
          ], 4)
        ], 64)) : h("", !0)
      ]),
      T.entry ? (a(), z(Te, {
        key: 2,
        x: T.x,
        y: T.y,
        onClose: G
      }, {
        default: P(() => [
          $(T.entry) ? (a(), p("button", {
            key: 0,
            class: "ws-menu-item",
            onClick: t[21] || (t[21] = (e) => {
              c(s)("navigate", T.entry.id), G();
            })
          }, [
            f(c(_), { icon: "tabler:folder-open" }),
            t[60] || (t[60] = C(" Open", -1))
          ])) : (a(), p(B, { key: 1 }, [
            i("button", {
              class: "ws-menu-item",
              onClick: t[22] || (t[22] = (e) => {
                rt(T.entry), G();
              })
            }, [
              f(c(_), { icon: "tabler:eye" }),
              t[61] || (t[61] = C(" Preview", -1))
            ]),
            i("button", {
              class: "ws-menu-item",
              onClick: t[23] || (t[23] = (e) => Et(T.entry))
            }, [
              f(c(_), { icon: "tabler:maximize" }),
              t[62] || (t[62] = C(" Open", -1))
            ])
          ], 64)),
          u(T.entry, v.WRITE) ? (a(), p("button", {
            key: 2,
            class: "ws-menu-item",
            onClick: t[24] || (t[24] = (e) => Tt(T.entry))
          }, [
            f(c(_), { icon: "tabler:cursor-text" }),
            t[63] || (t[63] = C(" Rename…", -1))
          ])) : h("", !0),
          u(T.entry, v.WRITE) ? (a(), p("button", {
            key: 3,
            class: "ws-menu-item",
            onClick: t[25] || (t[25] = (e) => Un(T.entry))
          }, [
            f(c(_), { icon: "tabler:folder-symlink" }),
            t[64] || (t[64] = C(" Move to…", -1))
          ])) : h("", !0),
          u(T.entry, v.ADMIN) ? (a(), p("button", {
            key: 4,
            class: "ws-menu-item",
            onClick: t[26] || (t[26] = (e) => {
              et.value = T.entry, G();
            })
          }, [
            f(c(_), { icon: "tabler:user-plus" }),
            t[65] || (t[65] = C(" Share…", -1))
          ])) : h("", !0),
          i("button", {
            class: "ws-menu-item",
            onClick: t[27] || (t[27] = (e) => Hn(T.entry))
          }, [
            f(c(_), { icon: "tabler:package-export" }),
            t[66] || (t[66] = C(" Export", -1))
          ]),
          u(T.entry, v.DELETE) ? (a(), p("div", Zo)) : h("", !0),
          u(T.entry, v.DELETE) ? (a(), p("button", {
            key: 6,
            class: "ws-menu-item ws-menu-danger",
            onClick: t[28] || (t[28] = (e) => Pt(T.entry))
          }, [
            f(c(_), { icon: "tabler:trash" }),
            t[67] || (t[67] = C(" Delete", -1))
          ])) : h("", !0)
        ]),
        _: 1
      }, 8, ["x", "y"])) : h("", !0),
      L.value ? (a(), p("div", {
        key: 3,
        class: "ws-modal",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "ws-new-heading",
        onClick: t[30] || (t[30] = I((e) => L.value = !1, ["self"]))
      }, [
        i("div", Qo, [
          i("div", tr, [
            t[68] || (t[68] = C("New entry", -1)),
            t[69] || (t[69] = i("span", { class: "ws-spacer" }, null, -1)),
            f(c(K), {
              icon: "tabler:x",
              label: "Close new entry",
              size: "sm",
              onClick: t[29] || (t[29] = (e) => L.value = !1)
            })
          ]),
          i("div", nr, [
            (a(!0), p(B, null, ot(Rn.value, (e) => (a(), p("button", {
              key: e.value,
              type: "button",
              class: "ws-type-btn",
              title: e.description || e.label,
              onClick: (b) => Ln(e)
            }, [
              f(c(_), {
                icon: e.icon,
                style: nt({ color: e.color })
              }, null, 8, ["icon", "style"]),
              i("span", null, S(e.label), 1)
            ], 8, er))), 128))
          ])
        ])
      ])) : h("", !0),
      O.value?.create?.view && Mn.value ? (a(), p("div", {
        key: 4,
        class: "ws-modal",
        onCreated: un,
        onClose: t[31] || (t[31] = (e) => O.value = null),
        onClick: t[32] || (t[32] = I((e) => O.value = null, ["self"]))
      }, [
        f(It, {
          tag: O.value.create.view,
          attrs: sn.value
        }, null, 8, ["tag", "attrs"])
      ], 32)) : O.value?.create?.view ? (a(), p("div", {
        key: 5,
        class: "ws-modal",
        onCreated: un,
        onClose: t[33] || (t[33] = (e) => O.value = null),
        onClick: t[34] || (t[34] = I((e) => O.value = null, ["self"]))
      }, [
        i("div", or, [
          f(It, {
            tag: O.value.create.view,
            attrs: sn.value,
            fill: !1,
            class: "ws-create-mount"
          }, null, 8, ["tag", "attrs"])
        ])
      ], 32)) : h("", !0),
      Y.value ? (a(), p("div", {
        key: 6,
        class: "ws-modal",
        onClick: t[36] || (t[36] = I((e) => {
          Y.value = null, lt.value = null;
        }, ["self"]))
      }, [
        i("div", rr, [
          i("div", lr, "Delete " + S($(Y.value) ? "folder" : "entry"), 1),
          $(Y.value) ? (a(), p("div", ar, " Deletes this folder and " + S(lt.value ?? "…") + " entries. Uploaded files stay in Files. ", 1)) : Y.value.type === "file" ? (a(), p("div", ir, "Removes it from the workspace. The file stays in Files.")) : (a(), p("div", sr, "Deletes this entry from the workspace.")),
          i("div", ur, [
            f(c(J), {
              variant: "ghost",
              onClick: t[35] || (t[35] = (e) => {
                Y.value = null, lt.value = null;
              })
            }, {
              default: P(() => [...t[70] || (t[70] = [
                C("Cancel", -1)
              ])]),
              _: 1
            }),
            f(c(J), {
              icon: "tabler:trash",
              onClick: qn
            }, {
              default: P(() => [...t[71] || (t[71] = [
                C("Delete", -1)
              ])]),
              _: 1
            })
          ])
        ])
      ])) : h("", !0),
      D.open && D.entry ? (a(), p("div", {
        key: 7,
        class: "ws-modal",
        onClick: t[42] || (t[42] = I((e) => D.open = !1, ["self"]))
      }, [
        i("div", {
          ref_key: "propsDialogEl",
          ref: yn,
          class: "ws-dialog"
        }, [
          i("div", dr, [
            t[72] || (t[72] = C("Properties", -1)),
            t[73] || (t[73] = i("span", { class: "ws-spacer" }, null, -1)),
            f(c(K), {
              icon: "tabler:x",
              label: "Close",
              size: "sm",
              onClick: t[37] || (t[37] = (e) => D.open = !1)
            })
          ]),
          ut.value ? (a(), z(c(wt), {
            key: 0,
            tone: "error",
            onDismiss: t[38] || (t[38] = (e) => ut.value = "")
          }, {
            default: P(() => [
              C(S(ut.value), 1)
            ]),
            _: 1
          })) : h("", !0),
          f(c(xn), { label: "Name" }, {
            default: P(() => [
              i("div", cr, [
                f(c(pe), {
                  modelValue: D.icon,
                  "onUpdate:modelValue": t[39] || (t[39] = (e) => D.icon = e),
                  fallback: dt.value[D.entry.type]?.icon
                }, null, 8, ["modelValue", "fallback"]),
                f(c(ve), {
                  modelValue: D.name,
                  "onUpdate:modelValue": t[40] || (t[40] = (e) => D.name = e)
                }, null, 8, ["modelValue"])
              ])
            ]),
            _: 1
          }),
          f(c(xn), { label: "Color" }, {
            default: P(() => [
              i("div", br, [
                (a(), p(B, null, ot(Xn, (e) => i("button", {
                  key: e.value,
                  type: "button",
                  class: H(["ws-swatch", { on: D.color === e.value }]),
                  title: e.label,
                  "aria-label": `Use color ${e.label}`,
                  style: nt({ background: e.value || "transparent" }),
                  onClick: (b) => D.color = e.value
                }, [
                  e.value ? h("", !0) : (a(), z(c(_), {
                    key: 0,
                    icon: "tabler:ban"
                  }))
                ], 14, pr)), 64))
              ])
            ]),
            _: 1
          }),
          i("div", vr, [
            i("div", null, [
              t[74] || (t[74] = i("span", null, "Type", -1)),
              i("span", null, S(Nt(D.entry)), 1)
            ]),
            i("div", null, [
              t[75] || (t[75] = i("span", null, "Status", -1)),
              i("code", null, S(D.entry.status), 1)
            ]),
            i("div", null, [
              t[76] || (t[76] = i("span", null, "Access", -1)),
              i("code", null, S(A(D.entry.access_level)), 1)
            ]),
            i("div", null, [
              t[77] || (t[77] = i("span", null, "Created", -1)),
              i("code", null, S(on(D.entry.created_at)), 1)
            ]),
            i("div", null, [
              t[78] || (t[78] = i("span", null, "Updated", -1)),
              i("code", null, S(on(D.entry.updated_at)), 1)
            ])
          ]),
          i("div", fr, [
            f(c(J), {
              variant: "ghost",
              onClick: t[41] || (t[41] = (e) => D.open = !1)
            }, {
              default: P(() => [...t[79] || (t[79] = [
                C("Close", -1)
              ])]),
              _: 1
            }),
            u(D.entry, v.WRITE) ? (a(), z(c(J), {
              key: 0,
              icon: "tabler:device-floppy",
              onClick: Jn
            }, {
              default: P(() => [...t[80] || (t[80] = [
                C("Save", -1)
              ])]),
              _: 1
            })) : h("", !0)
          ])
        ], 512)
      ])) : h("", !0),
      X.value ? (a(), p("div", {
        key: 8,
        class: "ws-modal",
        onClick: t[46] || (t[46] = I((e) => X.value = null, ["self"]))
      }, [
        i("div", gr, [
          i("div", mr, [
            C("Move “" + S(X.value.name) + "”", 1),
            t[81] || (t[81] = i("span", { class: "ws-spacer" }, null, -1)),
            f(c(K), {
              icon: "tabler:x",
              label: "Close",
              size: "sm",
              onClick: t[43] || (t[43] = (e) => X.value = null)
            })
          ]),
          i("div", yr, [
            i("button", {
              class: "ws-crumb",
              onClick: t[44] || (t[44] = (e) => zt(null))
            }, [
              f(c(_), { icon: "tabler:home" })
            ]),
            (a(!0), p(B, null, ot(Vt.value, (e) => (a(), p(B, {
              key: e.id
            }, [
              t[82] || (t[82] = i("span", { class: "ws-sep" }, "/", -1)),
              i("button", {
                class: "ws-crumb",
                onClick: (b) => zt(e.id)
              }, S(e.name), 9, kr)
            ], 64))), 128))
          ]),
          i("div", wr, [
            Kt.value ? (a(), z(c(Cn), {
              key: 0,
              label: "Loading…"
            })) : (a(), p(B, { key: 1 }, [
              (a(!0), p(B, null, ot(Ut.value, (e) => (a(), p("button", {
                key: e.id,
                class: "ws-move-folder",
                onClick: (b) => zt(e.id)
              }, [
                f(c(_), {
                  icon: ct(e),
                  style: nt({ color: bt(e) })
                }, null, 8, ["icon", "style"]),
                i("span", null, S(e.name), 1),
                f(c(_), {
                  icon: "tabler:chevron-right",
                  class: "ws-move-into"
                })
              ], 8, hr))), 128)),
              Ut.value.length ? h("", !0) : (a(), p("p", xr, "No folders here."))
            ], 64))
          ]),
          i("div", $r, [
            f(c(J), {
              variant: "ghost",
              onClick: t[45] || (t[45] = (e) => X.value = null)
            }, {
              default: P(() => [...t[83] || (t[83] = [
                C("Cancel", -1)
              ])]),
              _: 1
            }),
            f(c(J), {
              icon: "tabler:folder-symlink",
              disabled: Ft.value === (X.value.parent_id ?? null),
              onClick: Kn
            }, {
              default: P(() => [...t[84] || (t[84] = [
                C("Move here", -1)
              ])]),
              _: 1
            }, 8, ["disabled"])
          ])
        ])
      ])) : h("", !0),
      R.value ? (a(), p("div", Cr, [
        i("div", Sr, [
          f(c(K), {
            icon: "tabler:arrow-left",
            label: "Back",
            size: "sm",
            onClick: t[47] || (t[47] = (e) => At())
          }),
          f(c(_), {
            icon: ct(R.value),
            style: nt({ color: bt(R.value) })
          }, null, 8, ["icon", "style"]),
          kt((a(), p("span", Dr, [
            C(S(R.value.name), 1)
          ])), [
            [c(Jt)]
          ]),
          f(c($n), { tone: "muted" }, {
            default: P(() => [
              C(S(Nt(R.value)), 1)
            ]),
            _: 1
          }),
          t[85] || (t[85] = i("span", { class: "ws-spacer" }, null, -1)),
          u(R.value, v.ADMIN) ? (a(), z(c(K), {
            key: 0,
            icon: "tabler:share-3",
            label: "Share",
            size: "sm",
            onClick: t[48] || (t[48] = (e) => et.value = R.value)
          })) : h("", !0),
          f(c(K), {
            icon: "tabler:adjustments",
            label: "Properties",
            size: "sm",
            onClick: t[49] || (t[49] = (e) => Tt(R.value))
          }),
          f(c(K), {
            icon: "tabler:x",
            label: "Close",
            size: "sm",
            onClick: t[50] || (t[50] = (e) => At())
          })
        ]),
        Dt(R.value) ? (a(), z(It, {
          key: 0,
          tag: Dt(R.value),
          attrs: rn(R.value, "full"),
          class: "ws-manage-body"
        }, null, 8, ["tag", "attrs"])) : (a(), z(Sn, {
          key: 1,
          entry: R.value,
          mode: "full",
          class: "ws-manage-body"
        }, null, 8, ["entry"]))
      ])) : h("", !0),
      et.value ? (a(), z(Be, {
        key: 10,
        config: Zn.value,
        onClose: t[51] || (t[51] = (e) => et.value = null),
        onChanged: t[52] || (t[52] = (e) => F(d.value))
      }, null, 8, ["config"])) : h("", !0)
    ]));
  }
}), Ir = {
  rootComponent: Ar,
  plugins: [ie]
};
export {
  Ir as mountConfig
};
//# sourceMappingURL=lazy-mount-DBlyHnDr.js.map
