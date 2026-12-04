import { ref as k, provide as vn, inject as fn, computed as j, openBlock as a, createElementBlock as i, mergeProps as m, createElementVNode as h, renderSlot as A, createTextVNode as z, toDisplayString as c, resolveComponent as vt, resolveDirective as Vt, withDirectives as ht, createBlock as P, resolveDynamicComponent as it, withCtx as L, createCommentVNode as d, normalizeClass as R, defineComponent as q, watch as ft, Fragment as E, createVNode as x, unref as u, onMounted as Rt, nextTick as Dt, onBeforeUnmount as yn, renderList as nt, withKeys as gt, withModifiers as pt, vModelText as Et, Transition as kn, h as wn, onUnmounted as $n, createSlots as xn } from "vue";
import { b as Mt, s as Ut, B as et, c as Kt, d as yt, e as ot, f as U, R as Ht, g as Cn } from "./wc-runtime-CvWl7e3g.js";
import { c as Wt, s as Gt, a as M, e as rt, g as Ct, f as Sn, b as qt, d as Xt, _ as Pn, h as Ft, i as An, u as zn, l as In, r as Bn, p as Tn } from "./Disclosure.vue_vue_type_script_setup_true_lang-CTi05ldU.js";
import { Icon as T } from "@iconify/vue";
import { loadByTagName as Yt, host as On } from "@wippy-fe/proxy";
import { a as En } from "./driver-account-types-BMwoSo4L.js";
function Ca() {
  const t = Wt(), n = k(null), e = k(""), o = Gt(async () => {
    try {
      const b = await M.catalog();
      if (!t()) return;
      n.value = b, e.value = "";
    } catch (b) {
      if (!t()) return;
      e.value = rt(b, "Could not load the agent catalog.");
    }
  }, t);
  return vn("catalog", n), Mt(o), { catalog: n, error: e, load: o };
}
function Fn() {
  const t = fn("catalog");
  if (!t) throw new Error("Autocode catalog provider is missing.");
  return j(() => {
    if (!t.value) throw new Error("Autocode catalog is not loaded.");
    return t.value;
  });
}
var Zt = {
  name: "SpinnerIcon",
  extends: Ut
};
function jn(t) {
  return Vn(t) || Nn(t) || _n(t) || Ln();
}
function Ln() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function _n(t, n) {
  if (t) {
    if (typeof t == "string") return kt(t, n);
    var e = {}.toString.call(t).slice(8, -1);
    return e === "Object" && t.constructor && (e = t.constructor.name), e === "Map" || e === "Set" ? Array.from(t) : e === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e) ? kt(t, n) : void 0;
  }
}
function Nn(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function Vn(t) {
  if (Array.isArray(t)) return kt(t);
}
function kt(t, n) {
  (n == null || n > t.length) && (n = t.length);
  for (var e = 0, o = Array(n); e < n; e++) o[e] = t[e];
  return o;
}
function Rn(t, n, e, o, b, r) {
  return a(), i("svg", m({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), jn(n[0] || (n[0] = [h("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Zt.render = Rn;
var Dn = `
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
`, Mn = {
  root: function(n) {
    var e = n.props, o = n.instance;
    return ["p-badge p-component", {
      "p-badge-circle": yt(e.value) && String(e.value).length === 1,
      "p-badge-dot": Kt(e.value) && !o.$slots.default,
      "p-badge-sm": e.size === "small",
      "p-badge-lg": e.size === "large",
      "p-badge-xl": e.size === "xlarge",
      "p-badge-info": e.severity === "info",
      "p-badge-success": e.severity === "success",
      "p-badge-warn": e.severity === "warn",
      "p-badge-danger": e.severity === "danger",
      "p-badge-secondary": e.severity === "secondary",
      "p-badge-contrast": e.severity === "contrast"
    }];
  }
}, Un = et.extend({
  name: "badge",
  style: Dn,
  classes: Mn
}), Kn = {
  name: "BaseBadge",
  extends: ot,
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
  style: Un,
  provide: function() {
    return {
      $pcBadge: this,
      $parentInstance: this
    };
  }
};
function st(t) {
  "@babel/helpers - typeof";
  return st = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(n) {
    return typeof n;
  } : function(n) {
    return n && typeof Symbol == "function" && n.constructor === Symbol && n !== Symbol.prototype ? "symbol" : typeof n;
  }, st(t);
}
function jt(t, n, e) {
  return (n = Hn(n)) in t ? Object.defineProperty(t, n, { value: e, enumerable: !0, configurable: !0, writable: !0 }) : t[n] = e, t;
}
function Hn(t) {
  var n = Wn(t, "string");
  return st(n) == "symbol" ? n : n + "";
}
function Wn(t, n) {
  if (st(t) != "object" || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (e !== void 0) {
    var o = e.call(t, n);
    if (st(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(t);
}
var Jt = {
  name: "Badge",
  extends: Kn,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return U(jt(jt({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, Gn = ["data-p"];
function qn(t, n, e, o, b, r) {
  return a(), i("span", m({
    class: t.cx("root"),
    "data-p": r.dataP
  }, t.ptmi("root")), [A(t.$slots, "default", {}, function() {
    return [z(c(t.value), 1)];
  })], 16, Gn);
}
Jt.render = qn;
var Xn = `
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
function lt(t) {
  "@babel/helpers - typeof";
  return lt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(n) {
    return typeof n;
  } : function(n) {
    return n && typeof Symbol == "function" && n.constructor === Symbol && n !== Symbol.prototype ? "symbol" : typeof n;
  }, lt(t);
}
function N(t, n, e) {
  return (n = Yn(n)) in t ? Object.defineProperty(t, n, { value: e, enumerable: !0, configurable: !0, writable: !0 }) : t[n] = e, t;
}
function Yn(t) {
  var n = Zn(t, "string");
  return lt(n) == "symbol" ? n : n + "";
}
function Zn(t, n) {
  if (lt(t) != "object" || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (e !== void 0) {
    var o = e.call(t, n);
    if (lt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(t);
}
var Jn = {
  root: function(n) {
    var e = n.instance, o = n.props;
    return ["p-button p-component", N(N(N(N(N(N(N(N(N({
      "p-button-icon-only": e.hasIcon && !o.label && !o.badge,
      "p-button-vertical": (o.iconPos === "top" || o.iconPos === "bottom") && o.label,
      "p-button-loading": o.loading,
      "p-button-link": o.link || o.variant === "link"
    }, "p-button-".concat(o.severity), o.severity), "p-button-raised", o.raised), "p-button-rounded", o.rounded), "p-button-text", o.text || o.variant === "text"), "p-button-outlined", o.outlined || o.variant === "outlined"), "p-button-sm", o.size === "small"), "p-button-lg", o.size === "large"), "p-button-plain", o.plain), "p-button-fluid", e.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(n) {
    var e = n.props;
    return ["p-button-icon", N({}, "p-button-icon-".concat(e.iconPos), e.label)];
  },
  label: "p-button-label"
}, Qn = et.extend({
  name: "button",
  style: Xn,
  classes: Jn
}), te = {
  name: "BaseButton",
  extends: ot,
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
  style: Qn,
  provide: function() {
    return {
      $pcButton: this,
      $parentInstance: this
    };
  }
};
function dt(t) {
  "@babel/helpers - typeof";
  return dt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(n) {
    return typeof n;
  } : function(n) {
    return n && typeof Symbol == "function" && n.constructor === Symbol && n !== Symbol.prototype ? "symbol" : typeof n;
  }, dt(t);
}
function B(t, n, e) {
  return (n = ne(n)) in t ? Object.defineProperty(t, n, { value: e, enumerable: !0, configurable: !0, writable: !0 }) : t[n] = e, t;
}
function ne(t) {
  var n = ee(t, "string");
  return dt(n) == "symbol" ? n : n + "";
}
function ee(t, n) {
  if (dt(t) != "object" || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (e !== void 0) {
    var o = e.call(t, n);
    if (dt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(t);
}
var G = {
  name: "Button",
  extends: te,
  inheritAttrs: !1,
  inject: {
    $pcFluid: {
      default: null
    }
  },
  methods: {
    getPTOptions: function(n) {
      var e = n === "root" ? this.ptmi : this.ptm;
      return e(n, {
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
      return m(this.asAttrs, this.a11yAttrs, this.getPTOptions("root"));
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
      return Kt(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return U(B(B(B(B(B(B(B(B(B(B({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return U(B(B({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return U(B(B({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: Zt,
    Badge: Jt
  },
  directives: {
    ripple: Ht
  }
}, oe = ["data-p"], ae = ["data-p"];
function re(t, n, e, o, b, r) {
  var C = vt("SpinnerIcon"), w = vt("Badge"), p = Vt("ripple");
  return t.asChild ? A(t.$slots, "default", {
    key: 1,
    class: R(t.cx("root")),
    a11yAttrs: r.a11yAttrs
  }) : ht((a(), P(it(t.as), m({
    key: 0,
    class: t.cx("root"),
    "data-p": r.dataP
  }, r.attrs), {
    default: L(function() {
      return [A(t.$slots, "default", {}, function() {
        return [t.loading ? A(t.$slots, "loadingicon", m({
          key: 0,
          class: [t.cx("loadingIcon"), t.cx("icon")]
        }, t.ptm("loadingIcon")), function() {
          return [t.loadingIcon ? (a(), i("span", m({
            key: 0,
            class: [t.cx("loadingIcon"), t.cx("icon"), t.loadingIcon]
          }, t.ptm("loadingIcon")), null, 16)) : (a(), P(C, m({
            key: 1,
            class: [t.cx("loadingIcon"), t.cx("icon")],
            spin: ""
          }, t.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : A(t.$slots, "icon", m({
          key: 1,
          class: [t.cx("icon")]
        }, t.ptm("icon")), function() {
          return [t.icon ? (a(), i("span", m({
            key: 0,
            class: [t.cx("icon"), t.icon, t.iconClass],
            "data-p": r.dataIconP
          }, t.ptm("icon")), null, 16, oe)) : d("", !0)];
        }), t.label ? (a(), i("span", m({
          key: 2,
          class: t.cx("label")
        }, t.ptm("label"), {
          "data-p": r.dataLabelP
        }), c(t.label), 17, ae)) : d("", !0), t.badge ? (a(), P(w, {
          key: 3,
          value: t.badge,
          class: R(t.badgeClass),
          severity: t.badgeSeverity,
          unstyled: t.unstyled,
          pt: t.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : d("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[p]]);
}
G.render = re;
const ie = {
  key: 2,
  class: "kx-err",
  role: "alert"
}, se = /* @__PURE__ */ q({
  __name: "share-control",
  props: {
    id: {},
    title: {},
    hideButton: { type: Boolean }
  },
  setup(t, { expose: n }) {
    const e = t, o = k(!1), b = k(null), r = k("");
    function C() {
      o.value = !1;
    }
    return n({ show: () => {
      o.value = !0;
    } }), ft(b, async (w) => {
      if (w) {
        r.value = "";
        try {
          if (customElements.get("kickside-share") || await Yt("kickside-share", { timeoutMs: 8e3 }), b.value !== w) return;
          const p = document.createElement("kickside-share");
          p.setAttribute("config", JSON.stringify({
            resource_id: e.id,
            title: e.title,
            access_url: `/api/v1/component-access/grants/${encodeURIComponent(e.id)}`,
            share_url: `/api/v1/component-access/share/${encodeURIComponent(e.id)}`
          })), p.style.display = "block", p.addEventListener("close", C), w.appendChild(p);
        } catch (p) {
          r.value = rt(p, "Could not open sharing.");
        }
      }
    }), (w, p) => (a(), i(E, null, [
      t.hideButton ? d("", !0) : (a(), i("button", {
        key: 0,
        type: "button",
        class: "ac-icon-btn kx-focus-outline",
        title: "Share",
        "aria-label": "Share",
        onClick: p[0] || (p[0] = (I) => o.value = !0)
      }, [
        x(u(T), { icon: "tabler:share" })
      ])),
      o.value ? (a(), i("div", {
        key: 1,
        ref_key: "shareHost",
        ref: b
      }, null, 512)) : d("", !0),
      r.value ? (a(), i("span", ie, c(r.value), 1)) : d("", !0)
    ], 64));
  }
}), le = ["aria-label", "aria-busy"], de = { class: "ac-dialog-header" }, ce = {
  key: 0,
  class: "kx-modal-head-icon"
}, ue = { class: "ac-dialog-content" }, be = /* @__PURE__ */ q({
  __name: "app-dialog",
  props: {
    title: {},
    wide: { type: Boolean },
    busy: { type: Boolean },
    icon: {}
  },
  emits: ["close"],
  setup(t, { emit: n }) {
    const e = t, o = n, b = k(null);
    let r = null;
    function C(p) {
      p.preventDefault(), e.busy || o("close");
    }
    function w(p) {
      const I = b.value;
      if (!I || p.target !== I) return;
      const v = I.getBoundingClientRect();
      (p.clientX < v.left || p.clientX > v.right || p.clientY < v.top || p.clientY > v.bottom) && C(p);
    }
    return Rt(async () => {
      await Dt();
      const p = b.value;
      !p || p.open || (r = p.getRootNode().activeElement, p.showModal());
    }), yn(() => {
      b.value?.open && b.value.close(), r?.isConnected && r.focus();
    }), (p, I) => (a(), i("dialog", {
      ref_key: "dialog",
      ref: b,
      class: R(["ac-dialog", { "ac-dialog-wide": t.wide }]),
      "aria-label": t.title,
      "aria-modal": "true",
      "aria-busy": t.busy || void 0,
      onCancel: C,
      onClose: I[1] || (I[1] = (v) => !t.busy && o("close")),
      onClick: w
    }, [
      h("header", de, [
        t.icon ? (a(), i("span", ce, [
          x(u(T), {
            icon: t.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ])) : d("", !0),
        h("h2", {
          class: R({ "kx-modal-head-title": t.icon })
        }, c(t.title), 3),
        x(u(G), {
          type: "button",
          text: "",
          rounded: "",
          severity: "secondary",
          "aria-label": "Close dialog",
          disabled: t.busy,
          onClick: I[0] || (I[0] = (v) => o("close"))
        }, {
          default: L(() => [
            x(u(T), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["disabled"])
      ]),
      h("div", ue, [
        A(p.$slots, "default")
      ])
    ], 42, le));
  }
});
var Qt = {
  name: "TimesIcon",
  extends: Ut
};
function ge(t) {
  return ve(t) || me(t) || he(t) || pe();
}
function pe() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function he(t, n) {
  if (t) {
    if (typeof t == "string") return wt(t, n);
    var e = {}.toString.call(t).slice(8, -1);
    return e === "Object" && t.constructor && (e = t.constructor.name), e === "Map" || e === "Set" ? Array.from(t) : e === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e) ? wt(t, n) : void 0;
  }
}
function me(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function ve(t) {
  if (Array.isArray(t)) return wt(t);
}
function wt(t, n) {
  (n == null || n > t.length) && (n = t.length);
  for (var e = 0, o = Array(n); e < n; e++) o[e] = t[e];
  return o;
}
function fe(t, n, e, o, b, r) {
  return a(), i("svg", m({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), ge(n[0] || (n[0] = [h("path", {
    d: "M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Qt.render = fe;
var ye = {
  name: "BaseEditableHolder",
  extends: ot,
  emits: ["update:modelValue", "value-change"],
  props: {
    modelValue: {
      type: null,
      default: void 0
    },
    defaultValue: {
      type: null,
      default: void 0
    },
    name: {
      type: String,
      default: void 0
    },
    invalid: {
      type: Boolean,
      default: void 0
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    formControl: {
      type: Object,
      default: void 0
    }
  },
  inject: {
    $parentInstance: {
      default: void 0
    },
    $pcForm: {
      default: void 0
    },
    $pcFormField: {
      default: void 0
    }
  },
  data: function() {
    return {
      d_value: this.defaultValue !== void 0 ? this.defaultValue : this.modelValue
    };
  },
  watch: {
    modelValue: {
      deep: !0,
      handler: function(n) {
        this.d_value = n;
      }
    },
    defaultValue: function(n) {
      this.d_value = n;
    },
    $formName: {
      immediate: !0,
      handler: function(n) {
        var e, o;
        this.formField = ((e = this.$pcForm) === null || e === void 0 || (o = e.register) === null || o === void 0 ? void 0 : o.call(e, n, this.$formControl)) || {};
      }
    },
    $formControl: {
      immediate: !0,
      handler: function(n) {
        var e, o;
        this.formField = ((e = this.$pcForm) === null || e === void 0 || (o = e.register) === null || o === void 0 ? void 0 : o.call(e, this.$formName, n)) || {};
      }
    },
    $formDefaultValue: {
      immediate: !0,
      handler: function(n) {
        this.d_value !== n && (this.d_value = n);
      }
    },
    $formValue: {
      immediate: !1,
      handler: function(n) {
        var e;
        (e = this.$pcForm) !== null && e !== void 0 && e.getFieldState(this.$formName) && n !== this.d_value && (this.d_value = n);
      }
    }
  },
  formField: {},
  methods: {
    writeValue: function(n, e) {
      var o, b;
      this.controlled && (this.d_value = n, this.$emit("update:modelValue", n)), this.$emit("value-change", n), (o = (b = this.formField).onChange) === null || o === void 0 || o.call(b, {
        originalEvent: e,
        value: n
      });
    },
    // @todo move to @primeuix/utils
    findNonEmpty: function() {
      for (var n = arguments.length, e = new Array(n), o = 0; o < n; o++)
        e[o] = arguments[o];
      return e.find(yt);
    }
  },
  computed: {
    $filled: function() {
      return yt(this.d_value);
    },
    $invalid: function() {
      var n, e;
      return !this.$formNovalidate && this.findNonEmpty(this.invalid, (n = this.$pcFormField) === null || n === void 0 || (n = n.$field) === null || n === void 0 ? void 0 : n.invalid, (e = this.$pcForm) === null || e === void 0 || (e = e.getFieldState(this.$formName)) === null || e === void 0 ? void 0 : e.invalid);
    },
    $formName: function() {
      var n;
      return this.$formNovalidate ? void 0 : this.name || ((n = this.$formControl) === null || n === void 0 ? void 0 : n.name);
    },
    $formControl: function() {
      var n;
      return this.formControl || ((n = this.$pcFormField) === null || n === void 0 ? void 0 : n.formControl);
    },
    $formNovalidate: function() {
      var n;
      return (n = this.$formControl) === null || n === void 0 ? void 0 : n.novalidate;
    },
    $formDefaultValue: function() {
      var n, e;
      return this.findNonEmpty(this.d_value, (n = this.$pcFormField) === null || n === void 0 ? void 0 : n.initialValue, (e = this.$pcForm) === null || e === void 0 || (e = e.initialValues) === null || e === void 0 ? void 0 : e[this.$formName]);
    },
    $formValue: function() {
      var n, e;
      return this.findNonEmpty((n = this.$pcFormField) === null || n === void 0 || (n = n.$field) === null || n === void 0 ? void 0 : n.value, (e = this.$pcForm) === null || e === void 0 || (e = e.getFieldState(this.$formName)) === null || e === void 0 ? void 0 : e.value);
    },
    controlled: function() {
      return this.$inProps.hasOwnProperty("modelValue") || !this.$inProps.hasOwnProperty("modelValue") && !this.$inProps.hasOwnProperty("defaultValue");
    },
    // @deprecated use $filled instead
    filled: function() {
      return this.$filled;
    }
  }
};
const ke = new Intl.DateTimeFormat(void 0, { weekday: "short", hour: "numeric", minute: "2-digit" }), we = {
  five_hour: "5-hour limit",
  seven_day: "Weekly limit",
  seven_day_sonnet: "Weekly Sonnet limit",
  seven_day_opus: "Weekly Opus limit"
}, $t = (t) => we[t] ?? "Usage limit", xt = (t) => ke.format(t);
function $e(t, n) {
  const e = Ct(t, n);
  if (e === "reconnect") return { state: e, label: "Reconnect required", help: Sn(t) };
  if (e === "disabled") return { state: e, label: "Disabled", help: "Enable this account to run tasks with it." };
  if (e === "unavailable")
    return { state: e, label: "Needs attention", help: "Check that the provider is installed and that you have access to this account." };
  const o = t.rate_limits?.windows.find((r) => r.status === "rejected" && r.resets_at && r.resets_at * 1e3 > n);
  if (o?.resets_at) return { state: "cooling", label: `${$t(o.window)} reached, resets ${xt(o.resets_at * 1e3)}`, help: "Use another account or wait for the reset." };
  if (e === "cooling") {
    const r = Date.parse(t.cooldown_until);
    return { state: e, label: `Limited until ${xt(r)}`, help: "Use another account or wait for the reset." };
  }
  const b = t.last_error.match(/^([a-z][a-z0-9_]+)(?=:|$)/)?.[1];
  return b === "rate_limit" ? { state: e, label: "Ready", help: "The last task hit a rate limit. Try again or use another account.", code: b } : t.last_error ? { state: "failed", label: "Needs attention", help: "The last task reported an account error. Check the credential and reconnect if needed.", code: b } : { state: e, label: "Ready", help: "" };
}
const xe = {
  codex: { name: "Codex", hint: "ChatGPT sign-in or an OpenAI API key" },
  claude: { name: "Claude Code", hint: "Claude subscription token" },
  agy: { name: "Antigravity", hint: "Google Antigravity login or Gemini API key" },
  grok: { name: "Grok", hint: "xAI API key" },
  muse: { name: "Muse", hint: "Meta API key or Muse login file" },
  opencode: { name: "OpenCode", hint: "API key or an OpenCode login file" },
  pi: { name: "Pi", hint: "API key or a Pi login file" }
};
function Ce(t, n) {
  return xe[t] ?? { name: n, hint: "Provider credential" };
}
const Se = {
  key: 0,
  class: "ac-chips",
  role: "group",
  "aria-label": "Agent"
}, Pe = ["disabled", "aria-pressed", "onClick"], Ae = ["disabled", "value"], ze = ["value"], Ie = /* @__PURE__ */ q({
  __name: "agent-picker",
  props: {
    agents: {},
    modelValue: {},
    disabled: { type: Boolean }
  },
  emits: ["update:modelValue"],
  setup(t) {
    return (n, e) => t.agents.length <= 6 ? (a(), i("div", Se, [
      (a(!0), i(E, null, nt(t.agents, (o) => (a(), i("button", {
        key: o.id,
        disabled: t.disabled,
        type: "button",
        class: R(["ac-chip kx-focus-halo", { active: t.modelValue === o.id }]),
        "aria-pressed": t.modelValue === o.id,
        onClick: (b) => n.$emit("update:modelValue", o.id)
      }, [
        x(u(T), {
          icon: u(qt)(o.id, t.agents),
          "aria-hidden": "true"
        }, null, 8, ["icon"]),
        z(c(o.title), 1)
      ], 10, Pe))), 128))
    ])) : (a(), i("select", {
      key: 1,
      disabled: t.disabled,
      class: "kx-focus-halo",
      "aria-label": "Agent",
      value: t.modelValue,
      onChange: e[0] || (e[0] = (o) => n.$emit("update:modelValue", o.target.value))
    }, [
      (a(!0), i(E, null, nt(t.agents, (o) => (a(), i("option", {
        key: o.id,
        value: o.id
      }, c(o.title), 9, ze))), 128))
    ], 40, Ae));
  }
});
var Be = `
    .p-toggleswitch {
        display: inline-block;
        width: dt('toggleswitch.width');
        height: dt('toggleswitch.height');
    }

    .p-toggleswitch-input {
        cursor: pointer;
        appearance: none;
        position: absolute;
        top: 0;
        inset-inline-start: 0;
        width: 100%;
        height: 100%;
        padding: 0;
        margin: 0;
        opacity: 0;
        z-index: 1;
        outline: 0 none;
        border-radius: dt('toggleswitch.border.radius');
    }

    .p-toggleswitch-slider {
        cursor: pointer;
        width: 100%;
        height: 100%;
        border-width: dt('toggleswitch.border.width');
        border-style: solid;
        border-color: dt('toggleswitch.border.color');
        background: dt('toggleswitch.background');
        transition:
            background dt('toggleswitch.transition.duration'),
            color dt('toggleswitch.transition.duration'),
            border-color dt('toggleswitch.transition.duration'),
            outline-color dt('toggleswitch.transition.duration'),
            box-shadow dt('toggleswitch.transition.duration');
        border-radius: dt('toggleswitch.border.radius');
        outline-color: transparent;
        box-shadow: dt('toggleswitch.shadow');
    }

    .p-toggleswitch-handle {
        position: absolute;
        top: 50%;
        display: flex;
        justify-content: center;
        align-items: center;
        background: dt('toggleswitch.handle.background');
        color: dt('toggleswitch.handle.color');
        width: dt('toggleswitch.handle.size');
        height: dt('toggleswitch.handle.size');
        inset-inline-start: dt('toggleswitch.gap');
        margin-block-start: calc(-1 * calc(dt('toggleswitch.handle.size') / 2));
        border-radius: dt('toggleswitch.handle.border.radius');
        transition:
            background dt('toggleswitch.transition.duration'),
            color dt('toggleswitch.transition.duration'),
            inset-inline-start dt('toggleswitch.slide.duration'),
            box-shadow dt('toggleswitch.slide.duration');
    }

    .p-toggleswitch.p-toggleswitch-checked .p-toggleswitch-slider {
        background: dt('toggleswitch.checked.background');
        border-color: dt('toggleswitch.checked.border.color');
    }

    .p-toggleswitch.p-toggleswitch-checked .p-toggleswitch-handle {
        background: dt('toggleswitch.handle.checked.background');
        color: dt('toggleswitch.handle.checked.color');
        inset-inline-start: calc(dt('toggleswitch.width') - calc(dt('toggleswitch.handle.size') + dt('toggleswitch.gap')));
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:hover) .p-toggleswitch-slider {
        background: dt('toggleswitch.hover.background');
        border-color: dt('toggleswitch.hover.border.color');
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:hover) .p-toggleswitch-handle {
        background: dt('toggleswitch.handle.hover.background');
        color: dt('toggleswitch.handle.hover.color');
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:hover).p-toggleswitch-checked .p-toggleswitch-slider {
        background: dt('toggleswitch.checked.hover.background');
        border-color: dt('toggleswitch.checked.hover.border.color');
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:hover).p-toggleswitch-checked .p-toggleswitch-handle {
        background: dt('toggleswitch.handle.checked.hover.background');
        color: dt('toggleswitch.handle.checked.hover.color');
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:focus-visible) .p-toggleswitch-slider {
        box-shadow: dt('toggleswitch.focus.ring.shadow');
        outline: dt('toggleswitch.focus.ring.width') dt('toggleswitch.focus.ring.style') dt('toggleswitch.focus.ring.color');
        outline-offset: dt('toggleswitch.focus.ring.offset');
    }

    .p-toggleswitch.p-invalid > .p-toggleswitch-slider {
        border-color: dt('toggleswitch.invalid.border.color');
    }

    .p-toggleswitch.p-disabled {
        opacity: 1;
    }

    .p-toggleswitch.p-disabled .p-toggleswitch-slider {
        background: dt('toggleswitch.disabled.background');
    }

    .p-toggleswitch.p-disabled .p-toggleswitch-handle {
        background: dt('toggleswitch.handle.disabled.background');
    }
`, Te = {
  root: {
    position: "relative"
  }
}, Oe = {
  root: function(n) {
    var e = n.instance, o = n.props;
    return ["p-toggleswitch p-component", {
      "p-toggleswitch-checked": e.checked,
      "p-disabled": o.disabled,
      "p-invalid": e.$invalid
    }];
  },
  input: "p-toggleswitch-input",
  slider: "p-toggleswitch-slider",
  handle: "p-toggleswitch-handle"
}, Ee = et.extend({
  name: "toggleswitch",
  style: Be,
  classes: Oe,
  inlineStyles: Te
}), Fe = {
  name: "BaseToggleSwitch",
  extends: ye,
  props: {
    trueValue: {
      type: null,
      default: !0
    },
    falseValue: {
      type: null,
      default: !1
    },
    readonly: {
      type: Boolean,
      default: !1
    },
    tabindex: {
      type: Number,
      default: null
    },
    inputId: {
      type: String,
      default: null
    },
    inputClass: {
      type: [String, Object],
      default: null
    },
    inputStyle: {
      type: Object,
      default: null
    },
    ariaLabelledby: {
      type: String,
      default: null
    },
    ariaLabel: {
      type: String,
      default: null
    }
  },
  style: Ee,
  provide: function() {
    return {
      $pcToggleSwitch: this,
      $parentInstance: this
    };
  }
}, tn = {
  name: "ToggleSwitch",
  extends: Fe,
  inheritAttrs: !1,
  emits: ["change", "focus", "blur"],
  methods: {
    getPTOptions: function(n) {
      var e = n === "root" ? this.ptmi : this.ptm;
      return e(n, {
        context: {
          checked: this.checked,
          disabled: this.disabled
        }
      });
    },
    onChange: function(n) {
      if (!this.disabled && !this.readonly) {
        var e = this.checked ? this.falseValue : this.trueValue;
        this.writeValue(e, n), this.$emit("change", n);
      }
    },
    onFocus: function(n) {
      this.$emit("focus", n);
    },
    onBlur: function(n) {
      var e, o;
      this.$emit("blur", n), (e = (o = this.formField).onBlur) === null || e === void 0 || e.call(o, n);
    }
  },
  computed: {
    checked: function() {
      return this.d_value === this.trueValue;
    },
    dataP: function() {
      return U({
        checked: this.checked,
        disabled: this.disabled,
        invalid: this.$invalid
      });
    }
  }
}, je = ["data-p-checked", "data-p-disabled", "data-p"], Le = ["id", "checked", "tabindex", "disabled", "readonly", "aria-checked", "aria-labelledby", "aria-label", "aria-invalid"], _e = ["data-p"], Ne = ["data-p"];
function Ve(t, n, e, o, b, r) {
  return a(), i("div", m({
    class: t.cx("root"),
    style: t.sx("root")
  }, r.getPTOptions("root"), {
    "data-p-checked": r.checked,
    "data-p-disabled": t.disabled,
    "data-p": r.dataP
  }), [h("input", m({
    id: t.inputId,
    type: "checkbox",
    role: "switch",
    class: [t.cx("input"), t.inputClass],
    style: t.inputStyle,
    checked: r.checked,
    tabindex: t.tabindex,
    disabled: t.disabled,
    readonly: t.readonly,
    "aria-checked": r.checked,
    "aria-labelledby": t.ariaLabelledby,
    "aria-label": t.ariaLabel,
    "aria-invalid": t.invalid || void 0,
    onFocus: n[0] || (n[0] = function() {
      return r.onFocus && r.onFocus.apply(r, arguments);
    }),
    onBlur: n[1] || (n[1] = function() {
      return r.onBlur && r.onBlur.apply(r, arguments);
    }),
    onChange: n[2] || (n[2] = function() {
      return r.onChange && r.onChange.apply(r, arguments);
    })
  }, r.getPTOptions("input")), null, 16, Le), h("div", m({
    class: t.cx("slider")
  }, r.getPTOptions("slider"), {
    "data-p": r.dataP
  }), [h("div", m({
    class: t.cx("handle")
  }, r.getPTOptions("handle"), {
    "data-p": r.dataP
  }), [A(t.$slots, "handle", {
    checked: r.checked
  })], 16, Ne)], 16, _e)], 16, je);
}
tn.render = Ve;
var Re = `
    .p-tag {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: dt('tag.primary.background');
        color: dt('tag.primary.color');
        font-size: dt('tag.font.size');
        font-weight: dt('tag.font.weight');
        padding: dt('tag.padding');
        border-radius: dt('tag.border.radius');
        gap: dt('tag.gap');
    }

    .p-tag-icon {
        font-size: dt('tag.icon.size');
        width: dt('tag.icon.size');
        height: dt('tag.icon.size');
    }

    .p-tag-rounded {
        border-radius: dt('tag.rounded.border.radius');
    }

    .p-tag-success {
        background: dt('tag.success.background');
        color: dt('tag.success.color');
    }

    .p-tag-info {
        background: dt('tag.info.background');
        color: dt('tag.info.color');
    }

    .p-tag-warn {
        background: dt('tag.warn.background');
        color: dt('tag.warn.color');
    }

    .p-tag-danger {
        background: dt('tag.danger.background');
        color: dt('tag.danger.color');
    }

    .p-tag-secondary {
        background: dt('tag.secondary.background');
        color: dt('tag.secondary.color');
    }

    .p-tag-contrast {
        background: dt('tag.contrast.background');
        color: dt('tag.contrast.color');
    }
`, De = {
  root: function(n) {
    var e = n.props;
    return ["p-tag p-component", {
      "p-tag-info": e.severity === "info",
      "p-tag-success": e.severity === "success",
      "p-tag-warn": e.severity === "warn",
      "p-tag-danger": e.severity === "danger",
      "p-tag-secondary": e.severity === "secondary",
      "p-tag-contrast": e.severity === "contrast",
      "p-tag-rounded": e.rounded
    }];
  },
  icon: "p-tag-icon",
  label: "p-tag-label"
}, Me = et.extend({
  name: "tag",
  style: Re,
  classes: De
}), Ue = {
  name: "BaseTag",
  extends: ot,
  props: {
    value: null,
    severity: null,
    rounded: Boolean,
    icon: String
  },
  style: Me,
  provide: function() {
    return {
      $pcTag: this,
      $parentInstance: this
    };
  }
};
function ct(t) {
  "@babel/helpers - typeof";
  return ct = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(n) {
    return typeof n;
  } : function(n) {
    return n && typeof Symbol == "function" && n.constructor === Symbol && n !== Symbol.prototype ? "symbol" : typeof n;
  }, ct(t);
}
function Ke(t, n, e) {
  return (n = He(n)) in t ? Object.defineProperty(t, n, { value: e, enumerable: !0, configurable: !0, writable: !0 }) : t[n] = e, t;
}
function He(t) {
  var n = We(t, "string");
  return ct(n) == "symbol" ? n : n + "";
}
function We(t, n) {
  if (ct(t) != "object" || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (e !== void 0) {
    var o = e.call(t, n);
    if (ct(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(t);
}
var nn = {
  name: "Tag",
  extends: Ue,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return U(Ke({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, Ge = ["data-p"];
function qe(t, n, e, o, b, r) {
  return a(), i("span", m({
    class: t.cx("root"),
    "data-p": r.dataP
  }, t.ptmi("root")), [t.$slots.icon ? (a(), P(it(t.$slots.icon), m({
    key: 0,
    class: t.cx("icon")
  }, t.ptm("icon")), null, 16, ["class"])) : t.icon ? (a(), i("span", m({
    key: 1,
    class: [t.cx("icon"), t.icon]
  }, t.ptm("icon")), null, 16)) : d("", !0), t.value != null || t.$slots.default ? A(t.$slots, "default", {
    key: 2
  }, function() {
    return [h("span", m({
      class: t.cx("label")
    }, t.ptm("label")), c(t.value), 17)];
  }) : d("", !0)], 16, Ge);
}
nn.render = qe;
var Xe = `
    .p-progressbar {
        display: block;
        position: relative;
        overflow: hidden;
        height: dt('progressbar.height');
        background: dt('progressbar.background');
        border-radius: dt('progressbar.border.radius');
    }

    .p-progressbar-value {
        margin: 0;
        background: dt('progressbar.value.background');
    }

    .p-progressbar-label {
        color: dt('progressbar.label.color');
        font-size: dt('progressbar.label.font.size');
        font-weight: dt('progressbar.label.font.weight');
    }

    .p-progressbar-determinate .p-progressbar-value {
        height: 100%;
        width: 0%;
        position: absolute;
        display: none;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        transition: width 1s ease-in-out;
    }

    .p-progressbar-determinate .p-progressbar-label {
        display: inline-flex;
    }

    .p-progressbar-indeterminate .p-progressbar-value::before {
        content: '';
        position: absolute;
        background: inherit;
        inset-block-start: 0;
        inset-inline-start: 0;
        inset-block-end: 0;
        will-change: inset-inline-start, inset-inline-end;
        animation: p-progressbar-indeterminate-anim 2.1s cubic-bezier(0.65, 0.815, 0.735, 0.395) infinite;
    }

    .p-progressbar-indeterminate .p-progressbar-value::after {
        content: '';
        position: absolute;
        background: inherit;
        inset-block-start: 0;
        inset-inline-start: 0;
        inset-block-end: 0;
        will-change: inset-inline-start, inset-inline-end;
        animation: p-progressbar-indeterminate-anim-short 2.1s cubic-bezier(0.165, 0.84, 0.44, 1) infinite;
        animation-delay: 1.15s;
    }

    @keyframes p-progressbar-indeterminate-anim {
        0% {
            inset-inline-start: -35%;
            inset-inline-end: 100%;
        }
        60% {
            inset-inline-start: 100%;
            inset-inline-end: -90%;
        }
        100% {
            inset-inline-start: 100%;
            inset-inline-end: -90%;
        }
    }
    @-webkit-keyframes p-progressbar-indeterminate-anim {
        0% {
            inset-inline-start: -35%;
            inset-inline-end: 100%;
        }
        60% {
            inset-inline-start: 100%;
            inset-inline-end: -90%;
        }
        100% {
            inset-inline-start: 100%;
            inset-inline-end: -90%;
        }
    }

    @keyframes p-progressbar-indeterminate-anim-short {
        0% {
            inset-inline-start: -200%;
            inset-inline-end: 100%;
        }
        60% {
            inset-inline-start: 107%;
            inset-inline-end: -8%;
        }
        100% {
            inset-inline-start: 107%;
            inset-inline-end: -8%;
        }
    }
    @-webkit-keyframes p-progressbar-indeterminate-anim-short {
        0% {
            inset-inline-start: -200%;
            inset-inline-end: 100%;
        }
        60% {
            inset-inline-start: 107%;
            inset-inline-end: -8%;
        }
        100% {
            inset-inline-start: 107%;
            inset-inline-end: -8%;
        }
    }
`, Ye = {
  root: function(n) {
    var e = n.instance;
    return ["p-progressbar p-component", {
      "p-progressbar-determinate": e.determinate,
      "p-progressbar-indeterminate": e.indeterminate
    }];
  },
  value: "p-progressbar-value",
  label: "p-progressbar-label"
}, Ze = et.extend({
  name: "progressbar",
  style: Xe,
  classes: Ye
}), Je = {
  name: "BaseProgressBar",
  extends: ot,
  props: {
    value: {
      type: Number,
      default: null
    },
    mode: {
      type: String,
      default: "determinate"
    },
    showValue: {
      type: Boolean,
      default: !0
    }
  },
  style: Ze,
  provide: function() {
    return {
      $pcProgressBar: this,
      $parentInstance: this
    };
  }
}, en = {
  name: "ProgressBar",
  extends: Je,
  inheritAttrs: !1,
  computed: {
    progressStyle: function() {
      return {
        width: this.value + "%",
        display: "flex"
      };
    },
    indeterminate: function() {
      return this.mode === "indeterminate";
    },
    determinate: function() {
      return this.mode === "determinate";
    },
    dataP: function() {
      return U({
        determinate: this.determinate,
        indeterminate: this.indeterminate
      });
    }
  }
}, Qe = ["aria-valuenow", "data-p"], to = ["data-p"], no = ["data-p"], eo = ["data-p"];
function oo(t, n, e, o, b, r) {
  return a(), i("div", m({
    role: "progressbar",
    class: t.cx("root"),
    "aria-valuemin": "0",
    "aria-valuenow": t.value,
    "aria-valuemax": "100",
    "data-p": r.dataP
  }, t.ptmi("root")), [r.determinate ? (a(), i("div", m({
    key: 0,
    class: t.cx("value"),
    style: r.progressStyle,
    "data-p": r.dataP
  }, t.ptm("value")), [t.value != null && t.value !== 0 && t.showValue ? (a(), i("div", m({
    key: 0,
    class: t.cx("label"),
    "data-p": r.dataP
  }, t.ptm("label")), [A(t.$slots, "default", {}, function() {
    return [z(c(t.value + "%"), 1)];
  })], 16, no)) : d("", !0)], 16, to)) : r.indeterminate ? (a(), i("div", m({
    key: 1,
    class: t.cx("value"),
    "data-p": r.dataP
  }, t.ptm("value")), null, 16, eo)) : d("", !0)], 16, Qe);
}
en.render = oo;
const ao = {
  key: 0,
  class: "ac-usage-list"
}, ro = { class: "ac-usage-label" }, io = {
  key: 0,
  class: "ac-muted"
}, so = {
  key: 1,
  class: "ac-muted"
}, lo = /* @__PURE__ */ q({
  __name: "account-usage",
  props: {
    account: {}
  },
  setup(t) {
    return (n, e) => t.account.rate_limits?.windows.length ? (a(), i("div", ao, [
      (a(!0), i(E, null, nt(t.account.rate_limits.windows, (o) => (a(), i("div", {
        key: o.window,
        class: "ac-usage-window"
      }, [
        h("div", ro, [
          h("span", null, c(u($t)(o.window)), 1),
          o.resets_at ? (a(), i("span", io, "Resets " + c(u(xt)(o.resets_at * 1e3)), 1)) : d("", !0)
        ]),
        o.utilization !== void 0 || o.status === "rejected" ? (a(), P(u(en), {
          key: 0,
          value: o.utilization === void 0 ? 100 : Math.max(0, Math.min(100, Math.round(o.utilization * 100))),
          "show-value": !1,
          "aria-label": u($t)(o.window),
          class: R(["ac-usage-meter", { "ac-usage-limited": o.status !== "allowed" }])
        }, null, 8, ["value", "aria-label", "class"])) : (a(), i("small", so, c(o.status === "warning" ? "Approaching the limit." : "Within the limit."), 1))
      ]))), 128))
    ])) : d("", !0);
  }
}), co = {
  key: 0,
  class: "ac-row ac-account ac-managed-account"
}, uo = { class: "ac-account-main" }, bo = { class: "ac-row-title" }, go = ["onKeydown"], po = {
  key: 1,
  class: "ac-row-name"
}, ho = { class: "ac-account-summary" }, mo = { class: "ac-muted" }, vo = {
  key: 0,
  class: "ac-hint"
}, fo = {
  key: 1,
  class: "ac-hint"
}, yo = { class: "ac-muted" }, ko = {
  key: 0,
  class: "ac-account-menu"
}, wo = { class: "ac-account-main" }, $o = { class: "ac-row-title" }, xo = ["onKeydown"], Co = {
  key: 1,
  class: "ac-row-name"
}, So = {
  key: 2,
  class: "kx-tag-sm ac-tone"
}, Po = { class: "ac-muted" }, Ao = ["title"], zo = { key: 1 }, Io = {
  key: 0,
  class: "ac-muted"
}, Bo = {
  key: 1,
  class: "ac-muted ac-strong"
}, To = {
  key: 2,
  class: "ac-muted"
}, Oo = {
  key: 3,
  class: "ac-muted ac-mono"
}, Eo = {
  key: 4,
  class: "ac-muted"
}, Fo = {
  key: 5,
  class: "ac-muted"
}, jo = {
  key: 6,
  class: "kx-err ac-small"
}, Lo = { class: "ac-row-actions" }, _o = /* @__PURE__ */ q({
  __name: "account-row",
  props: {
    account: {},
    kindLabel: {},
    ownerLabel: {},
    management: { type: Boolean },
    editCredentials: { type: Boolean, default: !0 },
    nativeReconnect: { type: Boolean }
  },
  emits: ["toggle", "rename", "remove", "edit"],
  setup(t, { emit: n }) {
    const e = t, o = n, b = { reconnect: "Reconnect required", ready: "ready", cooling: "cooling down", disabled: "disabled", unavailable: "unavailable" }, r = Xt(), C = j(() => Ct(e.account, r.value)), w = j(() => $e(e.account, r.value)), p = j(() => ({ reconnect: "danger", ready: "success", cooling: "warn", disabled: "secondary", unavailable: "warn", failed: "danger" })[w.value.state]), I = k(), v = k(), X = j(() => [
      ...e.account.writable ? [
        { label: "Rename", icon: "tabler:pencil", command: K },
        ...e.editCredentials ? [{ label: e.nativeReconnect || e.account.reconnect_required ? "Reconnect" : "Edit credential", icon: "tabler:key", command: () => o("edit") }] : [],
        { label: e.account.enabled ? "Disable" : "Enable", icon: "tabler:power", command: () => o("toggle") }
      ] : [],
      ...e.account.shareable ? [{ label: "Share", icon: "tabler:share", command: () => v.value?.show() }] : [],
      ...e.account.deletable ? [{ label: "Delete", icon: "tabler:trash", command: () => o("remove") }] : []
    ]), Y = j(() => e.account.mine ? "" : e.management ? `Owned by ${e.ownerLabel}` : `Shared with you by ${e.ownerLabel}`), S = k(!1), D = k(""), _ = k(null);
    function K() {
      D.value = e.account.label, S.value = !0, Dt(() => _.value?.select());
    }
    function O() {
      if (!S.value) return;
      S.value = !1;
      const F = D.value.trim();
      F && F !== e.account.label && o("rename", F);
    }
    return (F, $) => t.management ? (a(), i("li", co, [
      h("div", uo, [
        h("div", bo, [
          S.value ? ht((a(), i("input", {
            key: 0,
            ref_key: "input",
            ref: _,
            "onUpdate:modelValue": $[0] || ($[0] = (y) => D.value = y),
            class: "ac-rename kx-focus-halo",
            "aria-label": "Account label",
            onKeydown: [
              gt(pt(O, ["prevent"]), ["enter"]),
              $[1] || ($[1] = gt(pt((y) => S.value = !1, ["prevent"]), ["escape"]))
            ],
            onBlur: O
          }, null, 40, go)), [
            [Et, D.value]
          ]) : (a(), i("span", po, c(t.account.label), 1))
        ]),
        h("div", ho, [
          x(u(nn), {
            severity: p.value,
            value: w.value.label
          }, null, 8, ["severity", "value"]),
          h("span", mo, [
            z(c(t.kindLabel), 1),
            Y.value ? (a(), i(E, { key: 0 }, [
              z(" · " + c(Y.value), 1)
            ], 64)) : d("", !0)
          ])
        ]),
        w.value.help ? (a(), i("p", vo, c(w.value.help), 1)) : d("", !0),
        t.account.subscription ? (a(), i("p", fo, "A subscription login runs tasks for its owner.")) : d("", !0),
        A(F.$slots, "usage", { account: t.account }, () => [
          x(lo, { account: t.account }, null, 8, ["account"])
        ]),
        h("span", yo, [
          z(c(t.account.runs_day) + " " + c(t.account.runs_day === 1 ? "task" : "tasks") + " in the last 24 hours", 1),
          t.account.failures_day ? (a(), i(E, { key: 0 }, [
            z(" · " + c(t.account.failures_day) + " failed", 1)
          ], 64)) : d("", !0)
        ]),
        w.value.code ? (a(), P(Pn, {
          key: 2,
          class: "ac-account-details",
          label: "Technical details"
        }, {
          default: L(() => [
            h("code", null, c(w.value.code), 1)
          ]),
          _: 1
        })) : d("", !0)
      ]),
      X.value.length ? (a(), i("div", ko, [
        x(u(G), {
          type: "button",
          text: "",
          rounded: "",
          severity: "secondary",
          size: "small",
          "aria-label": `Actions for ${t.account.label}`,
          "aria-haspopup": "menu",
          onClick: $[2] || ($[2] = (y) => I.value?.toggle(y))
        }, {
          icon: L(() => [
            x(u(T), {
              icon: "tabler:dots",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["aria-label"]),
        x(u(Cn), {
          ref_key: "actions",
          ref: I,
          model: X.value,
          popup: "",
          "append-to": "self",
          "aria-label": `Actions for ${t.account.label}`
        }, {
          itemicon: L(({ item: y }) => [
            y.icon ? (a(), P(u(T), {
              key: 0,
              icon: y.icon,
              "aria-hidden": "true"
            }, null, 8, ["icon"])) : d("", !0)
          ]),
          _: 1
        }, 8, ["model", "aria-label"]),
        t.account.shareable ? (a(), P(se, {
          key: 0,
          ref_key: "share",
          ref: v,
          id: t.account.id,
          title: t.account.label,
          "hide-button": ""
        }, null, 8, ["id", "title"])) : d("", !0)
      ])) : d("", !0)
    ])) : (a(), i("li", {
      key: 1,
      class: R(["ac-row ac-account ac-hover-actions", { off: !t.account.enabled || !t.account.usable }])
    }, [
      h("div", wo, [
        h("div", $o, [
          h("span", {
            class: R(["kx-tag-sm ac-tone", C.value])
          }, c(b[C.value]), 3),
          S.value ? ht((a(), i("input", {
            key: 0,
            ref_key: "input",
            ref: _,
            "onUpdate:modelValue": $[3] || ($[3] = (y) => D.value = y),
            class: "ac-rename kx-focus-halo",
            "aria-label": "Account label",
            onKeydown: [
              gt(pt(O, ["prevent"]), ["enter"]),
              $[4] || ($[4] = gt(pt((y) => S.value = !1, ["prevent"]), ["escape"]))
            ],
            onBlur: O
          }, null, 40, xo)), [
            [Et, D.value]
          ]) : (a(), i("span", Co, c(t.account.label), 1)),
          t.account.subscription ? (a(), i("span", So, "personal")) : d("", !0)
        ]),
        h("div", Po, [
          z(c(t.kindLabel) + " · " + c(t.account.runs_day) + " " + c(t.account.runs_day === 1 ? "task" : "tasks") + " in the last 24 hours · " + c(t.account.failures_day) + " " + c(t.account.failures_day === 1 ? "failure" : "failures") + " · ", 1),
          t.account.last_used_at ? (a(), i("span", {
            key: 0,
            title: u(Ft)(t.account.last_used_at)
          }, "last used " + c(u(An)(t.account.last_used_at, u(r))), 9, Ao)) : (a(), i("span", zo, "never used"))
        ]),
        Y.value ? (a(), i("div", Io, c(Y.value), 1)) : d("", !0),
        !t.account.usable && C.value !== "reconnect" ? (a(), i("div", Bo, [
          x(u(T), { icon: "tabler:lock" }),
          z(" " + c(t.account.unavailable_reason || "Account unavailable for tasks"), 1)
        ])) : t.account.subscription ? (a(), i("div", To, "Subscription login: personal use only")) : d("", !0),
        t.account.endpoint ? (a(), i("div", Oo, c(t.account.endpoint.protocol) + " · " + c(t.account.endpoint.base_url) + c(t.account.endpoint.model ? " · " + t.account.endpoint.model : ""), 1)) : d("", !0),
        C.value === "cooling" && t.account.cooldown_until ? (a(), i("div", Eo, "Available at " + c(u(Ft)(t.account.cooldown_until)), 1)) : d("", !0),
        (a(!0), i(E, null, nt(t.account.rate_limits?.windows ?? [], (y) => (a(), i("div", {
          key: y.window,
          class: "ac-muted"
        }, [
          z(c(y.window.replace("seven_day", "7-day").replace("five_hour", "5-hour").replaceAll("_", " ")) + ": " + c(y.utilization === void 0 ? y.status : `${Math.round(y.utilization * 100)}% used`), 1),
          y.resets_at ? (a(), i(E, { key: 0 }, [
            z(", resets " + c(new Date(y.resets_at * 1e3).toLocaleString(void 0, { weekday: "short", hour: "2-digit", minute: "2-digit" })), 1)
          ], 64)) : d("", !0)
        ]))), 128)),
        t.account.rate_limits?.overage_status ? (a(), i("div", Fo, "Overage: " + c(t.account.rate_limits.overage_status) + c(t.account.rate_limits.overage_disabled_reason ? " · " + t.account.rate_limits.overage_disabled_reason : ""), 1)) : d("", !0),
        t.account.last_error ? (a(), i("div", jo, c(C.value === "reconnect" ? w.value.help : t.account.last_error), 1)) : d("", !0)
      ]),
      h("div", Lo, [
        t.account.writable ? (a(), P(u(tn), {
          key: 0,
          "model-value": t.account.enabled,
          "aria-label": t.account.enabled ? "Disable account" : "Enable account",
          onChange: $[5] || ($[5] = (y) => o("toggle"))
        }, null, 8, ["model-value", "aria-label"])) : d("", !0),
        t.account.writable ? (a(), i("button", {
          key: 1,
          type: "button",
          class: "ac-icon-btn kx-focus-outline",
          title: "Rename",
          "aria-label": "Rename account",
          onClick: K
        }, [
          x(u(T), { icon: "tabler:pencil" })
        ])) : d("", !0),
        t.account.writable && t.editCredentials ? (a(), i("button", {
          key: 2,
          type: "button",
          class: "ac-icon-btn kx-focus-outline",
          title: "Edit credential and endpoint",
          "aria-label": "Edit account",
          onClick: $[6] || ($[6] = (y) => o("edit"))
        }, [
          x(u(T), { icon: "tabler:key" })
        ])) : d("", !0),
        t.account.deletable ? (a(), i("button", {
          key: 3,
          type: "button",
          class: "ac-icon-btn kx-focus-outline",
          title: "Delete",
          "aria-label": "Delete account",
          onClick: $[7] || ($[7] = (y) => o("remove"))
        }, [
          x(u(T), { icon: "tabler:trash" })
        ])) : d("", !0)
      ])
    ], 2));
  }
});
var No = `
    .p-message {
        display: grid;
        grid-template-rows: 1fr;
        border-radius: dt('message.border.radius');
        outline-width: dt('message.border.width');
        outline-style: solid;
    }

    .p-message-content-wrapper {
        min-height: 0;
    }

    .p-message-content {
        display: flex;
        align-items: center;
        padding: dt('message.content.padding');
        gap: dt('message.content.gap');
    }

    .p-message-icon {
        flex-shrink: 0;
    }

    .p-message-close-button {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        margin-inline-start: auto;
        overflow: hidden;
        position: relative;
        width: dt('message.close.button.width');
        height: dt('message.close.button.height');
        border-radius: dt('message.close.button.border.radius');
        background: transparent;
        transition:
            background dt('message.transition.duration'),
            color dt('message.transition.duration'),
            outline-color dt('message.transition.duration'),
            box-shadow dt('message.transition.duration'),
            opacity 0.3s;
        outline-color: transparent;
        color: inherit;
        padding: 0;
        border: none;
        cursor: pointer;
        user-select: none;
    }

    .p-message-close-icon {
        font-size: dt('message.close.icon.size');
        width: dt('message.close.icon.size');
        height: dt('message.close.icon.size');
    }

    .p-message-close-button:focus-visible {
        outline-width: dt('message.close.button.focus.ring.width');
        outline-style: dt('message.close.button.focus.ring.style');
        outline-offset: dt('message.close.button.focus.ring.offset');
    }

    .p-message-info {
        background: dt('message.info.background');
        outline-color: dt('message.info.border.color');
        color: dt('message.info.color');
        box-shadow: dt('message.info.shadow');
    }

    .p-message-info .p-message-close-button:focus-visible {
        outline-color: dt('message.info.close.button.focus.ring.color');
        box-shadow: dt('message.info.close.button.focus.ring.shadow');
    }

    .p-message-info .p-message-close-button:hover {
        background: dt('message.info.close.button.hover.background');
    }

    .p-message-info.p-message-outlined {
        color: dt('message.info.outlined.color');
        outline-color: dt('message.info.outlined.border.color');
    }

    .p-message-info.p-message-simple {
        color: dt('message.info.simple.color');
    }

    .p-message-success {
        background: dt('message.success.background');
        outline-color: dt('message.success.border.color');
        color: dt('message.success.color');
        box-shadow: dt('message.success.shadow');
    }

    .p-message-success .p-message-close-button:focus-visible {
        outline-color: dt('message.success.close.button.focus.ring.color');
        box-shadow: dt('message.success.close.button.focus.ring.shadow');
    }

    .p-message-success .p-message-close-button:hover {
        background: dt('message.success.close.button.hover.background');
    }

    .p-message-success.p-message-outlined {
        color: dt('message.success.outlined.color');
        outline-color: dt('message.success.outlined.border.color');
    }

    .p-message-success.p-message-simple {
        color: dt('message.success.simple.color');
    }

    .p-message-warn {
        background: dt('message.warn.background');
        outline-color: dt('message.warn.border.color');
        color: dt('message.warn.color');
        box-shadow: dt('message.warn.shadow');
    }

    .p-message-warn .p-message-close-button:focus-visible {
        outline-color: dt('message.warn.close.button.focus.ring.color');
        box-shadow: dt('message.warn.close.button.focus.ring.shadow');
    }

    .p-message-warn .p-message-close-button:hover {
        background: dt('message.warn.close.button.hover.background');
    }

    .p-message-warn.p-message-outlined {
        color: dt('message.warn.outlined.color');
        outline-color: dt('message.warn.outlined.border.color');
    }

    .p-message-warn.p-message-simple {
        color: dt('message.warn.simple.color');
    }

    .p-message-error {
        background: dt('message.error.background');
        outline-color: dt('message.error.border.color');
        color: dt('message.error.color');
        box-shadow: dt('message.error.shadow');
    }

    .p-message-error .p-message-close-button:focus-visible {
        outline-color: dt('message.error.close.button.focus.ring.color');
        box-shadow: dt('message.error.close.button.focus.ring.shadow');
    }

    .p-message-error .p-message-close-button:hover {
        background: dt('message.error.close.button.hover.background');
    }

    .p-message-error.p-message-outlined {
        color: dt('message.error.outlined.color');
        outline-color: dt('message.error.outlined.border.color');
    }

    .p-message-error.p-message-simple {
        color: dt('message.error.simple.color');
    }

    .p-message-secondary {
        background: dt('message.secondary.background');
        outline-color: dt('message.secondary.border.color');
        color: dt('message.secondary.color');
        box-shadow: dt('message.secondary.shadow');
    }

    .p-message-secondary .p-message-close-button:focus-visible {
        outline-color: dt('message.secondary.close.button.focus.ring.color');
        box-shadow: dt('message.secondary.close.button.focus.ring.shadow');
    }

    .p-message-secondary .p-message-close-button:hover {
        background: dt('message.secondary.close.button.hover.background');
    }

    .p-message-secondary.p-message-outlined {
        color: dt('message.secondary.outlined.color');
        outline-color: dt('message.secondary.outlined.border.color');
    }

    .p-message-secondary.p-message-simple {
        color: dt('message.secondary.simple.color');
    }

    .p-message-contrast {
        background: dt('message.contrast.background');
        outline-color: dt('message.contrast.border.color');
        color: dt('message.contrast.color');
        box-shadow: dt('message.contrast.shadow');
    }

    .p-message-contrast .p-message-close-button:focus-visible {
        outline-color: dt('message.contrast.close.button.focus.ring.color');
        box-shadow: dt('message.contrast.close.button.focus.ring.shadow');
    }

    .p-message-contrast .p-message-close-button:hover {
        background: dt('message.contrast.close.button.hover.background');
    }

    .p-message-contrast.p-message-outlined {
        color: dt('message.contrast.outlined.color');
        outline-color: dt('message.contrast.outlined.border.color');
    }

    .p-message-contrast.p-message-simple {
        color: dt('message.contrast.simple.color');
    }

    .p-message-text {
        font-size: dt('message.text.font.size');
        font-weight: dt('message.text.font.weight');
    }

    .p-message-icon {
        font-size: dt('message.icon.size');
        width: dt('message.icon.size');
        height: dt('message.icon.size');
    }

    .p-message-sm .p-message-content {
        padding: dt('message.content.sm.padding');
    }

    .p-message-sm .p-message-text {
        font-size: dt('message.text.sm.font.size');
    }

    .p-message-sm .p-message-icon {
        font-size: dt('message.icon.sm.size');
        width: dt('message.icon.sm.size');
        height: dt('message.icon.sm.size');
    }

    .p-message-sm .p-message-close-icon {
        font-size: dt('message.close.icon.sm.size');
        width: dt('message.close.icon.sm.size');
        height: dt('message.close.icon.sm.size');
    }

    .p-message-lg .p-message-content {
        padding: dt('message.content.lg.padding');
    }

    .p-message-lg .p-message-text {
        font-size: dt('message.text.lg.font.size');
    }

    .p-message-lg .p-message-icon {
        font-size: dt('message.icon.lg.size');
        width: dt('message.icon.lg.size');
        height: dt('message.icon.lg.size');
    }

    .p-message-lg .p-message-close-icon {
        font-size: dt('message.close.icon.lg.size');
        width: dt('message.close.icon.lg.size');
        height: dt('message.close.icon.lg.size');
    }

    .p-message-outlined {
        background: transparent;
        outline-width: dt('message.outlined.border.width');
    }

    .p-message-simple {
        background: transparent;
        outline-color: transparent;
        box-shadow: none;
    }

    .p-message-simple .p-message-content {
        padding: dt('message.simple.content.padding');
    }

    .p-message-outlined .p-message-close-button:hover,
    .p-message-simple .p-message-close-button:hover {
        background: transparent;
    }

    .p-message-enter-active {
        animation: p-animate-message-enter 0.3s ease-out forwards;
        overflow: hidden;
    }

    .p-message-leave-active {
        animation: p-animate-message-leave 0.15s ease-in forwards;
        overflow: hidden;
    }

    @keyframes p-animate-message-enter {
        from {
            opacity: 0;
            grid-template-rows: 0fr;
        }
        to {
            opacity: 1;
            grid-template-rows: 1fr;
        }
    }

    @keyframes p-animate-message-leave {
        from {
            opacity: 1;
            grid-template-rows: 1fr;
        }
        to {
            opacity: 0;
            margin: 0;
            grid-template-rows: 0fr;
        }
    }
`, Vo = {
  root: function(n) {
    var e = n.props;
    return ["p-message p-component p-message-" + e.severity, {
      "p-message-outlined": e.variant === "outlined",
      "p-message-simple": e.variant === "simple",
      "p-message-sm": e.size === "small",
      "p-message-lg": e.size === "large"
    }];
  },
  contentWrapper: "p-message-content-wrapper",
  content: "p-message-content",
  icon: "p-message-icon",
  text: "p-message-text",
  closeButton: "p-message-close-button",
  closeIcon: "p-message-close-icon"
}, Ro = et.extend({
  name: "message",
  style: No,
  classes: Vo
}), Do = {
  name: "BaseMessage",
  extends: ot,
  props: {
    severity: {
      type: String,
      default: "info"
    },
    closable: {
      type: Boolean,
      default: !1
    },
    life: {
      type: Number,
      default: null
    },
    icon: {
      type: String,
      default: void 0
    },
    closeIcon: {
      type: String,
      default: void 0
    },
    closeButtonProps: {
      type: null,
      default: null
    },
    size: {
      type: String,
      default: null
    },
    variant: {
      type: String,
      default: null
    }
  },
  style: Ro,
  provide: function() {
    return {
      $pcMessage: this,
      $parentInstance: this
    };
  }
};
function ut(t) {
  "@babel/helpers - typeof";
  return ut = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(n) {
    return typeof n;
  } : function(n) {
    return n && typeof Symbol == "function" && n.constructor === Symbol && n !== Symbol.prototype ? "symbol" : typeof n;
  }, ut(t);
}
function Lt(t, n, e) {
  return (n = Mo(n)) in t ? Object.defineProperty(t, n, { value: e, enumerable: !0, configurable: !0, writable: !0 }) : t[n] = e, t;
}
function Mo(t) {
  var n = Uo(t, "string");
  return ut(n) == "symbol" ? n : n + "";
}
function Uo(t, n) {
  if (ut(t) != "object" || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (e !== void 0) {
    var o = e.call(t, n);
    if (ut(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(t);
}
var on = {
  name: "Message",
  extends: Do,
  inheritAttrs: !1,
  emits: ["close", "life-end"],
  timeout: null,
  data: function() {
    return {
      visible: !0
    };
  },
  mounted: function() {
    var n = this;
    this.life && setTimeout(function() {
      n.visible = !1, n.$emit("life-end");
    }, this.life);
  },
  methods: {
    close: function(n) {
      this.visible = !1, this.$emit("close", n);
    }
  },
  computed: {
    closeAriaLabel: function() {
      return this.$primevue.config.locale.aria ? this.$primevue.config.locale.aria.close : void 0;
    },
    dataP: function() {
      return U(Lt(Lt({
        outlined: this.variant === "outlined",
        simple: this.variant === "simple"
      }, this.severity, this.severity), this.size, this.size));
    }
  },
  directives: {
    ripple: Ht
  },
  components: {
    TimesIcon: Qt
  }
};
function bt(t) {
  "@babel/helpers - typeof";
  return bt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(n) {
    return typeof n;
  } : function(n) {
    return n && typeof Symbol == "function" && n.constructor === Symbol && n !== Symbol.prototype ? "symbol" : typeof n;
  }, bt(t);
}
function _t(t, n) {
  var e = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    n && (o = o.filter(function(b) {
      return Object.getOwnPropertyDescriptor(t, b).enumerable;
    })), e.push.apply(e, o);
  }
  return e;
}
function Nt(t) {
  for (var n = 1; n < arguments.length; n++) {
    var e = arguments[n] != null ? arguments[n] : {};
    n % 2 ? _t(Object(e), !0).forEach(function(o) {
      Ko(t, o, e[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(e)) : _t(Object(e)).forEach(function(o) {
      Object.defineProperty(t, o, Object.getOwnPropertyDescriptor(e, o));
    });
  }
  return t;
}
function Ko(t, n, e) {
  return (n = Ho(n)) in t ? Object.defineProperty(t, n, { value: e, enumerable: !0, configurable: !0, writable: !0 }) : t[n] = e, t;
}
function Ho(t) {
  var n = Wo(t, "string");
  return bt(n) == "symbol" ? n : n + "";
}
function Wo(t, n) {
  if (bt(t) != "object" || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (e !== void 0) {
    var o = e.call(t, n);
    if (bt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(t);
}
var Go = ["data-p"], qo = ["data-p"], Xo = ["data-p"], Yo = ["aria-label", "data-p"], Zo = ["data-p"];
function Jo(t, n, e, o, b, r) {
  var C = vt("TimesIcon"), w = Vt("ripple");
  return a(), P(kn, m({
    name: "p-message",
    appear: ""
  }, t.ptmi("transition")), {
    default: L(function() {
      return [b.visible ? (a(), i("div", m({
        key: 0,
        class: t.cx("root"),
        role: "alert",
        "aria-live": "assertive",
        "aria-atomic": "true",
        "data-p": r.dataP
      }, t.ptm("root")), [h("div", m({
        class: t.cx("contentWrapper")
      }, t.ptm("contentWrapper")), [t.$slots.container ? A(t.$slots, "container", {
        key: 0,
        closeCallback: r.close
      }) : (a(), i("div", m({
        key: 1,
        class: t.cx("content"),
        "data-p": r.dataP
      }, t.ptm("content")), [A(t.$slots, "icon", {
        class: R(t.cx("icon"))
      }, function() {
        return [(a(), P(it(t.icon ? "span" : null), m({
          class: [t.cx("icon"), t.icon],
          "data-p": r.dataP
        }, t.ptm("icon")), null, 16, ["class", "data-p"]))];
      }), t.$slots.default ? (a(), i("div", m({
        key: 0,
        class: t.cx("text"),
        "data-p": r.dataP
      }, t.ptm("text")), [A(t.$slots, "default")], 16, Xo)) : d("", !0), t.closable ? ht((a(), i("button", m({
        key: 1,
        class: t.cx("closeButton"),
        "aria-label": r.closeAriaLabel,
        type: "button",
        onClick: n[0] || (n[0] = function(p) {
          return r.close(p);
        }),
        "data-p": r.dataP
      }, Nt(Nt({}, t.closeButtonProps), t.ptm("closeButton"))), [A(t.$slots, "closeicon", {}, function() {
        return [t.closeIcon ? (a(), i("i", m({
          key: 0,
          class: [t.cx("closeIcon"), t.closeIcon],
          "data-p": r.dataP
        }, t.ptm("closeIcon")), null, 16, Zo)) : (a(), P(C, m({
          key: 1,
          class: [t.cx("closeIcon"), t.closeIcon],
          "data-p": r.dataP
        }, t.ptm("closeIcon")), null, 16, ["class", "data-p"]))];
      })], 16, Yo)), [[w]]) : d("", !0)], 16, qo))], 16)], 16, Go)) : d("", !0)];
    }),
    _: 3
  }, 16);
}
on.render = Jo;
const Qo = { class: "ac-stack" }, ta = {
  key: 0,
  class: "kx-err inline"
}, na = {
  key: 1,
  class: "kx-err inline",
  role: "status"
}, ea = {
  key: 2,
  class: "kx-loading"
}, oa = {
  key: 3,
  class: "ac-card-head ac-provider-actions"
}, aa = {
  key: 0,
  class: "ac-hint"
}, ra = {
  key: 4,
  class: "kx-empty"
}, ia = { class: "kx-empty-ico" }, sa = {
  key: 5,
  class: "kx-empty"
}, la = {
  key: 0,
  class: "ac-card-head"
}, da = { class: "ac-card-title" }, ca = { class: "ac-muted" }, ua = { class: "ac-account-grid" }, ba = { class: "ac-form" }, ga = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, pa = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, ha = { class: "ac-setup-actions" }, ma = {
  key: 1,
  class: "ac-hint"
}, va = {
  key: 3,
  class: "kx-err",
  role: "alert"
}, Sa = /* @__PURE__ */ q({
  __name: "accounts",
  props: {
    query: {},
    selectedAgent: {},
    management: { type: Boolean },
    providerId: {},
    allowSetup: { type: Boolean, default: !0 },
    provider: {}
  },
  emits: ["count", "changed"],
  setup(t, { expose: n, emit: e }) {
    const o = Wt(), b = k([]), r = t, C = e, w = k(!1), p = j(() => W.value?.title), I = j(() => r.management && p.value ? v.value ? `Edit ${p.value} account` : `Add ${p.value} account` : v.value ? "Edit account" : "Add account"), v = k(null);
    function X() {
      v.value = null, Q.value = "", J.value = "", w.value = !0;
    }
    function Y(s) {
      v.value = s, J.value = "", H.value = s.agent, Q.value = "", w.value = !0;
    }
    n({ open: X });
    const S = Fn(), D = Xt(), _ = k([]), K = k({}), O = k(""), F = k(""), $ = k(!1), y = k(""), at = k(!1), Z = k(!1), St = k(!1), J = k(""), Q = k(""), Pt = k(0), H = k(r.selectedAgent || S.value.agents[0]?.id || "");
    ft(() => r.selectedAgent, (s) => {
      s && (H.value = s);
    });
    const W = j(() => {
      const s = S.value.agents.find((l) => l.id === H.value);
      return !s || !r.management ? s : { ...s, title: Ce(s.id, s.title).name, credentials: s.credentials.map((l) => ({
        ...l,
        ...zt(l)
      })) };
    }), an = j(() => JSON.stringify({ driver: W.value, busy: Z.value, error: Q.value, saved: Pt.value, guided: r.management, initialKind: r.provider === "claude" ? "env:CLAUDE_CODE_OAUTH_TOKEN" : void 0, account: v.value ? { id: v.value.id, label: v.value.label, credential_kind: v.value.credential_kind, endpoint: v.value.endpoint } : void 0, limits: S.value.account_limits })), At = j(() => [...S.value.agents, ...[...new Set(_.value.map((s) => s.agent))].filter((s) => !S.value.agents.some((l) => l.id === s)).map((s) => ({ id: s, title: `Unavailable agent: ${s}`, icon: "tabler:terminal-2" }))].map((s) => ({ agent: s, accounts: _.value.filter((l) => l.agent === s.id && [l.label, s.title, l.credential_kind].join(" ").toLowerCase().includes(r.query.toLowerCase())) })).filter((s) => s.accounts.length)), rn = {
      ANTHROPIC: "Anthropic",
      CODEX: "OpenAI",
      DEEPSEEK: "DeepSeek",
      GEMINI: "Gemini",
      GROQ: "Groq",
      META: "Meta",
      MISTRAL: "Mistral",
      OPENAI: "OpenAI",
      OPENROUTER: "OpenRouter",
      XAI: "xAI"
    };
    function zt(s) {
      if (!r.management) return { label: s.label, hint: s.hint };
      if (s.file) return { label: "CLI login file", hint: s.hint };
      if (s.subscription) return { label: "Subscription token", hint: s.id === "env:CLAUDE_CODE_OAUTH_TOKEN" ? s.hint : "Paste the subscription token from the provider." };
      const l = s.id.match(/^env:([A-Z]+)_API_KEY$/)?.[1], g = l && rn[l];
      return { label: g ? `${g} API key` : s.label, hint: "Paste the key generated in the provider dashboard." };
    }
    function sn(s) {
      const l = S.value.agents.find((g) => g.id === s.agent)?.credentials.find((g) => g.id === s.credential_kind);
      return l ? zt(l).label : r.management ? "Saved credential" : s.credential_kind;
    }
    const It = (s) => r.provider === "codex" && s.mine && s.credential_kind === "file:.codex/auth.json", mt = q({
      name: "CredentialEditor",
      setup: () => () => wn("chestor-autocode-driver-account", { config: an.value, onSubmit: gn })
    });
    function ln(s) {
      St.value = s;
    }
    async function dn() {
      J.value = "The Codex account is ready to run tasks.", await V(), o() && C("changed");
    }
    async function cn(s) {
      const l = [...new Set(s.filter((f) => !f.mine).map((f) => f.owner_user_id))].filter((f) => !(f in K.value)), g = await Tn(l);
      o() && (K.value = { ...K.value, ...g });
    }
    async function un() {
      if (!r.management) return M.accounts();
      const s = r.providerId ? { provider_id: r.providerId } : { agent: r.selectedAgent }, l = await M.managedAccounts(s);
      return o() && l.agent && (H.value = l.agent), l.accounts;
    }
    const V = Gt(async () => {
      try {
        const s = await Bn(un, (l) => l.map((g) => g.id), b, o, (l) => {
          _.value = l, $.value = !0, O.value = "";
        }, () => {
          V();
        });
        if (!o() || (await cn(s), !o())) return;
        $.value = !0, O.value = "";
      } catch (s) {
        o() && (O.value = rt(s, "Could not load accounts."));
      }
    }, o);
    zn(() => b.value, () => {
      V();
    });
    const bn = In.runs(() => {
      V();
    });
    $n(bn), Mt(V);
    async function Bt(s, l) {
      O.value = "", F.value = "";
      try {
        if (await s(), !o()) return;
        await V(), o() && C("changed");
      } catch (g) {
        o() && (O.value = rt(g, l));
      }
    }
    async function gn(s) {
      if (!(s instanceof CustomEvent)) return;
      const l = En.safeParse(s.detail);
      if (Z.value) return;
      if (!l.success || l.data.agent !== H.value || v.value && (!v.value.writable || v.value.agent !== "claude" && l.data.credential_kind !== v.value.credential_kind)) {
        Q.value = "Invalid account submission.";
        return;
      }
      const g = l.data;
      Q.value = "", Z.value = !0;
      try {
        if (v.value) {
          const f = await M.updateAccount(v.value.id, {
            label: g.label,
            endpoint: g.endpoint ?? { base_url: "" },
            ...g.credential_kind !== v.value.credential_kind ? { credential_kind: g.credential_kind } : {},
            ...g.secret ? { secret: g.secret } : {}
          });
          if (!o()) return;
          F.value = f.health_error ? `Account saved, but its health could not be refreshed: ${f.health_error.message}` : "";
        } else if (r.management) {
          const f = await M.connectAccount(g);
          o() && (J.value = f.checked ? "The provider accepted the credential. Your account is ready to run tasks." : "Credential saved. Run a task to confirm this account can connect to the provider.");
        } else await M.createAccount(g);
        if (!o()) return;
        Pt.value++, (!r.management || v.value) && (w.value = !1), await V(), o() && C("changed");
      } catch (f) {
        o() && (Q.value = rt(f, "Could not save the account."));
      } finally {
        o() && (Z.value = !1);
      }
    }
    ft(_, (s) => C("count", s.length));
    const Tt = (s, l, g) => Bt(async () => {
      const f = await M.updateAccount(s.id, l);
      o() && f.health_error && (F.value = `Account saved, but its health could not be refreshed: ${f.health_error.message}`);
    }, g), pn = (s) => Tt(s, { enabled: !s.enabled }, "Could not update the account."), hn = (s, l) => Tt(s, { label: l }, "Could not rename the account.");
    async function mn(s) {
      const l = await On.confirm({
        header: "Delete account",
        message: `Delete account "${s.label}"? Tasks keep their history.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      });
      o() && l && await Bt(() => M.deleteAccount(s.id), "Could not delete the account.");
    }
    async function Ot() {
      if (r.allowSetup) {
        at.value = !0, y.value = "";
        try {
          await Yt("chestor-autocode-driver-account", { timeoutMs: 8e3 });
        } catch {
          o() && (y.value = "The credential form could not load.");
        } finally {
          o() && (at.value = !1);
        }
      }
    }
    return Rt(Ot), (s, l) => (a(), i("div", Qo, [
      O.value ? (a(), i("p", ta, [
        z(c(O.value) + " ", 1),
        h("button", {
          type: "button",
          class: "ac-link kx-focus-outline",
          onClick: l[0] || (l[0] = //@ts-ignore
          (...g) => u(V) && u(V)(...g))
        }, "Retry")
      ])) : d("", !0),
      F.value ? (a(), i("p", na, c(F.value), 1)) : d("", !0),
      !$.value && !O.value ? (a(), i("div", ea, "Loading accounts…")) : d("", !0),
      t.management && $.value && t.allowSetup ? (a(), i("div", oa, [
        _.value.length ? d("", !0) : (a(), i("p", aa, "Add an account to let tasks use this provider.")),
        x(u(G), {
          label: "Add account",
          disabled: !W.value,
          onClick: X
        }, {
          icon: L(() => [
            x(u(T), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["disabled"])
      ])) : d("", !0),
      !t.management && $.value && !_.value.length ? (a(), i("div", ra, [
        h("div", ia, [
          x(u(T), { icon: "tabler:key" })
        ]),
        l[4] || (l[4] = h("div", { class: "kx-empty-title" }, "No accounts yet", -1)),
        l[5] || (l[5] = h("div", { class: "kx-empty-sub" }, "Add an API key, your own endpoint or a personal subscription login.", -1)),
        x(u(G), {
          label: "Add account",
          onClick: X
        }, {
          icon: L(() => [
            x(u(T), { icon: "tabler:plus" })
          ]),
          _: 1
        })
      ])) : !t.management && $.value && !At.value.length ? (a(), i("div", sa, [...l[6] || (l[6] = [
        h("div", { class: "kx-empty-title" }, "No matches", -1),
        h("div", { class: "kx-empty-sub" }, "Try another account or agent.", -1)
      ])])) : d("", !0),
      (a(!0), i(E, null, nt(At.value, (g) => (a(), i("section", {
        key: g.agent.id,
        class: "ac-stack"
      }, [
        t.management ? d("", !0) : (a(), i("div", la, [
          h("h2", da, [
            x(u(T), {
              icon: u(qt)(g.agent.id, u(S).agents)
            }, null, 8, ["icon"]),
            z(c(g.agent.title), 1)
          ]),
          h("span", ca, c(g.accounts.filter((f) => f.usable && u(Ct)(f, u(D)) === "ready").length) + " of " + c(g.accounts.length) + " ready", 1)
        ])),
        h("ul", ua, [
          (a(!0), i(E, null, nt(g.accounts, (f) => (a(), P(_o, {
            key: f.id,
            account: f,
            "kind-label": sn(f),
            "owner-label": K.value[f.owner_user_id] || f.owner_user_id,
            management: t.management,
            "edit-credentials": t.allowSetup,
            "native-reconnect": It(f),
            onEdit: (tt) => Y(f),
            onToggle: (tt) => pn(f),
            onRename: (tt) => hn(f, tt),
            onRemove: (tt) => mn(f)
          }, xn({ _: 2 }, [
            s.$slots.usage ? {
              name: "usage",
              fn: L((tt) => [
                A(s.$slots, "usage", m({ ref_for: !0 }, tt))
              ]),
              key: "0"
            } : void 0
          ]), 1032, ["account", "kind-label", "owner-label", "management", "edit-credentials", "native-reconnect", "onEdit", "onToggle", "onRename", "onRemove"]))), 128))
        ])
      ]))), 128)),
      w.value ? (a(), P(be, {
        key: 6,
        title: I.value,
        busy: Z.value || St.value,
        icon: t.management ? W.value?.icon : void 0,
        onClose: l[3] || (l[3] = (g) => w.value = !1)
      }, {
        default: L(() => [
          h("div", ba, [
            at.value ? (a(), i("p", ga, "Loading the credential form…")) : y.value ? (a(), i("p", pa, [
              z(c(y.value) + " ", 1),
              x(u(G), {
                label: "Retry",
                severity: "secondary",
                text: "",
                size: "small",
                onClick: Ot
              })
            ])) : d("", !0),
            J.value ? (a(), i(E, { key: 2 }, [
              x(u(on), {
                severity: "success",
                closable: !1,
                role: "status"
              }, {
                default: L(() => [
                  z(c(J.value), 1)
                ]),
                _: 1
              }),
              h("div", ha, [
                x(u(G), {
                  label: "Done",
                  onClick: l[1] || (l[1] = (g) => w.value = !1)
                })
              ])
            ], 64)) : t.management && (!v.value || It(v.value)) ? A(s.$slots, "setup", {
              account: v.value ?? void 0,
              labelBytes: u(S).account_limits?.label_bytes,
              busy: ln,
              saved: dn,
              credential: u(mt)
            }, () => [
              A(s.$slots, "guide", {}, () => [
                l[7] || (l[7] = h("p", { class: "ac-hint" }, "Add a credential from the provider dashboard or from the CLI on a machine that is already signed in.", -1))
              ]),
              W.value && !y.value && !at.value ? (a(), P(it(u(mt)), { key: 0 })) : d("", !0)
            ], void 0, 3) : (a(), i(E, { key: 4 }, [
              !v.value && !t.management ? (a(), P(Ie, {
                key: 0,
                disabled: Z.value,
                modelValue: H.value,
                "onUpdate:modelValue": l[2] || (l[2] = (g) => H.value = g),
                agents: u(S).agents
              }, null, 8, ["disabled", "modelValue", "agents"])) : d("", !0),
              !v.value && !t.management ? (a(), i("p", ma, "Tasks balance across your ready accounts automatically.")) : d("", !0),
              W.value && !y.value && !at.value ? (a(), P(it(u(mt)), { key: 2 })) : W.value ? d("", !0) : (a(), i("p", va, "Install this account’s agent to edit its credential."))
            ], 64))
          ])
        ]),
        _: 3
      }, 8, ["title", "busy", "icon"])) : d("", !0)
    ]));
  }
});
export {
  se as _,
  be as a,
  Qt as b,
  nn as c,
  $e as d,
  Sa as e,
  Ca as f,
  lo as g,
  on as h,
  ye as i,
  Ie as j,
  Ce as p,
  G as s,
  Fn as u
};
