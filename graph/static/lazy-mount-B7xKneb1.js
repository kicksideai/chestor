import { s as ff, B as _u, a as ku, b as hf, c as xu, f as Oo, R as pf, u as gf, P as vf } from "./wc-runtime-oXqTDx7X.js";
import { openBlock as A, createElementBlock as H, mergeProps as We, createElementVNode as D, renderSlot as Pe, createTextVNode as bt, toDisplayString as he, resolveComponent as Wo, resolveDirective as mf, withDirectives as jt, createBlock as Te, resolveDynamicComponent as Lt, withCtx as Ue, createCommentVNode as ce, normalizeClass as Ce, defineComponent as $e, createVNode as Ie, unref as te, createSlots as yf, createPropsRestProxy as bf, toRef as De, ref as ue, computed as ne, onMounted as st, getCurrentScope as Eu, inject as Tt, effectScope as $u, watch as Ee, provide as It, getCurrentInstance as kn, useSlots as Su, onUnmounted as wf, reactive as _f, onScopeDispose as Ro, nextTick as Ze, onBeforeMount as kf, shallowRef as St, Fragment as we, renderList as Ne, normalizeStyle as Re, onBeforeUnmount as lo, isMemoSame as xf, toValue as Me, isRef as Na, toRefs as Ef, customRef as $f, h as Ae, useAttrs as Ca, markRaw as Zt, readonly as Sf, watchEffect as Nf, normalizeProps as Cf, withModifiers as qe, vModelText as dn, withKeys as Qe, createStaticVNode as Mf } from "vue";
import { Icon as ot } from "@iconify/vue";
import { api as zo, loadByTagName as Tf, on as If } from "@wippy-fe/proxy";
var Nu = {
  name: "SpinnerIcon",
  extends: ff
};
function Df(e) {
  return Rf(e) || Of(e) || Pf(e) || Af();
}
function Af() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Pf(e, t) {
  if (e) {
    if (typeof e == "string") return ji(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ji(e, t) : void 0;
  }
}
function Of(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Rf(e) {
  if (Array.isArray(e)) return ji(e);
}
function ji(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function zf(e, t, n, o, r, a) {
  return A(), H("svg", We({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Df(t[0] || (t[0] = [D("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Nu.render = zf;
var Bf = `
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
`, Lf = {
  root: function(t) {
    var n = t.props, o = t.instance;
    return ["p-badge p-component", {
      "p-badge-circle": hf(n.value) && String(n.value).length === 1,
      "p-badge-dot": ku(n.value) && !o.$slots.default,
      "p-badge-sm": n.size === "small",
      "p-badge-lg": n.size === "large",
      "p-badge-xl": n.size === "xlarge",
      "p-badge-info": n.severity === "info",
      "p-badge-success": n.severity === "success",
      "p-badge-warn": n.severity === "warn",
      "p-badge-danger": n.severity === "danger",
      "p-badge-secondary": n.severity === "secondary",
      "p-badge-contrast": n.severity === "contrast"
    }];
  }
}, Vf = _u.extend({
  name: "badge",
  style: Bf,
  classes: Lf
}), Hf = {
  name: "BaseBadge",
  extends: xu,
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
  style: Vf,
  provide: function() {
    return {
      $pcBadge: this,
      $parentInstance: this
    };
  }
};
function Yn(e) {
  "@babel/helpers - typeof";
  return Yn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Yn(e);
}
function dl(e, t, n) {
  return (t = Ff(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Ff(e) {
  var t = Gf(e, "string");
  return Yn(t) == "symbol" ? t : t + "";
}
function Gf(e, t) {
  if (Yn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(e, t);
    if (Yn(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Cu = {
  name: "Badge",
  extends: Hf,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return Oo(dl(dl({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, Yf = ["data-p"];
function Uf(e, t, n, o, r, a) {
  return A(), H("span", We({
    class: e.cx("root"),
    "data-p": a.dataP
  }, e.ptmi("root")), [Pe(e.$slots, "default", {}, function() {
    return [bt(he(e.value), 1)];
  })], 16, Yf);
}
Cu.render = Uf;
var qf = `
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
function Un(e) {
  "@babel/helpers - typeof";
  return Un = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Un(e);
}
function ft(e, t, n) {
  return (t = Xf(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Xf(e) {
  var t = Wf(e, "string");
  return Un(t) == "symbol" ? t : t + "";
}
function Wf(e, t) {
  if (Un(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(e, t);
    if (Un(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Kf = {
  root: function(t) {
    var n = t.instance, o = t.props;
    return ["p-button p-component", ft(ft(ft(ft(ft(ft(ft(ft(ft({
      "p-button-icon-only": n.hasIcon && !o.label && !o.badge,
      "p-button-vertical": (o.iconPos === "top" || o.iconPos === "bottom") && o.label,
      "p-button-loading": o.loading,
      "p-button-link": o.link || o.variant === "link"
    }, "p-button-".concat(o.severity), o.severity), "p-button-raised", o.raised), "p-button-rounded", o.rounded), "p-button-text", o.text || o.variant === "text"), "p-button-outlined", o.outlined || o.variant === "outlined"), "p-button-sm", o.size === "small"), "p-button-lg", o.size === "large"), "p-button-plain", o.plain), "p-button-fluid", n.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(t) {
    var n = t.props;
    return ["p-button-icon", ft({}, "p-button-icon-".concat(n.iconPos), n.label)];
  },
  label: "p-button-label"
}, jf = _u.extend({
  name: "button",
  style: qf,
  classes: Kf
}), Zf = {
  name: "BaseButton",
  extends: xu,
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
  style: jf,
  provide: function() {
    return {
      $pcButton: this,
      $parentInstance: this
    };
  }
};
function qn(e) {
  "@babel/helpers - typeof";
  return qn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, qn(e);
}
function Xe(e, t, n) {
  return (t = Jf(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Jf(e) {
  var t = Qf(e, "string");
  return qn(t) == "symbol" ? t : t + "";
}
function Qf(e, t) {
  if (qn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(e, t);
    if (qn(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Mu = {
  name: "Button",
  extends: Zf,
  inheritAttrs: !1,
  inject: {
    $pcFluid: {
      default: null
    }
  },
  methods: {
    getPTOptions: function(t) {
      var n = t === "root" ? this.ptmi : this.ptm;
      return n(t, {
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
      return We(this.asAttrs, this.a11yAttrs, this.getPTOptions("root"));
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
      return ku(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return Oo(Xe(Xe(Xe(Xe(Xe(Xe(Xe(Xe(Xe(Xe({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return Oo(Xe(Xe({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return Oo(Xe(Xe({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: Nu,
    Badge: Cu
  },
  directives: {
    ripple: pf
  }
}, eh = ["data-p"], th = ["data-p"];
function nh(e, t, n, o, r, a) {
  var i = Wo("SpinnerIcon"), l = Wo("Badge"), s = mf("ripple");
  return e.asChild ? Pe(e.$slots, "default", {
    key: 1,
    class: Ce(e.cx("root")),
    a11yAttrs: a.a11yAttrs
  }) : jt((A(), Te(Lt(e.as), We({
    key: 0,
    class: e.cx("root"),
    "data-p": a.dataP
  }, a.attrs), {
    default: Ue(function() {
      return [Pe(e.$slots, "default", {}, function() {
        return [e.loading ? Pe(e.$slots, "loadingicon", We({
          key: 0,
          class: [e.cx("loadingIcon"), e.cx("icon")]
        }, e.ptm("loadingIcon")), function() {
          return [e.loadingIcon ? (A(), H("span", We({
            key: 0,
            class: [e.cx("loadingIcon"), e.cx("icon"), e.loadingIcon]
          }, e.ptm("loadingIcon")), null, 16)) : (A(), Te(i, We({
            key: 1,
            class: [e.cx("loadingIcon"), e.cx("icon")],
            spin: ""
          }, e.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : Pe(e.$slots, "icon", We({
          key: 1,
          class: [e.cx("icon")]
        }, e.ptm("icon")), function() {
          return [e.icon ? (A(), H("span", We({
            key: 0,
            class: [e.cx("icon"), e.icon, e.iconClass],
            "data-p": a.dataIconP
          }, e.ptm("icon")), null, 16, eh)) : ce("", !0)];
        }), e.label ? (A(), H("span", We({
          key: 2,
          class: e.cx("label")
        }, e.ptm("label"), {
          "data-p": a.dataLabelP
        }), he(e.label), 17, th)) : ce("", !0), e.badge ? (A(), Te(l, {
          key: 3,
          value: e.badge,
          class: Ce(e.badgeClass),
          severity: e.badgeSeverity,
          unstyled: e.unstyled,
          pt: e.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : ce("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[s]]);
}
Mu.render = nh;
const oh = ["role"], rh = { class: "kx-empty-title" }, ih = {
  key: 0,
  class: "kx-empty-sub"
}, Tu = /* @__PURE__ */ $e({
  __name: "EmptyState",
  props: {
    icon: {},
    title: {},
    hint: {},
    cta: {},
    ctaIcon: {},
    tone: {}
  },
  emits: ["cta"],
  setup(e) {
    return (t, n) => (A(), H("div", {
      class: "kx-empty",
      role: e.tone === "error" ? "alert" : void 0
    }, [
      D("div", {
        class: Ce(["kx-empty-ico", e.tone])
      }, [
        Ie(te(ot), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      D("div", rh, he(e.title), 1),
      e.hint || t.$slots.hint ? (A(), H("p", ih, [
        Pe(t.$slots, "hint", {}, () => [
          bt(he(e.hint), 1)
        ])
      ])) : ce("", !0),
      e.cta ? (A(), Te(te(Mu), {
        key: 1,
        label: e.cta,
        onClick: n[0] || (n[0] = (o) => t.$emit("cta"))
      }, yf({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: Ue(({ class: o }) => [
            Ie(te(ot), {
              icon: e.ctaIcon,
              class: Ce(o),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : ce("", !0)
    ], 8, oh));
  }
});
function Xn(e) {
  return Eu() ? (Ro(e), !0) : !1;
}
function $t(e) {
  return typeof e == "function" ? e() : te(e);
}
const ah = typeof window < "u" && typeof document < "u", lh = (e) => typeof e < "u", sh = Object.prototype.toString, uh = (e) => sh.call(e) === "[object Object]", ch = () => {
};
function dh(e, t) {
  function n(...o) {
    return new Promise((r, a) => {
      Promise.resolve(e(() => t.apply(this, o), { fn: t, thisArg: this, args: o })).then(r).catch(a);
    });
  }
  return n;
}
const Iu = (e) => e();
function fh(e = Iu) {
  const t = ue(!0);
  function n() {
    t.value = !1;
  }
  function o() {
    t.value = !0;
  }
  const r = (...a) => {
    t.value && e(...a);
  };
  return { isActive: Sf(t), pause: n, resume: o, eventFilter: r };
}
function fl(e, t = !1, n = "Timeout") {
  return new Promise((o, r) => {
    setTimeout(t ? () => r(n) : o, e);
  });
}
function hh(e, t, n = {}) {
  const {
    eventFilter: o = Iu,
    ...r
  } = n;
  return Ee(
    e,
    dh(
      o,
      t
    ),
    r
  );
}
function sn(e, t, n = {}) {
  const {
    eventFilter: o,
    ...r
  } = n, { eventFilter: a, pause: i, resume: l, isActive: s } = fh(o);
  return { stop: hh(
    e,
    t,
    {
      ...r,
      eventFilter: a
    }
  ), pause: i, resume: l, isActive: s };
}
function ph(e, t = {}) {
  if (!Na(e))
    return Ef(e);
  const n = Array.isArray(e.value) ? Array.from({ length: e.value.length }) : {};
  for (const o in e.value)
    n[o] = $f(() => ({
      get() {
        return e.value[o];
      },
      set(r) {
        var a;
        if ((a = $t(t.replaceRef)) != null ? a : !0)
          if (Array.isArray(e.value)) {
            const l = [...e.value];
            l[o] = r, e.value = l;
          } else {
            const l = { ...e.value, [o]: r };
            Object.setPrototypeOf(l, Object.getPrototypeOf(e.value)), e.value = l;
          }
        else
          e.value[o] = r;
      }
    }));
  return n;
}
function Zi(e, t = !1) {
  function n(d, { flush: f = "sync", deep: h = !1, timeout: b, throwOnTimeout: k } = {}) {
    let m = null;
    const v = [new Promise((g) => {
      m = Ee(
        e,
        (x) => {
          d(x) !== t && (m?.(), g(x));
        },
        {
          flush: f,
          deep: h,
          immediate: !0
        }
      );
    })];
    return b != null && v.push(
      fl(b, k).then(() => $t(e)).finally(() => m?.())
    ), Promise.race(v);
  }
  function o(d, f) {
    if (!Na(d))
      return n((x) => x === d, f);
    const { flush: h = "sync", deep: b = !1, timeout: k, throwOnTimeout: m } = f ?? {};
    let p = null;
    const g = [new Promise((x) => {
      p = Ee(
        [e, d],
        ([O, G]) => {
          t !== (O === G) && (p?.(), x(O));
        },
        {
          flush: h,
          deep: b,
          immediate: !0
        }
      );
    })];
    return k != null && g.push(
      fl(k, m).then(() => $t(e)).finally(() => (p?.(), $t(e)))
    ), Promise.race(g);
  }
  function r(d) {
    return n((f) => !!f, d);
  }
  function a(d) {
    return o(null, d);
  }
  function i(d) {
    return o(void 0, d);
  }
  function l(d) {
    return n(Number.isNaN, d);
  }
  function s(d, f) {
    return n((h) => {
      const b = Array.from(h);
      return b.includes(d) || b.includes($t(d));
    }, f);
  }
  function c(d) {
    return u(1, d);
  }
  function u(d = 1, f) {
    let h = -1;
    return n(() => (h += 1, h >= d), f);
  }
  return Array.isArray($t(e)) ? {
    toMatch: n,
    toContains: s,
    changed: c,
    changedTimes: u,
    get not() {
      return Zi(e, !t);
    }
  } : {
    toMatch: n,
    toBe: o,
    toBeTruthy: r,
    toBeNull: a,
    toBeNaN: l,
    toBeUndefined: i,
    changed: c,
    changedTimes: u,
    get not() {
      return Zi(e, !t);
    }
  };
}
function Ji(e) {
  return Zi(e);
}
function gh(e) {
  var t;
  const n = $t(e);
  return (t = n?.$el) != null ? t : n;
}
const Du = ah ? window : void 0;
function Au(...e) {
  let t, n, o, r;
  if (typeof e[0] == "string" || Array.isArray(e[0]) ? ([n, o, r] = e, t = Du) : [t, n, o, r] = e, !t)
    return ch;
  Array.isArray(n) || (n = [n]), Array.isArray(o) || (o = [o]);
  const a = [], i = () => {
    a.forEach((u) => u()), a.length = 0;
  }, l = (u, d, f, h) => (u.addEventListener(d, f, h), () => u.removeEventListener(d, f, h)), s = Ee(
    () => [gh(t), $t(r)],
    ([u, d]) => {
      if (i(), !u)
        return;
      const f = uh(d) ? { ...d } : d;
      a.push(
        ...n.flatMap((h) => o.map((b) => l(u, h, b, f)))
      );
    },
    { immediate: !0, flush: "post" }
  ), c = () => {
    s(), i();
  };
  return Xn(c), c;
}
function vh(e) {
  return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function hl(...e) {
  let t, n, o = {};
  e.length === 3 ? (t = e[0], n = e[1], o = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], o = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
  const {
    target: r = Du,
    eventName: a = "keydown",
    passive: i = !1,
    dedupe: l = !1
  } = o, s = vh(t);
  return Au(r, a, (u) => {
    u.repeat && $t(l) || s(u) && n(u);
  }, i);
}
function mh(e) {
  return JSON.parse(JSON.stringify(e));
}
function Hr(e, t, n, o = {}) {
  var r, a, i;
  const {
    clone: l = !1,
    passive: s = !1,
    eventName: c,
    deep: u = !1,
    defaultValue: d,
    shouldEmit: f
  } = o, h = kn(), b = n || h?.emit || ((r = h?.$emit) == null ? void 0 : r.bind(h)) || ((i = (a = h?.proxy) == null ? void 0 : a.$emit) == null ? void 0 : i.bind(h?.proxy));
  let k = c;
  t || (t = "modelValue"), k = k || `update:${t.toString()}`;
  const m = (g) => l ? typeof l == "function" ? l(g) : mh(g) : g, p = () => lh(e[t]) ? m(e[t]) : d, v = (g) => {
    f ? f(g) && b(k, g) : b(k, g);
  };
  if (s) {
    const g = p(), x = ue(g);
    let O = !1;
    return Ee(
      () => e[t],
      (G) => {
        O || (O = !0, x.value = m(G), Ze(() => O = !1));
      }
    ), Ee(
      x,
      (G) => {
        !O && (G !== e[t] || u) && v(G);
      },
      { deep: u }
    ), x;
  } else
    return ne({
      get() {
        return p();
      },
      set(g) {
        v(g);
      }
    });
}
var yh = { value: () => {
} };
function pr() {
  for (var e = 0, t = arguments.length, n = {}, o; e < t; ++e) {
    if (!(o = arguments[e] + "") || o in n || /[\s.]/.test(o))
      throw new Error("illegal type: " + o);
    n[o] = [];
  }
  return new Bo(n);
}
function Bo(e) {
  this._ = e;
}
function bh(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var o = "", r = n.indexOf(".");
    if (r >= 0 && (o = n.slice(r + 1), n = n.slice(0, r)), n && !t.hasOwnProperty(n))
      throw new Error("unknown type: " + n);
    return { type: n, name: o };
  });
}
Bo.prototype = pr.prototype = {
  constructor: Bo,
  on: function(e, t) {
    var n = this._, o = bh(e + "", n), r, a = -1, i = o.length;
    if (arguments.length < 2) {
      for (; ++a < i; )
        if ((r = (e = o[a]).type) && (r = wh(n[r], e.name)))
          return r;
      return;
    }
    if (t != null && typeof t != "function")
      throw new Error("invalid callback: " + t);
    for (; ++a < i; )
      if (r = (e = o[a]).type)
        n[r] = pl(n[r], e.name, t);
      else if (t == null)
        for (r in n)
          n[r] = pl(n[r], e.name, null);
    return this;
  },
  copy: function() {
    var e = {}, t = this._;
    for (var n in t)
      e[n] = t[n].slice();
    return new Bo(e);
  },
  call: function(e, t) {
    if ((r = arguments.length - 2) > 0)
      for (var n = new Array(r), o = 0, r, a; o < r; ++o)
        n[o] = arguments[o + 2];
    if (!this._.hasOwnProperty(e))
      throw new Error("unknown type: " + e);
    for (a = this._[e], o = 0, r = a.length; o < r; ++o)
      a[o].value.apply(t, n);
  },
  apply: function(e, t, n) {
    if (!this._.hasOwnProperty(e))
      throw new Error("unknown type: " + e);
    for (var o = this._[e], r = 0, a = o.length; r < a; ++r)
      o[r].value.apply(t, n);
  }
};
function wh(e, t) {
  for (var n = 0, o = e.length, r; n < o; ++n)
    if ((r = e[n]).name === t)
      return r.value;
}
function pl(e, t, n) {
  for (var o = 0, r = e.length; o < r; ++o)
    if (e[o].name === t) {
      e[o] = yh, e = e.slice(0, o).concat(e.slice(o + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
var Qi = "http://www.w3.org/1999/xhtml";
const gl = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: Qi,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function gr(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), gl.hasOwnProperty(t) ? { space: gl[t], local: e } : e;
}
function _h(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === Qi && t.documentElement.namespaceURI === Qi ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function kh(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function Pu(e) {
  var t = gr(e);
  return (t.local ? kh : _h)(t);
}
function xh() {
}
function Ma(e) {
  return e == null ? xh : function() {
    return this.querySelector(e);
  };
}
function Eh(e) {
  typeof e != "function" && (e = Ma(e));
  for (var t = this._groups, n = t.length, o = new Array(n), r = 0; r < n; ++r)
    for (var a = t[r], i = a.length, l = o[r] = new Array(i), s, c, u = 0; u < i; ++u)
      (s = a[u]) && (c = e.call(s, s.__data__, u, a)) && ("__data__" in s && (c.__data__ = s.__data__), l[u] = c);
  return new et(o, this._parents);
}
function $h(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function Sh() {
  return [];
}
function Ou(e) {
  return e == null ? Sh : function() {
    return this.querySelectorAll(e);
  };
}
function Nh(e) {
  return function() {
    return $h(e.apply(this, arguments));
  };
}
function Ch(e) {
  typeof e == "function" ? e = Nh(e) : e = Ou(e);
  for (var t = this._groups, n = t.length, o = [], r = [], a = 0; a < n; ++a)
    for (var i = t[a], l = i.length, s, c = 0; c < l; ++c)
      (s = i[c]) && (o.push(e.call(s, s.__data__, c, i)), r.push(s));
  return new et(o, r);
}
function Ru(e) {
  return function() {
    return this.matches(e);
  };
}
function zu(e) {
  return function(t) {
    return t.matches(e);
  };
}
var Mh = Array.prototype.find;
function Th(e) {
  return function() {
    return Mh.call(this.children, e);
  };
}
function Ih() {
  return this.firstElementChild;
}
function Dh(e) {
  return this.select(e == null ? Ih : Th(typeof e == "function" ? e : zu(e)));
}
var Ah = Array.prototype.filter;
function Ph() {
  return Array.from(this.children);
}
function Oh(e) {
  return function() {
    return Ah.call(this.children, e);
  };
}
function Rh(e) {
  return this.selectAll(e == null ? Ph : Oh(typeof e == "function" ? e : zu(e)));
}
function zh(e) {
  typeof e != "function" && (e = Ru(e));
  for (var t = this._groups, n = t.length, o = new Array(n), r = 0; r < n; ++r)
    for (var a = t[r], i = a.length, l = o[r] = [], s, c = 0; c < i; ++c)
      (s = a[c]) && e.call(s, s.__data__, c, a) && l.push(s);
  return new et(o, this._parents);
}
function Bu(e) {
  return new Array(e.length);
}
function Bh() {
  return new et(this._enter || this._groups.map(Bu), this._parents);
}
function Ko(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
Ko.prototype = {
  constructor: Ko,
  appendChild: function(e) {
    return this._parent.insertBefore(e, this._next);
  },
  insertBefore: function(e, t) {
    return this._parent.insertBefore(e, t);
  },
  querySelector: function(e) {
    return this._parent.querySelector(e);
  },
  querySelectorAll: function(e) {
    return this._parent.querySelectorAll(e);
  }
};
function Lh(e) {
  return function() {
    return e;
  };
}
function Vh(e, t, n, o, r, a) {
  for (var i = 0, l, s = t.length, c = a.length; i < c; ++i)
    (l = t[i]) ? (l.__data__ = a[i], o[i] = l) : n[i] = new Ko(e, a[i]);
  for (; i < s; ++i)
    (l = t[i]) && (r[i] = l);
}
function Hh(e, t, n, o, r, a, i) {
  var l, s, c = /* @__PURE__ */ new Map(), u = t.length, d = a.length, f = new Array(u), h;
  for (l = 0; l < u; ++l)
    (s = t[l]) && (f[l] = h = i.call(s, s.__data__, l, t) + "", c.has(h) ? r[l] = s : c.set(h, s));
  for (l = 0; l < d; ++l)
    h = i.call(e, a[l], l, a) + "", (s = c.get(h)) ? (o[l] = s, s.__data__ = a[l], c.delete(h)) : n[l] = new Ko(e, a[l]);
  for (l = 0; l < u; ++l)
    (s = t[l]) && c.get(f[l]) === s && (r[l] = s);
}
function Fh(e) {
  return e.__data__;
}
function Gh(e, t) {
  if (!arguments.length)
    return Array.from(this, Fh);
  var n = t ? Hh : Vh, o = this._parents, r = this._groups;
  typeof e != "function" && (e = Lh(e));
  for (var a = r.length, i = new Array(a), l = new Array(a), s = new Array(a), c = 0; c < a; ++c) {
    var u = o[c], d = r[c], f = d.length, h = Yh(e.call(u, u && u.__data__, c, o)), b = h.length, k = l[c] = new Array(b), m = i[c] = new Array(b), p = s[c] = new Array(f);
    n(u, d, k, m, p, h, t);
    for (var v = 0, g = 0, x, O; v < b; ++v)
      if (x = k[v]) {
        for (v >= g && (g = v + 1); !(O = m[g]) && ++g < b; )
          ;
        x._next = O || null;
      }
  }
  return i = new et(i, o), i._enter = l, i._exit = s, i;
}
function Yh(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function Uh() {
  return new et(this._exit || this._groups.map(Bu), this._parents);
}
function qh(e, t, n) {
  var o = this.enter(), r = this, a = this.exit();
  return typeof e == "function" ? (o = e(o), o && (o = o.selection())) : o = o.append(e + ""), t != null && (r = t(r), r && (r = r.selection())), n == null ? a.remove() : n(a), o && r ? o.merge(r).order() : r;
}
function Xh(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, o = t._groups, r = n.length, a = o.length, i = Math.min(r, a), l = new Array(r), s = 0; s < i; ++s)
    for (var c = n[s], u = o[s], d = c.length, f = l[s] = new Array(d), h, b = 0; b < d; ++b)
      (h = c[b] || u[b]) && (f[b] = h);
  for (; s < r; ++s)
    l[s] = n[s];
  return new et(l, this._parents);
}
function Wh() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var o = e[t], r = o.length - 1, a = o[r], i; --r >= 0; )
      (i = o[r]) && (a && i.compareDocumentPosition(a) ^ 4 && a.parentNode.insertBefore(i, a), a = i);
  return this;
}
function Kh(e) {
  e || (e = jh);
  function t(d, f) {
    return d && f ? e(d.__data__, f.__data__) : !d - !f;
  }
  for (var n = this._groups, o = n.length, r = new Array(o), a = 0; a < o; ++a) {
    for (var i = n[a], l = i.length, s = r[a] = new Array(l), c, u = 0; u < l; ++u)
      (c = i[u]) && (s[u] = c);
    s.sort(t);
  }
  return new et(r, this._parents).order();
}
function jh(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function Zh() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function Jh() {
  return Array.from(this);
}
function Qh() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var o = e[t], r = 0, a = o.length; r < a; ++r) {
      var i = o[r];
      if (i)
        return i;
    }
  return null;
}
function ep() {
  let e = 0;
  for (const t of this)
    ++e;
  return e;
}
function tp() {
  return !this.node();
}
function np(e) {
  for (var t = this._groups, n = 0, o = t.length; n < o; ++n)
    for (var r = t[n], a = 0, i = r.length, l; a < i; ++a)
      (l = r[a]) && e.call(l, l.__data__, a, r);
  return this;
}
function op(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function rp(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function ip(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function ap(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function lp(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function sp(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function up(e, t) {
  var n = gr(e);
  if (arguments.length < 2) {
    var o = this.node();
    return n.local ? o.getAttributeNS(n.space, n.local) : o.getAttribute(n);
  }
  return this.each((t == null ? n.local ? rp : op : typeof t == "function" ? n.local ? sp : lp : n.local ? ap : ip)(n, t));
}
function Lu(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function cp(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function dp(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function fp(e, t, n) {
  return function() {
    var o = t.apply(this, arguments);
    o == null ? this.style.removeProperty(e) : this.style.setProperty(e, o, n);
  };
}
function hp(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? cp : typeof t == "function" ? fp : dp)(e, t, n ?? "")) : vn(this.node(), e);
}
function vn(e, t) {
  return e.style.getPropertyValue(t) || Lu(e).getComputedStyle(e, null).getPropertyValue(t);
}
function pp(e) {
  return function() {
    delete this[e];
  };
}
function gp(e, t) {
  return function() {
    this[e] = t;
  };
}
function vp(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function mp(e, t) {
  return arguments.length > 1 ? this.each((t == null ? pp : typeof t == "function" ? vp : gp)(e, t)) : this.node()[e];
}
function Vu(e) {
  return e.trim().split(/^|\s+/);
}
function Ta(e) {
  return e.classList || new Hu(e);
}
function Hu(e) {
  this._node = e, this._names = Vu(e.getAttribute("class") || "");
}
Hu.prototype = {
  add: function(e) {
    var t = this._names.indexOf(e);
    t < 0 && (this._names.push(e), this._node.setAttribute("class", this._names.join(" ")));
  },
  remove: function(e) {
    var t = this._names.indexOf(e);
    t >= 0 && (this._names.splice(t, 1), this._node.setAttribute("class", this._names.join(" ")));
  },
  contains: function(e) {
    return this._names.indexOf(e) >= 0;
  }
};
function Fu(e, t) {
  for (var n = Ta(e), o = -1, r = t.length; ++o < r; )
    n.add(t[o]);
}
function Gu(e, t) {
  for (var n = Ta(e), o = -1, r = t.length; ++o < r; )
    n.remove(t[o]);
}
function yp(e) {
  return function() {
    Fu(this, e);
  };
}
function bp(e) {
  return function() {
    Gu(this, e);
  };
}
function wp(e, t) {
  return function() {
    (t.apply(this, arguments) ? Fu : Gu)(this, e);
  };
}
function _p(e, t) {
  var n = Vu(e + "");
  if (arguments.length < 2) {
    for (var o = Ta(this.node()), r = -1, a = n.length; ++r < a; )
      if (!o.contains(n[r]))
        return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? wp : t ? yp : bp)(n, t));
}
function kp() {
  this.textContent = "";
}
function xp(e) {
  return function() {
    this.textContent = e;
  };
}
function Ep(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function $p(e) {
  return arguments.length ? this.each(e == null ? kp : (typeof e == "function" ? Ep : xp)(e)) : this.node().textContent;
}
function Sp() {
  this.innerHTML = "";
}
function Np(e) {
  return function() {
    this.innerHTML = e;
  };
}
function Cp(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function Mp(e) {
  return arguments.length ? this.each(e == null ? Sp : (typeof e == "function" ? Cp : Np)(e)) : this.node().innerHTML;
}
function Tp() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function Ip() {
  return this.each(Tp);
}
function Dp() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function Ap() {
  return this.each(Dp);
}
function Pp(e) {
  var t = typeof e == "function" ? e : Pu(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function Op() {
  return null;
}
function Rp(e, t) {
  var n = typeof e == "function" ? e : Pu(e), o = t == null ? Op : typeof t == "function" ? t : Ma(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), o.apply(this, arguments) || null);
  });
}
function zp() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function Bp() {
  return this.each(zp);
}
function Lp() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function Vp() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function Hp(e) {
  return this.select(e ? Vp : Lp);
}
function Fp(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function Gp(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function Yp(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", o = t.indexOf(".");
    return o >= 0 && (n = t.slice(o + 1), t = t.slice(0, o)), { type: t, name: n };
  });
}
function Up(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, o = -1, r = t.length, a; n < r; ++n)
        a = t[n], (!e.type || a.type === e.type) && a.name === e.name ? this.removeEventListener(a.type, a.listener, a.options) : t[++o] = a;
      ++o ? t.length = o : delete this.__on;
    }
  };
}
function qp(e, t, n) {
  return function() {
    var o = this.__on, r, a = Gp(t);
    if (o) {
      for (var i = 0, l = o.length; i < l; ++i)
        if ((r = o[i]).type === e.type && r.name === e.name) {
          this.removeEventListener(r.type, r.listener, r.options), this.addEventListener(r.type, r.listener = a, r.options = n), r.value = t;
          return;
        }
    }
    this.addEventListener(e.type, a, n), r = { type: e.type, name: e.name, value: t, listener: a, options: n }, o ? o.push(r) : this.__on = [r];
  };
}
function Xp(e, t, n) {
  var o = Yp(e + ""), r, a = o.length, i;
  if (arguments.length < 2) {
    var l = this.node().__on;
    if (l) {
      for (var s = 0, c = l.length, u; s < c; ++s)
        for (r = 0, u = l[s]; r < a; ++r)
          if ((i = o[r]).type === u.type && i.name === u.name)
            return u.value;
    }
    return;
  }
  for (l = t ? qp : Up, r = 0; r < a; ++r)
    this.each(l(o[r], t, n));
  return this;
}
function Yu(e, t, n) {
  var o = Lu(e), r = o.CustomEvent;
  typeof r == "function" ? r = new r(t, n) : (r = o.document.createEvent("Event"), n ? (r.initEvent(t, n.bubbles, n.cancelable), r.detail = n.detail) : r.initEvent(t, !1, !1)), e.dispatchEvent(r);
}
function Wp(e, t) {
  return function() {
    return Yu(this, e, t);
  };
}
function Kp(e, t) {
  return function() {
    return Yu(this, e, t.apply(this, arguments));
  };
}
function jp(e, t) {
  return this.each((typeof t == "function" ? Kp : Wp)(e, t));
}
function* Zp() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var o = e[t], r = 0, a = o.length, i; r < a; ++r)
      (i = o[r]) && (yield i);
}
var Uu = [null];
function et(e, t) {
  this._groups = e, this._parents = t;
}
function so() {
  return new et([[document.documentElement]], Uu);
}
function Jp() {
  return this;
}
et.prototype = so.prototype = {
  constructor: et,
  select: Eh,
  selectAll: Ch,
  selectChild: Dh,
  selectChildren: Rh,
  filter: zh,
  data: Gh,
  enter: Bh,
  exit: Uh,
  join: qh,
  merge: Xh,
  selection: Jp,
  order: Wh,
  sort: Kh,
  call: Zh,
  nodes: Jh,
  node: Qh,
  size: ep,
  empty: tp,
  each: np,
  attr: up,
  style: hp,
  property: mp,
  classed: _p,
  text: $p,
  html: Mp,
  raise: Ip,
  lower: Ap,
  append: Pp,
  insert: Rp,
  remove: Bp,
  clone: Hp,
  datum: Fp,
  on: Xp,
  dispatch: jp,
  [Symbol.iterator]: Zp
};
function rt(e) {
  return typeof e == "string" ? new et([[document.querySelector(e)]], [document.documentElement]) : new et([[e]], Uu);
}
function Qp(e) {
  let t;
  for (; t = e.sourceEvent; )
    e = t;
  return e;
}
function ht(e, t) {
  if (e = Qp(e), t === void 0 && (t = e.currentTarget), t) {
    var n = t.ownerSVGElement || t;
    if (n.createSVGPoint) {
      var o = n.createSVGPoint();
      return o.x = e.clientX, o.y = e.clientY, o = o.matrixTransform(t.getScreenCTM().inverse()), [o.x, o.y];
    }
    if (t.getBoundingClientRect) {
      var r = t.getBoundingClientRect();
      return [e.clientX - r.left - t.clientLeft, e.clientY - r.top - t.clientTop];
    }
  }
  return [e.pageX, e.pageY];
}
const eg = { passive: !1 }, Wn = { capture: !0, passive: !1 };
function Fr(e) {
  e.stopImmediatePropagation();
}
function fn(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function qu(e) {
  var t = e.document.documentElement, n = rt(e).on("dragstart.drag", fn, Wn);
  "onselectstart" in t ? n.on("selectstart.drag", fn, Wn) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function Xu(e, t) {
  var n = e.document.documentElement, o = rt(e).on("dragstart.drag", null);
  t && (o.on("click.drag", fn, Wn), setTimeout(function() {
    o.on("click.drag", null);
  }, 0)), "onselectstart" in n ? o.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
const bo = (e) => () => e;
function ea(e, {
  sourceEvent: t,
  subject: n,
  target: o,
  identifier: r,
  active: a,
  x: i,
  y: l,
  dx: s,
  dy: c,
  dispatch: u
}) {
  Object.defineProperties(this, {
    type: { value: e, enumerable: !0, configurable: !0 },
    sourceEvent: { value: t, enumerable: !0, configurable: !0 },
    subject: { value: n, enumerable: !0, configurable: !0 },
    target: { value: o, enumerable: !0, configurable: !0 },
    identifier: { value: r, enumerable: !0, configurable: !0 },
    active: { value: a, enumerable: !0, configurable: !0 },
    x: { value: i, enumerable: !0, configurable: !0 },
    y: { value: l, enumerable: !0, configurable: !0 },
    dx: { value: s, enumerable: !0, configurable: !0 },
    dy: { value: c, enumerable: !0, configurable: !0 },
    _: { value: u }
  });
}
ea.prototype.on = function() {
  var e = this._.on.apply(this._, arguments);
  return e === this._ ? this : e;
};
function tg(e) {
  return !e.ctrlKey && !e.button;
}
function ng() {
  return this.parentNode;
}
function og(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function rg() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function ig() {
  var e = tg, t = ng, n = og, o = rg, r = {}, a = pr("start", "drag", "end"), i = 0, l, s, c, u, d = 0;
  function f(x) {
    x.on("mousedown.drag", h).filter(o).on("touchstart.drag", m).on("touchmove.drag", p, eg).on("touchend.drag touchcancel.drag", v).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function h(x, O) {
    if (!(u || !e.call(this, x, O))) {
      var G = g(this, t.call(this, x, O), x, O, "mouse");
      G && (rt(x.view).on("mousemove.drag", b, Wn).on("mouseup.drag", k, Wn), qu(x.view), Fr(x), c = !1, l = x.clientX, s = x.clientY, G("start", x));
    }
  }
  function b(x) {
    if (fn(x), !c) {
      var O = x.clientX - l, G = x.clientY - s;
      c = O * O + G * G > d;
    }
    r.mouse("drag", x);
  }
  function k(x) {
    rt(x.view).on("mousemove.drag mouseup.drag", null), Xu(x.view, c), fn(x), r.mouse("end", x);
  }
  function m(x, O) {
    if (e.call(this, x, O)) {
      var G = x.changedTouches, X = t.call(this, x, O), N = G.length, T, I;
      for (T = 0; T < N; ++T)
        (I = g(this, X, x, O, G[T].identifier, G[T])) && (Fr(x), I("start", x, G[T]));
    }
  }
  function p(x) {
    var O = x.changedTouches, G = O.length, X, N;
    for (X = 0; X < G; ++X)
      (N = r[O[X].identifier]) && (fn(x), N("drag", x, O[X]));
  }
  function v(x) {
    var O = x.changedTouches, G = O.length, X, N;
    for (u && clearTimeout(u), u = setTimeout(function() {
      u = null;
    }, 500), X = 0; X < G; ++X)
      (N = r[O[X].identifier]) && (Fr(x), N("end", x, O[X]));
  }
  function g(x, O, G, X, N, T) {
    var I = a.copy(), B = ht(T || G, O), M, J, y;
    if ((y = n.call(x, new ea("beforestart", {
      sourceEvent: G,
      target: f,
      identifier: N,
      active: i,
      x: B[0],
      y: B[1],
      dx: 0,
      dy: 0,
      dispatch: I
    }), X)) != null)
      return M = y.x - B[0] || 0, J = y.y - B[1] || 0, function R(S, U, Y) {
        var j = B, W;
        switch (S) {
          case "start":
            r[N] = R, W = i++;
            break;
          case "end":
            delete r[N], --i;
          case "drag":
            B = ht(Y || U, O), W = i;
            break;
        }
        I.call(
          S,
          x,
          new ea(S, {
            sourceEvent: U,
            subject: y,
            target: f,
            identifier: N,
            active: W,
            x: B[0] + M,
            y: B[1] + J,
            dx: B[0] - j[0],
            dy: B[1] - j[1],
            dispatch: I
          }),
          X
        );
      };
  }
  return f.filter = function(x) {
    return arguments.length ? (e = typeof x == "function" ? x : bo(!!x), f) : e;
  }, f.container = function(x) {
    return arguments.length ? (t = typeof x == "function" ? x : bo(x), f) : t;
  }, f.subject = function(x) {
    return arguments.length ? (n = typeof x == "function" ? x : bo(x), f) : n;
  }, f.touchable = function(x) {
    return arguments.length ? (o = typeof x == "function" ? x : bo(!!x), f) : o;
  }, f.on = function() {
    var x = a.on.apply(a, arguments);
    return x === a ? f : x;
  }, f.clickDistance = function(x) {
    return arguments.length ? (d = (x = +x) * x, f) : Math.sqrt(d);
  }, f;
}
function Ia(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function Wu(e, t) {
  var n = Object.create(e.prototype);
  for (var o in t)
    n[o] = t[o];
  return n;
}
function uo() {
}
var Kn = 0.7, jo = 1 / Kn, hn = "\\s*([+-]?\\d+)\\s*", jn = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", mt = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", ag = /^#([0-9a-f]{3,8})$/, lg = new RegExp(`^rgb\\(${hn},${hn},${hn}\\)$`), sg = new RegExp(`^rgb\\(${mt},${mt},${mt}\\)$`), ug = new RegExp(`^rgba\\(${hn},${hn},${hn},${jn}\\)$`), cg = new RegExp(`^rgba\\(${mt},${mt},${mt},${jn}\\)$`), dg = new RegExp(`^hsl\\(${jn},${mt},${mt}\\)$`), fg = new RegExp(`^hsla\\(${jn},${mt},${mt},${jn}\\)$`), vl = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
};
Ia(uo, tn, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: ml,
  // Deprecated! Use color.formatHex.
  formatHex: ml,
  formatHex8: hg,
  formatHsl: pg,
  formatRgb: yl,
  toString: yl
});
function ml() {
  return this.rgb().formatHex();
}
function hg() {
  return this.rgb().formatHex8();
}
function pg() {
  return Ku(this).formatHsl();
}
function yl() {
  return this.rgb().formatRgb();
}
function tn(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = ag.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? bl(t) : n === 3 ? new Ke(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? wo(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? wo(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = lg.exec(e)) ? new Ke(t[1], t[2], t[3], 1) : (t = sg.exec(e)) ? new Ke(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = ug.exec(e)) ? wo(t[1], t[2], t[3], t[4]) : (t = cg.exec(e)) ? wo(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = dg.exec(e)) ? kl(t[1], t[2] / 100, t[3] / 100, 1) : (t = fg.exec(e)) ? kl(t[1], t[2] / 100, t[3] / 100, t[4]) : vl.hasOwnProperty(e) ? bl(vl[e]) : e === "transparent" ? new Ke(NaN, NaN, NaN, 0) : null;
}
function bl(e) {
  return new Ke(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function wo(e, t, n, o) {
  return o <= 0 && (e = t = n = NaN), new Ke(e, t, n, o);
}
function gg(e) {
  return e instanceof uo || (e = tn(e)), e ? (e = e.rgb(), new Ke(e.r, e.g, e.b, e.opacity)) : new Ke();
}
function ta(e, t, n, o) {
  return arguments.length === 1 ? gg(e) : new Ke(e, t, n, o ?? 1);
}
function Ke(e, t, n, o) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +o;
}
Ia(Ke, ta, Wu(uo, {
  brighter(e) {
    return e = e == null ? jo : Math.pow(jo, e), new Ke(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Kn : Math.pow(Kn, e), new Ke(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new Ke(Jt(this.r), Jt(this.g), Jt(this.b), Zo(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: wl,
  // Deprecated! Use color.formatHex.
  formatHex: wl,
  formatHex8: vg,
  formatRgb: _l,
  toString: _l
}));
function wl() {
  return `#${Xt(this.r)}${Xt(this.g)}${Xt(this.b)}`;
}
function vg() {
  return `#${Xt(this.r)}${Xt(this.g)}${Xt(this.b)}${Xt((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function _l() {
  const e = Zo(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${Jt(this.r)}, ${Jt(this.g)}, ${Jt(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function Zo(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function Jt(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function Xt(e) {
  return e = Jt(e), (e < 16 ? "0" : "") + e.toString(16);
}
function kl(e, t, n, o) {
  return o <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new it(e, t, n, o);
}
function Ku(e) {
  if (e instanceof it)
    return new it(e.h, e.s, e.l, e.opacity);
  if (e instanceof uo || (e = tn(e)), !e)
    return new it();
  if (e instanceof it)
    return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, o = e.b / 255, r = Math.min(t, n, o), a = Math.max(t, n, o), i = NaN, l = a - r, s = (a + r) / 2;
  return l ? (t === a ? i = (n - o) / l + (n < o) * 6 : n === a ? i = (o - t) / l + 2 : i = (t - n) / l + 4, l /= s < 0.5 ? a + r : 2 - a - r, i *= 60) : l = s > 0 && s < 1 ? 0 : i, new it(i, l, s, e.opacity);
}
function mg(e, t, n, o) {
  return arguments.length === 1 ? Ku(e) : new it(e, t, n, o ?? 1);
}
function it(e, t, n, o) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +o;
}
Ia(it, mg, Wu(uo, {
  brighter(e) {
    return e = e == null ? jo : Math.pow(jo, e), new it(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Kn : Math.pow(Kn, e), new it(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, o = n + (n < 0.5 ? n : 1 - n) * t, r = 2 * n - o;
    return new Ke(
      Gr(e >= 240 ? e - 240 : e + 120, r, o),
      Gr(e, r, o),
      Gr(e < 120 ? e + 240 : e - 120, r, o),
      this.opacity
    );
  },
  clamp() {
    return new it(xl(this.h), _o(this.s), _o(this.l), Zo(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = Zo(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${xl(this.h)}, ${_o(this.s) * 100}%, ${_o(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function xl(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function _o(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Gr(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const Da = (e) => () => e;
function yg(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function bg(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(o) {
    return Math.pow(e + o * t, n);
  };
}
function wg(e) {
  return (e = +e) == 1 ? ju : function(t, n) {
    return n - t ? bg(t, n, e) : Da(isNaN(t) ? n : t);
  };
}
function ju(e, t) {
  var n = t - e;
  return n ? yg(e, n) : Da(isNaN(e) ? t : e);
}
const Jo = (function e(t) {
  var n = wg(t);
  function o(r, a) {
    var i = n((r = ta(r)).r, (a = ta(a)).r), l = n(r.g, a.g), s = n(r.b, a.b), c = ju(r.opacity, a.opacity);
    return function(u) {
      return r.r = i(u), r.g = l(u), r.b = s(u), r.opacity = c(u), r + "";
    };
  }
  return o.gamma = e, o;
})(1);
function _g(e, t) {
  t || (t = []);
  var n = e ? Math.min(t.length, e.length) : 0, o = t.slice(), r;
  return function(a) {
    for (r = 0; r < n; ++r)
      o[r] = e[r] * (1 - a) + t[r] * a;
    return o;
  };
}
function kg(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function xg(e, t) {
  var n = t ? t.length : 0, o = e ? Math.min(n, e.length) : 0, r = new Array(o), a = new Array(n), i;
  for (i = 0; i < o; ++i)
    r[i] = Ln(e[i], t[i]);
  for (; i < n; ++i)
    a[i] = t[i];
  return function(l) {
    for (i = 0; i < o; ++i)
      a[i] = r[i](l);
    return a;
  };
}
function Eg(e, t) {
  var n = /* @__PURE__ */ new Date();
  return e = +e, t = +t, function(o) {
    return n.setTime(e * (1 - o) + t * o), n;
  };
}
function pt(e, t) {
  return e = +e, t = +t, function(n) {
    return e * (1 - n) + t * n;
  };
}
function $g(e, t) {
  var n = {}, o = {}, r;
  (e === null || typeof e != "object") && (e = {}), (t === null || typeof t != "object") && (t = {});
  for (r in t)
    r in e ? n[r] = Ln(e[r], t[r]) : o[r] = t[r];
  return function(a) {
    for (r in n)
      o[r] = n[r](a);
    return o;
  };
}
var na = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Yr = new RegExp(na.source, "g");
function Sg(e) {
  return function() {
    return e;
  };
}
function Ng(e) {
  return function(t) {
    return e(t) + "";
  };
}
function Zu(e, t) {
  var n = na.lastIndex = Yr.lastIndex = 0, o, r, a, i = -1, l = [], s = [];
  for (e = e + "", t = t + ""; (o = na.exec(e)) && (r = Yr.exec(t)); )
    (a = r.index) > n && (a = t.slice(n, a), l[i] ? l[i] += a : l[++i] = a), (o = o[0]) === (r = r[0]) ? l[i] ? l[i] += r : l[++i] = r : (l[++i] = null, s.push({ i, x: pt(o, r) })), n = Yr.lastIndex;
  return n < t.length && (a = t.slice(n), l[i] ? l[i] += a : l[++i] = a), l.length < 2 ? s[0] ? Ng(s[0].x) : Sg(t) : (t = s.length, function(c) {
    for (var u = 0, d; u < t; ++u)
      l[(d = s[u]).i] = d.x(c);
    return l.join("");
  });
}
function Ln(e, t) {
  var n = typeof t, o;
  return t == null || n === "boolean" ? Da(t) : (n === "number" ? pt : n === "string" ? (o = tn(t)) ? (t = o, Jo) : Zu : t instanceof tn ? Jo : t instanceof Date ? Eg : kg(t) ? _g : Array.isArray(t) ? xg : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? $g : pt)(e, t);
}
var El = 180 / Math.PI, oa = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function Ju(e, t, n, o, r, a) {
  var i, l, s;
  return (i = Math.sqrt(e * e + t * t)) && (e /= i, t /= i), (s = e * n + t * o) && (n -= e * s, o -= t * s), (l = Math.sqrt(n * n + o * o)) && (n /= l, o /= l, s /= l), e * o < t * n && (e = -e, t = -t, s = -s, i = -i), {
    translateX: r,
    translateY: a,
    rotate: Math.atan2(t, e) * El,
    skewX: Math.atan(s) * El,
    scaleX: i,
    scaleY: l
  };
}
var ko;
function Cg(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? oa : Ju(t.a, t.b, t.c, t.d, t.e, t.f);
}
function Mg(e) {
  return e == null || (ko || (ko = document.createElementNS("http://www.w3.org/2000/svg", "g")), ko.setAttribute("transform", e), !(e = ko.transform.baseVal.consolidate())) ? oa : (e = e.matrix, Ju(e.a, e.b, e.c, e.d, e.e, e.f));
}
function Qu(e, t, n, o) {
  function r(c) {
    return c.length ? c.pop() + " " : "";
  }
  function a(c, u, d, f, h, b) {
    if (c !== d || u !== f) {
      var k = h.push("translate(", null, t, null, n);
      b.push({ i: k - 4, x: pt(c, d) }, { i: k - 2, x: pt(u, f) });
    } else (d || f) && h.push("translate(" + d + t + f + n);
  }
  function i(c, u, d, f) {
    c !== u ? (c - u > 180 ? u += 360 : u - c > 180 && (c += 360), f.push({ i: d.push(r(d) + "rotate(", null, o) - 2, x: pt(c, u) })) : u && d.push(r(d) + "rotate(" + u + o);
  }
  function l(c, u, d, f) {
    c !== u ? f.push({ i: d.push(r(d) + "skewX(", null, o) - 2, x: pt(c, u) }) : u && d.push(r(d) + "skewX(" + u + o);
  }
  function s(c, u, d, f, h, b) {
    if (c !== d || u !== f) {
      var k = h.push(r(h) + "scale(", null, ",", null, ")");
      b.push({ i: k - 4, x: pt(c, d) }, { i: k - 2, x: pt(u, f) });
    } else (d !== 1 || f !== 1) && h.push(r(h) + "scale(" + d + "," + f + ")");
  }
  return function(c, u) {
    var d = [], f = [];
    return c = e(c), u = e(u), a(c.translateX, c.translateY, u.translateX, u.translateY, d, f), i(c.rotate, u.rotate, d, f), l(c.skewX, u.skewX, d, f), s(c.scaleX, c.scaleY, u.scaleX, u.scaleY, d, f), c = u = null, function(h) {
      for (var b = -1, k = f.length, m; ++b < k; )
        d[(m = f[b]).i] = m.x(h);
      return d.join("");
    };
  };
}
var Tg = Qu(Cg, "px, ", "px)", "deg)"), Ig = Qu(Mg, ", ", ")", ")"), Dg = 1e-12;
function $l(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function Ag(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function Pg(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
const Lo = (function e(t, n, o) {
  function r(a, i) {
    var l = a[0], s = a[1], c = a[2], u = i[0], d = i[1], f = i[2], h = u - l, b = d - s, k = h * h + b * b, m, p;
    if (k < Dg)
      p = Math.log(f / c) / t, m = function(X) {
        return [
          l + X * h,
          s + X * b,
          c * Math.exp(t * X * p)
        ];
      };
    else {
      var v = Math.sqrt(k), g = (f * f - c * c + o * k) / (2 * c * n * v), x = (f * f - c * c - o * k) / (2 * f * n * v), O = Math.log(Math.sqrt(g * g + 1) - g), G = Math.log(Math.sqrt(x * x + 1) - x);
      p = (G - O) / t, m = function(X) {
        var N = X * p, T = $l(O), I = c / (n * v) * (T * Pg(t * N + O) - Ag(O));
        return [
          l + I * h,
          s + I * b,
          c * T / $l(t * N + O)
        ];
      };
    }
    return m.duration = p * 1e3 * t / Math.SQRT2, m;
  }
  return r.rho = function(a) {
    var i = Math.max(1e-3, +a), l = i * i, s = l * l;
    return e(i, l, s);
  }, r;
})(Math.SQRT2, 2, 4);
var mn = 0, An = 0, Mn = 0, ec = 1e3, Qo, Pn, er = 0, nn = 0, vr = 0, Zn = typeof performance == "object" && performance.now ? performance : Date, tc = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function Aa() {
  return nn || (tc(Og), nn = Zn.now() + vr);
}
function Og() {
  nn = 0;
}
function tr() {
  this._call = this._time = this._next = null;
}
tr.prototype = nc.prototype = {
  constructor: tr,
  restart: function(e, t, n) {
    if (typeof e != "function")
      throw new TypeError("callback is not a function");
    n = (n == null ? Aa() : +n) + (t == null ? 0 : +t), !this._next && Pn !== this && (Pn ? Pn._next = this : Qo = this, Pn = this), this._call = e, this._time = n, ra();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, ra());
  }
};
function nc(e, t, n) {
  var o = new tr();
  return o.restart(e, t, n), o;
}
function Rg() {
  Aa(), ++mn;
  for (var e = Qo, t; e; )
    (t = nn - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --mn;
}
function Sl() {
  nn = (er = Zn.now()) + vr, mn = An = 0;
  try {
    Rg();
  } finally {
    mn = 0, Bg(), nn = 0;
  }
}
function zg() {
  var e = Zn.now(), t = e - er;
  t > ec && (vr -= t, er = e);
}
function Bg() {
  for (var e, t = Qo, n, o = 1 / 0; t; )
    t._call ? (o > t._time && (o = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : Qo = n);
  Pn = e, ra(o);
}
function ra(e) {
  if (!mn) {
    An && (An = clearTimeout(An));
    var t = e - nn;
    t > 24 ? (e < 1 / 0 && (An = setTimeout(Sl, e - Zn.now() - vr)), Mn && (Mn = clearInterval(Mn))) : (Mn || (er = Zn.now(), Mn = setInterval(zg, ec)), mn = 1, tc(Sl));
  }
}
function Nl(e, t, n) {
  var o = new tr();
  return t = t == null ? 0 : +t, o.restart((r) => {
    o.stop(), e(r + t);
  }, t, n), o;
}
var Lg = pr("start", "end", "cancel", "interrupt"), Vg = [], oc = 0, Cl = 1, ia = 2, Vo = 3, Ml = 4, aa = 5, Ho = 6;
function mr(e, t, n, o, r, a) {
  var i = e.__transition;
  if (!i)
    e.__transition = {};
  else if (n in i)
    return;
  Hg(e, n, {
    name: t,
    index: o,
    // For context during callback.
    group: r,
    // For context during callback.
    on: Lg,
    tween: Vg,
    time: a.time,
    delay: a.delay,
    duration: a.duration,
    ease: a.ease,
    timer: null,
    state: oc
  });
}
function Pa(e, t) {
  var n = ut(e, t);
  if (n.state > oc)
    throw new Error("too late; already scheduled");
  return n;
}
function wt(e, t) {
  var n = ut(e, t);
  if (n.state > Vo)
    throw new Error("too late; already running");
  return n;
}
function ut(e, t) {
  var n = e.__transition;
  if (!n || !(n = n[t]))
    throw new Error("transition not found");
  return n;
}
function Hg(e, t, n) {
  var o = e.__transition, r;
  o[t] = n, n.timer = nc(a, 0, n.time);
  function a(c) {
    n.state = Cl, n.timer.restart(i, n.delay, n.time), n.delay <= c && i(c - n.delay);
  }
  function i(c) {
    var u, d, f, h;
    if (n.state !== Cl)
      return s();
    for (u in o)
      if (h = o[u], h.name === n.name) {
        if (h.state === Vo)
          return Nl(i);
        h.state === Ml ? (h.state = Ho, h.timer.stop(), h.on.call("interrupt", e, e.__data__, h.index, h.group), delete o[u]) : +u < t && (h.state = Ho, h.timer.stop(), h.on.call("cancel", e, e.__data__, h.index, h.group), delete o[u]);
      }
    if (Nl(function() {
      n.state === Vo && (n.state = Ml, n.timer.restart(l, n.delay, n.time), l(c));
    }), n.state = ia, n.on.call("start", e, e.__data__, n.index, n.group), n.state === ia) {
      for (n.state = Vo, r = new Array(f = n.tween.length), u = 0, d = -1; u < f; ++u)
        (h = n.tween[u].value.call(e, e.__data__, n.index, n.group)) && (r[++d] = h);
      r.length = d + 1;
    }
  }
  function l(c) {
    for (var u = c < n.duration ? n.ease.call(null, c / n.duration) : (n.timer.restart(s), n.state = aa, 1), d = -1, f = r.length; ++d < f; )
      r[d].call(e, u);
    n.state === aa && (n.on.call("end", e, e.__data__, n.index, n.group), s());
  }
  function s() {
    n.state = Ho, n.timer.stop(), delete o[t];
    for (var c in o)
      return;
    delete e.__transition;
  }
}
function Fo(e, t) {
  var n = e.__transition, o, r, a = !0, i;
  if (n) {
    t = t == null ? null : t + "";
    for (i in n) {
      if ((o = n[i]).name !== t) {
        a = !1;
        continue;
      }
      r = o.state > ia && o.state < aa, o.state = Ho, o.timer.stop(), o.on.call(r ? "interrupt" : "cancel", e, e.__data__, o.index, o.group), delete n[i];
    }
    a && delete e.__transition;
  }
}
function Fg(e) {
  return this.each(function() {
    Fo(this, e);
  });
}
function Gg(e, t) {
  var n, o;
  return function() {
    var r = wt(this, e), a = r.tween;
    if (a !== n) {
      o = n = a;
      for (var i = 0, l = o.length; i < l; ++i)
        if (o[i].name === t) {
          o = o.slice(), o.splice(i, 1);
          break;
        }
    }
    r.tween = o;
  };
}
function Yg(e, t, n) {
  var o, r;
  if (typeof n != "function")
    throw new Error();
  return function() {
    var a = wt(this, e), i = a.tween;
    if (i !== o) {
      r = (o = i).slice();
      for (var l = { name: t, value: n }, s = 0, c = r.length; s < c; ++s)
        if (r[s].name === t) {
          r[s] = l;
          break;
        }
      s === c && r.push(l);
    }
    a.tween = r;
  };
}
function Ug(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var o = ut(this.node(), n).tween, r = 0, a = o.length, i; r < a; ++r)
      if ((i = o[r]).name === e)
        return i.value;
    return null;
  }
  return this.each((t == null ? Gg : Yg)(n, e, t));
}
function Oa(e, t, n) {
  var o = e._id;
  return e.each(function() {
    var r = wt(this, o);
    (r.value || (r.value = {}))[t] = n.apply(this, arguments);
  }), function(r) {
    return ut(r, o).value[t];
  };
}
function rc(e, t) {
  var n;
  return (typeof t == "number" ? pt : t instanceof tn ? Jo : (n = tn(t)) ? (t = n, Jo) : Zu)(e, t);
}
function qg(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function Xg(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function Wg(e, t, n) {
  var o, r = n + "", a;
  return function() {
    var i = this.getAttribute(e);
    return i === r ? null : i === o ? a : a = t(o = i, n);
  };
}
function Kg(e, t, n) {
  var o, r = n + "", a;
  return function() {
    var i = this.getAttributeNS(e.space, e.local);
    return i === r ? null : i === o ? a : a = t(o = i, n);
  };
}
function jg(e, t, n) {
  var o, r, a;
  return function() {
    var i, l = n(this), s;
    return l == null ? void this.removeAttribute(e) : (i = this.getAttribute(e), s = l + "", i === s ? null : i === o && s === r ? a : (r = s, a = t(o = i, l)));
  };
}
function Zg(e, t, n) {
  var o, r, a;
  return function() {
    var i, l = n(this), s;
    return l == null ? void this.removeAttributeNS(e.space, e.local) : (i = this.getAttributeNS(e.space, e.local), s = l + "", i === s ? null : i === o && s === r ? a : (r = s, a = t(o = i, l)));
  };
}
function Jg(e, t) {
  var n = gr(e), o = n === "transform" ? Ig : rc;
  return this.attrTween(e, typeof t == "function" ? (n.local ? Zg : jg)(n, o, Oa(this, "attr." + e, t)) : t == null ? (n.local ? Xg : qg)(n) : (n.local ? Kg : Wg)(n, o, t));
}
function Qg(e, t) {
  return function(n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function ev(e, t) {
  return function(n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function tv(e, t) {
  var n, o;
  function r() {
    var a = t.apply(this, arguments);
    return a !== o && (n = (o = a) && ev(e, a)), n;
  }
  return r._value = t, r;
}
function nv(e, t) {
  var n, o;
  function r() {
    var a = t.apply(this, arguments);
    return a !== o && (n = (o = a) && Qg(e, a)), n;
  }
  return r._value = t, r;
}
function ov(e, t) {
  var n = "attr." + e;
  if (arguments.length < 2)
    return (n = this.tween(n)) && n._value;
  if (t == null)
    return this.tween(n, null);
  if (typeof t != "function")
    throw new Error();
  var o = gr(e);
  return this.tween(n, (o.local ? tv : nv)(o, t));
}
function rv(e, t) {
  return function() {
    Pa(this, e).delay = +t.apply(this, arguments);
  };
}
function iv(e, t) {
  return t = +t, function() {
    Pa(this, e).delay = t;
  };
}
function av(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? rv : iv)(t, e)) : ut(this.node(), t).delay;
}
function lv(e, t) {
  return function() {
    wt(this, e).duration = +t.apply(this, arguments);
  };
}
function sv(e, t) {
  return t = +t, function() {
    wt(this, e).duration = t;
  };
}
function uv(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? lv : sv)(t, e)) : ut(this.node(), t).duration;
}
function cv(e, t) {
  if (typeof t != "function")
    throw new Error();
  return function() {
    wt(this, e).ease = t;
  };
}
function dv(e) {
  var t = this._id;
  return arguments.length ? this.each(cv(t, e)) : ut(this.node(), t).ease;
}
function fv(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    if (typeof n != "function")
      throw new Error();
    wt(this, e).ease = n;
  };
}
function hv(e) {
  if (typeof e != "function")
    throw new Error();
  return this.each(fv(this._id, e));
}
function pv(e) {
  typeof e != "function" && (e = Ru(e));
  for (var t = this._groups, n = t.length, o = new Array(n), r = 0; r < n; ++r)
    for (var a = t[r], i = a.length, l = o[r] = [], s, c = 0; c < i; ++c)
      (s = a[c]) && e.call(s, s.__data__, c, a) && l.push(s);
  return new Dt(o, this._parents, this._name, this._id);
}
function gv(e) {
  if (e._id !== this._id)
    throw new Error();
  for (var t = this._groups, n = e._groups, o = t.length, r = n.length, a = Math.min(o, r), i = new Array(o), l = 0; l < a; ++l)
    for (var s = t[l], c = n[l], u = s.length, d = i[l] = new Array(u), f, h = 0; h < u; ++h)
      (f = s[h] || c[h]) && (d[h] = f);
  for (; l < o; ++l)
    i[l] = t[l];
  return new Dt(i, this._parents, this._name, this._id);
}
function vv(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var n = t.indexOf(".");
    return n >= 0 && (t = t.slice(0, n)), !t || t === "start";
  });
}
function mv(e, t, n) {
  var o, r, a = vv(t) ? Pa : wt;
  return function() {
    var i = a(this, e), l = i.on;
    l !== o && (r = (o = l).copy()).on(t, n), i.on = r;
  };
}
function yv(e, t) {
  var n = this._id;
  return arguments.length < 2 ? ut(this.node(), n).on.on(e) : this.each(mv(n, e, t));
}
function bv(e) {
  return function() {
    var t = this.parentNode;
    for (var n in this.__transition)
      if (+n !== e)
        return;
    t && t.removeChild(this);
  };
}
function wv() {
  return this.on("end.remove", bv(this._id));
}
function _v(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Ma(e));
  for (var o = this._groups, r = o.length, a = new Array(r), i = 0; i < r; ++i)
    for (var l = o[i], s = l.length, c = a[i] = new Array(s), u, d, f = 0; f < s; ++f)
      (u = l[f]) && (d = e.call(u, u.__data__, f, l)) && ("__data__" in u && (d.__data__ = u.__data__), c[f] = d, mr(c[f], t, n, f, c, ut(u, n)));
  return new Dt(a, this._parents, t, n);
}
function kv(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Ou(e));
  for (var o = this._groups, r = o.length, a = [], i = [], l = 0; l < r; ++l)
    for (var s = o[l], c = s.length, u, d = 0; d < c; ++d)
      if (u = s[d]) {
        for (var f = e.call(u, u.__data__, d, s), h, b = ut(u, n), k = 0, m = f.length; k < m; ++k)
          (h = f[k]) && mr(h, t, n, k, f, b);
        a.push(f), i.push(u);
      }
  return new Dt(a, i, t, n);
}
var xv = so.prototype.constructor;
function Ev() {
  return new xv(this._groups, this._parents);
}
function $v(e, t) {
  var n, o, r;
  return function() {
    var a = vn(this, e), i = (this.style.removeProperty(e), vn(this, e));
    return a === i ? null : a === n && i === o ? r : r = t(n = a, o = i);
  };
}
function ic(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function Sv(e, t, n) {
  var o, r = n + "", a;
  return function() {
    var i = vn(this, e);
    return i === r ? null : i === o ? a : a = t(o = i, n);
  };
}
function Nv(e, t, n) {
  var o, r, a;
  return function() {
    var i = vn(this, e), l = n(this), s = l + "";
    return l == null && (s = l = (this.style.removeProperty(e), vn(this, e))), i === s ? null : i === o && s === r ? a : (r = s, a = t(o = i, l));
  };
}
function Cv(e, t) {
  var n, o, r, a = "style." + t, i = "end." + a, l;
  return function() {
    var s = wt(this, e), c = s.on, u = s.value[a] == null ? l || (l = ic(t)) : void 0;
    (c !== n || r !== u) && (o = (n = c).copy()).on(i, r = u), s.on = o;
  };
}
function Mv(e, t, n) {
  var o = (e += "") == "transform" ? Tg : rc;
  return t == null ? this.styleTween(e, $v(e, o)).on("end.style." + e, ic(e)) : typeof t == "function" ? this.styleTween(e, Nv(e, o, Oa(this, "style." + e, t))).each(Cv(this._id, e)) : this.styleTween(e, Sv(e, o, t), n).on("end.style." + e, null);
}
function Tv(e, t, n) {
  return function(o) {
    this.style.setProperty(e, t.call(this, o), n);
  };
}
function Iv(e, t, n) {
  var o, r;
  function a() {
    var i = t.apply(this, arguments);
    return i !== r && (o = (r = i) && Tv(e, i, n)), o;
  }
  return a._value = t, a;
}
function Dv(e, t, n) {
  var o = "style." + (e += "");
  if (arguments.length < 2)
    return (o = this.tween(o)) && o._value;
  if (t == null)
    return this.tween(o, null);
  if (typeof t != "function")
    throw new Error();
  return this.tween(o, Iv(e, t, n ?? ""));
}
function Av(e) {
  return function() {
    this.textContent = e;
  };
}
function Pv(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function Ov(e) {
  return this.tween("text", typeof e == "function" ? Pv(Oa(this, "text", e)) : Av(e == null ? "" : e + ""));
}
function Rv(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function zv(e) {
  var t, n;
  function o() {
    var r = e.apply(this, arguments);
    return r !== n && (t = (n = r) && Rv(r)), t;
  }
  return o._value = e, o;
}
function Bv(e) {
  var t = "text";
  if (arguments.length < 1)
    return (t = this.tween(t)) && t._value;
  if (e == null)
    return this.tween(t, null);
  if (typeof e != "function")
    throw new Error();
  return this.tween(t, zv(e));
}
function Lv() {
  for (var e = this._name, t = this._id, n = ac(), o = this._groups, r = o.length, a = 0; a < r; ++a)
    for (var i = o[a], l = i.length, s, c = 0; c < l; ++c)
      if (s = i[c]) {
        var u = ut(s, t);
        mr(s, e, n, c, i, {
          time: u.time + u.delay + u.duration,
          delay: 0,
          duration: u.duration,
          ease: u.ease
        });
      }
  return new Dt(o, this._parents, e, n);
}
function Vv() {
  var e, t, n = this, o = n._id, r = n.size();
  return new Promise(function(a, i) {
    var l = { value: i }, s = { value: function() {
      --r === 0 && a();
    } };
    n.each(function() {
      var c = wt(this, o), u = c.on;
      u !== e && (t = (e = u).copy(), t._.cancel.push(l), t._.interrupt.push(l), t._.end.push(s)), c.on = t;
    }), r === 0 && a();
  });
}
var Hv = 0;
function Dt(e, t, n, o) {
  this._groups = e, this._parents = t, this._name = n, this._id = o;
}
function ac() {
  return ++Hv;
}
var xt = so.prototype;
Dt.prototype = {
  constructor: Dt,
  select: _v,
  selectAll: kv,
  selectChild: xt.selectChild,
  selectChildren: xt.selectChildren,
  filter: pv,
  merge: gv,
  selection: Ev,
  transition: Lv,
  call: xt.call,
  nodes: xt.nodes,
  node: xt.node,
  size: xt.size,
  empty: xt.empty,
  each: xt.each,
  on: yv,
  attr: Jg,
  attrTween: ov,
  style: Mv,
  styleTween: Dv,
  text: Ov,
  textTween: Bv,
  remove: wv,
  tween: Ug,
  delay: av,
  duration: uv,
  ease: dv,
  easeVarying: hv,
  end: Vv,
  [Symbol.iterator]: xt[Symbol.iterator]
};
function Fv(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var Gv = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: Fv
};
function Yv(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return n;
}
function Uv(e) {
  var t, n;
  e instanceof Dt ? (t = e._id, e = e._name) : (t = ac(), (n = Gv).time = Aa(), e = e == null ? null : e + "");
  for (var o = this._groups, r = o.length, a = 0; a < r; ++a)
    for (var i = o[a], l = i.length, s, c = 0; c < l; ++c)
      (s = i[c]) && mr(s, e, t, c, i, n || Yv(s, t));
  return new Dt(o, this._parents, e, t);
}
so.prototype.interrupt = Fg;
so.prototype.transition = Uv;
const xo = (e) => () => e;
function qv(e, {
  sourceEvent: t,
  target: n,
  transform: o,
  dispatch: r
}) {
  Object.defineProperties(this, {
    type: { value: e, enumerable: !0, configurable: !0 },
    sourceEvent: { value: t, enumerable: !0, configurable: !0 },
    target: { value: n, enumerable: !0, configurable: !0 },
    transform: { value: o, enumerable: !0, configurable: !0 },
    _: { value: r }
  });
}
function Nt(e, t, n) {
  this.k = e, this.x = t, this.y = n;
}
Nt.prototype = {
  constructor: Nt,
  scale: function(e) {
    return e === 1 ? this : new Nt(this.k * e, this.x, this.y);
  },
  translate: function(e, t) {
    return e === 0 & t === 0 ? this : new Nt(this.k, this.x + this.k * e, this.y + this.k * t);
  },
  apply: function(e) {
    return [e[0] * this.k + this.x, e[1] * this.k + this.y];
  },
  applyX: function(e) {
    return e * this.k + this.x;
  },
  applyY: function(e) {
    return e * this.k + this.y;
  },
  invert: function(e) {
    return [(e[0] - this.x) / this.k, (e[1] - this.y) / this.k];
  },
  invertX: function(e) {
    return (e - this.x) / this.k;
  },
  invertY: function(e) {
    return (e - this.y) / this.k;
  },
  rescaleX: function(e) {
    return e.copy().domain(e.range().map(this.invertX, this).map(e.invert, e));
  },
  rescaleY: function(e) {
    return e.copy().domain(e.range().map(this.invertY, this).map(e.invert, e));
  },
  toString: function() {
    return "translate(" + this.x + "," + this.y + ") scale(" + this.k + ")";
  }
};
var yn = new Nt(1, 0, 0);
Nt.prototype;
function Ur(e) {
  e.stopImmediatePropagation();
}
function Tn(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function Xv(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function Wv() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function Tl() {
  return this.__zoom || yn;
}
function Kv(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function jv() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function Zv(e, t, n) {
  var o = e.invertX(t[0][0]) - n[0][0], r = e.invertX(t[1][0]) - n[1][0], a = e.invertY(t[0][1]) - n[0][1], i = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    r > o ? (o + r) / 2 : Math.min(0, o) || Math.max(0, r),
    i > a ? (a + i) / 2 : Math.min(0, a) || Math.max(0, i)
  );
}
function Jv() {
  var e = Xv, t = Wv, n = Zv, o = Kv, r = jv, a = [0, 1 / 0], i = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], l = 250, s = Lo, c = pr("start", "zoom", "end"), u, d, f, h = 500, b = 150, k = 0, m = 10;
  function p(y) {
    y.property("__zoom", Tl).on("wheel.zoom", N, { passive: !1 }).on("mousedown.zoom", T).on("dblclick.zoom", I).filter(r).on("touchstart.zoom", B).on("touchmove.zoom", M).on("touchend.zoom touchcancel.zoom", J).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  p.transform = function(y, R, S, U) {
    var Y = y.selection ? y.selection() : y;
    Y.property("__zoom", Tl), y !== Y ? O(y, R, S, U) : Y.interrupt().each(function() {
      G(this, arguments).event(U).start().zoom(null, typeof R == "function" ? R.apply(this, arguments) : R).end();
    });
  }, p.scaleBy = function(y, R, S, U) {
    p.scaleTo(y, function() {
      var Y = this.__zoom.k, j = typeof R == "function" ? R.apply(this, arguments) : R;
      return Y * j;
    }, S, U);
  }, p.scaleTo = function(y, R, S, U) {
    p.transform(y, function() {
      var Y = t.apply(this, arguments), j = this.__zoom, W = S == null ? x(Y) : typeof S == "function" ? S.apply(this, arguments) : S, Q = j.invert(W), oe = typeof R == "function" ? R.apply(this, arguments) : R;
      return n(g(v(j, oe), W, Q), Y, i);
    }, S, U);
  }, p.translateBy = function(y, R, S, U) {
    p.transform(y, function() {
      return n(this.__zoom.translate(
        typeof R == "function" ? R.apply(this, arguments) : R,
        typeof S == "function" ? S.apply(this, arguments) : S
      ), t.apply(this, arguments), i);
    }, null, U);
  }, p.translateTo = function(y, R, S, U, Y) {
    p.transform(y, function() {
      var j = t.apply(this, arguments), W = this.__zoom, Q = U == null ? x(j) : typeof U == "function" ? U.apply(this, arguments) : U;
      return n(yn.translate(Q[0], Q[1]).scale(W.k).translate(
        typeof R == "function" ? -R.apply(this, arguments) : -R,
        typeof S == "function" ? -S.apply(this, arguments) : -S
      ), j, i);
    }, U, Y);
  };
  function v(y, R) {
    return R = Math.max(a[0], Math.min(a[1], R)), R === y.k ? y : new Nt(R, y.x, y.y);
  }
  function g(y, R, S) {
    var U = R[0] - S[0] * y.k, Y = R[1] - S[1] * y.k;
    return U === y.x && Y === y.y ? y : new Nt(y.k, U, Y);
  }
  function x(y) {
    return [(+y[0][0] + +y[1][0]) / 2, (+y[0][1] + +y[1][1]) / 2];
  }
  function O(y, R, S, U) {
    y.on("start.zoom", function() {
      G(this, arguments).event(U).start();
    }).on("interrupt.zoom end.zoom", function() {
      G(this, arguments).event(U).end();
    }).tween("zoom", function() {
      var Y = this, j = arguments, W = G(Y, j).event(U), Q = t.apply(Y, j), oe = S == null ? x(Q) : typeof S == "function" ? S.apply(Y, j) : S, L = Math.max(Q[1][0] - Q[0][0], Q[1][1] - Q[0][1]), q = Y.__zoom, F = typeof R == "function" ? R.apply(Y, j) : R, K = s(q.invert(oe).concat(L / q.k), F.invert(oe).concat(L / F.k));
      return function(ee) {
        if (ee === 1)
          ee = F;
        else {
          var le = K(ee), ye = L / le[2];
          ee = new Nt(ye, oe[0] - le[0] * ye, oe[1] - le[1] * ye);
        }
        W.zoom(null, ee);
      };
    });
  }
  function G(y, R, S) {
    return !S && y.__zooming || new X(y, R);
  }
  function X(y, R) {
    this.that = y, this.args = R, this.active = 0, this.sourceEvent = null, this.extent = t.apply(y, R), this.taps = 0;
  }
  X.prototype = {
    event: function(y) {
      return y && (this.sourceEvent = y), this;
    },
    start: function() {
      return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
    },
    zoom: function(y, R) {
      return this.mouse && y !== "mouse" && (this.mouse[1] = R.invert(this.mouse[0])), this.touch0 && y !== "touch" && (this.touch0[1] = R.invert(this.touch0[0])), this.touch1 && y !== "touch" && (this.touch1[1] = R.invert(this.touch1[0])), this.that.__zoom = R, this.emit("zoom"), this;
    },
    end: function() {
      return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
    },
    emit: function(y) {
      var R = rt(this.that).datum();
      c.call(
        y,
        this.that,
        new qv(y, {
          sourceEvent: this.sourceEvent,
          target: p,
          transform: this.that.__zoom,
          dispatch: c
        }),
        R
      );
    }
  };
  function N(y, ...R) {
    if (!e.apply(this, arguments))
      return;
    var S = G(this, R).event(y), U = this.__zoom, Y = Math.max(a[0], Math.min(a[1], U.k * Math.pow(2, o.apply(this, arguments)))), j = ht(y);
    if (S.wheel)
      (S.mouse[0][0] !== j[0] || S.mouse[0][1] !== j[1]) && (S.mouse[1] = U.invert(S.mouse[0] = j)), clearTimeout(S.wheel);
    else {
      if (U.k === Y)
        return;
      S.mouse = [j, U.invert(j)], Fo(this), S.start();
    }
    Tn(y), S.wheel = setTimeout(W, b), S.zoom("mouse", n(g(v(U, Y), S.mouse[0], S.mouse[1]), S.extent, i));
    function W() {
      S.wheel = null, S.end();
    }
  }
  function T(y, ...R) {
    if (f || !e.apply(this, arguments))
      return;
    var S = y.currentTarget, U = G(this, R, !0).event(y), Y = rt(y.view).on("mousemove.zoom", oe, !0).on("mouseup.zoom", L, !0), j = ht(y, S), W = y.clientX, Q = y.clientY;
    qu(y.view), Ur(y), U.mouse = [j, this.__zoom.invert(j)], Fo(this), U.start();
    function oe(q) {
      if (Tn(q), !U.moved) {
        var F = q.clientX - W, K = q.clientY - Q;
        U.moved = F * F + K * K > k;
      }
      U.event(q).zoom("mouse", n(g(U.that.__zoom, U.mouse[0] = ht(q, S), U.mouse[1]), U.extent, i));
    }
    function L(q) {
      Y.on("mousemove.zoom mouseup.zoom", null), Xu(q.view, U.moved), Tn(q), U.event(q).end();
    }
  }
  function I(y, ...R) {
    if (e.apply(this, arguments)) {
      var S = this.__zoom, U = ht(y.changedTouches ? y.changedTouches[0] : y, this), Y = S.invert(U), j = S.k * (y.shiftKey ? 0.5 : 2), W = n(g(v(S, j), U, Y), t.apply(this, R), i);
      Tn(y), l > 0 ? rt(this).transition().duration(l).call(O, W, U, y) : rt(this).call(p.transform, W, U, y);
    }
  }
  function B(y, ...R) {
    if (e.apply(this, arguments)) {
      var S = y.touches, U = S.length, Y = G(this, R, y.changedTouches.length === U).event(y), j, W, Q, oe;
      for (Ur(y), W = 0; W < U; ++W)
        Q = S[W], oe = ht(Q, this), oe = [oe, this.__zoom.invert(oe), Q.identifier], Y.touch0 ? !Y.touch1 && Y.touch0[2] !== oe[2] && (Y.touch1 = oe, Y.taps = 0) : (Y.touch0 = oe, j = !0, Y.taps = 1 + !!u);
      u && (u = clearTimeout(u)), j && (Y.taps < 2 && (d = oe[0], u = setTimeout(function() {
        u = null;
      }, h)), Fo(this), Y.start());
    }
  }
  function M(y, ...R) {
    if (this.__zooming) {
      var S = G(this, R).event(y), U = y.changedTouches, Y = U.length, j, W, Q, oe;
      for (Tn(y), j = 0; j < Y; ++j)
        W = U[j], Q = ht(W, this), S.touch0 && S.touch0[2] === W.identifier ? S.touch0[0] = Q : S.touch1 && S.touch1[2] === W.identifier && (S.touch1[0] = Q);
      if (W = S.that.__zoom, S.touch1) {
        var L = S.touch0[0], q = S.touch0[1], F = S.touch1[0], K = S.touch1[1], ee = (ee = F[0] - L[0]) * ee + (ee = F[1] - L[1]) * ee, le = (le = K[0] - q[0]) * le + (le = K[1] - q[1]) * le;
        W = v(W, Math.sqrt(ee / le)), Q = [(L[0] + F[0]) / 2, (L[1] + F[1]) / 2], oe = [(q[0] + K[0]) / 2, (q[1] + K[1]) / 2];
      } else if (S.touch0)
        Q = S.touch0[0], oe = S.touch0[1];
      else
        return;
      S.zoom("touch", n(g(W, Q, oe), S.extent, i));
    }
  }
  function J(y, ...R) {
    if (this.__zooming) {
      var S = G(this, R).event(y), U = y.changedTouches, Y = U.length, j, W;
      for (Ur(y), f && clearTimeout(f), f = setTimeout(function() {
        f = null;
      }, h), j = 0; j < Y; ++j)
        W = U[j], S.touch0 && S.touch0[2] === W.identifier ? delete S.touch0 : S.touch1 && S.touch1[2] === W.identifier && delete S.touch1;
      if (S.touch1 && !S.touch0 && (S.touch0 = S.touch1, delete S.touch1), S.touch0)
        S.touch0[1] = this.__zoom.invert(S.touch0[0]);
      else if (S.end(), S.taps === 2 && (W = ht(W, this), Math.hypot(d[0] - W[0], d[1] - W[1]) < m)) {
        var Q = rt(this).on("dblclick.zoom");
        Q && Q.apply(this, arguments);
      }
    }
  }
  return p.wheelDelta = function(y) {
    return arguments.length ? (o = typeof y == "function" ? y : xo(+y), p) : o;
  }, p.filter = function(y) {
    return arguments.length ? (e = typeof y == "function" ? y : xo(!!y), p) : e;
  }, p.touchable = function(y) {
    return arguments.length ? (r = typeof y == "function" ? y : xo(!!y), p) : r;
  }, p.extent = function(y) {
    return arguments.length ? (t = typeof y == "function" ? y : xo([[+y[0][0], +y[0][1]], [+y[1][0], +y[1][1]]]), p) : t;
  }, p.scaleExtent = function(y) {
    return arguments.length ? (a[0] = +y[0], a[1] = +y[1], p) : [a[0], a[1]];
  }, p.translateExtent = function(y) {
    return arguments.length ? (i[0][0] = +y[0][0], i[1][0] = +y[1][0], i[0][1] = +y[0][1], i[1][1] = +y[1][1], p) : [[i[0][0], i[0][1]], [i[1][0], i[1][1]]];
  }, p.constrain = function(y) {
    return arguments.length ? (n = y, p) : n;
  }, p.duration = function(y) {
    return arguments.length ? (l = +y, p) : l;
  }, p.interpolate = function(y) {
    return arguments.length ? (s = y, p) : s;
  }, p.on = function() {
    var y = c.on.apply(c, arguments);
    return y === c ? p : y;
  }, p.clickDistance = function(y) {
    return arguments.length ? (k = (y = +y) * y, p) : Math.sqrt(k);
  }, p.tapDistance = function(y) {
    return arguments.length ? (m = +y, p) : m;
  }, p;
}
var de = /* @__PURE__ */ ((e) => (e.Left = "left", e.Top = "top", e.Right = "right", e.Bottom = "bottom", e))(de || {}), Ra = /* @__PURE__ */ ((e) => (e.Partial = "partial", e.Full = "full", e))(Ra || {}), Yt = /* @__PURE__ */ ((e) => (e.Bezier = "default", e.SimpleBezier = "simple-bezier", e.Straight = "straight", e.Step = "step", e.SmoothStep = "smoothstep", e))(Yt || {}), Ht = /* @__PURE__ */ ((e) => (e.Strict = "strict", e.Loose = "loose", e))(Ht || {}), Jn = /* @__PURE__ */ ((e) => (e.Arrow = "arrow", e.ArrowClosed = "arrowclosed", e))(Jn || {}), Vn = /* @__PURE__ */ ((e) => (e.Free = "free", e.Vertical = "vertical", e.Horizontal = "horizontal", e))(Vn || {}), lc = /* @__PURE__ */ ((e) => (e.TopLeft = "top-left", e.TopCenter = "top-center", e.TopRight = "top-right", e.BottomLeft = "bottom-left", e.BottomCenter = "bottom-center", e.BottomRight = "bottom-right", e))(lc || {});
const Qv = ["INPUT", "SELECT", "TEXTAREA"], em = typeof document < "u" ? document : null;
function la(e) {
  var t, n;
  const o = ((n = (t = e.composedPath) == null ? void 0 : t.call(e)) == null ? void 0 : n[0]) || e.target, r = typeof o?.hasAttribute == "function" ? o.hasAttribute("contenteditable") : !1, a = typeof o?.closest == "function" ? o.closest(".nokey") : null;
  return Qv.includes(o?.nodeName) || r || !!a;
}
function tm(e) {
  return e.ctrlKey || e.metaKey || e.shiftKey || e.altKey;
}
function Il(e, t, n, o) {
  const r = t.replace("+", `
`).replace(`

`, `
+`).split(`
`).map((i) => i.trim().toLowerCase());
  if (r.length === 1)
    return e.toLowerCase() === t.toLowerCase();
  o || n.add(e.toLowerCase());
  const a = r.every(
    (i, l) => n.has(i) && Array.from(n.values())[l] === r[l]
  );
  return o && n.delete(e.toLowerCase()), a;
}
function nm(e, t) {
  return (n) => {
    if (!n.code && !n.key)
      return !1;
    const o = om(n.code, e);
    return Array.isArray(e) ? e.some((r) => Il(n[o], r, t, n.type === "keyup")) : Il(n[o], e, t, n.type === "keyup");
  };
}
function om(e, t) {
  return t.includes(e) ? "code" : "key";
}
function Hn(e, t) {
  const n = ne(() => Me(t?.target) ?? em), o = St(Me(e) === !0);
  let r = !1;
  const a = /* @__PURE__ */ new Set();
  let i = s(Me(e));
  Ee(
    () => Me(e),
    (c, u) => {
      typeof u == "boolean" && typeof c != "boolean" && l(), i = s(c);
    },
    {
      immediate: !0
    }
  ), Au(["blur", "contextmenu"], l), hl(
    (...c) => i(...c),
    (c) => {
      var u, d;
      const f = Me(t?.actInsideInputWithModifier) ?? !0, h = Me(t?.preventDefault) ?? !1;
      if (r = tm(c), (!r || r && !f) && la(c))
        return;
      const k = ((d = (u = c.composedPath) == null ? void 0 : u.call(c)) == null ? void 0 : d[0]) || c.target, m = k?.nodeName === "BUTTON" || k?.nodeName === "A";
      !h && (r || !m) && c.preventDefault(), o.value = !0;
    },
    { eventName: "keydown", target: n }
  ), hl(
    (...c) => i(...c),
    (c) => {
      const u = Me(t?.actInsideInputWithModifier) ?? !0;
      if (o.value) {
        if ((!r || r && !u) && la(c))
          return;
        r = !1, o.value = !1;
      }
    },
    { eventName: "keyup", target: n }
  );
  function l() {
    r = !1, a.clear(), o.value = Me(e) === !0;
  }
  function s(c) {
    return c === null ? (l(), () => !1) : typeof c == "boolean" ? (l(), o.value = c, () => !1) : Array.isArray(c) || typeof c == "string" ? nm(c, a) : c;
  }
  return o;
}
const sc = "vue-flow__node-desc", uc = "vue-flow__edge-desc", rm = "vue-flow__aria-live", cc = ["Enter", " ", "Escape"], pn = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 }
};
function nr(e) {
  return {
    ...e.computedPosition || { x: 0, y: 0 },
    width: e.dimensions.width || 0,
    height: e.dimensions.height || 0
  };
}
function or(e, t) {
  const n = Math.max(0, Math.min(e.x + e.width, t.x + t.width) - Math.max(e.x, t.x)), o = Math.max(0, Math.min(e.y + e.height, t.y + t.height) - Math.max(e.y, t.y));
  return Math.ceil(n * o);
}
function yr(e) {
  return {
    width: e.offsetWidth,
    height: e.offsetHeight
  };
}
function on(e, t = 0, n = 1) {
  return Math.min(Math.max(e, t), n);
}
function dc(e, t) {
  return {
    x: on(e.x, t[0][0], t[1][0]),
    y: on(e.y, t[0][1], t[1][1])
  };
}
function Dl(e) {
  const t = e.getRootNode();
  return "elementFromPoint" in t ? t : window.document;
}
function Ft(e) {
  return e && typeof e == "object" && "id" in e && "source" in e && "target" in e;
}
function Qt(e) {
  return e && typeof e == "object" && "id" in e && "position" in e && !Ft(e);
}
function On(e) {
  return Qt(e) && "computedPosition" in e;
}
function Eo(e) {
  return !Number.isNaN(e) && Number.isFinite(e);
}
function im(e) {
  return Eo(e.width) && Eo(e.height) && Eo(e.x) && Eo(e.y);
}
function am(e, t, n) {
  const o = {
    id: e.id.toString(),
    type: e.type ?? "default",
    dimensions: Zt({
      width: 0,
      height: 0
    }),
    computedPosition: Zt({
      z: 0,
      ...e.position
    }),
    // todo: shouldn't be defined initially, as we want to use handleBounds to check if a node was actually initialized or not
    handleBounds: {
      source: [],
      target: []
    },
    draggable: void 0,
    selectable: void 0,
    connectable: void 0,
    focusable: void 0,
    selected: !1,
    dragging: !1,
    resizing: !1,
    initialized: !1,
    isParent: !1,
    position: {
      x: 0,
      y: 0
    },
    data: Ve(e.data) ? e.data : {},
    events: Zt(Ve(e.events) ? e.events : {})
  };
  return Object.assign(t ?? o, e, { id: e.id.toString(), parentNode: n });
}
function fc(e, t, n) {
  var o, r;
  const a = {
    id: e.id.toString(),
    type: e.type ?? t?.type ?? "default",
    source: e.source.toString(),
    target: e.target.toString(),
    sourceHandle: (o = e.sourceHandle) == null ? void 0 : o.toString(),
    targetHandle: (r = e.targetHandle) == null ? void 0 : r.toString(),
    updatable: e.updatable ?? n?.updatable,
    selectable: e.selectable ?? n?.selectable,
    focusable: e.focusable ?? n?.focusable,
    data: Ve(e.data) ? e.data : {},
    events: Zt(Ve(e.events) ? e.events : {}),
    label: e.label ?? "",
    interactionWidth: e.interactionWidth ?? n?.interactionWidth,
    ...n ?? {}
  };
  return Object.assign(t ?? a, e, { id: e.id.toString() });
}
function hc(e, t, n, o) {
  const r = typeof e == "string" ? e : e.id, a = /* @__PURE__ */ new Set(), i = o === "source" ? "target" : "source";
  for (const l of n)
    l[i] === r && a.add(l[o]);
  return t.filter((l) => a.has(l.id));
}
function lm(...e) {
  if (e.length === 3) {
    const [a, i, l] = e;
    return hc(a, i, l, "target");
  }
  const [t, n] = e, o = typeof t == "string" ? t : t.id;
  return n.filter((a) => Ft(a) && a.source === o).map((a) => n.find((i) => Qt(i) && i.id === a.target));
}
function sm(...e) {
  if (e.length === 3) {
    const [a, i, l] = e;
    return hc(a, i, l, "source");
  }
  const [t, n] = e, o = typeof t == "string" ? t : t.id;
  return n.filter((a) => Ft(a) && a.target === o).map((a) => n.find((i) => Qt(i) && i.id === a.source));
}
function pc({ source: e, sourceHandle: t, target: n, targetHandle: o }) {
  return `vueflow__edge-${e}${t ?? ""}-${n}${o ?? ""}`;
}
function um(e, t) {
  return t.some(
    (n) => Ft(n) && n.source === e.source && n.target === e.target && (n.sourceHandle === e.sourceHandle || !n.sourceHandle && !e.sourceHandle) && (n.targetHandle === e.targetHandle || !n.targetHandle && !e.targetHandle)
  );
}
function Qn({ x: e, y: t }, { x: n, y: o, zoom: r }) {
  return {
    x: e * r + n,
    y: t * r + o
  };
}
function eo({ x: e, y: t }, { x: n, y: o, zoom: r }, a = !1, i = [1, 1]) {
  const l = {
    x: (e - n) / r,
    y: (t - o) / r
  };
  return a ? br(l, i) : l;
}
function gc(e, t) {
  return {
    x: Math.min(e.x, t.x),
    y: Math.min(e.y, t.y),
    x2: Math.max(e.x2, t.x2),
    y2: Math.max(e.y2, t.y2)
  };
}
function rr({ x: e, y: t, width: n, height: o }) {
  return {
    x: e,
    y: t,
    x2: e + n,
    y2: t + o
  };
}
function vc({ x: e, y: t, x2: n, y2: o }) {
  return {
    x: e,
    y: t,
    width: n - e,
    height: o - t
  };
}
function cm(e, t) {
  return vc(gc(rr(e), rr(t)));
}
function za(e) {
  let t = {
    x: Number.POSITIVE_INFINITY,
    y: Number.POSITIVE_INFINITY,
    x2: Number.NEGATIVE_INFINITY,
    y2: Number.NEGATIVE_INFINITY
  };
  for (let n = 0; n < e.length; n++) {
    const o = e[n];
    t = gc(
      t,
      rr({
        ...o.computedPosition,
        ...o.dimensions
      })
    );
  }
  return vc(t);
}
function mc(e, t, n = { x: 0, y: 0, zoom: 1 }, o = !1, r = !1) {
  const a = {
    ...eo(t, n),
    width: t.width / n.zoom,
    height: t.height / n.zoom
  }, i = [];
  for (const l of e) {
    const { dimensions: s, selectable: c = !0, hidden: u = !1 } = l, d = s.width ?? l.width ?? null, f = s.height ?? l.height ?? null;
    if (r && !c || u)
      continue;
    const h = or(a, nr(l)), b = d === null || f === null, k = o && h > 0, m = (d ?? 0) * (f ?? 0);
    (b || k || h >= m || l.dragging) && i.push(l);
  }
  return i;
}
function Ut(e, t) {
  const n = /* @__PURE__ */ new Set();
  if (typeof e == "string")
    n.add(e);
  else if (e.length >= 1)
    for (const o of e)
      n.add(o.id);
  return t.filter((o) => n.has(o.source) || n.has(o.target));
}
function un(e, t) {
  if (typeof e == "number")
    return Math.floor((t - t / (1 + e)) * 0.5);
  if (typeof e == "string" && e.endsWith("px")) {
    const n = Number.parseFloat(e);
    if (!Number.isNaN(n))
      return Math.floor(n);
  }
  if (typeof e == "string" && e.endsWith("%")) {
    const n = Number.parseFloat(e);
    if (!Number.isNaN(n))
      return Math.floor(t * n * 0.01);
  }
  return co(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`), 0;
}
function dm(e, t, n) {
  if (typeof e == "string" || typeof e == "number") {
    const o = un(e, n), r = un(e, t);
    return {
      top: o,
      right: r,
      bottom: o,
      left: r,
      x: r * 2,
      y: o * 2
    };
  }
  if (typeof e == "object") {
    const o = un(e.top ?? e.y ?? 0, n), r = un(e.bottom ?? e.y ?? 0, n), a = un(e.left ?? e.x ?? 0, t), i = un(e.right ?? e.x ?? 0, t);
    return { top: o, right: i, bottom: r, left: a, x: a + i, y: o + r };
  }
  return { top: 0, right: 0, bottom: 0, left: 0, x: 0, y: 0 };
}
function fm(e, t, n, o, r, a) {
  const { x: i, y: l } = Qn(e, { x: t, y: n, zoom: o }), { x: s, y: c } = Qn(
    { x: e.x + e.width, y: e.y + e.height },
    {
      x: t,
      y: n,
      zoom: o
    }
  ), u = r - s, d = a - c;
  return {
    left: Math.floor(i),
    top: Math.floor(l),
    right: Math.floor(u),
    bottom: Math.floor(d)
  };
}
function Al(e, t, n, o, r, a = 0.1) {
  const i = dm(a, t, n), l = (t - i.x) / e.width, s = (n - i.y) / e.height, c = Math.min(l, s), u = on(c, o, r), d = e.x + e.width / 2, f = e.y + e.height / 2, h = t / 2 - d * u, b = n / 2 - f * u, k = fm(e, h, b, u, t, n), m = {
    left: Math.min(k.left - i.left, 0),
    top: Math.min(k.top - i.top, 0),
    right: Math.min(k.right - i.right, 0),
    bottom: Math.min(k.bottom - i.bottom, 0)
  };
  return {
    x: h - m.left + m.right,
    y: b - m.top + m.bottom,
    zoom: u
  };
}
function hm(e, t) {
  return {
    x: t.x + e.x,
    y: t.y + e.y,
    z: (e.z > t.z ? e.z : t.z) + 1
  };
}
function yc(e, t) {
  if (!e.parentNode)
    return !1;
  const n = t.get(e.parentNode);
  return n ? n.selected ? !0 : yc(n, t) : !1;
}
function to(e, t) {
  return typeof e > "u" ? "" : typeof e == "string" ? e : `${t ? `${t}__` : ""}${Object.keys(e).sort().map((o) => `${o}=${e[o]}`).join("&")}`;
}
function sa(e) {
  const t = e.ctrlKey && no() ? 10 : 1;
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * t;
}
function Pl(e, t, n) {
  return e < t ? on(Math.abs(e - t), 1, t) / t : e > n ? -on(Math.abs(e - n), 1, t) / t : 0;
}
function bc(e, t, n = 15, o = 40) {
  const r = Pl(e.x, o, t.width - o) * n, a = Pl(e.y, o, t.height - o) * n;
  return [r, a];
}
function qr(e, t) {
  if (t) {
    const n = e.position.x + e.dimensions.width - t.dimensions.width, o = e.position.y + e.dimensions.height - t.dimensions.height;
    if (n > 0 || o > 0 || e.position.x < 0 || e.position.y < 0) {
      let r = {};
      if (typeof t.style == "function" ? r = { ...t.style(t) } : t.style && (r = { ...t.style }), r.width = r.width ?? `${t.dimensions.width}px`, r.height = r.height ?? `${t.dimensions.height}px`, n > 0)
        if (typeof r.width == "string") {
          const a = Number(r.width.replace("px", ""));
          r.width = `${a + n}px`;
        } else
          r.width += n;
      if (o > 0)
        if (typeof r.height == "string") {
          const a = Number(r.height.replace("px", ""));
          r.height = `${a + o}px`;
        } else
          r.height += o;
      if (e.position.x < 0) {
        const a = Math.abs(e.position.x);
        if (t.position.x = t.position.x - a, typeof r.width == "string") {
          const i = Number(r.width.replace("px", ""));
          r.width = `${i + a}px`;
        } else
          r.width += a;
        e.position.x = 0;
      }
      if (e.position.y < 0) {
        const a = Math.abs(e.position.y);
        if (t.position.y = t.position.y - a, typeof r.height == "string") {
          const i = Number(r.height.replace("px", ""));
          r.height = `${i + a}px`;
        } else
          r.height += a;
        e.position.y = 0;
      }
      t.dimensions.width = Number(r.width.toString().replace("px", "")), t.dimensions.height = Number(r.height.toString().replace("px", "")), typeof t.style == "function" ? t.style = (a) => {
        const i = t.style;
        return {
          ...i(a),
          ...r
        };
      } : t.style = {
        ...t.style,
        ...r
      };
    }
  }
}
function Ol(e, t) {
  var n, o;
  const r = e.filter((i) => i.type === "add" || i.type === "remove");
  for (const i of r)
    if (i.type === "add")
      t.findIndex((s) => s.id === i.item.id) === -1 && t.push(i.item);
    else if (i.type === "remove") {
      const l = t.findIndex((s) => s.id === i.id);
      l !== -1 && t.splice(l, 1);
    }
  const a = t.map((i) => i.id);
  for (const i of t)
    for (const l of e)
      if (l.id === i.id)
        switch (l.type) {
          case "select":
            i.selected = l.selected;
            break;
          case "position":
            if (On(i) && (typeof l.position < "u" && (i.position = l.position), typeof l.dragging < "u" && (i.dragging = l.dragging), i.expandParent && i.parentNode)) {
              const s = t[a.indexOf(i.parentNode)];
              s && On(s) && qr(i, s);
            }
            break;
          case "dimensions":
            if (On(i) && (typeof l.dimensions < "u" && (i.dimensions = l.dimensions), typeof l.updateStyle < "u" && l.updateStyle && (i.style = {
              ...i.style || {},
              width: `${(n = l.dimensions) == null ? void 0 : n.width}px`,
              height: `${(o = l.dimensions) == null ? void 0 : o.height}px`
            }), typeof l.resizing < "u" && (i.resizing = l.resizing), i.expandParent && i.parentNode)) {
              const s = t[a.indexOf(i.parentNode)];
              s && On(s) && (!!s.dimensions.width && !!s.dimensions.height ? qr(i, s) : Ze(() => {
                qr(i, s);
              }));
            }
            break;
        }
  return t;
}
function Ot(e, t) {
  return {
    id: e,
    type: "select",
    selected: t
  };
}
function Rl(e) {
  return {
    item: e,
    type: "add"
  };
}
function zl(e) {
  return {
    id: e,
    type: "remove"
  };
}
function Bl(e, t, n, o, r) {
  return {
    id: e,
    source: t,
    target: n,
    sourceHandle: o || null,
    targetHandle: r || null,
    type: "remove"
  };
}
function zt(e, t = /* @__PURE__ */ new Set(), n = !1) {
  const o = [];
  for (const [r, a] of e) {
    const i = t.has(r);
    !(a.selected === void 0 && !i) && a.selected !== i && (n && (a.selected = i), o.push(Ot(a.id, i)));
  }
  return o;
}
const Ll = () => {
};
function fe(e) {
  const t = /* @__PURE__ */ new Set();
  let n = Ll, o = () => !1;
  const r = () => t.size > 0 || o(), a = (f) => {
    n = f;
  }, i = () => {
    n = Ll;
  }, l = (f) => {
    o = f;
  }, s = () => {
    o = () => !1;
  }, c = (f) => {
    t.delete(f);
  };
  return {
    on: (f) => {
      t.add(f);
      const h = () => c(f);
      return Xn(h), { off: h };
    },
    off: c,
    trigger: (f) => {
      const h = [n];
      return r() ? h.push(...t) : e && h.push(e), Promise.allSettled(h.map((b) => b(f)));
    },
    hasListeners: r,
    listeners: t,
    setEmitter: a,
    removeEmitter: i,
    setHasEmitListeners: l,
    removeHasEmitListeners: s
  };
}
function Vl(e, t, n) {
  let o = e;
  do {
    if (o && o.matches(t))
      return !0;
    if (o === n)
      return !1;
    o = o.parentElement;
  } while (o);
  return !1;
}
function pm(e, t, n, o) {
  var r, a;
  const i = /* @__PURE__ */ new Map();
  for (const [l, s] of e)
    (s.selected || s.id === o) && (!s.parentNode || !yc(s, e)) && (s.draggable || t && typeof s.draggable > "u") && e.get(l) && i.set(l, {
      id: s.id,
      position: s.position || { x: 0, y: 0 },
      distance: {
        x: n.x - ((r = s.computedPosition) == null ? void 0 : r.x) || 0,
        y: n.y - ((a = s.computedPosition) == null ? void 0 : a.y) || 0
      },
      from: { x: s.computedPosition.x, y: s.computedPosition.y },
      extent: s.extent,
      parentNode: s.parentNode,
      dimensions: { ...s.dimensions },
      expandParent: s.expandParent
    });
  return Array.from(i.values());
}
function Xr({
  id: e,
  dragItems: t,
  findNode: n
}) {
  const o = [];
  for (const r of t) {
    const a = n(r.id);
    a && o.push(a);
  }
  return [e ? o.find((r) => r.id === e) : o[0], o];
}
function wc(e) {
  if (Array.isArray(e))
    switch (e.length) {
      case 1:
        return [e[0], e[0], e[0], e[0]];
      case 2:
        return [e[0], e[1], e[0], e[1]];
      case 3:
        return [e[0], e[1], e[2], e[1]];
      case 4:
        return e;
      default:
        return [0, 0, 0, 0];
    }
  return [e, e, e, e];
}
function gm(e, t, n) {
  const [o, r, a, i] = typeof e != "string" ? wc(e.padding) : [0, 0, 0, 0];
  return n && typeof n.computedPosition.x < "u" && typeof n.computedPosition.y < "u" && typeof n.dimensions.width < "u" && typeof n.dimensions.height < "u" ? [
    [n.computedPosition.x + i, n.computedPosition.y + o],
    [
      n.computedPosition.x + n.dimensions.width - r,
      n.computedPosition.y + n.dimensions.height - a
    ]
  ] : !1;
}
function vm(e, t, n, o) {
  let r = e.extent || n;
  if ((r === "parent" || !Array.isArray(r) && r?.range === "parent") && !e.expandParent)
    if (e.parentNode && o && e.dimensions.width && e.dimensions.height) {
      const a = gm(r, e, o);
      a && (r = a);
    } else
      t(new Ge(He.NODE_EXTENT_INVALID, e.id)), r = n;
  else if (Array.isArray(r)) {
    const a = o?.computedPosition.x || 0, i = o?.computedPosition.y || 0;
    r = [
      [r[0][0] + a, r[0][1] + i],
      [r[1][0] + a, r[1][1] + i]
    ];
  } else if (r !== "parent" && r?.range && Array.isArray(r.range)) {
    const [a, i, l, s] = wc(r.padding), c = o?.computedPosition.x || 0, u = o?.computedPosition.y || 0;
    r = [
      [r.range[0][0] + c + s, r.range[0][1] + u + a],
      [r.range[1][0] + c - i, r.range[1][1] + u - l]
    ];
  }
  return r === "parent" ? [
    [Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY],
    [Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY]
  ] : r;
}
function mm({ width: e, height: t }, n) {
  return [n[0], [n[1][0] - (e || 0), n[1][1] - (t || 0)]];
}
function Ba(e, t, n, o, r) {
  const a = mm(e.dimensions, vm(e, n, o, r)), i = dc(t, a);
  return {
    position: {
      x: i.x - (r?.computedPosition.x || 0),
      y: i.y - (r?.computedPosition.y || 0)
    },
    computedPosition: i
  };
}
function bn(e, t, n = de.Left, o = !1) {
  const r = (t?.x ?? 0) + e.computedPosition.x, a = (t?.y ?? 0) + e.computedPosition.y, { width: i, height: l } = t ?? _m(e);
  if (o)
    return { x: r + i / 2, y: a + l / 2 };
  switch (t?.position ?? n) {
    case de.Top:
      return { x: r + i / 2, y: a };
    case de.Right:
      return { x: r + i, y: a + l / 2 };
    case de.Bottom:
      return { x: r + i / 2, y: a + l };
    case de.Left:
      return { x: r, y: a + l / 2 };
  }
}
function Hl(e, t) {
  return e && (t ? e.find((n) => n.id === t) : e[0]) || null;
}
function ym({
  sourcePos: e,
  targetPos: t,
  sourceWidth: n,
  sourceHeight: o,
  targetWidth: r,
  targetHeight: a,
  width: i,
  height: l,
  viewport: s
}) {
  const c = {
    x: Math.min(e.x, t.x),
    y: Math.min(e.y, t.y),
    x2: Math.max(e.x + n, t.x + r),
    y2: Math.max(e.y + o, t.y + a)
  };
  c.x === c.x2 && (c.x2 += 1), c.y === c.y2 && (c.y2 += 1);
  const u = rr({
    x: (0 - s.x) / s.zoom,
    y: (0 - s.y) / s.zoom,
    width: i / s.zoom,
    height: l / s.zoom
  }), d = Math.max(0, Math.min(u.x2, c.x2) - Math.max(u.x, c.x)), f = Math.max(0, Math.min(u.y2, c.y2) - Math.max(u.y, c.y));
  return Math.ceil(d * f) > 0;
}
function bm(e, t, n = !1) {
  const o = typeof e.zIndex == "number";
  let r = o ? e.zIndex : 0;
  const a = t(e.source), i = t(e.target);
  return !a || !i ? 0 : (n && (r = o ? e.zIndex : Math.max(a.computedPosition.z || 0, i.computedPosition.z || 0)), r);
}
var He = /* @__PURE__ */ ((e) => (e.MISSING_STYLES = "MISSING_STYLES", e.MISSING_VIEWPORT_DIMENSIONS = "MISSING_VIEWPORT_DIMENSIONS", e.NODE_INVALID = "NODE_INVALID", e.NODE_NOT_FOUND = "NODE_NOT_FOUND", e.NODE_MISSING_PARENT = "NODE_MISSING_PARENT", e.NODE_TYPE_MISSING = "NODE_TYPE_MISSING", e.NODE_EXTENT_INVALID = "NODE_EXTENT_INVALID", e.EDGE_INVALID = "EDGE_INVALID", e.EDGE_NOT_FOUND = "EDGE_NOT_FOUND", e.EDGE_SOURCE_MISSING = "EDGE_SOURCE_MISSING", e.EDGE_TARGET_MISSING = "EDGE_TARGET_MISSING", e.EDGE_TYPE_MISSING = "EDGE_TYPE_MISSING", e.EDGE_SOURCE_TARGET_SAME = "EDGE_SOURCE_TARGET_SAME", e.EDGE_SOURCE_TARGET_MISSING = "EDGE_SOURCE_TARGET_MISSING", e.EDGE_ORPHANED = "EDGE_ORPHANED", e.USEVUEFLOW_OPTIONS = "USEVUEFLOW_OPTIONS", e))(He || {});
const Fl = {
  MISSING_STYLES: () => "It seems that you haven't loaded the necessary styles. Please import '@vue-flow/core/dist/style.css' to ensure that the graph is rendered correctly",
  MISSING_VIEWPORT_DIMENSIONS: () => "The Vue Flow parent container needs a width and a height to render the graph",
  NODE_INVALID: (e) => `Node is invalid
Node: ${e}`,
  NODE_NOT_FOUND: (e) => `Node not found
Node: ${e}`,
  NODE_MISSING_PARENT: (e, t) => `Node is missing a parent
Node: ${e}
Parent: ${t}`,
  NODE_TYPE_MISSING: (e) => `Node type is missing
Type: ${e}`,
  NODE_EXTENT_INVALID: (e) => `Only child nodes can use a parent extent
Node: ${e}`,
  EDGE_INVALID: (e) => `An edge needs a source and a target
Edge: ${e}`,
  EDGE_SOURCE_MISSING: (e, t) => `Edge source is missing
Edge: ${e} 
Source: ${t}`,
  EDGE_TARGET_MISSING: (e, t) => `Edge target is missing
Edge: ${e} 
Target: ${t}`,
  EDGE_TYPE_MISSING: (e) => `Edge type is missing
Type: ${e}`,
  EDGE_SOURCE_TARGET_SAME: (e, t, n) => `Edge source and target are the same
Edge: ${e} 
Source: ${t} 
Target: ${n}`,
  EDGE_SOURCE_TARGET_MISSING: (e, t, n) => `Edge source or target is missing
Edge: ${e} 
Source: ${t} 
Target: ${n}`,
  EDGE_ORPHANED: (e) => `Edge was orphaned (suddenly missing source or target) and has been removed
Edge: ${e}`,
  EDGE_NOT_FOUND: (e) => `Edge not found
Edge: ${e}`,
  // deprecation errors
  USEVUEFLOW_OPTIONS: () => "The options parameter is deprecated and will be removed in the next major version. Please use the id parameter instead"
};
class Ge extends Error {
  constructor(t, ...n) {
    var o;
    super((o = Fl[t]) == null ? void 0 : o.call(Fl, ...n)), this.name = "VueFlowError", this.code = t, this.args = n;
  }
}
function La(e) {
  return "clientX" in e;
}
function wm(e) {
  return "sourceEvent" in e;
}
function gt(e, t) {
  const n = La(e);
  let o, r;
  return n ? (o = e.clientX, r = e.clientY) : "touches" in e && e.touches.length > 0 ? (o = e.touches[0].clientX, r = e.touches[0].clientY) : "changedTouches" in e && e.changedTouches.length > 0 ? (o = e.changedTouches[0].clientX, r = e.changedTouches[0].clientY) : (o = 0, r = 0), {
    x: o - (t?.left ?? 0),
    y: r - (t?.top ?? 0)
  };
}
const no = () => {
  var e;
  return typeof navigator < "u" && ((e = navigator?.userAgent) == null ? void 0 : e.indexOf("Mac")) >= 0;
};
function _m(e) {
  var t, n;
  return {
    width: ((t = e.dimensions) == null ? void 0 : t.width) ?? e.width ?? 0,
    height: ((n = e.dimensions) == null ? void 0 : n.height) ?? e.height ?? 0
  };
}
function br(e, t = [1, 1]) {
  return {
    x: t[0] * Math.round(e.x / t[0]),
    y: t[1] * Math.round(e.y / t[1])
  };
}
const km = () => !0;
function Wr(e) {
  e?.classList.remove("valid", "connecting", "vue-flow__handle-valid", "vue-flow__handle-connecting");
}
function xm(e, t, n) {
  const o = [], r = {
    x: e.x - n,
    y: e.y - n,
    width: n * 2,
    height: n * 2
  };
  for (const a of t.values())
    or(r, nr(a)) > 0 && o.push(a);
  return o;
}
const Em = 250;
function $m(e, t, n, o) {
  var r, a;
  let i = [], l = Number.POSITIVE_INFINITY;
  const s = xm(e, n, t + Em);
  for (const c of s) {
    const u = [...((r = c.handleBounds) == null ? void 0 : r.source) ?? [], ...((a = c.handleBounds) == null ? void 0 : a.target) ?? []];
    for (const d of u) {
      if (o.nodeId === d.nodeId && o.type === d.type && o.id === d.id)
        continue;
      const { x: f, y: h } = bn(c, d, d.position, !0), b = Math.sqrt((f - e.x) ** 2 + (h - e.y) ** 2);
      b > t || (b < l ? (i = [{ ...d, x: f, y: h }], l = b) : b === l && i.push({ ...d, x: f, y: h }));
    }
  }
  if (!i.length)
    return null;
  if (i.length > 1) {
    const c = o.type === "source" ? "target" : "source";
    return i.find((u) => u.type === c) ?? i[0];
  }
  return i[0];
}
function Gl(e, {
  handle: t,
  connectionMode: n,
  fromNodeId: o,
  fromHandleId: r,
  fromType: a,
  doc: i,
  lib: l,
  flowId: s,
  isValidConnection: c = km
}, u, d, f, h) {
  const b = a === "target", k = t ? i.querySelector(`.${l}-flow__handle[data-id="${s}-${t?.nodeId}-${t?.id}-${t?.type}"]`) : null, { x: m, y: p } = gt(e), v = i.elementFromPoint(m, p), g = v?.classList.contains(`${l}-flow__handle`) ? v : k, x = {
    handleDomNode: g,
    isValid: !1,
    connection: null,
    toHandle: null
  };
  if (g) {
    const O = _c(void 0, g), G = g.getAttribute("data-nodeid"), X = g.getAttribute("data-handleid"), N = g.classList.contains("connectable"), T = g.classList.contains("connectableend");
    if (!G || !O)
      return x;
    const I = {
      source: b ? G : o,
      sourceHandle: b ? X : r,
      target: b ? o : G,
      targetHandle: b ? r : X
    };
    x.connection = I;
    const M = N && T && (n === Ht.Strict ? b && O === "source" || !b && O === "target" : G !== o || X !== r);
    x.isValid = M && c(I, {
      nodes: d,
      edges: u,
      sourceNode: f(I.source),
      targetNode: f(I.target)
    }), x.toHandle = kc(G, O, X, h, n, !0);
  }
  return x;
}
function _c(e, t) {
  return e || (t?.classList.contains("target") ? "target" : t?.classList.contains("source") ? "source" : null);
}
function Sm(e, t) {
  let n = null;
  return t ? n = "valid" : e && !t && (n = "invalid"), n;
}
function Nm(e, t) {
  let n = null;
  return t ? n = !0 : e && !t && (n = !1), n;
}
function kc(e, t, n, o, r, a = !1) {
  var i, l, s;
  const c = o.get(e);
  if (!c)
    return null;
  const u = r === Ht.Strict ? (i = c.handleBounds) == null ? void 0 : i[t] : [...((l = c.handleBounds) == null ? void 0 : l.source) ?? [], ...((s = c.handleBounds) == null ? void 0 : s.target) ?? []], d = (n ? u?.find((f) => f.id === n) : u?.[0]) ?? null;
  return d && a ? { ...d, ...bn(c, d, d.position, !0) } : d;
}
const ua = {
  [de.Left]: de.Right,
  [de.Right]: de.Left,
  [de.Top]: de.Bottom,
  [de.Bottom]: de.Top
}, Cm = ["production", "prod"];
function co(e, ...t) {
  xc() && console.warn(`[Vue Flow]: ${e}`, ...t);
}
function xc() {
  return !Cm.includes("production");
}
function Yl(e, t, n, o, r) {
  const a = t.querySelectorAll(`.vue-flow__handle.${e}`);
  return a?.length ? Array.from(a).map((i) => {
    const l = i.getBoundingClientRect();
    return {
      id: i.getAttribute("data-handleid"),
      type: e,
      nodeId: r,
      position: i.getAttribute("data-handlepos"),
      x: (l.left - n.left) / o,
      y: (l.top - n.top) / o,
      ...yr(i)
    };
  }) : null;
}
function ca(e, t, n, o, r, a = !1, i) {
  r.value = !1, e.selected ? (a || e.selected && t) && (o([e]), Ze(() => {
    i.blur();
  })) : n([e]);
}
function Ve(e) {
  return typeof te(e) < "u";
}
function Mm(e, t, n, o) {
  if (!e || !e.source || !e.target)
    return n(new Ge(He.EDGE_INVALID, e?.id ?? "[ID UNKNOWN]")), !1;
  let r;
  return Ft(e) ? r = e : r = {
    ...e,
    id: pc(e)
  }, r = fc(r, void 0, o), um(r, t) ? !1 : r;
}
function Tm(e, t, n, o, r) {
  if (!t.source || !t.target)
    return r(new Ge(He.EDGE_INVALID, e.id)), !1;
  if (!n)
    return r(new Ge(He.EDGE_NOT_FOUND, e.id)), !1;
  const { id: a, ...i } = e;
  return {
    ...i,
    id: o ? pc(t) : a,
    source: t.source,
    target: t.target,
    sourceHandle: t.sourceHandle,
    targetHandle: t.targetHandle
  };
}
function Ul(e, t, n) {
  const o = {}, r = [];
  for (let a = 0; a < e.length; ++a) {
    const i = e[a];
    if (!Qt(i)) {
      n(
        new Ge(He.NODE_INVALID, i?.id) || `[ID UNKNOWN|INDEX ${a}]`
      );
      continue;
    }
    const l = am(i, t(i.id), i.parentNode);
    i.parentNode && (o[i.parentNode] = !0), r[a] = l;
  }
  for (const a of r) {
    const i = t(a.parentNode) || r.find((l) => l.id === a.parentNode);
    a.parentNode && !i && n(new Ge(He.NODE_MISSING_PARENT, a.id, a.parentNode)), (a.parentNode || o[a.id]) && (o[a.id] && (a.isParent = !0), i && (i.isParent = !0));
  }
  return r;
}
function ql(e, t, n, o, r, a) {
  let i = r;
  const l = o.get(i) || /* @__PURE__ */ new Map();
  o.set(i, l.set(n, t)), i = `${r}-${e}`;
  const s = o.get(i) || /* @__PURE__ */ new Map();
  if (o.set(i, s.set(n, t)), a) {
    i = `${r}-${e}-${a}`;
    const c = o.get(i) || /* @__PURE__ */ new Map();
    o.set(i, c.set(n, t));
  }
}
function Kr(e, t, n) {
  e.clear();
  for (const o of n) {
    const { source: r, target: a, sourceHandle: i = null, targetHandle: l = null } = o, s = { edgeId: o.id, source: r, target: a, sourceHandle: i, targetHandle: l }, c = `${r}-${i}--${a}-${l}`, u = `${a}-${l}--${r}-${i}`;
    ql("source", s, u, e, r, i), ql("target", s, c, e, a, l);
  }
}
function Xl(e, t) {
  if (e.size !== t.size)
    return !1;
  for (const n of e)
    if (!t.has(n))
      return !1;
  return !0;
}
function jr(e, t, n, o, r, a, i, l) {
  const s = [];
  for (const c of e) {
    const u = Ft(c) ? c : Mm(c, l, r, a);
    if (!u)
      continue;
    const d = n(u.source), f = n(u.target);
    if (!d || !f) {
      r(new Ge(He.EDGE_SOURCE_TARGET_MISSING, u.id, u.source, u.target));
      continue;
    }
    if (!d) {
      r(new Ge(He.EDGE_SOURCE_MISSING, u.id, u.source));
      continue;
    }
    if (!f) {
      r(new Ge(He.EDGE_TARGET_MISSING, u.id, u.target));
      continue;
    }
    if (t && !t(u, {
      edges: l,
      nodes: i,
      sourceNode: d,
      targetNode: f
    })) {
      r(new Ge(He.EDGE_INVALID, u.id));
      continue;
    }
    const h = o(u.id);
    s.push({
      ...fc(u, h, a),
      sourceNode: d,
      targetNode: f
    });
  }
  return s;
}
const Wl = Symbol("vueFlow"), Ec = Symbol("nodeId"), $c = Symbol("nodeRef"), Im = Symbol("edgeId"), Dm = Symbol("edgeRef"), wr = Symbol("slots");
function Sc(e) {
  const {
    vueFlowRef: t,
    snapToGrid: n,
    snapGrid: o,
    noDragClassName: r,
    nodeLookup: a,
    nodeExtent: i,
    nodeDragThreshold: l,
    viewport: s,
    autoPanOnNodeDrag: c,
    autoPanSpeed: u,
    nodesDraggable: d,
    panBy: f,
    findNode: h,
    multiSelectionActive: b,
    nodesSelectionActive: k,
    selectNodesOnDrag: m,
    removeSelectedElements: p,
    addSelectedNodes: v,
    updateNodePositions: g,
    emits: x
  } = ze(), { onStart: O, onDrag: G, onStop: X, onClick: N, el: T, disabled: I, id: B, selectable: M, dragHandle: J } = e, y = St(!1);
  let R = [], S, U = null, Y = { x: void 0, y: void 0 }, j = { x: 0, y: 0 }, W = null, Q = !1, oe = !1, L = 0, q = !1;
  const F = Om(), K = ({ x: re, y: se }) => {
    Y = { x: re, y: se };
    let P = !1;
    if (R = R.map((w) => {
      const _ = { x: re - w.distance.x, y: se - w.distance.y }, { computedPosition: C } = Ba(
        w,
        n.value ? br(_, o.value) : _,
        x.error,
        i.value,
        w.parentNode ? h(w.parentNode) : void 0
      );
      return P = P || w.position.x !== C.x || w.position.y !== C.y, w.position = C, w;
    }), oe = oe || P, !!P && (g(R, !0, !0), y.value = !0, W)) {
      const [w, _] = Xr({
        id: B,
        dragItems: R,
        findNode: h
      });
      G({ event: W, node: w, nodes: _ });
    }
  }, ee = () => {
    if (!U)
      return;
    const [re, se] = bc(j, U, u.value);
    if (re !== 0 || se !== 0) {
      const P = {
        x: (Y.x ?? 0) - re / s.value.zoom,
        y: (Y.y ?? 0) - se / s.value.zoom
      };
      f({ x: re, y: se }) && K(P);
    }
    L = requestAnimationFrame(ee);
  }, le = (re, se) => {
    Q = !0;
    const P = h(B);
    !m.value && !b.value && P && (P.selected || p()), P && Me(M) && m.value && ca(
      P,
      b.value,
      v,
      p,
      k,
      !1,
      se
    );
    const w = F(re.sourceEvent);
    if (Y = w, R = pm(a.value, d.value, w, B), R.length) {
      const [_, C] = Xr({
        id: B,
        dragItems: R,
        findNode: h
      });
      O({ event: re.sourceEvent, node: _, nodes: C });
    }
  }, ye = (re, se) => {
    var P;
    re.sourceEvent.type === "touchmove" && re.sourceEvent.touches.length > 1 || (oe = !1, l.value === 0 && le(re, se), Y = F(re.sourceEvent), U = ((P = t.value) == null ? void 0 : P.getBoundingClientRect()) || null, j = gt(re.sourceEvent, U));
  }, ve = (re, se) => {
    const P = F(re.sourceEvent);
    if (!q && Q && c.value && (q = !0, ee()), !Q) {
      const w = P.xSnapped - (Y.x ?? 0), _ = P.ySnapped - (Y.y ?? 0);
      Math.sqrt(w * w + _ * _) > l.value && le(re, se);
    }
    (Y.x !== P.xSnapped || Y.y !== P.ySnapped) && R.length && Q && (W = re.sourceEvent, j = gt(re.sourceEvent, U), K(P));
  }, _e = (re) => {
    let se = !1;
    if (!Q && !y.value && !b.value) {
      const P = re.sourceEvent, w = F(P), _ = w.xSnapped - (Y.x ?? 0), C = w.ySnapped - (Y.y ?? 0), V = Math.sqrt(_ * _ + C * C);
      V !== 0 && V <= l.value && (N?.(P), se = !0);
    }
    if (R.length && !se) {
      oe && (g(R, !1, !1), oe = !1);
      const [P, w] = Xr({
        id: B,
        dragItems: R,
        findNode: h
      });
      X({ event: re.sourceEvent, node: P, nodes: w });
    }
    R = [], y.value = !1, q = !1, Q = !1, Y = { x: void 0, y: void 0 }, cancelAnimationFrame(L);
  };
  return Ee([() => Me(I), T], ([re, se], P, w) => {
    if (se) {
      const _ = rt(se);
      re || (S = ig().on("start", (C) => ye(C, se)).on("drag", (C) => ve(C, se)).on("end", (C) => _e(C)).filter((C) => {
        const V = C.target, ie = Me(J);
        return !C.button && (!r.value || !Vl(V, `.${r.value}`, se) && (!ie || Vl(V, ie, se)));
      }), _.call(S)), w(() => {
        _.on(".drag", null), S && (S.on("start", null), S.on("drag", null), S.on("end", null));
      });
    }
  }), y;
}
function Am() {
  return {
    doubleClick: fe(),
    click: fe(),
    mouseEnter: fe(),
    mouseMove: fe(),
    mouseLeave: fe(),
    contextMenu: fe(),
    updateStart: fe(),
    update: fe(),
    updateEnd: fe()
  };
}
function Pm(e, t) {
  const n = Am();
  return n.doubleClick.on((o) => {
    var r, a;
    t.edgeDoubleClick(o), (a = (r = e.events) == null ? void 0 : r.doubleClick) == null || a.call(r, o);
  }), n.click.on((o) => {
    var r, a;
    t.edgeClick(o), (a = (r = e.events) == null ? void 0 : r.click) == null || a.call(r, o);
  }), n.mouseEnter.on((o) => {
    var r, a;
    t.edgeMouseEnter(o), (a = (r = e.events) == null ? void 0 : r.mouseEnter) == null || a.call(r, o);
  }), n.mouseMove.on((o) => {
    var r, a;
    t.edgeMouseMove(o), (a = (r = e.events) == null ? void 0 : r.mouseMove) == null || a.call(r, o);
  }), n.mouseLeave.on((o) => {
    var r, a;
    t.edgeMouseLeave(o), (a = (r = e.events) == null ? void 0 : r.mouseLeave) == null || a.call(r, o);
  }), n.contextMenu.on((o) => {
    var r, a;
    t.edgeContextMenu(o), (a = (r = e.events) == null ? void 0 : r.contextMenu) == null || a.call(r, o);
  }), n.updateStart.on((o) => {
    var r, a;
    t.edgeUpdateStart(o), (a = (r = e.events) == null ? void 0 : r.updateStart) == null || a.call(r, o);
  }), n.update.on((o) => {
    var r, a;
    t.edgeUpdate(o), (a = (r = e.events) == null ? void 0 : r.update) == null || a.call(r, o);
  }), n.updateEnd.on((o) => {
    var r, a;
    t.edgeUpdateEnd(o), (a = (r = e.events) == null ? void 0 : r.updateEnd) == null || a.call(r, o);
  }), Object.entries(n).reduce(
    (o, [r, a]) => (o.emit[r] = a.trigger, o.on[r] = a.on, o),
    { emit: {}, on: {} }
  );
}
function Om() {
  const { viewport: e, snapGrid: t, snapToGrid: n, vueFlowRef: o } = ze();
  return (r) => {
    var a;
    const i = ((a = o.value) == null ? void 0 : a.getBoundingClientRect()) ?? { left: 0, top: 0 }, l = wm(r) ? r.sourceEvent : r, { x: s, y: c } = gt(l, i), u = eo({ x: s, y: c }, e.value), { x: d, y: f } = n.value ? br(u, t.value) : u;
    return {
      xSnapped: d,
      ySnapped: f,
      ...u
    };
  };
}
function $o() {
  return !0;
}
function Nc({
  handleId: e,
  nodeId: t,
  type: n,
  isValidConnection: o,
  edgeUpdaterType: r,
  onEdgeUpdate: a,
  onEdgeUpdateEnd: i
}) {
  const {
    id: l,
    vueFlowRef: s,
    connectionMode: c,
    connectionRadius: u,
    connectOnClick: d,
    connectionClickStartHandle: f,
    nodesConnectable: h,
    autoPanOnConnect: b,
    autoPanSpeed: k,
    findNode: m,
    panBy: p,
    startConnection: v,
    updateConnection: g,
    endConnection: x,
    emits: O,
    viewport: G,
    edges: X,
    nodes: N,
    isValidConnection: T,
    nodeLookup: I
  } = ze();
  let B = null, M = !1, J = null;
  function y(S) {
    var U;
    const Y = Me(n) === "target", j = La(S), W = Dl(S.target), Q = S.currentTarget;
    if (Q && (j && S.button === 0 || !j)) {
      let oe = function(pe) {
        P = gt(pe, _e), K = $m(
          eo(P, G.value, !1, [1, 1]),
          u.value,
          I.value,
          C
        ), w || (_(), w = !0);
        const be = Gl(
          pe,
          {
            handle: K,
            connectionMode: c.value,
            fromNodeId: Me(t),
            fromHandleId: Me(e),
            fromType: Y ? "target" : "source",
            isValidConnection: F,
            doc: W,
            lib: "vue",
            flowId: l,
            nodeLookup: I.value
          },
          X.value,
          N.value,
          m,
          I.value
        );
        J = be.handleDomNode, B = be.connection, M = Nm(!!K, be.isValid);
        const ke = {
          // from stays the same
          ...me,
          isValid: M,
          to: be.toHandle && M ? Qn({ x: be.toHandle.x, y: be.toHandle.y }, G.value) : P,
          toHandle: be.toHandle,
          toPosition: M && be.toHandle ? be.toHandle.position : ua[C.position],
          toNode: be.toHandle ? I.value.get(be.toHandle.nodeId) : null
        };
        if (M && K && me?.toHandle && ke.toHandle && me.toHandle.type === ke.toHandle.type && me.toHandle.nodeId === ke.toHandle.nodeId && me.toHandle.id === ke.toHandle.id && me.to.x === ke.to.x && me.to.y === ke.to.y)
          return;
        const Se = K ?? be.toHandle;
        if (g(
          Se && M ? Qn(
            {
              x: Se.x,
              y: Se.y
            },
            G.value
          ) : P,
          Se,
          Sm(!!Se, M)
        ), me = ke, !K && !M && !J)
          return Wr(se);
        B && B.source !== B.target && J && (Wr(se), se = J, J.classList.add("connecting", "vue-flow__handle-connecting"), J.classList.toggle("valid", !!M), J.classList.toggle("vue-flow__handle-valid", !!M));
      }, L = function(pe) {
        "touches" in pe && pe.touches.length > 0 || ((K || J) && B && M && (a ? a(pe, B) : O.connect(B)), O.connectEnd(pe), r && i?.(pe), Wr(se), cancelAnimationFrame(ee), x(pe), w = !1, M = !1, B = null, J = null, W.removeEventListener("mousemove", oe), W.removeEventListener("mouseup", L), W.removeEventListener("touchmove", oe), W.removeEventListener("touchend", L));
      };
      const q = m(Me(t));
      let F = Me(o) || T.value || $o;
      !F && q && (F = (Y ? q.isValidSourcePos : q.isValidTargetPos) || $o);
      let K, ee = 0;
      const { x: le, y: ye } = gt(S), ve = _c(Me(r), Q), _e = (U = s.value) == null ? void 0 : U.getBoundingClientRect();
      if (!_e || !ve)
        return;
      const re = kc(Me(t), ve, Me(e), I.value, c.value);
      if (!re)
        return;
      let se, P = gt(S, _e), w = !1;
      const _ = () => {
        if (!b.value)
          return;
        const [pe, be] = bc(P, _e, k.value);
        p({ x: pe, y: be }), ee = requestAnimationFrame(_);
      }, C = {
        ...re,
        nodeId: Me(t),
        type: ve,
        position: re.position
      }, V = I.value.get(Me(t)), ae = {
        inProgress: !0,
        isValid: null,
        from: bn(V, C, de.Left, !0),
        fromHandle: C,
        fromPosition: C.position,
        fromNode: V,
        to: P,
        toHandle: null,
        toPosition: ua[C.position],
        toNode: null
      };
      v(
        {
          nodeId: Me(t),
          id: Me(e),
          type: ve,
          position: Q?.getAttribute("data-handlepos") || de.Top,
          ...P
        },
        {
          x: le - _e.left,
          y: ye - _e.top
        }
      ), O.connectStart({ event: S, nodeId: Me(t), handleId: Me(e), handleType: ve });
      let me = ae;
      W.addEventListener("mousemove", oe), W.addEventListener("mouseup", L), W.addEventListener("touchmove", oe), W.addEventListener("touchend", L);
    }
  }
  function R(S) {
    var U, Y;
    if (!d.value)
      return;
    const j = Me(n) === "target";
    if (!f.value) {
      O.clickConnectStart({ event: S, nodeId: Me(t), handleId: Me(e) }), v(
        {
          nodeId: Me(t),
          type: Me(n),
          id: Me(e),
          position: de.Top,
          ...gt(S)
        },
        void 0,
        !0
      );
      return;
    }
    let W = Me(o) || T.value || $o;
    const Q = m(Me(t));
    if (!W && Q && (W = (j ? Q.isValidSourcePos : Q.isValidTargetPos) || $o), Q && (typeof Q.connectable > "u" ? h.value : Q.connectable) === !1)
      return;
    const oe = Dl(S.target), L = Gl(
      S,
      {
        handle: {
          nodeId: Me(t),
          id: Me(e),
          type: Me(n),
          position: de.Top,
          ...gt(S)
        },
        connectionMode: c.value,
        fromNodeId: f.value.nodeId,
        fromHandleId: f.value.id ?? null,
        fromType: f.value.type,
        isValidConnection: W,
        doc: oe,
        lib: "vue",
        flowId: l,
        nodeLookup: I.value
      },
      X.value,
      N.value,
      m,
      I.value
    ), q = ((U = L.connection) == null ? void 0 : U.source) === ((Y = L.connection) == null ? void 0 : Y.target);
    L.isValid && L.connection && !q && O.connect(L.connection), O.clickConnectEnd(S), x(S, !0);
  }
  return {
    handlePointerDown: y,
    handleClick: R
  };
}
function Rm() {
  return Tt(Ec, "");
}
function Cc(e) {
  const t = e ?? Rm() ?? "", n = Tt($c, ue(null)), { findNode: o, edges: r, emits: a } = ze(), i = o(t);
  return i || a.error(new Ge(He.NODE_NOT_FOUND, t)), {
    id: t,
    nodeEl: n,
    node: i,
    parentNode: ne(() => o(i.parentNode)),
    connectedEdges: ne(() => Ut([i], r.value))
  };
}
function zm() {
  return {
    doubleClick: fe(),
    click: fe(),
    mouseEnter: fe(),
    mouseMove: fe(),
    mouseLeave: fe(),
    contextMenu: fe(),
    dragStart: fe(),
    drag: fe(),
    dragStop: fe()
  };
}
function Bm(e, t) {
  const n = zm();
  return n.doubleClick.on((o) => {
    var r, a;
    t.nodeDoubleClick(o), (a = (r = e.events) == null ? void 0 : r.doubleClick) == null || a.call(r, o);
  }), n.click.on((o) => {
    var r, a;
    t.nodeClick(o), (a = (r = e.events) == null ? void 0 : r.click) == null || a.call(r, o);
  }), n.mouseEnter.on((o) => {
    var r, a;
    t.nodeMouseEnter(o), (a = (r = e.events) == null ? void 0 : r.mouseEnter) == null || a.call(r, o);
  }), n.mouseMove.on((o) => {
    var r, a;
    t.nodeMouseMove(o), (a = (r = e.events) == null ? void 0 : r.mouseMove) == null || a.call(r, o);
  }), n.mouseLeave.on((o) => {
    var r, a;
    t.nodeMouseLeave(o), (a = (r = e.events) == null ? void 0 : r.mouseLeave) == null || a.call(r, o);
  }), n.contextMenu.on((o) => {
    var r, a;
    t.nodeContextMenu(o), (a = (r = e.events) == null ? void 0 : r.contextMenu) == null || a.call(r, o);
  }), n.dragStart.on((o) => {
    var r, a;
    t.nodeDragStart(o), (a = (r = e.events) == null ? void 0 : r.dragStart) == null || a.call(r, o);
  }), n.drag.on((o) => {
    var r, a;
    t.nodeDrag(o), (a = (r = e.events) == null ? void 0 : r.drag) == null || a.call(r, o);
  }), n.dragStop.on((o) => {
    var r, a;
    t.nodeDragStop(o), (a = (r = e.events) == null ? void 0 : r.dragStop) == null || a.call(r, o);
  }), Object.entries(n).reduce(
    (o, [r, a]) => (o.emit[r] = a.trigger, o.on[r] = a.on, o),
    { emit: {}, on: {} }
  );
}
function Mc() {
  const { getSelectedNodes: e, nodeExtent: t, updateNodePositions: n, findNode: o, snapGrid: r, snapToGrid: a, nodesDraggable: i, emits: l } = ze();
  return (s, c = !1) => {
    const u = a.value ? r.value[0] : 5, d = a.value ? r.value[1] : 5, f = c ? 4 : 1, h = s.x * u * f, b = s.y * d * f, k = [];
    for (const m of e.value)
      if (m.draggable || i && typeof m.draggable > "u") {
        const p = { x: m.computedPosition.x + h, y: m.computedPosition.y + b }, { position: v } = Ba(
          m,
          p,
          l.error,
          t.value,
          m.parentNode ? o(m.parentNode) : void 0
        );
        k.push({
          id: m.id,
          position: v,
          from: m.position,
          distance: { x: s.x, y: s.y },
          dimensions: m.dimensions
        });
      }
    n(k, !0, !1);
  };
}
const So = 0.1, Lm = (e) => ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
function Pt() {
  return co("Viewport not initialized yet."), Promise.resolve(!1);
}
const Vm = {
  zoomIn: Pt,
  zoomOut: Pt,
  zoomTo: Pt,
  fitView: Pt,
  setCenter: Pt,
  fitBounds: Pt,
  project: (e) => e,
  screenToFlowCoordinate: (e) => e,
  flowToScreenCoordinate: (e) => e,
  setViewport: Pt,
  setTransform: Pt,
  getViewport: () => ({ x: 0, y: 0, zoom: 1 }),
  getTransform: () => ({ x: 0, y: 0, zoom: 1 }),
  viewportInitialized: !1
};
function Hm(e) {
  function t(o, r) {
    return new Promise((a) => {
      e.d3Selection && e.d3Zoom ? e.d3Zoom.interpolate(r?.interpolate === "linear" ? Ln : Lo).scaleBy(
        Zr(e.d3Selection, r?.duration, r?.ease, () => {
          a(!0);
        }),
        o
      ) : a(!1);
    });
  }
  function n(o, r, a, i) {
    return new Promise((l) => {
      var s;
      const { x: c, y: u } = dc({ x: -o, y: -r }, e.translateExtent), d = yn.translate(-c, -u).scale(a);
      e.d3Selection && e.d3Zoom ? (s = e.d3Zoom) == null || s.interpolate(i?.interpolate === "linear" ? Ln : Lo).transform(
        Zr(e.d3Selection, i?.duration, i?.ease, () => {
          l(!0);
        }),
        d
      ) : l(!1);
    });
  }
  return ne(() => e.d3Zoom && e.d3Selection && e.dimensions.width && e.dimensions.height ? {
    viewportInitialized: !0,
    // todo: allow passing scale as option
    zoomIn: (r) => t(1.2, r),
    zoomOut: (r) => t(1 / 1.2, r),
    zoomTo: (r, a) => new Promise((i) => {
      e.d3Selection && e.d3Zoom ? e.d3Zoom.interpolate(a?.interpolate === "linear" ? Ln : Lo).scaleTo(
        Zr(e.d3Selection, a?.duration, a?.ease, () => {
          i(!0);
        }),
        r
      ) : i(!1);
    }),
    setViewport: (r, a) => n(r.x, r.y, r.zoom, a),
    setTransform: (r, a) => n(r.x, r.y, r.zoom, a),
    getViewport: () => ({
      x: e.viewport.x,
      y: e.viewport.y,
      zoom: e.viewport.zoom
    }),
    getTransform: () => ({
      x: e.viewport.x,
      y: e.viewport.y,
      zoom: e.viewport.zoom
    }),
    fitView: (r = {
      padding: So,
      includeHiddenNodes: !1,
      duration: 0
    }) => {
      var a, i;
      const l = [];
      for (const f of e.nodes)
        f.dimensions.width && f.dimensions.height && (r?.includeHiddenNodes || !f.hidden) && (!((a = r.nodes) != null && a.length) || (i = r.nodes) != null && i.length && r.nodes.includes(f.id)) && l.push(f);
      if (!l.length)
        return Promise.resolve(!1);
      const s = za(l), { x: c, y: u, zoom: d } = Al(
        s,
        e.dimensions.width,
        e.dimensions.height,
        r.minZoom ?? e.minZoom,
        r.maxZoom ?? e.maxZoom,
        r.padding ?? So
      );
      return n(c, u, d, r);
    },
    setCenter: (r, a, i) => {
      const l = typeof i?.zoom < "u" ? i.zoom : e.maxZoom, s = e.dimensions.width / 2 - r * l, c = e.dimensions.height / 2 - a * l;
      return n(s, c, l, i);
    },
    fitBounds: (r, a = { padding: So }) => {
      const { x: i, y: l, zoom: s } = Al(
        r,
        e.dimensions.width,
        e.dimensions.height,
        e.minZoom,
        e.maxZoom,
        a.padding ?? So
      );
      return n(i, l, s, a);
    },
    project: (r) => eo(r, e.viewport, e.snapToGrid, e.snapGrid),
    screenToFlowCoordinate: (r) => {
      if (e.vueFlowRef) {
        const { x: a, y: i } = e.vueFlowRef.getBoundingClientRect(), l = {
          x: r.x - a,
          y: r.y - i
        };
        return eo(l, e.viewport, e.snapToGrid, e.snapGrid);
      }
      return { x: 0, y: 0 };
    },
    flowToScreenCoordinate: (r) => {
      if (e.vueFlowRef) {
        const { x: a, y: i } = e.vueFlowRef.getBoundingClientRect(), l = {
          x: r.x + a,
          y: r.y + i
        };
        return Qn(l, e.viewport);
      }
      return { x: 0, y: 0 };
    }
  } : Vm);
}
function Zr(e, t = 0, n = Lm, o = () => {
}) {
  const r = typeof t == "number" && t > 0;
  return r || o(), r ? e.transition().duration(t).ease(n).on("end", o) : e;
}
function Fm(e, t, n) {
  const o = $u(!0);
  return o.run(() => {
    const r = () => {
      o.run(() => {
        let k, m, p = !!(n.nodes.value.length || n.edges.value.length);
        k = sn([e.modelValue, () => {
          var v, g;
          return (g = (v = e.modelValue) == null ? void 0 : v.value) == null ? void 0 : g.length;
        }], ([v]) => {
          v && Array.isArray(v) && (m?.pause(), n.setElements(v), !m && !p && v.length ? p = !0 : m?.resume());
        }), m = sn(
          [n.nodes, n.edges, () => n.edges.value.length, () => n.nodes.value.length],
          ([v, g]) => {
            var x;
            (x = e.modelValue) != null && x.value && Array.isArray(e.modelValue.value) && (k?.pause(), e.modelValue.value = [...v, ...g], Ze(() => {
              k?.resume();
            }));
          },
          { immediate: p }
        ), Ro(() => {
          k?.stop(), m?.stop();
        });
      });
    }, a = () => {
      o.run(() => {
        let k, m, p = !!n.nodes.value.length;
        k = sn([e.nodes, () => {
          var v, g;
          return (g = (v = e.nodes) == null ? void 0 : v.value) == null ? void 0 : g.length;
        }], ([v]) => {
          v && Array.isArray(v) && (m?.pause(), n.setNodes(v), !m && !p && v.length ? p = !0 : m?.resume());
        }), m = sn(
          [n.nodes, () => n.nodes.value.length],
          ([v]) => {
            var g;
            (g = e.nodes) != null && g.value && Array.isArray(e.nodes.value) && (k?.pause(), e.nodes.value = [...v], Ze(() => {
              k?.resume();
            }));
          },
          { immediate: p }
        ), Ro(() => {
          k?.stop(), m?.stop();
        });
      });
    }, i = () => {
      o.run(() => {
        let k, m, p = !!n.edges.value.length;
        k = sn([e.edges, () => {
          var v, g;
          return (g = (v = e.edges) == null ? void 0 : v.value) == null ? void 0 : g.length;
        }], ([v]) => {
          v && Array.isArray(v) && (m?.pause(), n.setEdges(v), !m && !p && v.length ? p = !0 : m?.resume());
        }), m = sn(
          [n.edges, () => n.edges.value.length],
          ([v]) => {
            var g;
            (g = e.edges) != null && g.value && Array.isArray(e.edges.value) && (k?.pause(), e.edges.value = [...v], Ze(() => {
              k?.resume();
            }));
          },
          { immediate: p }
        ), Ro(() => {
          k?.stop(), m?.stop();
        });
      });
    }, l = () => {
      o.run(() => {
        Ee(
          () => t.maxZoom,
          () => {
            t.maxZoom && Ve(t.maxZoom) && n.setMaxZoom(t.maxZoom);
          },
          {
            immediate: !0
          }
        );
      });
    }, s = () => {
      o.run(() => {
        Ee(
          () => t.minZoom,
          () => {
            t.minZoom && Ve(t.minZoom) && n.setMinZoom(t.minZoom);
          },
          { immediate: !0 }
        );
      });
    }, c = () => {
      o.run(() => {
        Ee(
          () => t.translateExtent,
          () => {
            t.translateExtent && Ve(t.translateExtent) && n.setTranslateExtent(t.translateExtent);
          },
          {
            immediate: !0
          }
        );
      });
    }, u = () => {
      o.run(() => {
        Ee(
          () => t.nodeExtent,
          () => {
            t.nodeExtent && Ve(t.nodeExtent) && n.setNodeExtent(t.nodeExtent);
          },
          {
            immediate: !0
          }
        );
      });
    }, d = () => {
      o.run(() => {
        Ee(
          () => t.applyDefault,
          () => {
            Ve(t.applyDefault) && (n.applyDefault.value = t.applyDefault);
          },
          {
            immediate: !0
          }
        );
      });
    }, f = () => {
      o.run(() => {
        const k = async (m) => {
          let p = m;
          typeof t.autoConnect == "function" && (p = await t.autoConnect(m)), p !== !1 && n.addEdges([p]);
        };
        Ee(
          () => t.autoConnect,
          () => {
            Ve(t.autoConnect) && (n.autoConnect.value = t.autoConnect);
          },
          { immediate: !0 }
        ), Ee(
          n.autoConnect,
          (m, p, v) => {
            m ? n.onConnect(k) : n.hooks.value.connect.off(k), v(() => {
              n.hooks.value.connect.off(k);
            });
          },
          { immediate: !0 }
        );
      });
    }, h = () => {
      const k = [
        "id",
        "modelValue",
        "translateExtent",
        "nodeExtent",
        "edges",
        "nodes",
        "maxZoom",
        "minZoom",
        "applyDefault",
        "autoConnect"
      ];
      for (const m of Object.keys(t)) {
        const p = m;
        if (!k.includes(p)) {
          const v = De(() => t[p]), g = n[p];
          Na(g) && o.run(() => {
            Ee(
              v,
              (x) => {
                Ve(x) && (g.value = x);
              },
              { immediate: !0 }
            );
          });
        }
      }
    };
    (() => {
      r(), a(), i(), s(), l(), c(), u(), d(), f(), h();
    })();
  }), () => o.stop();
}
function Gm() {
  return {
    edgesChange: fe(),
    nodesChange: fe(),
    nodeDoubleClick: fe(),
    nodeClick: fe(),
    nodeMouseEnter: fe(),
    nodeMouseMove: fe(),
    nodeMouseLeave: fe(),
    nodeContextMenu: fe(),
    nodeDragStart: fe(),
    nodeDrag: fe(),
    nodeDragStop: fe(),
    nodesInitialized: fe(),
    miniMapNodeClick: fe(),
    miniMapNodeDoubleClick: fe(),
    miniMapNodeMouseEnter: fe(),
    miniMapNodeMouseMove: fe(),
    miniMapNodeMouseLeave: fe(),
    connect: fe(),
    connectStart: fe(),
    connectEnd: fe(),
    clickConnectStart: fe(),
    clickConnectEnd: fe(),
    paneReady: fe(),
    init: fe(),
    move: fe(),
    moveStart: fe(),
    moveEnd: fe(),
    selectionDragStart: fe(),
    selectionDrag: fe(),
    selectionDragStop: fe(),
    selectionContextMenu: fe(),
    selectionStart: fe(),
    selectionEnd: fe(),
    viewportChangeStart: fe(),
    viewportChange: fe(),
    viewportChangeEnd: fe(),
    paneScroll: fe(),
    paneClick: fe(),
    paneContextMenu: fe(),
    paneMouseEnter: fe(),
    paneMouseMove: fe(),
    paneMouseLeave: fe(),
    edgeContextMenu: fe(),
    edgeMouseEnter: fe(),
    edgeMouseMove: fe(),
    edgeMouseLeave: fe(),
    edgeDoubleClick: fe(),
    edgeClick: fe(),
    edgeUpdateStart: fe(),
    edgeUpdate: fe(),
    edgeUpdateEnd: fe(),
    updateNodeInternals: fe(),
    error: fe((e) => co(e.message))
  };
}
function Ym(e, t) {
  const n = kn();
  kf(() => {
    for (const [r, a] of Object.entries(t.value)) {
      const i = (l) => {
        e(r, l);
      };
      a.setEmitter(i), Xn(a.removeEmitter), a.setHasEmitListeners(() => o(r)), Xn(a.removeHasEmitListeners);
    }
  });
  function o(r) {
    var a;
    const i = Um(r);
    return !!((a = n?.vnode.props) == null ? void 0 : a[i]);
  }
}
function Um(e) {
  const [t, ...n] = e.split(":");
  return `on${t.replace(/(?:^|-)(\w)/g, (r, a) => a.toUpperCase())}${n.length ? `:${n.join(":")}` : ""}`;
}
function Tc() {
  return {
    vueFlowRef: null,
    viewportRef: null,
    nodes: [],
    edges: [],
    connectionLookup: /* @__PURE__ */ new Map(),
    nodeTypes: {},
    edgeTypes: {},
    initialized: !1,
    dimensions: {
      width: 0,
      height: 0
    },
    viewport: { x: 0, y: 0, zoom: 1 },
    d3Zoom: null,
    d3Selection: null,
    d3ZoomHandler: null,
    minZoom: 0.5,
    maxZoom: 2,
    translateExtent: [
      [Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY],
      [Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY]
    ],
    nodeExtent: [
      [Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY],
      [Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY]
    ],
    selectionMode: Ra.Full,
    paneDragging: !1,
    preventScrolling: !0,
    zoomOnScroll: !0,
    zoomOnPinch: !0,
    zoomOnDoubleClick: !0,
    panOnScroll: !1,
    panOnScrollSpeed: 0.5,
    panOnScrollMode: Vn.Free,
    paneClickDistance: 0,
    panOnDrag: !0,
    edgeUpdaterRadius: 10,
    onlyRenderVisibleElements: !1,
    defaultViewport: { x: 0, y: 0, zoom: 1 },
    nodesSelectionActive: !1,
    userSelectionActive: !1,
    userSelectionRect: null,
    defaultMarkerColor: "#b1b1b7",
    connectionLineStyle: {},
    connectionLineType: null,
    connectionLineOptions: {
      type: Yt.Bezier,
      style: {}
    },
    connectionMode: Ht.Loose,
    connectionStartHandle: null,
    connectionEndHandle: null,
    connectionClickStartHandle: null,
    connectionPosition: { x: Number.NaN, y: Number.NaN },
    connectionRadius: 20,
    connectOnClick: !0,
    connectionStatus: null,
    isValidConnection: null,
    snapGrid: [15, 15],
    snapToGrid: !1,
    edgesUpdatable: !1,
    edgesFocusable: !0,
    nodesFocusable: !0,
    nodesConnectable: !0,
    nodesDraggable: !0,
    nodeDragThreshold: 1,
    elementsSelectable: !0,
    selectNodesOnDrag: !0,
    multiSelectionActive: !1,
    selectionKeyCode: "Shift",
    multiSelectionKeyCode: no() ? "Meta" : "Control",
    zoomActivationKeyCode: no() ? "Meta" : "Control",
    deleteKeyCode: "Backspace",
    panActivationKeyCode: "Space",
    hooks: Gm(),
    applyDefault: !0,
    autoConnect: !1,
    fitViewOnInit: !1,
    fitViewOnInitDone: !1,
    noDragClassName: "nodrag",
    noWheelClassName: "nowheel",
    noPanClassName: "nopan",
    defaultEdgeOptions: void 0,
    elevateEdgesOnSelect: !1,
    elevateNodesOnSelect: !0,
    autoPanOnNodeDrag: !0,
    autoPanOnConnect: !0,
    autoPanSpeed: 15,
    disableKeyboardA11y: !1,
    ariaLiveMessage: ""
  };
}
const qm = [
  "id",
  "vueFlowRef",
  "viewportRef",
  "initialized",
  "modelValue",
  "nodes",
  "edges",
  "maxZoom",
  "minZoom",
  "translateExtent",
  "hooks",
  "defaultEdgeOptions"
];
function Xm(e, t, n) {
  const o = Hm(e), r = (P) => {
    const w = P ?? [];
    e.hooks.updateNodeInternals.trigger(w);
  }, a = (P) => sm(P, e.nodes, e.edges), i = (P) => lm(P, e.nodes, e.edges), l = (P) => Ut(P, e.edges), s = ({ id: P, type: w, nodeId: _ }) => {
    var C;
    const V = P ? `-${w}-${P}` : `-${w}`;
    return Array.from(((C = e.connectionLookup.get(`${_}${V}`)) == null ? void 0 : C.values()) ?? []);
  }, c = (P) => {
    if (P)
      return t.value.get(P);
  }, u = (P) => {
    if (P)
      return n.value.get(P);
  }, d = (P, w, _) => {
    var C, V;
    const ie = [];
    for (const ae of P) {
      const me = {
        id: ae.id,
        type: "position",
        dragging: _,
        from: ae.from
      };
      if (w && (me.position = ae.position, ae.parentNode)) {
        const pe = c(ae.parentNode);
        me.position = {
          x: me.position.x - (((C = pe?.computedPosition) == null ? void 0 : C.x) ?? 0),
          y: me.position.y - (((V = pe?.computedPosition) == null ? void 0 : V.y) ?? 0)
        };
      }
      ie.push(me);
    }
    ie?.length && e.hooks.nodesChange.trigger(ie);
  }, f = (P) => {
    if (!e.vueFlowRef)
      return;
    const w = e.vueFlowRef.querySelector(".vue-flow__transformationpane");
    if (!w)
      return;
    const _ = window.getComputedStyle(w), { m22: C } = new window.DOMMatrixReadOnly(_.transform), V = [];
    for (const ie of P) {
      const ae = ie, me = c(ae.id);
      if (me) {
        const pe = yr(ae.nodeElement);
        if (!!(pe.width && pe.height && (me.dimensions.width !== pe.width || me.dimensions.height !== pe.height || ae.forceUpdate))) {
          const ke = ae.nodeElement.getBoundingClientRect();
          me.dimensions = pe, me.handleBounds.source = Yl("source", ae.nodeElement, ke, C, me.id), me.handleBounds.target = Yl("target", ae.nodeElement, ke, C, me.id), V.push({
            id: me.id,
            type: "dimensions",
            dimensions: pe
          });
        }
      }
    }
    !e.fitViewOnInitDone && e.fitViewOnInit && o.value.fitView().then(() => {
      e.fitViewOnInitDone = !0;
    }), V.length && e.hooks.nodesChange.trigger(V);
  }, h = (P, w) => {
    const _ = /* @__PURE__ */ new Set(), C = /* @__PURE__ */ new Set();
    for (const ae of P)
      Qt(ae) ? _.add(ae.id) : Ft(ae) && C.add(ae.id);
    const V = zt(t.value, _, !0), ie = zt(n.value, C);
    if (e.multiSelectionActive) {
      for (const ae of _)
        V.push(Ot(ae, w));
      for (const ae of C)
        ie.push(Ot(ae, w));
    }
    V.length && e.hooks.nodesChange.trigger(V), ie.length && e.hooks.edgesChange.trigger(ie);
  }, b = (P) => {
    if (e.multiSelectionActive) {
      const w = P.map((_) => Ot(_.id, !0));
      e.hooks.nodesChange.trigger(w);
      return;
    }
    e.hooks.nodesChange.trigger(zt(t.value, new Set(P.map((w) => w.id)), !0)), e.hooks.edgesChange.trigger(zt(n.value));
  }, k = (P) => {
    if (e.multiSelectionActive) {
      const w = P.map((_) => Ot(_.id, !0));
      e.hooks.edgesChange.trigger(w);
      return;
    }
    e.hooks.edgesChange.trigger(zt(n.value, new Set(P.map((w) => w.id)))), e.hooks.nodesChange.trigger(zt(t.value, /* @__PURE__ */ new Set(), !0));
  }, m = (P) => {
    h(P, !0);
  }, p = (P) => {
    const _ = (P || e.nodes).map((C) => (C.selected = !1, Ot(C.id, !1)));
    e.hooks.nodesChange.trigger(_);
  }, v = (P) => {
    const _ = (P || e.edges).map((C) => (C.selected = !1, Ot(C.id, !1)));
    e.hooks.edgesChange.trigger(_);
  }, g = (P) => {
    if (!P || !P.length)
      return h([], !1);
    const w = P.reduce(
      (_, C) => {
        const V = Ot(C.id, !1);
        return Qt(C) ? _.nodes.push(V) : _.edges.push(V), _;
      },
      { nodes: [], edges: [] }
    );
    w.nodes.length && e.hooks.nodesChange.trigger(w.nodes), w.edges.length && e.hooks.edgesChange.trigger(w.edges);
  }, x = (P) => {
    var w;
    (w = e.d3Zoom) == null || w.scaleExtent([P, e.maxZoom]), e.minZoom = P;
  }, O = (P) => {
    var w;
    (w = e.d3Zoom) == null || w.scaleExtent([e.minZoom, P]), e.maxZoom = P;
  }, G = (P) => {
    var w;
    (w = e.d3Zoom) == null || w.translateExtent(P), e.translateExtent = P;
  }, X = (P) => {
    e.nodeExtent = P, r();
  }, N = (P) => {
    var w;
    (w = e.d3Zoom) == null || w.clickDistance(P);
  }, T = (P) => {
    e.nodesDraggable = P, e.nodesConnectable = P, e.elementsSelectable = P;
  }, I = (P) => {
    const w = P instanceof Function ? P(e.nodes) : P;
    !e.initialized && !w.length || (e.nodes = Ul(w, c, e.hooks.error.trigger));
  }, B = (P) => {
    const w = P instanceof Function ? P(e.edges) : P;
    if (!e.initialized && !w.length)
      return;
    const _ = jr(
      w,
      e.isValidConnection,
      c,
      u,
      e.hooks.error.trigger,
      e.defaultEdgeOptions,
      e.nodes,
      e.edges
    );
    Kr(e.connectionLookup, n.value, _), e.edges = _;
  }, M = (P) => {
    const w = P instanceof Function ? P([...e.nodes, ...e.edges]) : P;
    !e.initialized && !w.length || (I(w.filter(Qt)), B(w.filter(Ft)));
  }, J = (P) => {
    let w = P instanceof Function ? P(e.nodes) : P;
    w = Array.isArray(w) ? w : [w];
    const _ = Ul(w, c, e.hooks.error.trigger), C = [];
    for (const V of _)
      C.push(Rl(V));
    C.length && e.hooks.nodesChange.trigger(C);
  }, y = (P) => {
    let w = P instanceof Function ? P(e.edges) : P;
    w = Array.isArray(w) ? w : [w];
    const _ = jr(
      w,
      e.isValidConnection,
      c,
      u,
      e.hooks.error.trigger,
      e.defaultEdgeOptions,
      e.nodes,
      e.edges
    ), C = [];
    for (const V of _)
      C.push(Rl(V));
    C.length && e.hooks.edgesChange.trigger(C);
  }, R = (P, w = !0, _ = !1) => {
    const C = P instanceof Function ? P(e.nodes) : P, V = Array.isArray(C) ? C : [C], ie = [], ae = [];
    function me(be) {
      const ke = l(be);
      for (const Se of ke)
        (!Ve(Se.deletable) || Se.deletable) && ae.push(Bl(Se.id, Se.source, Se.target, Se.sourceHandle, Se.targetHandle));
    }
    function pe(be) {
      const ke = [];
      for (const Se of e.nodes)
        Se.parentNode === be && ke.push(Se);
      if (ke.length) {
        for (const Se of ke)
          ie.push(zl(Se.id));
        w && me(ke);
        for (const Se of ke)
          pe(Se.id);
      }
    }
    for (const be of V) {
      const ke = typeof be == "string" ? c(be) : be;
      ke && (Ve(ke.deletable) && !ke.deletable || (ie.push(zl(ke.id)), w && me([ke]), _ && pe(ke.id)));
    }
    ae.length && e.hooks.edgesChange.trigger(ae), ie.length && e.hooks.nodesChange.trigger(ie);
  }, S = (P) => {
    const w = P instanceof Function ? P(e.edges) : P, _ = Array.isArray(w) ? w : [w], C = [];
    for (const V of _) {
      const ie = typeof V == "string" ? u(V) : V;
      ie && (Ve(ie.deletable) && !ie.deletable || C.push(
        Bl(
          typeof V == "string" ? V : V.id,
          ie.source,
          ie.target,
          ie.sourceHandle,
          ie.targetHandle
        )
      ));
    }
    e.hooks.edgesChange.trigger(C);
  }, U = (P, w, _ = !0) => {
    const C = u(P.id);
    if (!C)
      return !1;
    const V = e.edges.indexOf(C), ie = Tm(P, w, C, _, e.hooks.error.trigger);
    if (ie) {
      const [ae] = jr(
        [ie],
        e.isValidConnection,
        c,
        u,
        e.hooks.error.trigger,
        e.defaultEdgeOptions,
        e.nodes,
        e.edges
      );
      return e.edges = e.edges.map((me, pe) => pe === V ? ae : me), Kr(e.connectionLookup, n.value, [ae]), ae;
    }
    return !1;
  }, Y = (P, w, _ = { replace: !1 }) => {
    const C = u(P);
    if (!C)
      return;
    const V = typeof w == "function" ? w(C) : w;
    C.data = _.replace ? V : { ...C.data, ...V };
  }, j = (P) => Ol(P, e.nodes), W = (P) => {
    const w = Ol(P, e.edges);
    return Kr(e.connectionLookup, n.value, w), w;
  }, Q = (P, w, _ = { replace: !1 }) => {
    const C = c(P);
    if (!C)
      return;
    const V = typeof w == "function" ? w(C) : w;
    _.replace ? e.nodes.splice(e.nodes.indexOf(C), 1, V) : Object.assign(C, V);
  }, oe = (P, w, _ = { replace: !1 }) => {
    const C = c(P);
    if (!C)
      return;
    const V = typeof w == "function" ? w(C) : w;
    C.data = _.replace ? V : { ...C.data, ...V };
  }, L = (P, w, _ = !1) => {
    _ ? e.connectionClickStartHandle = P : e.connectionStartHandle = P, e.connectionEndHandle = null, e.connectionStatus = null, w && (e.connectionPosition = w);
  }, q = (P, w = null, _ = null) => {
    e.connectionStartHandle && (e.connectionPosition = P, e.connectionEndHandle = w, e.connectionStatus = _);
  }, F = (P, w) => {
    e.connectionPosition = { x: Number.NaN, y: Number.NaN }, e.connectionEndHandle = null, e.connectionStatus = null, w ? e.connectionClickStartHandle = null : e.connectionStartHandle = null;
  }, K = (P) => {
    const w = im(P), _ = w ? null : On(P) ? P : c(P.id);
    return !w && !_ ? [null, null, w] : [w ? P : nr(_), _, w];
  }, ee = (P, w = !0, _ = e.nodes) => {
    const [C, V, ie] = K(P);
    if (!C)
      return [];
    const ae = [];
    for (const me of _ || e.nodes) {
      if (!ie && (me.id === V.id || !me.computedPosition))
        continue;
      const pe = nr(me), be = or(pe, C);
      (w && be > 0 || be >= pe.width * pe.height || be >= Number(C.width) * Number(C.height)) && ae.push(me);
    }
    return ae;
  }, le = (P, w, _ = !0) => {
    const [C] = K(P);
    if (!C)
      return !1;
    const V = or(C, w);
    return _ && V > 0 || V >= Number(C.width) * Number(C.height);
  }, ye = (P) => {
    const { viewport: w, dimensions: _, d3Zoom: C, d3Selection: V, translateExtent: ie } = e;
    if (!C || !V || !P.x && !P.y)
      return !1;
    const ae = yn.translate(w.x + P.x, w.y + P.y).scale(w.zoom), me = [
      [0, 0],
      [_.width, _.height]
    ], pe = C.constrain()(ae, me, ie), be = e.viewport.x !== pe.x || e.viewport.y !== pe.y || e.viewport.zoom !== pe.k;
    return C.transform(V, pe), be;
  }, ve = (P) => {
    const w = P instanceof Function ? P(e) : P, _ = [
      "d3Zoom",
      "d3Selection",
      "d3ZoomHandler",
      "viewportRef",
      "vueFlowRef",
      "dimensions",
      "hooks"
    ];
    Ve(w.defaultEdgeOptions) && (e.defaultEdgeOptions = w.defaultEdgeOptions);
    const C = w.modelValue || w.nodes || w.edges ? [] : void 0;
    C && (w.modelValue && C.push(...w.modelValue), w.nodes && C.push(...w.nodes), w.edges && C.push(...w.edges), M(C));
    const V = () => {
      Ve(w.maxZoom) && O(w.maxZoom), Ve(w.minZoom) && x(w.minZoom), Ve(w.translateExtent) && G(w.translateExtent);
    };
    for (const ie of Object.keys(w)) {
      const ae = ie, me = w[ae];
      ![...qm, ..._].includes(ae) && Ve(me) && (e[ae] = me);
    }
    Ji(() => e.d3Zoom).not.toBeNull().then(V), e.initialized || (e.initialized = !0);
  };
  return {
    updateNodePositions: d,
    updateNodeDimensions: f,
    setElements: M,
    setNodes: I,
    setEdges: B,
    addNodes: J,
    addEdges: y,
    removeNodes: R,
    removeEdges: S,
    findNode: c,
    findEdge: u,
    updateEdge: U,
    updateEdgeData: Y,
    updateNode: Q,
    updateNodeData: oe,
    applyEdgeChanges: W,
    applyNodeChanges: j,
    addSelectedElements: m,
    addSelectedNodes: b,
    addSelectedEdges: k,
    setMinZoom: x,
    setMaxZoom: O,
    setTranslateExtent: G,
    setNodeExtent: X,
    setPaneClickDistance: N,
    removeSelectedElements: g,
    removeSelectedNodes: p,
    removeSelectedEdges: v,
    startConnection: L,
    updateConnection: q,
    endConnection: F,
    setInteractive: T,
    setState: ve,
    getIntersectingNodes: ee,
    getIncomers: a,
    getOutgoers: i,
    getConnectedEdges: l,
    getHandleConnections: s,
    isNodeIntersecting: le,
    panBy: ye,
    fitView: (P) => o.value.fitView(P),
    zoomIn: (P) => o.value.zoomIn(P),
    zoomOut: (P) => o.value.zoomOut(P),
    zoomTo: (P, w) => o.value.zoomTo(P, w),
    setViewport: (P, w) => o.value.setViewport(P, w),
    setTransform: (P, w) => o.value.setTransform(P, w),
    getViewport: () => o.value.getViewport(),
    getTransform: () => o.value.getTransform(),
    setCenter: (P, w, _) => o.value.setCenter(P, w, _),
    fitBounds: (P, w) => o.value.fitBounds(P, w),
    project: (P) => o.value.project(P),
    screenToFlowCoordinate: (P) => o.value.screenToFlowCoordinate(P),
    flowToScreenCoordinate: (P) => o.value.flowToScreenCoordinate(P),
    toObject: () => {
      const P = [], w = [];
      for (const _ of e.nodes) {
        const {
          computedPosition: C,
          handleBounds: V,
          selected: ie,
          dimensions: ae,
          isParent: me,
          resizing: pe,
          dragging: be,
          events: ke,
          ...Se
        } = _;
        P.push(Se);
      }
      for (const _ of e.edges) {
        const { selected: C, sourceNode: V, targetNode: ie, events: ae, ...me } = _;
        w.push(me);
      }
      return JSON.parse(
        JSON.stringify({
          nodes: P,
          edges: w,
          position: [e.viewport.x, e.viewport.y],
          zoom: e.viewport.zoom,
          viewport: e.viewport
        })
      );
    },
    fromObject: (P) => new Promise((w) => {
      const { nodes: _, edges: C, position: V, zoom: ie, viewport: ae } = P;
      _ && I(_), C && B(C);
      const [me, pe] = ae?.x && ae?.y ? [ae.x, ae.y] : V ?? [null, null];
      if (me && pe) {
        const be = ae?.zoom || ie || e.viewport.zoom;
        return Ji(() => o.value.viewportInitialized).toBe(!0).then(() => {
          o.value.setViewport({
            x: me,
            y: pe,
            zoom: be
          }).then(() => {
            w(!0);
          });
        });
      } else
        w(!0);
    }),
    updateNodeInternals: r,
    viewportHelper: o,
    $reset: () => {
      const P = Tc();
      if (e.edges = [], e.nodes = [], e.d3Zoom && e.d3Selection) {
        const w = yn.translate(P.defaultViewport.x ?? 0, P.defaultViewport.y ?? 0).scale(on(P.defaultViewport.zoom ?? 1, P.minZoom, P.maxZoom)), _ = e.viewportRef.getBoundingClientRect(), C = [
          [0, 0],
          [_.width, _.height]
        ], V = e.d3Zoom.constrain()(w, C, P.translateExtent);
        e.d3Zoom.transform(e.d3Selection, V);
      }
      ve(P);
    },
    $destroy: () => {
    }
  };
}
const Wm = ["data-id", "data-handleid", "data-nodeid", "data-handlepos"], Km = {
  name: "Handle",
  compatConfig: { MODE: 3 }
}, vt = /* @__PURE__ */ $e({
  ...Km,
  props: {
    id: { default: null },
    type: {},
    position: { default: () => de.Top },
    isValidConnection: { type: Function },
    connectable: { type: [Boolean, Number, String, Function], default: void 0 },
    connectableStart: { type: Boolean, default: !0 },
    connectableEnd: { type: Boolean, default: !0 }
  },
  setup(e, { expose: t }) {
    const n = bf(e, ["position", "connectable", "connectableStart", "connectableEnd", "id"]), o = De(() => n.type ?? "source"), r = De(() => n.isValidConnection ?? null), {
      id: a,
      connectionStartHandle: i,
      connectionClickStartHandle: l,
      connectionEndHandle: s,
      vueFlowRef: c,
      nodesConnectable: u,
      noDragClassName: d,
      noPanClassName: f
    } = ze(), { id: h, node: b, nodeEl: k, connectedEdges: m } = Cc(), p = ue(), v = De(() => typeof e.connectableStart < "u" ? e.connectableStart : !0), g = De(() => typeof e.connectableEnd < "u" ? e.connectableEnd : !0), x = De(
      () => {
        var B, M, J, y, R, S;
        return ((B = i.value) == null ? void 0 : B.nodeId) === h && ((M = i.value) == null ? void 0 : M.id) === e.id && ((J = i.value) == null ? void 0 : J.type) === o.value || ((y = s.value) == null ? void 0 : y.nodeId) === h && ((R = s.value) == null ? void 0 : R.id) === e.id && ((S = s.value) == null ? void 0 : S.type) === o.value;
      }
    ), O = De(
      () => {
        var B, M, J;
        return ((B = l.value) == null ? void 0 : B.nodeId) === h && ((M = l.value) == null ? void 0 : M.id) === e.id && ((J = l.value) == null ? void 0 : J.type) === o.value;
      }
    ), { handlePointerDown: G, handleClick: X } = Nc({
      nodeId: h,
      handleId: e.id,
      isValidConnection: r,
      type: o
    }), N = ne(() => typeof e.connectable == "string" && e.connectable === "single" ? !m.value.some((B) => {
      const M = B[`${o.value}Handle`];
      return B[o.value] !== h ? !1 : M ? M === e.id : !0;
    }) : typeof e.connectable == "number" ? m.value.filter((B) => {
      const M = B[`${o.value}Handle`];
      return B[o.value] !== h ? !1 : M ? M === e.id : !0;
    }).length < e.connectable : typeof e.connectable == "function" ? e.connectable(b, m.value) : Ve(e.connectable) ? e.connectable : u.value);
    st(() => {
      var B;
      if (!b.dimensions.width || !b.dimensions.height)
        return;
      const M = (B = b.handleBounds[o.value]) == null ? void 0 : B.find((j) => j.id === e.id);
      if (!c.value || M)
        return;
      const J = c.value.querySelector(".vue-flow__transformationpane");
      if (!k.value || !p.value || !J || !e.id)
        return;
      const y = k.value.getBoundingClientRect(), R = p.value.getBoundingClientRect(), S = window.getComputedStyle(J), { m22: U } = new window.DOMMatrixReadOnly(S.transform), Y = {
        id: e.id,
        position: e.position,
        x: (R.left - y.left) / U,
        y: (R.top - y.top) / U,
        type: o.value,
        nodeId: h,
        ...yr(p.value)
      };
      b.handleBounds[o.value] = [...b.handleBounds[o.value] ?? [], Y];
    });
    function T(B) {
      const M = La(B);
      N.value && v.value && (M && B.button === 0 || !M) && G(B);
    }
    function I(B) {
      !h || !l.value && !v.value || N.value && X(B);
    }
    return t({
      handleClick: X,
      handlePointerDown: G,
      onClick: I,
      onPointerDown: T
    }), (B, M) => (A(), H("div", {
      ref_key: "handle",
      ref: p,
      "data-id": `${te(a)}-${te(h)}-${e.id}-${o.value}`,
      "data-handleid": e.id,
      "data-nodeid": te(h),
      "data-handlepos": B.position,
      class: Ce(["vue-flow__handle", [
        `vue-flow__handle-${B.position}`,
        `vue-flow__handle-${e.id}`,
        te(d),
        te(f),
        o.value,
        {
          connectable: N.value,
          connecting: O.value,
          connectablestart: v.value,
          connectableend: g.value,
          connectionindicator: N.value && (v.value && !x.value || g.value && x.value)
        }
      ]]),
      onMousedown: T,
      onTouchstartPassive: T,
      onClick: I
    }, [
      Pe(B.$slots, "default", { id: B.id })
    ], 42, Wm));
  }
}), _r = function({
  sourcePosition: e = de.Bottom,
  targetPosition: t = de.Top,
  label: n,
  connectable: o = !0,
  isValidTargetPos: r,
  isValidSourcePos: a,
  data: i
}) {
  const l = i.label ?? n;
  return [
    Ae(vt, { type: "target", position: t, connectable: o, isValidConnection: r }),
    typeof l != "string" && l ? Ae(l) : Ae(we, [l]),
    Ae(vt, { type: "source", position: e, connectable: o, isValidConnection: a })
  ];
};
_r.props = ["sourcePosition", "targetPosition", "label", "isValidTargetPos", "isValidSourcePos", "connectable", "data"];
_r.inheritAttrs = !1;
_r.compatConfig = { MODE: 3 };
const jm = _r, kr = function({
  targetPosition: e = de.Top,
  label: t,
  connectable: n = !0,
  isValidTargetPos: o,
  data: r
}) {
  const a = r.label ?? t;
  return [
    Ae(vt, { type: "target", position: e, connectable: n, isValidConnection: o }),
    typeof a != "string" && a ? Ae(a) : Ae(we, [a])
  ];
};
kr.props = ["targetPosition", "label", "isValidTargetPos", "connectable", "data"];
kr.inheritAttrs = !1;
kr.compatConfig = { MODE: 3 };
const Zm = kr, xr = function({
  sourcePosition: e = de.Bottom,
  label: t,
  connectable: n = !0,
  isValidSourcePos: o,
  data: r
}) {
  const a = r.label ?? t;
  return [
    typeof a != "string" && a ? Ae(a) : Ae(we, [a]),
    Ae(vt, { type: "source", position: e, connectable: n, isValidConnection: o })
  ];
};
xr.props = ["sourcePosition", "label", "isValidSourcePos", "connectable", "data"];
xr.inheritAttrs = !1;
xr.compatConfig = { MODE: 3 };
const Jm = xr, Qm = ["transform"], ey = ["width", "height", "x", "y", "rx", "ry"], ty = ["y"], ny = {
  name: "EdgeText",
  compatConfig: { MODE: 3 }
}, oy = /* @__PURE__ */ $e({
  ...ny,
  props: {
    x: {},
    y: {},
    label: {},
    labelStyle: { default: () => ({}) },
    labelShowBg: { type: Boolean, default: !0 },
    labelBgStyle: { default: () => ({}) },
    labelBgPadding: { default: () => [2, 4] },
    labelBgBorderRadius: { default: 2 }
  },
  setup(e) {
    const t = ue({ x: 0, y: 0, width: 0, height: 0 }), n = ue(null), o = ne(() => `translate(${e.x - t.value.width / 2} ${e.y - t.value.height / 2})`);
    st(r), Ee([() => e.x, () => e.y, n, () => e.label], r);
    function r() {
      if (!n.value)
        return;
      const a = n.value.getBBox();
      (a.width !== t.value.width || a.height !== t.value.height) && (t.value = a);
    }
    return (a, i) => (A(), H("g", {
      transform: o.value,
      class: "vue-flow__edge-textwrapper"
    }, [
      a.labelShowBg ? (A(), H("rect", {
        key: 0,
        class: "vue-flow__edge-textbg",
        width: `${t.value.width + 2 * a.labelBgPadding[0]}px`,
        height: `${t.value.height + 2 * a.labelBgPadding[1]}px`,
        x: -a.labelBgPadding[0],
        y: -a.labelBgPadding[1],
        style: Re(a.labelBgStyle),
        rx: a.labelBgBorderRadius,
        ry: a.labelBgBorderRadius
      }, null, 12, ey)) : ce("", !0),
      D("text", We(a.$attrs, {
        ref_key: "el",
        ref: n,
        class: "vue-flow__edge-text",
        y: t.value.height / 2,
        dy: "0.3em",
        style: a.labelStyle
      }), [
        Pe(a.$slots, "default", {}, () => [
          typeof a.label != "string" ? (A(), Te(Lt(a.label), { key: 0 })) : (A(), H(we, { key: 1 }, [
            bt(he(a.label), 1)
          ], 64))
        ])
      ], 16, ty)
    ], 8, Qm));
  }
}), ry = ["id", "d", "marker-end", "marker-start"], iy = ["d", "stroke-width"], ay = {
  name: "BaseEdge",
  inheritAttrs: !1,
  compatConfig: { MODE: 3 }
}, Er = /* @__PURE__ */ $e({
  ...ay,
  props: {
    id: {},
    labelX: {},
    labelY: {},
    path: {},
    label: {},
    markerStart: {},
    markerEnd: {},
    interactionWidth: { default: 20 },
    labelStyle: {},
    labelShowBg: { type: Boolean },
    labelBgStyle: {},
    labelBgPadding: {},
    labelBgBorderRadius: {}
  },
  setup(e, { expose: t }) {
    const n = ue(null), o = ue(null), r = ue(null), a = Ca();
    return t({
      pathEl: n,
      interactionEl: o,
      labelEl: r
    }), (i, l) => (A(), H(we, null, [
      D("path", We(te(a), {
        id: i.id,
        ref_key: "pathEl",
        ref: n,
        d: i.path,
        class: "vue-flow__edge-path",
        "marker-end": i.markerEnd,
        "marker-start": i.markerStart
      }), null, 16, ry),
      i.interactionWidth ? (A(), H("path", {
        key: 0,
        ref_key: "interactionEl",
        ref: o,
        fill: "none",
        d: i.path,
        "stroke-width": i.interactionWidth,
        "stroke-opacity": 0,
        class: "vue-flow__edge-interaction"
      }, null, 8, iy)) : ce("", !0),
      i.label && i.labelX && i.labelY ? (A(), Te(oy, {
        key: 1,
        ref_key: "labelEl",
        ref: r,
        x: i.labelX,
        y: i.labelY,
        label: i.label,
        "label-show-bg": i.labelShowBg,
        "label-bg-style": i.labelBgStyle,
        "label-bg-padding": i.labelBgPadding,
        "label-bg-border-radius": i.labelBgBorderRadius,
        "label-style": i.labelStyle
      }, null, 8, ["x", "y", "label", "label-show-bg", "label-bg-style", "label-bg-padding", "label-bg-border-radius", "label-style"])) : ce("", !0)
    ], 64));
  }
});
function Ic({
  sourceX: e,
  sourceY: t,
  targetX: n,
  targetY: o
}) {
  const r = Math.abs(n - e) / 2, a = n < e ? n + r : n - r, i = Math.abs(o - t) / 2, l = o < t ? o + i : o - i;
  return [a, l, r, i];
}
function Dc({
  sourceX: e,
  sourceY: t,
  targetX: n,
  targetY: o,
  sourceControlX: r,
  sourceControlY: a,
  targetControlX: i,
  targetControlY: l
}) {
  const s = e * 0.125 + r * 0.375 + i * 0.375 + n * 0.125, c = t * 0.125 + a * 0.375 + l * 0.375 + o * 0.125, u = Math.abs(s - e), d = Math.abs(c - t);
  return [s, c, u, d];
}
function No(e, t) {
  return e >= 0 ? 0.5 * e : t * 25 * Math.sqrt(-e);
}
function Kl({ pos: e, x1: t, y1: n, x2: o, y2: r, c: a }) {
  let i, l;
  switch (e) {
    case de.Left:
      i = t - No(t - o, a), l = n;
      break;
    case de.Right:
      i = t + No(o - t, a), l = n;
      break;
    case de.Top:
      i = t, l = n - No(n - r, a);
      break;
    case de.Bottom:
      i = t, l = n + No(r - n, a);
      break;
  }
  return [i, l];
}
function Ac(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: o = de.Bottom,
    targetX: r,
    targetY: a,
    targetPosition: i = de.Top,
    curvature: l = 0.25
  } = e, [s, c] = Kl({
    pos: o,
    x1: t,
    y1: n,
    x2: r,
    y2: a,
    c: l
  }), [u, d] = Kl({
    pos: i,
    x1: r,
    y1: a,
    x2: t,
    y2: n,
    c: l
  }), [f, h, b, k] = Dc({
    sourceX: t,
    sourceY: n,
    targetX: r,
    targetY: a,
    sourceControlX: s,
    sourceControlY: c,
    targetControlX: u,
    targetControlY: d
  });
  return [
    `M${t},${n} C${s},${c} ${u},${d} ${r},${a}`,
    f,
    h,
    b,
    k
  ];
}
function jl({ pos: e, x1: t, y1: n, x2: o, y2: r }) {
  let a, i;
  switch (e) {
    case de.Left:
    case de.Right:
      a = 0.5 * (t + o), i = n;
      break;
    case de.Top:
    case de.Bottom:
      a = t, i = 0.5 * (n + r);
      break;
  }
  return [a, i];
}
function Pc(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: o = de.Bottom,
    targetX: r,
    targetY: a,
    targetPosition: i = de.Top
  } = e, [l, s] = jl({
    pos: o,
    x1: t,
    y1: n,
    x2: r,
    y2: a
  }), [c, u] = jl({
    pos: i,
    x1: r,
    y1: a,
    x2: t,
    y2: n
  }), [d, f, h, b] = Dc({
    sourceX: t,
    sourceY: n,
    targetX: r,
    targetY: a,
    sourceControlX: l,
    sourceControlY: s,
    targetControlX: c,
    targetControlY: u
  });
  return [
    `M${t},${n} C${l},${s} ${c},${u} ${r},${a}`,
    d,
    f,
    h,
    b
  ];
}
const Zl = {
  [de.Left]: { x: -1, y: 0 },
  [de.Right]: { x: 1, y: 0 },
  [de.Top]: { x: 0, y: -1 },
  [de.Bottom]: { x: 0, y: 1 }
};
function ly({
  source: e,
  sourcePosition: t = de.Bottom,
  target: n
}) {
  return t === de.Left || t === de.Right ? e.x < n.x ? { x: 1, y: 0 } : { x: -1, y: 0 } : e.y < n.y ? { x: 0, y: 1 } : { x: 0, y: -1 };
}
function Jl(e, t) {
  return Math.sqrt((t.x - e.x) ** 2 + (t.y - e.y) ** 2);
}
function sy({
  source: e,
  sourcePosition: t = de.Bottom,
  target: n,
  targetPosition: o = de.Top,
  center: r,
  offset: a
}) {
  const i = Zl[t], l = Zl[o], s = { x: e.x + i.x * a, y: e.y + i.y * a }, c = { x: n.x + l.x * a, y: n.y + l.y * a }, u = ly({
    source: s,
    sourcePosition: t,
    target: c
  }), d = u.x !== 0 ? "x" : "y", f = u[d];
  let h, b, k;
  const m = { x: 0, y: 0 }, p = { x: 0, y: 0 }, [v, g, x, O] = Ic({
    sourceX: e.x,
    sourceY: e.y,
    targetX: n.x,
    targetY: n.y
  });
  if (i[d] * l[d] === -1) {
    b = r.x ?? v, k = r.y ?? g;
    const X = [
      { x: b, y: s.y },
      { x: b, y: c.y }
    ], N = [
      { x: s.x, y: k },
      { x: c.x, y: k }
    ];
    i[d] === f ? h = d === "x" ? X : N : h = d === "x" ? N : X;
  } else {
    const X = [{ x: s.x, y: c.y }], N = [{ x: c.x, y: s.y }];
    if (d === "x" ? h = i.x === f ? N : X : h = i.y === f ? X : N, t === o) {
      const J = Math.abs(e[d] - n[d]);
      if (J <= a) {
        const y = Math.min(a - 1, a - J);
        i[d] === f ? m[d] = (s[d] > e[d] ? -1 : 1) * y : p[d] = (c[d] > n[d] ? -1 : 1) * y;
      }
    }
    if (t !== o) {
      const J = d === "x" ? "y" : "x", y = i[d] === l[J], R = s[J] > c[J], S = s[J] < c[J];
      (i[d] === 1 && (!y && R || y && S) || i[d] !== 1 && (!y && S || y && R)) && (h = d === "x" ? X : N);
    }
    const T = { x: s.x + m.x, y: s.y + m.y }, I = { x: c.x + p.x, y: c.y + p.y }, B = Math.max(Math.abs(T.x - h[0].x), Math.abs(I.x - h[0].x)), M = Math.max(Math.abs(T.y - h[0].y), Math.abs(I.y - h[0].y));
    B >= M ? (b = (T.x + I.x) / 2, k = h[0].y) : (b = h[0].x, k = (T.y + I.y) / 2);
  }
  return [[
    e,
    { x: s.x + m.x, y: s.y + m.y },
    ...h,
    { x: c.x + p.x, y: c.y + p.y },
    n
  ], b, k, x, O];
}
function uy(e, t, n, o) {
  const r = Math.min(Jl(e, t) / 2, Jl(t, n) / 2, o), { x: a, y: i } = t;
  if (e.x === a && a === n.x || e.y === i && i === n.y)
    return `L${a} ${i}`;
  if (e.y === i) {
    const c = e.x < n.x ? -1 : 1, u = e.y < n.y ? 1 : -1;
    return `L ${a + r * c},${i}Q ${a},${i} ${a},${i + r * u}`;
  }
  const l = e.x < n.x ? 1 : -1, s = e.y < n.y ? -1 : 1;
  return `L ${a},${i + r * s}Q ${a},${i} ${a + r * l},${i}`;
}
function da(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: o = de.Bottom,
    targetX: r,
    targetY: a,
    targetPosition: i = de.Top,
    borderRadius: l = 5,
    centerX: s,
    centerY: c,
    offset: u = 20
  } = e, [d, f, h, b, k] = sy({
    source: { x: t, y: n },
    sourcePosition: o,
    target: { x: r, y: a },
    targetPosition: i,
    center: { x: s, y: c },
    offset: u
  });
  return [d.reduce((p, v, g) => {
    let x;
    return g > 0 && g < d.length - 1 ? x = uy(d[g - 1], v, d[g + 1], l) : x = `${g === 0 ? "M" : "L"}${v.x} ${v.y}`, p += x, p;
  }, ""), f, h, b, k];
}
function cy(e) {
  const { sourceX: t, sourceY: n, targetX: o, targetY: r } = e, [a, i, l, s] = Ic({
    sourceX: t,
    sourceY: n,
    targetX: o,
    targetY: r
  });
  return [`M ${t},${n}L ${o},${r}`, a, i, l, s];
}
const dy = $e({
  name: "StraightEdge",
  props: [
    "label",
    "labelStyle",
    "labelShowBg",
    "labelBgStyle",
    "labelBgPadding",
    "labelBgBorderRadius",
    "sourceY",
    "sourceX",
    "targetX",
    "targetY",
    "markerEnd",
    "markerStart",
    "interactionWidth"
  ],
  compatConfig: { MODE: 3 },
  setup(e, { attrs: t }) {
    return () => {
      const [n, o, r] = cy(e);
      return Ae(Er, {
        path: n,
        labelX: o,
        labelY: r,
        ...t,
        ...e
      });
    };
  }
}), fy = dy, hy = $e({
  name: "SmoothStepEdge",
  props: [
    "sourcePosition",
    "targetPosition",
    "label",
    "labelStyle",
    "labelShowBg",
    "labelBgStyle",
    "labelBgPadding",
    "labelBgBorderRadius",
    "sourceY",
    "sourceX",
    "targetX",
    "targetY",
    "borderRadius",
    "markerEnd",
    "markerStart",
    "interactionWidth",
    "offset"
  ],
  compatConfig: { MODE: 3 },
  setup(e, { attrs: t }) {
    return () => {
      const [n, o, r] = da({
        ...e,
        sourcePosition: e.sourcePosition ?? de.Bottom,
        targetPosition: e.targetPosition ?? de.Top
      });
      return Ae(Er, {
        path: n,
        labelX: o,
        labelY: r,
        ...t,
        ...e
      });
    };
  }
}), Oc = hy, py = $e({
  name: "StepEdge",
  props: [
    "sourcePosition",
    "targetPosition",
    "label",
    "labelStyle",
    "labelShowBg",
    "labelBgStyle",
    "labelBgPadding",
    "labelBgBorderRadius",
    "sourceY",
    "sourceX",
    "targetX",
    "targetY",
    "markerEnd",
    "markerStart",
    "interactionWidth"
  ],
  setup(e, { attrs: t }) {
    return () => Ae(Oc, { ...e, ...t, borderRadius: 0 });
  }
}), gy = py, vy = $e({
  name: "BezierEdge",
  props: [
    "sourcePosition",
    "targetPosition",
    "label",
    "labelStyle",
    "labelShowBg",
    "labelBgStyle",
    "labelBgPadding",
    "labelBgBorderRadius",
    "sourceY",
    "sourceX",
    "targetX",
    "targetY",
    "curvature",
    "markerEnd",
    "markerStart",
    "interactionWidth"
  ],
  compatConfig: { MODE: 3 },
  setup(e, { attrs: t }) {
    return () => {
      const [n, o, r] = Ac({
        ...e,
        sourcePosition: e.sourcePosition ?? de.Bottom,
        targetPosition: e.targetPosition ?? de.Top
      });
      return Ae(Er, {
        path: n,
        labelX: o,
        labelY: r,
        ...t,
        ...e
      });
    };
  }
}), my = vy, yy = $e({
  name: "SimpleBezierEdge",
  props: [
    "sourcePosition",
    "targetPosition",
    "label",
    "labelStyle",
    "labelShowBg",
    "labelBgStyle",
    "labelBgPadding",
    "labelBgBorderRadius",
    "sourceY",
    "sourceX",
    "targetX",
    "targetY",
    "markerEnd",
    "markerStart",
    "interactionWidth"
  ],
  compatConfig: { MODE: 3 },
  setup(e, { attrs: t }) {
    return () => {
      const [n, o, r] = Pc({
        ...e,
        sourcePosition: e.sourcePosition ?? de.Bottom,
        targetPosition: e.targetPosition ?? de.Top
      });
      return Ae(Er, {
        path: n,
        labelX: o,
        labelY: r,
        ...t,
        ...e
      });
    };
  }
}), by = yy, wy = {
  input: Jm,
  default: jm,
  output: Zm
}, _y = {
  default: my,
  straight: fy,
  step: gy,
  smoothstep: Oc,
  simplebezier: by
};
function ky(e, t, n) {
  const o = ne(() => (k) => t.value.get(k)), r = ne(() => (k) => n.value.get(k)), a = ne(() => {
    const k = {
      ..._y,
      ...e.edgeTypes
    }, m = Object.keys(k);
    for (const p of e.edges)
      p.type && !m.includes(p.type) && (k[p.type] = p.type);
    return k;
  }), i = ne(() => {
    const k = {
      ...wy,
      ...e.nodeTypes
    }, m = Object.keys(k);
    for (const p of e.nodes)
      p.type && !m.includes(p.type) && (k[p.type] = p.type);
    return k;
  }), l = ne(() => e.onlyRenderVisibleElements ? mc(
    e.nodes,
    {
      x: 0,
      y: 0,
      width: e.dimensions.width,
      height: e.dimensions.height
    },
    e.viewport,
    !0
  ) : e.nodes), s = ne(() => {
    if (e.onlyRenderVisibleElements) {
      const k = [];
      for (const m of e.edges) {
        const p = t.value.get(m.source), v = t.value.get(m.target);
        ym({
          sourcePos: p.computedPosition || { x: 0, y: 0 },
          targetPos: v.computedPosition || { x: 0, y: 0 },
          sourceWidth: p.dimensions.width,
          sourceHeight: p.dimensions.height,
          targetWidth: v.dimensions.width,
          targetHeight: v.dimensions.height,
          width: e.dimensions.width,
          height: e.dimensions.height,
          viewport: e.viewport
        }) && k.push(m);
      }
      return k;
    }
    return e.edges;
  }), c = ne(() => [...l.value, ...s.value]), u = ne(() => {
    const k = [];
    for (const m of e.nodes)
      m.selected && k.push(m);
    return k;
  }), d = ne(() => {
    const k = [];
    for (const m of e.edges)
      m.selected && k.push(m);
    return k;
  }), f = ne(() => [
    ...u.value,
    ...d.value
  ]), h = ne(() => {
    const k = [];
    for (const m of e.nodes)
      m.dimensions.width && m.dimensions.height && m.handleBounds !== void 0 && k.push(m);
    return k;
  }), b = ne(
    () => l.value.length > 0 && h.value.length === l.value.length
  );
  return {
    getNode: o,
    getEdge: r,
    getElements: c,
    getEdgeTypes: a,
    getNodeTypes: i,
    getEdges: s,
    getNodes: l,
    getSelectedElements: f,
    getSelectedNodes: u,
    getSelectedEdges: d,
    getNodesInitialized: h,
    areNodesInitialized: b
  };
}
class qt {
  constructor() {
    this.currentId = 0, this.flows = /* @__PURE__ */ new Map();
  }
  static getInstance() {
    var t;
    const n = (t = kn()) == null ? void 0 : t.appContext.app, o = n?.config.globalProperties.$vueFlowStorage ?? qt.instance;
    return qt.instance = o ?? new qt(), n && (n.config.globalProperties.$vueFlowStorage = qt.instance), qt.instance;
  }
  set(t, n) {
    return this.flows.set(t, n);
  }
  get(t) {
    return this.flows.get(t);
  }
  remove(t) {
    return this.flows.delete(t);
  }
  create(t, n) {
    const o = Tc(), r = _f(o), a = {};
    for (const [f, h] of Object.entries(r.hooks)) {
      const b = `on${f.charAt(0).toUpperCase() + f.slice(1)}`;
      a[b] = h.on;
    }
    const i = {};
    for (const [f, h] of Object.entries(r.hooks))
      i[f] = h.trigger;
    const l = ne(() => {
      const f = /* @__PURE__ */ new Map();
      for (const h of r.nodes)
        f.set(h.id, h);
      return f;
    }), s = ne(() => {
      const f = /* @__PURE__ */ new Map();
      for (const h of r.edges)
        f.set(h.id, h);
      return f;
    }), c = ky(r, l, s), u = Xm(r, l, s);
    u.setState({ ...r, ...n });
    const d = {
      ...a,
      ...c,
      ...u,
      ...ph(r),
      nodeLookup: l,
      edgeLookup: s,
      emits: i,
      id: t,
      vueFlowVersion: "1.48.2",
      $destroy: () => {
        this.remove(t);
      }
    };
    return this.set(t, d), d;
  }
  getId() {
    return `vue-flow-${this.currentId++}`;
  }
}
function ze(e) {
  const t = qt.getInstance(), n = Eu(), o = typeof e == "object", r = o ? e : { id: e }, a = r.id, i = a ?? n?.vueFlowId;
  let l;
  if (n) {
    const s = Tt(Wl, null);
    typeof s < "u" && s !== null && (!i || s.id === i) && (l = s);
  }
  if (l || i && (l = t.get(i)), !l || i && l.id !== i) {
    const s = a ?? t.getId(), c = t.create(s, r);
    l = c, (n ?? $u(!0)).run(() => {
      Ee(
        c.applyDefault,
        (d, f, h) => {
          const b = (m) => {
            c.applyNodeChanges(m);
          }, k = (m) => {
            c.applyEdgeChanges(m);
          };
          d ? (c.onNodesChange(b), c.onEdgesChange(k)) : (c.hooks.value.nodesChange.off(b), c.hooks.value.edgesChange.off(k)), h(() => {
            c.hooks.value.nodesChange.off(b), c.hooks.value.edgesChange.off(k);
          });
        },
        { immediate: !0 }
      ), Xn(() => {
        if (l) {
          const d = t.get(l.id);
          d ? d.$destroy() : co(`No store instance found for id ${l.id} in storage.`);
        }
      });
    });
  } else
    o && l.setState(r);
  if (n && (It(Wl, l), n.vueFlowId = l.id), o) {
    const s = kn();
    s?.type.name !== "VueFlow" && l.emits.error(new Ge(He.USEVUEFLOW_OPTIONS));
  }
  return l;
}
function xy(e) {
  const { emits: t, dimensions: n } = ze();
  let o;
  st(() => {
    const r = () => {
      var a, i;
      if (!e.value || !(((i = (a = e.value).checkVisibility) == null ? void 0 : i.call(a)) ?? !0))
        return;
      const l = yr(e.value);
      (l.width === 0 || l.height === 0) && t.error(new Ge(He.MISSING_VIEWPORT_DIMENSIONS)), n.value = { width: l.width || 500, height: l.height || 500 };
    };
    r(), window.addEventListener("resize", r), e.value && (o = new ResizeObserver(() => r()), o.observe(e.value)), lo(() => {
      window.removeEventListener("resize", r), o && e.value && o.unobserve(e.value);
    });
  });
}
const Ey = {
  name: "UserSelection",
  compatConfig: { MODE: 3 }
}, $y = /* @__PURE__ */ $e({
  ...Ey,
  props: {
    userSelectionRect: {}
  },
  setup(e) {
    return (t, n) => (A(), H("div", {
      class: "vue-flow__selection vue-flow__container",
      style: Re({
        width: `${t.userSelectionRect.width}px`,
        height: `${t.userSelectionRect.height}px`,
        transform: `translate(${t.userSelectionRect.x}px, ${t.userSelectionRect.y}px)`
      })
    }, null, 4));
  }
}), Sy = ["tabIndex"], Ny = {
  name: "NodesSelection",
  compatConfig: { MODE: 3 }
}, Cy = /* @__PURE__ */ $e({
  ...Ny,
  setup(e) {
    const { emits: t, viewport: n, getSelectedNodes: o, noPanClassName: r, disableKeyboardA11y: a, userSelectionActive: i } = ze(), l = Mc(), s = ue(null), c = Sc({
      el: s,
      onStart(b) {
        t.selectionDragStart(b), t.nodeDragStart(b);
      },
      onDrag(b) {
        t.selectionDrag(b), t.nodeDrag(b);
      },
      onStop(b) {
        t.selectionDragStop(b), t.nodeDragStop(b);
      }
    });
    st(() => {
      var b;
      a.value || (b = s.value) == null || b.focus({ preventScroll: !0 });
    });
    const u = ne(() => za(o.value)), d = ne(() => ({
      width: `${u.value.width}px`,
      height: `${u.value.height}px`,
      top: `${u.value.y}px`,
      left: `${u.value.x}px`
    }));
    function f(b) {
      t.selectionContextMenu({ event: b, nodes: o.value });
    }
    function h(b) {
      a.value || pn[b.key] && (b.preventDefault(), l(
        {
          x: pn[b.key].x,
          y: pn[b.key].y
        },
        b.shiftKey
      ));
    }
    return (b, k) => !te(i) && u.value.width && u.value.height ? (A(), H("div", {
      key: 0,
      class: Ce(["vue-flow__nodesselection vue-flow__container", te(r)]),
      style: Re({ transform: `translate(${te(n).x}px,${te(n).y}px) scale(${te(n).zoom})` })
    }, [
      D("div", {
        ref_key: "el",
        ref: s,
        class: Ce([{ dragging: te(c) }, "vue-flow__nodesselection-rect"]),
        style: Re(d.value),
        tabIndex: te(a) ? void 0 : -1,
        onContextmenu: f,
        onKeydown: h
      }, null, 46, Sy)
    ], 6)) : ce("", !0);
  }
});
function My(e, t) {
  return {
    x: e.clientX - t.left,
    y: e.clientY - t.top
  };
}
const Ty = {
  name: "Pane",
  compatConfig: { MODE: 3 }
}, Iy = /* @__PURE__ */ $e({
  ...Ty,
  props: {
    isSelecting: { type: Boolean },
    selectionKeyPressed: { type: Boolean }
  },
  setup(e) {
    const {
      vueFlowRef: t,
      nodes: n,
      viewport: o,
      emits: r,
      userSelectionActive: a,
      removeSelectedElements: i,
      userSelectionRect: l,
      elementsSelectable: s,
      nodesSelectionActive: c,
      getSelectedEdges: u,
      getSelectedNodes: d,
      removeNodes: f,
      removeEdges: h,
      selectionMode: b,
      deleteKeyCode: k,
      multiSelectionKeyCode: m,
      multiSelectionActive: p,
      edgeLookup: v,
      nodeLookup: g,
      connectionLookup: x,
      defaultEdgeOptions: O,
      connectionStartHandle: G,
      panOnDrag: X
    } = ze(), N = St(null), T = St(/* @__PURE__ */ new Set()), I = St(/* @__PURE__ */ new Set()), B = St(null), M = De(() => s.value && (e.isSelecting || a.value)), J = De(() => G.value !== null);
    let y = !1, R = !1;
    const S = Hn(k, { actInsideInputWithModifier: !1 }), U = Hn(m);
    Ee(S, (F) => {
      F && (f(d.value), h(u.value), c.value = !1);
    }), Ee(U, (F) => {
      p.value = F;
    });
    function Y(F, K) {
      return (ee) => {
        ee.target === K && F?.(ee);
      };
    }
    function j(F) {
      if (y || J.value) {
        y = !1;
        return;
      }
      r.paneClick(F), i(), c.value = !1;
    }
    function W(F) {
      var K;
      if (Array.isArray(X.value) && ((K = X.value) != null && K.includes(2))) {
        F.preventDefault();
        return;
      }
      r.paneContextMenu(F);
    }
    function Q(F) {
      r.paneScroll(F);
    }
    function oe(F) {
      var K, ee, le;
      if (B.value = ((K = t.value) == null ? void 0 : K.getBoundingClientRect()) ?? null, !s.value || !e.isSelecting || F.button !== 0 || F.target !== N.value || !B.value)
        return;
      (le = (ee = F.target) == null ? void 0 : ee.setPointerCapture) == null || le.call(ee, F.pointerId);
      const { x: ye, y: ve } = My(F, B.value);
      R = !0, y = !1, i(), l.value = {
        width: 0,
        height: 0,
        startX: ye,
        startY: ve,
        x: ye,
        y: ve
      }, r.selectionStart(F);
    }
    function L(F) {
      var K;
      if (!B.value || !l.value)
        return;
      y = !0;
      const { x: ee, y: le } = gt(F, B.value), { startX: ye = 0, startY: ve = 0 } = l.value, _e = {
        startX: ye,
        startY: ve,
        x: ee < ye ? ee : ye,
        y: le < ve ? le : ve,
        width: Math.abs(ee - ye),
        height: Math.abs(le - ve)
      }, re = T.value, se = I.value;
      T.value = new Set(
        mc(n.value, _e, o.value, b.value === Ra.Partial, !0).map(
          (w) => w.id
        )
      ), I.value = /* @__PURE__ */ new Set();
      const P = ((K = O.value) == null ? void 0 : K.selectable) ?? !0;
      for (const w of T.value) {
        const _ = x.value.get(w);
        if (_)
          for (const { edgeId: C } of _.values()) {
            const V = v.value.get(C);
            V && (V.selectable ?? P) && I.value.add(C);
          }
      }
      if (!Xl(re, T.value)) {
        const w = zt(g.value, T.value, !0);
        r.nodesChange(w);
      }
      if (!Xl(se, I.value)) {
        const w = zt(v.value, I.value);
        r.edgesChange(w);
      }
      l.value = _e, a.value = !0, c.value = !1;
    }
    function q(F) {
      var K;
      F.button !== 0 || !R || ((K = F.target) == null || K.releasePointerCapture(F.pointerId), !a.value && l.value && F.target === N.value && j(F), a.value = !1, l.value = null, c.value = T.value.size > 0, r.selectionEnd(F), e.selectionKeyPressed && (y = !1), R = !1);
    }
    return (F, K) => (A(), H("div", {
      ref_key: "container",
      ref: N,
      class: Ce(["vue-flow__pane vue-flow__container", { selection: F.isSelecting }]),
      onClick: K[0] || (K[0] = (ee) => M.value ? void 0 : Y(j, N.value)(ee)),
      onContextmenu: K[1] || (K[1] = (ee) => Y(W, N.value)(ee)),
      onWheelPassive: K[2] || (K[2] = (ee) => Y(Q, N.value)(ee)),
      onPointerenter: K[3] || (K[3] = (ee) => M.value ? void 0 : te(r).paneMouseEnter(ee)),
      onPointerdown: K[4] || (K[4] = (ee) => M.value ? oe(ee) : te(r).paneMouseMove(ee)),
      onPointermove: K[5] || (K[5] = (ee) => M.value ? L(ee) : te(r).paneMouseMove(ee)),
      onPointerup: K[6] || (K[6] = (ee) => M.value ? q(ee) : void 0),
      onPointerleave: K[7] || (K[7] = (ee) => te(r).paneMouseLeave(ee))
    }, [
      Pe(F.$slots, "default"),
      te(a) && te(l) ? (A(), Te($y, {
        key: 0,
        "user-selection-rect": te(l)
      }, null, 8, ["user-selection-rect"])) : ce("", !0),
      te(c) && te(d).length ? (A(), Te(Cy, { key: 1 })) : ce("", !0)
    ], 34));
  }
}), Dy = {
  name: "Transform",
  compatConfig: { MODE: 3 }
}, Ay = /* @__PURE__ */ $e({
  ...Dy,
  setup(e) {
    const { viewport: t, fitViewOnInit: n, fitViewOnInitDone: o } = ze(), r = ne(() => n.value ? !o.value : !1), a = ne(() => `translate(${t.value.x}px,${t.value.y}px) scale(${t.value.zoom})`);
    return (i, l) => (A(), H("div", {
      class: "vue-flow__transformationpane vue-flow__container",
      style: Re({ transform: a.value, opacity: r.value ? 0 : void 0 })
    }, [
      Pe(i.$slots, "default")
    ], 4));
  }
}), Py = {
  name: "Viewport",
  compatConfig: { MODE: 3 }
}, Oy = /* @__PURE__ */ $e({
  ...Py,
  setup(e) {
    const {
      minZoom: t,
      maxZoom: n,
      defaultViewport: o,
      translateExtent: r,
      zoomActivationKeyCode: a,
      selectionKeyCode: i,
      panActivationKeyCode: l,
      panOnScroll: s,
      panOnScrollMode: c,
      panOnScrollSpeed: u,
      panOnDrag: d,
      zoomOnDoubleClick: f,
      zoomOnPinch: h,
      zoomOnScroll: b,
      preventScrolling: k,
      noWheelClassName: m,
      noPanClassName: p,
      emits: v,
      connectionStartHandle: g,
      userSelectionActive: x,
      paneDragging: O,
      d3Zoom: G,
      d3Selection: X,
      d3ZoomHandler: N,
      viewport: T,
      viewportRef: I,
      paneClickDistance: B
    } = ze();
    xy(I);
    const M = St(!1), J = St(!1);
    let y = null, R = !1, S = 0, U = {
      x: 0,
      y: 0,
      zoom: 0
    };
    const Y = Hn(l), j = Hn(i), W = Hn(a), Q = De(
      () => (!j.value || j.value && i.value === !0) && (Y.value || d.value)
    ), oe = De(() => Y.value || s.value), L = De(() => i.value === !0 && Q.value !== !0), q = De(
      () => j.value && i.value !== !0 || x.value || L.value
    ), F = De(() => g.value !== null);
    st(() => {
      if (!I.value) {
        co("Viewport element is missing");
        return;
      }
      const ve = I.value, _e = ve.getBoundingClientRect(), re = Jv().clickDistance(B.value).scaleExtent([t.value, n.value]).translateExtent(r.value), se = rt(ve).call(re), P = se.on("wheel.zoom"), w = yn.translate(o.value.x ?? 0, o.value.y ?? 0).scale(on(o.value.zoom ?? 1, t.value, n.value)), _ = [
        [0, 0],
        [_e.width, _e.height]
      ], C = re.constrain()(w, _, r.value);
      re.transform(se, C), re.wheelDelta(sa), G.value = re, X.value = se, N.value = P, T.value = { x: C.x, y: C.y, zoom: C.k }, re.on("start", (V) => {
        var ie;
        if (!V.sourceEvent)
          return null;
        S = V.sourceEvent.button, M.value = !0;
        const ae = le(V.transform);
        ((ie = V.sourceEvent) == null ? void 0 : ie.type) === "mousedown" && (O.value = !0), U = ae, v.viewportChangeStart(ae), v.moveStart({ event: V, flowTransform: ae });
      }), re.on("end", (V) => {
        if (!V.sourceEvent)
          return null;
        if (M.value = !1, O.value = !1, K(Q.value, S ?? 0) && !R && v.paneContextMenu(V.sourceEvent), R = !1, ee(U, V.transform)) {
          const ie = le(V.transform);
          U = ie, v.viewportChangeEnd(ie), v.moveEnd({ event: V, flowTransform: ie });
        }
      }), re.filter((V) => {
        var ie;
        const ae = W.value || b.value, me = h.value && V.ctrlKey, pe = V.button, be = V.type === "wheel";
        if (pe === 1 && V.type === "mousedown" && (ye(V, "vue-flow__node") || ye(V, "vue-flow__edge")))
          return !0;
        if (!Q.value && !ae && !oe.value && !f.value && !h.value || x.value || F.value && !be || !f.value && V.type === "dblclick" || ye(V, m.value) && be || ye(V, p.value) && (!be || oe.value && be && !W.value) || !h.value && V.ctrlKey && be || !ae && !oe.value && !me && be)
          return !1;
        if (!h && V.type === "touchstart" && ((ie = V.touches) == null ? void 0 : ie.length) > 1)
          return V.preventDefault(), !1;
        if (!Q.value && (V.type === "mousedown" || V.type === "touchstart") || L.value && Array.isArray(d.value) && d.value.includes(0) && pe === 0 || Array.isArray(d.value) && !d.value.includes(pe) && (V.type === "mousedown" || V.type === "touchstart"))
          return !1;
        const ke = Array.isArray(d.value) && d.value.includes(pe) || i.value === !0 && Array.isArray(d.value) && !d.value.includes(0) || !pe || pe <= 1;
        return (!V.ctrlKey || Y.value || be) && ke;
      }), Ee(
        [x, Q],
        () => {
          x.value && !M.value ? re.on("zoom", null) : x.value || re.on("zoom", (V) => {
            T.value = { x: V.transform.x, y: V.transform.y, zoom: V.transform.k };
            const ie = le(V.transform);
            R = K(Q.value, S ?? 0), v.viewportChange(ie), v.move({ event: V, flowTransform: ie });
          });
        },
        { immediate: !0 }
      ), Ee(
        [x, oe, c, W, h, k, m],
        () => {
          oe.value && !W.value && !x.value ? se.on(
            "wheel.zoom",
            (V) => {
              if (ye(V, m.value))
                return !1;
              const ie = W.value || b.value, ae = h.value && V.ctrlKey;
              if (!(!k.value || oe.value || ie || ae))
                return !1;
              V.preventDefault(), V.stopImmediatePropagation();
              const pe = se.property("__zoom").k || 1, be = no();
              if (!Y.value && V.ctrlKey && h.value && be) {
                const xn = ht(V), Cr = sa(V), an = pe * 2 ** Cr;
                re.scaleTo(se, an, xn, V);
                return;
              }
              const ke = V.deltaMode === 1 ? 20 : 1;
              let Se = c.value === Vn.Vertical ? 0 : V.deltaX * ke, nt = c.value === Vn.Horizontal ? 0 : V.deltaY * ke;
              !be && V.shiftKey && c.value !== Vn.Vertical && !Se && nt && (Se = nt, nt = 0), re.translateBy(
                se,
                -(Se / pe) * u.value,
                -(nt / pe) * u.value
              );
              const Ye = le(se.property("__zoom"));
              y && clearTimeout(y), J.value ? (v.move({ event: V, flowTransform: Ye }), v.viewportChange(Ye), y = setTimeout(() => {
                v.moveEnd({ event: V, flowTransform: Ye }), v.viewportChangeEnd(Ye), J.value = !1;
              }, 150)) : (J.value = !0, v.moveStart({ event: V, flowTransform: Ye }), v.viewportChangeStart(Ye));
            },
            { passive: !1 }
          ) : typeof P < "u" && se.on(
            "wheel.zoom",
            function(V, ie) {
              const ae = !k.value && V.type === "wheel" && !V.ctrlKey, me = W.value || b.value, pe = h.value && V.ctrlKey;
              if (!me && !s.value && !pe && V.type === "wheel" || ae || ye(V, m.value))
                return null;
              V.preventDefault(), P.call(this, V, ie);
            },
            { passive: !1 }
          );
        },
        { immediate: !0 }
      );
    });
    function K(ve, _e) {
      return _e === 2 && Array.isArray(ve) && ve.includes(2);
    }
    function ee(ve, _e) {
      return ve.x !== _e.x && !Number.isNaN(_e.x) || ve.y !== _e.y && !Number.isNaN(_e.y) || ve.zoom !== _e.k && !Number.isNaN(_e.k);
    }
    function le(ve) {
      return {
        x: ve.x,
        y: ve.y,
        zoom: ve.k
      };
    }
    function ye(ve, _e) {
      return ve.target.closest(`.${_e}`);
    }
    return (ve, _e) => (A(), H("div", {
      ref_key: "viewportRef",
      ref: I,
      class: "vue-flow__viewport vue-flow__container"
    }, [
      Ie(Iy, {
        "is-selecting": q.value,
        "selection-key-pressed": te(j),
        class: Ce({
          connecting: F.value,
          dragging: te(O),
          draggable: te(d) === !0 || Array.isArray(te(d)) && te(d).includes(0)
        })
      }, {
        default: Ue(() => [
          Ie(Ay, null, {
            default: Ue(() => [
              Pe(ve.$slots, "default")
            ]),
            _: 3
          })
        ]),
        _: 3
      }, 8, ["is-selecting", "selection-key-pressed", "class"])
    ], 512));
  }
}), Ry = ["id"], zy = ["id"], By = ["id"], Ly = {
  name: "A11yDescriptions",
  compatConfig: { MODE: 3 }
}, Vy = /* @__PURE__ */ $e({
  ...Ly,
  setup(e) {
    const { id: t, disableKeyboardA11y: n, ariaLiveMessage: o } = ze();
    return (r, a) => (A(), H(we, null, [
      D("div", {
        id: `${te(sc)}-${te(t)}`,
        style: { display: "none" }
      }, " Press enter or space to select a node. " + he(te(n) ? "" : "You can then use the arrow keys to move the node around.") + " You can then use the arrow keys to move the node around, press delete to remove it and press escape to cancel. ", 9, Ry),
      D("div", {
        id: `${te(uc)}-${te(t)}`,
        style: { display: "none" }
      }, " Press enter or space to select an edge. You can then press delete to remove it or press escape to cancel. ", 8, zy),
      te(n) ? ce("", !0) : (A(), H("div", {
        key: 0,
        id: `${te(rm)}-${te(t)}`,
        "aria-live": "assertive",
        "aria-atomic": "true",
        style: { position: "absolute", width: "1px", height: "1px", margin: "-1px", border: "0", padding: "0", overflow: "hidden", clip: "rect(0px, 0px, 0px, 0px)", "clip-path": "inset(100%)" }
      }, he(te(o)), 9, By))
    ], 64));
  }
});
function Hy() {
  const e = ze();
  Ee(
    () => e.viewportHelper.value.viewportInitialized,
    (t) => {
      t && setTimeout(() => {
        e.emits.init(e), e.emits.paneReady(e);
      }, 1);
    }
  );
}
function Fy(e, t, n) {
  return n === de.Left ? e - t : n === de.Right ? e + t : e;
}
function Gy(e, t, n) {
  return n === de.Top ? e - t : n === de.Bottom ? e + t : e;
}
const Va = function({
  radius: e = 10,
  centerX: t = 0,
  centerY: n = 0,
  position: o = de.Top,
  type: r
}) {
  return Ae("circle", {
    class: `vue-flow__edgeupdater vue-flow__edgeupdater-${r}`,
    cx: Fy(t, e, o),
    cy: Gy(n, e, o),
    r: e,
    stroke: "transparent",
    fill: "transparent"
  });
};
Va.props = ["radius", "centerX", "centerY", "position", "type"];
Va.compatConfig = { MODE: 3 };
const Ql = Va, Yy = $e({
  name: "Edge",
  compatConfig: { MODE: 3 },
  props: ["id"],
  setup(e) {
    const {
      id: t,
      addSelectedEdges: n,
      connectionMode: o,
      edgeUpdaterRadius: r,
      emits: a,
      nodesSelectionActive: i,
      noPanClassName: l,
      getEdgeTypes: s,
      removeSelectedEdges: c,
      findEdge: u,
      findNode: d,
      isValidConnection: f,
      multiSelectionActive: h,
      disableKeyboardA11y: b,
      elementsSelectable: k,
      edgesUpdatable: m,
      edgesFocusable: p,
      hooks: v
    } = ze(), g = ne(() => u(e.id)), { emit: x, on: O } = Pm(g.value, a), G = Tt(wr), X = kn(), N = ue(!1), T = ue(!1), I = ue(""), B = ue(null), M = ue("source"), J = ue(null), y = De(
      () => typeof g.value.selectable > "u" ? k.value : g.value.selectable
    ), R = De(() => typeof g.value.updatable > "u" ? m.value : g.value.updatable), S = De(() => typeof g.value.focusable > "u" ? p.value : g.value.focusable);
    It(Im, e.id), It(Dm, J);
    const U = ne(() => g.value.class instanceof Function ? g.value.class(g.value) : g.value.class), Y = ne(() => g.value.style instanceof Function ? g.value.style(g.value) : g.value.style), j = ne(() => {
      const w = g.value.type || "default", _ = G?.[`edge-${w}`];
      if (_)
        return _;
      let C = g.value.template ?? s.value[w];
      if (typeof C == "string" && X) {
        const V = Object.keys(X.appContext.components);
        V && V.includes(w) && (C = Wo(w, !1));
      }
      return C && typeof C != "string" ? C : (a.error(new Ge(He.EDGE_TYPE_MISSING, C)), !1);
    }), { handlePointerDown: W } = Nc({
      nodeId: I,
      handleId: B,
      type: M,
      isValidConnection: f,
      edgeUpdaterType: M,
      onEdgeUpdate: L,
      onEdgeUpdateEnd: q
    });
    return () => {
      const w = d(g.value.source), _ = d(g.value.target), C = "pathOptions" in g.value ? g.value.pathOptions : {};
      if (!w && !_)
        return a.error(new Ge(He.EDGE_SOURCE_TARGET_MISSING, g.value.id, g.value.source, g.value.target)), null;
      if (!w)
        return a.error(new Ge(He.EDGE_SOURCE_MISSING, g.value.id, g.value.source)), null;
      if (!_)
        return a.error(new Ge(He.EDGE_TARGET_MISSING, g.value.id, g.value.target)), null;
      if (!g.value || g.value.hidden || w.hidden || _.hidden)
        return null;
      let V;
      o.value === Ht.Strict ? V = w.handleBounds.source : V = [...w.handleBounds.source || [], ...w.handleBounds.target || []];
      const ie = Hl(V, g.value.sourceHandle);
      let ae;
      o.value === Ht.Strict ? ae = _.handleBounds.target : ae = [..._.handleBounds.target || [], ..._.handleBounds.source || []];
      const me = Hl(ae, g.value.targetHandle), pe = ie?.position || de.Bottom, be = me?.position || de.Top, { x: ke, y: Se } = bn(w, ie, pe), { x: nt, y: Ye } = bn(_, me, be);
      return g.value.sourceX = ke, g.value.sourceY = Se, g.value.targetX = nt, g.value.targetY = Ye, Ae(
        "g",
        {
          ref: J,
          key: e.id,
          "data-id": e.id,
          class: [
            "vue-flow__edge",
            `vue-flow__edge-${j.value === !1 ? "default" : g.value.type || "default"}`,
            l.value,
            U.value,
            {
              updating: N.value,
              selected: g.value.selected,
              animated: g.value.animated,
              inactive: !y.value && !v.value.edgeClick.hasListeners()
            }
          ],
          tabIndex: S.value ? 0 : void 0,
          "aria-label": g.value.ariaLabel === null ? void 0 : g.value.ariaLabel ?? `Edge from ${g.value.source} to ${g.value.target}`,
          "aria-describedby": S.value ? `${uc}-${t}` : void 0,
          "aria-roledescription": "edge",
          role: S.value ? "group" : "img",
          ...g.value.domAttributes,
          onClick: K,
          onContextmenu: ee,
          onDblclick: le,
          onMouseenter: ye,
          onMousemove: ve,
          onMouseleave: _e,
          onKeyDown: S.value ? P : void 0
        },
        [
          T.value ? null : Ae(j.value === !1 ? s.value.default : j.value, {
            id: e.id,
            sourceNode: w,
            targetNode: _,
            source: g.value.source,
            target: g.value.target,
            type: g.value.type,
            updatable: R.value,
            selected: g.value.selected,
            animated: g.value.animated,
            label: g.value.label,
            labelStyle: g.value.labelStyle,
            labelShowBg: g.value.labelShowBg,
            labelBgStyle: g.value.labelBgStyle,
            labelBgPadding: g.value.labelBgPadding,
            labelBgBorderRadius: g.value.labelBgBorderRadius,
            data: g.value.data,
            events: { ...g.value.events, ...O },
            style: Y.value,
            markerStart: `url('#${to(g.value.markerStart, t)}')`,
            markerEnd: `url('#${to(g.value.markerEnd, t)}')`,
            sourcePosition: pe,
            targetPosition: be,
            sourceX: ke,
            sourceY: Se,
            targetX: nt,
            targetY: Ye,
            sourceHandleId: g.value.sourceHandle,
            targetHandleId: g.value.targetHandle,
            interactionWidth: g.value.interactionWidth,
            ...C
          }),
          [
            R.value === "source" || R.value === !0 ? [
              Ae(
                "g",
                {
                  onMousedown: re,
                  onMouseenter: Q,
                  onMouseout: oe
                },
                Ae(Ql, {
                  position: pe,
                  centerX: ke,
                  centerY: Se,
                  radius: r.value,
                  type: "source",
                  "data-type": "source"
                })
              )
            ] : null,
            R.value === "target" || R.value === !0 ? [
              Ae(
                "g",
                {
                  onMousedown: se,
                  onMouseenter: Q,
                  onMouseout: oe
                },
                Ae(Ql, {
                  position: be,
                  centerX: nt,
                  centerY: Ye,
                  radius: r.value,
                  type: "target",
                  "data-type": "target"
                })
              )
            ] : null
          ]
        ]
      );
    };
    function Q() {
      N.value = !0;
    }
    function oe() {
      N.value = !1;
    }
    function L(w, _) {
      x.update({ event: w, edge: g.value, connection: _ });
    }
    function q(w) {
      x.updateEnd({ event: w, edge: g.value }), T.value = !1;
    }
    function F(w, _) {
      w.button === 0 && (T.value = !0, I.value = _ ? g.value.target : g.value.source, B.value = (_ ? g.value.targetHandle : g.value.sourceHandle) ?? null, M.value = _ ? "target" : "source", x.updateStart({ event: w, edge: g.value }), W(w));
    }
    function K(w) {
      var _;
      const C = { event: w, edge: g.value };
      y.value && (i.value = !1, g.value.selected && h.value ? (c([g.value]), (_ = J.value) == null || _.blur()) : n([g.value])), x.click(C);
    }
    function ee(w) {
      x.contextMenu({ event: w, edge: g.value });
    }
    function le(w) {
      x.doubleClick({ event: w, edge: g.value });
    }
    function ye(w) {
      x.mouseEnter({ event: w, edge: g.value });
    }
    function ve(w) {
      x.mouseMove({ event: w, edge: g.value });
    }
    function _e(w) {
      x.mouseLeave({ event: w, edge: g.value });
    }
    function re(w) {
      F(w, !0);
    }
    function se(w) {
      F(w, !1);
    }
    function P(w) {
      var _;
      !b.value && cc.includes(w.key) && y.value && (w.key === "Escape" ? ((_ = J.value) == null || _.blur(), c([u(e.id)])) : n([u(e.id)]));
    }
  }
}), Uy = Yy, qy = $e({
  name: "ConnectionLine",
  compatConfig: { MODE: 3 },
  setup() {
    var e;
    const {
      id: t,
      connectionMode: n,
      connectionStartHandle: o,
      connectionEndHandle: r,
      connectionPosition: a,
      connectionLineType: i,
      connectionLineStyle: l,
      connectionLineOptions: s,
      connectionStatus: c,
      viewport: u,
      findNode: d
    } = ze(), f = (e = Tt(wr)) == null ? void 0 : e["connection-line"], h = ne(() => {
      var v;
      return d((v = o.value) == null ? void 0 : v.nodeId);
    }), b = ne(() => {
      var v;
      return d((v = r.value) == null ? void 0 : v.nodeId) ?? null;
    }), k = ne(() => ({
      x: (a.value.x - u.value.x) / u.value.zoom,
      y: (a.value.y - u.value.y) / u.value.zoom
    })), m = ne(
      () => s.value.markerStart ? `url(#${to(s.value.markerStart, t)})` : ""
    ), p = ne(
      () => s.value.markerEnd ? `url(#${to(s.value.markerEnd, t)})` : ""
    );
    return () => {
      var v, g, x;
      if (!h.value || !o.value)
        return null;
      const O = o.value.id, G = o.value.type, X = h.value.handleBounds;
      let N = X?.[G] ?? [];
      if (n.value === Ht.Loose) {
        const Y = X?.[G === "source" ? "target" : "source"] ?? [];
        N = [...N, ...Y];
      }
      if (!N)
        return null;
      const T = (O ? N.find((Y) => Y.id === O) : N[0]) ?? null, I = T?.position ?? de.Top, { x: B, y: M } = bn(h.value, T, I);
      let J = null;
      b.value && (n.value === Ht.Strict ? J = ((v = b.value.handleBounds[G === "source" ? "target" : "source"]) == null ? void 0 : v.find(
        (Y) => {
          var j;
          return Y.id === ((j = r.value) == null ? void 0 : j.id);
        }
      )) || null : J = ((g = [...b.value.handleBounds.source ?? [], ...b.value.handleBounds.target ?? []]) == null ? void 0 : g.find(
        (Y) => {
          var j;
          return Y.id === ((j = r.value) == null ? void 0 : j.id);
        }
      )) || null);
      const y = ((x = r.value) == null ? void 0 : x.position) ?? (I ? ua[I] : null);
      if (!I || !y)
        return null;
      const R = i.value ?? s.value.type ?? Yt.Bezier;
      let S = "";
      const U = {
        sourceX: B,
        sourceY: M,
        sourcePosition: I,
        targetX: k.value.x,
        targetY: k.value.y,
        targetPosition: y
      };
      return R === Yt.Bezier ? [S] = Ac(U) : R === Yt.Step ? [S] = da({
        ...U,
        borderRadius: 0
      }) : R === Yt.SmoothStep ? [S] = da(U) : R === Yt.SimpleBezier ? [S] = Pc(U) : S = `M${B},${M} ${k.value.x},${k.value.y}`, Ae(
        "svg",
        { class: "vue-flow__edges vue-flow__connectionline vue-flow__container" },
        Ae(
          "g",
          { class: "vue-flow__connection" },
          f ? Ae(f, {
            sourceX: B,
            sourceY: M,
            sourcePosition: I,
            targetX: k.value.x,
            targetY: k.value.y,
            targetPosition: y,
            sourceNode: h.value,
            sourceHandle: T,
            targetNode: b.value,
            targetHandle: J,
            markerEnd: p.value,
            markerStart: m.value,
            connectionStatus: c.value
          }) : Ae("path", {
            d: S,
            class: [s.value.class, c.value, "vue-flow__connection-path"],
            style: {
              ...l.value,
              ...s.value.style
            },
            "marker-end": p.value,
            "marker-start": m.value
          })
        )
      );
    };
  }
}), Xy = qy, Wy = ["id", "markerWidth", "markerHeight", "markerUnits", "orient"], Ky = {
  name: "MarkerType",
  compatConfig: { MODE: 3 }
}, jy = /* @__PURE__ */ $e({
  ...Ky,
  props: {
    id: {},
    type: {},
    color: { default: "none" },
    width: { default: 12.5 },
    height: { default: 12.5 },
    markerUnits: { default: "strokeWidth" },
    orient: { default: "auto-start-reverse" },
    strokeWidth: { default: 1 }
  },
  setup(e) {
    return (t, n) => (A(), H("marker", {
      id: t.id,
      class: "vue-flow__arrowhead",
      viewBox: "-10 -10 20 20",
      refX: "0",
      refY: "0",
      markerWidth: `${t.width}`,
      markerHeight: `${t.height}`,
      markerUnits: t.markerUnits,
      orient: t.orient
    }, [
      t.type === te(Jn).ArrowClosed ? (A(), H("polyline", {
        key: 0,
        style: Re({
          stroke: t.color,
          fill: t.color,
          strokeWidth: t.strokeWidth
        }),
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        points: "-5,-4 0,0 -5,4 -5,-4"
      }, null, 4)) : ce("", !0),
      t.type === te(Jn).Arrow ? (A(), H("polyline", {
        key: 1,
        style: Re({
          stroke: t.color,
          strokeWidth: t.strokeWidth
        }),
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        fill: "none",
        points: "-5,-4 0,0 -5,4"
      }, null, 4)) : ce("", !0)
    ], 8, Wy));
  }
}), Zy = {
  class: "vue-flow__marker vue-flow__container",
  "aria-hidden": "true"
}, Jy = {
  name: "MarkerDefinitions",
  compatConfig: { MODE: 3 }
}, Qy = /* @__PURE__ */ $e({
  ...Jy,
  setup(e) {
    const { id: t, edges: n, connectionLineOptions: o, defaultMarkerColor: r } = ze(), a = ne(() => {
      const i = /* @__PURE__ */ new Set(), l = [], s = (c) => {
        if (c) {
          const u = to(c, t);
          i.has(u) || (typeof c == "object" ? l.push({ ...c, id: u, color: c.color || r.value }) : l.push({ id: u, color: r.value, type: c }), i.add(u));
        }
      };
      for (const c of [o.value.markerEnd, o.value.markerStart])
        s(c);
      for (const c of n.value)
        for (const u of [c.markerStart, c.markerEnd])
          s(u);
      return l.sort((c, u) => c.id.localeCompare(u.id));
    });
    return (i, l) => (A(), H("svg", Zy, [
      D("defs", null, [
        (A(!0), H(we, null, Ne(a.value, (s) => (A(), Te(jy, {
          id: s.id,
          key: s.id,
          type: s.type,
          color: s.color,
          width: s.width,
          height: s.height,
          markerUnits: s.markerUnits,
          "stroke-width": s.strokeWidth,
          orient: s.orient
        }, null, 8, ["id", "type", "color", "width", "height", "markerUnits", "stroke-width", "orient"]))), 128))
      ])
    ]));
  }
}), eb = {
  name: "Edges",
  compatConfig: { MODE: 3 }
}, tb = /* @__PURE__ */ $e({
  ...eb,
  setup(e) {
    const { findNode: t, getEdges: n, elevateEdgesOnSelect: o } = ze();
    return (r, a) => (A(), H(we, null, [
      Ie(Qy),
      (A(!0), H(we, null, Ne(te(n), (i) => (A(), H("svg", {
        key: i.id,
        class: "vue-flow__edges vue-flow__container",
        style: Re({ zIndex: te(bm)(i, te(t), te(o)) })
      }, [
        Ie(te(Uy), {
          id: i.id
        }, null, 8, ["id"])
      ], 4))), 128)),
      Ie(te(Xy))
    ], 64));
  }
}), nb = $e({
  name: "Node",
  compatConfig: { MODE: 3 },
  props: ["id", "resizeObserver"],
  setup(e) {
    const {
      id: t,
      noPanClassName: n,
      selectNodesOnDrag: o,
      nodesSelectionActive: r,
      multiSelectionActive: a,
      emits: i,
      removeSelectedNodes: l,
      addSelectedNodes: s,
      updateNodeDimensions: c,
      onUpdateNodeInternals: u,
      getNodeTypes: d,
      nodeExtent: f,
      elevateNodesOnSelect: h,
      disableKeyboardA11y: b,
      ariaLiveMessage: k,
      snapToGrid: m,
      snapGrid: p,
      nodeDragThreshold: v,
      nodesDraggable: g,
      elementsSelectable: x,
      nodesConnectable: O,
      nodesFocusable: G,
      hooks: X
    } = ze(), N = ue(null);
    It($c, N), It(Ec, e.id);
    const T = Tt(wr), I = kn(), B = Mc(), { node: M, parentNode: J } = Cc(e.id), { emit: y, on: R } = Bm(M, i), S = De(() => typeof M.draggable > "u" ? g.value : M.draggable), U = De(() => typeof M.selectable > "u" ? x.value : M.selectable), Y = De(() => typeof M.connectable > "u" ? O.value : M.connectable), j = De(() => typeof M.focusable > "u" ? G.value : M.focusable), W = ne(
      () => U.value || S.value || X.value.nodeClick.hasListeners() || X.value.nodeDoubleClick.hasListeners() || X.value.nodeMouseEnter.hasListeners() || X.value.nodeMouseMove.hasListeners() || X.value.nodeMouseLeave.hasListeners()
    ), Q = De(() => !!M.dimensions.width && !!M.dimensions.height), oe = ne(() => {
      const _ = M.type || "default", C = T?.[`node-${_}`];
      if (C)
        return C;
      let V = M.template || d.value[_];
      if (typeof V == "string" && I) {
        const ie = Object.keys(I.appContext.components);
        ie && ie.includes(_) && (V = Wo(_, !1));
      }
      return V && typeof V != "string" ? V : (i.error(new Ge(He.NODE_TYPE_MISSING, V)), !1);
    }), L = Sc({
      id: e.id,
      el: N,
      disabled: () => !S.value,
      selectable: U,
      dragHandle: () => M.dragHandle,
      onStart(_) {
        y.dragStart(_);
      },
      onDrag(_) {
        y.drag(_);
      },
      onStop(_) {
        y.dragStop(_);
      },
      onClick(_) {
        P(_);
      }
    }), q = ne(() => M.class instanceof Function ? M.class(M) : M.class), F = ne(() => {
      const _ = (M.style instanceof Function ? M.style(M) : M.style) || {}, C = M.width instanceof Function ? M.width(M) : M.width, V = M.height instanceof Function ? M.height(M) : M.height;
      return !_.width && C && (_.width = typeof C == "string" ? C : `${C}px`), !_.height && V && (_.height = typeof V == "string" ? V : `${V}px`), _;
    }), K = De(() => Number(M.zIndex ?? F.value.zIndex ?? 0));
    return u((_) => {
      (_.includes(e.id) || !_.length) && le();
    }), st(() => {
      Ee(
        () => M.hidden,
        (_ = !1, C, V) => {
          !_ && N.value && (e.resizeObserver.observe(N.value), V(() => {
            N.value && e.resizeObserver.unobserve(N.value);
          }));
        },
        { immediate: !0, flush: "post" }
      );
    }), Ee([() => M.type, () => M.sourcePosition, () => M.targetPosition], () => {
      Ze(() => {
        c([{ id: e.id, nodeElement: N.value, forceUpdate: !0 }]);
      });
    }), Ee(
      [
        () => M.position.x,
        () => M.position.y,
        () => {
          var _;
          return (_ = J.value) == null ? void 0 : _.computedPosition.x;
        },
        () => {
          var _;
          return (_ = J.value) == null ? void 0 : _.computedPosition.y;
        },
        () => {
          var _;
          return (_ = J.value) == null ? void 0 : _.computedPosition.z;
        },
        K,
        () => M.selected,
        () => M.dimensions.height,
        () => M.dimensions.width,
        () => {
          var _;
          return (_ = J.value) == null ? void 0 : _.dimensions.height;
        },
        () => {
          var _;
          return (_ = J.value) == null ? void 0 : _.dimensions.width;
        }
      ],
      ([_, C, V, ie, ae, me]) => {
        const pe = {
          x: _,
          y: C,
          z: me + (h.value && M.selected ? 1e3 : 0)
        };
        typeof V < "u" && typeof ie < "u" ? M.computedPosition = hm({ x: V, y: ie, z: ae }, pe) : M.computedPosition = pe;
      },
      { flush: "post", immediate: !0 }
    ), Ee([() => M.extent, f], ([_, C], [V, ie]) => {
      (_ !== V || C !== ie) && ee();
    }), M.extent === "parent" || typeof M.extent == "object" && "range" in M.extent && M.extent.range === "parent" ? Ji(() => Q).toBe(!0).then(ee) : ee(), () => M.hidden ? null : Ae(
      "div",
      {
        ref: N,
        "data-id": M.id,
        class: [
          "vue-flow__node",
          `vue-flow__node-${oe.value === !1 ? "default" : M.type || "default"}`,
          {
            [n.value]: S.value,
            dragging: L?.value,
            draggable: S.value,
            selected: M.selected,
            selectable: U.value,
            parent: M.isParent
          },
          q.value
        ],
        style: {
          visibility: Q.value ? "visible" : "hidden",
          zIndex: M.computedPosition.z ?? K.value,
          transform: `translate(${M.computedPosition.x}px,${M.computedPosition.y}px)`,
          pointerEvents: W.value ? "all" : "none",
          ...F.value
        },
        tabIndex: j.value ? 0 : void 0,
        role: j.value ? "group" : void 0,
        "aria-describedby": b.value ? void 0 : `${sc}-${t}`,
        "aria-label": M.ariaLabel,
        "aria-roledescription": "node",
        ...M.domAttributes,
        onMouseenter: ye,
        onMousemove: ve,
        onMouseleave: _e,
        onContextmenu: re,
        onClick: P,
        onDblclick: se,
        onKeydown: w
      },
      [
        Ae(oe.value === !1 ? d.value.default : oe.value, {
          id: M.id,
          type: M.type,
          data: M.data,
          events: { ...M.events, ...R },
          selected: M.selected,
          resizing: M.resizing,
          dragging: L.value,
          connectable: Y.value,
          position: M.computedPosition,
          dimensions: M.dimensions,
          isValidTargetPos: M.isValidTargetPos,
          isValidSourcePos: M.isValidSourcePos,
          parent: M.parentNode,
          parentNodeId: M.parentNode,
          zIndex: M.computedPosition.z ?? K.value,
          targetPosition: M.targetPosition,
          sourcePosition: M.sourcePosition,
          label: M.label,
          dragHandle: M.dragHandle,
          onUpdateNodeInternals: le
        })
      ]
    );
    function ee() {
      const _ = M.computedPosition, { computedPosition: C, position: V } = Ba(
        M,
        m.value ? br(_, p.value) : _,
        i.error,
        f.value,
        J.value
      );
      (M.computedPosition.x !== C.x || M.computedPosition.y !== C.y) && (M.computedPosition = { ...M.computedPosition, ...C }), (M.position.x !== V.x || M.position.y !== V.y) && (M.position = V);
    }
    function le() {
      N.value && c([{ id: e.id, nodeElement: N.value, forceUpdate: !0 }]);
    }
    function ye(_) {
      L?.value || y.mouseEnter({ event: _, node: M });
    }
    function ve(_) {
      L?.value || y.mouseMove({ event: _, node: M });
    }
    function _e(_) {
      L?.value || y.mouseLeave({ event: _, node: M });
    }
    function re(_) {
      return y.contextMenu({ event: _, node: M });
    }
    function se(_) {
      return y.doubleClick({ event: _, node: M });
    }
    function P(_) {
      U.value && (!o.value || !S.value || v.value > 0) && ca(
        M,
        a.value,
        s,
        l,
        r,
        !1,
        N.value
      ), y.click({ event: _, node: M });
    }
    function w(_) {
      if (!(la(_) || b.value))
        if (cc.includes(_.key) && U.value) {
          const C = _.key === "Escape";
          ca(
            M,
            a.value,
            s,
            l,
            r,
            C,
            N.value
          );
        } else S.value && M.selected && pn[_.key] && (_.preventDefault(), k.value = `Moved selected node ${_.key.replace("Arrow", "").toLowerCase()}. New position, x: ${~~M.position.x}, y: ${~~M.position.y}`, B(
          {
            x: pn[_.key].x,
            y: pn[_.key].y
          },
          _.shiftKey
        ));
    }
  }
}), ob = nb;
function rb(e = { includeHiddenNodes: !1 }) {
  const { nodes: t } = ze();
  return ne(() => {
    if (t.value.length === 0)
      return !1;
    for (const n of t.value)
      if ((e.includeHiddenNodes || !n.hidden) && (n?.handleBounds === void 0 || n.dimensions.width === 0 || n.dimensions.height === 0))
        return !1;
    return !0;
  });
}
const ib = { class: "vue-flow__nodes vue-flow__container" }, ab = {
  name: "Nodes",
  compatConfig: { MODE: 3 }
}, lb = /* @__PURE__ */ $e({
  ...ab,
  setup(e) {
    const { getNodes: t, updateNodeDimensions: n, emits: o } = ze(), r = rb(), a = ue();
    return Ee(
      r,
      (i) => {
        i && Ze(() => {
          o.nodesInitialized(t.value);
        });
      },
      { immediate: !0 }
    ), st(() => {
      a.value = new ResizeObserver((i) => {
        const l = i.map((s) => ({
          id: s.target.getAttribute("data-id"),
          nodeElement: s.target,
          forceUpdate: !0
        }));
        Ze(() => n(l));
      });
    }), lo(() => {
      var i;
      return (i = a.value) == null ? void 0 : i.disconnect();
    }), (i, l) => (A(), H("div", ib, [
      a.value ? (A(!0), H(we, { key: 0 }, Ne(te(t), (s, c, u, d) => {
        const f = [s.id];
        if (d && d.key === s.id && xf(d, f))
          return d;
        const h = (A(), Te(te(ob), {
          id: s.id,
          key: s.id,
          "resize-observer": a.value
        }, null, 8, ["id", "resize-observer"]));
        return h.memo = f, h;
      }, l, 0), 128)) : ce("", !0)
    ]));
  }
});
function sb() {
  const { emits: e } = ze();
  st(() => {
    if (xc()) {
      const t = document.querySelector(".vue-flow__pane");
      t && window.getComputedStyle(t).zIndex !== "1" && e.error(new Ge(He.MISSING_STYLES));
    }
  });
}
const ub = /* @__PURE__ */ D("div", { class: "vue-flow__edge-labels" }, null, -1), cb = {
  name: "VueFlow",
  compatConfig: { MODE: 3 }
}, db = /* @__PURE__ */ $e({
  ...cb,
  props: {
    id: {},
    modelValue: {},
    nodes: {},
    edges: {},
    edgeTypes: {},
    nodeTypes: {},
    connectionMode: {},
    connectionLineType: {},
    connectionLineStyle: { default: void 0 },
    connectionLineOptions: { default: void 0 },
    connectionRadius: {},
    isValidConnection: { type: [Function, null], default: void 0 },
    deleteKeyCode: { default: void 0 },
    selectionKeyCode: { type: [Boolean, null], default: void 0 },
    multiSelectionKeyCode: { default: void 0 },
    zoomActivationKeyCode: { default: void 0 },
    panActivationKeyCode: { default: void 0 },
    snapToGrid: { type: Boolean, default: void 0 },
    snapGrid: {},
    onlyRenderVisibleElements: { type: Boolean, default: void 0 },
    edgesUpdatable: { type: [Boolean, String], default: void 0 },
    nodesDraggable: { type: Boolean, default: void 0 },
    nodesConnectable: { type: Boolean, default: void 0 },
    nodeDragThreshold: {},
    elementsSelectable: { type: Boolean, default: void 0 },
    selectNodesOnDrag: { type: Boolean, default: void 0 },
    panOnDrag: { type: [Boolean, Array], default: void 0 },
    minZoom: {},
    maxZoom: {},
    defaultViewport: {},
    translateExtent: {},
    nodeExtent: {},
    defaultMarkerColor: {},
    zoomOnScroll: { type: Boolean, default: void 0 },
    zoomOnPinch: { type: Boolean, default: void 0 },
    panOnScroll: { type: Boolean, default: void 0 },
    panOnScrollSpeed: {},
    panOnScrollMode: {},
    paneClickDistance: {},
    zoomOnDoubleClick: { type: Boolean, default: void 0 },
    preventScrolling: { type: Boolean, default: void 0 },
    selectionMode: {},
    edgeUpdaterRadius: {},
    fitViewOnInit: { type: Boolean, default: void 0 },
    connectOnClick: { type: Boolean, default: void 0 },
    applyDefault: { type: Boolean, default: void 0 },
    autoConnect: { type: [Boolean, Function], default: void 0 },
    noDragClassName: {},
    noWheelClassName: {},
    noPanClassName: {},
    defaultEdgeOptions: {},
    elevateEdgesOnSelect: { type: Boolean, default: void 0 },
    elevateNodesOnSelect: { type: Boolean, default: void 0 },
    disableKeyboardA11y: { type: Boolean, default: void 0 },
    edgesFocusable: { type: Boolean, default: void 0 },
    nodesFocusable: { type: Boolean, default: void 0 },
    autoPanOnConnect: { type: Boolean, default: void 0 },
    autoPanOnNodeDrag: { type: Boolean, default: void 0 },
    autoPanSpeed: {}
  },
  emits: ["nodesChange", "edgesChange", "nodesInitialized", "paneReady", "init", "updateNodeInternals", "error", "connect", "connectStart", "connectEnd", "clickConnectStart", "clickConnectEnd", "moveStart", "move", "moveEnd", "selectionDragStart", "selectionDrag", "selectionDragStop", "selectionContextMenu", "selectionStart", "selectionEnd", "viewportChangeStart", "viewportChange", "viewportChangeEnd", "paneScroll", "paneClick", "paneContextMenu", "paneMouseEnter", "paneMouseMove", "paneMouseLeave", "edgeUpdate", "edgeContextMenu", "edgeMouseEnter", "edgeMouseMove", "edgeMouseLeave", "edgeDoubleClick", "edgeClick", "edgeUpdateStart", "edgeUpdateEnd", "nodeContextMenu", "nodeMouseEnter", "nodeMouseMove", "nodeMouseLeave", "nodeDoubleClick", "nodeClick", "nodeDragStart", "nodeDrag", "nodeDragStop", "miniMapNodeClick", "miniMapNodeDoubleClick", "miniMapNodeMouseEnter", "miniMapNodeMouseMove", "miniMapNodeMouseLeave", "update:modelValue", "update:nodes", "update:edges"],
  setup(e, { expose: t, emit: n }) {
    const o = e, r = Su(), a = Hr(o, "modelValue", n), i = Hr(o, "nodes", n), l = Hr(o, "edges", n), s = ze(o), c = Fm({ modelValue: a, nodes: i, edges: l }, o, s);
    return Ym(n, s.hooks), Hy(), sb(), It(wr, r), wf(c), t(s), (u, d) => (A(), H("div", {
      ref: te(s).vueFlowRef,
      class: "vue-flow"
    }, [
      Ie(Oy, null, {
        default: Ue(() => [
          Ie(tb),
          ub,
          Ie(lb),
          Pe(u.$slots, "zoom-pane")
        ]),
        _: 3
      }),
      Pe(u.$slots, "default"),
      Ie(Vy)
    ], 512));
  }
}), fb = {
  name: "Panel",
  compatConfig: { MODE: 3 }
}, Rc = /* @__PURE__ */ $e({
  ...fb,
  props: {
    position: {}
  },
  setup(e) {
    const t = e, { userSelectionActive: n } = ze(), o = ne(() => `${t.position}`.split("-"));
    return (r, a) => (A(), H("div", {
      class: Ce(["vue-flow__panel", o.value]),
      style: Re({ pointerEvents: te(n) ? "none" : "all" })
    }, [
      Pe(r.$slots, "default")
    ], 6));
  }
});
var Ct = /* @__PURE__ */ ((e) => (e.Lines = "lines", e.Dots = "dots", e))(Ct || {});
const zc = function({ dimensions: e, size: t, color: n }) {
  return Ae("path", {
    stroke: n,
    "stroke-width": t,
    d: `M${e[0] / 2} 0 V${e[1]} M0 ${e[1] / 2} H${e[0]}`
  });
}, Bc = function({ radius: e, color: t }) {
  return Ae("circle", { cx: e, cy: e, r: e, fill: t });
};
Ct.Lines + "", Ct.Dots + "";
const hb = {
  [Ct.Dots]: "#81818a",
  [Ct.Lines]: "#eee"
}, pb = ["id", "x", "y", "width", "height", "patternTransform"], gb = {
  key: 2,
  height: "100",
  width: "100"
}, vb = ["fill"], mb = ["x", "y", "fill"], yb = {
  name: "Background",
  compatConfig: { MODE: 3 }
}, bb = /* @__PURE__ */ $e({
  ...yb,
  props: {
    id: {},
    variant: { default: () => Ct.Dots },
    gap: { default: 20 },
    size: { default: 1 },
    lineWidth: { default: 1 },
    patternColor: {},
    color: {},
    bgColor: {},
    height: { default: 100 },
    width: { default: 100 },
    x: { default: 0 },
    y: { default: 0 },
    offset: { default: 0 }
  },
  setup(e) {
    const { id: t, viewport: n } = ze(), o = ne(() => {
      const i = n.value.zoom, [l, s] = Array.isArray(e.gap) ? e.gap : [e.gap, e.gap], c = [l * i || 1, s * i || 1], u = e.size * i, [d, f] = Array.isArray(e.offset) ? e.offset : [e.offset, e.offset], h = [d * i || 1 + c[0] / 2, f * i || 1 + c[1] / 2];
      return {
        scaledGap: c,
        offset: h,
        size: u
      };
    }), r = De(() => `pattern-${t}${e.id ? `-${e.id}` : ""}`), a = De(() => e.color || e.patternColor || hb[e.variant || Ct.Dots]);
    return (i, l) => (A(), H("svg", {
      class: "vue-flow__background vue-flow__container",
      style: Re({
        height: `${i.height > 100 ? 100 : i.height}%`,
        width: `${i.width > 100 ? 100 : i.width}%`
      })
    }, [
      Pe(i.$slots, "pattern-container", { id: r.value }, () => [
        D("pattern", {
          id: r.value,
          x: te(n).x % o.value.scaledGap[0],
          y: te(n).y % o.value.scaledGap[1],
          width: o.value.scaledGap[0],
          height: o.value.scaledGap[1],
          patternTransform: `translate(-${o.value.offset[0]},-${o.value.offset[1]})`,
          patternUnits: "userSpaceOnUse"
        }, [
          Pe(i.$slots, "pattern", {}, () => [
            i.variant === te(Ct).Lines ? (A(), Te(te(zc), {
              key: 0,
              size: i.lineWidth,
              color: a.value,
              dimensions: o.value.scaledGap
            }, null, 8, ["size", "color", "dimensions"])) : i.variant === te(Ct).Dots ? (A(), Te(te(Bc), {
              key: 1,
              color: a.value,
              radius: o.value.size / 2
            }, null, 8, ["color", "radius"])) : ce("", !0),
            i.bgColor ? (A(), H("svg", gb, [
              D("rect", {
                width: "100%",
                height: "100%",
                fill: i.bgColor
              }, null, 8, vb)
            ])) : ce("", !0)
          ])
        ], 8, pb)
      ]),
      D("rect", {
        x: i.x,
        y: i.y,
        width: "100%",
        height: "100%",
        fill: `url(#${r.value})`
      }, null, 8, mb),
      Pe(i.$slots, "default", { id: r.value })
    ], 4));
  }
}), wb = {
  name: "ControlButton",
  compatConfig: { MODE: 3 }
}, _b = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [o, r] of t)
    n[o] = r;
  return n;
}, kb = {
  type: "button",
  class: "vue-flow__controls-button"
};
function xb(e, t, n, o, r, a) {
  return A(), H("button", kb, [
    Pe(e.$slots, "default")
  ]);
}
const Co = /* @__PURE__ */ _b(wb, [["render", xb]]), Eb = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 32"
}, $b = /* @__PURE__ */ D("path", { d: "M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z" }, null, -1), Sb = [
  $b
];
function Nb(e, t) {
  return A(), H("svg", Eb, Sb);
}
const Cb = { render: Nb }, Mb = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 5"
}, Tb = /* @__PURE__ */ D("path", { d: "M0 0h32v4.2H0z" }, null, -1), Ib = [
  Tb
];
function Db(e, t) {
  return A(), H("svg", Mb, Ib);
}
const Ab = { render: Db }, Pb = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 30"
}, Ob = /* @__PURE__ */ D("path", { d: "M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0 0 27.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94a.919.919 0 0 1-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z" }, null, -1), Rb = [
  Ob
];
function zb(e, t) {
  return A(), H("svg", Pb, Rb);
}
const Bb = { render: zb }, Lb = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 25 32"
}, Vb = /* @__PURE__ */ D("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 0 0 0 13.714v15.238A3.056 3.056 0 0 0 3.048 32h18.285a3.056 3.056 0 0 0 3.048-3.048V13.714a3.056 3.056 0 0 0-3.048-3.047zM12.19 24.533a3.056 3.056 0 0 1-3.047-3.047 3.056 3.056 0 0 1 3.047-3.048 3.056 3.056 0 0 1 3.048 3.048 3.056 3.056 0 0 1-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z" }, null, -1), Hb = [
  Vb
];
function Fb(e, t) {
  return A(), H("svg", Lb, Hb);
}
const Gb = { render: Fb }, Yb = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 25 32"
}, Ub = /* @__PURE__ */ D("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 0 0 0 13.714v15.238A3.056 3.056 0 0 0 3.048 32h18.285a3.056 3.056 0 0 0 3.048-3.048V13.714a3.056 3.056 0 0 0-3.048-3.047zM12.19 24.533a3.056 3.056 0 0 1-3.047-3.047 3.056 3.056 0 0 1 3.047-3.048 3.056 3.056 0 0 1 3.048 3.048 3.056 3.056 0 0 1-3.048 3.047z" }, null, -1), qb = [
  Ub
];
function Xb(e, t) {
  return A(), H("svg", Yb, qb);
}
const Wb = { render: Xb }, Kb = {
  name: "Controls",
  compatConfig: { MODE: 3 }
}, jb = /* @__PURE__ */ $e({
  ...Kb,
  props: {
    showZoom: { type: Boolean, default: !0 },
    showFitView: { type: Boolean, default: !0 },
    showInteractive: { type: Boolean, default: !0 },
    fitViewParams: {},
    position: { default: () => lc.BottomLeft }
  },
  emits: ["zoomIn", "zoomOut", "fitView", "interactionChange"],
  setup(e, { emit: t }) {
    const {
      nodesDraggable: n,
      nodesConnectable: o,
      elementsSelectable: r,
      setInteractive: a,
      zoomIn: i,
      zoomOut: l,
      fitView: s,
      viewport: c,
      minZoom: u,
      maxZoom: d
    } = ze(), f = De(() => n.value || o.value || r.value), h = De(() => c.value.zoom <= u.value), b = De(() => c.value.zoom >= d.value);
    function k() {
      i(), t("zoomIn");
    }
    function m() {
      l(), t("zoomOut");
    }
    function p() {
      s(e.fitViewParams), t("fitView");
    }
    function v() {
      a(!f.value), t("interactionChange", !f.value);
    }
    return (g, x) => (A(), Te(te(Rc), {
      class: "vue-flow__controls",
      position: g.position
    }, {
      default: Ue(() => [
        Pe(g.$slots, "top"),
        g.showZoom ? (A(), H(we, { key: 0 }, [
          Pe(g.$slots, "control-zoom-in", {}, () => [
            Ie(Co, {
              class: "vue-flow__controls-zoomin",
              disabled: b.value,
              onClick: k
            }, {
              default: Ue(() => [
                Pe(g.$slots, "icon-zoom-in", {}, () => [
                  (A(), Te(Lt(te(Cb))))
                ])
              ]),
              _: 3
            }, 8, ["disabled"])
          ]),
          Pe(g.$slots, "control-zoom-out", {}, () => [
            Ie(Co, {
              class: "vue-flow__controls-zoomout",
              disabled: h.value,
              onClick: m
            }, {
              default: Ue(() => [
                Pe(g.$slots, "icon-zoom-out", {}, () => [
                  (A(), Te(Lt(te(Ab))))
                ])
              ]),
              _: 3
            }, 8, ["disabled"])
          ])
        ], 64)) : ce("", !0),
        g.showFitView ? Pe(g.$slots, "control-fit-view", { key: 1 }, () => [
          Ie(Co, {
            class: "vue-flow__controls-fitview",
            onClick: p
          }, {
            default: Ue(() => [
              Pe(g.$slots, "icon-fit-view", {}, () => [
                (A(), Te(Lt(te(Bb))))
              ])
            ]),
            _: 3
          })
        ]) : ce("", !0),
        g.showInteractive ? Pe(g.$slots, "control-interactive", { key: 2 }, () => [
          g.showInteractive ? (A(), Te(Co, {
            key: 0,
            class: "vue-flow__controls-interactive",
            onClick: v
          }, {
            default: Ue(() => [
              f.value ? Pe(g.$slots, "icon-unlock", { key: 0 }, () => [
                (A(), Te(Lt(te(Wb))))
              ]) : ce("", !0),
              f.value ? ce("", !0) : Pe(g.$slots, "icon-lock", { key: 1 }, () => [
                (A(), Te(Lt(te(Gb))))
              ])
            ]),
            _: 3
          })) : ce("", !0)
        ]) : ce("", !0),
        Pe(g.$slots, "default")
      ]),
      _: 3
    }, 8, ["position"]));
  }
});
var Zb = { value: () => {
} };
function Ha() {
  for (var e = 0, t = arguments.length, n = {}, o; e < t; ++e) {
    if (!(o = arguments[e] + "") || o in n || /[\s.]/.test(o)) throw new Error("illegal type: " + o);
    n[o] = [];
  }
  return new Go(n);
}
function Go(e) {
  this._ = e;
}
function Jb(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var o = "", r = n.indexOf(".");
    if (r >= 0 && (o = n.slice(r + 1), n = n.slice(0, r)), n && !t.hasOwnProperty(n)) throw new Error("unknown type: " + n);
    return { type: n, name: o };
  });
}
Go.prototype = Ha.prototype = {
  constructor: Go,
  on: function(e, t) {
    var n = this._, o = Jb(e + "", n), r, a = -1, i = o.length;
    if (arguments.length < 2) {
      for (; ++a < i; ) if ((r = (e = o[a]).type) && (r = Qb(n[r], e.name))) return r;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++a < i; )
      if (r = (e = o[a]).type) n[r] = es(n[r], e.name, t);
      else if (t == null) for (r in n) n[r] = es(n[r], e.name, null);
    return this;
  },
  copy: function() {
    var e = {}, t = this._;
    for (var n in t) e[n] = t[n].slice();
    return new Go(e);
  },
  call: function(e, t) {
    if ((r = arguments.length - 2) > 0) for (var n = new Array(r), o = 0, r, a; o < r; ++o) n[o] = arguments[o + 2];
    if (!this._.hasOwnProperty(e)) throw new Error("unknown type: " + e);
    for (a = this._[e], o = 0, r = a.length; o < r; ++o) a[o].value.apply(t, n);
  },
  apply: function(e, t, n) {
    if (!this._.hasOwnProperty(e)) throw new Error("unknown type: " + e);
    for (var o = this._[e], r = 0, a = o.length; r < a; ++r) o[r].value.apply(t, n);
  }
};
function Qb(e, t) {
  for (var n = 0, o = e.length, r; n < o; ++n)
    if ((r = e[n]).name === t)
      return r.value;
}
function es(e, t, n) {
  for (var o = 0, r = e.length; o < r; ++o)
    if (e[o].name === t) {
      e[o] = Zb, e = e.slice(0, o).concat(e.slice(o + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
var fa = "http://www.w3.org/1999/xhtml";
const ts = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: fa,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function $r(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), ts.hasOwnProperty(t) ? { space: ts[t], local: e } : e;
}
function e1(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === fa && t.documentElement.namespaceURI === fa ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function t1(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function Lc(e) {
  var t = $r(e);
  return (t.local ? t1 : e1)(t);
}
function n1() {
}
function Fa(e) {
  return e == null ? n1 : function() {
    return this.querySelector(e);
  };
}
function o1(e) {
  typeof e != "function" && (e = Fa(e));
  for (var t = this._groups, n = t.length, o = new Array(n), r = 0; r < n; ++r)
    for (var a = t[r], i = a.length, l = o[r] = new Array(i), s, c, u = 0; u < i; ++u)
      (s = a[u]) && (c = e.call(s, s.__data__, u, a)) && ("__data__" in s && (c.__data__ = s.__data__), l[u] = c);
  return new tt(o, this._parents);
}
function r1(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function i1() {
  return [];
}
function Vc(e) {
  return e == null ? i1 : function() {
    return this.querySelectorAll(e);
  };
}
function a1(e) {
  return function() {
    return r1(e.apply(this, arguments));
  };
}
function l1(e) {
  typeof e == "function" ? e = a1(e) : e = Vc(e);
  for (var t = this._groups, n = t.length, o = [], r = [], a = 0; a < n; ++a)
    for (var i = t[a], l = i.length, s, c = 0; c < l; ++c)
      (s = i[c]) && (o.push(e.call(s, s.__data__, c, i)), r.push(s));
  return new tt(o, r);
}
function Hc(e) {
  return function() {
    return this.matches(e);
  };
}
function Fc(e) {
  return function(t) {
    return t.matches(e);
  };
}
var s1 = Array.prototype.find;
function u1(e) {
  return function() {
    return s1.call(this.children, e);
  };
}
function c1() {
  return this.firstElementChild;
}
function d1(e) {
  return this.select(e == null ? c1 : u1(typeof e == "function" ? e : Fc(e)));
}
var f1 = Array.prototype.filter;
function h1() {
  return Array.from(this.children);
}
function p1(e) {
  return function() {
    return f1.call(this.children, e);
  };
}
function g1(e) {
  return this.selectAll(e == null ? h1 : p1(typeof e == "function" ? e : Fc(e)));
}
function v1(e) {
  typeof e != "function" && (e = Hc(e));
  for (var t = this._groups, n = t.length, o = new Array(n), r = 0; r < n; ++r)
    for (var a = t[r], i = a.length, l = o[r] = [], s, c = 0; c < i; ++c)
      (s = a[c]) && e.call(s, s.__data__, c, a) && l.push(s);
  return new tt(o, this._parents);
}
function Gc(e) {
  return new Array(e.length);
}
function m1() {
  return new tt(this._enter || this._groups.map(Gc), this._parents);
}
function ir(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
ir.prototype = {
  constructor: ir,
  appendChild: function(e) {
    return this._parent.insertBefore(e, this._next);
  },
  insertBefore: function(e, t) {
    return this._parent.insertBefore(e, t);
  },
  querySelector: function(e) {
    return this._parent.querySelector(e);
  },
  querySelectorAll: function(e) {
    return this._parent.querySelectorAll(e);
  }
};
function y1(e) {
  return function() {
    return e;
  };
}
function b1(e, t, n, o, r, a) {
  for (var i = 0, l, s = t.length, c = a.length; i < c; ++i)
    (l = t[i]) ? (l.__data__ = a[i], o[i] = l) : n[i] = new ir(e, a[i]);
  for (; i < s; ++i)
    (l = t[i]) && (r[i] = l);
}
function w1(e, t, n, o, r, a, i) {
  var l, s, c = /* @__PURE__ */ new Map(), u = t.length, d = a.length, f = new Array(u), h;
  for (l = 0; l < u; ++l)
    (s = t[l]) && (f[l] = h = i.call(s, s.__data__, l, t) + "", c.has(h) ? r[l] = s : c.set(h, s));
  for (l = 0; l < d; ++l)
    h = i.call(e, a[l], l, a) + "", (s = c.get(h)) ? (o[l] = s, s.__data__ = a[l], c.delete(h)) : n[l] = new ir(e, a[l]);
  for (l = 0; l < u; ++l)
    (s = t[l]) && c.get(f[l]) === s && (r[l] = s);
}
function _1(e) {
  return e.__data__;
}
function k1(e, t) {
  if (!arguments.length) return Array.from(this, _1);
  var n = t ? w1 : b1, o = this._parents, r = this._groups;
  typeof e != "function" && (e = y1(e));
  for (var a = r.length, i = new Array(a), l = new Array(a), s = new Array(a), c = 0; c < a; ++c) {
    var u = o[c], d = r[c], f = d.length, h = x1(e.call(u, u && u.__data__, c, o)), b = h.length, k = l[c] = new Array(b), m = i[c] = new Array(b), p = s[c] = new Array(f);
    n(u, d, k, m, p, h, t);
    for (var v = 0, g = 0, x, O; v < b; ++v)
      if (x = k[v]) {
        for (v >= g && (g = v + 1); !(O = m[g]) && ++g < b; ) ;
        x._next = O || null;
      }
  }
  return i = new tt(i, o), i._enter = l, i._exit = s, i;
}
function x1(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function E1() {
  return new tt(this._exit || this._groups.map(Gc), this._parents);
}
function $1(e, t, n) {
  var o = this.enter(), r = this, a = this.exit();
  return typeof e == "function" ? (o = e(o), o && (o = o.selection())) : o = o.append(e + ""), t != null && (r = t(r), r && (r = r.selection())), n == null ? a.remove() : n(a), o && r ? o.merge(r).order() : r;
}
function S1(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, o = t._groups, r = n.length, a = o.length, i = Math.min(r, a), l = new Array(r), s = 0; s < i; ++s)
    for (var c = n[s], u = o[s], d = c.length, f = l[s] = new Array(d), h, b = 0; b < d; ++b)
      (h = c[b] || u[b]) && (f[b] = h);
  for (; s < r; ++s)
    l[s] = n[s];
  return new tt(l, this._parents);
}
function N1() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var o = e[t], r = o.length - 1, a = o[r], i; --r >= 0; )
      (i = o[r]) && (a && i.compareDocumentPosition(a) ^ 4 && a.parentNode.insertBefore(i, a), a = i);
  return this;
}
function C1(e) {
  e || (e = M1);
  function t(d, f) {
    return d && f ? e(d.__data__, f.__data__) : !d - !f;
  }
  for (var n = this._groups, o = n.length, r = new Array(o), a = 0; a < o; ++a) {
    for (var i = n[a], l = i.length, s = r[a] = new Array(l), c, u = 0; u < l; ++u)
      (c = i[u]) && (s[u] = c);
    s.sort(t);
  }
  return new tt(r, this._parents).order();
}
function M1(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function T1() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function I1() {
  return Array.from(this);
}
function D1() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var o = e[t], r = 0, a = o.length; r < a; ++r) {
      var i = o[r];
      if (i) return i;
    }
  return null;
}
function A1() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function P1() {
  return !this.node();
}
function O1(e) {
  for (var t = this._groups, n = 0, o = t.length; n < o; ++n)
    for (var r = t[n], a = 0, i = r.length, l; a < i; ++a)
      (l = r[a]) && e.call(l, l.__data__, a, r);
  return this;
}
function R1(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function z1(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function B1(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function L1(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function V1(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function H1(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function F1(e, t) {
  var n = $r(e);
  if (arguments.length < 2) {
    var o = this.node();
    return n.local ? o.getAttributeNS(n.space, n.local) : o.getAttribute(n);
  }
  return this.each((t == null ? n.local ? z1 : R1 : typeof t == "function" ? n.local ? H1 : V1 : n.local ? L1 : B1)(n, t));
}
function Yc(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function G1(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function Y1(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function U1(e, t, n) {
  return function() {
    var o = t.apply(this, arguments);
    o == null ? this.style.removeProperty(e) : this.style.setProperty(e, o, n);
  };
}
function q1(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? G1 : typeof t == "function" ? U1 : Y1)(e, t, n ?? "")) : wn(this.node(), e);
}
function wn(e, t) {
  return e.style.getPropertyValue(t) || Yc(e).getComputedStyle(e, null).getPropertyValue(t);
}
function X1(e) {
  return function() {
    delete this[e];
  };
}
function W1(e, t) {
  return function() {
    this[e] = t;
  };
}
function K1(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function j1(e, t) {
  return arguments.length > 1 ? this.each((t == null ? X1 : typeof t == "function" ? K1 : W1)(e, t)) : this.node()[e];
}
function Uc(e) {
  return e.trim().split(/^|\s+/);
}
function Ga(e) {
  return e.classList || new qc(e);
}
function qc(e) {
  this._node = e, this._names = Uc(e.getAttribute("class") || "");
}
qc.prototype = {
  add: function(e) {
    var t = this._names.indexOf(e);
    t < 0 && (this._names.push(e), this._node.setAttribute("class", this._names.join(" ")));
  },
  remove: function(e) {
    var t = this._names.indexOf(e);
    t >= 0 && (this._names.splice(t, 1), this._node.setAttribute("class", this._names.join(" ")));
  },
  contains: function(e) {
    return this._names.indexOf(e) >= 0;
  }
};
function Xc(e, t) {
  for (var n = Ga(e), o = -1, r = t.length; ++o < r; ) n.add(t[o]);
}
function Wc(e, t) {
  for (var n = Ga(e), o = -1, r = t.length; ++o < r; ) n.remove(t[o]);
}
function Z1(e) {
  return function() {
    Xc(this, e);
  };
}
function J1(e) {
  return function() {
    Wc(this, e);
  };
}
function Q1(e, t) {
  return function() {
    (t.apply(this, arguments) ? Xc : Wc)(this, e);
  };
}
function e0(e, t) {
  var n = Uc(e + "");
  if (arguments.length < 2) {
    for (var o = Ga(this.node()), r = -1, a = n.length; ++r < a; ) if (!o.contains(n[r])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? Q1 : t ? Z1 : J1)(n, t));
}
function t0() {
  this.textContent = "";
}
function n0(e) {
  return function() {
    this.textContent = e;
  };
}
function o0(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function r0(e) {
  return arguments.length ? this.each(e == null ? t0 : (typeof e == "function" ? o0 : n0)(e)) : this.node().textContent;
}
function i0() {
  this.innerHTML = "";
}
function a0(e) {
  return function() {
    this.innerHTML = e;
  };
}
function l0(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function s0(e) {
  return arguments.length ? this.each(e == null ? i0 : (typeof e == "function" ? l0 : a0)(e)) : this.node().innerHTML;
}
function u0() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function c0() {
  return this.each(u0);
}
function d0() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function f0() {
  return this.each(d0);
}
function h0(e) {
  var t = typeof e == "function" ? e : Lc(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function p0() {
  return null;
}
function g0(e, t) {
  var n = typeof e == "function" ? e : Lc(e), o = t == null ? p0 : typeof t == "function" ? t : Fa(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), o.apply(this, arguments) || null);
  });
}
function v0() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function m0() {
  return this.each(v0);
}
function y0() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function b0() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function w0(e) {
  return this.select(e ? b0 : y0);
}
function _0(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function k0(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function x0(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", o = t.indexOf(".");
    return o >= 0 && (n = t.slice(o + 1), t = t.slice(0, o)), { type: t, name: n };
  });
}
function E0(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, o = -1, r = t.length, a; n < r; ++n)
        a = t[n], (!e.type || a.type === e.type) && a.name === e.name ? this.removeEventListener(a.type, a.listener, a.options) : t[++o] = a;
      ++o ? t.length = o : delete this.__on;
    }
  };
}
function $0(e, t, n) {
  return function() {
    var o = this.__on, r, a = k0(t);
    if (o) {
      for (var i = 0, l = o.length; i < l; ++i)
        if ((r = o[i]).type === e.type && r.name === e.name) {
          this.removeEventListener(r.type, r.listener, r.options), this.addEventListener(r.type, r.listener = a, r.options = n), r.value = t;
          return;
        }
    }
    this.addEventListener(e.type, a, n), r = { type: e.type, name: e.name, value: t, listener: a, options: n }, o ? o.push(r) : this.__on = [r];
  };
}
function S0(e, t, n) {
  var o = x0(e + ""), r, a = o.length, i;
  if (arguments.length < 2) {
    var l = this.node().__on;
    if (l) {
      for (var s = 0, c = l.length, u; s < c; ++s)
        for (r = 0, u = l[s]; r < a; ++r)
          if ((i = o[r]).type === u.type && i.name === u.name)
            return u.value;
    }
    return;
  }
  for (l = t ? $0 : E0, r = 0; r < a; ++r) this.each(l(o[r], t, n));
  return this;
}
function Kc(e, t, n) {
  var o = Yc(e), r = o.CustomEvent;
  typeof r == "function" ? r = new r(t, n) : (r = o.document.createEvent("Event"), n ? (r.initEvent(t, n.bubbles, n.cancelable), r.detail = n.detail) : r.initEvent(t, !1, !1)), e.dispatchEvent(r);
}
function N0(e, t) {
  return function() {
    return Kc(this, e, t);
  };
}
function C0(e, t) {
  return function() {
    return Kc(this, e, t.apply(this, arguments));
  };
}
function M0(e, t) {
  return this.each((typeof t == "function" ? C0 : N0)(e, t));
}
function* T0() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var o = e[t], r = 0, a = o.length, i; r < a; ++r)
      (i = o[r]) && (yield i);
}
var jc = [null];
function tt(e, t) {
  this._groups = e, this._parents = t;
}
function fo() {
  return new tt([[document.documentElement]], jc);
}
function I0() {
  return this;
}
tt.prototype = fo.prototype = {
  constructor: tt,
  select: o1,
  selectAll: l1,
  selectChild: d1,
  selectChildren: g1,
  filter: v1,
  data: k1,
  enter: m1,
  exit: E1,
  join: $1,
  merge: S1,
  selection: I0,
  order: N1,
  sort: C1,
  call: T1,
  nodes: I1,
  node: D1,
  size: A1,
  empty: P1,
  each: O1,
  attr: F1,
  style: q1,
  property: j1,
  classed: e0,
  text: r0,
  html: s0,
  raise: c0,
  lower: f0,
  append: h0,
  insert: g0,
  remove: m0,
  clone: w0,
  datum: _0,
  on: S0,
  dispatch: M0,
  [Symbol.iterator]: T0
};
function Vt(e) {
  return typeof e == "string" ? new tt([[document.querySelector(e)]], [document.documentElement]) : new tt([[e]], jc);
}
function D0(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function Rt(e, t) {
  if (e = D0(e), t === void 0 && (t = e.currentTarget), t) {
    var n = t.ownerSVGElement || t;
    if (n.createSVGPoint) {
      var o = n.createSVGPoint();
      return o.x = e.clientX, o.y = e.clientY, o = o.matrixTransform(t.getScreenCTM().inverse()), [o.x, o.y];
    }
    if (t.getBoundingClientRect) {
      var r = t.getBoundingClientRect();
      return [e.clientX - r.left - t.clientLeft, e.clientY - r.top - t.clientTop];
    }
  }
  return [e.pageX, e.pageY];
}
const ha = { capture: !0, passive: !1 };
function pa(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function A0(e) {
  var t = e.document.documentElement, n = Vt(e).on("dragstart.drag", pa, ha);
  "onselectstart" in t ? n.on("selectstart.drag", pa, ha) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function P0(e, t) {
  var n = e.document.documentElement, o = Vt(e).on("dragstart.drag", null);
  t && (o.on("click.drag", pa, ha), setTimeout(function() {
    o.on("click.drag", null);
  }, 0)), "onselectstart" in n ? o.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
function Ya(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function Zc(e, t) {
  var n = Object.create(e.prototype);
  for (var o in t) n[o] = t[o];
  return n;
}
function ho() {
}
var oo = 0.7, ar = 1 / oo, gn = "\\s*([+-]?\\d+)\\s*", ro = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", yt = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", O0 = /^#([0-9a-f]{3,8})$/, R0 = new RegExp(`^rgb\\(${gn},${gn},${gn}\\)$`), z0 = new RegExp(`^rgb\\(${yt},${yt},${yt}\\)$`), B0 = new RegExp(`^rgba\\(${gn},${gn},${gn},${ro}\\)$`), L0 = new RegExp(`^rgba\\(${yt},${yt},${yt},${ro}\\)$`), V0 = new RegExp(`^hsl\\(${ro},${yt},${yt}\\)$`), H0 = new RegExp(`^hsla\\(${ro},${yt},${yt},${ro}\\)$`), ns = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
};
Ya(ho, io, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: os,
  // Deprecated! Use color.formatHex.
  formatHex: os,
  formatHex8: F0,
  formatHsl: G0,
  formatRgb: rs,
  toString: rs
});
function os() {
  return this.rgb().formatHex();
}
function F0() {
  return this.rgb().formatHex8();
}
function G0() {
  return Jc(this).formatHsl();
}
function rs() {
  return this.rgb().formatRgb();
}
function io(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = O0.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? is(t) : n === 3 ? new je(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Mo(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Mo(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = R0.exec(e)) ? new je(t[1], t[2], t[3], 1) : (t = z0.exec(e)) ? new je(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = B0.exec(e)) ? Mo(t[1], t[2], t[3], t[4]) : (t = L0.exec(e)) ? Mo(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = V0.exec(e)) ? ss(t[1], t[2] / 100, t[3] / 100, 1) : (t = H0.exec(e)) ? ss(t[1], t[2] / 100, t[3] / 100, t[4]) : ns.hasOwnProperty(e) ? is(ns[e]) : e === "transparent" ? new je(NaN, NaN, NaN, 0) : null;
}
function is(e) {
  return new je(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Mo(e, t, n, o) {
  return o <= 0 && (e = t = n = NaN), new je(e, t, n, o);
}
function Y0(e) {
  return e instanceof ho || (e = io(e)), e ? (e = e.rgb(), new je(e.r, e.g, e.b, e.opacity)) : new je();
}
function ga(e, t, n, o) {
  return arguments.length === 1 ? Y0(e) : new je(e, t, n, o ?? 1);
}
function je(e, t, n, o) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +o;
}
Ya(je, ga, Zc(ho, {
  brighter(e) {
    return e = e == null ? ar : Math.pow(ar, e), new je(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? oo : Math.pow(oo, e), new je(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new je(en(this.r), en(this.g), en(this.b), lr(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: as,
  // Deprecated! Use color.formatHex.
  formatHex: as,
  formatHex8: U0,
  formatRgb: ls,
  toString: ls
}));
function as() {
  return `#${Wt(this.r)}${Wt(this.g)}${Wt(this.b)}`;
}
function U0() {
  return `#${Wt(this.r)}${Wt(this.g)}${Wt(this.b)}${Wt((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function ls() {
  const e = lr(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${en(this.r)}, ${en(this.g)}, ${en(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function lr(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function en(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function Wt(e) {
  return e = en(e), (e < 16 ? "0" : "") + e.toString(16);
}
function ss(e, t, n, o) {
  return o <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new at(e, t, n, o);
}
function Jc(e) {
  if (e instanceof at) return new at(e.h, e.s, e.l, e.opacity);
  if (e instanceof ho || (e = io(e)), !e) return new at();
  if (e instanceof at) return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, o = e.b / 255, r = Math.min(t, n, o), a = Math.max(t, n, o), i = NaN, l = a - r, s = (a + r) / 2;
  return l ? (t === a ? i = (n - o) / l + (n < o) * 6 : n === a ? i = (o - t) / l + 2 : i = (t - n) / l + 4, l /= s < 0.5 ? a + r : 2 - a - r, i *= 60) : l = s > 0 && s < 1 ? 0 : i, new at(i, l, s, e.opacity);
}
function q0(e, t, n, o) {
  return arguments.length === 1 ? Jc(e) : new at(e, t, n, o ?? 1);
}
function at(e, t, n, o) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +o;
}
Ya(at, q0, Zc(ho, {
  brighter(e) {
    return e = e == null ? ar : Math.pow(ar, e), new at(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? oo : Math.pow(oo, e), new at(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, o = n + (n < 0.5 ? n : 1 - n) * t, r = 2 * n - o;
    return new je(
      Jr(e >= 240 ? e - 240 : e + 120, r, o),
      Jr(e, r, o),
      Jr(e < 120 ? e + 240 : e - 120, r, o),
      this.opacity
    );
  },
  clamp() {
    return new at(us(this.h), To(this.s), To(this.l), lr(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = lr(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${us(this.h)}, ${To(this.s) * 100}%, ${To(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function us(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function To(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Jr(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const Qc = (e) => () => e;
function X0(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function W0(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(o) {
    return Math.pow(e + o * t, n);
  };
}
function K0(e) {
  return (e = +e) == 1 ? ed : function(t, n) {
    return n - t ? W0(t, n, e) : Qc(isNaN(t) ? n : t);
  };
}
function ed(e, t) {
  var n = t - e;
  return n ? X0(e, n) : Qc(isNaN(e) ? t : e);
}
const cs = (function e(t) {
  var n = K0(t);
  function o(r, a) {
    var i = n((r = ga(r)).r, (a = ga(a)).r), l = n(r.g, a.g), s = n(r.b, a.b), c = ed(r.opacity, a.opacity);
    return function(u) {
      return r.r = i(u), r.g = l(u), r.b = s(u), r.opacity = c(u), r + "";
    };
  }
  return o.gamma = e, o;
})(1);
function Bt(e, t) {
  return e = +e, t = +t, function(n) {
    return e * (1 - n) + t * n;
  };
}
var va = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Qr = new RegExp(va.source, "g");
function j0(e) {
  return function() {
    return e;
  };
}
function Z0(e) {
  return function(t) {
    return e(t) + "";
  };
}
function J0(e, t) {
  var n = va.lastIndex = Qr.lastIndex = 0, o, r, a, i = -1, l = [], s = [];
  for (e = e + "", t = t + ""; (o = va.exec(e)) && (r = Qr.exec(t)); )
    (a = r.index) > n && (a = t.slice(n, a), l[i] ? l[i] += a : l[++i] = a), (o = o[0]) === (r = r[0]) ? l[i] ? l[i] += r : l[++i] = r : (l[++i] = null, s.push({ i, x: Bt(o, r) })), n = Qr.lastIndex;
  return n < t.length && (a = t.slice(n), l[i] ? l[i] += a : l[++i] = a), l.length < 2 ? s[0] ? Z0(s[0].x) : j0(t) : (t = s.length, function(c) {
    for (var u = 0, d; u < t; ++u) l[(d = s[u]).i] = d.x(c);
    return l.join("");
  });
}
var ds = 180 / Math.PI, ma = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function td(e, t, n, o, r, a) {
  var i, l, s;
  return (i = Math.sqrt(e * e + t * t)) && (e /= i, t /= i), (s = e * n + t * o) && (n -= e * s, o -= t * s), (l = Math.sqrt(n * n + o * o)) && (n /= l, o /= l, s /= l), e * o < t * n && (e = -e, t = -t, s = -s, i = -i), {
    translateX: r,
    translateY: a,
    rotate: Math.atan2(t, e) * ds,
    skewX: Math.atan(s) * ds,
    scaleX: i,
    scaleY: l
  };
}
var Io;
function Q0(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? ma : td(t.a, t.b, t.c, t.d, t.e, t.f);
}
function ew(e) {
  return e == null || (Io || (Io = document.createElementNS("http://www.w3.org/2000/svg", "g")), Io.setAttribute("transform", e), !(e = Io.transform.baseVal.consolidate())) ? ma : (e = e.matrix, td(e.a, e.b, e.c, e.d, e.e, e.f));
}
function nd(e, t, n, o) {
  function r(c) {
    return c.length ? c.pop() + " " : "";
  }
  function a(c, u, d, f, h, b) {
    if (c !== d || u !== f) {
      var k = h.push("translate(", null, t, null, n);
      b.push({ i: k - 4, x: Bt(c, d) }, { i: k - 2, x: Bt(u, f) });
    } else (d || f) && h.push("translate(" + d + t + f + n);
  }
  function i(c, u, d, f) {
    c !== u ? (c - u > 180 ? u += 360 : u - c > 180 && (c += 360), f.push({ i: d.push(r(d) + "rotate(", null, o) - 2, x: Bt(c, u) })) : u && d.push(r(d) + "rotate(" + u + o);
  }
  function l(c, u, d, f) {
    c !== u ? f.push({ i: d.push(r(d) + "skewX(", null, o) - 2, x: Bt(c, u) }) : u && d.push(r(d) + "skewX(" + u + o);
  }
  function s(c, u, d, f, h, b) {
    if (c !== d || u !== f) {
      var k = h.push(r(h) + "scale(", null, ",", null, ")");
      b.push({ i: k - 4, x: Bt(c, d) }, { i: k - 2, x: Bt(u, f) });
    } else (d !== 1 || f !== 1) && h.push(r(h) + "scale(" + d + "," + f + ")");
  }
  return function(c, u) {
    var d = [], f = [];
    return c = e(c), u = e(u), a(c.translateX, c.translateY, u.translateX, u.translateY, d, f), i(c.rotate, u.rotate, d, f), l(c.skewX, u.skewX, d, f), s(c.scaleX, c.scaleY, u.scaleX, u.scaleY, d, f), c = u = null, function(h) {
      for (var b = -1, k = f.length, m; ++b < k; ) d[(m = f[b]).i] = m.x(h);
      return d.join("");
    };
  };
}
var tw = nd(Q0, "px, ", "px)", "deg)"), nw = nd(ew, ", ", ")", ")"), ow = 1e-12;
function fs(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function rw(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function iw(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
const aw = (function e(t, n, o) {
  function r(a, i) {
    var l = a[0], s = a[1], c = a[2], u = i[0], d = i[1], f = i[2], h = u - l, b = d - s, k = h * h + b * b, m, p;
    if (k < ow)
      p = Math.log(f / c) / t, m = function(X) {
        return [
          l + X * h,
          s + X * b,
          c * Math.exp(t * X * p)
        ];
      };
    else {
      var v = Math.sqrt(k), g = (f * f - c * c + o * k) / (2 * c * n * v), x = (f * f - c * c - o * k) / (2 * f * n * v), O = Math.log(Math.sqrt(g * g + 1) - g), G = Math.log(Math.sqrt(x * x + 1) - x);
      p = (G - O) / t, m = function(X) {
        var N = X * p, T = fs(O), I = c / (n * v) * (T * iw(t * N + O) - rw(O));
        return [
          l + I * h,
          s + I * b,
          c * T / fs(t * N + O)
        ];
      };
    }
    return m.duration = p * 1e3 * t / Math.SQRT2, m;
  }
  return r.rho = function(a) {
    var i = Math.max(1e-3, +a), l = i * i, s = l * l;
    return e(i, l, s);
  }, r;
})(Math.SQRT2, 2, 4);
var _n = 0, Rn = 0, In = 0, od = 1e3, sr, zn, ur = 0, rn = 0, Sr = 0, ao = typeof performance == "object" && performance.now ? performance : Date, rd = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function Ua() {
  return rn || (rd(lw), rn = ao.now() + Sr);
}
function lw() {
  rn = 0;
}
function cr() {
  this._call = this._time = this._next = null;
}
cr.prototype = id.prototype = {
  constructor: cr,
  restart: function(e, t, n) {
    if (typeof e != "function") throw new TypeError("callback is not a function");
    n = (n == null ? Ua() : +n) + (t == null ? 0 : +t), !this._next && zn !== this && (zn ? zn._next = this : sr = this, zn = this), this._call = e, this._time = n, ya();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, ya());
  }
};
function id(e, t, n) {
  var o = new cr();
  return o.restart(e, t, n), o;
}
function sw() {
  Ua(), ++_n;
  for (var e = sr, t; e; )
    (t = rn - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --_n;
}
function hs() {
  rn = (ur = ao.now()) + Sr, _n = Rn = 0;
  try {
    sw();
  } finally {
    _n = 0, cw(), rn = 0;
  }
}
function uw() {
  var e = ao.now(), t = e - ur;
  t > od && (Sr -= t, ur = e);
}
function cw() {
  for (var e, t = sr, n, o = 1 / 0; t; )
    t._call ? (o > t._time && (o = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : sr = n);
  zn = e, ya(o);
}
function ya(e) {
  if (!_n) {
    Rn && (Rn = clearTimeout(Rn));
    var t = e - rn;
    t > 24 ? (e < 1 / 0 && (Rn = setTimeout(hs, e - ao.now() - Sr)), In && (In = clearInterval(In))) : (In || (ur = ao.now(), In = setInterval(uw, od)), _n = 1, rd(hs));
  }
}
function ps(e, t, n) {
  var o = new cr();
  return t = t == null ? 0 : +t, o.restart((r) => {
    o.stop(), e(r + t);
  }, t, n), o;
}
var dw = Ha("start", "end", "cancel", "interrupt"), fw = [], ad = 0, gs = 1, ba = 2, Yo = 3, vs = 4, wa = 5, Uo = 6;
function Nr(e, t, n, o, r, a) {
  var i = e.__transition;
  if (!i) e.__transition = {};
  else if (n in i) return;
  hw(e, n, {
    name: t,
    index: o,
    // For context during callback.
    group: r,
    // For context during callback.
    on: dw,
    tween: fw,
    time: a.time,
    delay: a.delay,
    duration: a.duration,
    ease: a.ease,
    timer: null,
    state: ad
  });
}
function qa(e, t) {
  var n = ct(e, t);
  if (n.state > ad) throw new Error("too late; already scheduled");
  return n;
}
function _t(e, t) {
  var n = ct(e, t);
  if (n.state > Yo) throw new Error("too late; already running");
  return n;
}
function ct(e, t) {
  var n = e.__transition;
  if (!n || !(n = n[t])) throw new Error("transition not found");
  return n;
}
function hw(e, t, n) {
  var o = e.__transition, r;
  o[t] = n, n.timer = id(a, 0, n.time);
  function a(c) {
    n.state = gs, n.timer.restart(i, n.delay, n.time), n.delay <= c && i(c - n.delay);
  }
  function i(c) {
    var u, d, f, h;
    if (n.state !== gs) return s();
    for (u in o)
      if (h = o[u], h.name === n.name) {
        if (h.state === Yo) return ps(i);
        h.state === vs ? (h.state = Uo, h.timer.stop(), h.on.call("interrupt", e, e.__data__, h.index, h.group), delete o[u]) : +u < t && (h.state = Uo, h.timer.stop(), h.on.call("cancel", e, e.__data__, h.index, h.group), delete o[u]);
      }
    if (ps(function() {
      n.state === Yo && (n.state = vs, n.timer.restart(l, n.delay, n.time), l(c));
    }), n.state = ba, n.on.call("start", e, e.__data__, n.index, n.group), n.state === ba) {
      for (n.state = Yo, r = new Array(f = n.tween.length), u = 0, d = -1; u < f; ++u)
        (h = n.tween[u].value.call(e, e.__data__, n.index, n.group)) && (r[++d] = h);
      r.length = d + 1;
    }
  }
  function l(c) {
    for (var u = c < n.duration ? n.ease.call(null, c / n.duration) : (n.timer.restart(s), n.state = wa, 1), d = -1, f = r.length; ++d < f; )
      r[d].call(e, u);
    n.state === wa && (n.on.call("end", e, e.__data__, n.index, n.group), s());
  }
  function s() {
    n.state = Uo, n.timer.stop(), delete o[t];
    for (var c in o) return;
    delete e.__transition;
  }
}
function qo(e, t) {
  var n = e.__transition, o, r, a = !0, i;
  if (n) {
    t = t == null ? null : t + "";
    for (i in n) {
      if ((o = n[i]).name !== t) {
        a = !1;
        continue;
      }
      r = o.state > ba && o.state < wa, o.state = Uo, o.timer.stop(), o.on.call(r ? "interrupt" : "cancel", e, e.__data__, o.index, o.group), delete n[i];
    }
    a && delete e.__transition;
  }
}
function pw(e) {
  return this.each(function() {
    qo(this, e);
  });
}
function gw(e, t) {
  var n, o;
  return function() {
    var r = _t(this, e), a = r.tween;
    if (a !== n) {
      o = n = a;
      for (var i = 0, l = o.length; i < l; ++i)
        if (o[i].name === t) {
          o = o.slice(), o.splice(i, 1);
          break;
        }
    }
    r.tween = o;
  };
}
function vw(e, t, n) {
  var o, r;
  if (typeof n != "function") throw new Error();
  return function() {
    var a = _t(this, e), i = a.tween;
    if (i !== o) {
      r = (o = i).slice();
      for (var l = { name: t, value: n }, s = 0, c = r.length; s < c; ++s)
        if (r[s].name === t) {
          r[s] = l;
          break;
        }
      s === c && r.push(l);
    }
    a.tween = r;
  };
}
function mw(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var o = ct(this.node(), n).tween, r = 0, a = o.length, i; r < a; ++r)
      if ((i = o[r]).name === e)
        return i.value;
    return null;
  }
  return this.each((t == null ? gw : vw)(n, e, t));
}
function Xa(e, t, n) {
  var o = e._id;
  return e.each(function() {
    var r = _t(this, o);
    (r.value || (r.value = {}))[t] = n.apply(this, arguments);
  }), function(r) {
    return ct(r, o).value[t];
  };
}
function ld(e, t) {
  var n;
  return (typeof t == "number" ? Bt : t instanceof io ? cs : (n = io(t)) ? (t = n, cs) : J0)(e, t);
}
function yw(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function bw(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function ww(e, t, n) {
  var o, r = n + "", a;
  return function() {
    var i = this.getAttribute(e);
    return i === r ? null : i === o ? a : a = t(o = i, n);
  };
}
function _w(e, t, n) {
  var o, r = n + "", a;
  return function() {
    var i = this.getAttributeNS(e.space, e.local);
    return i === r ? null : i === o ? a : a = t(o = i, n);
  };
}
function kw(e, t, n) {
  var o, r, a;
  return function() {
    var i, l = n(this), s;
    return l == null ? void this.removeAttribute(e) : (i = this.getAttribute(e), s = l + "", i === s ? null : i === o && s === r ? a : (r = s, a = t(o = i, l)));
  };
}
function xw(e, t, n) {
  var o, r, a;
  return function() {
    var i, l = n(this), s;
    return l == null ? void this.removeAttributeNS(e.space, e.local) : (i = this.getAttributeNS(e.space, e.local), s = l + "", i === s ? null : i === o && s === r ? a : (r = s, a = t(o = i, l)));
  };
}
function Ew(e, t) {
  var n = $r(e), o = n === "transform" ? nw : ld;
  return this.attrTween(e, typeof t == "function" ? (n.local ? xw : kw)(n, o, Xa(this, "attr." + e, t)) : t == null ? (n.local ? bw : yw)(n) : (n.local ? _w : ww)(n, o, t));
}
function $w(e, t) {
  return function(n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function Sw(e, t) {
  return function(n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function Nw(e, t) {
  var n, o;
  function r() {
    var a = t.apply(this, arguments);
    return a !== o && (n = (o = a) && Sw(e, a)), n;
  }
  return r._value = t, r;
}
function Cw(e, t) {
  var n, o;
  function r() {
    var a = t.apply(this, arguments);
    return a !== o && (n = (o = a) && $w(e, a)), n;
  }
  return r._value = t, r;
}
function Mw(e, t) {
  var n = "attr." + e;
  if (arguments.length < 2) return (n = this.tween(n)) && n._value;
  if (t == null) return this.tween(n, null);
  if (typeof t != "function") throw new Error();
  var o = $r(e);
  return this.tween(n, (o.local ? Nw : Cw)(o, t));
}
function Tw(e, t) {
  return function() {
    qa(this, e).delay = +t.apply(this, arguments);
  };
}
function Iw(e, t) {
  return t = +t, function() {
    qa(this, e).delay = t;
  };
}
function Dw(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? Tw : Iw)(t, e)) : ct(this.node(), t).delay;
}
function Aw(e, t) {
  return function() {
    _t(this, e).duration = +t.apply(this, arguments);
  };
}
function Pw(e, t) {
  return t = +t, function() {
    _t(this, e).duration = t;
  };
}
function Ow(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? Aw : Pw)(t, e)) : ct(this.node(), t).duration;
}
function Rw(e, t) {
  if (typeof t != "function") throw new Error();
  return function() {
    _t(this, e).ease = t;
  };
}
function zw(e) {
  var t = this._id;
  return arguments.length ? this.each(Rw(t, e)) : ct(this.node(), t).ease;
}
function Bw(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    if (typeof n != "function") throw new Error();
    _t(this, e).ease = n;
  };
}
function Lw(e) {
  if (typeof e != "function") throw new Error();
  return this.each(Bw(this._id, e));
}
function Vw(e) {
  typeof e != "function" && (e = Hc(e));
  for (var t = this._groups, n = t.length, o = new Array(n), r = 0; r < n; ++r)
    for (var a = t[r], i = a.length, l = o[r] = [], s, c = 0; c < i; ++c)
      (s = a[c]) && e.call(s, s.__data__, c, a) && l.push(s);
  return new At(o, this._parents, this._name, this._id);
}
function Hw(e) {
  if (e._id !== this._id) throw new Error();
  for (var t = this._groups, n = e._groups, o = t.length, r = n.length, a = Math.min(o, r), i = new Array(o), l = 0; l < a; ++l)
    for (var s = t[l], c = n[l], u = s.length, d = i[l] = new Array(u), f, h = 0; h < u; ++h)
      (f = s[h] || c[h]) && (d[h] = f);
  for (; l < o; ++l)
    i[l] = t[l];
  return new At(i, this._parents, this._name, this._id);
}
function Fw(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var n = t.indexOf(".");
    return n >= 0 && (t = t.slice(0, n)), !t || t === "start";
  });
}
function Gw(e, t, n) {
  var o, r, a = Fw(t) ? qa : _t;
  return function() {
    var i = a(this, e), l = i.on;
    l !== o && (r = (o = l).copy()).on(t, n), i.on = r;
  };
}
function Yw(e, t) {
  var n = this._id;
  return arguments.length < 2 ? ct(this.node(), n).on.on(e) : this.each(Gw(n, e, t));
}
function Uw(e) {
  return function() {
    var t = this.parentNode;
    for (var n in this.__transition) if (+n !== e) return;
    t && t.removeChild(this);
  };
}
function qw() {
  return this.on("end.remove", Uw(this._id));
}
function Xw(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Fa(e));
  for (var o = this._groups, r = o.length, a = new Array(r), i = 0; i < r; ++i)
    for (var l = o[i], s = l.length, c = a[i] = new Array(s), u, d, f = 0; f < s; ++f)
      (u = l[f]) && (d = e.call(u, u.__data__, f, l)) && ("__data__" in u && (d.__data__ = u.__data__), c[f] = d, Nr(c[f], t, n, f, c, ct(u, n)));
  return new At(a, this._parents, t, n);
}
function Ww(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Vc(e));
  for (var o = this._groups, r = o.length, a = [], i = [], l = 0; l < r; ++l)
    for (var s = o[l], c = s.length, u, d = 0; d < c; ++d)
      if (u = s[d]) {
        for (var f = e.call(u, u.__data__, d, s), h, b = ct(u, n), k = 0, m = f.length; k < m; ++k)
          (h = f[k]) && Nr(h, t, n, k, f, b);
        a.push(f), i.push(u);
      }
  return new At(a, i, t, n);
}
var Kw = fo.prototype.constructor;
function jw() {
  return new Kw(this._groups, this._parents);
}
function Zw(e, t) {
  var n, o, r;
  return function() {
    var a = wn(this, e), i = (this.style.removeProperty(e), wn(this, e));
    return a === i ? null : a === n && i === o ? r : r = t(n = a, o = i);
  };
}
function sd(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function Jw(e, t, n) {
  var o, r = n + "", a;
  return function() {
    var i = wn(this, e);
    return i === r ? null : i === o ? a : a = t(o = i, n);
  };
}
function Qw(e, t, n) {
  var o, r, a;
  return function() {
    var i = wn(this, e), l = n(this), s = l + "";
    return l == null && (s = l = (this.style.removeProperty(e), wn(this, e))), i === s ? null : i === o && s === r ? a : (r = s, a = t(o = i, l));
  };
}
function e_(e, t) {
  var n, o, r, a = "style." + t, i = "end." + a, l;
  return function() {
    var s = _t(this, e), c = s.on, u = s.value[a] == null ? l || (l = sd(t)) : void 0;
    (c !== n || r !== u) && (o = (n = c).copy()).on(i, r = u), s.on = o;
  };
}
function t_(e, t, n) {
  var o = (e += "") == "transform" ? tw : ld;
  return t == null ? this.styleTween(e, Zw(e, o)).on("end.style." + e, sd(e)) : typeof t == "function" ? this.styleTween(e, Qw(e, o, Xa(this, "style." + e, t))).each(e_(this._id, e)) : this.styleTween(e, Jw(e, o, t), n).on("end.style." + e, null);
}
function n_(e, t, n) {
  return function(o) {
    this.style.setProperty(e, t.call(this, o), n);
  };
}
function o_(e, t, n) {
  var o, r;
  function a() {
    var i = t.apply(this, arguments);
    return i !== r && (o = (r = i) && n_(e, i, n)), o;
  }
  return a._value = t, a;
}
function r_(e, t, n) {
  var o = "style." + (e += "");
  if (arguments.length < 2) return (o = this.tween(o)) && o._value;
  if (t == null) return this.tween(o, null);
  if (typeof t != "function") throw new Error();
  return this.tween(o, o_(e, t, n ?? ""));
}
function i_(e) {
  return function() {
    this.textContent = e;
  };
}
function a_(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function l_(e) {
  return this.tween("text", typeof e == "function" ? a_(Xa(this, "text", e)) : i_(e == null ? "" : e + ""));
}
function s_(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function u_(e) {
  var t, n;
  function o() {
    var r = e.apply(this, arguments);
    return r !== n && (t = (n = r) && s_(r)), t;
  }
  return o._value = e, o;
}
function c_(e) {
  var t = "text";
  if (arguments.length < 1) return (t = this.tween(t)) && t._value;
  if (e == null) return this.tween(t, null);
  if (typeof e != "function") throw new Error();
  return this.tween(t, u_(e));
}
function d_() {
  for (var e = this._name, t = this._id, n = ud(), o = this._groups, r = o.length, a = 0; a < r; ++a)
    for (var i = o[a], l = i.length, s, c = 0; c < l; ++c)
      if (s = i[c]) {
        var u = ct(s, t);
        Nr(s, e, n, c, i, {
          time: u.time + u.delay + u.duration,
          delay: 0,
          duration: u.duration,
          ease: u.ease
        });
      }
  return new At(o, this._parents, e, n);
}
function f_() {
  var e, t, n = this, o = n._id, r = n.size();
  return new Promise(function(a, i) {
    var l = { value: i }, s = { value: function() {
      --r === 0 && a();
    } };
    n.each(function() {
      var c = _t(this, o), u = c.on;
      u !== e && (t = (e = u).copy(), t._.cancel.push(l), t._.interrupt.push(l), t._.end.push(s)), c.on = t;
    }), r === 0 && a();
  });
}
var h_ = 0;
function At(e, t, n, o) {
  this._groups = e, this._parents = t, this._name = n, this._id = o;
}
function ud() {
  return ++h_;
}
var Et = fo.prototype;
At.prototype = {
  constructor: At,
  select: Xw,
  selectAll: Ww,
  selectChild: Et.selectChild,
  selectChildren: Et.selectChildren,
  filter: Vw,
  merge: Hw,
  selection: jw,
  transition: d_,
  call: Et.call,
  nodes: Et.nodes,
  node: Et.node,
  size: Et.size,
  empty: Et.empty,
  each: Et.each,
  on: Yw,
  attr: Ew,
  attrTween: Mw,
  style: t_,
  styleTween: r_,
  text: l_,
  textTween: c_,
  remove: qw,
  tween: mw,
  delay: Dw,
  duration: Ow,
  ease: zw,
  easeVarying: Lw,
  end: f_,
  [Symbol.iterator]: Et[Symbol.iterator]
};
function p_(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var g_ = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: p_
};
function v_(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return n;
}
function m_(e) {
  var t, n;
  e instanceof At ? (t = e._id, e = e._name) : (t = ud(), (n = g_).time = Ua(), e = e == null ? null : e + "");
  for (var o = this._groups, r = o.length, a = 0; a < r; ++a)
    for (var i = o[a], l = i.length, s, c = 0; c < l; ++c)
      (s = i[c]) && Nr(s, e, t, c, i, n || v_(s, t));
  return new At(o, this._parents, e, t);
}
fo.prototype.interrupt = pw;
fo.prototype.transition = m_;
const Do = (e) => () => e;
function y_(e, {
  sourceEvent: t,
  target: n,
  transform: o,
  dispatch: r
}) {
  Object.defineProperties(this, {
    type: { value: e, enumerable: !0, configurable: !0 },
    sourceEvent: { value: t, enumerable: !0, configurable: !0 },
    target: { value: n, enumerable: !0, configurable: !0 },
    transform: { value: o, enumerable: !0, configurable: !0 },
    _: { value: r }
  });
}
function Mt(e, t, n) {
  this.k = e, this.x = t, this.y = n;
}
Mt.prototype = {
  constructor: Mt,
  scale: function(e) {
    return e === 1 ? this : new Mt(this.k * e, this.x, this.y);
  },
  translate: function(e, t) {
    return e === 0 & t === 0 ? this : new Mt(this.k, this.x + this.k * e, this.y + this.k * t);
  },
  apply: function(e) {
    return [e[0] * this.k + this.x, e[1] * this.k + this.y];
  },
  applyX: function(e) {
    return e * this.k + this.x;
  },
  applyY: function(e) {
    return e * this.k + this.y;
  },
  invert: function(e) {
    return [(e[0] - this.x) / this.k, (e[1] - this.y) / this.k];
  },
  invertX: function(e) {
    return (e - this.x) / this.k;
  },
  invertY: function(e) {
    return (e - this.y) / this.k;
  },
  rescaleX: function(e) {
    return e.copy().domain(e.range().map(this.invertX, this).map(e.invert, e));
  },
  rescaleY: function(e) {
    return e.copy().domain(e.range().map(this.invertY, this).map(e.invert, e));
  },
  toString: function() {
    return "translate(" + this.x + "," + this.y + ") scale(" + this.k + ")";
  }
};
var Wa = new Mt(1, 0, 0);
Mt.prototype;
function ei(e) {
  e.stopImmediatePropagation();
}
function Dn(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function b_(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function w_() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function ms() {
  return this.__zoom || Wa;
}
function __(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function k_() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function x_(e, t, n) {
  var o = e.invertX(t[0][0]) - n[0][0], r = e.invertX(t[1][0]) - n[1][0], a = e.invertY(t[0][1]) - n[0][1], i = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    r > o ? (o + r) / 2 : Math.min(0, o) || Math.max(0, r),
    i > a ? (a + i) / 2 : Math.min(0, a) || Math.max(0, i)
  );
}
function E_() {
  var e = b_, t = w_, n = x_, o = __, r = k_, a = [0, 1 / 0], i = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], l = 250, s = aw, c = Ha("start", "zoom", "end"), u, d, f, h = 500, b = 150, k = 0, m = 10;
  function p(y) {
    y.property("__zoom", ms).on("wheel.zoom", N, { passive: !1 }).on("mousedown.zoom", T).on("dblclick.zoom", I).filter(r).on("touchstart.zoom", B).on("touchmove.zoom", M).on("touchend.zoom touchcancel.zoom", J).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  p.transform = function(y, R, S, U) {
    var Y = y.selection ? y.selection() : y;
    Y.property("__zoom", ms), y !== Y ? O(y, R, S, U) : Y.interrupt().each(function() {
      G(this, arguments).event(U).start().zoom(null, typeof R == "function" ? R.apply(this, arguments) : R).end();
    });
  }, p.scaleBy = function(y, R, S, U) {
    p.scaleTo(y, function() {
      var Y = this.__zoom.k, j = typeof R == "function" ? R.apply(this, arguments) : R;
      return Y * j;
    }, S, U);
  }, p.scaleTo = function(y, R, S, U) {
    p.transform(y, function() {
      var Y = t.apply(this, arguments), j = this.__zoom, W = S == null ? x(Y) : typeof S == "function" ? S.apply(this, arguments) : S, Q = j.invert(W), oe = typeof R == "function" ? R.apply(this, arguments) : R;
      return n(g(v(j, oe), W, Q), Y, i);
    }, S, U);
  }, p.translateBy = function(y, R, S, U) {
    p.transform(y, function() {
      return n(this.__zoom.translate(
        typeof R == "function" ? R.apply(this, arguments) : R,
        typeof S == "function" ? S.apply(this, arguments) : S
      ), t.apply(this, arguments), i);
    }, null, U);
  }, p.translateTo = function(y, R, S, U, Y) {
    p.transform(y, function() {
      var j = t.apply(this, arguments), W = this.__zoom, Q = U == null ? x(j) : typeof U == "function" ? U.apply(this, arguments) : U;
      return n(Wa.translate(Q[0], Q[1]).scale(W.k).translate(
        typeof R == "function" ? -R.apply(this, arguments) : -R,
        typeof S == "function" ? -S.apply(this, arguments) : -S
      ), j, i);
    }, U, Y);
  };
  function v(y, R) {
    return R = Math.max(a[0], Math.min(a[1], R)), R === y.k ? y : new Mt(R, y.x, y.y);
  }
  function g(y, R, S) {
    var U = R[0] - S[0] * y.k, Y = R[1] - S[1] * y.k;
    return U === y.x && Y === y.y ? y : new Mt(y.k, U, Y);
  }
  function x(y) {
    return [(+y[0][0] + +y[1][0]) / 2, (+y[0][1] + +y[1][1]) / 2];
  }
  function O(y, R, S, U) {
    y.on("start.zoom", function() {
      G(this, arguments).event(U).start();
    }).on("interrupt.zoom end.zoom", function() {
      G(this, arguments).event(U).end();
    }).tween("zoom", function() {
      var Y = this, j = arguments, W = G(Y, j).event(U), Q = t.apply(Y, j), oe = S == null ? x(Q) : typeof S == "function" ? S.apply(Y, j) : S, L = Math.max(Q[1][0] - Q[0][0], Q[1][1] - Q[0][1]), q = Y.__zoom, F = typeof R == "function" ? R.apply(Y, j) : R, K = s(q.invert(oe).concat(L / q.k), F.invert(oe).concat(L / F.k));
      return function(ee) {
        if (ee === 1) ee = F;
        else {
          var le = K(ee), ye = L / le[2];
          ee = new Mt(ye, oe[0] - le[0] * ye, oe[1] - le[1] * ye);
        }
        W.zoom(null, ee);
      };
    });
  }
  function G(y, R, S) {
    return !S && y.__zooming || new X(y, R);
  }
  function X(y, R) {
    this.that = y, this.args = R, this.active = 0, this.sourceEvent = null, this.extent = t.apply(y, R), this.taps = 0;
  }
  X.prototype = {
    event: function(y) {
      return y && (this.sourceEvent = y), this;
    },
    start: function() {
      return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
    },
    zoom: function(y, R) {
      return this.mouse && y !== "mouse" && (this.mouse[1] = R.invert(this.mouse[0])), this.touch0 && y !== "touch" && (this.touch0[1] = R.invert(this.touch0[0])), this.touch1 && y !== "touch" && (this.touch1[1] = R.invert(this.touch1[0])), this.that.__zoom = R, this.emit("zoom"), this;
    },
    end: function() {
      return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
    },
    emit: function(y) {
      var R = Vt(this.that).datum();
      c.call(
        y,
        this.that,
        new y_(y, {
          sourceEvent: this.sourceEvent,
          target: p,
          transform: this.that.__zoom,
          dispatch: c
        }),
        R
      );
    }
  };
  function N(y, ...R) {
    if (!e.apply(this, arguments)) return;
    var S = G(this, R).event(y), U = this.__zoom, Y = Math.max(a[0], Math.min(a[1], U.k * Math.pow(2, o.apply(this, arguments)))), j = Rt(y);
    if (S.wheel)
      (S.mouse[0][0] !== j[0] || S.mouse[0][1] !== j[1]) && (S.mouse[1] = U.invert(S.mouse[0] = j)), clearTimeout(S.wheel);
    else {
      if (U.k === Y) return;
      S.mouse = [j, U.invert(j)], qo(this), S.start();
    }
    Dn(y), S.wheel = setTimeout(W, b), S.zoom("mouse", n(g(v(U, Y), S.mouse[0], S.mouse[1]), S.extent, i));
    function W() {
      S.wheel = null, S.end();
    }
  }
  function T(y, ...R) {
    if (f || !e.apply(this, arguments)) return;
    var S = y.currentTarget, U = G(this, R, !0).event(y), Y = Vt(y.view).on("mousemove.zoom", oe, !0).on("mouseup.zoom", L, !0), j = Rt(y, S), W = y.clientX, Q = y.clientY;
    A0(y.view), ei(y), U.mouse = [j, this.__zoom.invert(j)], qo(this), U.start();
    function oe(q) {
      if (Dn(q), !U.moved) {
        var F = q.clientX - W, K = q.clientY - Q;
        U.moved = F * F + K * K > k;
      }
      U.event(q).zoom("mouse", n(g(U.that.__zoom, U.mouse[0] = Rt(q, S), U.mouse[1]), U.extent, i));
    }
    function L(q) {
      Y.on("mousemove.zoom mouseup.zoom", null), P0(q.view, U.moved), Dn(q), U.event(q).end();
    }
  }
  function I(y, ...R) {
    if (e.apply(this, arguments)) {
      var S = this.__zoom, U = Rt(y.changedTouches ? y.changedTouches[0] : y, this), Y = S.invert(U), j = S.k * (y.shiftKey ? 0.5 : 2), W = n(g(v(S, j), U, Y), t.apply(this, R), i);
      Dn(y), l > 0 ? Vt(this).transition().duration(l).call(O, W, U, y) : Vt(this).call(p.transform, W, U, y);
    }
  }
  function B(y, ...R) {
    if (e.apply(this, arguments)) {
      var S = y.touches, U = S.length, Y = G(this, R, y.changedTouches.length === U).event(y), j, W, Q, oe;
      for (ei(y), W = 0; W < U; ++W)
        Q = S[W], oe = Rt(Q, this), oe = [oe, this.__zoom.invert(oe), Q.identifier], Y.touch0 ? !Y.touch1 && Y.touch0[2] !== oe[2] && (Y.touch1 = oe, Y.taps = 0) : (Y.touch0 = oe, j = !0, Y.taps = 1 + !!u);
      u && (u = clearTimeout(u)), j && (Y.taps < 2 && (d = oe[0], u = setTimeout(function() {
        u = null;
      }, h)), qo(this), Y.start());
    }
  }
  function M(y, ...R) {
    if (this.__zooming) {
      var S = G(this, R).event(y), U = y.changedTouches, Y = U.length, j, W, Q, oe;
      for (Dn(y), j = 0; j < Y; ++j)
        W = U[j], Q = Rt(W, this), S.touch0 && S.touch0[2] === W.identifier ? S.touch0[0] = Q : S.touch1 && S.touch1[2] === W.identifier && (S.touch1[0] = Q);
      if (W = S.that.__zoom, S.touch1) {
        var L = S.touch0[0], q = S.touch0[1], F = S.touch1[0], K = S.touch1[1], ee = (ee = F[0] - L[0]) * ee + (ee = F[1] - L[1]) * ee, le = (le = K[0] - q[0]) * le + (le = K[1] - q[1]) * le;
        W = v(W, Math.sqrt(ee / le)), Q = [(L[0] + F[0]) / 2, (L[1] + F[1]) / 2], oe = [(q[0] + K[0]) / 2, (q[1] + K[1]) / 2];
      } else if (S.touch0) Q = S.touch0[0], oe = S.touch0[1];
      else return;
      S.zoom("touch", n(g(W, Q, oe), S.extent, i));
    }
  }
  function J(y, ...R) {
    if (this.__zooming) {
      var S = G(this, R).event(y), U = y.changedTouches, Y = U.length, j, W;
      for (ei(y), f && clearTimeout(f), f = setTimeout(function() {
        f = null;
      }, h), j = 0; j < Y; ++j)
        W = U[j], S.touch0 && S.touch0[2] === W.identifier ? delete S.touch0 : S.touch1 && S.touch1[2] === W.identifier && delete S.touch1;
      if (S.touch1 && !S.touch0 && (S.touch0 = S.touch1, delete S.touch1), S.touch0) S.touch0[1] = this.__zoom.invert(S.touch0[0]);
      else if (S.end(), S.taps === 2 && (W = Rt(W, this), Math.hypot(d[0] - W[0], d[1] - W[1]) < m)) {
        var Q = Vt(this).on("dblclick.zoom");
        Q && Q.apply(this, arguments);
      }
    }
  }
  return p.wheelDelta = function(y) {
    return arguments.length ? (o = typeof y == "function" ? y : Do(+y), p) : o;
  }, p.filter = function(y) {
    return arguments.length ? (e = typeof y == "function" ? y : Do(!!y), p) : e;
  }, p.touchable = function(y) {
    return arguments.length ? (r = typeof y == "function" ? y : Do(!!y), p) : r;
  }, p.extent = function(y) {
    return arguments.length ? (t = typeof y == "function" ? y : Do([[+y[0][0], +y[0][1]], [+y[1][0], +y[1][1]]]), p) : t;
  }, p.scaleExtent = function(y) {
    return arguments.length ? (a[0] = +y[0], a[1] = +y[1], p) : [a[0], a[1]];
  }, p.translateExtent = function(y) {
    return arguments.length ? (i[0][0] = +y[0][0], i[1][0] = +y[1][0], i[0][1] = +y[0][1], i[1][1] = +y[1][1], p) : [[i[0][0], i[0][1]], [i[1][0], i[1][1]]];
  }, p.constrain = function(y) {
    return arguments.length ? (n = y, p) : n;
  }, p.duration = function(y) {
    return arguments.length ? (l = +y, p) : l;
  }, p.interpolate = function(y) {
    return arguments.length ? (s = y, p) : s;
  }, p.on = function() {
    var y = c.on.apply(c, arguments);
    return y === c ? p : y;
  }, p.clickDistance = function(y) {
    return arguments.length ? (k = (y = +y) * y, p) : Math.sqrt(k);
  }, p.tapDistance = function(y) {
    return arguments.length ? (m = +y, p) : m;
  }, p;
}
const cd = Symbol("MiniMapSlots"), $_ = ["id", "x", "y", "rx", "ry", "width", "height", "fill", "stroke", "stroke-width", "shape-rendering"], S_ = {
  name: "MiniMapNode",
  compatConfig: { MODE: 3 },
  inheritAttrs: !1
}, N_ = /* @__PURE__ */ $e({
  ...S_,
  props: {
    id: {},
    type: {},
    selected: { type: Boolean },
    dragging: { type: Boolean },
    position: {},
    dimensions: {},
    borderRadius: {},
    color: {},
    shapeRendering: {},
    strokeColor: {},
    strokeWidth: {},
    hidden: { type: Boolean }
  },
  emits: ["click", "dblclick", "mouseenter", "mousemove", "mouseleave"],
  setup(e, { emit: t }) {
    const n = e, o = Tt(cd), r = Ca(), a = De(() => r.style ?? {});
    function i(d) {
      t("click", d);
    }
    function l(d) {
      t("dblclick", d);
    }
    function s(d) {
      t("mouseenter", d);
    }
    function c(d) {
      t("mousemove", d);
    }
    function u(d) {
      t("mouseleave", d);
    }
    return (d, f) => !d.hidden && d.dimensions.width !== 0 && d.dimensions.height !== 0 ? (A(), H(we, { key: 0 }, [
      te(o)[`node-${n.type}`] ? (A(), Te(Lt(te(o)[`node-${n.type}`]), Cf(We({ key: 0 }, { ...n, ...d.$attrs })), null, 16)) : (A(), H("rect", We({
        key: 1,
        id: d.id
      }, d.$attrs, {
        class: ["vue-flow__minimap-node", { selected: d.selected, dragging: d.dragging }],
        x: d.position.x,
        y: d.position.y,
        rx: d.borderRadius,
        ry: d.borderRadius,
        width: d.dimensions.width,
        height: d.dimensions.height,
        fill: d.color || a.value.background || a.value.backgroundColor,
        stroke: d.strokeColor,
        "stroke-width": d.strokeWidth,
        "shape-rendering": d.shapeRendering,
        onClick: i,
        onDblclick: l,
        onMouseenter: s,
        onMousemove: c,
        onMouseleave: u
      }), null, 16, $_))
    ], 64)) : ce("", !0);
  }
}), C_ = ["width", "height", "viewBox", "aria-labelledby"], M_ = ["id"], T_ = ["d", "fill", "stroke", "stroke-width"], I_ = {
  name: "MiniMap",
  compatConfig: { MODE: 3 }
}, D_ = /* @__PURE__ */ $e({
  ...I_,
  props: {
    nodeColor: { type: [String, Function], default: "#e2e2e2" },
    nodeStrokeColor: { type: [String, Function], default: "transparent" },
    nodeClassName: { type: [String, Function] },
    nodeBorderRadius: { default: 5 },
    nodeStrokeWidth: { default: 2 },
    maskColor: { default: "rgb(240, 240, 240, 0.6)" },
    maskStrokeColor: { default: "none" },
    maskStrokeWidth: { default: 1 },
    position: { default: "bottom-right" },
    pannable: { type: Boolean, default: !1 },
    zoomable: { type: Boolean, default: !1 },
    width: {},
    height: {},
    ariaLabel: { default: "Vue Flow mini map" },
    inversePan: { type: Boolean, default: !1 },
    zoomStep: { default: 1 },
    offsetScale: { default: 5 },
    maskBorderRadius: { default: 0 }
  },
  emits: ["click", "nodeClick", "nodeDblclick", "nodeMouseenter", "nodeMousemove", "nodeMouseleave"],
  setup(e, { emit: t }) {
    const n = Su(), o = Ca(), r = 200, a = 150, { id: i, edges: l, viewport: s, translateExtent: c, dimensions: u, emits: d, d3Selection: f, d3Zoom: h, getNodesInitialized: b } = ze(), k = ue();
    It(cd, n);
    const m = De(() => {
      var Y;
      return e.width ?? ((Y = o.style) == null ? void 0 : Y.width) ?? r;
    }), p = De(() => {
      var Y;
      return e.height ?? ((Y = o.style) == null ? void 0 : Y.height) ?? a;
    }), v = typeof window > "u" || window.chrome ? "crispEdges" : "geometricPrecision", g = ne(() => typeof e.nodeColor == "string" ? () => e.nodeColor : e.nodeColor), x = ne(
      () => typeof e.nodeStrokeColor == "string" ? () => e.nodeStrokeColor : e.nodeStrokeColor
    ), O = ne(
      () => typeof e.nodeClassName == "string" ? () => e.nodeClassName : typeof e.nodeClassName == "function" ? e.nodeClassName : () => ""
    ), G = ne(() => za(b.value.filter((Y) => !Y.hidden))), X = ne(() => ({
      x: -s.value.x / s.value.zoom,
      y: -s.value.y / s.value.zoom,
      width: u.value.width / s.value.zoom,
      height: u.value.height / s.value.zoom
    })), N = ne(
      () => b.value && b.value.length ? cm(G.value, X.value) : X.value
    ), T = ne(() => {
      const Y = N.value.width / m.value, j = N.value.height / p.value;
      return Math.max(Y, j);
    }), I = ne(() => {
      const Y = T.value * m.value, j = T.value * p.value, W = e.offsetScale * T.value;
      return {
        offset: W,
        x: N.value.x - (Y - N.value.width) / 2 - W,
        y: N.value.y - (j - N.value.height) / 2 - W,
        width: Y + W * 2,
        height: j + W * 2
      };
    }), B = ne(() => !I.value.x || !I.value.y ? "" : `
    M${I.value.x - I.value.offset},${I.value.y - I.value.offset}
    h${I.value.width + I.value.offset * 2}
    v${I.value.height + I.value.offset * 2}
    h${-I.value.width - I.value.offset * 2}z
    M${X.value.x + e.maskBorderRadius},${X.value.y}
    h${X.value.width - 2 * e.maskBorderRadius}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 ${e.maskBorderRadius},${e.maskBorderRadius}
    v${X.value.height - 2 * e.maskBorderRadius}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 -${e.maskBorderRadius},${e.maskBorderRadius}
    h${-(X.value.width - 2 * e.maskBorderRadius)}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 -${e.maskBorderRadius},-${e.maskBorderRadius}
    v${-(X.value.height - 2 * e.maskBorderRadius)}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 ${e.maskBorderRadius},-${e.maskBorderRadius}z`);
    Nf(
      (Y) => {
        if (k.value) {
          const j = Vt(k.value), W = (L) => {
            if (L.sourceEvent.type !== "wheel" || !f.value || !h.value)
              return;
            const q = L.sourceEvent.ctrlKey && no() ? 10 : 1, F = -L.sourceEvent.deltaY * (L.sourceEvent.deltaMode === 1 ? 0.05 : L.sourceEvent.deltaMode ? 1 : 2e-3) * e.zoomStep, K = s.value.zoom * 2 ** (F * q);
            h.value.scaleTo(f.value, K);
          }, Q = (L) => {
            if (L.sourceEvent.type !== "mousemove" || !f.value || !h.value)
              return;
            const q = T.value * Math.max(1, s.value.zoom) * (e.inversePan ? -1 : 1), F = {
              x: s.value.x - L.sourceEvent.movementX * q,
              y: s.value.y - L.sourceEvent.movementY * q
            }, K = [
              [0, 0],
              [u.value.width, u.value.height]
            ], ee = Wa.translate(F.x, F.y).scale(s.value.zoom), le = h.value.constrain()(ee, K, c.value);
            h.value.transform(f.value, le);
          }, oe = E_().wheelDelta((L) => sa(L) * (e.zoomStep / 10)).on("zoom", e.pannable ? Q : () => {
          }).on("zoom.wheel", e.zoomable ? W : () => {
          });
          j.call(oe), Y(() => {
            j.on("zoom", null);
          });
        }
      },
      { flush: "post" }
    );
    function M(Y) {
      const [j, W] = Rt(Y);
      t("click", { event: Y, position: { x: j, y: W } });
    }
    function J(Y, j) {
      const W = { event: Y, node: j, connectedEdges: Ut([j], l.value) };
      d.miniMapNodeClick(W), t("nodeClick", W);
    }
    function y(Y, j) {
      const W = { event: Y, node: j, connectedEdges: Ut([j], l.value) };
      d.miniMapNodeDoubleClick(W), t("nodeDblclick", W);
    }
    function R(Y, j) {
      const W = { event: Y, node: j, connectedEdges: Ut([j], l.value) };
      d.miniMapNodeMouseEnter(W), t("nodeMouseenter", W);
    }
    function S(Y, j) {
      const W = { event: Y, node: j, connectedEdges: Ut([j], l.value) };
      d.miniMapNodeMouseMove(W), t("nodeMousemove", W);
    }
    function U(Y, j) {
      const W = { event: Y, node: j, connectedEdges: Ut([j], l.value) };
      d.miniMapNodeMouseLeave(W), t("nodeMouseleave", W);
    }
    return (Y, j) => (A(), Te(te(Rc), {
      position: Y.position,
      class: Ce(["vue-flow__minimap", { pannable: Y.pannable, zoomable: Y.zoomable }])
    }, {
      default: Ue(() => [
        (A(), H("svg", {
          ref_key: "el",
          ref: k,
          width: m.value,
          height: p.value,
          viewBox: [I.value.x, I.value.y, I.value.width, I.value.height].join(" "),
          role: "img",
          "aria-labelledby": `vue-flow__minimap-${te(i)}`,
          onClick: M
        }, [
          Y.ariaLabel ? (A(), H("title", {
            key: 0,
            id: `vue-flow__minimap-${te(i)}`
          }, he(Y.ariaLabel), 9, M_)) : ce("", !0),
          (A(!0), H(we, null, Ne(te(b), (W) => (A(), Te(N_, {
            id: W.id,
            key: W.id,
            f: "",
            position: W.computedPosition,
            dimensions: W.dimensions,
            selected: W.selected,
            dragging: W.dragging,
            style: Re(W.style),
            class: Ce(O.value(W)),
            color: g.value(W),
            "border-radius": Y.nodeBorderRadius,
            "stroke-color": x.value(W),
            "stroke-width": Y.nodeStrokeWidth,
            "shape-rendering": te(v),
            type: W.type,
            hidden: W.hidden,
            onClick: (Q) => J(Q, W),
            onDblclick: (Q) => y(Q, W),
            onMouseenter: (Q) => R(Q, W),
            onMousemove: (Q) => S(Q, W),
            onMouseleave: (Q) => U(Q, W)
          }, null, 8, ["id", "position", "dimensions", "selected", "dragging", "style", "class", "color", "border-radius", "stroke-color", "stroke-width", "shape-rendering", "type", "hidden", "onClick", "onDblclick", "onMouseenter", "onMousemove", "onMouseleave"]))), 128)),
          D("path", {
            class: "vue-flow__minimap-mask",
            d: B.value,
            fill: Y.maskColor,
            stroke: Y.maskStrokeColor,
            "stroke-width": Y.maskStrokeWidth,
            "fill-rule": "evenodd"
          }, null, 8, T_)
        ], 8, C_))
      ]),
      _: 1
    }, 8, ["position", "class"]));
  }
});
function _a(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function ti(e) {
  let t = _a(e);
  return t = t.replace(/`([^`]+)`/g, (n, o) => `<code>${o}</code>`), t = t.replace(/\*\*([^*]+)\*\*/g, (n, o) => `<strong>${o}</strong>`), t = t.replace(/(^|[^*])\*([^*\n]+)\*/g, (n, o, r) => `${o}<em>${r}</em>`), t = t.replace(/(^|[^_])_([^_\n]+)_/g, (n, o, r) => `${o}<em>${r}</em>`), t = t.replace(
    /\[([^\]]+)\]\((https?:\/\/[^\s)]+|mailto:[^\s)]+)\)/g,
    (n, o, r) => `<a href="${r}" target="_blank" rel="noopener noreferrer">${o}</a>`
  ), t;
}
function ka(e) {
  if (!e) return "";
  const t = String(e).replace(/\r\n/g, `
`).split(`
`), n = [];
  let o = null, r = !1;
  const a = [];
  function i() {
    o && (n.push(`</${o}>`), o = null);
  }
  for (const l of t) {
    if (l.trim().startsWith("```")) {
      r ? (n.push(`<pre><code>${_a(a.join(`
`))}</code></pre>`), a.length = 0, r = !1) : (i(), r = !0);
      continue;
    }
    if (r) {
      a.push(l);
      continue;
    }
    const c = /^(#{1,6})\s+(.*)$/.exec(l);
    if (c) {
      i();
      const f = c[1].length;
      n.push(`<h${f}>${ti(c[2])}</h${f}>`);
      continue;
    }
    const u = /^\s*\d+\.\s+(.*)$/.exec(l), d = /^\s*[-*]\s+(.*)$/.exec(l);
    if (u || d) {
      const f = u ? "ol" : "ul";
      o && o !== f && i(), o || (o = f, n.push(`<${f}>`)), n.push(`<li>${ti(u ? u[1] : d[1])}</li>`);
      continue;
    }
    if (l.trim() === "") {
      i();
      continue;
    }
    i(), n.push(`<p>${ti(l)}</p>`);
  }
  return r && n.push(`<pre><code>${_a(a.join(`
`))}</code></pre>`), i(), n.join("");
}
const dd = Symbol("kg-resize-node"), fd = Symbol("kg-node-edit"), A_ = { class: "g-node-top" }, P_ = ["title"], O_ = ["title"], R_ = ["title"], z_ = {
  key: 2,
  class: "g-count",
  title: "Children"
}, B_ = ["title"], L_ = ["title", "innerHTML"], V_ = {
  key: 3,
  class: "g-badges"
}, H_ = ["title"], F_ = {
  key: 4,
  class: "g-tags"
}, ys = 150, bs = 640, G_ = /* @__PURE__ */ $e({
  __name: "GraphNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, n = {
      top: de.Top,
      bottom: de.Bottom,
      left: de.Left,
      right: de.Right
    }, o = Tt(dd, () => {
    }), r = Tt(fd, () => ({ state: St(null), commit: () => {
    }, close: () => {
    } }), !0), { viewport: a } = ze(), i = ue(null), l = ue(""), s = ne(() => r.state.value?.id === t.id);
    Ee(s, (p) => {
      if (!p) return;
      const v = r.state.value?.seed;
      l.value = v ?? t.data.label, Ze(() => {
        const g = i.value;
        g && (g.focus(), v == null ? g.select() : g.setSelectionRange(g.value.length, g.value.length));
      });
    });
    function c() {
      s.value && r.commit(t.id, l.value);
    }
    function u(p) {
      p.stopPropagation(), p.key === "Enter" ? (p.preventDefault(), c()) : p.key === "Escape" && (p.preventDefault(), r.close());
    }
    const d = ue(null);
    Ee(() => t.data.width, () => {
      d.value = null;
    });
    const f = ne(() => Math.max(ys, Math.min(bs, Number(d.value ?? t.data.width ?? 210)))), h = ne(() => Math.max(0, Math.min(30, Number(t.data.radius ?? 6)))), b = ne(() => ka(t.data.description));
    function k(p) {
      const v = p.clientX, g = f.value, x = p.target;
      x.setPointerCapture(p.pointerId);
      const O = (X) => {
        const N = a.value.zoom || 1;
        d.value = Math.max(ys, Math.min(bs, Math.round(g + (X.clientX - v) / N)));
      }, G = () => {
        x.removeEventListener("pointermove", O), x.removeEventListener("pointerup", G), d.value !== null && d.value !== t.data.width && o(t.id, d.value);
      };
      x.addEventListener("pointermove", O), x.addEventListener("pointerup", G);
    }
    const m = ne(() => {
      const p = {};
      t.data.handles.forEach((g, x) => {
        (p[g.side] ||= []).push(x);
      });
      const v = {};
      for (const [g, x] of Object.entries(p))
        x.forEach((O, G) => {
          if (x.length <= 1) {
            v[O] = {};
            return;
          }
          const X = (G + 1) / (x.length + 1) * 100;
          v[O] = g === "top" || g === "bottom" ? { left: `${X}%` } : { top: `${X}%` };
        });
      return v;
    });
    return (p, v) => (A(), H("div", {
      class: Ce(["g-node", [{ "g-node--selected": e.selected }, e.data.animation ? "g-anim-" + e.data.animation : ""]]),
      style: Re({ "--node-color": e.data.color, "--node-bg": e.data.bg, "--node-border": e.data.border, width: f.value + "px", borderRadius: h.value + "px", borderStyle: e.data.borderStyle || "solid" })
    }, [
      (A(!0), H(we, null, Ne(e.data.handles, (g, x) => (A(), Te(te(vt), {
        key: g.id,
        id: g.id,
        type: g.type,
        position: n[g.side],
        style: Re(m.value[x]),
        class: "g-port"
      }, null, 8, ["id", "type", "position", "style"]))), 128)),
      D("div", A_, [
        v[5] || (v[5] = D("span", { class: "g-dot" }, null, -1)),
        D("span", {
          class: "g-type",
          title: e.data.typeLabel
        }, he(e.data.typeLabel), 9, P_),
        e.data.status && e.data.status !== "active" ? (A(), H("span", {
          key: 0,
          class: "g-status",
          title: "status: " + e.data.status
        }, he(e.data.status), 9, O_)) : ce("", !0),
        e.data.materialCount ? (A(), H("span", {
          key: 1,
          class: "g-clip",
          title: e.data.materialCount + " material(s) — open panel"
        }, [
          v[4] || (v[4] = D("svg", {
            width: "9",
            height: "9",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2.2",
            "stroke-linecap": "round",
            "stroke-linejoin": "round"
          }, [
            D("path", { d: "M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" })
          ], -1)),
          bt(" " + he(e.data.materialCount), 1)
        ], 8, R_)) : ce("", !0),
        e.data.childCount ? (A(), H("span", z_, he(e.data.childCount), 1)) : ce("", !0)
      ]),
      s.value ? jt((A(), H("input", {
        key: 0,
        ref_key: "nameInput",
        ref: i,
        "onUpdate:modelValue": v[0] || (v[0] = (g) => l.value = g),
        class: "g-name-input nodrag",
        spellcheck: "false",
        onKeydown: u,
        onBlur: c,
        onPointerdown: v[1] || (v[1] = qe(() => {
        }, ["stop"])),
        onClick: v[2] || (v[2] = qe(() => {
        }, ["stop"])),
        onDblclick: v[3] || (v[3] = qe(() => {
        }, ["stop"]))
      }, null, 544)), [
        [dn, l.value]
      ]) : (A(), H("div", {
        key: 1,
        class: "g-name",
        title: e.data.label
      }, he(e.data.label), 9, B_)),
      b.value ? (A(), H("div", {
        key: 2,
        class: "g-desc",
        title: e.data.description,
        innerHTML: b.value
      }, null, 8, L_)) : ce("", !0),
      e.data.badges.length ? (A(), H("div", V_, [
        (A(!0), H(we, null, Ne(e.data.badges, (g, x) => (A(), H("span", {
          key: x,
          class: "g-badge",
          style: Re({ "--badge-color": g.color }),
          title: g.text
        }, he(g.text), 13, H_))), 128))
      ])) : ce("", !0),
      e.data.tags.length ? (A(), H("div", F_, [
        (A(!0), H(we, null, Ne(e.data.tags, (g) => (A(), H("span", {
          key: g,
          class: "g-tag"
        }, he(g), 1))), 128))
      ])) : ce("", !0),
      e.selected ? (A(), H("div", {
        key: 5,
        class: "g-resize nodrag",
        title: "Drag to resize",
        onPointerdown: qe(k, ["stop", "prevent"])
      }, null, 32)) : ce("", !0)
    ], 6));
  }
}), Y_ = { class: "g-boundary-title" }, U_ = /* @__PURE__ */ $e({
  __name: "BoundaryNode",
  props: {
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    return (t, n) => (A(), H("div", {
      class: Ce(["g-boundary", { "g-boundary--selected": e.selected }]),
      style: Re({ "--node-color": e.data.color })
    }, [
      Ie(te(vt), {
        id: "top",
        type: "target",
        position: te(de).Top,
        class: "g-port"
      }, null, 8, ["position"]),
      Ie(te(vt), {
        id: "left",
        type: "target",
        position: te(de).Left,
        class: "g-port"
      }, null, 8, ["position"]),
      Ie(te(vt), {
        id: "bottom",
        type: "source",
        position: te(de).Bottom,
        class: "g-port"
      }, null, 8, ["position"]),
      Ie(te(vt), {
        id: "right",
        type: "source",
        position: te(de).Right,
        class: "g-port"
      }, null, 8, ["position"]),
      D("div", Y_, he(e.data.label), 1)
    ], 6));
  }
}), q_ = ["title"], X_ = { class: "g-portal-chip-body" }, W_ = ["title"], K_ = ["title"], j_ = /* @__PURE__ */ $e({
  __name: "PortalNode",
  props: {
    id: {},
    data: {}
  },
  setup(e) {
    const t = {
      top: de.Top,
      bottom: de.Bottom,
      left: de.Left,
      right: de.Right
    };
    return (n, o) => (A(), H("div", {
      class: "g-portal-chip",
      style: Re({ "--node-color": e.data.color }),
      title: "Reference — lives " + (e.data.contextLabel ? "in " + e.data.contextLabel : "outside this view") + ". Click to open the real node."
    }, [
      (A(!0), H(we, null, Ne(e.data.handles, (r) => (A(), Te(te(vt), {
        key: r.id,
        id: r.id,
        type: r.type,
        position: t[r.side],
        class: "g-portal-port"
      }, null, 8, ["id", "type", "position"]))), 128)),
      o[0] || (o[0] = D("span", { class: "g-portal-glyph" }, "⤢", -1)),
      D("span", X_, [
        D("span", {
          class: "g-portal-chip-name",
          title: e.data.label
        }, he(e.data.label), 9, W_),
        e.data.contextLabel ? (A(), H("span", {
          key: 0,
          class: "g-portal-chip-ctx",
          title: "in " + e.data.contextLabel
        }, "in " + he(e.data.contextLabel), 9, K_)) : ce("", !0)
      ])
    ], 12, q_));
  }
}), dr = [
  { label: "Accent", value: "var(--p-primary-color)" },
  { label: "Muted", value: "var(--p-text-muted-color)" },
  { label: "Soft accent", value: "color-mix(in srgb, var(--p-primary-color) 45%, var(--p-text-color))" },
  { label: "Medium accent", value: "color-mix(in srgb, var(--p-primary-color) 70%, var(--p-text-color))" },
  { label: "Strong accent", value: "color-mix(in srgb, var(--p-primary-color) 85%, var(--p-text-color))" }
];
function Z_(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var ni, ws;
function Ka() {
  if (ws) return ni;
  ws = 1;
  var e = "\0", t = "\0", n = "";
  class o {
    _isDirected = !0;
    _isMultigraph = !1;
    _isCompound = !1;
    // Label for the graph itself
    _label;
    // Defaults to be set when creating a new node
    _defaultNodeLabelFn = () => {
    };
    // Defaults to be set when creating a new edge
    _defaultEdgeLabelFn = () => {
    };
    // v -> label
    _nodes = {};
    // v -> edgeObj
    _in = {};
    // u -> v -> Number
    _preds = {};
    // v -> edgeObj
    _out = {};
    // v -> w -> Number
    _sucs = {};
    // e -> edgeObj
    _edgeObjs = {};
    // e -> label
    _edgeLabels = {};
    /* Number of nodes in the graph. Should only be changed by the implementation. */
    _nodeCount = 0;
    /* Number of edges in the graph. Should only be changed by the implementation. */
    _edgeCount = 0;
    _parent;
    _children;
    constructor(u) {
      u && (this._isDirected = Object.hasOwn(u, "directed") ? u.directed : !0, this._isMultigraph = Object.hasOwn(u, "multigraph") ? u.multigraph : !1, this._isCompound = Object.hasOwn(u, "compound") ? u.compound : !1), this._isCompound && (this._parent = {}, this._children = {}, this._children[t] = {});
    }
    /* === Graph functions ========= */
    /**
     * Whether graph was created with 'directed' flag set to true or not.
     */
    isDirected() {
      return this._isDirected;
    }
    /**
     * Whether graph was created with 'multigraph' flag set to true or not.
     */
    isMultigraph() {
      return this._isMultigraph;
    }
    /**
     * Whether graph was created with 'compound' flag set to true or not.
     */
    isCompound() {
      return this._isCompound;
    }
    /**
     * Sets the label of the graph.
     */
    setGraph(u) {
      return this._label = u, this;
    }
    /**
     * Gets the graph label.
     */
    graph() {
      return this._label;
    }
    /* === Node functions ========== */
    /**
     * Sets the default node label. If newDefault is a function, it will be
     * invoked ach time when setting a label for a node. Otherwise, this label
     * will be assigned as default label in case if no label was specified while
     * setting a node.
     * Complexity: O(1).
     */
    setDefaultNodeLabel(u) {
      return this._defaultNodeLabelFn = u, typeof u != "function" && (this._defaultNodeLabelFn = () => u), this;
    }
    /**
     * Gets the number of nodes in the graph.
     * Complexity: O(1).
     */
    nodeCount() {
      return this._nodeCount;
    }
    /**
     * Gets all nodes of the graph. Note, the in case of compound graph subnodes are
     * not included in list.
     * Complexity: O(1).
     */
    nodes() {
      return Object.keys(this._nodes);
    }
    /**
     * Gets list of nodes without in-edges.
     * Complexity: O(|V|).
     */
    sources() {
      var u = this;
      return this.nodes().filter((d) => Object.keys(u._in[d]).length === 0);
    }
    /**
     * Gets list of nodes without out-edges.
     * Complexity: O(|V|).
     */
    sinks() {
      var u = this;
      return this.nodes().filter((d) => Object.keys(u._out[d]).length === 0);
    }
    /**
     * Invokes setNode method for each node in names list.
     * Complexity: O(|names|).
     */
    setNodes(u, d) {
      var f = arguments, h = this;
      return u.forEach(function(b) {
        f.length > 1 ? h.setNode(b, d) : h.setNode(b);
      }), this;
    }
    /**
     * Creates or updates the value for the node v in the graph. If label is supplied
     * it is set as the value for the node. If label is not supplied and the node was
     * created by this call then the default node label will be assigned.
     * Complexity: O(1).
     */
    setNode(u, d) {
      return Object.hasOwn(this._nodes, u) ? (arguments.length > 1 && (this._nodes[u] = d), this) : (this._nodes[u] = arguments.length > 1 ? d : this._defaultNodeLabelFn(u), this._isCompound && (this._parent[u] = t, this._children[u] = {}, this._children[t][u] = !0), this._in[u] = {}, this._preds[u] = {}, this._out[u] = {}, this._sucs[u] = {}, ++this._nodeCount, this);
    }
    /**
     * Gets the label of node with specified name.
     * Complexity: O(|V|).
     */
    node(u) {
      return this._nodes[u];
    }
    /**
     * Detects whether graph has a node with specified name or not.
     */
    hasNode(u) {
      return Object.hasOwn(this._nodes, u);
    }
    /**
     * Remove the node with the name from the graph or do nothing if the node is not in
     * the graph. If the node was removed this function also removes any incident
     * edges.
     * Complexity: O(1).
     */
    removeNode(u) {
      var d = this;
      if (Object.hasOwn(this._nodes, u)) {
        var f = (h) => d.removeEdge(d._edgeObjs[h]);
        delete this._nodes[u], this._isCompound && (this._removeFromParentsChildList(u), delete this._parent[u], this.children(u).forEach(function(h) {
          d.setParent(h);
        }), delete this._children[u]), Object.keys(this._in[u]).forEach(f), delete this._in[u], delete this._preds[u], Object.keys(this._out[u]).forEach(f), delete this._out[u], delete this._sucs[u], --this._nodeCount;
      }
      return this;
    }
    /**
     * Sets node p as a parent for node v if it is defined, or removes the
     * parent for v if p is undefined. Method throws an exception in case of
     * invoking it in context of noncompound graph.
     * Average-case complexity: O(1).
     */
    setParent(u, d) {
      if (!this._isCompound)
        throw new Error("Cannot set parent in a non-compound graph");
      if (d === void 0)
        d = t;
      else {
        d += "";
        for (var f = d; f !== void 0; f = this.parent(f))
          if (f === u)
            throw new Error("Setting " + d + " as parent of " + u + " would create a cycle");
        this.setNode(d);
      }
      return this.setNode(u), this._removeFromParentsChildList(u), this._parent[u] = d, this._children[d][u] = !0, this;
    }
    _removeFromParentsChildList(u) {
      delete this._children[this._parent[u]][u];
    }
    /**
     * Gets parent node for node v.
     * Complexity: O(1).
     */
    parent(u) {
      if (this._isCompound) {
        var d = this._parent[u];
        if (d !== t)
          return d;
      }
    }
    /**
     * Gets list of direct children of node v.
     * Complexity: O(1).
     */
    children(u = t) {
      if (this._isCompound) {
        var d = this._children[u];
        if (d)
          return Object.keys(d);
      } else {
        if (u === t)
          return this.nodes();
        if (this.hasNode(u))
          return [];
      }
    }
    /**
     * Return all nodes that are predecessors of the specified node or undefined if node v is not in
     * the graph. Behavior is undefined for undirected graphs - use neighbors instead.
     * Complexity: O(|V|).
     */
    predecessors(u) {
      var d = this._preds[u];
      if (d)
        return Object.keys(d);
    }
    /**
     * Return all nodes that are successors of the specified node or undefined if node v is not in
     * the graph. Behavior is undefined for undirected graphs - use neighbors instead.
     * Complexity: O(|V|).
     */
    successors(u) {
      var d = this._sucs[u];
      if (d)
        return Object.keys(d);
    }
    /**
     * Return all nodes that are predecessors or successors of the specified node or undefined if
     * node v is not in the graph.
     * Complexity: O(|V|).
     */
    neighbors(u) {
      var d = this.predecessors(u);
      if (d) {
        const h = new Set(d);
        for (var f of this.successors(u))
          h.add(f);
        return Array.from(h.values());
      }
    }
    isLeaf(u) {
      var d;
      return this.isDirected() ? d = this.successors(u) : d = this.neighbors(u), d.length === 0;
    }
    /**
     * Creates new graph with nodes filtered via filter. Edges incident to rejected node
     * are also removed. In case of compound graph, if parent is rejected by filter,
     * than all its children are rejected too.
     * Average-case complexity: O(|E|+|V|).
     */
    filterNodes(u) {
      var d = new this.constructor({
        directed: this._isDirected,
        multigraph: this._isMultigraph,
        compound: this._isCompound
      });
      d.setGraph(this.graph());
      var f = this;
      Object.entries(this._nodes).forEach(function([k, m]) {
        u(k) && d.setNode(k, m);
      }), Object.values(this._edgeObjs).forEach(function(k) {
        d.hasNode(k.v) && d.hasNode(k.w) && d.setEdge(k, f.edge(k));
      });
      var h = {};
      function b(k) {
        var m = f.parent(k);
        return m === void 0 || d.hasNode(m) ? (h[k] = m, m) : m in h ? h[m] : b(m);
      }
      return this._isCompound && d.nodes().forEach((k) => d.setParent(k, b(k))), d;
    }
    /* === Edge functions ========== */
    /**
     * Sets the default edge label or factory function. This label will be
     * assigned as default label in case if no label was specified while setting
     * an edge or this function will be invoked each time when setting an edge
     * with no label specified and returned value * will be used as a label for edge.
     * Complexity: O(1).
     */
    setDefaultEdgeLabel(u) {
      return this._defaultEdgeLabelFn = u, typeof u != "function" && (this._defaultEdgeLabelFn = () => u), this;
    }
    /**
     * Gets the number of edges in the graph.
     * Complexity: O(1).
     */
    edgeCount() {
      return this._edgeCount;
    }
    /**
     * Gets edges of the graph. In case of compound graph subgraphs are not considered.
     * Complexity: O(|E|).
     */
    edges() {
      return Object.values(this._edgeObjs);
    }
    /**
     * Establish an edges path over the nodes in nodes list. If some edge is already
     * exists, it will update its label, otherwise it will create an edge between pair
     * of nodes with label provided or default label if no label provided.
     * Complexity: O(|nodes|).
     */
    setPath(u, d) {
      var f = this, h = arguments;
      return u.reduce(function(b, k) {
        return h.length > 1 ? f.setEdge(b, k, d) : f.setEdge(b, k), k;
      }), this;
    }
    /**
     * Creates or updates the label for the edge (v, w) with the optionally supplied
     * name. If label is supplied it is set as the value for the edge. If label is not
     * supplied and the edge was created by this call then the default edge label will
     * be assigned. The name parameter is only useful with multigraphs.
     */
    setEdge() {
      var u, d, f, h, b = !1, k = arguments[0];
      typeof k == "object" && k !== null && "v" in k ? (u = k.v, d = k.w, f = k.name, arguments.length === 2 && (h = arguments[1], b = !0)) : (u = k, d = arguments[1], f = arguments[3], arguments.length > 2 && (h = arguments[2], b = !0)), u = "" + u, d = "" + d, f !== void 0 && (f = "" + f);
      var m = i(this._isDirected, u, d, f);
      if (Object.hasOwn(this._edgeLabels, m))
        return b && (this._edgeLabels[m] = h), this;
      if (f !== void 0 && !this._isMultigraph)
        throw new Error("Cannot set a named edge when isMultigraph = false");
      this.setNode(u), this.setNode(d), this._edgeLabels[m] = b ? h : this._defaultEdgeLabelFn(u, d, f);
      var p = l(this._isDirected, u, d, f);
      return u = p.v, d = p.w, Object.freeze(p), this._edgeObjs[m] = p, r(this._preds[d], u), r(this._sucs[u], d), this._in[d][m] = p, this._out[u][m] = p, this._edgeCount++, this;
    }
    /**
     * Gets the label for the specified edge.
     * Complexity: O(1).
     */
    edge(u, d, f) {
      var h = arguments.length === 1 ? s(this._isDirected, arguments[0]) : i(this._isDirected, u, d, f);
      return this._edgeLabels[h];
    }
    /**
     * Gets the label for the specified edge and converts it to an object.
     * Complexity: O(1)
     */
    edgeAsObj() {
      const u = this.edge(...arguments);
      return typeof u != "object" ? { label: u } : u;
    }
    /**
     * Detects whether the graph contains specified edge or not. No subgraphs are considered.
     * Complexity: O(1).
     */
    hasEdge(u, d, f) {
      var h = arguments.length === 1 ? s(this._isDirected, arguments[0]) : i(this._isDirected, u, d, f);
      return Object.hasOwn(this._edgeLabels, h);
    }
    /**
     * Removes the specified edge from the graph. No subgraphs are considered.
     * Complexity: O(1).
     */
    removeEdge(u, d, f) {
      var h = arguments.length === 1 ? s(this._isDirected, arguments[0]) : i(this._isDirected, u, d, f), b = this._edgeObjs[h];
      return b && (u = b.v, d = b.w, delete this._edgeLabels[h], delete this._edgeObjs[h], a(this._preds[d], u), a(this._sucs[u], d), delete this._in[d][h], delete this._out[u][h], this._edgeCount--), this;
    }
    /**
     * Return all edges that point to the node v. Optionally filters those edges down to just those
     * coming from node u. Behavior is undefined for undirected graphs - use nodeEdges instead.
     * Complexity: O(|E|).
     */
    inEdges(u, d) {
      var f = this._in[u];
      if (f) {
        var h = Object.values(f);
        return d ? h.filter((b) => b.v === d) : h;
      }
    }
    /**
     * Return all edges that are pointed at by node v. Optionally filters those edges down to just
     * those point to w. Behavior is undefined for undirected graphs - use nodeEdges instead.
     * Complexity: O(|E|).
     */
    outEdges(u, d) {
      var f = this._out[u];
      if (f) {
        var h = Object.values(f);
        return d ? h.filter((b) => b.w === d) : h;
      }
    }
    /**
     * Returns all edges to or from node v regardless of direction. Optionally filters those edges
     * down to just those between nodes v and w regardless of direction.
     * Complexity: O(|E|).
     */
    nodeEdges(u, d) {
      var f = this.inEdges(u, d);
      if (f)
        return f.concat(this.outEdges(u, d));
    }
  }
  function r(c, u) {
    c[u] ? c[u]++ : c[u] = 1;
  }
  function a(c, u) {
    --c[u] || delete c[u];
  }
  function i(c, u, d, f) {
    var h = "" + u, b = "" + d;
    if (!c && h > b) {
      var k = h;
      h = b, b = k;
    }
    return h + n + b + n + (f === void 0 ? e : f);
  }
  function l(c, u, d, f) {
    var h = "" + u, b = "" + d;
    if (!c && h > b) {
      var k = h;
      h = b, b = k;
    }
    var m = { v: h, w: b };
    return f && (m.name = f), m;
  }
  function s(c, u) {
    return i(c, u.v, u.w, u.name);
  }
  return ni = o, ni;
}
var oi, _s;
function J_() {
  return _s || (_s = 1, oi = "2.2.4"), oi;
}
var ri, ks;
function Q_() {
  return ks || (ks = 1, ri = {
    Graph: Ka(),
    version: J_()
  }), ri;
}
var ii, xs;
function ek() {
  if (xs) return ii;
  xs = 1;
  var e = Ka();
  ii = {
    write: t,
    read: r
  };
  function t(a) {
    var i = {
      options: {
        directed: a.isDirected(),
        multigraph: a.isMultigraph(),
        compound: a.isCompound()
      },
      nodes: n(a),
      edges: o(a)
    };
    return a.graph() !== void 0 && (i.value = structuredClone(a.graph())), i;
  }
  function n(a) {
    return a.nodes().map(function(i) {
      var l = a.node(i), s = a.parent(i), c = { v: i };
      return l !== void 0 && (c.value = l), s !== void 0 && (c.parent = s), c;
    });
  }
  function o(a) {
    return a.edges().map(function(i) {
      var l = a.edge(i), s = { v: i.v, w: i.w };
      return i.name !== void 0 && (s.name = i.name), l !== void 0 && (s.value = l), s;
    });
  }
  function r(a) {
    var i = new e(a.options).setGraph(a.value);
    return a.nodes.forEach(function(l) {
      i.setNode(l.v, l.value), l.parent && i.setParent(l.v, l.parent);
    }), a.edges.forEach(function(l) {
      i.setEdge({ v: l.v, w: l.w, name: l.name }, l.value);
    }), i;
  }
  return ii;
}
var ai, Es;
function tk() {
  if (Es) return ai;
  Es = 1, ai = e;
  function e(t) {
    var n = {}, o = [], r;
    function a(i) {
      Object.hasOwn(n, i) || (n[i] = !0, r.push(i), t.successors(i).forEach(a), t.predecessors(i).forEach(a));
    }
    return t.nodes().forEach(function(i) {
      r = [], a(i), r.length && o.push(r);
    }), o;
  }
  return ai;
}
var li, $s;
function hd() {
  if ($s) return li;
  $s = 1;
  class e {
    _arr = [];
    _keyIndices = {};
    /**
     * Returns the number of elements in the queue. Takes `O(1)` time.
     */
    size() {
      return this._arr.length;
    }
    /**
     * Returns the keys that are in the queue. Takes `O(n)` time.
     */
    keys() {
      return this._arr.map(function(n) {
        return n.key;
      });
    }
    /**
     * Returns `true` if **key** is in the queue and `false` if not.
     */
    has(n) {
      return Object.hasOwn(this._keyIndices, n);
    }
    /**
     * Returns the priority for **key**. If **key** is not present in the queue
     * then this function returns `undefined`. Takes `O(1)` time.
     *
     * @param {Object} key
     */
    priority(n) {
      var o = this._keyIndices[n];
      if (o !== void 0)
        return this._arr[o].priority;
    }
    /**
     * Returns the key for the minimum element in this queue. If the queue is
     * empty this function throws an Error. Takes `O(1)` time.
     */
    min() {
      if (this.size() === 0)
        throw new Error("Queue underflow");
      return this._arr[0].key;
    }
    /**
     * Inserts a new key into the priority queue. If the key already exists in
     * the queue this function returns `false`; otherwise it will return `true`.
     * Takes `O(n)` time.
     *
     * @param {Object} key the key to add
     * @param {Number} priority the initial priority for the key
     */
    add(n, o) {
      var r = this._keyIndices;
      if (n = String(n), !Object.hasOwn(r, n)) {
        var a = this._arr, i = a.length;
        return r[n] = i, a.push({ key: n, priority: o }), this._decrease(i), !0;
      }
      return !1;
    }
    /**
     * Removes and returns the smallest key in the queue. Takes `O(log n)` time.
     */
    removeMin() {
      this._swap(0, this._arr.length - 1);
      var n = this._arr.pop();
      return delete this._keyIndices[n.key], this._heapify(0), n.key;
    }
    /**
     * Decreases the priority for **key** to **priority**. If the new priority is
     * greater than the previous priority, this function will throw an Error.
     *
     * @param {Object} key the key for which to raise priority
     * @param {Number} priority the new priority for the key
     */
    decrease(n, o) {
      var r = this._keyIndices[n];
      if (o > this._arr[r].priority)
        throw new Error("New priority is greater than current priority. Key: " + n + " Old: " + this._arr[r].priority + " New: " + o);
      this._arr[r].priority = o, this._decrease(r);
    }
    _heapify(n) {
      var o = this._arr, r = 2 * n, a = r + 1, i = n;
      r < o.length && (i = o[r].priority < o[i].priority ? r : i, a < o.length && (i = o[a].priority < o[i].priority ? a : i), i !== n && (this._swap(n, i), this._heapify(i)));
    }
    _decrease(n) {
      for (var o = this._arr, r = o[n].priority, a; n !== 0 && (a = n >> 1, !(o[a].priority < r)); )
        this._swap(n, a), n = a;
    }
    _swap(n, o) {
      var r = this._arr, a = this._keyIndices, i = r[n], l = r[o];
      r[n] = l, r[o] = i, a[l.key] = n, a[i.key] = o;
    }
  }
  return li = e, li;
}
var si, Ss;
function pd() {
  if (Ss) return si;
  Ss = 1;
  var e = hd();
  si = n;
  var t = () => 1;
  function n(r, a, i, l) {
    return o(
      r,
      String(a),
      i || t,
      l || function(s) {
        return r.outEdges(s);
      }
    );
  }
  function o(r, a, i, l) {
    var s = {}, c = new e(), u, d, f = function(h) {
      var b = h.v !== u ? h.v : h.w, k = s[b], m = i(h), p = d.distance + m;
      if (m < 0)
        throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + h + " Weight: " + m);
      p < k.distance && (k.distance = p, k.predecessor = u, c.decrease(b, p));
    };
    for (r.nodes().forEach(function(h) {
      var b = h === a ? 0 : Number.POSITIVE_INFINITY;
      s[h] = { distance: b }, c.add(h, b);
    }); c.size() > 0 && (u = c.removeMin(), d = s[u], d.distance !== Number.POSITIVE_INFINITY); )
      l(u).forEach(f);
    return s;
  }
  return si;
}
var ui, Ns;
function nk() {
  if (Ns) return ui;
  Ns = 1;
  var e = pd();
  ui = t;
  function t(n, o, r) {
    return n.nodes().reduce(function(a, i) {
      return a[i] = e(n, i, o, r), a;
    }, {});
  }
  return ui;
}
var ci, Cs;
function gd() {
  if (Cs) return ci;
  Cs = 1, ci = e;
  function e(t) {
    var n = 0, o = [], r = {}, a = [];
    function i(l) {
      var s = r[l] = {
        onStack: !0,
        lowlink: n,
        index: n++
      };
      if (o.push(l), t.successors(l).forEach(function(d) {
        Object.hasOwn(r, d) ? r[d].onStack && (s.lowlink = Math.min(s.lowlink, r[d].index)) : (i(d), s.lowlink = Math.min(s.lowlink, r[d].lowlink));
      }), s.lowlink === s.index) {
        var c = [], u;
        do
          u = o.pop(), r[u].onStack = !1, c.push(u);
        while (l !== u);
        a.push(c);
      }
    }
    return t.nodes().forEach(function(l) {
      Object.hasOwn(r, l) || i(l);
    }), a;
  }
  return ci;
}
var di, Ms;
function ok() {
  if (Ms) return di;
  Ms = 1;
  var e = gd();
  di = t;
  function t(n) {
    return e(n).filter(function(o) {
      return o.length > 1 || o.length === 1 && n.hasEdge(o[0], o[0]);
    });
  }
  return di;
}
var fi, Ts;
function rk() {
  if (Ts) return fi;
  Ts = 1, fi = t;
  var e = () => 1;
  function t(o, r, a) {
    return n(
      o,
      r || e,
      a || function(i) {
        return o.outEdges(i);
      }
    );
  }
  function n(o, r, a) {
    var i = {}, l = o.nodes();
    return l.forEach(function(s) {
      i[s] = {}, i[s][s] = { distance: 0 }, l.forEach(function(c) {
        s !== c && (i[s][c] = { distance: Number.POSITIVE_INFINITY });
      }), a(s).forEach(function(c) {
        var u = c.v === s ? c.w : c.v, d = r(c);
        i[s][u] = { distance: d, predecessor: s };
      });
    }), l.forEach(function(s) {
      var c = i[s];
      l.forEach(function(u) {
        var d = i[u];
        l.forEach(function(f) {
          var h = d[s], b = c[f], k = d[f], m = h.distance + b.distance;
          m < k.distance && (k.distance = m, k.predecessor = b.predecessor);
        });
      });
    }), i;
  }
  return fi;
}
var hi, Is;
function vd() {
  if (Is) return hi;
  Is = 1;
  function e(n) {
    var o = {}, r = {}, a = [];
    function i(l) {
      if (Object.hasOwn(r, l))
        throw new t();
      Object.hasOwn(o, l) || (r[l] = !0, o[l] = !0, n.predecessors(l).forEach(i), delete r[l], a.push(l));
    }
    if (n.sinks().forEach(i), Object.keys(o).length !== n.nodeCount())
      throw new t();
    return a;
  }
  class t extends Error {
    constructor() {
      super(...arguments);
    }
  }
  return hi = e, e.CycleException = t, hi;
}
var pi, Ds;
function ik() {
  if (Ds) return pi;
  Ds = 1;
  var e = vd();
  pi = t;
  function t(n) {
    try {
      e(n);
    } catch (o) {
      if (o instanceof e.CycleException)
        return !1;
      throw o;
    }
    return !0;
  }
  return pi;
}
var gi, As;
function md() {
  if (As) return gi;
  As = 1, gi = e;
  function e(r, a, i) {
    Array.isArray(a) || (a = [a]);
    var l = r.isDirected() ? (d) => r.successors(d) : (d) => r.neighbors(d), s = i === "post" ? t : n, c = [], u = {};
    return a.forEach((d) => {
      if (!r.hasNode(d))
        throw new Error("Graph does not have node: " + d);
      s(d, l, u, c);
    }), c;
  }
  function t(r, a, i, l) {
    for (var s = [[r, !1]]; s.length > 0; ) {
      var c = s.pop();
      c[1] ? l.push(c[0]) : Object.hasOwn(i, c[0]) || (i[c[0]] = !0, s.push([c[0], !0]), o(a(c[0]), (u) => s.push([u, !1])));
    }
  }
  function n(r, a, i, l) {
    for (var s = [r]; s.length > 0; ) {
      var c = s.pop();
      Object.hasOwn(i, c) || (i[c] = !0, l.push(c), o(a(c), (u) => s.push(u)));
    }
  }
  function o(r, a) {
    for (var i = r.length; i--; )
      a(r[i], i, r);
    return r;
  }
  return gi;
}
var vi, Ps;
function ak() {
  if (Ps) return vi;
  Ps = 1;
  var e = md();
  vi = t;
  function t(n, o) {
    return e(n, o, "post");
  }
  return vi;
}
var mi, Os;
function lk() {
  if (Os) return mi;
  Os = 1;
  var e = md();
  mi = t;
  function t(n, o) {
    return e(n, o, "pre");
  }
  return mi;
}
var yi, Rs;
function sk() {
  if (Rs) return yi;
  Rs = 1;
  var e = Ka(), t = hd();
  yi = n;
  function n(o, r) {
    var a = new e(), i = {}, l = new t(), s;
    function c(d) {
      var f = d.v === s ? d.w : d.v, h = l.priority(f);
      if (h !== void 0) {
        var b = r(d);
        b < h && (i[f] = s, l.decrease(f, b));
      }
    }
    if (o.nodeCount() === 0)
      return a;
    o.nodes().forEach(function(d) {
      l.add(d, Number.POSITIVE_INFINITY), a.setNode(d);
    }), l.decrease(o.nodes()[0], 0);
    for (var u = !1; l.size() > 0; ) {
      if (s = l.removeMin(), Object.hasOwn(i, s))
        a.setEdge(s, i[s]);
      else {
        if (u)
          throw new Error("Input graph is not connected: " + o);
        u = !0;
      }
      o.nodeEdges(s).forEach(c);
    }
    return a;
  }
  return yi;
}
var bi, zs;
function uk() {
  return zs || (zs = 1, bi = {
    components: tk(),
    dijkstra: pd(),
    dijkstraAll: nk(),
    findCycles: ok(),
    floydWarshall: rk(),
    isAcyclic: ik(),
    postorder: ak(),
    preorder: lk(),
    prim: sk(),
    tarjan: gd(),
    topsort: vd()
  }), bi;
}
var wi, Bs;
function lt() {
  if (Bs) return wi;
  Bs = 1;
  var e = Q_();
  return wi = {
    Graph: e.Graph,
    json: ek(),
    alg: uk(),
    version: e.version
  }, wi;
}
var _i, Ls;
function ck() {
  if (Ls) return _i;
  Ls = 1;
  class e {
    constructor() {
      let r = {};
      r._next = r._prev = r, this._sentinel = r;
    }
    dequeue() {
      let r = this._sentinel, a = r._prev;
      if (a !== r)
        return t(a), a;
    }
    enqueue(r) {
      let a = this._sentinel;
      r._prev && r._next && t(r), r._next = a._next, a._next._prev = r, a._next = r, r._prev = a;
    }
    toString() {
      let r = [], a = this._sentinel, i = a._prev;
      for (; i !== a; )
        r.push(JSON.stringify(i, n)), i = i._prev;
      return "[" + r.join(", ") + "]";
    }
  }
  function t(o) {
    o._prev._next = o._next, o._next._prev = o._prev, delete o._next, delete o._prev;
  }
  function n(o, r) {
    if (o !== "_next" && o !== "_prev")
      return r;
  }
  return _i = e, _i;
}
var ki, Vs;
function dk() {
  if (Vs) return ki;
  Vs = 1;
  let e = lt().Graph, t = ck();
  ki = o;
  let n = () => 1;
  function o(c, u) {
    if (c.nodeCount() <= 1)
      return [];
    let d = i(c, u || n);
    return r(d.graph, d.buckets, d.zeroIdx).flatMap((h) => c.outEdges(h.v, h.w));
  }
  function r(c, u, d) {
    let f = [], h = u[u.length - 1], b = u[0], k;
    for (; c.nodeCount(); ) {
      for (; k = b.dequeue(); )
        a(c, u, d, k);
      for (; k = h.dequeue(); )
        a(c, u, d, k);
      if (c.nodeCount()) {
        for (let m = u.length - 2; m > 0; --m)
          if (k = u[m].dequeue(), k) {
            f = f.concat(a(c, u, d, k, !0));
            break;
          }
      }
    }
    return f;
  }
  function a(c, u, d, f, h) {
    let b = h ? [] : void 0;
    return c.inEdges(f.v).forEach((k) => {
      let m = c.edge(k), p = c.node(k.v);
      h && b.push({ v: k.v, w: k.w }), p.out -= m, l(u, d, p);
    }), c.outEdges(f.v).forEach((k) => {
      let m = c.edge(k), p = k.w, v = c.node(p);
      v.in -= m, l(u, d, v);
    }), c.removeNode(f.v), b;
  }
  function i(c, u) {
    let d = new e(), f = 0, h = 0;
    c.nodes().forEach((m) => {
      d.setNode(m, { v: m, in: 0, out: 0 });
    }), c.edges().forEach((m) => {
      let p = d.edge(m.v, m.w) || 0, v = u(m), g = p + v;
      d.setEdge(m.v, m.w, g), h = Math.max(h, d.node(m.v).out += v), f = Math.max(f, d.node(m.w).in += v);
    });
    let b = s(h + f + 3).map(() => new t()), k = f + 1;
    return d.nodes().forEach((m) => {
      l(b, k, d.node(m));
    }), { graph: d, buckets: b, zeroIdx: k };
  }
  function l(c, u, d) {
    d.out ? d.in ? c[d.out - d.in + u].enqueue(d) : c[c.length - 1].enqueue(d) : c[0].enqueue(d);
  }
  function s(c) {
    const u = [];
    for (let d = 0; d < c; d++)
      u.push(d);
    return u;
  }
  return ki;
}
var xi, Hs;
function Fe() {
  if (Hs) return xi;
  Hs = 1;
  let e = lt().Graph;
  xi = {
    addBorderNode: u,
    addDummyNode: t,
    applyWithChunking: h,
    asNonCompoundGraph: o,
    buildLayerMatrix: l,
    intersectRect: i,
    mapValues: G,
    maxRank: b,
    normalizeRanks: s,
    notime: p,
    partition: k,
    pick: O,
    predecessorWeights: a,
    range: x,
    removeEmptyRanks: c,
    simplify: n,
    successorWeights: r,
    time: m,
    uniqueId: g,
    zipObject: X
  };
  function t(N, T, I, B) {
    for (var M = B; N.hasNode(M); )
      M = g(B);
    return I.dummy = T, N.setNode(M, I), M;
  }
  function n(N) {
    let T = new e().setGraph(N.graph());
    return N.nodes().forEach((I) => T.setNode(I, N.node(I))), N.edges().forEach((I) => {
      let B = T.edge(I.v, I.w) || { weight: 0, minlen: 1 }, M = N.edge(I);
      T.setEdge(I.v, I.w, {
        weight: B.weight + M.weight,
        minlen: Math.max(B.minlen, M.minlen)
      });
    }), T;
  }
  function o(N) {
    let T = new e({ multigraph: N.isMultigraph() }).setGraph(N.graph());
    return N.nodes().forEach((I) => {
      N.children(I).length || T.setNode(I, N.node(I));
    }), N.edges().forEach((I) => {
      T.setEdge(I, N.edge(I));
    }), T;
  }
  function r(N) {
    let T = N.nodes().map((I) => {
      let B = {};
      return N.outEdges(I).forEach((M) => {
        B[M.w] = (B[M.w] || 0) + N.edge(M).weight;
      }), B;
    });
    return X(N.nodes(), T);
  }
  function a(N) {
    let T = N.nodes().map((I) => {
      let B = {};
      return N.inEdges(I).forEach((M) => {
        B[M.v] = (B[M.v] || 0) + N.edge(M).weight;
      }), B;
    });
    return X(N.nodes(), T);
  }
  function i(N, T) {
    let I = N.x, B = N.y, M = T.x - I, J = T.y - B, y = N.width / 2, R = N.height / 2;
    if (!M && !J)
      throw new Error("Not possible to find intersection inside of the rectangle");
    let S, U;
    return Math.abs(J) * y > Math.abs(M) * R ? (J < 0 && (R = -R), S = R * M / J, U = R) : (M < 0 && (y = -y), S = y, U = y * J / M), { x: I + S, y: B + U };
  }
  function l(N) {
    let T = x(b(N) + 1).map(() => []);
    return N.nodes().forEach((I) => {
      let B = N.node(I), M = B.rank;
      M !== void 0 && (T[M][B.order] = I);
    }), T;
  }
  function s(N) {
    let T = N.nodes().map((B) => {
      let M = N.node(B).rank;
      return M === void 0 ? Number.MAX_VALUE : M;
    }), I = h(Math.min, T);
    N.nodes().forEach((B) => {
      let M = N.node(B);
      Object.hasOwn(M, "rank") && (M.rank -= I);
    });
  }
  function c(N) {
    let T = N.nodes().map((y) => N.node(y).rank), I = h(Math.min, T), B = [];
    N.nodes().forEach((y) => {
      let R = N.node(y).rank - I;
      B[R] || (B[R] = []), B[R].push(y);
    });
    let M = 0, J = N.graph().nodeRankFactor;
    Array.from(B).forEach((y, R) => {
      y === void 0 && R % J !== 0 ? --M : y !== void 0 && M && y.forEach((S) => N.node(S).rank += M);
    });
  }
  function u(N, T, I, B) {
    let M = {
      width: 0,
      height: 0
    };
    return arguments.length >= 4 && (M.rank = I, M.order = B), t(N, "border", M, T);
  }
  function d(N, T = f) {
    const I = [];
    for (let B = 0; B < N.length; B += T) {
      const M = N.slice(B, B + T);
      I.push(M);
    }
    return I;
  }
  const f = 65535;
  function h(N, T) {
    if (T.length > f) {
      const I = d(T);
      return N.apply(null, I.map((B) => N.apply(null, B)));
    } else
      return N.apply(null, T);
  }
  function b(N) {
    const I = N.nodes().map((B) => {
      let M = N.node(B).rank;
      return M === void 0 ? Number.MIN_VALUE : M;
    });
    return h(Math.max, I);
  }
  function k(N, T) {
    let I = { lhs: [], rhs: [] };
    return N.forEach((B) => {
      T(B) ? I.lhs.push(B) : I.rhs.push(B);
    }), I;
  }
  function m(N, T) {
    let I = Date.now();
    try {
      return T();
    } finally {
      console.log(N + " time: " + (Date.now() - I) + "ms");
    }
  }
  function p(N, T) {
    return T();
  }
  let v = 0;
  function g(N) {
    var T = ++v;
    return N + ("" + T);
  }
  function x(N, T, I = 1) {
    T == null && (T = N, N = 0);
    let B = (J) => J < T;
    I < 0 && (B = (J) => T < J);
    const M = [];
    for (let J = N; B(J); J += I)
      M.push(J);
    return M;
  }
  function O(N, T) {
    const I = {};
    for (const B of T)
      N[B] !== void 0 && (I[B] = N[B]);
    return I;
  }
  function G(N, T) {
    let I = T;
    return typeof T == "string" && (I = (B) => B[T]), Object.entries(N).reduce((B, [M, J]) => (B[M] = I(J, M), B), {});
  }
  function X(N, T) {
    return N.reduce((I, B, M) => (I[B] = T[M], I), {});
  }
  return xi;
}
var Ei, Fs;
function fk() {
  if (Fs) return Ei;
  Fs = 1;
  let e = dk(), t = Fe().uniqueId;
  Ei = {
    run: n,
    undo: r
  };
  function n(a) {
    (a.graph().acyclicer === "greedy" ? e(a, l(a)) : o(a)).forEach((s) => {
      let c = a.edge(s);
      a.removeEdge(s), c.forwardName = s.name, c.reversed = !0, a.setEdge(s.w, s.v, c, t("rev"));
    });
    function l(s) {
      return (c) => s.edge(c).weight;
    }
  }
  function o(a) {
    let i = [], l = {}, s = {};
    function c(u) {
      Object.hasOwn(s, u) || (s[u] = !0, l[u] = !0, a.outEdges(u).forEach((d) => {
        Object.hasOwn(l, d.w) ? i.push(d) : c(d.w);
      }), delete l[u]);
    }
    return a.nodes().forEach(c), i;
  }
  function r(a) {
    a.edges().forEach((i) => {
      let l = a.edge(i);
      if (l.reversed) {
        a.removeEdge(i);
        let s = l.forwardName;
        delete l.reversed, delete l.forwardName, a.setEdge(i.w, i.v, l, s);
      }
    });
  }
  return Ei;
}
var $i, Gs;
function hk() {
  if (Gs) return $i;
  Gs = 1;
  let e = Fe();
  $i = {
    run: t,
    undo: o
  };
  function t(r) {
    r.graph().dummyChains = [], r.edges().forEach((a) => n(r, a));
  }
  function n(r, a) {
    let i = a.v, l = r.node(i).rank, s = a.w, c = r.node(s).rank, u = a.name, d = r.edge(a), f = d.labelRank;
    if (c === l + 1) return;
    r.removeEdge(a);
    let h, b, k;
    for (k = 0, ++l; l < c; ++k, ++l)
      d.points = [], b = {
        width: 0,
        height: 0,
        edgeLabel: d,
        edgeObj: a,
        rank: l
      }, h = e.addDummyNode(r, "edge", b, "_d"), l === f && (b.width = d.width, b.height = d.height, b.dummy = "edge-label", b.labelpos = d.labelpos), r.setEdge(i, h, { weight: d.weight }, u), k === 0 && r.graph().dummyChains.push(h), i = h;
    r.setEdge(i, s, { weight: d.weight }, u);
  }
  function o(r) {
    r.graph().dummyChains.forEach((a) => {
      let i = r.node(a), l = i.edgeLabel, s;
      for (r.setEdge(i.edgeObj, l); i.dummy; )
        s = r.successors(a)[0], r.removeNode(a), l.points.push({ x: i.x, y: i.y }), i.dummy === "edge-label" && (l.x = i.x, l.y = i.y, l.width = i.width, l.height = i.height), a = s, i = r.node(a);
    });
  }
  return $i;
}
var Si, Ys;
function fr() {
  if (Ys) return Si;
  Ys = 1;
  const { applyWithChunking: e } = Fe();
  Si = {
    longestPath: t,
    slack: n
  };
  function t(o) {
    var r = {};
    function a(i) {
      var l = o.node(i);
      if (Object.hasOwn(r, i))
        return l.rank;
      r[i] = !0;
      let s = o.outEdges(i).map((u) => u == null ? Number.POSITIVE_INFINITY : a(u.w) - o.edge(u).minlen);
      var c = e(Math.min, s);
      return c === Number.POSITIVE_INFINITY && (c = 0), l.rank = c;
    }
    o.sources().forEach(a);
  }
  function n(o, r) {
    return o.node(r.w).rank - o.node(r.v).rank - o.edge(r).minlen;
  }
  return Si;
}
var Ni, Us;
function yd() {
  if (Us) return Ni;
  Us = 1;
  var e = lt().Graph, t = fr().slack;
  Ni = n;
  function n(i) {
    var l = new e({ directed: !1 }), s = i.nodes()[0], c = i.nodeCount();
    l.setNode(s, {});
    for (var u, d; o(l, i) < c; )
      u = r(l, i), d = l.hasNode(u.v) ? t(i, u) : -t(i, u), a(l, i, d);
    return l;
  }
  function o(i, l) {
    function s(c) {
      l.nodeEdges(c).forEach((u) => {
        var d = u.v, f = c === d ? u.w : d;
        !i.hasNode(f) && !t(l, u) && (i.setNode(f, {}), i.setEdge(c, f, {}), s(f));
      });
    }
    return i.nodes().forEach(s), i.nodeCount();
  }
  function r(i, l) {
    return l.edges().reduce((c, u) => {
      let d = Number.POSITIVE_INFINITY;
      return i.hasNode(u.v) !== i.hasNode(u.w) && (d = t(l, u)), d < c[0] ? [d, u] : c;
    }, [Number.POSITIVE_INFINITY, null])[1];
  }
  function a(i, l, s) {
    i.nodes().forEach((c) => l.node(c).rank += s);
  }
  return Ni;
}
var Ci, qs;
function pk() {
  if (qs) return Ci;
  qs = 1;
  var e = yd(), t = fr().slack, n = fr().longestPath, o = lt().alg.preorder, r = lt().alg.postorder, a = Fe().simplify;
  Ci = i, i.initLowLimValues = u, i.initCutValues = l, i.calcCutValue = c, i.leaveEdge = f, i.enterEdge = h, i.exchangeEdges = b;
  function i(v) {
    v = a(v), n(v);
    var g = e(v);
    u(g), l(g, v);
    for (var x, O; x = f(g); )
      O = h(g, v, x), b(g, v, x, O);
  }
  function l(v, g) {
    var x = r(v, v.nodes());
    x = x.slice(0, x.length - 1), x.forEach((O) => s(v, g, O));
  }
  function s(v, g, x) {
    var O = v.node(x), G = O.parent;
    v.edge(x, G).cutvalue = c(v, g, x);
  }
  function c(v, g, x) {
    var O = v.node(x), G = O.parent, X = !0, N = g.edge(x, G), T = 0;
    return N || (X = !1, N = g.edge(G, x)), T = N.weight, g.nodeEdges(x).forEach((I) => {
      var B = I.v === x, M = B ? I.w : I.v;
      if (M !== G) {
        var J = B === X, y = g.edge(I).weight;
        if (T += J ? y : -y, m(v, x, M)) {
          var R = v.edge(x, M).cutvalue;
          T += J ? -R : R;
        }
      }
    }), T;
  }
  function u(v, g) {
    arguments.length < 2 && (g = v.nodes()[0]), d(v, {}, 1, g);
  }
  function d(v, g, x, O, G) {
    var X = x, N = v.node(O);
    return g[O] = !0, v.neighbors(O).forEach((T) => {
      Object.hasOwn(g, T) || (x = d(v, g, x, T, O));
    }), N.low = X, N.lim = x++, G ? N.parent = G : delete N.parent, x;
  }
  function f(v) {
    return v.edges().find((g) => v.edge(g).cutvalue < 0);
  }
  function h(v, g, x) {
    var O = x.v, G = x.w;
    g.hasEdge(O, G) || (O = x.w, G = x.v);
    var X = v.node(O), N = v.node(G), T = X, I = !1;
    X.lim > N.lim && (T = N, I = !0);
    var B = g.edges().filter((M) => I === p(v, v.node(M.v), T) && I !== p(v, v.node(M.w), T));
    return B.reduce((M, J) => t(g, J) < t(g, M) ? J : M);
  }
  function b(v, g, x, O) {
    var G = x.v, X = x.w;
    v.removeEdge(G, X), v.setEdge(O.v, O.w, {}), u(v), l(v, g), k(v, g);
  }
  function k(v, g) {
    var x = v.nodes().find((G) => !g.node(G).parent), O = o(v, x);
    O = O.slice(1), O.forEach((G) => {
      var X = v.node(G).parent, N = g.edge(G, X), T = !1;
      N || (N = g.edge(X, G), T = !0), g.node(G).rank = g.node(X).rank + (T ? N.minlen : -N.minlen);
    });
  }
  function m(v, g, x) {
    return v.hasEdge(g, x);
  }
  function p(v, g, x) {
    return x.low <= g.lim && g.lim <= x.lim;
  }
  return Ci;
}
var Mi, Xs;
function gk() {
  if (Xs) return Mi;
  Xs = 1;
  var e = fr(), t = e.longestPath, n = yd(), o = pk();
  Mi = r;
  function r(s) {
    var c = s.graph().ranker;
    if (c instanceof Function)
      return c(s);
    switch (s.graph().ranker) {
      case "network-simplex":
        l(s);
        break;
      case "tight-tree":
        i(s);
        break;
      case "longest-path":
        a(s);
        break;
      case "none":
        break;
      default:
        l(s);
    }
  }
  var a = t;
  function i(s) {
    t(s), n(s);
  }
  function l(s) {
    o(s);
  }
  return Mi;
}
var Ti, Ws;
function vk() {
  if (Ws) return Ti;
  Ws = 1, Ti = e;
  function e(o) {
    let r = n(o);
    o.graph().dummyChains.forEach((a) => {
      let i = o.node(a), l = i.edgeObj, s = t(o, r, l.v, l.w), c = s.path, u = s.lca, d = 0, f = c[d], h = !0;
      for (; a !== l.w; ) {
        if (i = o.node(a), h) {
          for (; (f = c[d]) !== u && o.node(f).maxRank < i.rank; )
            d++;
          f === u && (h = !1);
        }
        if (!h) {
          for (; d < c.length - 1 && o.node(f = c[d + 1]).minRank <= i.rank; )
            d++;
          f = c[d];
        }
        o.setParent(a, f), a = o.successors(a)[0];
      }
    });
  }
  function t(o, r, a, i) {
    let l = [], s = [], c = Math.min(r[a].low, r[i].low), u = Math.max(r[a].lim, r[i].lim), d, f;
    d = a;
    do
      d = o.parent(d), l.push(d);
    while (d && (r[d].low > c || u > r[d].lim));
    for (f = d, d = i; (d = o.parent(d)) !== f; )
      s.push(d);
    return { path: l.concat(s.reverse()), lca: f };
  }
  function n(o) {
    let r = {}, a = 0;
    function i(l) {
      let s = a;
      o.children(l).forEach(i), r[l] = { low: s, lim: a++ };
    }
    return o.children().forEach(i), r;
  }
  return Ti;
}
var Ii, Ks;
function mk() {
  if (Ks) return Ii;
  Ks = 1;
  let e = Fe();
  Ii = {
    run: t,
    cleanup: a
  };
  function t(i) {
    let l = e.addDummyNode(i, "root", {}, "_root"), s = o(i), c = Object.values(s), u = e.applyWithChunking(Math.max, c) - 1, d = 2 * u + 1;
    i.graph().nestingRoot = l, i.edges().forEach((h) => i.edge(h).minlen *= d);
    let f = r(i) + 1;
    i.children().forEach((h) => n(i, l, d, f, u, s, h)), i.graph().nodeRankFactor = d;
  }
  function n(i, l, s, c, u, d, f) {
    let h = i.children(f);
    if (!h.length) {
      f !== l && i.setEdge(l, f, { weight: 0, minlen: s });
      return;
    }
    let b = e.addBorderNode(i, "_bt"), k = e.addBorderNode(i, "_bb"), m = i.node(f);
    i.setParent(b, f), m.borderTop = b, i.setParent(k, f), m.borderBottom = k, h.forEach((p) => {
      n(i, l, s, c, u, d, p);
      let v = i.node(p), g = v.borderTop ? v.borderTop : p, x = v.borderBottom ? v.borderBottom : p, O = v.borderTop ? c : 2 * c, G = g !== x ? 1 : u - d[f] + 1;
      i.setEdge(b, g, {
        weight: O,
        minlen: G,
        nestingEdge: !0
      }), i.setEdge(x, k, {
        weight: O,
        minlen: G,
        nestingEdge: !0
      });
    }), i.parent(f) || i.setEdge(l, b, { weight: 0, minlen: u + d[f] });
  }
  function o(i) {
    var l = {};
    function s(c, u) {
      var d = i.children(c);
      d && d.length && d.forEach((f) => s(f, u + 1)), l[c] = u;
    }
    return i.children().forEach((c) => s(c, 1)), l;
  }
  function r(i) {
    return i.edges().reduce((l, s) => l + i.edge(s).weight, 0);
  }
  function a(i) {
    var l = i.graph();
    i.removeNode(l.nestingRoot), delete l.nestingRoot, i.edges().forEach((s) => {
      var c = i.edge(s);
      c.nestingEdge && i.removeEdge(s);
    });
  }
  return Ii;
}
var Di, js;
function yk() {
  if (js) return Di;
  js = 1;
  let e = Fe();
  Di = t;
  function t(o) {
    function r(a) {
      let i = o.children(a), l = o.node(a);
      if (i.length && i.forEach(r), Object.hasOwn(l, "minRank")) {
        l.borderLeft = [], l.borderRight = [];
        for (let s = l.minRank, c = l.maxRank + 1; s < c; ++s)
          n(o, "borderLeft", "_bl", a, l, s), n(o, "borderRight", "_br", a, l, s);
      }
    }
    o.children().forEach(r);
  }
  function n(o, r, a, i, l, s) {
    let c = { width: 0, height: 0, rank: s, borderType: r }, u = l[r][s - 1], d = e.addDummyNode(o, "border", c, a);
    l[r][s] = d, o.setParent(d, i), u && o.setEdge(u, d, { weight: 1 });
  }
  return Di;
}
var Ai, Zs;
function bk() {
  if (Zs) return Ai;
  Zs = 1, Ai = {
    adjust: e,
    undo: t
  };
  function e(s) {
    let c = s.graph().rankdir.toLowerCase();
    (c === "lr" || c === "rl") && n(s);
  }
  function t(s) {
    let c = s.graph().rankdir.toLowerCase();
    (c === "bt" || c === "rl") && r(s), (c === "lr" || c === "rl") && (i(s), n(s));
  }
  function n(s) {
    s.nodes().forEach((c) => o(s.node(c))), s.edges().forEach((c) => o(s.edge(c)));
  }
  function o(s) {
    let c = s.width;
    s.width = s.height, s.height = c;
  }
  function r(s) {
    s.nodes().forEach((c) => a(s.node(c))), s.edges().forEach((c) => {
      let u = s.edge(c);
      u.points.forEach(a), Object.hasOwn(u, "y") && a(u);
    });
  }
  function a(s) {
    s.y = -s.y;
  }
  function i(s) {
    s.nodes().forEach((c) => l(s.node(c))), s.edges().forEach((c) => {
      let u = s.edge(c);
      u.points.forEach(l), Object.hasOwn(u, "x") && l(u);
    });
  }
  function l(s) {
    let c = s.x;
    s.x = s.y, s.y = c;
  }
  return Ai;
}
var Pi, Js;
function wk() {
  if (Js) return Pi;
  Js = 1;
  let e = Fe();
  Pi = t;
  function t(n) {
    let o = {}, r = n.nodes().filter((u) => !n.children(u).length), a = r.map((u) => n.node(u).rank), i = e.applyWithChunking(Math.max, a), l = e.range(i + 1).map(() => []);
    function s(u) {
      if (o[u]) return;
      o[u] = !0;
      let d = n.node(u);
      l[d.rank].push(u), n.successors(u).forEach(s);
    }
    return r.sort((u, d) => n.node(u).rank - n.node(d).rank).forEach(s), l;
  }
  return Pi;
}
var Oi, Qs;
function _k() {
  if (Qs) return Oi;
  Qs = 1;
  let e = Fe().zipObject;
  Oi = t;
  function t(o, r) {
    let a = 0;
    for (let i = 1; i < r.length; ++i)
      a += n(o, r[i - 1], r[i]);
    return a;
  }
  function n(o, r, a) {
    let i = e(a, a.map((f, h) => h)), l = r.flatMap((f) => o.outEdges(f).map((h) => ({ pos: i[h.w], weight: o.edge(h).weight })).sort((h, b) => h.pos - b.pos)), s = 1;
    for (; s < a.length; ) s <<= 1;
    let c = 2 * s - 1;
    s -= 1;
    let u = new Array(c).fill(0), d = 0;
    return l.forEach((f) => {
      let h = f.pos + s;
      u[h] += f.weight;
      let b = 0;
      for (; h > 0; )
        h % 2 && (b += u[h + 1]), h = h - 1 >> 1, u[h] += f.weight;
      d += f.weight * b;
    }), d;
  }
  return Oi;
}
var Ri, eu;
function kk() {
  if (eu) return Ri;
  eu = 1, Ri = e;
  function e(t, n = []) {
    return n.map((o) => {
      let r = t.inEdges(o);
      if (r.length) {
        let a = r.reduce((i, l) => {
          let s = t.edge(l), c = t.node(l.v);
          return {
            sum: i.sum + s.weight * c.order,
            weight: i.weight + s.weight
          };
        }, { sum: 0, weight: 0 });
        return {
          v: o,
          barycenter: a.sum / a.weight,
          weight: a.weight
        };
      } else
        return { v: o };
    });
  }
  return Ri;
}
var zi, tu;
function xk() {
  if (tu) return zi;
  tu = 1;
  let e = Fe();
  zi = t;
  function t(r, a) {
    let i = {};
    r.forEach((s, c) => {
      let u = i[s.v] = {
        indegree: 0,
        in: [],
        out: [],
        vs: [s.v],
        i: c
      };
      s.barycenter !== void 0 && (u.barycenter = s.barycenter, u.weight = s.weight);
    }), a.edges().forEach((s) => {
      let c = i[s.v], u = i[s.w];
      c !== void 0 && u !== void 0 && (u.indegree++, c.out.push(i[s.w]));
    });
    let l = Object.values(i).filter((s) => !s.indegree);
    return n(l);
  }
  function n(r) {
    let a = [];
    function i(s) {
      return (c) => {
        c.merged || (c.barycenter === void 0 || s.barycenter === void 0 || c.barycenter >= s.barycenter) && o(s, c);
      };
    }
    function l(s) {
      return (c) => {
        c.in.push(s), --c.indegree === 0 && r.push(c);
      };
    }
    for (; r.length; ) {
      let s = r.pop();
      a.push(s), s.in.reverse().forEach(i(s)), s.out.forEach(l(s));
    }
    return a.filter((s) => !s.merged).map((s) => e.pick(s, ["vs", "i", "barycenter", "weight"]));
  }
  function o(r, a) {
    let i = 0, l = 0;
    r.weight && (i += r.barycenter * r.weight, l += r.weight), a.weight && (i += a.barycenter * a.weight, l += a.weight), r.vs = a.vs.concat(r.vs), r.barycenter = i / l, r.weight = l, r.i = Math.min(a.i, r.i), a.merged = !0;
  }
  return zi;
}
var Bi, nu;
function Ek() {
  if (nu) return Bi;
  nu = 1;
  let e = Fe();
  Bi = t;
  function t(r, a) {
    let i = e.partition(r, (b) => Object.hasOwn(b, "barycenter")), l = i.lhs, s = i.rhs.sort((b, k) => k.i - b.i), c = [], u = 0, d = 0, f = 0;
    l.sort(o(!!a)), f = n(c, s, f), l.forEach((b) => {
      f += b.vs.length, c.push(b.vs), u += b.barycenter * b.weight, d += b.weight, f = n(c, s, f);
    });
    let h = { vs: c.flat(!0) };
    return d && (h.barycenter = u / d, h.weight = d), h;
  }
  function n(r, a, i) {
    let l;
    for (; a.length && (l = a[a.length - 1]).i <= i; )
      a.pop(), r.push(l.vs), i++;
    return i;
  }
  function o(r) {
    return (a, i) => a.barycenter < i.barycenter ? -1 : a.barycenter > i.barycenter ? 1 : r ? i.i - a.i : a.i - i.i;
  }
  return Bi;
}
var Li, ou;
function $k() {
  if (ou) return Li;
  ou = 1;
  let e = kk(), t = xk(), n = Ek();
  Li = o;
  function o(i, l, s, c) {
    let u = i.children(l), d = i.node(l), f = d ? d.borderLeft : void 0, h = d ? d.borderRight : void 0, b = {};
    f && (u = u.filter((v) => v !== f && v !== h));
    let k = e(i, u);
    k.forEach((v) => {
      if (i.children(v.v).length) {
        let g = o(i, v.v, s, c);
        b[v.v] = g, Object.hasOwn(g, "barycenter") && a(v, g);
      }
    });
    let m = t(k, s);
    r(m, b);
    let p = n(m, c);
    if (f && (p.vs = [f, p.vs, h].flat(!0), i.predecessors(f).length)) {
      let v = i.node(i.predecessors(f)[0]), g = i.node(i.predecessors(h)[0]);
      Object.hasOwn(p, "barycenter") || (p.barycenter = 0, p.weight = 0), p.barycenter = (p.barycenter * p.weight + v.order + g.order) / (p.weight + 2), p.weight += 2;
    }
    return p;
  }
  function r(i, l) {
    i.forEach((s) => {
      s.vs = s.vs.flatMap((c) => l[c] ? l[c].vs : c);
    });
  }
  function a(i, l) {
    i.barycenter !== void 0 ? (i.barycenter = (i.barycenter * i.weight + l.barycenter * l.weight) / (i.weight + l.weight), i.weight += l.weight) : (i.barycenter = l.barycenter, i.weight = l.weight);
  }
  return Li;
}
var Vi, ru;
function Sk() {
  if (ru) return Vi;
  ru = 1;
  let e = lt().Graph, t = Fe();
  Vi = n;
  function n(r, a, i, l) {
    l || (l = r.nodes());
    let s = o(r), c = new e({ compound: !0 }).setGraph({ root: s }).setDefaultNodeLabel((u) => r.node(u));
    return l.forEach((u) => {
      let d = r.node(u), f = r.parent(u);
      (d.rank === a || d.minRank <= a && a <= d.maxRank) && (c.setNode(u), c.setParent(u, f || s), r[i](u).forEach((h) => {
        let b = h.v === u ? h.w : h.v, k = c.edge(b, u), m = k !== void 0 ? k.weight : 0;
        c.setEdge(b, u, { weight: r.edge(h).weight + m });
      }), Object.hasOwn(d, "minRank") && c.setNode(u, {
        borderLeft: d.borderLeft[a],
        borderRight: d.borderRight[a]
      }));
    }), c;
  }
  function o(r) {
    for (var a; r.hasNode(a = t.uniqueId("_root")); ) ;
    return a;
  }
  return Vi;
}
var Hi, iu;
function Nk() {
  if (iu) return Hi;
  iu = 1, Hi = e;
  function e(t, n, o) {
    let r = {}, a;
    o.forEach((i) => {
      let l = t.parent(i), s, c;
      for (; l; ) {
        if (s = t.parent(l), s ? (c = r[s], r[s] = l) : (c = a, a = l), c && c !== l) {
          n.setEdge(c, l);
          return;
        }
        l = s;
      }
    });
  }
  return Hi;
}
var Fi, au;
function Ck() {
  if (au) return Fi;
  au = 1;
  let e = wk(), t = _k(), n = $k(), o = Sk(), r = Nk(), a = lt().Graph, i = Fe();
  Fi = l;
  function l(d, f) {
    if (f && typeof f.customOrder == "function") {
      f.customOrder(d, l);
      return;
    }
    let h = i.maxRank(d), b = s(d, i.range(1, h + 1), "inEdges"), k = s(d, i.range(h - 1, -1, -1), "outEdges"), m = e(d);
    if (u(d, m), f && f.disableOptimalOrderHeuristic)
      return;
    let p = Number.POSITIVE_INFINITY, v;
    for (let g = 0, x = 0; x < 4; ++g, ++x) {
      c(g % 2 ? b : k, g % 4 >= 2), m = i.buildLayerMatrix(d);
      let O = t(d, m);
      O < p && (x = 0, v = Object.assign({}, m), p = O);
    }
    u(d, v);
  }
  function s(d, f, h) {
    const b = /* @__PURE__ */ new Map(), k = (m, p) => {
      b.has(m) || b.set(m, []), b.get(m).push(p);
    };
    for (const m of d.nodes()) {
      const p = d.node(m);
      if (typeof p.rank == "number" && k(p.rank, m), typeof p.minRank == "number" && typeof p.maxRank == "number")
        for (let v = p.minRank; v <= p.maxRank; v++)
          v !== p.rank && k(v, m);
    }
    return f.map(function(m) {
      return o(d, m, h, b.get(m) || []);
    });
  }
  function c(d, f) {
    let h = new a();
    d.forEach(function(b) {
      let k = b.graph().root, m = n(b, k, h, f);
      m.vs.forEach((p, v) => b.node(p).order = v), r(b, h, m.vs);
    });
  }
  function u(d, f) {
    Object.values(f).forEach((h) => h.forEach((b, k) => d.node(b).order = k));
  }
  return Fi;
}
var Gi, lu;
function Mk() {
  if (lu) return Gi;
  lu = 1;
  let e = lt().Graph, t = Fe();
  Gi = {
    positionX: h,
    findType1Conflicts: n,
    findType2Conflicts: o,
    addConflict: a,
    hasConflict: i,
    verticalAlignment: l,
    horizontalCompaction: s,
    alignCoordinates: d,
    findSmallestWidthAlignment: u,
    balance: f
  };
  function n(m, p) {
    let v = {};
    function g(x, O) {
      let G = 0, X = 0, N = x.length, T = O[O.length - 1];
      return O.forEach((I, B) => {
        let M = r(m, I), J = M ? m.node(M).order : N;
        (M || I === T) && (O.slice(X, B + 1).forEach((y) => {
          m.predecessors(y).forEach((R) => {
            let S = m.node(R), U = S.order;
            (U < G || J < U) && !(S.dummy && m.node(y).dummy) && a(v, R, y);
          });
        }), X = B + 1, G = J);
      }), O;
    }
    return p.length && p.reduce(g), v;
  }
  function o(m, p) {
    let v = {};
    function g(O, G, X, N, T) {
      let I;
      t.range(G, X).forEach((B) => {
        I = O[B], m.node(I).dummy && m.predecessors(I).forEach((M) => {
          let J = m.node(M);
          J.dummy && (J.order < N || J.order > T) && a(v, M, I);
        });
      });
    }
    function x(O, G) {
      let X = -1, N, T = 0;
      return G.forEach((I, B) => {
        if (m.node(I).dummy === "border") {
          let M = m.predecessors(I);
          M.length && (N = m.node(M[0]).order, g(G, T, B, X, N), T = B, X = N);
        }
        g(G, T, G.length, N, O.length);
      }), G;
    }
    return p.length && p.reduce(x), v;
  }
  function r(m, p) {
    if (m.node(p).dummy)
      return m.predecessors(p).find((v) => m.node(v).dummy);
  }
  function a(m, p, v) {
    if (p > v) {
      let x = p;
      p = v, v = x;
    }
    let g = m[p];
    g || (m[p] = g = {}), g[v] = !0;
  }
  function i(m, p, v) {
    if (p > v) {
      let g = p;
      p = v, v = g;
    }
    return !!m[p] && Object.hasOwn(m[p], v);
  }
  function l(m, p, v, g) {
    let x = {}, O = {}, G = {};
    return p.forEach((X) => {
      X.forEach((N, T) => {
        x[N] = N, O[N] = N, G[N] = T;
      });
    }), p.forEach((X) => {
      let N = -1;
      X.forEach((T) => {
        let I = g(T);
        if (I.length) {
          I = I.sort((M, J) => G[M] - G[J]);
          let B = (I.length - 1) / 2;
          for (let M = Math.floor(B), J = Math.ceil(B); M <= J; ++M) {
            let y = I[M];
            O[T] === T && N < G[y] && !i(v, T, y) && (O[y] = T, O[T] = x[T] = x[y], N = G[y]);
          }
        }
      });
    }), { root: x, align: O };
  }
  function s(m, p, v, g, x) {
    let O = {}, G = c(m, p, v, x), X = x ? "borderLeft" : "borderRight";
    function N(B, M) {
      let J = G.nodes(), y = J.pop(), R = {};
      for (; y; )
        R[y] ? B(y) : (R[y] = !0, J.push(y), J = J.concat(M(y))), y = J.pop();
    }
    function T(B) {
      O[B] = G.inEdges(B).reduce((M, J) => Math.max(M, O[J.v] + G.edge(J)), 0);
    }
    function I(B) {
      let M = G.outEdges(B).reduce((y, R) => Math.min(y, O[R.w] - G.edge(R)), Number.POSITIVE_INFINITY), J = m.node(B);
      M !== Number.POSITIVE_INFINITY && J.borderType !== X && (O[B] = Math.max(O[B], M));
    }
    return N(T, G.predecessors.bind(G)), N(I, G.successors.bind(G)), Object.keys(g).forEach((B) => O[B] = O[v[B]]), O;
  }
  function c(m, p, v, g) {
    let x = new e(), O = m.graph(), G = b(O.nodesep, O.edgesep, g);
    return p.forEach((X) => {
      let N;
      X.forEach((T) => {
        let I = v[T];
        if (x.setNode(I), N) {
          var B = v[N], M = x.edge(B, I);
          x.setEdge(B, I, Math.max(G(m, T, N), M || 0));
        }
        N = T;
      });
    }), x;
  }
  function u(m, p) {
    return Object.values(p).reduce((v, g) => {
      let x = Number.NEGATIVE_INFINITY, O = Number.POSITIVE_INFINITY;
      Object.entries(g).forEach(([X, N]) => {
        let T = k(m, X) / 2;
        x = Math.max(N + T, x), O = Math.min(N - T, O);
      });
      const G = x - O;
      return G < v[0] && (v = [G, g]), v;
    }, [Number.POSITIVE_INFINITY, null])[1];
  }
  function d(m, p) {
    let v = Object.values(p), g = t.applyWithChunking(Math.min, v), x = t.applyWithChunking(Math.max, v);
    ["u", "d"].forEach((O) => {
      ["l", "r"].forEach((G) => {
        let X = O + G, N = m[X];
        if (N === p) return;
        let T = Object.values(N), I = g - t.applyWithChunking(Math.min, T);
        G !== "l" && (I = x - t.applyWithChunking(Math.max, T)), I && (m[X] = t.mapValues(N, (B) => B + I));
      });
    });
  }
  function f(m, p) {
    return t.mapValues(m.ul, (v, g) => {
      if (p)
        return m[p.toLowerCase()][g];
      {
        let x = Object.values(m).map((O) => O[g]).sort((O, G) => O - G);
        return (x[1] + x[2]) / 2;
      }
    });
  }
  function h(m) {
    let p = t.buildLayerMatrix(m), v = Object.assign(
      n(m, p),
      o(m, p)
    ), g = {}, x;
    ["u", "d"].forEach((G) => {
      x = G === "u" ? p : Object.values(p).reverse(), ["l", "r"].forEach((X) => {
        X === "r" && (x = x.map((B) => Object.values(B).reverse()));
        let N = (G === "u" ? m.predecessors : m.successors).bind(m), T = l(m, x, v, N), I = s(
          m,
          x,
          T.root,
          T.align,
          X === "r"
        );
        X === "r" && (I = t.mapValues(I, (B) => -B)), g[G + X] = I;
      });
    });
    let O = u(m, g);
    return d(g, O), f(g, m.graph().align);
  }
  function b(m, p, v) {
    return (g, x, O) => {
      let G = g.node(x), X = g.node(O), N = 0, T;
      if (N += G.width / 2, Object.hasOwn(G, "labelpos"))
        switch (G.labelpos.toLowerCase()) {
          case "l":
            T = -G.width / 2;
            break;
          case "r":
            T = G.width / 2;
            break;
        }
      if (T && (N += v ? T : -T), T = 0, N += (G.dummy ? p : m) / 2, N += (X.dummy ? p : m) / 2, N += X.width / 2, Object.hasOwn(X, "labelpos"))
        switch (X.labelpos.toLowerCase()) {
          case "l":
            T = X.width / 2;
            break;
          case "r":
            T = -X.width / 2;
            break;
        }
      return T && (N += v ? T : -T), T = 0, N;
    };
  }
  function k(m, p) {
    return m.node(p).width;
  }
  return Gi;
}
var Yi, su;
function Tk() {
  if (su) return Yi;
  su = 1;
  let e = Fe(), t = Mk().positionX;
  Yi = n;
  function n(r) {
    r = e.asNonCompoundGraph(r), o(r), Object.entries(t(r)).forEach(([a, i]) => r.node(a).x = i);
  }
  function o(r) {
    let a = e.buildLayerMatrix(r), i = r.graph().ranksep, l = 0;
    a.forEach((s) => {
      const c = s.reduce((u, d) => {
        const f = r.node(d).height;
        return u > f ? u : f;
      }, 0);
      s.forEach((u) => r.node(u).y = l + c / 2), l += c + i;
    });
  }
  return Yi;
}
var Ui, uu;
function Ik() {
  if (uu) return Ui;
  uu = 1;
  let e = fk(), t = hk(), n = gk(), o = Fe().normalizeRanks, r = vk(), a = Fe().removeEmptyRanks, i = mk(), l = yk(), s = bk(), c = Ck(), u = Tk(), d = Fe(), f = lt().Graph;
  Ui = h;
  function h(L, q) {
    let F = q && q.debugTiming ? d.time : d.notime;
    F("layout", () => {
      let K = F("  buildLayoutGraph", () => N(L));
      F("  runLayout", () => b(K, F, q)), F("  updateInputGraph", () => k(L, K));
    });
  }
  function b(L, q, F) {
    q("    makeSpaceForEdgeLabels", () => T(L)), q("    removeSelfEdges", () => Y(L)), q("    acyclic", () => e.run(L)), q("    nestingGraph.run", () => i.run(L)), q("    rank", () => n(d.asNonCompoundGraph(L))), q("    injectEdgeLabelProxies", () => I(L)), q("    removeEmptyRanks", () => a(L)), q("    nestingGraph.cleanup", () => i.cleanup(L)), q("    normalizeRanks", () => o(L)), q("    assignRankMinMax", () => B(L)), q("    removeEdgeLabelProxies", () => M(L)), q("    normalize.run", () => t.run(L)), q("    parentDummyChains", () => r(L)), q("    addBorderSegments", () => l(L)), q("    order", () => c(L, F)), q("    insertSelfEdges", () => j(L)), q("    adjustCoordinateSystem", () => s.adjust(L)), q("    position", () => u(L)), q("    positionSelfEdges", () => W(L)), q("    removeBorderNodes", () => U(L)), q("    normalize.undo", () => t.undo(L)), q("    fixupEdgeLabelCoords", () => R(L)), q("    undoCoordinateSystem", () => s.undo(L)), q("    translateGraph", () => J(L)), q("    assignNodeIntersects", () => y(L)), q("    reversePoints", () => S(L)), q("    acyclic.undo", () => e.undo(L));
  }
  function k(L, q) {
    L.nodes().forEach((F) => {
      let K = L.node(F), ee = q.node(F);
      K && (K.x = ee.x, K.y = ee.y, K.rank = ee.rank, q.children(F).length && (K.width = ee.width, K.height = ee.height));
    }), L.edges().forEach((F) => {
      let K = L.edge(F), ee = q.edge(F);
      K.points = ee.points, Object.hasOwn(ee, "x") && (K.x = ee.x, K.y = ee.y);
    }), L.graph().width = q.graph().width, L.graph().height = q.graph().height;
  }
  let m = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], p = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, v = ["acyclicer", "ranker", "rankdir", "align"], g = ["width", "height", "rank"], x = { width: 0, height: 0 }, O = ["minlen", "weight", "width", "height", "labeloffset"], G = {
    minlen: 1,
    weight: 1,
    width: 0,
    height: 0,
    labeloffset: 10,
    labelpos: "r"
  }, X = ["labelpos"];
  function N(L) {
    let q = new f({ multigraph: !0, compound: !0 }), F = oe(L.graph());
    return q.setGraph(Object.assign(
      {},
      p,
      Q(F, m),
      d.pick(F, v)
    )), L.nodes().forEach((K) => {
      let ee = oe(L.node(K));
      const le = Q(ee, g);
      Object.keys(x).forEach((ye) => {
        le[ye] === void 0 && (le[ye] = x[ye]);
      }), q.setNode(K, le), q.setParent(K, L.parent(K));
    }), L.edges().forEach((K) => {
      let ee = oe(L.edge(K));
      q.setEdge(K, Object.assign(
        {},
        G,
        Q(ee, O),
        d.pick(ee, X)
      ));
    }), q;
  }
  function T(L) {
    let q = L.graph();
    q.ranksep /= 2, L.edges().forEach((F) => {
      let K = L.edge(F);
      K.minlen *= 2, K.labelpos.toLowerCase() !== "c" && (q.rankdir === "TB" || q.rankdir === "BT" ? K.width += K.labeloffset : K.height += K.labeloffset);
    });
  }
  function I(L) {
    L.edges().forEach((q) => {
      let F = L.edge(q);
      if (F.width && F.height) {
        let K = L.node(q.v), le = { rank: (L.node(q.w).rank - K.rank) / 2 + K.rank, e: q };
        d.addDummyNode(L, "edge-proxy", le, "_ep");
      }
    });
  }
  function B(L) {
    let q = 0;
    L.nodes().forEach((F) => {
      let K = L.node(F);
      K.borderTop && (K.minRank = L.node(K.borderTop).rank, K.maxRank = L.node(K.borderBottom).rank, q = Math.max(q, K.maxRank));
    }), L.graph().maxRank = q;
  }
  function M(L) {
    L.nodes().forEach((q) => {
      let F = L.node(q);
      F.dummy === "edge-proxy" && (L.edge(F.e).labelRank = F.rank, L.removeNode(q));
    });
  }
  function J(L) {
    let q = Number.POSITIVE_INFINITY, F = 0, K = Number.POSITIVE_INFINITY, ee = 0, le = L.graph(), ye = le.marginx || 0, ve = le.marginy || 0;
    function _e(re) {
      let se = re.x, P = re.y, w = re.width, _ = re.height;
      q = Math.min(q, se - w / 2), F = Math.max(F, se + w / 2), K = Math.min(K, P - _ / 2), ee = Math.max(ee, P + _ / 2);
    }
    L.nodes().forEach((re) => _e(L.node(re))), L.edges().forEach((re) => {
      let se = L.edge(re);
      Object.hasOwn(se, "x") && _e(se);
    }), q -= ye, K -= ve, L.nodes().forEach((re) => {
      let se = L.node(re);
      se.x -= q, se.y -= K;
    }), L.edges().forEach((re) => {
      let se = L.edge(re);
      se.points.forEach((P) => {
        P.x -= q, P.y -= K;
      }), Object.hasOwn(se, "x") && (se.x -= q), Object.hasOwn(se, "y") && (se.y -= K);
    }), le.width = F - q + ye, le.height = ee - K + ve;
  }
  function y(L) {
    L.edges().forEach((q) => {
      let F = L.edge(q), K = L.node(q.v), ee = L.node(q.w), le, ye;
      F.points ? (le = F.points[0], ye = F.points[F.points.length - 1]) : (F.points = [], le = ee, ye = K), F.points.unshift(d.intersectRect(K, le)), F.points.push(d.intersectRect(ee, ye));
    });
  }
  function R(L) {
    L.edges().forEach((q) => {
      let F = L.edge(q);
      if (Object.hasOwn(F, "x"))
        switch ((F.labelpos === "l" || F.labelpos === "r") && (F.width -= F.labeloffset), F.labelpos) {
          case "l":
            F.x -= F.width / 2 + F.labeloffset;
            break;
          case "r":
            F.x += F.width / 2 + F.labeloffset;
            break;
        }
    });
  }
  function S(L) {
    L.edges().forEach((q) => {
      let F = L.edge(q);
      F.reversed && F.points.reverse();
    });
  }
  function U(L) {
    L.nodes().forEach((q) => {
      if (L.children(q).length) {
        let F = L.node(q), K = L.node(F.borderTop), ee = L.node(F.borderBottom), le = L.node(F.borderLeft[F.borderLeft.length - 1]), ye = L.node(F.borderRight[F.borderRight.length - 1]);
        F.width = Math.abs(ye.x - le.x), F.height = Math.abs(ee.y - K.y), F.x = le.x + F.width / 2, F.y = K.y + F.height / 2;
      }
    }), L.nodes().forEach((q) => {
      L.node(q).dummy === "border" && L.removeNode(q);
    });
  }
  function Y(L) {
    L.edges().forEach((q) => {
      if (q.v === q.w) {
        var F = L.node(q.v);
        F.selfEdges || (F.selfEdges = []), F.selfEdges.push({ e: q, label: L.edge(q) }), L.removeEdge(q);
      }
    });
  }
  function j(L) {
    var q = d.buildLayerMatrix(L);
    q.forEach((F) => {
      var K = 0;
      F.forEach((ee, le) => {
        var ye = L.node(ee);
        ye.order = le + K, (ye.selfEdges || []).forEach((ve) => {
          d.addDummyNode(L, "selfedge", {
            width: ve.label.width,
            height: ve.label.height,
            rank: ye.rank,
            order: le + ++K,
            e: ve.e,
            label: ve.label
          }, "_se");
        }), delete ye.selfEdges;
      });
    });
  }
  function W(L) {
    L.nodes().forEach((q) => {
      var F = L.node(q);
      if (F.dummy === "selfedge") {
        var K = L.node(F.e.v), ee = K.x + K.width / 2, le = K.y, ye = F.x - ee, ve = K.height / 2;
        L.setEdge(F.e, F.label), L.removeNode(q), F.label.points = [
          { x: ee + 2 * ye / 3, y: le - ve },
          { x: ee + 5 * ye / 6, y: le - ve },
          { x: ee + ye, y: le },
          { x: ee + 5 * ye / 6, y: le + ve },
          { x: ee + 2 * ye / 3, y: le + ve }
        ], F.label.x = F.x, F.label.y = F.y;
      }
    });
  }
  function Q(L, q) {
    return d.mapValues(d.pick(L, q), Number);
  }
  function oe(L) {
    var q = {};
    return L && Object.entries(L).forEach(([F, K]) => {
      typeof F == "string" && (F = F.toLowerCase()), q[F] = K;
    }), q;
  }
  return Ui;
}
var qi, cu;
function Dk() {
  if (cu) return qi;
  cu = 1;
  let e = Fe(), t = lt().Graph;
  qi = {
    debugOrdering: n
  };
  function n(o) {
    let r = e.buildLayerMatrix(o), a = new t({ compound: !0, multigraph: !0 }).setGraph({});
    return o.nodes().forEach((i) => {
      a.setNode(i, { label: i }), a.setParent(i, "layer" + o.node(i).rank);
    }), o.edges().forEach((i) => a.setEdge(i.v, i.w, {}, i.name)), r.forEach((i, l) => {
      let s = "layer" + l;
      a.setNode(s, { rank: "same" }), i.reduce((c, u) => (a.setEdge(c, u, { style: "invis" }), u));
    }), a;
  }
  return qi;
}
var Xi, du;
function Ak() {
  return du || (du = 1, Xi = "1.1.8"), Xi;
}
var Wi, fu;
function Pk() {
  return fu || (fu = 1, Wi = {
    graphlib: lt(),
    layout: Ik(),
    debug: Dk(),
    util: {
      time: Fe().time,
      notime: Fe().notime
    },
    version: Ak()
  }), Wi;
}
var Ok = Pk();
const hu = /* @__PURE__ */ Z_(Ok), Rk = "var(--p-primary-color)", zk = "var(--p-text-muted-color)", ja = 210, Bk = 104, Fn = 30, bd = 42, xa = 20, wd = 20, Ea = 108, _d = [
  { id: "top", type: "target", side: "top" },
  { id: "bottom", type: "source", side: "bottom" },
  { id: "left", type: "target", side: "left" },
  { id: "right", type: "source", side: "right" }
], Xo = ["default", "smoothstep", "step", "straight"], kd = "portal:";
function Lk(e) {
  return e.startsWith(kd);
}
function Za(e) {
  const t = [], n = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
  function r(a, i = "") {
    for (const l of a || []) {
      const s = { ...l, parent_id: l.parent_id || i || void 0 };
      t.push(s), n.set(s.id, s);
      const c = s.parent_id || "";
      o.has(c) || o.set(c, []), o.get(c).push(s), l.children?.length && r(l.children, l.id);
    }
  }
  return r(e || []), { nodes: t, nodeById: n, childrenByParent: o };
}
function Gn(e) {
  return new Map((e || []).map((t) => [t.id, t]));
}
function Vk(e, t, n = Rk) {
  const o = e.get(t);
  return String(o?.color || o?.stroke || n);
}
function Hk(e, t) {
  return String(e.get(t)?.title || t || "Node");
}
function Ja(e, t) {
  return String(e.properties?.accent || e.properties?.color || Vk(t, e.type));
}
function Fk(e) {
  return `color-mix(in srgb, ${e} 8%, var(--kg-panel))`;
}
function Gk(e) {
  return `color-mix(in srgb, ${e} 38%, var(--kg-line))`;
}
function xd(e) {
  if (Array.isArray(e)) return e;
  if (typeof e == "string" && e)
    try {
      const t = JSON.parse(e);
      if (Array.isArray(t)) return t;
    } catch (t) {
      throw new Error("Node ports are unavailable.", { cause: t });
    }
  return _d;
}
function Ed(e, t) {
  const n = t.get(e.kind);
  return String(n?.display || "panel");
}
function Yk(e, t) {
  const n = [];
  for (const o of e || []) {
    const r = Ed(o, t);
    if (r !== "badge" && r !== "both") continue;
    const a = t.get(o.kind);
    n.push({ kind: o.kind, text: o.title || a?.title || o.kind, color: String(a?.color || "var(--p-text-muted-color)") });
  }
  return n;
}
function Uk(e, t) {
  let n = 0;
  for (const o of e || []) {
    const r = Ed(o, t);
    (r === "panel" || r === "both") && (n += 1);
  }
  return n;
}
function qk(e, t, n) {
  const o = e.layout?.positions?.[t.id] || t.layout;
  return o && typeof o.x == "number" && typeof o.y == "number" ? o : { x: 40 + n % 4 * 280, y: 40 + Math.floor(n / 4) * 180 };
}
function hr(e) {
  return Number(e.properties?.width || e.layout?.width || ja);
}
function $d(e, t, n, o) {
  const r = Ja(e, n), a = e.materials || [];
  return {
    label: e.name,
    description: e.description || "",
    nodeType: e.type,
    typeLabel: Hk(n, e.type),
    color: r,
    bg: Fk(r),
    border: Gk(r),
    tags: e.tags || [],
    status: e.status || "",
    hasChildren: t.length > 0,
    childCount: t.length,
    materialCount: Uk(a, o),
    badges: Yk(a, o),
    width: hr(e),
    radius: Number(e.properties?.radius ?? 6),
    borderStyle: String(e.properties?.style || "solid"),
    animation: String(e.properties?.animation || ""),
    handles: xd(e.properties?.handles)
  };
}
function Xk(e, t, n, o, r, a) {
  const i = e.layout?.positions || {}, l = Ja(t, r), s = Math.max(1, Math.min(n.length, 3)), c = [];
  let u = 0;
  for (const m of n)
    if (i[m.id]) c.push(i[m.id]);
    else {
      const p = u % s, v = Math.floor(u / s);
      c.push({ x: Fn + p * (ja + xa), y: bd + v * (Ea + wd) }), u++;
    }
  let d = 0, f = 0;
  n.forEach((m, p) => {
    d = Math.max(d, c[p].x + hr(m)), f = Math.max(f, c[p].y + Ea);
  });
  const h = Math.max(300, d + Fn), b = Math.max(200, f + Fn), k = [{
    id: t.id,
    type: "boundary",
    position: { x: o.x, y: o.y },
    data: { label: t.name, color: l, width: h, height: b },
    style: { width: `${h}px`, height: `${b}px` }
  }];
  return n.forEach((m, p) => {
    k.push({
      id: m.id,
      type: "graphNode",
      parentNode: t.id,
      extent: "parent",
      expandParent: !0,
      position: { x: c[p].x, y: c[p].y },
      data: $d(m, [], r, a)
    });
  }), k;
}
function pu(e, t) {
  const n = t.get(e.type), o = e.properties || {}, r = String(o.stroke || n?.stroke || n?.color || zk), a = Number(o.strokeWidth || o.stroke_width || n?.stroke_width || n?.strokeWidth || 1.6), i = String(o.routing || n?.render?.routing || "default"), l = o.animated === !0 || o.animated === "true" || n?.animated === !0, s = String(o.dash || n?.dash || n?.dash_array || ""), c = String(o.direction || n?.direction || "directed"), u = o.bidirectional === !0 || c === "bidirectional", d = {
    id: e.id,
    source: e.source_id,
    target: e.target_id,
    type: i,
    label: e.label || "",
    animated: l,
    style: { stroke: r, strokeWidth: a, strokeDasharray: s },
    labelStyle: { fill: "var(--kg-muted)", fontSize: "10px" },
    labelBgStyle: { fill: "var(--kg-bg)", fillOpacity: 0.9 },
    markerEnd: { type: Jn.ArrowClosed, color: r, width: 16, height: 12 }
  };
  return u && (d.markerStart = { type: Jn.ArrowClosed, color: r, width: 16, height: 12 }), o.sourceHandle && (d.sourceHandle = String(o.sourceHandle)), o.targetHandle && (d.targetHandle = String(o.targetHandle)), d;
}
function Wk(e, t, n) {
  const o = Za(e.nodes || []), r = Gn(e.schema?.node_types || []), a = Gn(e.schema?.edge_types || []), i = Gn(e.schema?.material_types || []), l = [], s = [];
  (o.childrenByParent.get(n || "") || []).forEach((p, v) => {
    const g = o.childrenByParent.get(p.id) || [], x = qk(e, p, v);
    g.length && t.has(p.id) ? l.push(...Xk(e, p, g, x, r, i)) : l.push({ id: p.id, type: "graphNode", position: { x: x.x, y: x.y }, data: $d(p, g, r, i) });
  });
  const u = new Set(l.map((p) => p.id));
  function d(p) {
    let v = p;
    for (; v; ) {
      if (u.has(v)) return v;
      v = o.nodeById.get(v)?.parent_id;
    }
  }
  function f(p) {
    return o.nodeById.get(p)?.name || p;
  }
  function h(p) {
    let v = p, g = o.nodeById.get(p);
    for (; v; ) {
      const x = o.nodeById.get(v)?.parent_id;
      if (!x) break;
      v = x, g = o.nodeById.get(v);
    }
    return g?.name || "";
  }
  const b = /* @__PURE__ */ new Map();
  function k(p) {
    const v = `${kd}${p}`;
    if (!b.has(v)) {
      const x = o.nodeById.get(p) || { type: "", name: p };
      b.set(v, {
        id: v,
        type: "portalNode",
        position: { x: 0, y: 0 },
        draggable: !1,
        selectable: !1,
        connectable: !1,
        data: {
          label: x.name,
          color: Ja(x, r),
          portal: !0,
          portalTarget: p,
          contextLabel: h(p),
          handles: _d
        }
      });
    }
    return v;
  }
  const m = /* @__PURE__ */ new Map();
  for (const p of e.edges || []) {
    let v = d(p.source_id), g = d(p.target_id), x = !1;
    if (v && !g ? (g = k(p.target_id), x = !0) : !v && g && (v = k(p.source_id), x = !0), !v || !g || v === g) continue;
    if (!x && v === p.source_id && g === p.target_id) {
      s.push(pu(p, a));
      continue;
    }
    const G = `${p.type}|${v}|${g}`;
    let X = m.get(G);
    X || (X = { s: v, t: g, sample: p, portal: x, members: [] }, m.set(G, X)), X.members.push({ id: p.id, type: p.type, label: p.label || "", source: f(p.source_id), target: f(p.target_id), sourceId: p.source_id, targetId: p.target_id });
  }
  for (const p of m.values()) {
    const v = {
      ...p.sample,
      id: `agg:${p.sample.type}:${p.s}:${p.t}`,
      source_id: p.s,
      target_id: p.t,
      properties: { ...p.sample.properties || {}, sourceHandle: void 0, targetHandle: void 0 }
    }, g = pu(v, a);
    g.data = { ...g.data || {}, aggregated: !0, portal: p.portal, count: p.members.length, members: p.members }, p.members.length > 1 && (g.label = p.sample.label ? `${p.sample.label} ×${p.members.length}` : `×${p.members.length}`), s.push(g);
  }
  if (b.size) {
    let p = 0, v = Number.POSITIVE_INFINITY;
    for (const O of l)
      p = Math.max(p, O.position.x + Number(O.data?.width || ja)), v = Math.min(v, O.position.y);
    Number.isFinite(v) || (v = 40);
    const g = 52;
    let x = 0;
    for (const O of b.values())
      O.position = { x: p + 120, y: v + x * g }, x += 1, l.push(O);
  }
  return { flowNodes: l, flowEdges: s, flat: o };
}
function Kk(e, t, n) {
  const o = Za(e.nodes || []), r = o.childrenByParent.get(n || "") || [];
  if (!r.length) return {};
  const a = new Set(r.map((u) => u.id)), i = new hu.graphlib.Graph();
  i.setGraph({ rankdir: t, nodesep: 46, ranksep: 70, marginx: 30, marginy: 30 }), i.setDefaultEdgeLabel(() => ({}));
  for (const u of r) {
    const d = o.childrenByParent.get(u.id) || [];
    let f = hr(u), h = Bk;
    if (d.length) {
      const b = Math.max(1, Math.min(d.length, 3)), k = Math.ceil(d.length / 3), m = Math.max(...d.map((p) => hr(p)));
      f = Math.max(300, b * (m + xa) - xa + Fn * 2), h = k * Ea + (k - 1) * wd + bd + Fn;
    }
    i.setNode(u.id, { width: f, height: h });
  }
  function l(u) {
    let d = u;
    for (; d; ) {
      if (a.has(d)) return d;
      d = o.nodeById.get(d)?.parent_id;
    }
  }
  const s = /* @__PURE__ */ new Set();
  for (const u of e.edges || []) {
    const d = l(u.source_id), f = l(u.target_id);
    if (!d || !f || d === f) continue;
    const h = `${d}->${f}`;
    s.has(h) || (s.add(h), i.setEdge(d, f));
  }
  hu.layout(i);
  const c = {};
  for (const u of r) {
    const d = i.node(u.id);
    d && (c[u.id] = { x: Math.round(d.x - d.width / 2), y: Math.round(d.y - d.height / 2) });
  }
  return c;
}
const $a = "/api/v1/workspace/entries";
function jk(e) {
  return e ? `${$a}?parent_id=${encodeURIComponent(e)}` : $a;
}
function Zk(e) {
  return `${$a}/${encodeURIComponent(e)}`;
}
function gu(e) {
  return e.container === !0 || Number(e.children_count || 0) > 0;
}
const Jk = { class: "kg-component-picker" }, Qk = { class: "kg-component-path" }, ex = ["onClick"], tx = {
  key: 0,
  role: "status"
}, nx = {
  key: 1,
  role: "alert"
}, ox = ["aria-label"], rx = /* @__PURE__ */ $e({
  __name: "ComponentPicker",
  props: {
    modelValue: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = e, o = t, r = ue(null), a = ue([]), i = ue(null), l = ue(!1), s = ue(""), c = ne(() => jk(a.value.at(-1)?.id || null));
    let u = null, d = 0, f = 0;
    async function h(v) {
      const g = ++f;
      if (i.value = null, !!v)
        try {
          const { data: x } = await zo.get(Zk(v));
          if (!x.success || !x.entry) throw new Error(x.error || "Could not load the selected component.");
          g === f && (i.value = x.entry);
        } catch (x) {
          g === f && (s.value = x instanceof Error ? x.message : "Could not load the selected component.");
        }
    }
    function b(v) {
      const g = v.detail;
      if (typeof g?.thread_id != "string") {
        s.value = "Component picker returns an invalid selection.";
        return;
      }
      o("update:modelValue", g.thread_id), h(g.thread_id);
    }
    function k(v) {
      s.value = v.detail?.message || "Component picker is unavailable.";
    }
    async function m() {
      const v = ++d;
      l.value = !0, s.value = "";
      try {
        if (await Tf("wc-component-picker", { timeoutMs: 8e3 }), v !== d || !r.value) return;
        u?.removeEventListener("change", b), u?.removeEventListener("error", k), u = document.createElement("wc-component-picker"), u.setAttribute("source", c.value), u.setAttribute("placeholder", "Select a component…"), u.setAttribute("value", JSON.stringify({ thread_id: n.modelValue || "" })), u.addEventListener("change", b), u.addEventListener("error", k), r.value.replaceChildren(u);
      } catch (g) {
        v === d && (s.value = g instanceof Error ? g.message : "Component picker is unavailable.");
      } finally {
        v === d && (l.value = !1);
      }
    }
    function p() {
      i.value && gu(i.value) && (a.value = [...a.value, i.value]);
    }
    return Ee(c, (v) => u?.setAttribute("source", v)), Ee(() => n.modelValue || "", (v) => {
      u?.setAttribute("value", JSON.stringify({ thread_id: v })), h(v);
    }), st(() => {
      m(), h(n.modelValue || "");
    }), lo(() => {
      d += 1, f += 1, u?.removeEventListener("change", b), u?.removeEventListener("error", k), u = null;
    }), (v, g) => (A(), H("div", Jk, [
      D("div", Qk, [
        D("button", {
          class: Ce(["kg-mini kg-mini--wide", { active: !a.value.length }]),
          onClick: g[0] || (g[0] = (x) => a.value = [])
        }, "Root", 2),
        (A(!0), H(we, null, Ne(a.value, (x, O) => (A(), H("button", {
          key: x.id,
          class: "kg-mini kg-mini--wide",
          onClick: (G) => a.value = a.value.slice(0, O + 1)
        }, he(x.name || "Untitled folder"), 9, ex))), 128))
      ]),
      D("div", {
        ref_key: "host",
        ref: r
      }, null, 512),
      l.value ? (A(), H("span", tx, "Loading component picker…")) : ce("", !0),
      s.value ? (A(), H("div", nx, [
        bt(he(s.value) + " ", 1),
        D("button", {
          class: "kg-mini kg-mini--wide",
          onClick: m
        }, "Retry")
      ])) : ce("", !0),
      i.value && te(gu)(i.value) ? (A(), H("button", {
        key: 2,
        class: "kg-mini kg-mini--wide",
        "aria-label": `Browse ${i.value.name || "folder"}`,
        onClick: p
      }, "Browse " + he(i.value.name || "folder"), 9, ox)) : ce("", !0)
    ]));
  }
}), ix = { class: "kg-source" }, ax = ["value"], lx = ["value"], sx = {
  key: 1,
  class: "kg-url"
}, ux = ["value"], cx = ["href"], dx = ["value"], fx = /* @__PURE__ */ $e({
  __name: "MaterialSourceEditor",
  props: {
    material: {}
  },
  emits: ["update"],
  setup(e, { emit: t }) {
    const n = e, o = t, r = ne(() => String(n.material.source?.type || "inline"));
    function a(l) {
      o("update", { source: { ...n.material.source || {}, type: l } });
    }
    function i(l, s) {
      o("update", { source: { ...n.material.source || {}, [l]: s } });
    }
    return (l, s) => (A(), H("div", ix, [
      D("select", {
        class: "kg-input kg-small",
        value: r.value,
        onChange: s[0] || (s[0] = (c) => a(c.target.value))
      }, [...s[5] || (s[5] = [
        D("option", { value: "inline" }, "inline", -1),
        D("option", { value: "url" }, "url", -1),
        D("option", { value: "upload" }, "upload", -1),
        D("option", { value: "component" }, "component", -1)
      ])], 40, ax),
      r.value === "inline" ? (A(), H("textarea", {
        key: 0,
        class: "kg-textarea kg-small",
        rows: "2",
        value: String(e.material.source?.text || ""),
        placeholder: "inline text",
        onChange: s[1] || (s[1] = (c) => i("text", c.target.value))
      }, null, 40, lx)) : r.value === "url" ? (A(), H("div", sx, [
        D("input", {
          class: "kg-input kg-small",
          value: String(e.material.source?.url || ""),
          placeholder: "https://...",
          onChange: s[2] || (s[2] = (c) => i("url", c.target.value))
        }, null, 40, ux),
        e.material.source?.url ? (A(), H("a", {
          key: 0,
          class: "kg-url-go",
          href: String(e.material.source?.url),
          target: "_blank",
          rel: "noopener",
          title: "Open"
        }, "↗", 8, cx)) : ce("", !0)
      ])) : r.value === "upload" ? (A(), H("input", {
        key: 2,
        class: "kg-input kg-small",
        value: String(e.material.source?.upload_id || ""),
        placeholder: "upload id",
        onChange: s[3] || (s[3] = (c) => i("upload_id", c.target.value))
      }, null, 40, dx)) : r.value === "component" ? (A(), Te(rx, {
        key: 3,
        "model-value": String(e.material.source?.component_id || ""),
        "onUpdate:modelValue": s[4] || (s[4] = (c) => i("component_id", c))
      }, null, 8, ["model-value"])) : ce("", !0)
    ]));
  }
}), hx = { class: "kg-mat-kind" }, px = ["title"], gx = ["aria-label"], vx = ["value"], mx = ["value"], yx = ["value", "placeholder", "onChange"], bx = ["value", "onChange"], wx = { value: "" }, _x = ["value"], kx = ["type", "value", "placeholder", "onChange"], Qa = /* @__PURE__ */ $e({
  __name: "MaterialCard",
  props: {
    material: {},
    materialTypes: {},
    expanded: { type: Boolean }
  },
  emits: ["toggle", "update", "remove"],
  setup(e, { emit: t }) {
    const n = e, o = t, r = ne(() => n.materialTypes.find((c) => c.id === n.material.kind)), a = ne(() => String(r.value?.title || n.material.kind)), i = ne(() => {
      const c = r.value?.fields;
      return Array.isArray(c) ? c : c && typeof c == "object" ? Object.entries(c).map(([u, d]) => ({ key: u, ...d || {} })) : [];
    }), l = ne(() => {
      if (n.material.title) return n.material.title;
      const c = n.material.source;
      if (c?.type === "component") return "component reference";
      if (c?.type === "url" && c.url)
        try {
          return new URL(String(c.url)).host;
        } catch {
          return String(c.url);
        }
      if (c?.type === "upload") return "upload";
      const u = String(c?.text || n.material.summary || "");
      return u ? u.slice(0, 60) : "empty";
    });
    function s(c, u) {
      o("update", { meta: { ...n.material.meta || {}, [c]: u } });
    }
    return (c, u) => (A(), H("div", {
      class: Ce(["kg-material", { "kg-material--open": e.expanded }])
    }, [
      D("div", {
        class: "kg-material-head",
        role: "button",
        tabindex: "0",
        onClick: u[1] || (u[1] = (d) => o("toggle")),
        onKeydown: [
          u[2] || (u[2] = Qe((d) => o("toggle"), ["enter"])),
          u[3] || (u[3] = Qe(qe((d) => o("toggle"), ["prevent"]), ["space"]))
        ]
      }, [
        D("span", hx, he(a.value), 1),
        D("span", {
          class: "kg-mat-title",
          title: l.value
        }, he(l.value), 9, px),
        D("span", {
          class: Ce(["kg-mat-chevron", { open: e.expanded }])
        }, "›", 2),
        D("button", {
          class: "kg-mini kg-danger",
          "aria-label": `Remove ${a.value} material`,
          onClick: u[0] || (u[0] = qe((d) => o("remove"), ["stop"]))
        }, "×", 8, gx)
      ], 32),
      e.expanded ? (A(), H(we, { key: 0 }, [
        D("input", {
          class: "kg-input kg-small",
          value: e.material.title || "",
          placeholder: "title",
          onChange: u[4] || (u[4] = (d) => o("update", { title: d.target.value }))
        }, null, 40, vx),
        D("textarea", {
          class: "kg-textarea kg-small",
          rows: "2",
          value: e.material.summary || "",
          placeholder: "summary",
          onChange: u[5] || (u[5] = (d) => o("update", { summary: d.target.value }))
        }, null, 40, mx),
        (A(!0), H(we, null, Ne(i.value, (d) => (A(), H(we, {
          key: d.key
        }, [
          d.type === "textarea" || d.key === "body" ? (A(), H("textarea", {
            key: 0,
            class: "kg-textarea kg-small",
            rows: "2",
            value: String(e.material.meta?.[d.key] ?? ""),
            placeholder: d.label || d.key,
            onChange: (f) => s(d.key, f.target.value)
          }, null, 40, yx)) : d.type === "select" ? (A(), H("select", {
            key: 1,
            class: "kg-input kg-small",
            value: String(e.material.meta?.[d.key] ?? ""),
            onChange: (f) => s(d.key, f.target.value)
          }, [
            D("option", wx, he(d.label || d.key), 1),
            (A(!0), H(we, null, Ne(d.options || [], (f) => (A(), H("option", {
              key: f,
              value: f
            }, he(f), 9, _x))), 128))
          ], 40, bx)) : (A(), H("input", {
            key: 2,
            class: "kg-input kg-small",
            type: d.type === "number" ? "number" : "text",
            value: String(e.material.meta?.[d.key] ?? ""),
            placeholder: d.label || d.key,
            onChange: (f) => s(d.key, f.target.value)
          }, null, 40, kx))
        ], 64))), 128)),
        Ie(fx, {
          material: e.material,
          onUpdate: u[6] || (u[6] = (d) => o("update", d))
        }, null, 8, ["material"])
      ], 64)) : ce("", !0)
    ], 2));
  }
}), xx = { class: "kg-panel-inner" }, Ex = {
  key: 0,
  class: "kg-hdr"
}, $x = { class: "kg-hdr-top" }, Sx = { class: "kg-editable-title" }, Nx = ["innerHTML"], Cx = { class: "kg-hdr-top" }, Mx = ["value"], Tx = ["value"], Ix = {
  key: 0,
  value: "note"
}, Dx = {
  key: 0,
  class: "kg-editrow"
}, Ax = {
  key: 2,
  class: "kg-editrow"
}, Px = ["innerHTML"], Ox = {
  key: 0,
  class: "kg-row"
}, Rx = { class: "kg-disclosure-meta" }, zx = {
  key: 1,
  class: "kg-disclosure-body"
}, Bx = { class: "kg-colorrow" }, Lx = ["aria-label", "onClick"], Vx = { class: "kg-inline-field" }, Hx = { class: "kg-inline-field kg-wrap" }, Fx = ["onClick"], Gx = { class: "kg-slider-row" }, Yx = ["value"], Ux = { class: "kg-slider-val" }, qx = ["value"], Xx = { class: "kg-slider-val" }, Wx = { class: "kg-inline-field" }, Kx = { class: "kg-ports" }, jx = ["aria-label", "onClick"], Zx = { class: "kg-port-n" }, Jx = ["aria-label", "onClick"], Qx = { class: "kg-port-lbl" }, eE = { class: "kg-tags-edit" }, tE = ["aria-label", "onClick"], nE = { class: "kg-section-head" }, oE = { class: "kg-add-wrap" }, rE = ["title"], iE = {
  key: 0,
  class: "kg-add-menu"
}, aE = ["onClick"], lE = {
  key: 0,
  class: "kg-add-empty"
}, sE = { class: "kg-materials" }, uE = /* @__PURE__ */ $e({
  __name: "NodePanel",
  props: {
    readOnly: { type: Boolean },
    node: {},
    nodeTypes: {},
    materialTypes: {},
    materials: {},
    hasChildren: { type: Boolean },
    expanded: { type: Boolean },
    applyUpdate: { type: Function }
  },
  emits: ["delete", "material-add", "component-ref-add", "material-update", "material-remove", "drill", "toggle-expand", "collapse", "close"],
  setup(e, { emit: t }) {
    const n = e, o = t, r = ue(null), a = ue(""), i = ue(""), l = ue(!1), s = ue(!1), c = ue(/* @__PURE__ */ new Set());
    function u(w) {
      return Array.isArray(w) ? `[${w.map(u).join(",")}]` : w && typeof w == "object" ? `{${Object.entries(w).filter(([, C]) => C !== void 0).sort(([C], [V]) => C.localeCompare(V)).map(([C, V]) => `${JSON.stringify(C)}:${u(V)}`).join(",")}}` : JSON.stringify(w);
    }
    const d = ue(n.node.name), f = ue(n.node.description || ""), h = ue(n.node.type), b = ue([...n.node.tags || []]), k = ue({ ...n.node.properties || {} });
    let m = 0, p = 0;
    const v = [], g = [], x = [], O = [], G = [];
    function X(w, _) {
      const C = w.findIndex((V) => V.key === _);
      return C >= 0 && w.splice(0, C + 1), w.length === 0;
    }
    function N(w, _, C, V, ie, ae) {
      const me = ++m, pe = p;
      w.push({ id: me, key: _, value: C }), ie(C);
      const be = (ke) => {
        if (p !== pe) return;
        const Se = w.findIndex((nt) => nt.id === me);
        Se >= 0 && w.splice(Se, 1), ke || ie(w.length ? w[w.length - 1].value : ae());
      };
      if (!n.applyUpdate) {
        be(!1);
        return;
      }
      try {
        const ke = n.applyUpdate(V);
        ke === !1 ? be(!1) : ke === !0 ? be(!0) : ke && typeof ke.then == "function" && Promise.resolve(ke).then(
          (Se) => {
            be(Se !== !1);
          },
          () => {
            be(!1);
          }
        );
      } catch {
        be(!1);
      }
    }
    Ee(() => n.materials.length, (w, _) => {
      if (w > (_ ?? 0)) {
        const C = n.materials[n.materials.length - 1];
        C && (c.value = /* @__PURE__ */ new Set([...c.value, C.id]));
      }
    }), Ee(() => n.node.id, () => {
      p += 1, c.value = /* @__PURE__ */ new Set(), s.value = !1, r.value = null, i.value = "", v.length = 0, g.length = 0, x.length = 0, O.length = 0, G.length = 0, d.value = n.node.name, f.value = n.node.description || "", h.value = n.node.type, b.value = [...n.node.tags || []], k.value = { ...n.node.properties || {} };
    }), Ee(
      () => n.node.name,
      (w) => {
        X(v, w) && (d.value = w);
      }
    ), Ee(
      () => n.node.description || "",
      (w) => {
        X(g, w) && (f.value = w);
      }
    ), Ee(
      () => n.node.type,
      (w) => {
        X(x, w) && (h.value = w);
      }
    ), Ee(
      () => u(n.node.tags || []),
      (w) => {
        X(O, w) && (b.value = [...n.node.tags || []]);
      }
    ), Ee(
      () => u(n.node.properties || {}),
      (w) => {
        X(G, w) && (k.value = { ...n.node.properties || {} });
      }
    );
    const T = ne(() => k.value), I = ne(() => String(T.value.accent || T.value.color || U(h.value))), B = ne(() => String(T.value.style || "solid")), M = ne(() => String(T.value.animation || "")), J = ne(() => Number(T.value.width || 210)), y = ne(() => Number(T.value.radius ?? 6)), R = ne(() => [...n.nodeTypes].sort((w, _) => (w.title || w.id).localeCompare(_.title || _.id))), S = ne(() => n.materialTypes.filter((w) => !w.targets || w.targets.includes("node")));
    function U(w) {
      return String(n.nodeTypes.find((_) => _.id === w)?.color || "var(--p-primary-color)");
    }
    function Y(w, _) {
      r.value = w, a.value = _;
    }
    function j(w) {
      if (r.value !== w) return;
      if (r.value = null, w === "name") {
        if (a.value === d.value) return;
        const C = a.value;
        N(v, C, C, { name: C }, (V) => {
          d.value = V;
        }, () => n.node.name);
        return;
      }
      if (a.value === f.value) return;
      const _ = a.value;
      N(g, _, _, { description: _ }, (C) => {
        f.value = C;
      }, () => n.node.description || "");
    }
    function W(w) {
      w !== h.value && N(x, w, w, { type: w }, (_) => {
        h.value = _;
      }, () => n.node.type);
    }
    function Q(w) {
      const _ = { ...w };
      N(
        G,
        u(_),
        _,
        { properties: _ },
        (C) => {
          k.value = { ...C };
        },
        () => ({ ...n.node.properties || {} })
      );
    }
    function oe(w, _) {
      Q({ ...T.value, [w]: _ });
    }
    function L() {
      const w = i.value.trim();
      if (w) {
        if (!b.value.includes(w)) {
          const _ = [...b.value, w];
          N(
            O,
            u(_),
            _,
            { tags: _ },
            (C) => {
              b.value = [...C];
            },
            () => [...n.node.tags || []]
          );
        }
        i.value = "";
      }
    }
    function q(w) {
      const _ = b.value.filter((C) => C !== w);
      _.length !== b.value.length && N(
        O,
        u(_),
        _,
        { tags: _ },
        (C) => {
          b.value = [...C];
        },
        () => [...n.node.tags || []]
      );
    }
    function F() {
      return xd(T.value.handles);
    }
    function K(w) {
      return F().filter((_) => _.side === w).length;
    }
    function ee(w) {
      const _ = T.value[`_port_${w}`];
      return typeof _ == "number" ? _ : K(w);
    }
    function le(w) {
      const _ = [...F()], C = ee(w), V = w === "top" || w === "left" ? "target" : "source";
      _.push({ id: `${w}-${C}`, type: V, side: w }), Q({ ...T.value, handles: JSON.stringify(_), [`_port_${w}`]: C + 1 });
    }
    function ye(w) {
      const _ = [...F()], C = _.filter((ae) => ae.side === w);
      if (!C.length) return;
      const V = C[C.length - 1], ie = _.findIndex((ae) => ae.id === V.id);
      ie >= 0 && _.splice(ie, 1), Q({ ...T.value, handles: JSON.stringify(_), [`_port_${w}`]: ee(w) });
    }
    function ve(w) {
      l.value = !1, o("material-add", w);
    }
    function _e() {
      return S.value.find((w) => w.id === "reference")?.id || S.value.find((w) => w.id === "component")?.id || S.value[0]?.id || "reference";
    }
    function re(w) {
      const _ = new Set(c.value);
      _.has(w) ? _.delete(w) : _.add(w), c.value = _;
    }
    const se = ["", "pulse", "glow", "blink", "breathe", "shake"], P = [
      { k: "top", l: "T" },
      { k: "left", l: "L" },
      { k: "right", l: "R" },
      { k: "bottom", l: "B" }
    ];
    return (w, _) => (A(), H("div", xx, [
      e.readOnly ? (A(), H("div", Ex, [
        D("div", $x, [
          _[26] || (_[26] = D("span", { class: "kg-kicker" }, "Node", -1)),
          D("button", {
            class: "kg-x",
            "aria-label": "Close node inspector",
            onClick: _[0] || (_[0] = (C) => o("close"))
          }, "×")
        ]),
        D("h3", Sx, he(e.node.name), 1),
        D("div", {
          class: "kg-desc-preview",
          innerHTML: te(ka)(e.node.description || e.node.name)
        }, null, 8, Nx),
        _[27] || (_[27] = D("p", { class: "kg-muted" }, "Read only", -1))
      ])) : (A(), H(we, { key: 1 }, [
        D("div", {
          class: "kg-hdr",
          style: Re({ borderLeftColor: I.value })
        }, [
          D("div", Cx, [
            D("span", {
              class: "kg-hdr-dot",
              style: Re({ background: I.value })
            }, null, 4),
            D("select", {
              class: "kg-type-sel",
              value: h.value,
              onChange: _[1] || (_[1] = (C) => W(C.target.value))
            }, [
              (A(!0), H(we, null, Ne(R.value, (C) => (A(), H("option", {
                key: C.id,
                value: C.id
              }, he(C.title || C.id), 9, Tx))), 128)),
              R.value.length ? ce("", !0) : (A(), H("option", Ix, "note"))
            ], 40, Mx),
            D("button", {
              class: "kg-x kg-x--chev",
              title: "Hide inspector",
              "aria-label": "Hide inspector",
              onClick: _[2] || (_[2] = (C) => o("collapse"))
            }, "»"),
            D("button", {
              class: "kg-x",
              title: "Close",
              "aria-label": "Close node inspector",
              onClick: _[3] || (_[3] = (C) => o("close"))
            }, "×")
          ]),
          r.value === "name" ? (A(), H("div", Dx, [
            jt(D("input", {
              class: "kg-input kg-title-input",
              "onUpdate:modelValue": _[4] || (_[4] = (C) => a.value = C),
              onKeyup: _[5] || (_[5] = Qe((C) => j("name"), ["enter"])),
              onBlur: _[6] || (_[6] = (C) => j("name")),
              autofocus: ""
            }, null, 544), [
              [dn, a.value]
            ])
          ])) : (A(), H("div", {
            key: 1,
            class: "kg-editable-title",
            role: "button",
            tabindex: "0",
            onClick: _[7] || (_[7] = (C) => Y("name", d.value)),
            onKeydown: [
              _[8] || (_[8] = Qe((C) => Y("name", d.value), ["enter"])),
              _[9] || (_[9] = Qe(qe((C) => Y("name", d.value), ["prevent"]), ["space"]))
            ]
          }, he(d.value), 33)),
          r.value === "description" ? (A(), H("div", Ax, [
            jt(D("textarea", {
              class: "kg-textarea",
              rows: "4",
              "onUpdate:modelValue": _[10] || (_[10] = (C) => a.value = C),
              onBlur: _[11] || (_[11] = (C) => j("description")),
              autofocus: ""
            }, null, 544), [
              [dn, a.value]
            ])
          ])) : (A(), H("div", {
            key: 3,
            class: "kg-desc-preview",
            role: "button",
            tabindex: "0",
            onClick: _[12] || (_[12] = (C) => Y("description", f.value)),
            onKeydown: [
              _[13] || (_[13] = Qe((C) => Y("description", f.value), ["enter"])),
              _[14] || (_[14] = Qe(qe((C) => Y("description", f.value), ["prevent"]), ["space"]))
            ],
            innerHTML: f.value ? te(ka)(f.value) : "<em>add description…</em>"
          }, null, 40, Px))
        ], 4),
        e.hasChildren ? (A(), H("div", Ox, [
          D("button", {
            class: "kg-btn kg-btn--ghost",
            onClick: _[15] || (_[15] = (C) => o("toggle-expand"))
          }, he(e.expanded ? "Collapse" : "Expand"), 1),
          D("button", {
            class: "kg-btn kg-btn--ghost",
            onClick: _[16] || (_[16] = (C) => o("drill"))
          }, "Open ›")
        ])) : ce("", !0),
        D("button", {
          class: Ce(["kg-disclosure", { open: s.value }]),
          onClick: _[17] || (_[17] = (C) => s.value = !s.value)
        }, [
          _[28] || (_[28] = D("span", null, "Style", -1)),
          D("span", Rx, [
            D("span", {
              class: "kg-swatch kg-swatch--peek",
              style: Re({ background: I.value })
            }, null, 4)
          ]),
          _[29] || (_[29] = D("span", { class: "kg-disclosure-chevron" }, "›", -1))
        ], 2),
        s.value ? (A(), H("div", zx, [
          D("div", Bx, [
            (A(!0), H(we, null, Ne(te(dr), (C) => (A(), H("button", {
              key: C.value,
              class: Ce(["kg-swatch", { active: I.value === C.value }]),
              style: Re({ background: C.value }),
              "aria-label": `Use node color ${C.label}`,
              onClick: (V) => oe("accent", C.value)
            }, null, 14, Lx))), 128))
          ]),
          D("div", Vx, [
            _[30] || (_[30] = D("span", { class: "kg-mini-label" }, "Border", -1)),
            D("button", {
              class: Ce(["kg-chip", { active: B.value === "solid" }]),
              onClick: _[18] || (_[18] = (C) => oe("style", "solid"))
            }, "solid", 2),
            D("button", {
              class: Ce(["kg-chip", { active: B.value === "dashed" }]),
              onClick: _[19] || (_[19] = (C) => oe("style", "dashed"))
            }, "dashed", 2)
          ]),
          D("div", Hx, [
            _[31] || (_[31] = D("span", { class: "kg-mini-label" }, "Animate", -1)),
            (A(), H(we, null, Ne(se, (C) => D("button", {
              key: C,
              class: Ce(["kg-chip", { active: M.value === C }]),
              onClick: (V) => oe("animation", C)
            }, he(C || "none"), 11, Fx)), 64))
          ]),
          D("div", Gx, [
            _[32] || (_[32] = D("span", { class: "kg-mini-label" }, "W", -1)),
            D("input", {
              type: "range",
              min: "150",
              max: "640",
              step: "10",
              value: J.value,
              onInput: _[20] || (_[20] = (C) => oe("width", Number(C.target.value)))
            }, null, 40, Yx),
            D("span", Ux, he(J.value), 1),
            _[33] || (_[33] = D("span", { class: "kg-mini-label" }, "R", -1)),
            D("input", {
              type: "range",
              min: "0",
              max: "30",
              step: "2",
              value: y.value,
              onInput: _[21] || (_[21] = (C) => oe("radius", Number(C.target.value)))
            }, null, 40, qx),
            D("span", Xx, he(y.value), 1)
          ])
        ])) : ce("", !0),
        D("div", Wx, [
          _[34] || (_[34] = D("span", { class: "kg-mini-label" }, "Ports", -1)),
          D("div", Kx, [
            (A(), H(we, null, Ne(P, (C) => D("div", {
              key: C.k,
              class: "kg-port-cell"
            }, [
              D("button", {
                class: "kg-mini",
                "aria-label": `Remove ${C.k} port`,
                onClick: (V) => ye(C.k)
              }, "−", 8, jx),
              D("span", Zx, he(K(C.k)), 1),
              D("button", {
                class: "kg-mini",
                "aria-label": `Add ${C.k} port`,
                onClick: (V) => le(C.k)
              }, "+", 8, Jx),
              D("span", Qx, he(C.l), 1)
            ])), 64))
          ])
        ]),
        _[36] || (_[36] = D("label", { class: "kg-label" }, "Tags", -1)),
        D("div", eE, [
          (A(!0), H(we, null, Ne(b.value, (C) => (A(), H("span", {
            key: C,
            class: "kg-tagchip"
          }, [
            bt(he(C), 1),
            D("button", {
              class: "kg-tagx",
              "aria-label": `Remove tag ${C}`,
              onClick: (V) => q(C)
            }, "×", 8, tE)
          ]))), 128))
        ]),
        jt(D("input", {
          class: "kg-input kg-small",
          "onUpdate:modelValue": _[22] || (_[22] = (C) => i.value = C),
          placeholder: "add tag + Enter",
          onKeyup: Qe(L, ["enter"])
        }, null, 544), [
          [dn, i.value]
        ]),
        D("div", nE, [
          _[35] || (_[35] = D("span", null, "Materials", -1)),
          D("button", {
            class: "kg-mini kg-mini--wide",
            title: "Attach a workspace component reference",
            onClick: _[23] || (_[23] = (C) => o("component-ref-add", _e()))
          }, "+ Component ref"),
          D("div", oE, [
            D("button", {
              class: "kg-mini",
              title: S.value.length ? "Attach material" : "No material types — open Types",
              "aria-label": "Attach material",
              onClick: _[24] || (_[24] = (C) => l.value = !l.value)
            }, "+", 8, rE),
            l.value ? (A(), H("div", iE, [
              (A(!0), H(we, null, Ne(S.value, (C) => (A(), H("button", {
                key: C.id,
                class: "kg-add-item",
                onClick: (V) => ve(C.id)
              }, he(C.title || C.id), 9, aE))), 128)),
              S.value.length ? ce("", !0) : (A(), H("div", lE, "no material types"))
            ])) : ce("", !0)
          ])
        ]),
        D("div", sE, [
          (A(!0), H(we, null, Ne(e.materials, (C) => (A(), Te(Qa, {
            key: C.id,
            material: C,
            "material-types": e.materialTypes,
            expanded: c.value.has(C.id),
            onToggle: (V) => re(C.id),
            onUpdate: (V) => o("material-update", { id: C.id, patch: V }),
            onRemove: (V) => o("material-remove", C.id)
          }, null, 8, ["material", "material-types", "expanded", "onToggle", "onUpdate", "onRemove"]))), 128)),
          e.materials.length ? ce("", !0) : (A(), Te(Tu, {
            key: 0,
            icon: "tabler:paperclip",
            title: "No materials yet"
          }))
        ]),
        D("button", {
          class: "kg-btn kg-danger kg-block",
          onClick: _[25] || (_[25] = (C) => o("delete"))
        }, "Delete node")
      ], 64))
    ]));
  }
}), cE = { class: "kg-panel-inner" }, dE = {
  key: 0,
  class: "kg-hdr"
}, fE = { class: "kg-hdr-top" }, hE = { class: "kg-hdr-top" }, pE = ["onKeydown"], gE = { class: "kg-edge-dir" }, vE = ["title"], mE = { class: "kg-edge-arrow" }, yE = ["title"], bE = { class: "kg-chiprow" }, wE = ["onClick"], _E = {
  key: 0,
  class: "kg-chip active"
}, kE = { class: "kg-chiprow" }, xE = { class: "kg-disclosure-meta" }, EE = {
  key: 0,
  class: "kg-disclosure-body"
}, $E = { class: "kg-colorrow" }, SE = ["aria-label", "onClick"], NE = ["value"], CE = { class: "kg-inline-field" }, ME = { class: "kg-inline-field kg-wrap" }, TE = ["onClick"], IE = { class: "kg-section-head" }, DE = { class: "kg-add-wrap" }, AE = ["title"], PE = {
  key: 0,
  class: "kg-add-menu"
}, OE = ["onClick"], RE = {
  key: 0,
  class: "kg-add-empty"
}, zE = { class: "kg-materials" }, BE = {
  key: 0,
  class: "kg-empty-line"
}, LE = /* @__PURE__ */ $e({
  __name: "EdgePanel",
  props: {
    readOnly: { type: Boolean },
    edge: {},
    edgeTypes: {},
    materialTypes: {},
    materials: {},
    sourceName: {},
    targetName: {}
  },
  emits: ["update", "reverse", "delete", "material-add", "component-ref-add", "material-update", "material-remove", "collapse", "close"],
  setup(e, { emit: t }) {
    const n = e, o = t, r = ue(!1), a = ue(""), i = ue(!1), l = ue(!1), s = ue(/* @__PURE__ */ new Set());
    Ee(() => n.materials.length, (N, T) => {
      if (N > (T ?? 0)) {
        const I = n.materials[n.materials.length - 1];
        I && (s.value = /* @__PURE__ */ new Set([...s.value, I.id]));
      }
    }), Ee(() => n.edge.id, () => {
      s.value = /* @__PURE__ */ new Set(), l.value = !1, r.value = !1;
    });
    const c = ne(() => n.edge.properties || {}), u = ne(() => c.value.animated === !0 || c.value.animated === "true"), d = ne(() => c.value.bidirectional === !0 || c.value.direction === "bidirectional"), f = ne(() => String(c.value.stroke || "")), h = ne(() => Number(c.value.strokeWidth || 0)), b = ne(() => String(c.value.routing || "default")), k = ne(() => n.materialTypes.filter((N) => !N.targets || N.targets.includes("edge")));
    function m() {
      r.value = !0, a.value = n.edge.label || "";
    }
    function p() {
      r.value = !1, a.value !== (n.edge.label || "") && o("update", { label: a.value });
    }
    function v(N) {
      N !== n.edge.type && o("update", { type: N });
    }
    function g(N, T) {
      o("update", { properties: { ...c.value, [N]: T } });
    }
    function x(N) {
      g("direction", N ? "bidirectional" : "directed");
    }
    function O(N) {
      i.value = !1, o("material-add", N);
    }
    function G() {
      return k.value.find((N) => N.id === "reference")?.id || k.value.find((N) => N.id === "component")?.id || k.value[0]?.id || "reference";
    }
    function X(N) {
      const T = new Set(s.value);
      T.has(N) ? T.delete(N) : T.add(N), s.value = T;
    }
    return (N, T) => (A(), H("div", cE, [
      e.readOnly ? (A(), H("div", dE, [
        D("div", fE, [
          T[12] || (T[12] = D("span", { class: "kg-kicker" }, "Relation", -1)),
          D("button", {
            class: "kg-x",
            "aria-label": "Close edge inspector",
            onClick: T[0] || (T[0] = (I) => o("close"))
          }, "×")
        ]),
        D("h3", null, he(e.edge.label || "Relation"), 1),
        D("p", null, he(e.sourceName || "Source node") + " → " + he(e.targetName || "Target node"), 1),
        T[13] || (T[13] = D("p", { class: "kg-muted" }, "Read only", -1))
      ])) : (A(), H(we, { key: 1 }, [
        D("div", {
          class: "kg-hdr",
          style: Re({ borderLeftColor: f.value || "var(--kg-line)" })
        }, [
          D("div", hE, [
            T[14] || (T[14] = D("span", { class: "kg-kicker" }, "Edge", -1)),
            D("button", {
              class: "kg-x kg-x--chev",
              title: "Hide inspector",
              "aria-label": "Hide inspector",
              onClick: T[1] || (T[1] = (I) => o("collapse"))
            }, "»"),
            D("button", {
              class: "kg-x",
              title: "Close",
              "aria-label": "Close edge inspector",
              onClick: T[2] || (T[2] = (I) => o("close"))
            }, "×")
          ]),
          r.value ? jt((A(), H("input", {
            key: 0,
            class: "kg-input kg-title-input",
            "onUpdate:modelValue": T[3] || (T[3] = (I) => a.value = I),
            onKeyup: Qe(p, ["enter"]),
            onBlur: p,
            autofocus: ""
          }, null, 544)), [
            [dn, a.value]
          ]) : (A(), H("div", {
            key: 1,
            class: "kg-editable-title",
            role: "button",
            tabindex: "0",
            onClick: m,
            onKeydown: [
              Qe(m, ["enter"]),
              Qe(qe(m, ["prevent"]), ["space"])
            ]
          }, he(e.edge.label || "set label…"), 41, pE)),
          D("div", gE, [
            D("span", {
              class: "kg-edge-node",
              title: e.sourceName || "Source node"
            }, he(e.sourceName || "Source node"), 9, vE),
            D("span", mE, he(d.value ? "↔" : "→"), 1),
            D("span", {
              class: "kg-edge-node",
              title: e.targetName || "Target node"
            }, he(e.targetName || "Target node"), 9, yE)
          ])
        ], 4),
        T[21] || (T[21] = D("label", { class: "kg-label" }, "Type", -1)),
        D("div", bE, [
          (A(!0), H(we, null, Ne(e.edgeTypes, (I) => (A(), H("button", {
            key: I.id,
            class: Ce(["kg-chip", { active: e.edge.type === I.id }]),
            onClick: (B) => v(I.id)
          }, he(I.title || I.id), 11, wE))), 128)),
          e.edgeTypes.length ? ce("", !0) : (A(), H("span", _E, he(e.edge.type), 1))
        ]),
        T[22] || (T[22] = D("label", { class: "kg-label" }, "Direction", -1)),
        D("div", kE, [
          D("button", {
            class: "kg-chip",
            title: "Swap source and target",
            onClick: T[4] || (T[4] = (I) => o("reverse"))
          }, "reverse"),
          D("button", {
            class: Ce(["kg-chip", { active: d.value }]),
            title: "Render arrows in both directions",
            onClick: T[5] || (T[5] = (I) => x(!d.value))
          }, "bidirectional", 2)
        ]),
        D("button", {
          class: Ce(["kg-disclosure", { open: l.value }]),
          onClick: T[6] || (T[6] = (I) => l.value = !l.value)
        }, [
          T[15] || (T[15] = D("span", null, "Style", -1)),
          D("span", xE, [
            D("span", {
              class: "kg-swatch kg-swatch--peek",
              style: Re({ background: f.value || "var(--p-text-muted-color)" })
            }, null, 4)
          ]),
          T[16] || (T[16] = D("span", { class: "kg-disclosure-chevron" }, "›", -1))
        ], 2),
        l.value ? (A(), H("div", EE, [
          D("div", $E, [
            (A(!0), H(we, null, Ne(te(dr), (I) => (A(), H("button", {
              key: I.value,
              class: Ce(["kg-swatch", { active: f.value === I.value }]),
              style: Re({ background: I.value }),
              "aria-label": `Use edge color ${I.label}`,
              onClick: (B) => g("stroke", I.value)
            }, null, 14, SE))), 128)),
            D("select", {
              class: "kg-input kg-small kg-wsel",
              value: h.value || "",
              onChange: T[7] || (T[7] = (I) => g("strokeWidth", Number(I.target.value)))
            }, [...T[17] || (T[17] = [
              Mf('<option value="">width</option><option value="1">1px</option><option value="2">2px</option><option value="3">3px</option><option value="4">4px</option>', 5)
            ])], 40, NE)
          ]),
          D("div", CE, [
            T[18] || (T[18] = D("span", { class: "kg-mini-label" }, "Effect", -1)),
            D("button", {
              class: Ce(["kg-chip", { active: u.value }]),
              onClick: T[8] || (T[8] = (I) => g("animated", !u.value))
            }, "animated", 2)
          ]),
          D("div", ME, [
            T[19] || (T[19] = D("span", { class: "kg-mini-label" }, "Routing", -1)),
            (A(!0), H(we, null, Ne(te(Xo), (I) => (A(), H("button", {
              key: I,
              class: Ce(["kg-chip", { active: b.value === I }]),
              onClick: (B) => g("routing", I)
            }, he(I), 11, TE))), 128))
          ])
        ])) : ce("", !0),
        D("div", IE, [
          T[20] || (T[20] = D("span", null, "Materials", -1)),
          D("button", {
            class: "kg-mini kg-mini--wide",
            title: "Attach a workspace component reference",
            onClick: T[9] || (T[9] = (I) => o("component-ref-add", G()))
          }, "+ Component ref"),
          D("div", DE, [
            D("button", {
              class: "kg-mini",
              title: k.value.length ? "Attach material" : "No material types — open Types",
              "aria-label": "Attach material",
              onClick: T[10] || (T[10] = (I) => i.value = !i.value)
            }, "+", 8, AE),
            i.value ? (A(), H("div", PE, [
              (A(!0), H(we, null, Ne(k.value, (I) => (A(), H("button", {
                key: I.id,
                class: "kg-add-item",
                onClick: (B) => O(I.id)
              }, he(I.title || I.id), 9, OE))), 128)),
              k.value.length ? ce("", !0) : (A(), H("div", RE, "no material types"))
            ])) : ce("", !0)
          ])
        ]),
        D("div", zE, [
          (A(!0), H(we, null, Ne(e.materials, (I) => (A(), Te(Qa, {
            key: I.id,
            material: I,
            "material-types": e.materialTypes,
            expanded: s.value.has(I.id),
            onToggle: (B) => X(I.id),
            onUpdate: (B) => o("material-update", { id: I.id, patch: B }),
            onRemove: (B) => o("material-remove", I.id)
          }, null, 8, ["material", "material-types", "expanded", "onToggle", "onUpdate", "onRemove"]))), 128)),
          e.materials.length ? ce("", !0) : (A(), H("div", BE, "none"))
        ]),
        D("button", {
          class: "kg-btn kg-danger kg-block",
          onClick: T[11] || (T[11] = (I) => o("delete"))
        }, "Delete edge")
      ], 64))
    ]));
  }
}), VE = { class: "kg-panel-inner" }, HE = { class: "kg-panel-head" }, FE = { class: "kg-head-actions" }, GE = { class: "kg-type-group" }, YE = { class: "kg-section-head" }, UE = ["value", "onChange"], qE = ["aria-label", "value", "onChange"], XE = ["value"], WE = ["aria-label", "onClick"], KE = { class: "kg-type-group" }, jE = { class: "kg-section-head" }, ZE = ["value", "onChange"], JE = ["aria-label", "value", "onChange"], QE = ["value"], e$ = { class: "kg-anim-lbl" }, t$ = ["checked", "onChange"], n$ = ["aria-label", "onClick"], o$ = { class: "kg-type-group" }, r$ = { class: "kg-section-head" }, i$ = { class: "kg-type-row" }, a$ = ["value", "onChange"], l$ = ["value", "onChange"], s$ = ["value"], u$ = ["aria-label", "onClick"], c$ = { class: "kg-targets" }, d$ = ["checked", "onChange"], f$ = /* @__PURE__ */ $e({
  __name: "SchemaPanel",
  props: {
    nodeTypes: {},
    edgeTypes: {},
    materialTypes: {}
  },
  emits: ["type-add", "type-update", "type-remove", "seed", "collapse", "close"],
  setup(e, { emit: t }) {
    const n = t, o = ["panel", "badge", "both"], r = ["graph", "node", "edge"];
    function a(s, c, u) {
      n("type-update", { kind: s, id: c, patch: u });
    }
    function i(s, c) {
      const u = Array.isArray(s.targets) ? s.targets : [], d = u.includes(c) ? u.filter((f) => f !== c) : [...u, c];
      a("material", s.id, { targets: d });
    }
    function l(s, c) {
      return !s.targets || Array.isArray(s.targets) && s.targets.includes(c);
    }
    return (s, c) => (A(), H("div", VE, [
      D("div", HE, [
        c[6] || (c[6] = D("span", { class: "kg-panel-title" }, "Types", -1)),
        D("div", FE, [
          D("button", {
            class: "kg-mini kg-mini--wide",
            title: "Seed default types",
            onClick: c[0] || (c[0] = (u) => n("seed"))
          }, "Seed"),
          D("button", {
            class: "kg-x kg-x--chev",
            title: "Hide inspector",
            "aria-label": "Hide inspector",
            onClick: c[1] || (c[1] = (u) => n("collapse"))
          }, "»"),
          D("button", {
            class: "kg-x",
            title: "Close",
            "aria-label": "Close schema editor",
            onClick: c[2] || (c[2] = (u) => n("close"))
          }, "×")
        ])
      ]),
      D("div", GE, [
        D("div", YE, [
          c[7] || (c[7] = D("span", null, "Node types", -1)),
          D("button", {
            class: "kg-mini",
            "aria-label": "Add node type",
            onClick: c[3] || (c[3] = (u) => n("type-add", "node"))
          }, "+")
        ]),
        (A(!0), H(we, null, Ne(e.nodeTypes, (u) => (A(), H("div", {
          key: u.id,
          class: "kg-type-row"
        }, [
          D("input", {
            class: "kg-input kg-small",
            value: u.title || u.id,
            onChange: (d) => a("node", u.id, { title: d.target.value })
          }, null, 40, UE),
          D("select", {
            class: "kg-input kg-small kg-theme-select",
            "aria-label": `${u.title || u.id} color`,
            value: String(u.color || "var(--p-primary-color)"),
            onChange: (d) => a("node", u.id, { color: d.target.value })
          }, [
            (A(!0), H(we, null, Ne(te(dr), (d) => (A(), H("option", {
              key: d.value,
              value: d.value
            }, he(d.label), 9, XE))), 128))
          ], 40, qE),
          D("button", {
            class: "kg-mini kg-danger",
            "aria-label": `Remove node type ${u.title || u.id}`,
            onClick: (d) => n("type-remove", { kind: "node", id: u.id })
          }, "×", 8, WE)
        ]))), 128))
      ]),
      D("div", KE, [
        D("div", jE, [
          c[8] || (c[8] = D("span", null, "Edge types", -1)),
          D("button", {
            class: "kg-mini",
            "aria-label": "Add edge type",
            onClick: c[4] || (c[4] = (u) => n("type-add", "edge"))
          }, "+")
        ]),
        (A(!0), H(we, null, Ne(e.edgeTypes, (u) => (A(), H("div", {
          key: u.id,
          class: "kg-type-row"
        }, [
          D("input", {
            class: "kg-input kg-small",
            value: u.title || u.id,
            onChange: (d) => a("edge", u.id, { title: d.target.value })
          }, null, 40, ZE),
          D("select", {
            class: "kg-input kg-small kg-theme-select",
            "aria-label": `${u.title || u.id} color`,
            value: String(u.color || u.stroke || "var(--p-text-muted-color)"),
            onChange: (d) => a("edge", u.id, { color: d.target.value, stroke: d.target.value })
          }, [
            (A(!0), H(we, null, Ne(te(dr), (d) => (A(), H("option", {
              key: d.value,
              value: d.value
            }, he(d.label), 9, QE))), 128))
          ], 40, JE),
          D("label", e$, [
            D("input", {
              type: "checkbox",
              checked: u.animated === !0,
              onChange: (d) => a("edge", u.id, { animated: d.target.checked })
            }, null, 40, t$),
            c[9] || (c[9] = bt("anim", -1))
          ]),
          D("button", {
            class: "kg-mini kg-danger",
            "aria-label": `Remove edge type ${u.title || u.id}`,
            onClick: (d) => n("type-remove", { kind: "edge", id: u.id })
          }, "×", 8, n$)
        ]))), 128))
      ]),
      D("div", o$, [
        D("div", r$, [
          c[10] || (c[10] = D("span", null, "Material types", -1)),
          D("button", {
            class: "kg-mini",
            "aria-label": "Add material type",
            onClick: c[5] || (c[5] = (u) => n("type-add", "material"))
          }, "+")
        ]),
        (A(!0), H(we, null, Ne(e.materialTypes, (u) => (A(), H("div", {
          key: u.id,
          class: "kg-type-row kg-type-row--mat"
        }, [
          D("div", i$, [
            D("input", {
              class: "kg-input kg-small",
              value: u.title || u.id,
              onChange: (d) => a("material", u.id, { title: d.target.value })
            }, null, 40, a$),
            D("select", {
              class: "kg-input kg-small",
              value: String(u.display || "panel"),
              onChange: (d) => a("material", u.id, { display: d.target.value })
            }, [
              (A(), H(we, null, Ne(o, (d) => D("option", {
                key: d,
                value: d
              }, he(d), 9, s$)), 64))
            ], 40, l$),
            D("button", {
              class: "kg-mini kg-danger",
              "aria-label": `Remove material type ${u.title || u.id}`,
              onClick: (d) => n("type-remove", { kind: "material", id: u.id })
            }, "×", 8, u$)
          ]),
          D("div", c$, [
            (A(), H(we, null, Ne(r, (d) => D("label", {
              key: d,
              class: "kg-anim-lbl"
            }, [
              D("input", {
                type: "checkbox",
                checked: l(u, d),
                onChange: (f) => i(u, d)
              }, null, 40, d$),
              bt(he(d), 1)
            ])), 64))
          ])
        ]))), 128))
      ])
    ]));
  }
}), h$ = 12;
function Bn(e) {
  return e.trim().toLowerCase();
}
function p$(e, t, n) {
  const o = Bn(e.name || "");
  return o.startsWith(t) ? 0 : o.split(/\s+/).some((r) => r.startsWith(t)) ? 1 : o.includes(t) ? 2 : (e.tags || []).some((r) => Bn(r).includes(t)) ? 3 : Bn(n).includes(t) || Bn(e.type || "").includes(t) ? 4 : null;
}
function g$(e, t, n) {
  const o = Bn(t);
  if (!o) return [];
  const r = [];
  for (const a of e) {
    const i = String(n.get(a.type)?.title || a.type || ""), l = p$(a, o, i);
    l !== null && r.push({ node: a, score: l });
  }
  return r.sort((a, i) => a.score - i.score || (a.node.name || "").localeCompare(i.node.name || "")), r.slice(0, h$);
}
function Sd(e, t) {
  const n = [];
  let o = e.get(t)?.parent_id;
  const r = /* @__PURE__ */ new Set();
  for (; o && !r.has(o); )
    r.add(o), n.unshift(o), o = e.get(o)?.parent_id;
  return n;
}
function v$(e, t) {
  return Sd(e, t).map((n) => e.get(n)?.name || n).join(" / ");
}
const m$ = { class: "kg-search" }, y$ = {
  key: 0,
  class: "kg-search-menu"
}, b$ = ["onMousedown", "onMousemove"], w$ = ["title"], _$ = ["title"], k$ = {
  key: 0,
  class: "kg-search-none"
}, x$ = /* @__PURE__ */ $e({
  __name: "GraphSearch",
  props: {
    nodes: {},
    nodeById: {},
    typeDefs: {}
  },
  emits: ["pick"],
  setup(e, { expose: t, emit: n }) {
    const o = e, r = n, a = ue(null), i = ue(""), l = ue(!1), s = ue(0), c = ne(() => g$(o.nodes, i.value, o.typeDefs)), u = ne(() => l.value && i.value.trim().length > 0);
    function d(m) {
      return String(m.properties?.accent || o.typeDefs.get(m.type)?.color || "var(--p-primary-color)");
    }
    function f(m) {
      return v$(o.nodeById, m.id);
    }
    function h(m) {
      r("pick", m), i.value = "", a.value?.blur();
    }
    function b(m) {
      if (m.key === "ArrowDown")
        m.preventDefault(), s.value = Math.min(s.value + 1, c.value.length - 1);
      else if (m.key === "ArrowUp")
        m.preventDefault(), s.value = Math.max(s.value - 1, 0);
      else if (m.key === "Enter") {
        m.preventDefault();
        const p = c.value[s.value];
        p && h(p.node.id);
      } else m.key === "Escape" ? (m.stopPropagation(), i.value = "", a.value?.blur()) : s.value = 0;
    }
    function k(m = "") {
      i.value = m, s.value = 0, Ze(() => {
        a.value?.focus(), a.value?.setSelectionRange(m.length, m.length);
      });
    }
    return t({ focus: k }), (m, p) => (A(), H("div", m$, [
      jt(D("input", {
        ref_key: "input",
        ref: a,
        "onUpdate:modelValue": p[0] || (p[0] = (v) => i.value = v),
        class: "kg-search-input",
        type: "text",
        placeholder: "Find node…  /",
        spellcheck: "false",
        onFocus: p[1] || (p[1] = (v) => l.value = !0),
        onBlur: p[2] || (p[2] = (v) => l.value = !1),
        onKeydown: b
      }, null, 544), [
        [dn, i.value]
      ]),
      u.value ? (A(), H("div", y$, [
        (A(!0), H(we, null, Ne(c.value, (v, g) => (A(), H("button", {
          key: v.node.id,
          class: Ce(["kg-search-item", { active: g === s.value }]),
          onMousedown: qe((x) => h(v.node.id), ["prevent"]),
          onMousemove: (x) => s.value = g
        }, [
          D("span", {
            class: "kg-tree-dot",
            style: Re({ background: d(v.node) })
          }, null, 4),
          D("span", {
            class: "kg-search-name",
            title: v.node.name
          }, he(v.node.name), 9, w$),
          f(v.node) ? (A(), H("span", {
            key: 0,
            class: "kg-search-crumb",
            title: f(v.node)
          }, he(f(v.node)), 9, _$)) : ce("", !0)
        ], 42, b$))), 128)),
        c.value.length ? ce("", !0) : (A(), H("div", k$, "No matches"))
      ])) : ce("", !0)
    ]));
  }
}), E$ = ["onClick"], $$ = /* @__PURE__ */ $e({
  __name: "ContextMenu",
  props: {
    x: {},
    y: {},
    items: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = e, o = ue(null), r = ue(null), a = ue({ left: "0px", top: "0px", visibility: "hidden" });
    function i() {
      const c = o.value?.getBoundingClientRect(), u = r.value?.getBoundingClientRect();
      if (!c || !u) return;
      const d = Math.max(0, Math.min(n.x - c.left, c.width - u.width)), f = Math.max(0, Math.min(n.y - c.top, c.height - u.height));
      a.value = { left: `${d}px`, top: `${f}px`, visibility: "visible" };
    }
    Ee(() => [n.x, n.y], () => {
      Ze(i);
    }), st(() => {
      Ze(i), window.addEventListener("resize", i);
    }), lo(() => window.removeEventListener("resize", i));
    const l = t;
    function s(c) {
      c.action(), l("close");
    }
    return (c, u) => (A(), H("div", {
      ref_key: "layer",
      ref: o,
      class: "kg-ctx-overlay",
      onClick: u[2] || (u[2] = (d) => l("close")),
      onContextmenu: u[3] || (u[3] = qe((d) => l("close"), ["prevent"]))
    }, [
      D("div", {
        ref_key: "panel",
        ref: r,
        class: "kg-ctx",
        style: Re(a.value),
        onClick: u[0] || (u[0] = qe(() => {
        }, ["stop"])),
        onContextmenu: u[1] || (u[1] = qe(() => {
        }, ["prevent", "stop"]))
      }, [
        (A(!0), H(we, null, Ne(e.items, (d, f) => (A(), H("button", {
          key: f,
          class: Ce(["kg-ctx-item", { "kg-ctx-danger": d.danger }]),
          onClick: (h) => s(d)
        }, he(d.label), 11, E$))), 128))
      ], 36)
    ], 544));
  }
});
function S$(e) {
  const t = [];
  if (e.viewRoot && t.push({ label: "← Go up", action: e.navigateUp }), e.nodeTypes.length)
    for (const n of e.nodeTypes) t.push({ label: `Add ${n.title || n.id}`, action: () => e.addNode(n.id) });
  else
    t.push({ label: "Add node", action: () => e.addNode() });
  return t;
}
function N$(e) {
  const t = [];
  if (e.nodeTypes.length)
    for (const n of e.nodeTypes) t.push({ label: `Add ${n.title || n.id}`, action: () => e.addConnected(n.id) });
  else
    t.push({ label: "Add node", action: () => e.addConnected() });
  return t;
}
function C$(e, t, n) {
  for (let o = n.length - 1; o >= 0; o--) {
    const r = n[o];
    if (r.id !== e && !(!r.width || !r.height) && t.x >= r.x && t.x <= r.x + r.width && t.y >= r.y && t.y <= r.y + r.height)
      return r.id;
  }
  return null;
}
function vu(e) {
  return [e.x, e.x + e.width / 2, e.x + e.width];
}
function mu(e) {
  return [e.y, e.y + e.height / 2, e.y + e.height];
}
function yu(e, t) {
  return e === 1 == (t === 1);
}
function bu(e, t, n = 6) {
  let o = null, r = null;
  for (const s of t) {
    if (s.id === e.id || !s.width || !s.height) continue;
    const c = vu(s), u = vu(e);
    for (let h = 0; h < c.length; h++)
      for (let b = 0; b < u.length; b++) {
        if (!yu(h, b)) continue;
        const k = c[h] - u[b];
        Math.abs(k) <= n && (!o || Math.abs(k) < Math.abs(o.delta)) && (o = { delta: k, at: c[h], other: s });
      }
    const d = mu(s), f = mu(e);
    for (let h = 0; h < d.length; h++)
      for (let b = 0; b < f.length; b++) {
        if (!yu(h, b)) continue;
        const k = d[h] - f[b];
        Math.abs(k) <= n && (!r || Math.abs(k) < Math.abs(r.delta)) && (r = { delta: k, at: d[h], other: s });
      }
  }
  const a = e.x + (o ? o.delta : 0), i = e.y + (r ? r.delta : 0), l = [];
  return o && l.push({
    axis: "x",
    at: o.at,
    from: Math.min(i, o.other.y),
    to: Math.max(i + e.height, o.other.y + o.other.height)
  }), r && l.push({
    axis: "y",
    at: r.at,
    from: Math.min(a, r.other.x),
    to: Math.max(a + e.width, r.other.x + r.other.width)
  }), { x: a, y: i, guides: l };
}
function M$(e, t) {
  if (e.length < 2) return [];
  const n = Math.min(...e.map((s) => s.x)), o = Math.max(...e.map((s) => s.x + s.width)), r = Math.min(...e.map((s) => s.y)), a = Math.max(...e.map((s) => s.y + s.height)), i = (n + o) / 2, l = (r + a) / 2;
  return e.map((s) => {
    let c = s.x, u = s.y;
    return t === "left" ? c = n : t === "right" ? c = o - s.width : t === "center-h" ? c = Math.round(i - s.width / 2) : t === "top" ? u = r : t === "bottom" ? u = a - s.height : t === "center-v" && (u = Math.round(l - s.height / 2)), { id: s.id, x: c, y: u };
  });
}
function T$(e, t) {
  if (e.length < 3) return [];
  const n = [...e].sort((u, d) => t === "h" ? u.x - d.x : u.y - d.y), o = n[0], r = n[n.length - 1], a = n.reduce((u, d) => u + (t === "h" ? d.width : d.height), 0), l = ((t === "h" ? r.x + r.width - o.x : r.y + r.height - o.y) - a) / (n.length - 1), s = [];
  let c = t === "h" ? o.x : o.y;
  for (const u of n)
    s.push({ id: u.id, x: t === "h" ? Math.round(c) : u.x, y: t === "v" ? Math.round(c) : u.y }), c += (t === "h" ? u.width : u.height) + l;
  return s;
}
function I$(e, t, n = { x: 32, y: 32 }) {
  const o = /* @__PURE__ */ new Map(), r = e.nodes.map((i) => {
    const l = t();
    return o.set(i.id, l), { ...i, id: l, x: i.x + n.x, y: i.y + n.y };
  }), a = e.edges.filter((i) => o.has(i.source_id) && o.has(i.target_id)).map((i) => ({ ...i, source_id: o.get(i.source_id), target_id: o.get(i.target_id) }));
  return { nodes: r, edges: a };
}
const Le = {
  NODE_ADDED: "chestor.graph.events:node.added",
  NODE_UPDATED: "chestor.graph.events:node.updated",
  NODE_REMOVED: "chestor.graph.events:node.removed",
  EDGE_ADDED: "chestor.graph.events:edge.added",
  EDGE_UPDATED: "chestor.graph.events:edge.updated",
  EDGE_REMOVED: "chestor.graph.events:edge.removed",
  MATERIAL_ATTACHED: "chestor.graph.events:material.attached",
  MATERIAL_UPDATED: "chestor.graph.events:material.updated",
  MATERIAL_DETACHED: "chestor.graph.events:material.detached",
  NODE_TYPE_REGISTERED: "chestor.graph.events:node-type.registered",
  NODE_TYPE_UPDATED: "chestor.graph.events:node-type.updated",
  NODE_TYPE_REMOVED: "chestor.graph.events:node-type.removed",
  EDGE_TYPE_REGISTERED: "chestor.graph.events:edge-type.registered",
  EDGE_TYPE_UPDATED: "chestor.graph.events:edge-type.updated",
  EDGE_TYPE_REMOVED: "chestor.graph.events:edge-type.removed",
  MATERIAL_TYPE_REGISTERED: "chestor.graph.events:material-type.registered",
  MATERIAL_TYPE_UPDATED: "chestor.graph.events:material-type.updated",
  MATERIAL_TYPE_REMOVED: "chestor.graph.events:material-type.removed",
  LAYOUT_POSITION_SET: "chestor.graph.events:layout.position-set"
}, D$ = "chestor.graph:state";
function A$(e, t) {
  return `kickside.thread.${e}.projection.${t}`;
}
function P$(e) {
  return `kickside.thread.${e}`;
}
const O$ = [250, 750, 1500, 3e3];
function R$(e, t, n) {
  const o = n.delays ?? O$, r = n.setTimer ?? setTimeout, a = n.clearTimer ?? ((h) => clearTimeout(h));
  let i = !0, l = 0, s = null;
  function c() {
    s !== null && (a(s), s = null);
  }
  function u() {
    l += 1, c(), n.refresh();
  }
  function d() {
    const h = ++l, b = n.fingerprint();
    c();
    const k = async (m) => {
      await n.refresh(), !(!i || h !== l) && n.fingerprint() === b && (m >= o.length || (s = r(() => {
        s = null, k(m + 1);
      }, o[m])));
    };
    k(0);
  }
  const f = [];
  try {
    f.push(n.subscribe(A$(e, t), u)), f.push(n.subscribe(P$(e), d));
  } catch (h) {
    i = !1, c();
    for (const b of f)
      try {
        b();
      } catch {
      }
    throw h;
  }
  return () => {
    i = !1, l += 1, c();
    const h = [];
    for (const b of f)
      try {
        b();
      } catch (k) {
        h.push(k);
      }
    if (h.length) throw new AggregateError(h, "Couldn’t close live updates.");
  };
}
function z$(e, t, n) {
  for (const o of t) {
    if (o.type !== Le.LAYOUT_POSITION_SET) continue;
    const r = String(o.body.node_id || ""), a = Number(o.body.x), i = Number(o.body.y);
    !r || !Number.isFinite(a) || !Number.isFinite(i) || e.set(r, {
      revision: n,
      position: {
        x: a,
        y: i,
        ...Number.isFinite(Number(o.body.width)) ? { width: Number(o.body.width) } : {},
        ...Number.isFinite(Number(o.body.height)) ? { height: Number(o.body.height) } : {}
      }
    });
  }
}
function B$(e, t) {
  for (const [n, o] of e)
    o.revision === t && e.delete(n);
}
function Nd(e, t = /* @__PURE__ */ new Set()) {
  for (const n of e || [])
    t.add(n.id), Nd(n.children || [], t);
  return t;
}
function L$(e, t) {
  return e?.x === t.x && e?.y === t.y;
}
function V$(e, t, n) {
  if (!t.size) return e;
  const o = Nd(e.nodes || []), r = { ...e.layout?.positions || {} };
  for (const [a, i] of t) {
    if (!o.has(a)) {
      t.delete(a), delete r[a];
      continue;
    }
    if (n && L$(r[a], i.position)) {
      t.delete(a);
      continue;
    }
    r[a] = i.position;
  }
  return { ...e, layout: { ...e.layout || {}, positions: r } };
}
function Kt() {
  const e = globalThis.crypto;
  return e && typeof e.randomUUID == "function" ? e.randomUUID() : `id-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
function Ao(e) {
  const t = { id: e.id || Kt(), type: e.type, name: e.name };
  return e.parentId && (t.parent_id = e.parentId), e.properties && (t.properties = e.properties), e.tags && (t.tags = e.tags), { type: Le.NODE_ADDED, body: t };
}
function Ki(e, t) {
  return { type: Le.NODE_UPDATED, body: { id: e, ...t } };
}
function H$(e, t) {
  return { type: Le.NODE_UPDATED, body: { id: e, parent_id: t || "" } };
}
function F$(e) {
  return { type: Le.NODE_REMOVED, body: { id: e } };
}
function cn(e) {
  const t = { id: e.id || Kt(), type: e.type, source_id: e.sourceId, target_id: e.targetId };
  return e.label && (t.label = e.label), e.properties && (t.properties = e.properties), { type: Le.EDGE_ADDED, body: t };
}
function Sa(e, t) {
  return { type: Le.EDGE_UPDATED, body: { id: e, ...t } };
}
function G$(e) {
  const t = { ...e.properties || {} }, n = t.sourceHandle, o = t.targetHandle;
  return o !== void 0 ? t.sourceHandle = o : delete t.sourceHandle, n !== void 0 ? t.targetHandle = n : delete t.targetHandle, Sa(e.id, { source_id: e.target_id, target_id: e.source_id, properties: t });
}
function Y$(e) {
  return { type: Le.EDGE_REMOVED, body: { id: e } };
}
function Gt(e, t, n, o, r) {
  const a = { node_id: e, x: Math.round(t), y: Math.round(n) };
  return Number.isFinite(o) && o && (a.width = Math.round(o)), Number.isFinite(r) && r && (a.height = Math.round(r)), { type: Le.LAYOUT_POSITION_SET, body: a };
}
function wu(e) {
  return {
    type: Le.MATERIAL_ATTACHED,
    body: {
      id: e.id || Kt(),
      target_type: e.targetType,
      target_id: e.targetId,
      kind: e.kind,
      title: e.title ?? "Material",
      source: e.source || { type: "inline" },
      meta: e.meta || {}
    }
  };
}
function U$(e, t) {
  return { type: Le.MATERIAL_UPDATED, body: { id: e, ...t } };
}
function q$(e) {
  return { type: Le.MATERIAL_DETACHED, body: { id: e } };
}
const X$ = {
  node: Le.NODE_TYPE_REGISTERED,
  edge: Le.EDGE_TYPE_REGISTERED,
  material: Le.MATERIAL_TYPE_REGISTERED
}, W$ = {
  node: Le.NODE_TYPE_UPDATED,
  edge: Le.EDGE_TYPE_UPDATED,
  material: Le.MATERIAL_TYPE_UPDATED
}, K$ = {
  node: Le.NODE_TYPE_REMOVED,
  edge: Le.EDGE_TYPE_REMOVED,
  material: Le.MATERIAL_TYPE_REMOVED
};
function Po(e, t) {
  return { type: X$[e], body: t };
}
function j$(e, t, n) {
  return { type: W$[e], body: { id: t, ...n } };
}
function Z$(e, t) {
  return { type: K$[e], body: { id: t } };
}
function J$(e, t) {
  const n = new Set(e);
  if (!n.size) return [];
  const o = /* @__PURE__ */ new Map();
  for (const l of t)
    if (n.has(l.source_id)) {
      const s = o.get(l.source_id) || [];
      s.push(l), o.set(l.source_id, s);
    }
  const r = new Set(t.map((l) => `${l.source_id}→${l.target_id}`)), a = [], i = /* @__PURE__ */ new Set();
  for (const l of t) {
    if (n.has(l.source_id) || !n.has(l.target_id)) continue;
    const s = /* @__PURE__ */ new Set([l.target_id]), c = [l.target_id];
    for (; c.length; ) {
      const u = c.shift();
      for (const d of o.get(u) || []) {
        if (n.has(d.target_id)) {
          s.has(d.target_id) || (s.add(d.target_id), c.push(d.target_id));
          continue;
        }
        const f = `${l.source_id}→${d.target_id}`;
        l.source_id !== d.target_id && (r.has(f) || i.has(f) || (i.add(f), a.push({ source_id: l.source_id, target_id: d.target_id, type: d.type })));
      }
    }
  }
  return a;
}
const Q$ = /* @__PURE__ */ new Set(["INPUT", "TEXTAREA", "SELECT"]);
function el(e) {
  const t = e?.tagName;
  return typeof t == "string" && Q$.has(t.toUpperCase());
}
function e2(e) {
  if (el(e.target)) return null;
  const t = !!(e.ctrlKey || e.metaKey);
  return t && (e.key === "z" || e.key === "Z") ? e.shiftKey ? "redo" : "undo" : t && (e.key === "y" || e.key === "Y") ? "redo" : t && (e.key === "d" || e.key === "D") ? "duplicate" : t && (e.key === "c" || e.key === "C") ? "copy" : t && (e.key === "v" || e.key === "V") ? "paste" : e.shiftKey && !t && e.key === "!" ? "fit" : e.shiftKey && !t && e.key === "@" ? "zoom-selection" : e.shiftKey && !t && e.key === "1" ? "fit" : e.shiftKey && !t && e.key === "2" ? "zoom-selection" : e.key === "Delete" || e.key === "Backspace" ? "delete" : e.key === "Escape" ? "escape" : null;
}
function t2(e, t) {
  return el(e.target) || e.ctrlKey || e.metaKey || e.altKey ? null : e.key === "/" ? "search" : e.key.length === 1 && e.key !== " " ? t ? "rename" : "search" : (e.key === "Enter" || e.key === "F2") && t ? "rename" : null;
}
const n2 = { class: "kg-top" }, o2 = { class: "kg-breadcrumbs" }, r2 = ["title", "aria-label"], i2 = ["title", "onClick"], a2 = {
  key: 0,
  class: "kg-actions"
}, l2 = ["value"], s2 = ["disabled"], u2 = ["disabled"], c2 = ["title", "aria-label"], d2 = { class: "kg-count" }, f2 = {
  key: 0,
  class: "kg-error"
}, h2 = { class: "kg-body" }, p2 = {
  key: 0,
  class: "kg-tree"
}, g2 = { class: "kg-tree-head" }, v2 = { class: "kg-muted" }, m2 = { class: "kg-tree-list" }, y2 = ["onClick", "onKeydown", "onDblclick"], b2 = ["aria-label", "onClick"], w2 = {
  key: 1,
  class: "kg-twist",
  "aria-hidden": "true"
}, _2 = ["title"], k2 = {
  key: 2,
  class: "kg-tree-count"
}, x2 = {
  key: 0,
  class: "kg-tree-empty"
}, E2 = { class: "kg-canvas" }, $2 = {
  key: 0,
  class: "kg-guides",
  "aria-hidden": "true"
}, S2 = {
  key: 1,
  class: "kg-empty"
}, N2 = {
  key: 2,
  class: "kg-hint"
}, C2 = {
  key: 2,
  class: "kg-panel"
}, M2 = {
  key: 2,
  class: "kg-panel-inner"
}, T2 = { class: "kg-panel-head" }, I2 = { class: "kg-agg-note" }, D2 = { class: "kg-agg-list" }, A2 = ["title", "onClick"], P2 = { class: "kg-agg-ends" }, O2 = { class: "kg-agg-type" }, R2 = {
  key: 4,
  class: "kg-panel-inner"
}, z2 = { class: "kg-panel-head" }, B2 = { class: "kg-stats" }, L2 = { class: "kg-section-head" }, V2 = {
  key: 0,
  class: "kg-materials"
}, H2 = {
  key: 0,
  class: "kg-empty-line"
}, F2 = /* @__PURE__ */ $e({
  __name: "GraphApp",
  setup(e) {
    const t = gf(), n = ne(() => t.value?.entryId || ""), o = ne(() => (t.value?.mode || "preview") === "full"), r = ne(() => o.value && !t.value?.readOnly && a.value !== null), a = ue(null), i = ue(Za([])), l = ue([]), s = ue([]), c = ue(!0), u = ue(""), d = ue(null), f = ue(null), h = ue(null), b = ue(/* @__PURE__ */ new Set()), k = ue(/* @__PURE__ */ new Set()), m = ue(!0), p = ue(!0), v = ue(!1), g = ue([]), x = ue("TB"), O = ue(null), G = ue(!1), X = ue(null), N = ue(null), T = ue(!1);
    let I;
    function B() {
      m.value = !m.value, T.value && m.value && (p.value = !1);
    }
    Ee([d, f, v], () => {
      T.value && (d.value || f.value || v.value) && (m.value = !1);
    });
    const M = /* @__PURE__ */ new Map();
    let J = 0, y = 0, R = Promise.resolve();
    const S = ue(null);
    function U(E, $) {
      r.value && l.value.find((z) => z.id === E)?.type === "graphNode" && (S.value = { id: E, seed: $ });
    }
    function Y() {
      S.value = null, N.value?.focus();
    }
    It(fd, {
      state: S,
      commit: (E, $) => {
        const z = $.trim(), Z = i.value.nodeById.get(E)?.name;
        z && z !== Z && Oe([Ki(E, { name: z })]), Y();
      },
      close: Y
    }), Ee(d, (E) => {
      S.value && S.value.id !== E && (S.value = null);
    });
    const j = { graphNode: Zt(G_), boundary: Zt(U_), portalNode: Zt(j_) }, W = `graph-${n.value || "entry"}-${t.value?.mode || "preview"}`, { fitView: Q, getSelectedNodes: oe, setCenter: L, viewport: q, screenToFlowCoordinate: F, getNodes: K, onNodesInitialized: ee } = ze(W), le = () => `/api/v1/workspace/graphs/${encodeURIComponent(n.value)}`;
    function ye(E) {
      const $ = E, z = $?.response?.data?.error ?? $?.data?.error;
      return typeof z == "string" && z ? z : E instanceof Error && E.message && !/^request failed/i.test(E.message) && !/status code/i.test(E.message) ? E.message : "";
    }
    function ve(E, $) {
      const z = ye(E);
      return z ? /nothing to undo/i.test(z) ? "Nothing to undo." : /nothing to redo/i.test(z) ? "Nothing to redo." : z : $;
    }
    const _e = ne(() => g.value.length ? g.value[g.value.length - 1] : void 0), re = ne(() => d.value && i.value.nodeById.get(d.value) || null), se = ne(() => f.value && (a.value?.edges || []).find((E) => E.id === f.value) || null), P = ne(() => a.value?.schema.node_types || []), w = ne(() => a.value?.schema.edge_types || []), _ = ne(() => a.value?.schema.material_types || []), C = ne(() => Gn(P.value));
    ne(() => Gn(w.value));
    const V = ne(() => [...P.value].sort((E, $) => (E.title || E.id).localeCompare($.title || $.id))), ie = ne(() => a.value?.materials || []), ae = ue(/* @__PURE__ */ new Set());
    Ee(() => ie.value.length, (E, $) => {
      if (E > ($ ?? 0)) {
        const z = ie.value[ie.value.length - 1];
        z && (ae.value = /* @__PURE__ */ new Set([...ae.value, z.id]));
      }
    });
    function me(E) {
      const $ = new Set(ae.value);
      $.has(E) ? $.delete(E) : $.add(E), ae.value = $;
    }
    const pe = ne(() => ({
      nodes: l.value.filter((E) => E.type === "graphNode").length,
      edges: s.value.length
    })), be = ne(() => !!(re.value && (i.value.childrenByParent.get(re.value.id) || []).length)), ke = ne(() => {
      const E = [];
      function $(z, Z) {
        for (const ge of i.value.childrenByParent.get(z) || []) {
          const xe = i.value.childrenByParent.get(ge.id) || [], Be = k.value.has(ge.id);
          E.push({ node: ge, depth: Z, childCount: xe.length, expanded: Be }), Be && $(ge.id, Z + 1);
        }
      }
      return $("", 0), E;
    }), Se = ne(() => g.value.map((E) => ({ id: E, name: i.value.nodeById.get(E)?.name || E })));
    function nt(E) {
      return String(C.value.get(E)?.color || "var(--p-primary-color)");
    }
    function Ye() {
      return P.value[0]?.id || "note";
    }
    function xn() {
      return w.value[0]?.id || "relates-to";
    }
    function Cr(E) {
      return _.value.find(($) => !$.targets || $.targets.includes(E))?.id || "note";
    }
    let an = !1;
    ee(() => {
      an && (an = !1, yo());
    });
    function En(E = !1) {
      if (!a.value) return;
      const $ = Wk(a.value, b.value, _e.value);
      i.value = $.flat, l.value = $.flowNodes, s.value = $.flowEdges, E && (an = !0, l.value.length || (an = !1));
    }
    function Mr(E, $ = !1, z = {}) {
      const Z = a.value?.seq;
      if (z.committed === !0 && typeof E.seq == "number" && typeof Z == "number" && E.seq < Z)
        return !1;
      const ge = V$(E, M, z.committed === !0);
      return a.value = {
        ...ge,
        nodes: ge.nodes || [],
        edges: ge.edges || [],
        materials: ge.materials || [],
        schema: {
          node_types: ge.schema?.node_types || [],
          edge_types: ge.schema?.edge_types || [],
          material_types: ge.schema?.material_types || []
        },
        layout: { positions: ge.layout?.positions || {}, viewport: ge.layout?.viewport },
        settings: ge.settings || {},
        can_undo: ge.can_undo === !0,
        can_redo: ge.can_redo === !0
      }, z.preserveCanvas || En($), !0;
    }
    async function Tr(E = !1, $ = !1) {
      if (!n.value) {
        u.value = "entry id required", c.value = !1;
        return;
      }
      const z = ++y;
      try {
        const { data: Z } = await zo.get(le());
        if (!Z.success) throw new Error(Z.error || "failed to load graph");
        if (z !== y) return;
        Mr(Z.graph, E, { committed: $ }), u.value = "";
      } catch (Z) {
        if (z !== y) return;
        u.value = ve(Z, "Couldn’t load the graph.");
      } finally {
        z === y && (c.value = !1);
      }
    }
    function tl(E) {
      const $ = R.then(E);
      return R = $.then(
        () => {
        },
        (z) => {
          u.value = ve(z, "Couldn’t save the change.");
        }
      ), $;
    }
    async function Cd(E, $ = !1, z = {}) {
      if (!E.length) return !1;
      try {
        const { data: Z } = await zo.post(`${le()}/apply`, { commands: E });
        if (!Z.success) throw new Error(Z.error || "apply failed");
        return y += 1, Mr(Z.graph, $, { preserveCanvas: z.preserveCanvas }), u.value = "", !0;
      } catch (Z) {
        return z.layoutRevision !== void 0 && (B$(M, z.layoutRevision), await Tr(!1)), u.value = ve(Z, "Couldn’t save the change."), !1;
      }
    }
    function Oe(E, $ = !1, z = {}) {
      return !r.value || !E.length ? Promise.resolve(!1) : tl(() => Cd(E, $, z));
    }
    async function Md(E) {
      if (a.value && !(E === "undo" && !a.value.can_undo) && !(E === "redo" && !a.value.can_redo))
        try {
          const { data: $ } = await zo.post(`${le()}/${E}`, {});
          if (!$.success) throw new Error($.error || `${E} failed`);
          M.clear(), y += 1, Mr($.graph), u.value = "";
        } catch ($) {
          u.value = ve($, E === "undo" ? "Nothing to undo." : "Nothing to redo.");
        }
    }
    function po(E) {
      return r.value ? tl(() => Md(E)) : Promise.resolve();
    }
    function Td(E) {
      return re.value ? Oe([Ki(re.value.id, E)]) : Promise.resolve(!1);
    }
    function Id(E) {
      se.value && Oe([Sa(se.value.id, E)]);
    }
    function Dd() {
      se.value && Oe([G$(se.value)]);
    }
    function $n(E = Ye(), $ = _e.value, z) {
      const Z = Kt(), ge = [Ao({ id: Z, type: E, name: "New node", parentId: $ })];
      return z && ge.push(Gt(Z, Math.round(z.x), Math.round(z.y))), Oe(ge), d.value = Z, f.value = null, v.value = !1, p.value = !0, Z;
    }
    const nl = ue(null);
    function Ad() {
      const E = oe.value.length ? oe.value : d.value ? K.value.filter((ge) => ge.id === d.value) : [];
      if (!E.length) return;
      const $ = new Set(E.map((ge) => String(ge.id))), z = E.flatMap((ge) => {
        const xe = i.value.nodeById.get(String(ge.id));
        return xe ? [{ id: xe.id, type: xe.type, name: xe.name, properties: xe.properties, tags: xe.tags, x: ge.position.x, y: ge.position.y }] : [];
      }), Z = (a.value?.edges || []).filter((ge) => $.has(ge.source_id) && $.has(ge.target_id)).map((ge) => ({ type: ge.type, source_id: ge.source_id, target_id: ge.target_id, label: ge.label, properties: ge.properties }));
      nl.value = { nodes: z, edges: Z };
    }
    function Pd() {
      const E = nl.value;
      if (!E || !E.nodes.length) return;
      const $ = I$(E, Kt), z = [];
      for (const Z of $.nodes)
        z.push(Ao({ id: Z.id, type: Z.type, name: Z.name, parentId: _e.value, properties: Z.properties, tags: Z.tags })), z.push(Gt(Z.id, Math.round(Z.x), Math.round(Z.y)));
      for (const Z of $.edges) z.push(cn({ type: Z.type, sourceId: Z.source_id, targetId: Z.target_id, label: Z.label, properties: Z.properties }));
      Oe(z), $.nodes.length === 1 && (d.value = $.nodes[0].id);
    }
    function Od(E) {
      const $ = oe.value.filter((Z) => Z.dimensions?.width).map(Sn), z = M$($, E);
      z.length && Oe(z.map((Z) => Gt(Z.id, Z.x, Z.y)));
    }
    function ol(E) {
      const $ = oe.value.filter((Z) => Z.dimensions?.width).map(Sn), z = T$($, E);
      z.length && Oe(z.map((Z) => Gt(Z.id, Z.x, Z.y)));
    }
    function Rd() {
      const E = d.value ? i.value.nodeById.get(d.value) : null;
      if (!E) return;
      const $ = Kt(), z = K.value.find((xe) => xe.id === E.id), Z = z ? z.position : { x: 0, y: 0 }, ge = [
        Ao({ id: $, type: E.type, name: E.name, parentId: E.parent_id ?? void 0, properties: E.properties, tags: E.tags }),
        Gt($, Math.round(Z.x + 32), Math.round(Z.y + 32))
      ];
      for (const xe of a.value?.edges || [])
        xe.target_id === E.id && ge.push(cn({ type: xe.type, sourceId: xe.source_id, targetId: $, label: xe.label, properties: xe.properties }));
      Oe(ge), d.value = $;
    }
    function zd(E) {
      const $ = Kt();
      Oe([Ao({ id: $, type: Ye(), name: "New child", parentId: E })]);
    }
    function go(E) {
      if (E = E.filter((Z) => !Lk(Z)), !E.length) return;
      const $ = a.value?.edges || [], z = J$(E, $.map((Z) => ({ id: String(Z.id), type: String(Z.type), source_id: String(Z.source_id), target_id: String(Z.target_id) })));
      Oe([
        ...z.map((Z) => cn({ type: Z.type, sourceId: Z.source_id, targetId: Z.target_id })),
        ...E.map((Z) => F$(Z))
      ]);
    }
    function Ir() {
      const E = oe.value;
      if (E.length > 1) {
        d.value = null, go(E.map(($) => String($.id)));
        return;
      }
      if (se.value) {
        const $ = se.value.id;
        f.value = null, Oe([Y$($)]);
      } else if (re.value) {
        const $ = re.value.id;
        d.value = null, go([$]);
      }
    }
    function vo(E, $) {
      Oe(E.map((z) => H$(z, $)));
    }
    let Dr = null, Ar = !1;
    function Bd(E) {
      r.value && (G.value = !0, Ar = !1, Dr = E?.nodeId ?? null);
    }
    function Ld(E) {
      if (!r.value || !E.source || !E.target || E.source === E.target) return;
      Ar = !0;
      const $ = {};
      E.sourceHandle && ($.sourceHandle = E.sourceHandle), E.targetHandle && ($.targetHandle = E.targetHandle), Oe([cn({ type: xn(), sourceId: E.source, targetId: E.target, properties: $ })]);
    }
    function Vd(E) {
      G.value = !1;
      const $ = Dr;
      if (Dr = null, Ar || !$ || !(E instanceof MouseEvent)) return;
      const z = F({ x: E.clientX, y: E.clientY }), Z = K.value.map((Be) => ({
        id: Be.id,
        x: Be.computedPosition?.x ?? Be.position.x,
        y: Be.computedPosition?.y ?? Be.position.y,
        width: Be.dimensions?.width ?? 0,
        height: Be.dimensions?.height ?? 0
      })), ge = C$($, z, Z);
      if (ge) {
        Oe([cn({ type: xn(), sourceId: $, targetId: ge, properties: {} })]);
        return;
      }
      const xe = N$({
        nodeTypes: V.value,
        addConnected: (Be) => {
          const kt = $n(Be ?? Ye(), _e.value, z);
          Oe([cn({ type: xn(), sourceId: $, targetId: kt, properties: {} })]);
        }
      });
      ll = Date.now() + 300, O.value = { x: E.clientX, y: E.clientY, items: xe };
    }
    function Hd(E, $) {
      const z = i.value.nodeById.get(E);
      z && Oe([Ki(E, { properties: { ...z.properties || {}, width: $ } })]);
    }
    It(dd, Hd);
    const mo = ue([]);
    function Sn(E) {
      return { id: String(E.id), x: E.position.x, y: E.position.y, width: Number(E.dimensions?.width || 0), height: Number(E.dimensions?.height || 0) };
    }
    function rl(E) {
      return K.value.filter(($) => $.id !== E && $.dimensions?.width).map(Sn);
    }
    function Fd(E) {
      const $ = !(E.nodes?.length > 1), z = E.event;
      if (!$ || z?.ctrlKey) {
        mo.value = [];
        return;
      }
      mo.value = bu(Sn(E.node), rl(String(E.node.id)), 6).guides;
    }
    function Gd(E) {
      if (!r.value) return;
      mo.value = [];
      const $ = E.nodes?.length ? E.nodes : [E.node], z = E.event;
      if ($.length === 1 && $[0] && !z?.ctrlKey) {
        const xe = bu(Sn($[0]), rl(String($[0].id)), 6);
        $[0].position = { x: xe.x, y: xe.y };
      }
      const Z = $.filter(Boolean).map((xe) => Gt(
        String(xe.id),
        xe.position.x,
        xe.position.y,
        Number(xe.dimensions?.width || 0) || void 0,
        Number(xe.dimensions?.height || 0) || void 0
      )), ge = ++J;
      z$(M, Z, ge), Oe(Z, !1, { layoutRevision: ge, preserveCanvas: !0 });
    }
    function Pr(E, $, z) {
      Oe([wu({ targetType: E, targetId: z, kind: $ })]);
    }
    function il(E, $, z) {
      Oe([wu({ targetType: E, targetId: z, kind: $, title: "Component ref", source: { type: "component" } })]);
    }
    function Or(E) {
      Oe([U$(E.id, E.patch)]);
    }
    function Rr(E) {
      Oe([q$(E)]);
    }
    function Yd(E) {
      const z = { id: `${E}-${Math.floor(Math.random() * 1e4)}`, title: E === "node" ? "Node" : E === "edge" ? "Relation" : "Note" };
      E === "node" && (z.color = "var(--p-primary-color)"), E === "edge" && (z.color = "var(--p-text-muted-color)", z.stroke = "var(--p-text-muted-color)"), E === "material" && (z.targets = ["graph", "node", "edge"], z.display = "panel"), Oe([Po(E, z)]);
    }
    function Ud(E) {
      Oe([j$(E.kind, E.id, E.patch)]);
    }
    function qd(E) {
      Oe([Z$(E.kind, E.id)]);
    }
    function Xd() {
      const E = [], $ = [
        ["note", "Note", "var(--p-text-muted-color)"],
        ["idea", "Idea", "color-mix(in srgb, var(--p-primary-color) 85%, var(--p-text-color))"],
        ["topic", "Topic", "color-mix(in srgb, var(--p-primary-color) 70%, var(--p-text-color))"],
        ["task", "Task", "var(--p-primary-color)"],
        ["question", "Question", "color-mix(in srgb, var(--p-primary-color) 40%, var(--p-text-color))"],
        ["decision", "Decision", "color-mix(in srgb, var(--p-primary-color) 45%, var(--p-text-color))"],
        ["person", "Person", "color-mix(in srgb, var(--p-primary-color) 55%, var(--p-text-color))"],
        ["resource", "Resource", "color-mix(in srgb, var(--p-primary-color) 65%, var(--p-text-color))"],
        ["goal", "Goal", "color-mix(in srgb, var(--p-primary-color) 90%, var(--p-text-color))"]
      ];
      for (const [ge, xe, Be] of $) E.push(Po("node", { id: ge, title: xe, color: Be }));
      const z = [
        ["relates-to", "Relates To", "var(--p-text-muted-color)", !1],
        ["leads-to", "Leads To", "color-mix(in srgb, var(--p-primary-color) 70%, var(--p-text-color))", !1],
        ["depends-on", "Depends On", "color-mix(in srgb, var(--p-primary-color) 85%, var(--p-text-color))", !1],
        ["supports", "Supports", "var(--p-primary-color)", !1],
        ["blocks", "Blocks", "color-mix(in srgb, var(--p-primary-color) 60%, var(--p-text-color))", !1],
        ["part-of", "Part Of", "color-mix(in srgb, var(--p-primary-color) 55%, var(--p-text-color))", !1]
      ];
      for (const [ge, xe, Be, kt] of z) E.push(Po("edge", { id: ge, title: xe, color: Be, stroke: Be, animated: kt }));
      const Z = [
        ["note", "Note", "panel"],
        ["reference", "Reference", "badge"],
        ["constraint", "Constraint", "badge"],
        ["metric", "Metric", "badge"]
      ];
      for (const [ge, xe, Be] of Z) E.push(Po("material", { id: ge, title: xe, display: Be, targets: ["graph", "node", "edge"] }));
      Oe(E);
    }
    function Wd(E) {
      const $ = E.node.data?.portalTarget;
      if ($) {
        ln($);
        return;
      }
      d.value = E.node.id, f.value = null, h.value = null, v.value = !1, p.value = !0;
    }
    function Kd(E) {
      const $ = E.edge.data;
      if ($?.aggregated) {
        h.value = { label: E.edge.label || "", count: $.count || ($.members?.length ?? 0), members: $.members || [] }, f.value = null, d.value = null, v.value = !1, p.value = !0;
        return;
      }
      h.value = null, f.value = E.edge.id, d.value = null, v.value = !1, p.value = !0;
    }
    const al = ne(() => {
      const E = q.value;
      return mo.value.map(($) => $.axis === "x" ? { key: `x${$.at}`, left: $.at * E.zoom + E.x, top: $.from * E.zoom + E.y, length: ($.to - $.from) * E.zoom, vertical: !0 } : { key: `y${$.at}`, left: $.from * E.zoom + E.x, top: $.at * E.zoom + E.y, length: ($.to - $.from) * E.zoom, vertical: !1 });
    });
    let ll = 0;
    function jd() {
      d.value = null, f.value = null, h.value = null, Date.now() >= ll && (O.value = null);
    }
    function Zd(E) {
      const $ = E.node.data?.portalTarget;
      if ($) {
        ln($);
        return;
      }
      (i.value.childrenByParent.get(E.node.id) || []).length ? Nn(E.node.id) : U(E.node.id, null);
    }
    function Jd(E) {
      if (E.edge.data?.aggregated) {
        const ge = [E.edge.source, E.edge.target].find((Be) => String(Be).startsWith("portal:"));
        if (ge) {
          ln(String(ge).slice(7));
          return;
        }
        const xe = [E.edge.source, E.edge.target].find((Be) => (i.value.childrenByParent.get(String(Be)) || []).length);
        xe && Nn(String(xe));
        return;
      }
      const $ = (a.value?.edges || []).find((ge) => ge.id === E.edge.id);
      if (!$) return;
      const z = String($.properties?.routing || "default"), Z = Xo[(Xo.indexOf(z) + 1) % Xo.length];
      Oe([Sa($.id, { properties: { ...$.properties || {}, routing: Z } })]);
    }
    function sl(E) {
      const $ = new Set(b.value);
      $.has(E) ? $.delete(E) : $.add(E), b.value = $, En();
    }
    function Qd(E) {
      const $ = new Set(k.value);
      $.has(E) ? $.delete(E) : $.add(E), k.value = $;
    }
    function Nn(E) {
      const $ = g.value.indexOf(E);
      g.value = $ >= 0 ? g.value.slice(0, $ + 1) : [...g.value, E], b.value = /* @__PURE__ */ new Set(), d.value = null, f.value = null, h.value = null, En(!0);
    }
    function zr(E) {
      g.value = E < 0 ? [] : g.value.slice(0, E + 1), b.value = /* @__PURE__ */ new Set(), d.value = null, f.value = null, h.value = null, En(!0);
    }
    function ul() {
      g.value.length && zr(g.value.length - 2);
    }
    function ln(E) {
      const $ = Sd(i.value.nodeById, E);
      !l.value.some((Z) => Z.id === E) && JSON.stringify($) !== JSON.stringify(g.value) && (g.value = $, b.value = /* @__PURE__ */ new Set(), En()), d.value = E, f.value = null, v.value = !1, p.value = !0, Ze(async () => {
        const Z = l.value.find((kt) => kt.id === E);
        if (!Z) return;
        const ge = Number(Z.dimensions?.width || Z.data?.width || 210), xe = Number(Z.dimensions?.height || 104), Be = Math.max(q.value.zoom || 1, 0.85);
        try {
          await L(Z.position.x + ge / 2, Z.position.y + xe / 2, { zoom: Be, duration: 250 });
        } catch (kt) {
          u.value = ve(kt, "Couldn’t center this node. Try Fit view.");
        }
      });
    }
    function Br(E) {
      const $ = E instanceof MouseEvent ? E : E.touches[0];
      return { x: $.clientX, y: $.clientY };
    }
    function ef(E) {
      if (!r.value || (E.event.preventDefault(), !a.value)) return;
      const $ = E.node.id, z = E.node.data?.portalTarget;
      if (z) {
        const { x: dt, y: Vr } = Br(E.event);
        O.value = { x: dt, y: Vr, items: [{ label: "Open real node", action: () => ln(z) }] };
        return;
      }
      const Z = [], ge = oe.value, xe = ge.length > 1 ? ge.map((dt) => String(dt.id)) : null;
      if (xe) {
        const dt = [
          ["Align left", "left"],
          ["Align centers", "center-h"],
          ["Align right", "right"],
          ["Align top", "top"],
          ["Align middles", "center-v"],
          ["Align bottom", "bottom"]
        ];
        for (const [Cn, df] of dt) Z.push({ label: Cn, action: () => Od(df) });
        xe.length > 2 && (Z.push({ label: "Distribute horizontally", action: () => ol("h") }), Z.push({ label: "Distribute vertically", action: () => ol("v") }));
        for (const Cn of i.value.childrenByParent.get(_e.value || "") || [])
          xe.includes(Cn.id) || Z.push({ label: `Move into "${Cn.name}"`, action: () => vo(xe, Cn.id) });
        _e.value && Z.push({ label: "Move to root", action: () => vo(xe, null) }), Z.push({ label: `Delete ${xe.length} nodes`, danger: !0, action: () => {
          d.value = null, go(xe);
        } });
        const { x: Vr, y: cf } = Br(E.event);
        O.value = { x: Vr, y: cf, items: Z };
        return;
      }
      (i.value.childrenByParent.get($) || []).length > 0 && (Z.push({ label: "Drill into", action: () => Nn($) }), Z.push({ label: b.value.has($) ? "Collapse" : "Expand as boundary", action: () => sl($) })), Z.push({ label: "Add child", action: () => zd($) });
      const kt = (i.value.childrenByParent.get(_e.value || "") || []).filter((dt) => dt.id !== $);
      for (const dt of kt.slice(0, 8)) Z.push({ label: `Move into "${dt.name}"`, action: () => vo([$], dt.id) });
      i.value.nodeById.get($)?.parent_id && Z.push({ label: "Move to root", action: () => vo([$], null) }), Z.push({ label: "Delete", danger: !0, action: () => {
        d.value = null, go([$]);
      } });
      const { x: sf, y: uf } = Br(E.event);
      O.value = { x: sf, y: uf, items: Z };
    }
    function tf(E) {
      if (!a.value || !r.value) return;
      const $ = F({ x: E.clientX, y: E.clientY }), z = $n(Ye(), _e.value, $);
      U(z, null);
    }
    function nf(E) {
      if (!r.value || (E.preventDefault(), !a.value)) return;
      const $ = F({ x: E.clientX, y: E.clientY }), z = S$({
        viewRoot: _e.value,
        nodeTypes: V.value,
        navigateUp: () => ul(),
        addNode: (Z) => $n(Z ?? Ye(), _e.value, $)
      });
      O.value = { x: E.clientX, y: E.clientY, items: z };
    }
    async function cl() {
      if (!r.value || !a.value) return;
      const E = Kk(a.value, x.value, _e.value), $ = Object.entries(E).map(([z, Z]) => Gt(z, Z.x, Z.y));
      $.length && await Oe($, !0);
    }
    function of() {
      x.value = x.value === "TB" ? "LR" : "TB", cl();
    }
    async function yo(E = { padding: 0.16, duration: 200 }) {
      try {
        await Q(E);
      } catch ($) {
        u.value = ve($, "Couldn’t fit the graph. Try Fit view again.");
      }
    }
    function Je(E) {
      E.preventDefault(), E.stopPropagation();
    }
    function rf(E) {
      if (!o.value) return;
      if (el(E.target)) {
        if (E.key === "Escape") {
          const Z = E.target;
          typeof Z.blur == "function" && Z.blur(), Je(E);
        }
        return;
      }
      const $ = t2({ key: E.key, ctrlKey: E.ctrlKey, metaKey: E.metaKey, altKey: E.altKey, target: E.target }, !!d.value);
      if ($ === "rename" && r.value && d.value) {
        Je(E), U(d.value, E.key.length === 1 ? E.key : null);
        return;
      }
      if ($ === "search") {
        Je(E), X.value?.focus(E.key === "/" ? "" : E.key);
        return;
      }
      const z = e2({ key: E.key, ctrlKey: E.ctrlKey, metaKey: E.metaKey, shiftKey: E.shiftKey, target: E.target });
      !r.value && ["delete", "undo", "redo", "duplicate", "paste"].includes(z || "") || (z === "delete" ? (Je(E), Ir()) : z === "undo" ? (Je(E), po("undo")) : z === "redo" ? (Je(E), po("redo")) : z === "duplicate" ? (Je(E), Rd()) : z === "copy" ? Ad() : z === "paste" ? (Je(E), Pd()) : z === "fit" ? (Je(E), yo()) : z === "zoom-selection" ? d.value && (Je(E), yo({ nodes: [d.value], padding: 0.4, duration: 200, maxZoom: 1.2 })) : z === "escape" && (O.value ? (Je(E), O.value = null) : d.value || f.value ? (Je(E), d.value = null, f.value = null) : _e.value && (Je(E), ul())));
    }
    function af(E) {
      const $ = E.target.value;
      $ && ($n($), E.target.value = "");
    }
    function lf() {
      v.value = !v.value, v.value && (p.value = !0);
    }
    let Lr = [];
    return st(async () => {
      I = new ResizeObserver(([$]) => {
        if (!$) return;
        const z = $.contentRect.width <= 900;
        z && !T.value && (m.value = !1, p.value = !1), T.value = z;
      }), N.value && I.observe(N.value), await Tr(!0);
      const E = a.value?.thread_id;
      if (E)
        try {
          Lr.push(R$(E, D$, {
            subscribe: If,
            refresh: () => Tr(!1, !0),
            fingerprint: () => a.value ? JSON.stringify(a.value) : ""
          }));
        } catch {
          u.value = "Live updates are unavailable. Reload to read the latest graph.";
        }
    }), lo(() => {
      I?.disconnect();
      const E = [];
      for (const $ of Lr)
        try {
          $();
        } catch (z) {
          E.push(z);
        }
      if (Lr = [], E.length) throw new AggregateError(E, "Couldn’t close live updates.");
    }), (E, $) => (A(), H("div", {
      ref_key: "rootEl",
      ref: N,
      class: Ce(["kg", { "kg--preview": !o.value, "kg-connecting": G.value }]),
      tabindex: "0",
      onKeydown: rf
    }, [
      D("div", n2, [
        D("div", o2, [
          o.value ? (A(), H("button", {
            key: 0,
            class: "kg-icon-btn",
            title: m.value ? "Hide structure" : "Show structure",
            "aria-label": m.value ? "Hide structure" : "Show structure",
            onClick: B
          }, [
            Ie(te(ot), {
              icon: "tabler:layout-sidebar",
              "aria-hidden": "true"
            })
          ], 8, r2)) : ce("", !0),
          D("button", {
            class: Ce(["kg-crumb", { active: !Se.value.length }]),
            onClick: $[0] || ($[0] = (z) => zr(-1))
          }, "Graph", 2),
          (A(!0), H(we, null, Ne(Se.value, (z, Z) => (A(), H(we, {
            key: z.id
          }, [
            $[26] || ($[26] = D("span", { class: "kg-sep" }, "/", -1)),
            D("button", {
              class: Ce(["kg-crumb", { active: Z === Se.value.length - 1 }]),
              title: z.name,
              onClick: (ge) => zr(Z)
            }, he(z.name), 11, i2)
          ], 64))), 128))
        ]),
        o.value ? (A(), H("div", a2, [
          Ie(x$, {
            ref_key: "searchRef",
            ref: X,
            nodes: i.value.nodes,
            "node-by-id": i.value.nodeById,
            "type-defs": C.value,
            onPick: ln
          }, null, 8, ["nodes", "node-by-id", "type-defs"]),
          $[28] || ($[28] = D("span", { class: "kg-vsep" }, null, -1)),
          r.value ? (A(), H("select", {
            key: 0,
            class: "kg-sel",
            onChange: af
          }, [
            $[27] || ($[27] = D("option", {
              value: "",
              disabled: "",
              selected: ""
            }, "+ Node", -1)),
            (A(!0), H(we, null, Ne(V.value, (z) => (A(), H("option", {
              key: z.id,
              value: z.id
            }, he(z.title || z.id), 9, l2))), 128))
          ], 32)) : ce("", !0),
          $[29] || ($[29] = D("span", { class: "kg-vsep" }, null, -1)),
          r.value ? (A(), H("button", {
            key: 1,
            class: "kg-icon-btn",
            disabled: !a.value?.can_undo,
            title: "Undo",
            "aria-label": "Undo",
            onClick: $[1] || ($[1] = (z) => po("undo"))
          }, [
            Ie(te(ot), {
              icon: "tabler:arrow-back-up",
              "aria-hidden": "true"
            })
          ], 8, s2)) : ce("", !0),
          r.value ? (A(), H("button", {
            key: 2,
            class: "kg-icon-btn",
            disabled: !a.value?.can_redo,
            title: "Redo",
            "aria-label": "Redo",
            onClick: $[2] || ($[2] = (z) => po("redo"))
          }, [
            Ie(te(ot), {
              icon: "tabler:arrow-forward-up",
              "aria-hidden": "true"
            })
          ], 8, u2)) : ce("", !0),
          $[30] || ($[30] = D("span", { class: "kg-vsep" }, null, -1)),
          D("button", {
            class: "kg-icon-btn",
            title: "Fit view",
            "aria-label": "Fit view",
            onClick: $[3] || ($[3] = (z) => yo())
          }, [
            Ie(te(ot), {
              icon: "tabler:arrows-maximize",
              "aria-hidden": "true"
            })
          ]),
          r.value ? (A(), H("button", {
            key: 3,
            class: "kg-icon-btn",
            title: "Arrange nodes",
            "aria-label": "Auto layout",
            onClick: cl
          }, [
            Ie(te(ot), {
              icon: "tabler:layout-distribute-horizontal",
              "aria-hidden": "true"
            })
          ])) : ce("", !0),
          r.value ? (A(), H("button", {
            key: 4,
            class: "kg-icon-btn",
            title: x.value === "TB" ? "Top→Bottom" : "Left→Right",
            "aria-label": x.value === "TB" ? "Use left-to-right layout" : "Use top-to-bottom layout",
            onClick: of
          }, [
            Ie(te(ot), {
              icon: x.value === "TB" ? "tabler:arrows-vertical" : "tabler:arrows-horizontal",
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ], 8, c2)) : ce("", !0),
          $[31] || ($[31] = D("span", { class: "kg-vsep" }, null, -1)),
          r.value ? (A(), H("button", {
            key: 5,
            class: Ce(["kg-btn kg-btn--ghost", { active: v.value }]),
            onClick: lf
          }, "Types", 2)) : ce("", !0),
          D("span", d2, he(pe.value.nodes) + " nodes · " + he(pe.value.edges) + " edges", 1)
        ])) : ce("", !0)
      ]),
      u.value ? (A(), H("div", f2, [
        D("span", null, he(u.value), 1),
        D("button", {
          class: "kg-error-x",
          title: "Dismiss",
          "aria-label": "Dismiss error",
          onClick: $[4] || ($[4] = (z) => u.value = "")
        }, "×")
      ])) : ce("", !0),
      D("div", h2, [
        o.value && m.value ? (A(), H("aside", p2, [
          D("div", g2, [
            $[32] || ($[32] = D("span", null, "Structure", -1)),
            D("span", v2, he(i.value.nodes.length), 1)
          ]),
          D("div", m2, [
            (A(!0), H(we, null, Ne(ke.value, (z) => (A(), H("div", {
              key: z.node.id,
              class: Ce(["kg-tree-row", { active: d.value === z.node.id }]),
              role: "button",
              tabindex: "0",
              style: Re({ paddingLeft: `${8 + z.depth * 12}px` }),
              onClick: (Z) => {
                d.value = z.node.id, f.value = null, v.value = !1, p.value = !0;
              },
              onKeydown: [
                Qe((Z) => {
                  d.value = z.node.id, f.value = null, v.value = !1, p.value = !0;
                }, ["enter"]),
                Qe(qe((Z) => {
                  d.value = z.node.id, f.value = null, v.value = !1, p.value = !0;
                }, ["prevent"]), ["space"])
              ],
              onDblclick: (Z) => Nn(z.node.id)
            }, [
              z.childCount ? (A(), H("button", {
                key: 0,
                class: "kg-twist",
                "aria-label": z.expanded ? `Collapse ${z.node.name}` : `Expand ${z.node.name}`,
                onClick: qe((Z) => Qd(z.node.id), ["stop"])
              }, he(z.expanded ? "▾" : "▸"), 9, b2)) : (A(), H("span", w2)),
              D("span", {
                class: "kg-tree-dot",
                style: Re({ background: nt(z.node.type) })
              }, null, 4),
              D("span", {
                class: "kg-tree-name",
                title: z.node.name
              }, he(z.node.name), 9, _2),
              z.childCount ? (A(), H("span", k2, he(z.childCount), 1)) : ce("", !0)
            ], 46, y2))), 128)),
            ke.value.length ? ce("", !0) : (A(), H("div", x2, "No nodes"))
          ])
        ])) : ce("", !0),
        D("main", E2, [
          Ie(te(db), {
            id: W,
            nodes: l.value,
            "onUpdate:nodes": $[5] || ($[5] = (z) => l.value = z),
            edges: s.value,
            "onUpdate:edges": $[6] || ($[6] = (z) => s.value = z),
            "node-types": j,
            "nodes-draggable": r.value,
            "nodes-connectable": r.value,
            "elements-selectable": o.value,
            "selection-key-code": "Shift",
            "multi-selection-key-code": "Shift",
            "delete-key-code": null,
            "zoom-on-double-click": !1,
            "snap-to-grid": !0,
            "snap-grid": [10, 10],
            "min-zoom": 0.1,
            "max-zoom": 2.5,
            "connection-radius": 40,
            class: Ce(["kg-flow", { "kg-connect-live": G.value }]),
            onPaneDoubleClick: tf,
            onConnectStart: Bd,
            onConnectEnd: Vd,
            onNodeClick: Wd,
            onNodeDoubleClick: Zd,
            onEdgeClick: Kd,
            onEdgeDoubleClick: Jd,
            onPaneClick: jd,
            onConnect: Ld,
            onNodeDrag: Fd,
            onNodeDragStop: Gd,
            onNodeContextMenu: ef,
            onPaneContextMenu: nf
          }, {
            default: Ue(() => [
              Ie(te(bb), {
                pattern: "dots",
                gap: 22,
                size: 1,
                "pattern-color": "color-mix(in srgb, var(--kg-muted) 30%, transparent)"
              }),
              o.value ? (A(), Te(te(jb), {
                key: 0,
                position: "bottom-left",
                "show-interactive": !1
              }, {
                "icon-zoom-in": Ue(() => [
                  Ie(te(ot), {
                    icon: "tabler:plus",
                    "aria-hidden": "true"
                  }),
                  $[33] || ($[33] = D("span", { class: "kg-sr" }, "Zoom in", -1))
                ]),
                "icon-zoom-out": Ue(() => [
                  Ie(te(ot), {
                    icon: "tabler:minus",
                    "aria-hidden": "true"
                  }),
                  $[34] || ($[34] = D("span", { class: "kg-sr" }, "Zoom out", -1))
                ]),
                "icon-fit-view": Ue(() => [
                  Ie(te(ot), {
                    icon: "tabler:maximize",
                    "aria-hidden": "true"
                  }),
                  $[35] || ($[35] = D("span", { class: "kg-sr" }, "Fit view", -1))
                ]),
                _: 1
              })) : ce("", !0),
              o.value ? (A(), Te(te(D_), {
                key: 1,
                position: "bottom-right",
                pannable: !0,
                zoomable: !0
              })) : ce("", !0)
            ]),
            _: 1
          }, 8, ["nodes", "edges", "nodes-draggable", "nodes-connectable", "elements-selectable", "class"]),
          al.value.length ? (A(), H("div", $2, [
            (A(!0), H(we, null, Ne(al.value, (z) => (A(), H("div", {
              key: z.key,
              class: Ce(["kg-guide", { vertical: z.vertical }]),
              style: Re(z.vertical ? { left: z.left + "px", top: z.top + "px", height: z.length + "px" } : { left: z.left + "px", top: z.top + "px", width: z.length + "px" })
            }, null, 6))), 128))
          ])) : ce("", !0),
          a.value && !c.value && !u.value && !l.value.length ? (A(), H("div", S2, [
            Ie(Tu, {
              icon: "tabler:hierarchy-2",
              title: _e.value ? "No children here" : "Empty graph",
              cta: r.value ? "Add a node" : void 0,
              "cta-icon": "tabler:plus",
              onCta: $[7] || ($[7] = (z) => $n())
            }, null, 8, ["title", "cta"])
          ])) : ce("", !0),
          r.value ? (A(), H("span", N2, "Drag a port to connect · / to find")) : ce("", !0)
        ]),
        o.value && !p.value ? (A(), H("button", {
          key: 1,
          class: "kg-panel-rail",
          title: "Show inspector",
          "aria-label": "Show inspector",
          onClick: $[8] || ($[8] = (z) => p.value = !0)
        }, "‹")) : o.value ? (A(), H("aside", C2, [
          v.value ? (A(), Te(f$, {
            key: 0,
            "node-types": P.value,
            "edge-types": w.value,
            "material-types": _.value,
            onTypeAdd: Yd,
            onTypeUpdate: Ud,
            onTypeRemove: qd,
            onSeed: Xd,
            onCollapse: $[9] || ($[9] = (z) => p.value = !1),
            onClose: $[10] || ($[10] = (z) => v.value = !1)
          }, null, 8, ["node-types", "edge-types", "material-types"])) : re.value ? (A(), Te(uE, {
            key: 1,
            "read-only": !r.value,
            node: re.value,
            "node-types": P.value,
            "material-types": _.value,
            materials: re.value.materials || [],
            "has-children": be.value,
            expanded: b.value.has(re.value.id),
            "apply-update": Td,
            onDelete: Ir,
            onMaterialAdd: $[11] || ($[11] = (z) => re.value && Pr("node", z, re.value.id)),
            onComponentRefAdd: $[12] || ($[12] = (z) => re.value && il("node", z, re.value.id)),
            onMaterialUpdate: Or,
            onMaterialRemove: Rr,
            onDrill: $[13] || ($[13] = () => re.value && Nn(re.value.id)),
            onToggleExpand: $[14] || ($[14] = () => re.value && sl(re.value.id)),
            onCollapse: $[15] || ($[15] = (z) => p.value = !1),
            onClose: $[16] || ($[16] = (z) => d.value = null)
          }, null, 8, ["read-only", "node", "node-types", "material-types", "materials", "has-children", "expanded"])) : h.value ? (A(), H("div", M2, [
            D("div", T2, [
              $[36] || ($[36] = D("span", { class: "kg-kicker" }, "Virtual edge", -1)),
              D("button", {
                class: "kg-x kg-x--chev",
                title: "Hide inspector",
                "aria-label": "Hide inspector",
                onClick: $[17] || ($[17] = (z) => p.value = !1)
              }, "»"),
              D("button", {
                class: "kg-x",
                title: "Close",
                "aria-label": "Close",
                onClick: $[18] || ($[18] = (z) => h.value = null)
              }, "×")
            ]),
            D("div", I2, "Summarizes " + he(h.value.count) + " relation" + he(h.value.count === 1 ? "" : "s") + " hidden by the current layer. Double-click the edge to jump to where they live.", 1),
            $[38] || ($[38] = D("div", { class: "kg-section-head" }, [
              D("span", null, "Underlying relations")
            ], -1)),
            D("div", D2, [
              (A(!0), H(we, null, Ne(h.value.members, (z) => (A(), H("button", {
                key: z.id,
                class: "kg-agg-row",
                title: "Jump to " + z.source,
                onClick: (Z) => ln(z.sourceId)
              }, [
                D("span", P2, [
                  bt(he(z.source) + " ", 1),
                  $[37] || ($[37] = D("span", { class: "kg-agg-arrow" }, "→", -1)),
                  bt(" " + he(z.target), 1)
                ]),
                D("span", O2, he(z.label || z.type), 1)
              ], 8, A2))), 128))
            ])
          ])) : se.value ? (A(), Te(LE, {
            key: 3,
            "read-only": !r.value,
            edge: se.value,
            "edge-types": w.value,
            "material-types": _.value,
            materials: se.value.materials || [],
            "source-name": i.value.nodeById.get(se.value.source_id)?.name,
            "target-name": i.value.nodeById.get(se.value.target_id)?.name,
            onUpdate: Id,
            onReverse: Dd,
            onDelete: Ir,
            onMaterialAdd: $[19] || ($[19] = (z) => se.value && Pr("edge", z, se.value.id)),
            onComponentRefAdd: $[20] || ($[20] = (z) => se.value && il("edge", z, se.value.id)),
            onMaterialUpdate: Or,
            onMaterialRemove: Rr,
            onCollapse: $[21] || ($[21] = (z) => p.value = !1),
            onClose: $[22] || ($[22] = (z) => f.value = null)
          }, null, 8, ["read-only", "edge", "edge-types", "material-types", "materials", "source-name", "target-name"])) : (A(), H("div", R2, [
            D("div", z2, [
              $[39] || ($[39] = D("span", { class: "kg-panel-title" }, "Graph", -1)),
              D("button", {
                class: "kg-x kg-x--chev",
                title: "Hide inspector",
                "aria-label": "Hide inspector",
                onClick: $[23] || ($[23] = (z) => p.value = !1)
              }, "»")
            ]),
            D("div", B2, [
              D("span", null, he(pe.value.nodes) + " nodes", 1),
              D("span", null, he(pe.value.edges) + " edges", 1),
              D("span", null, he(ie.value.length) + " materials", 1)
            ]),
            D("div", L2, [
              $[40] || ($[40] = D("span", null, "Graph materials", -1)),
              r.value ? (A(), H("button", {
                key: 0,
                class: "kg-mini",
                "aria-label": "Add graph material",
                onClick: $[24] || ($[24] = (z) => Pr("graph", Cr("graph")))
              }, "+")) : ce("", !0)
            ]),
            r.value ? (A(), H("div", V2, [
              (A(!0), H(we, null, Ne(ie.value, (z) => (A(), Te(Qa, {
                key: z.id,
                material: z,
                "material-types": _.value,
                expanded: ae.value.has(z.id),
                onToggle: (Z) => me(z.id),
                onUpdate: (Z) => Or({ id: z.id, patch: Z }),
                onRemove: (Z) => Rr(z.id)
              }, null, 8, ["material", "material-types", "expanded", "onToggle", "onUpdate", "onRemove"]))), 128)),
              ie.value.length ? ce("", !0) : (A(), H("div", H2, "no graph materials"))
            ])) : ce("", !0)
          ]))
        ])) : ce("", !0)
      ]),
      O.value ? (A(), Te($$, {
        key: 1,
        x: O.value.x,
        y: O.value.y,
        items: O.value.items,
        onClose: $[25] || ($[25] = (z) => O.value = null)
      }, null, 8, ["x", "y", "items"])) : ce("", !0)
    ], 34));
  }
}), X2 = {
  rootComponent: F2,
  plugins: [vf]
};
export {
  X2 as mountConfig
};
//# sourceMappingURL=lazy-mount-B7xKneb1.js.map
