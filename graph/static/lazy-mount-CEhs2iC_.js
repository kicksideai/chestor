import { s as ff, B as _u, a as ku, b as hf, c as xu, f as Oo, R as pf, u as gf, P as vf } from "./wc-runtime-oXqTDx7X.js";
import { openBlock as D, createElementBlock as F, mergeProps as We, createElementVNode as I, renderSlot as Pe, createTextVNode as bt, toDisplayString as fe, resolveComponent as Wo, resolveDirective as mf, withDirectives as jt, createBlock as Me, resolveDynamicComponent as Lt, withCtx as Ue, createCommentVNode as se, normalizeClass as Ne, defineComponent as Ee, createVNode as Ie, unref as te, createSlots as yf, createPropsRestProxy as bf, toRef as De, ref as he, computed as oe, onMounted as lt, getCurrentScope as Eu, inject as Tt, effectScope as $u, watch as xe, provide as It, getCurrentInstance as kn, useSlots as Su, onUnmounted as wf, reactive as _f, onScopeDispose as Ro, nextTick as Ze, onBeforeMount as kf, shallowRef as St, Fragment as be, renderList as Se, normalizeStyle as Re, onBeforeUnmount as lo, isMemoSame as xf, toValue as Ce, isRef as Na, toRefs as Ef, customRef as $f, h as Ae, useAttrs as Ca, markRaw as Zt, readonly as Sf, watchEffect as Nf, normalizeProps as Cf, withModifiers as qe, vModelText as dn, withKeys as Qe, createStaticVNode as Mf } from "vue";
import { Icon as nt } from "@iconify/vue";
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
  return D(), F("svg", We({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Df(t[0] || (t[0] = [I("path", {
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
  return D(), F("span", We({
    class: e.cx("root"),
    "data-p": a.dataP
  }, e.ptmi("root")), [Pe(e.$slots, "default", {}, function() {
    return [bt(fe(e.value), 1)];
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
  var i = Wo("SpinnerIcon"), l = Wo("Badge"), u = mf("ripple");
  return e.asChild ? Pe(e.$slots, "default", {
    key: 1,
    class: Ne(e.cx("root")),
    a11yAttrs: a.a11yAttrs
  }) : jt((D(), Me(Lt(e.as), We({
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
          return [e.loadingIcon ? (D(), F("span", We({
            key: 0,
            class: [e.cx("loadingIcon"), e.cx("icon"), e.loadingIcon]
          }, e.ptm("loadingIcon")), null, 16)) : (D(), Me(i, We({
            key: 1,
            class: [e.cx("loadingIcon"), e.cx("icon")],
            spin: ""
          }, e.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : Pe(e.$slots, "icon", We({
          key: 1,
          class: [e.cx("icon")]
        }, e.ptm("icon")), function() {
          return [e.icon ? (D(), F("span", We({
            key: 0,
            class: [e.cx("icon"), e.icon, e.iconClass],
            "data-p": a.dataIconP
          }, e.ptm("icon")), null, 16, eh)) : se("", !0)];
        }), e.label ? (D(), F("span", We({
          key: 2,
          class: e.cx("label")
        }, e.ptm("label"), {
          "data-p": a.dataLabelP
        }), fe(e.label), 17, th)) : se("", !0), e.badge ? (D(), Me(l, {
          key: 3,
          value: e.badge,
          class: Ne(e.badgeClass),
          severity: e.badgeSeverity,
          unstyled: e.unstyled,
          pt: e.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : se("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[u]]);
}
Mu.render = nh;
const oh = ["role"], rh = { class: "kx-empty-title" }, ih = {
  key: 0,
  class: "kx-empty-sub"
}, Tu = /* @__PURE__ */ Ee({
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
    return (t, n) => (D(), F("div", {
      class: "kx-empty",
      role: e.tone === "error" ? "alert" : void 0
    }, [
      I("div", {
        class: Ne(["kx-empty-ico", e.tone])
      }, [
        Ie(te(nt), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      I("div", rh, fe(e.title), 1),
      e.hint || t.$slots.hint ? (D(), F("p", ih, [
        Pe(t.$slots, "hint", {}, () => [
          bt(fe(e.hint), 1)
        ])
      ])) : se("", !0),
      e.cta ? (D(), Me(te(Mu), {
        key: 1,
        label: e.cta,
        onClick: n[0] || (n[0] = (o) => t.$emit("cta"))
      }, yf({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: Ue(({ class: o }) => [
            Ie(te(nt), {
              icon: e.ctaIcon,
              class: Ne(o),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : se("", !0)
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
  const t = he(!0);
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
  return xe(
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
  } = n, { eventFilter: a, pause: i, resume: l, isActive: u } = fh(o);
  return { stop: hh(
    e,
    t,
    {
      ...r,
      eventFilter: a
    }
  ), pause: i, resume: l, isActive: u };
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
  function n(d, { flush: f = "sync", deep: h = !1, timeout: b, throwOnTimeout: w } = {}) {
    let m = null;
    const v = [new Promise((g) => {
      m = xe(
        e,
        (_) => {
          d(_) !== t && (m?.(), g(_));
        },
        {
          flush: f,
          deep: h,
          immediate: !0
        }
      );
    })];
    return b != null && v.push(
      fl(b, w).then(() => $t(e)).finally(() => m?.())
    ), Promise.race(v);
  }
  function o(d, f) {
    if (!Na(d))
      return n((_) => _ === d, f);
    const { flush: h = "sync", deep: b = !1, timeout: w, throwOnTimeout: m } = f ?? {};
    let p = null;
    const g = [new Promise((_) => {
      p = xe(
        [e, d],
        ([P, G]) => {
          t !== (P === G) && (p?.(), _(P));
        },
        {
          flush: h,
          deep: b,
          immediate: !0
        }
      );
    })];
    return w != null && g.push(
      fl(w, m).then(() => $t(e)).finally(() => (p?.(), $t(e)))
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
  function u(d, f) {
    return n((h) => {
      const b = Array.from(h);
      return b.includes(d) || b.includes($t(d));
    }, f);
  }
  function c(d) {
    return s(1, d);
  }
  function s(d = 1, f) {
    let h = -1;
    return n(() => (h += 1, h >= d), f);
  }
  return Array.isArray($t(e)) ? {
    toMatch: n,
    toContains: u,
    changed: c,
    changedTimes: s,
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
    changedTimes: s,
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
    a.forEach((s) => s()), a.length = 0;
  }, l = (s, d, f, h) => (s.addEventListener(d, f, h), () => s.removeEventListener(d, f, h)), u = xe(
    () => [gh(t), $t(r)],
    ([s, d]) => {
      if (i(), !s)
        return;
      const f = uh(d) ? { ...d } : d;
      a.push(
        ...n.flatMap((h) => o.map((b) => l(s, h, b, f)))
      );
    },
    { immediate: !0, flush: "post" }
  ), c = () => {
    u(), i();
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
  } = o, u = vh(t);
  return Au(r, a, (s) => {
    s.repeat && $t(l) || u(s) && n(s);
  }, i);
}
function mh(e) {
  return JSON.parse(JSON.stringify(e));
}
function Hr(e, t, n, o = {}) {
  var r, a, i;
  const {
    clone: l = !1,
    passive: u = !1,
    eventName: c,
    deep: s = !1,
    defaultValue: d,
    shouldEmit: f
  } = o, h = kn(), b = n || h?.emit || ((r = h?.$emit) == null ? void 0 : r.bind(h)) || ((i = (a = h?.proxy) == null ? void 0 : a.$emit) == null ? void 0 : i.bind(h?.proxy));
  let w = c;
  t || (t = "modelValue"), w = w || `update:${t.toString()}`;
  const m = (g) => l ? typeof l == "function" ? l(g) : mh(g) : g, p = () => lh(e[t]) ? m(e[t]) : d, v = (g) => {
    f ? f(g) && b(w, g) : b(w, g);
  };
  if (u) {
    const g = p(), _ = he(g);
    let P = !1;
    return xe(
      () => e[t],
      (G) => {
        P || (P = !0, _.value = m(G), Ze(() => P = !1));
      }
    ), xe(
      _,
      (G) => {
        !P && (G !== e[t] || s) && v(G);
      },
      { deep: s }
    ), _;
  } else
    return oe({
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
    for (var a = t[r], i = a.length, l = o[r] = new Array(i), u, c, s = 0; s < i; ++s)
      (u = a[s]) && (c = e.call(u, u.__data__, s, a)) && ("__data__" in u && (c.__data__ = u.__data__), l[s] = c);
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
    for (var i = t[a], l = i.length, u, c = 0; c < l; ++c)
      (u = i[c]) && (o.push(e.call(u, u.__data__, c, i)), r.push(u));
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
    for (var a = t[r], i = a.length, l = o[r] = [], u, c = 0; c < i; ++c)
      (u = a[c]) && e.call(u, u.__data__, c, a) && l.push(u);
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
  for (var i = 0, l, u = t.length, c = a.length; i < c; ++i)
    (l = t[i]) ? (l.__data__ = a[i], o[i] = l) : n[i] = new Ko(e, a[i]);
  for (; i < u; ++i)
    (l = t[i]) && (r[i] = l);
}
function Hh(e, t, n, o, r, a, i) {
  var l, u, c = /* @__PURE__ */ new Map(), s = t.length, d = a.length, f = new Array(s), h;
  for (l = 0; l < s; ++l)
    (u = t[l]) && (f[l] = h = i.call(u, u.__data__, l, t) + "", c.has(h) ? r[l] = u : c.set(h, u));
  for (l = 0; l < d; ++l)
    h = i.call(e, a[l], l, a) + "", (u = c.get(h)) ? (o[l] = u, u.__data__ = a[l], c.delete(h)) : n[l] = new Ko(e, a[l]);
  for (l = 0; l < s; ++l)
    (u = t[l]) && c.get(f[l]) === u && (r[l] = u);
}
function Fh(e) {
  return e.__data__;
}
function Gh(e, t) {
  if (!arguments.length)
    return Array.from(this, Fh);
  var n = t ? Hh : Vh, o = this._parents, r = this._groups;
  typeof e != "function" && (e = Lh(e));
  for (var a = r.length, i = new Array(a), l = new Array(a), u = new Array(a), c = 0; c < a; ++c) {
    var s = o[c], d = r[c], f = d.length, h = Yh(e.call(s, s && s.__data__, c, o)), b = h.length, w = l[c] = new Array(b), m = i[c] = new Array(b), p = u[c] = new Array(f);
    n(s, d, w, m, p, h, t);
    for (var v = 0, g = 0, _, P; v < b; ++v)
      if (_ = w[v]) {
        for (v >= g && (g = v + 1); !(P = m[g]) && ++g < b; )
          ;
        _._next = P || null;
      }
  }
  return i = new et(i, o), i._enter = l, i._exit = u, i;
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
  for (var t = e.selection ? e.selection() : e, n = this._groups, o = t._groups, r = n.length, a = o.length, i = Math.min(r, a), l = new Array(r), u = 0; u < i; ++u)
    for (var c = n[u], s = o[u], d = c.length, f = l[u] = new Array(d), h, b = 0; b < d; ++b)
      (h = c[b] || s[b]) && (f[b] = h);
  for (; u < r; ++u)
    l[u] = n[u];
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
    for (var i = n[a], l = i.length, u = r[a] = new Array(l), c, s = 0; s < l; ++s)
      (c = i[s]) && (u[s] = c);
    u.sort(t);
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
      for (var u = 0, c = l.length, s; u < c; ++u)
        for (r = 0, s = l[u]; r < a; ++r)
          if ((i = o[r]).type === s.type && i.name === s.name)
            return s.value;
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
function ot(e) {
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
  var t = e.document.documentElement, n = ot(e).on("dragstart.drag", fn, Wn);
  "onselectstart" in t ? n.on("selectstart.drag", fn, Wn) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function Xu(e, t) {
  var n = e.document.documentElement, o = ot(e).on("dragstart.drag", null);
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
  dx: u,
  dy: c,
  dispatch: s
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
    dx: { value: u, enumerable: !0, configurable: !0 },
    dy: { value: c, enumerable: !0, configurable: !0 },
    _: { value: s }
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
  var e = tg, t = ng, n = og, o = rg, r = {}, a = pr("start", "drag", "end"), i = 0, l, u, c, s, d = 0;
  function f(_) {
    _.on("mousedown.drag", h).filter(o).on("touchstart.drag", m).on("touchmove.drag", p, eg).on("touchend.drag touchcancel.drag", v).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function h(_, P) {
    if (!(s || !e.call(this, _, P))) {
      var G = g(this, t.call(this, _, P), _, P, "mouse");
      G && (ot(_.view).on("mousemove.drag", b, Wn).on("mouseup.drag", w, Wn), qu(_.view), Fr(_), c = !1, l = _.clientX, u = _.clientY, G("start", _));
    }
  }
  function b(_) {
    if (fn(_), !c) {
      var P = _.clientX - l, G = _.clientY - u;
      c = P * P + G * G > d;
    }
    r.mouse("drag", _);
  }
  function w(_) {
    ot(_.view).on("mousemove.drag mouseup.drag", null), Xu(_.view, c), fn(_), r.mouse("end", _);
  }
  function m(_, P) {
    if (e.call(this, _, P)) {
      var G = _.changedTouches, K = t.call(this, _, P), N = G.length, C, M;
      for (C = 0; C < N; ++C)
        (M = g(this, K, _, P, G[C].identifier, G[C])) && (Fr(_), M("start", _, G[C]));
    }
  }
  function p(_) {
    var P = _.changedTouches, G = P.length, K, N;
    for (K = 0; K < G; ++K)
      (N = r[P[K].identifier]) && (fn(_), N("drag", _, P[K]));
  }
  function v(_) {
    var P = _.changedTouches, G = P.length, K, N;
    for (s && clearTimeout(s), s = setTimeout(function() {
      s = null;
    }, 500), K = 0; K < G; ++K)
      (N = r[P[K].identifier]) && (Fr(_), N("end", _, P[K]));
  }
  function g(_, P, G, K, N, C) {
    var M = a.copy(), L = ht(C || G, P), S, Q, y;
    if ((y = n.call(_, new ea("beforestart", {
      sourceEvent: G,
      target: f,
      identifier: N,
      active: i,
      x: L[0],
      y: L[1],
      dx: 0,
      dy: 0,
      dispatch: M
    }), K)) != null)
      return S = y.x - L[0] || 0, Q = y.y - L[1] || 0, function O($, X, U) {
        var z = L, x;
        switch ($) {
          case "start":
            r[N] = O, x = i++;
            break;
          case "end":
            delete r[N], --i;
          case "drag":
            L = ht(U || X, P), x = i;
            break;
        }
        M.call(
          $,
          _,
          new ea($, {
            sourceEvent: X,
            subject: y,
            target: f,
            identifier: N,
            active: x,
            x: L[0] + S,
            y: L[1] + Q,
            dx: L[0] - z[0],
            dy: L[1] - z[1],
            dispatch: M
          }),
          K
        );
      };
  }
  return f.filter = function(_) {
    return arguments.length ? (e = typeof _ == "function" ? _ : bo(!!_), f) : e;
  }, f.container = function(_) {
    return arguments.length ? (t = typeof _ == "function" ? _ : bo(_), f) : t;
  }, f.subject = function(_) {
    return arguments.length ? (n = typeof _ == "function" ? _ : bo(_), f) : n;
  }, f.touchable = function(_) {
    return arguments.length ? (o = typeof _ == "function" ? _ : bo(!!_), f) : o;
  }, f.on = function() {
    var _ = a.on.apply(a, arguments);
    return _ === a ? f : _;
  }, f.clickDistance = function(_) {
    return arguments.length ? (d = (_ = +_) * _, f) : Math.sqrt(d);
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
  return o <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new rt(e, t, n, o);
}
function Ku(e) {
  if (e instanceof rt)
    return new rt(e.h, e.s, e.l, e.opacity);
  if (e instanceof uo || (e = tn(e)), !e)
    return new rt();
  if (e instanceof rt)
    return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, o = e.b / 255, r = Math.min(t, n, o), a = Math.max(t, n, o), i = NaN, l = a - r, u = (a + r) / 2;
  return l ? (t === a ? i = (n - o) / l + (n < o) * 6 : n === a ? i = (o - t) / l + 2 : i = (t - n) / l + 4, l /= u < 0.5 ? a + r : 2 - a - r, i *= 60) : l = u > 0 && u < 1 ? 0 : i, new rt(i, l, u, e.opacity);
}
function mg(e, t, n, o) {
  return arguments.length === 1 ? Ku(e) : new rt(e, t, n, o ?? 1);
}
function rt(e, t, n, o) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +o;
}
Ia(rt, mg, Wu(uo, {
  brighter(e) {
    return e = e == null ? jo : Math.pow(jo, e), new rt(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Kn : Math.pow(Kn, e), new rt(this.h, this.s, this.l * e, this.opacity);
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
    return new rt(xl(this.h), _o(this.s), _o(this.l), Zo(this.opacity));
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
    var i = n((r = ta(r)).r, (a = ta(a)).r), l = n(r.g, a.g), u = n(r.b, a.b), c = ju(r.opacity, a.opacity);
    return function(s) {
      return r.r = i(s), r.g = l(s), r.b = u(s), r.opacity = c(s), r + "";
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
  var n = na.lastIndex = Yr.lastIndex = 0, o, r, a, i = -1, l = [], u = [];
  for (e = e + "", t = t + ""; (o = na.exec(e)) && (r = Yr.exec(t)); )
    (a = r.index) > n && (a = t.slice(n, a), l[i] ? l[i] += a : l[++i] = a), (o = o[0]) === (r = r[0]) ? l[i] ? l[i] += r : l[++i] = r : (l[++i] = null, u.push({ i, x: pt(o, r) })), n = Yr.lastIndex;
  return n < t.length && (a = t.slice(n), l[i] ? l[i] += a : l[++i] = a), l.length < 2 ? u[0] ? Ng(u[0].x) : Sg(t) : (t = u.length, function(c) {
    for (var s = 0, d; s < t; ++s)
      l[(d = u[s]).i] = d.x(c);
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
  var i, l, u;
  return (i = Math.sqrt(e * e + t * t)) && (e /= i, t /= i), (u = e * n + t * o) && (n -= e * u, o -= t * u), (l = Math.sqrt(n * n + o * o)) && (n /= l, o /= l, u /= l), e * o < t * n && (e = -e, t = -t, u = -u, i = -i), {
    translateX: r,
    translateY: a,
    rotate: Math.atan2(t, e) * El,
    skewX: Math.atan(u) * El,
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
  function a(c, s, d, f, h, b) {
    if (c !== d || s !== f) {
      var w = h.push("translate(", null, t, null, n);
      b.push({ i: w - 4, x: pt(c, d) }, { i: w - 2, x: pt(s, f) });
    } else (d || f) && h.push("translate(" + d + t + f + n);
  }
  function i(c, s, d, f) {
    c !== s ? (c - s > 180 ? s += 360 : s - c > 180 && (c += 360), f.push({ i: d.push(r(d) + "rotate(", null, o) - 2, x: pt(c, s) })) : s && d.push(r(d) + "rotate(" + s + o);
  }
  function l(c, s, d, f) {
    c !== s ? f.push({ i: d.push(r(d) + "skewX(", null, o) - 2, x: pt(c, s) }) : s && d.push(r(d) + "skewX(" + s + o);
  }
  function u(c, s, d, f, h, b) {
    if (c !== d || s !== f) {
      var w = h.push(r(h) + "scale(", null, ",", null, ")");
      b.push({ i: w - 4, x: pt(c, d) }, { i: w - 2, x: pt(s, f) });
    } else (d !== 1 || f !== 1) && h.push(r(h) + "scale(" + d + "," + f + ")");
  }
  return function(c, s) {
    var d = [], f = [];
    return c = e(c), s = e(s), a(c.translateX, c.translateY, s.translateX, s.translateY, d, f), i(c.rotate, s.rotate, d, f), l(c.skewX, s.skewX, d, f), u(c.scaleX, c.scaleY, s.scaleX, s.scaleY, d, f), c = s = null, function(h) {
      for (var b = -1, w = f.length, m; ++b < w; )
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
    var l = a[0], u = a[1], c = a[2], s = i[0], d = i[1], f = i[2], h = s - l, b = d - u, w = h * h + b * b, m, p;
    if (w < Dg)
      p = Math.log(f / c) / t, m = function(K) {
        return [
          l + K * h,
          u + K * b,
          c * Math.exp(t * K * p)
        ];
      };
    else {
      var v = Math.sqrt(w), g = (f * f - c * c + o * w) / (2 * c * n * v), _ = (f * f - c * c - o * w) / (2 * f * n * v), P = Math.log(Math.sqrt(g * g + 1) - g), G = Math.log(Math.sqrt(_ * _ + 1) - _);
      p = (G - P) / t, m = function(K) {
        var N = K * p, C = $l(P), M = c / (n * v) * (C * Pg(t * N + P) - Ag(P));
        return [
          l + M * h,
          u + M * b,
          c * C / $l(t * N + P)
        ];
      };
    }
    return m.duration = p * 1e3 * t / Math.SQRT2, m;
  }
  return r.rho = function(a) {
    var i = Math.max(1e-3, +a), l = i * i, u = l * l;
    return e(i, l, u);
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
  var n = st(e, t);
  if (n.state > oc)
    throw new Error("too late; already scheduled");
  return n;
}
function wt(e, t) {
  var n = st(e, t);
  if (n.state > Vo)
    throw new Error("too late; already running");
  return n;
}
function st(e, t) {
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
    var s, d, f, h;
    if (n.state !== Cl)
      return u();
    for (s in o)
      if (h = o[s], h.name === n.name) {
        if (h.state === Vo)
          return Nl(i);
        h.state === Ml ? (h.state = Ho, h.timer.stop(), h.on.call("interrupt", e, e.__data__, h.index, h.group), delete o[s]) : +s < t && (h.state = Ho, h.timer.stop(), h.on.call("cancel", e, e.__data__, h.index, h.group), delete o[s]);
      }
    if (Nl(function() {
      n.state === Vo && (n.state = Ml, n.timer.restart(l, n.delay, n.time), l(c));
    }), n.state = ia, n.on.call("start", e, e.__data__, n.index, n.group), n.state === ia) {
      for (n.state = Vo, r = new Array(f = n.tween.length), s = 0, d = -1; s < f; ++s)
        (h = n.tween[s].value.call(e, e.__data__, n.index, n.group)) && (r[++d] = h);
      r.length = d + 1;
    }
  }
  function l(c) {
    for (var s = c < n.duration ? n.ease.call(null, c / n.duration) : (n.timer.restart(u), n.state = aa, 1), d = -1, f = r.length; ++d < f; )
      r[d].call(e, s);
    n.state === aa && (n.on.call("end", e, e.__data__, n.index, n.group), u());
  }
  function u() {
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
      for (var l = { name: t, value: n }, u = 0, c = r.length; u < c; ++u)
        if (r[u].name === t) {
          r[u] = l;
          break;
        }
      u === c && r.push(l);
    }
    a.tween = r;
  };
}
function Ug(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var o = st(this.node(), n).tween, r = 0, a = o.length, i; r < a; ++r)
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
    return st(r, o).value[t];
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
    var i, l = n(this), u;
    return l == null ? void this.removeAttribute(e) : (i = this.getAttribute(e), u = l + "", i === u ? null : i === o && u === r ? a : (r = u, a = t(o = i, l)));
  };
}
function Zg(e, t, n) {
  var o, r, a;
  return function() {
    var i, l = n(this), u;
    return l == null ? void this.removeAttributeNS(e.space, e.local) : (i = this.getAttributeNS(e.space, e.local), u = l + "", i === u ? null : i === o && u === r ? a : (r = u, a = t(o = i, l)));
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
  return arguments.length ? this.each((typeof e == "function" ? rv : iv)(t, e)) : st(this.node(), t).delay;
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
  return arguments.length ? this.each((typeof e == "function" ? lv : sv)(t, e)) : st(this.node(), t).duration;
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
  return arguments.length ? this.each(cv(t, e)) : st(this.node(), t).ease;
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
    for (var a = t[r], i = a.length, l = o[r] = [], u, c = 0; c < i; ++c)
      (u = a[c]) && e.call(u, u.__data__, c, a) && l.push(u);
  return new Dt(o, this._parents, this._name, this._id);
}
function gv(e) {
  if (e._id !== this._id)
    throw new Error();
  for (var t = this._groups, n = e._groups, o = t.length, r = n.length, a = Math.min(o, r), i = new Array(o), l = 0; l < a; ++l)
    for (var u = t[l], c = n[l], s = u.length, d = i[l] = new Array(s), f, h = 0; h < s; ++h)
      (f = u[h] || c[h]) && (d[h] = f);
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
  return arguments.length < 2 ? st(this.node(), n).on.on(e) : this.each(mv(n, e, t));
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
    for (var l = o[i], u = l.length, c = a[i] = new Array(u), s, d, f = 0; f < u; ++f)
      (s = l[f]) && (d = e.call(s, s.__data__, f, l)) && ("__data__" in s && (d.__data__ = s.__data__), c[f] = d, mr(c[f], t, n, f, c, st(s, n)));
  return new Dt(a, this._parents, t, n);
}
function kv(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Ou(e));
  for (var o = this._groups, r = o.length, a = [], i = [], l = 0; l < r; ++l)
    for (var u = o[l], c = u.length, s, d = 0; d < c; ++d)
      if (s = u[d]) {
        for (var f = e.call(s, s.__data__, d, u), h, b = st(s, n), w = 0, m = f.length; w < m; ++w)
          (h = f[w]) && mr(h, t, n, w, f, b);
        a.push(f), i.push(s);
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
    var i = vn(this, e), l = n(this), u = l + "";
    return l == null && (u = l = (this.style.removeProperty(e), vn(this, e))), i === u ? null : i === o && u === r ? a : (r = u, a = t(o = i, l));
  };
}
function Cv(e, t) {
  var n, o, r, a = "style." + t, i = "end." + a, l;
  return function() {
    var u = wt(this, e), c = u.on, s = u.value[a] == null ? l || (l = ic(t)) : void 0;
    (c !== n || r !== s) && (o = (n = c).copy()).on(i, r = s), u.on = o;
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
    for (var i = o[a], l = i.length, u, c = 0; c < l; ++c)
      if (u = i[c]) {
        var s = st(u, t);
        mr(u, e, n, c, i, {
          time: s.time + s.delay + s.duration,
          delay: 0,
          duration: s.duration,
          ease: s.ease
        });
      }
  return new Dt(o, this._parents, e, n);
}
function Vv() {
  var e, t, n = this, o = n._id, r = n.size();
  return new Promise(function(a, i) {
    var l = { value: i }, u = { value: function() {
      --r === 0 && a();
    } };
    n.each(function() {
      var c = wt(this, o), s = c.on;
      s !== e && (t = (e = s).copy(), t._.cancel.push(l), t._.interrupt.push(l), t._.end.push(u)), c.on = t;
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
    for (var i = o[a], l = i.length, u, c = 0; c < l; ++c)
      (u = i[c]) && mr(u, e, t, c, i, n || Yv(u, t));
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
  var e = Xv, t = Wv, n = Zv, o = Kv, r = jv, a = [0, 1 / 0], i = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], l = 250, u = Lo, c = pr("start", "zoom", "end"), s, d, f, h = 500, b = 150, w = 0, m = 10;
  function p(y) {
    y.property("__zoom", Tl).on("wheel.zoom", N, { passive: !1 }).on("mousedown.zoom", C).on("dblclick.zoom", M).filter(r).on("touchstart.zoom", L).on("touchmove.zoom", S).on("touchend.zoom touchcancel.zoom", Q).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  p.transform = function(y, O, $, X) {
    var U = y.selection ? y.selection() : y;
    U.property("__zoom", Tl), y !== U ? P(y, O, $, X) : U.interrupt().each(function() {
      G(this, arguments).event(X).start().zoom(null, typeof O == "function" ? O.apply(this, arguments) : O).end();
    });
  }, p.scaleBy = function(y, O, $, X) {
    p.scaleTo(y, function() {
      var U = this.__zoom.k, z = typeof O == "function" ? O.apply(this, arguments) : O;
      return U * z;
    }, $, X);
  }, p.scaleTo = function(y, O, $, X) {
    p.transform(y, function() {
      var U = t.apply(this, arguments), z = this.__zoom, x = $ == null ? _(U) : typeof $ == "function" ? $.apply(this, arguments) : $, V = z.invert(x), ne = typeof O == "function" ? O.apply(this, arguments) : O;
      return n(g(v(z, ne), x, V), U, i);
    }, $, X);
  }, p.translateBy = function(y, O, $, X) {
    p.transform(y, function() {
      return n(this.__zoom.translate(
        typeof O == "function" ? O.apply(this, arguments) : O,
        typeof $ == "function" ? $.apply(this, arguments) : $
      ), t.apply(this, arguments), i);
    }, null, X);
  }, p.translateTo = function(y, O, $, X, U) {
    p.transform(y, function() {
      var z = t.apply(this, arguments), x = this.__zoom, V = X == null ? _(z) : typeof X == "function" ? X.apply(this, arguments) : X;
      return n(yn.translate(V[0], V[1]).scale(x.k).translate(
        typeof O == "function" ? -O.apply(this, arguments) : -O,
        typeof $ == "function" ? -$.apply(this, arguments) : -$
      ), z, i);
    }, X, U);
  };
  function v(y, O) {
    return O = Math.max(a[0], Math.min(a[1], O)), O === y.k ? y : new Nt(O, y.x, y.y);
  }
  function g(y, O, $) {
    var X = O[0] - $[0] * y.k, U = O[1] - $[1] * y.k;
    return X === y.x && U === y.y ? y : new Nt(y.k, X, U);
  }
  function _(y) {
    return [(+y[0][0] + +y[1][0]) / 2, (+y[0][1] + +y[1][1]) / 2];
  }
  function P(y, O, $, X) {
    y.on("start.zoom", function() {
      G(this, arguments).event(X).start();
    }).on("interrupt.zoom end.zoom", function() {
      G(this, arguments).event(X).end();
    }).tween("zoom", function() {
      var U = this, z = arguments, x = G(U, z).event(X), V = t.apply(U, z), ne = $ == null ? _(V) : typeof $ == "function" ? $.apply(U, z) : $, H = Math.max(V[1][0] - V[0][0], V[1][1] - V[0][1]), q = U.__zoom, Y = typeof O == "function" ? O.apply(U, z) : O, Z = u(q.invert(ne).concat(H / q.k), Y.invert(ne).concat(H / Y.k));
      return function(ee) {
        if (ee === 1)
          ee = Y;
        else {
          var ae = Z(ee), ye = H / ae[2];
          ee = new Nt(ye, ne[0] - ae[0] * ye, ne[1] - ae[1] * ye);
        }
        x.zoom(null, ee);
      };
    });
  }
  function G(y, O, $) {
    return !$ && y.__zooming || new K(y, O);
  }
  function K(y, O) {
    this.that = y, this.args = O, this.active = 0, this.sourceEvent = null, this.extent = t.apply(y, O), this.taps = 0;
  }
  K.prototype = {
    event: function(y) {
      return y && (this.sourceEvent = y), this;
    },
    start: function() {
      return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
    },
    zoom: function(y, O) {
      return this.mouse && y !== "mouse" && (this.mouse[1] = O.invert(this.mouse[0])), this.touch0 && y !== "touch" && (this.touch0[1] = O.invert(this.touch0[0])), this.touch1 && y !== "touch" && (this.touch1[1] = O.invert(this.touch1[0])), this.that.__zoom = O, this.emit("zoom"), this;
    },
    end: function() {
      return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
    },
    emit: function(y) {
      var O = ot(this.that).datum();
      c.call(
        y,
        this.that,
        new qv(y, {
          sourceEvent: this.sourceEvent,
          target: p,
          transform: this.that.__zoom,
          dispatch: c
        }),
        O
      );
    }
  };
  function N(y, ...O) {
    if (!e.apply(this, arguments))
      return;
    var $ = G(this, O).event(y), X = this.__zoom, U = Math.max(a[0], Math.min(a[1], X.k * Math.pow(2, o.apply(this, arguments)))), z = ht(y);
    if ($.wheel)
      ($.mouse[0][0] !== z[0] || $.mouse[0][1] !== z[1]) && ($.mouse[1] = X.invert($.mouse[0] = z)), clearTimeout($.wheel);
    else {
      if (X.k === U)
        return;
      $.mouse = [z, X.invert(z)], Fo(this), $.start();
    }
    Tn(y), $.wheel = setTimeout(x, b), $.zoom("mouse", n(g(v(X, U), $.mouse[0], $.mouse[1]), $.extent, i));
    function x() {
      $.wheel = null, $.end();
    }
  }
  function C(y, ...O) {
    if (f || !e.apply(this, arguments))
      return;
    var $ = y.currentTarget, X = G(this, O, !0).event(y), U = ot(y.view).on("mousemove.zoom", ne, !0).on("mouseup.zoom", H, !0), z = ht(y, $), x = y.clientX, V = y.clientY;
    qu(y.view), Ur(y), X.mouse = [z, this.__zoom.invert(z)], Fo(this), X.start();
    function ne(q) {
      if (Tn(q), !X.moved) {
        var Y = q.clientX - x, Z = q.clientY - V;
        X.moved = Y * Y + Z * Z > w;
      }
      X.event(q).zoom("mouse", n(g(X.that.__zoom, X.mouse[0] = ht(q, $), X.mouse[1]), X.extent, i));
    }
    function H(q) {
      U.on("mousemove.zoom mouseup.zoom", null), Xu(q.view, X.moved), Tn(q), X.event(q).end();
    }
  }
  function M(y, ...O) {
    if (e.apply(this, arguments)) {
      var $ = this.__zoom, X = ht(y.changedTouches ? y.changedTouches[0] : y, this), U = $.invert(X), z = $.k * (y.shiftKey ? 0.5 : 2), x = n(g(v($, z), X, U), t.apply(this, O), i);
      Tn(y), l > 0 ? ot(this).transition().duration(l).call(P, x, X, y) : ot(this).call(p.transform, x, X, y);
    }
  }
  function L(y, ...O) {
    if (e.apply(this, arguments)) {
      var $ = y.touches, X = $.length, U = G(this, O, y.changedTouches.length === X).event(y), z, x, V, ne;
      for (Ur(y), x = 0; x < X; ++x)
        V = $[x], ne = ht(V, this), ne = [ne, this.__zoom.invert(ne), V.identifier], U.touch0 ? !U.touch1 && U.touch0[2] !== ne[2] && (U.touch1 = ne, U.taps = 0) : (U.touch0 = ne, z = !0, U.taps = 1 + !!s);
      s && (s = clearTimeout(s)), z && (U.taps < 2 && (d = ne[0], s = setTimeout(function() {
        s = null;
      }, h)), Fo(this), U.start());
    }
  }
  function S(y, ...O) {
    if (this.__zooming) {
      var $ = G(this, O).event(y), X = y.changedTouches, U = X.length, z, x, V, ne;
      for (Tn(y), z = 0; z < U; ++z)
        x = X[z], V = ht(x, this), $.touch0 && $.touch0[2] === x.identifier ? $.touch0[0] = V : $.touch1 && $.touch1[2] === x.identifier && ($.touch1[0] = V);
      if (x = $.that.__zoom, $.touch1) {
        var H = $.touch0[0], q = $.touch0[1], Y = $.touch1[0], Z = $.touch1[1], ee = (ee = Y[0] - H[0]) * ee + (ee = Y[1] - H[1]) * ee, ae = (ae = Z[0] - q[0]) * ae + (ae = Z[1] - q[1]) * ae;
        x = v(x, Math.sqrt(ee / ae)), V = [(H[0] + Y[0]) / 2, (H[1] + Y[1]) / 2], ne = [(q[0] + Z[0]) / 2, (q[1] + Z[1]) / 2];
      } else if ($.touch0)
        V = $.touch0[0], ne = $.touch0[1];
      else
        return;
      $.zoom("touch", n(g(x, V, ne), $.extent, i));
    }
  }
  function Q(y, ...O) {
    if (this.__zooming) {
      var $ = G(this, O).event(y), X = y.changedTouches, U = X.length, z, x;
      for (Ur(y), f && clearTimeout(f), f = setTimeout(function() {
        f = null;
      }, h), z = 0; z < U; ++z)
        x = X[z], $.touch0 && $.touch0[2] === x.identifier ? delete $.touch0 : $.touch1 && $.touch1[2] === x.identifier && delete $.touch1;
      if ($.touch1 && !$.touch0 && ($.touch0 = $.touch1, delete $.touch1), $.touch0)
        $.touch0[1] = this.__zoom.invert($.touch0[0]);
      else if ($.end(), $.taps === 2 && (x = ht(x, this), Math.hypot(d[0] - x[0], d[1] - x[1]) < m)) {
        var V = ot(this).on("dblclick.zoom");
        V && V.apply(this, arguments);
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
    return arguments.length ? (u = y, p) : u;
  }, p.on = function() {
    var y = c.on.apply(c, arguments);
    return y === c ? p : y;
  }, p.clickDistance = function(y) {
    return arguments.length ? (w = (y = +y) * y, p) : Math.sqrt(w);
  }, p.tapDistance = function(y) {
    return arguments.length ? (m = +y, p) : m;
  }, p;
}
var ce = /* @__PURE__ */ ((e) => (e.Left = "left", e.Top = "top", e.Right = "right", e.Bottom = "bottom", e))(ce || {}), Ra = /* @__PURE__ */ ((e) => (e.Partial = "partial", e.Full = "full", e))(Ra || {}), Yt = /* @__PURE__ */ ((e) => (e.Bezier = "default", e.SimpleBezier = "simple-bezier", e.Straight = "straight", e.Step = "step", e.SmoothStep = "smoothstep", e))(Yt || {}), Ht = /* @__PURE__ */ ((e) => (e.Strict = "strict", e.Loose = "loose", e))(Ht || {}), Jn = /* @__PURE__ */ ((e) => (e.Arrow = "arrow", e.ArrowClosed = "arrowclosed", e))(Jn || {}), Vn = /* @__PURE__ */ ((e) => (e.Free = "free", e.Vertical = "vertical", e.Horizontal = "horizontal", e))(Vn || {}), lc = /* @__PURE__ */ ((e) => (e.TopLeft = "top-left", e.TopCenter = "top-center", e.TopRight = "top-right", e.BottomLeft = "bottom-left", e.BottomCenter = "bottom-center", e.BottomRight = "bottom-right", e))(lc || {});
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
  const n = oe(() => Ce(t?.target) ?? em), o = St(Ce(e) === !0);
  let r = !1;
  const a = /* @__PURE__ */ new Set();
  let i = u(Ce(e));
  xe(
    () => Ce(e),
    (c, s) => {
      typeof s == "boolean" && typeof c != "boolean" && l(), i = u(c);
    },
    {
      immediate: !0
    }
  ), Au(["blur", "contextmenu"], l), hl(
    (...c) => i(...c),
    (c) => {
      var s, d;
      const f = Ce(t?.actInsideInputWithModifier) ?? !0, h = Ce(t?.preventDefault) ?? !1;
      if (r = tm(c), (!r || r && !f) && la(c))
        return;
      const w = ((d = (s = c.composedPath) == null ? void 0 : s.call(c)) == null ? void 0 : d[0]) || c.target, m = w?.nodeName === "BUTTON" || w?.nodeName === "A";
      !h && (r || !m) && c.preventDefault(), o.value = !0;
    },
    { eventName: "keydown", target: n }
  ), hl(
    (...c) => i(...c),
    (c) => {
      const s = Ce(t?.actInsideInputWithModifier) ?? !0;
      if (o.value) {
        if ((!r || r && !s) && la(c))
          return;
        r = !1, o.value = !1;
      }
    },
    { eventName: "keyup", target: n }
  );
  function l() {
    r = !1, a.clear(), o.value = Ce(e) === !0;
  }
  function u(c) {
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
    const { dimensions: u, selectable: c = !0, hidden: s = !1 } = l, d = u.width ?? l.width ?? null, f = u.height ?? l.height ?? null;
    if (r && !c || s)
      continue;
    const h = or(a, nr(l)), b = d === null || f === null, w = o && h > 0, m = (d ?? 0) * (f ?? 0);
    (b || w || h >= m || l.dragging) && i.push(l);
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
  const { x: i, y: l } = Qn(e, { x: t, y: n, zoom: o }), { x: u, y: c } = Qn(
    { x: e.x + e.width, y: e.y + e.height },
    {
      x: t,
      y: n,
      zoom: o
    }
  ), s = r - u, d = a - c;
  return {
    left: Math.floor(i),
    top: Math.floor(l),
    right: Math.floor(s),
    bottom: Math.floor(d)
  };
}
function Al(e, t, n, o, r, a = 0.1) {
  const i = dm(a, t, n), l = (t - i.x) / e.width, u = (n - i.y) / e.height, c = Math.min(l, u), s = on(c, o, r), d = e.x + e.width / 2, f = e.y + e.height / 2, h = t / 2 - d * s, b = n / 2 - f * s, w = fm(e, h, b, s, t, n), m = {
    left: Math.min(w.left - i.left, 0),
    top: Math.min(w.top - i.top, 0),
    right: Math.min(w.right - i.right, 0),
    bottom: Math.min(w.bottom - i.bottom, 0)
  };
  return {
    x: h - m.left + m.right,
    y: b - m.top + m.bottom,
    zoom: s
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
      t.findIndex((u) => u.id === i.item.id) === -1 && t.push(i.item);
    else if (i.type === "remove") {
      const l = t.findIndex((u) => u.id === i.id);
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
              const u = t[a.indexOf(i.parentNode)];
              u && On(u) && qr(i, u);
            }
            break;
          case "dimensions":
            if (On(i) && (typeof l.dimensions < "u" && (i.dimensions = l.dimensions), typeof l.updateStyle < "u" && l.updateStyle && (i.style = {
              ...i.style || {},
              width: `${(n = l.dimensions) == null ? void 0 : n.width}px`,
              height: `${(o = l.dimensions) == null ? void 0 : o.height}px`
            }), typeof l.resizing < "u" && (i.resizing = l.resizing), i.expandParent && i.parentNode)) {
              const u = t[a.indexOf(i.parentNode)];
              u && On(u) && (!!u.dimensions.width && !!u.dimensions.height ? qr(i, u) : Ze(() => {
                qr(i, u);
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
function de(e) {
  const t = /* @__PURE__ */ new Set();
  let n = Ll, o = () => !1;
  const r = () => t.size > 0 || o(), a = (f) => {
    n = f;
  }, i = () => {
    n = Ll;
  }, l = (f) => {
    o = f;
  }, u = () => {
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
    removeHasEmitListeners: u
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
  for (const [l, u] of e)
    (u.selected || u.id === o) && (!u.parentNode || !yc(u, e)) && (u.draggable || t && typeof u.draggable > "u") && e.get(l) && i.set(l, {
      id: u.id,
      position: u.position || { x: 0, y: 0 },
      distance: {
        x: n.x - ((r = u.computedPosition) == null ? void 0 : r.x) || 0,
        y: n.y - ((a = u.computedPosition) == null ? void 0 : a.y) || 0
      },
      from: { x: u.computedPosition.x, y: u.computedPosition.y },
      extent: u.extent,
      parentNode: u.parentNode,
      dimensions: { ...u.dimensions },
      expandParent: u.expandParent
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
    const [a, i, l, u] = wc(r.padding), c = o?.computedPosition.x || 0, s = o?.computedPosition.y || 0;
    r = [
      [r.range[0][0] + c + u, r.range[0][1] + s + a],
      [r.range[1][0] + c - i, r.range[1][1] + s - l]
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
function bn(e, t, n = ce.Left, o = !1) {
  const r = (t?.x ?? 0) + e.computedPosition.x, a = (t?.y ?? 0) + e.computedPosition.y, { width: i, height: l } = t ?? _m(e);
  if (o)
    return { x: r + i / 2, y: a + l / 2 };
  switch (t?.position ?? n) {
    case ce.Top:
      return { x: r + i / 2, y: a };
    case ce.Right:
      return { x: r + i, y: a + l / 2 };
    case ce.Bottom:
      return { x: r + i / 2, y: a + l };
    case ce.Left:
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
  viewport: u
}) {
  const c = {
    x: Math.min(e.x, t.x),
    y: Math.min(e.y, t.y),
    x2: Math.max(e.x + n, t.x + r),
    y2: Math.max(e.y + o, t.y + a)
  };
  c.x === c.x2 && (c.x2 += 1), c.y === c.y2 && (c.y2 += 1);
  const s = rr({
    x: (0 - u.x) / u.zoom,
    y: (0 - u.y) / u.zoom,
    width: i / u.zoom,
    height: l / u.zoom
  }), d = Math.max(0, Math.min(s.x2, c.x2) - Math.max(s.x, c.x)), f = Math.max(0, Math.min(s.y2, c.y2) - Math.max(s.y, c.y));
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
  const u = xm(e, n, t + Em);
  for (const c of u) {
    const s = [...((r = c.handleBounds) == null ? void 0 : r.source) ?? [], ...((a = c.handleBounds) == null ? void 0 : a.target) ?? []];
    for (const d of s) {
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
    return i.find((s) => s.type === c) ?? i[0];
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
  flowId: u,
  isValidConnection: c = km
}, s, d, f, h) {
  const b = a === "target", w = t ? i.querySelector(`.${l}-flow__handle[data-id="${u}-${t?.nodeId}-${t?.id}-${t?.type}"]`) : null, { x: m, y: p } = gt(e), v = i.elementFromPoint(m, p), g = v?.classList.contains(`${l}-flow__handle`) ? v : w, _ = {
    handleDomNode: g,
    isValid: !1,
    connection: null,
    toHandle: null
  };
  if (g) {
    const P = _c(void 0, g), G = g.getAttribute("data-nodeid"), K = g.getAttribute("data-handleid"), N = g.classList.contains("connectable"), C = g.classList.contains("connectableend");
    if (!G || !P)
      return _;
    const M = {
      source: b ? G : o,
      sourceHandle: b ? K : r,
      target: b ? o : G,
      targetHandle: b ? r : K
    };
    _.connection = M;
    const S = N && C && (n === Ht.Strict ? b && P === "source" || !b && P === "target" : G !== o || K !== r);
    _.isValid = S && c(M, {
      nodes: d,
      edges: s,
      sourceNode: f(M.source),
      targetNode: f(M.target)
    }), _.toHandle = kc(G, P, K, h, n, !0);
  }
  return _;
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
  var i, l, u;
  const c = o.get(e);
  if (!c)
    return null;
  const s = r === Ht.Strict ? (i = c.handleBounds) == null ? void 0 : i[t] : [...((l = c.handleBounds) == null ? void 0 : l.source) ?? [], ...((u = c.handleBounds) == null ? void 0 : u.target) ?? []], d = (n ? s?.find((f) => f.id === n) : s?.[0]) ?? null;
  return d && a ? { ...d, ...bn(c, d, d.position, !0) } : d;
}
const ua = {
  [ce.Left]: ce.Right,
  [ce.Right]: ce.Left,
  [ce.Top]: ce.Bottom,
  [ce.Bottom]: ce.Top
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
  const u = o.get(i) || /* @__PURE__ */ new Map();
  if (o.set(i, u.set(n, t)), a) {
    i = `${r}-${e}-${a}`;
    const c = o.get(i) || /* @__PURE__ */ new Map();
    o.set(i, c.set(n, t));
  }
}
function Kr(e, t, n) {
  e.clear();
  for (const o of n) {
    const { source: r, target: a, sourceHandle: i = null, targetHandle: l = null } = o, u = { edgeId: o.id, source: r, target: a, sourceHandle: i, targetHandle: l }, c = `${r}-${i}--${a}-${l}`, s = `${a}-${l}--${r}-${i}`;
    ql("source", u, s, e, r, i), ql("target", u, c, e, a, l);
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
  const u = [];
  for (const c of e) {
    const s = Ft(c) ? c : Mm(c, l, r, a);
    if (!s)
      continue;
    const d = n(s.source), f = n(s.target);
    if (!d || !f) {
      r(new Ge(He.EDGE_SOURCE_TARGET_MISSING, s.id, s.source, s.target));
      continue;
    }
    if (!d) {
      r(new Ge(He.EDGE_SOURCE_MISSING, s.id, s.source));
      continue;
    }
    if (!f) {
      r(new Ge(He.EDGE_TARGET_MISSING, s.id, s.target));
      continue;
    }
    if (t && !t(s, {
      edges: l,
      nodes: i,
      sourceNode: d,
      targetNode: f
    })) {
      r(new Ge(He.EDGE_INVALID, s.id));
      continue;
    }
    const h = o(s.id);
    u.push({
      ...fc(s, h, a),
      sourceNode: d,
      targetNode: f
    });
  }
  return u;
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
    viewport: u,
    autoPanOnNodeDrag: c,
    autoPanSpeed: s,
    nodesDraggable: d,
    panBy: f,
    findNode: h,
    multiSelectionActive: b,
    nodesSelectionActive: w,
    selectNodesOnDrag: m,
    removeSelectedElements: p,
    addSelectedNodes: v,
    updateNodePositions: g,
    emits: _
  } = ze(), { onStart: P, onDrag: G, onStop: K, onClick: N, el: C, disabled: M, id: L, selectable: S, dragHandle: Q } = e, y = St(!1);
  let O = [], $, X = null, U = { x: void 0, y: void 0 }, z = { x: 0, y: 0 }, x = null, V = !1, ne = !1, H = 0, q = !1;
  const Y = Om(), Z = ({ x: re, y: le }) => {
    U = { x: re, y: le };
    let A = !1;
    if (O = O.map((T) => {
      const R = { x: re - T.distance.x, y: le - T.distance.y }, { computedPosition: j } = Ba(
        T,
        n.value ? br(R, o.value) : R,
        _.error,
        i.value,
        T.parentNode ? h(T.parentNode) : void 0
      );
      return A = A || T.position.x !== j.x || T.position.y !== j.y, T.position = j, T;
    }), ne = ne || A, !!A && (g(O, !0, !0), y.value = !0, x)) {
      const [T, R] = Xr({
        id: L,
        dragItems: O,
        findNode: h
      });
      G({ event: x, node: T, nodes: R });
    }
  }, ee = () => {
    if (!X)
      return;
    const [re, le] = bc(z, X, s.value);
    if (re !== 0 || le !== 0) {
      const A = {
        x: (U.x ?? 0) - re / u.value.zoom,
        y: (U.y ?? 0) - le / u.value.zoom
      };
      f({ x: re, y: le }) && Z(A);
    }
    H = requestAnimationFrame(ee);
  }, ae = (re, le) => {
    V = !0;
    const A = h(L);
    !m.value && !b.value && A && (A.selected || p()), A && Ce(S) && m.value && ca(
      A,
      b.value,
      v,
      p,
      w,
      !1,
      le
    );
    const T = Y(re.sourceEvent);
    if (U = T, O = pm(a.value, d.value, T, L), O.length) {
      const [R, j] = Xr({
        id: L,
        dragItems: O,
        findNode: h
      });
      P({ event: re.sourceEvent, node: R, nodes: j });
    }
  }, ye = (re, le) => {
    var A;
    re.sourceEvent.type === "touchmove" && re.sourceEvent.touches.length > 1 || (ne = !1, l.value === 0 && ae(re, le), U = Y(re.sourceEvent), X = ((A = t.value) == null ? void 0 : A.getBoundingClientRect()) || null, z = gt(re.sourceEvent, X));
  }, ve = (re, le) => {
    const A = Y(re.sourceEvent);
    if (!q && V && c.value && (q = !0, ee()), !V) {
      const T = A.xSnapped - (U.x ?? 0), R = A.ySnapped - (U.y ?? 0);
      Math.sqrt(T * T + R * R) > l.value && ae(re, le);
    }
    (U.x !== A.xSnapped || U.y !== A.ySnapped) && O.length && V && (x = re.sourceEvent, z = gt(re.sourceEvent, X), Z(A));
  }, _e = (re) => {
    let le = !1;
    if (!V && !y.value && !b.value) {
      const A = re.sourceEvent, T = Y(A), R = T.xSnapped - (U.x ?? 0), j = T.ySnapped - (U.y ?? 0), W = Math.sqrt(R * R + j * j);
      W !== 0 && W <= l.value && (N?.(A), le = !0);
    }
    if (O.length && !le) {
      ne && (g(O, !1, !1), ne = !1);
      const [A, T] = Xr({
        id: L,
        dragItems: O,
        findNode: h
      });
      K({ event: re.sourceEvent, node: A, nodes: T });
    }
    O = [], y.value = !1, q = !1, V = !1, U = { x: void 0, y: void 0 }, cancelAnimationFrame(H);
  };
  return xe([() => Ce(M), C], ([re, le], A, T) => {
    if (le) {
      const R = ot(le);
      re || ($ = ig().on("start", (j) => ye(j, le)).on("drag", (j) => ve(j, le)).on("end", (j) => _e(j)).filter((j) => {
        const W = j.target, ie = Ce(Q);
        return !j.button && (!r.value || !Vl(W, `.${r.value}`, le) && (!ie || Vl(W, ie, le)));
      }), R.call($)), T(() => {
        R.on(".drag", null), $ && ($.on("start", null), $.on("drag", null), $.on("end", null));
      });
    }
  }), y;
}
function Am() {
  return {
    doubleClick: de(),
    click: de(),
    mouseEnter: de(),
    mouseMove: de(),
    mouseLeave: de(),
    contextMenu: de(),
    updateStart: de(),
    update: de(),
    updateEnd: de()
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
    const i = ((a = o.value) == null ? void 0 : a.getBoundingClientRect()) ?? { left: 0, top: 0 }, l = wm(r) ? r.sourceEvent : r, { x: u, y: c } = gt(l, i), s = eo({ x: u, y: c }, e.value), { x: d, y: f } = n.value ? br(s, t.value) : s;
    return {
      xSnapped: d,
      ySnapped: f,
      ...s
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
    vueFlowRef: u,
    connectionMode: c,
    connectionRadius: s,
    connectOnClick: d,
    connectionClickStartHandle: f,
    nodesConnectable: h,
    autoPanOnConnect: b,
    autoPanSpeed: w,
    findNode: m,
    panBy: p,
    startConnection: v,
    updateConnection: g,
    endConnection: _,
    emits: P,
    viewport: G,
    edges: K,
    nodes: N,
    isValidConnection: C,
    nodeLookup: M
  } = ze();
  let L = null, S = !1, Q = null;
  function y($) {
    var X;
    const U = Ce(n) === "target", z = La($), x = Dl($.target), V = $.currentTarget;
    if (V && (z && $.button === 0 || !z)) {
      let ne = function(pe) {
        A = gt(pe, _e), Z = $m(
          eo(A, G.value, !1, [1, 1]),
          s.value,
          M.value,
          j
        ), T || (R(), T = !0);
        const we = Gl(
          pe,
          {
            handle: Z,
            connectionMode: c.value,
            fromNodeId: Ce(t),
            fromHandleId: Ce(e),
            fromType: U ? "target" : "source",
            isValidConnection: Y,
            doc: x,
            lib: "vue",
            flowId: l,
            nodeLookup: M.value
          },
          K.value,
          N.value,
          m,
          M.value
        );
        Q = we.handleDomNode, L = we.connection, S = Nm(!!Z, we.isValid);
        const $e = {
          // from stays the same
          ...me,
          isValid: S,
          to: we.toHandle && S ? Qn({ x: we.toHandle.x, y: we.toHandle.y }, G.value) : A,
          toHandle: we.toHandle,
          toPosition: S && we.toHandle ? we.toHandle.position : ua[j.position],
          toNode: we.toHandle ? M.value.get(we.toHandle.nodeId) : null
        };
        if (S && Z && me?.toHandle && $e.toHandle && me.toHandle.type === $e.toHandle.type && me.toHandle.nodeId === $e.toHandle.nodeId && me.toHandle.id === $e.toHandle.id && me.to.x === $e.to.x && me.to.y === $e.to.y)
          return;
        const Te = Z ?? we.toHandle;
        if (g(
          Te && S ? Qn(
            {
              x: Te.x,
              y: Te.y
            },
            G.value
          ) : A,
          Te,
          Sm(!!Te, S)
        ), me = $e, !Z && !S && !Q)
          return Wr(le);
        L && L.source !== L.target && Q && (Wr(le), le = Q, Q.classList.add("connecting", "vue-flow__handle-connecting"), Q.classList.toggle("valid", !!S), Q.classList.toggle("vue-flow__handle-valid", !!S));
      }, H = function(pe) {
        "touches" in pe && pe.touches.length > 0 || ((Z || Q) && L && S && (a ? a(pe, L) : P.connect(L)), P.connectEnd(pe), r && i?.(pe), Wr(le), cancelAnimationFrame(ee), _(pe), T = !1, S = !1, L = null, Q = null, x.removeEventListener("mousemove", ne), x.removeEventListener("mouseup", H), x.removeEventListener("touchmove", ne), x.removeEventListener("touchend", H));
      };
      const q = m(Ce(t));
      let Y = Ce(o) || C.value || $o;
      !Y && q && (Y = (U ? q.isValidSourcePos : q.isValidTargetPos) || $o);
      let Z, ee = 0;
      const { x: ae, y: ye } = gt($), ve = _c(Ce(r), V), _e = (X = u.value) == null ? void 0 : X.getBoundingClientRect();
      if (!_e || !ve)
        return;
      const re = kc(Ce(t), ve, Ce(e), M.value, c.value);
      if (!re)
        return;
      let le, A = gt($, _e), T = !1;
      const R = () => {
        if (!b.value)
          return;
        const [pe, we] = bc(A, _e, w.value);
        p({ x: pe, y: we }), ee = requestAnimationFrame(R);
      }, j = {
        ...re,
        nodeId: Ce(t),
        type: ve,
        position: re.position
      }, W = M.value.get(Ce(t)), ue = {
        inProgress: !0,
        isValid: null,
        from: bn(W, j, ce.Left, !0),
        fromHandle: j,
        fromPosition: j.position,
        fromNode: W,
        to: A,
        toHandle: null,
        toPosition: ua[j.position],
        toNode: null
      };
      v(
        {
          nodeId: Ce(t),
          id: Ce(e),
          type: ve,
          position: V?.getAttribute("data-handlepos") || ce.Top,
          ...A
        },
        {
          x: ae - _e.left,
          y: ye - _e.top
        }
      ), P.connectStart({ event: $, nodeId: Ce(t), handleId: Ce(e), handleType: ve });
      let me = ue;
      x.addEventListener("mousemove", ne), x.addEventListener("mouseup", H), x.addEventListener("touchmove", ne), x.addEventListener("touchend", H);
    }
  }
  function O($) {
    var X, U;
    if (!d.value)
      return;
    const z = Ce(n) === "target";
    if (!f.value) {
      P.clickConnectStart({ event: $, nodeId: Ce(t), handleId: Ce(e) }), v(
        {
          nodeId: Ce(t),
          type: Ce(n),
          id: Ce(e),
          position: ce.Top,
          ...gt($)
        },
        void 0,
        !0
      );
      return;
    }
    let x = Ce(o) || C.value || $o;
    const V = m(Ce(t));
    if (!x && V && (x = (z ? V.isValidSourcePos : V.isValidTargetPos) || $o), V && (typeof V.connectable > "u" ? h.value : V.connectable) === !1)
      return;
    const ne = Dl($.target), H = Gl(
      $,
      {
        handle: {
          nodeId: Ce(t),
          id: Ce(e),
          type: Ce(n),
          position: ce.Top,
          ...gt($)
        },
        connectionMode: c.value,
        fromNodeId: f.value.nodeId,
        fromHandleId: f.value.id ?? null,
        fromType: f.value.type,
        isValidConnection: x,
        doc: ne,
        lib: "vue",
        flowId: l,
        nodeLookup: M.value
      },
      K.value,
      N.value,
      m,
      M.value
    ), q = ((X = H.connection) == null ? void 0 : X.source) === ((U = H.connection) == null ? void 0 : U.target);
    H.isValid && H.connection && !q && P.connect(H.connection), P.clickConnectEnd($), _($, !0);
  }
  return {
    handlePointerDown: y,
    handleClick: O
  };
}
function Rm() {
  return Tt(Ec, "");
}
function Cc(e) {
  const t = e ?? Rm() ?? "", n = Tt($c, he(null)), { findNode: o, edges: r, emits: a } = ze(), i = o(t);
  return i || a.error(new Ge(He.NODE_NOT_FOUND, t)), {
    id: t,
    nodeEl: n,
    node: i,
    parentNode: oe(() => o(i.parentNode)),
    connectedEdges: oe(() => Ut([i], r.value))
  };
}
function zm() {
  return {
    doubleClick: de(),
    click: de(),
    mouseEnter: de(),
    mouseMove: de(),
    mouseLeave: de(),
    contextMenu: de(),
    dragStart: de(),
    drag: de(),
    dragStop: de()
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
  return (u, c = !1) => {
    const s = a.value ? r.value[0] : 5, d = a.value ? r.value[1] : 5, f = c ? 4 : 1, h = u.x * s * f, b = u.y * d * f, w = [];
    for (const m of e.value)
      if (m.draggable || i && typeof m.draggable > "u") {
        const p = { x: m.computedPosition.x + h, y: m.computedPosition.y + b }, { position: v } = Ba(
          m,
          p,
          l.error,
          t.value,
          m.parentNode ? o(m.parentNode) : void 0
        );
        w.push({
          id: m.id,
          position: v,
          from: m.position,
          distance: { x: u.x, y: u.y },
          dimensions: m.dimensions
        });
      }
    n(w, !0, !1);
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
      var u;
      const { x: c, y: s } = dc({ x: -o, y: -r }, e.translateExtent), d = yn.translate(-c, -s).scale(a);
      e.d3Selection && e.d3Zoom ? (u = e.d3Zoom) == null || u.interpolate(i?.interpolate === "linear" ? Ln : Lo).transform(
        Zr(e.d3Selection, i?.duration, i?.ease, () => {
          l(!0);
        }),
        d
      ) : l(!1);
    });
  }
  return oe(() => e.d3Zoom && e.d3Selection && e.dimensions.width && e.dimensions.height ? {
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
      const u = za(l), { x: c, y: s, zoom: d } = Al(
        u,
        e.dimensions.width,
        e.dimensions.height,
        r.minZoom ?? e.minZoom,
        r.maxZoom ?? e.maxZoom,
        r.padding ?? So
      );
      return n(c, s, d, r);
    },
    setCenter: (r, a, i) => {
      const l = typeof i?.zoom < "u" ? i.zoom : e.maxZoom, u = e.dimensions.width / 2 - r * l, c = e.dimensions.height / 2 - a * l;
      return n(u, c, l, i);
    },
    fitBounds: (r, a = { padding: So }) => {
      const { x: i, y: l, zoom: u } = Al(
        r,
        e.dimensions.width,
        e.dimensions.height,
        e.minZoom,
        e.maxZoom,
        a.padding ?? So
      );
      return n(i, l, u, a);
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
        let w, m, p = !!(n.nodes.value.length || n.edges.value.length);
        w = sn([e.modelValue, () => {
          var v, g;
          return (g = (v = e.modelValue) == null ? void 0 : v.value) == null ? void 0 : g.length;
        }], ([v]) => {
          v && Array.isArray(v) && (m?.pause(), n.setElements(v), !m && !p && v.length ? p = !0 : m?.resume());
        }), m = sn(
          [n.nodes, n.edges, () => n.edges.value.length, () => n.nodes.value.length],
          ([v, g]) => {
            var _;
            (_ = e.modelValue) != null && _.value && Array.isArray(e.modelValue.value) && (w?.pause(), e.modelValue.value = [...v, ...g], Ze(() => {
              w?.resume();
            }));
          },
          { immediate: p }
        ), Ro(() => {
          w?.stop(), m?.stop();
        });
      });
    }, a = () => {
      o.run(() => {
        let w, m, p = !!n.nodes.value.length;
        w = sn([e.nodes, () => {
          var v, g;
          return (g = (v = e.nodes) == null ? void 0 : v.value) == null ? void 0 : g.length;
        }], ([v]) => {
          v && Array.isArray(v) && (m?.pause(), n.setNodes(v), !m && !p && v.length ? p = !0 : m?.resume());
        }), m = sn(
          [n.nodes, () => n.nodes.value.length],
          ([v]) => {
            var g;
            (g = e.nodes) != null && g.value && Array.isArray(e.nodes.value) && (w?.pause(), e.nodes.value = [...v], Ze(() => {
              w?.resume();
            }));
          },
          { immediate: p }
        ), Ro(() => {
          w?.stop(), m?.stop();
        });
      });
    }, i = () => {
      o.run(() => {
        let w, m, p = !!n.edges.value.length;
        w = sn([e.edges, () => {
          var v, g;
          return (g = (v = e.edges) == null ? void 0 : v.value) == null ? void 0 : g.length;
        }], ([v]) => {
          v && Array.isArray(v) && (m?.pause(), n.setEdges(v), !m && !p && v.length ? p = !0 : m?.resume());
        }), m = sn(
          [n.edges, () => n.edges.value.length],
          ([v]) => {
            var g;
            (g = e.edges) != null && g.value && Array.isArray(e.edges.value) && (w?.pause(), e.edges.value = [...v], Ze(() => {
              w?.resume();
            }));
          },
          { immediate: p }
        ), Ro(() => {
          w?.stop(), m?.stop();
        });
      });
    }, l = () => {
      o.run(() => {
        xe(
          () => t.maxZoom,
          () => {
            t.maxZoom && Ve(t.maxZoom) && n.setMaxZoom(t.maxZoom);
          },
          {
            immediate: !0
          }
        );
      });
    }, u = () => {
      o.run(() => {
        xe(
          () => t.minZoom,
          () => {
            t.minZoom && Ve(t.minZoom) && n.setMinZoom(t.minZoom);
          },
          { immediate: !0 }
        );
      });
    }, c = () => {
      o.run(() => {
        xe(
          () => t.translateExtent,
          () => {
            t.translateExtent && Ve(t.translateExtent) && n.setTranslateExtent(t.translateExtent);
          },
          {
            immediate: !0
          }
        );
      });
    }, s = () => {
      o.run(() => {
        xe(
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
        xe(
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
        const w = async (m) => {
          let p = m;
          typeof t.autoConnect == "function" && (p = await t.autoConnect(m)), p !== !1 && n.addEdges([p]);
        };
        xe(
          () => t.autoConnect,
          () => {
            Ve(t.autoConnect) && (n.autoConnect.value = t.autoConnect);
          },
          { immediate: !0 }
        ), xe(
          n.autoConnect,
          (m, p, v) => {
            m ? n.onConnect(w) : n.hooks.value.connect.off(w), v(() => {
              n.hooks.value.connect.off(w);
            });
          },
          { immediate: !0 }
        );
      });
    }, h = () => {
      const w = [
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
        if (!w.includes(p)) {
          const v = De(() => t[p]), g = n[p];
          Na(g) && o.run(() => {
            xe(
              v,
              (_) => {
                Ve(_) && (g.value = _);
              },
              { immediate: !0 }
            );
          });
        }
      }
    };
    (() => {
      r(), a(), i(), u(), l(), c(), s(), d(), f(), h();
    })();
  }), () => o.stop();
}
function Gm() {
  return {
    edgesChange: de(),
    nodesChange: de(),
    nodeDoubleClick: de(),
    nodeClick: de(),
    nodeMouseEnter: de(),
    nodeMouseMove: de(),
    nodeMouseLeave: de(),
    nodeContextMenu: de(),
    nodeDragStart: de(),
    nodeDrag: de(),
    nodeDragStop: de(),
    nodesInitialized: de(),
    miniMapNodeClick: de(),
    miniMapNodeDoubleClick: de(),
    miniMapNodeMouseEnter: de(),
    miniMapNodeMouseMove: de(),
    miniMapNodeMouseLeave: de(),
    connect: de(),
    connectStart: de(),
    connectEnd: de(),
    clickConnectStart: de(),
    clickConnectEnd: de(),
    paneReady: de(),
    init: de(),
    move: de(),
    moveStart: de(),
    moveEnd: de(),
    selectionDragStart: de(),
    selectionDrag: de(),
    selectionDragStop: de(),
    selectionContextMenu: de(),
    selectionStart: de(),
    selectionEnd: de(),
    viewportChangeStart: de(),
    viewportChange: de(),
    viewportChangeEnd: de(),
    paneScroll: de(),
    paneClick: de(),
    paneContextMenu: de(),
    paneMouseEnter: de(),
    paneMouseMove: de(),
    paneMouseLeave: de(),
    edgeContextMenu: de(),
    edgeMouseEnter: de(),
    edgeMouseMove: de(),
    edgeMouseLeave: de(),
    edgeDoubleClick: de(),
    edgeClick: de(),
    edgeUpdateStart: de(),
    edgeUpdate: de(),
    edgeUpdateEnd: de(),
    updateNodeInternals: de(),
    error: de((e) => co(e.message))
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
  const o = Hm(e), r = (A) => {
    const T = A ?? [];
    e.hooks.updateNodeInternals.trigger(T);
  }, a = (A) => sm(A, e.nodes, e.edges), i = (A) => lm(A, e.nodes, e.edges), l = (A) => Ut(A, e.edges), u = ({ id: A, type: T, nodeId: R }) => {
    var j;
    const W = A ? `-${T}-${A}` : `-${T}`;
    return Array.from(((j = e.connectionLookup.get(`${R}${W}`)) == null ? void 0 : j.values()) ?? []);
  }, c = (A) => {
    if (A)
      return t.value.get(A);
  }, s = (A) => {
    if (A)
      return n.value.get(A);
  }, d = (A, T, R) => {
    var j, W;
    const ie = [];
    for (const ue of A) {
      const me = {
        id: ue.id,
        type: "position",
        dragging: R,
        from: ue.from
      };
      if (T && (me.position = ue.position, ue.parentNode)) {
        const pe = c(ue.parentNode);
        me.position = {
          x: me.position.x - (((j = pe?.computedPosition) == null ? void 0 : j.x) ?? 0),
          y: me.position.y - (((W = pe?.computedPosition) == null ? void 0 : W.y) ?? 0)
        };
      }
      ie.push(me);
    }
    ie?.length && e.hooks.nodesChange.trigger(ie);
  }, f = (A) => {
    if (!e.vueFlowRef)
      return;
    const T = e.vueFlowRef.querySelector(".vue-flow__transformationpane");
    if (!T)
      return;
    const R = window.getComputedStyle(T), { m22: j } = new window.DOMMatrixReadOnly(R.transform), W = [];
    for (const ie of A) {
      const ue = ie, me = c(ue.id);
      if (me) {
        const pe = yr(ue.nodeElement);
        if (!!(pe.width && pe.height && (me.dimensions.width !== pe.width || me.dimensions.height !== pe.height || ue.forceUpdate))) {
          const $e = ue.nodeElement.getBoundingClientRect();
          me.dimensions = pe, me.handleBounds.source = Yl("source", ue.nodeElement, $e, j, me.id), me.handleBounds.target = Yl("target", ue.nodeElement, $e, j, me.id), W.push({
            id: me.id,
            type: "dimensions",
            dimensions: pe
          });
        }
      }
    }
    !e.fitViewOnInitDone && e.fitViewOnInit && o.value.fitView().then(() => {
      e.fitViewOnInitDone = !0;
    }), W.length && e.hooks.nodesChange.trigger(W);
  }, h = (A, T) => {
    const R = /* @__PURE__ */ new Set(), j = /* @__PURE__ */ new Set();
    for (const ue of A)
      Qt(ue) ? R.add(ue.id) : Ft(ue) && j.add(ue.id);
    const W = zt(t.value, R, !0), ie = zt(n.value, j);
    if (e.multiSelectionActive) {
      for (const ue of R)
        W.push(Ot(ue, T));
      for (const ue of j)
        ie.push(Ot(ue, T));
    }
    W.length && e.hooks.nodesChange.trigger(W), ie.length && e.hooks.edgesChange.trigger(ie);
  }, b = (A) => {
    if (e.multiSelectionActive) {
      const T = A.map((R) => Ot(R.id, !0));
      e.hooks.nodesChange.trigger(T);
      return;
    }
    e.hooks.nodesChange.trigger(zt(t.value, new Set(A.map((T) => T.id)), !0)), e.hooks.edgesChange.trigger(zt(n.value));
  }, w = (A) => {
    if (e.multiSelectionActive) {
      const T = A.map((R) => Ot(R.id, !0));
      e.hooks.edgesChange.trigger(T);
      return;
    }
    e.hooks.edgesChange.trigger(zt(n.value, new Set(A.map((T) => T.id)))), e.hooks.nodesChange.trigger(zt(t.value, /* @__PURE__ */ new Set(), !0));
  }, m = (A) => {
    h(A, !0);
  }, p = (A) => {
    const R = (A || e.nodes).map((j) => (j.selected = !1, Ot(j.id, !1)));
    e.hooks.nodesChange.trigger(R);
  }, v = (A) => {
    const R = (A || e.edges).map((j) => (j.selected = !1, Ot(j.id, !1)));
    e.hooks.edgesChange.trigger(R);
  }, g = (A) => {
    if (!A || !A.length)
      return h([], !1);
    const T = A.reduce(
      (R, j) => {
        const W = Ot(j.id, !1);
        return Qt(j) ? R.nodes.push(W) : R.edges.push(W), R;
      },
      { nodes: [], edges: [] }
    );
    T.nodes.length && e.hooks.nodesChange.trigger(T.nodes), T.edges.length && e.hooks.edgesChange.trigger(T.edges);
  }, _ = (A) => {
    var T;
    (T = e.d3Zoom) == null || T.scaleExtent([A, e.maxZoom]), e.minZoom = A;
  }, P = (A) => {
    var T;
    (T = e.d3Zoom) == null || T.scaleExtent([e.minZoom, A]), e.maxZoom = A;
  }, G = (A) => {
    var T;
    (T = e.d3Zoom) == null || T.translateExtent(A), e.translateExtent = A;
  }, K = (A) => {
    e.nodeExtent = A, r();
  }, N = (A) => {
    var T;
    (T = e.d3Zoom) == null || T.clickDistance(A);
  }, C = (A) => {
    e.nodesDraggable = A, e.nodesConnectable = A, e.elementsSelectable = A;
  }, M = (A) => {
    const T = A instanceof Function ? A(e.nodes) : A;
    !e.initialized && !T.length || (e.nodes = Ul(T, c, e.hooks.error.trigger));
  }, L = (A) => {
    const T = A instanceof Function ? A(e.edges) : A;
    if (!e.initialized && !T.length)
      return;
    const R = jr(
      T,
      e.isValidConnection,
      c,
      s,
      e.hooks.error.trigger,
      e.defaultEdgeOptions,
      e.nodes,
      e.edges
    );
    Kr(e.connectionLookup, n.value, R), e.edges = R;
  }, S = (A) => {
    const T = A instanceof Function ? A([...e.nodes, ...e.edges]) : A;
    !e.initialized && !T.length || (M(T.filter(Qt)), L(T.filter(Ft)));
  }, Q = (A) => {
    let T = A instanceof Function ? A(e.nodes) : A;
    T = Array.isArray(T) ? T : [T];
    const R = Ul(T, c, e.hooks.error.trigger), j = [];
    for (const W of R)
      j.push(Rl(W));
    j.length && e.hooks.nodesChange.trigger(j);
  }, y = (A) => {
    let T = A instanceof Function ? A(e.edges) : A;
    T = Array.isArray(T) ? T : [T];
    const R = jr(
      T,
      e.isValidConnection,
      c,
      s,
      e.hooks.error.trigger,
      e.defaultEdgeOptions,
      e.nodes,
      e.edges
    ), j = [];
    for (const W of R)
      j.push(Rl(W));
    j.length && e.hooks.edgesChange.trigger(j);
  }, O = (A, T = !0, R = !1) => {
    const j = A instanceof Function ? A(e.nodes) : A, W = Array.isArray(j) ? j : [j], ie = [], ue = [];
    function me(we) {
      const $e = l(we);
      for (const Te of $e)
        (!Ve(Te.deletable) || Te.deletable) && ue.push(Bl(Te.id, Te.source, Te.target, Te.sourceHandle, Te.targetHandle));
    }
    function pe(we) {
      const $e = [];
      for (const Te of e.nodes)
        Te.parentNode === we && $e.push(Te);
      if ($e.length) {
        for (const Te of $e)
          ie.push(zl(Te.id));
        T && me($e);
        for (const Te of $e)
          pe(Te.id);
      }
    }
    for (const we of W) {
      const $e = typeof we == "string" ? c(we) : we;
      $e && (Ve($e.deletable) && !$e.deletable || (ie.push(zl($e.id)), T && me([$e]), R && pe($e.id)));
    }
    ue.length && e.hooks.edgesChange.trigger(ue), ie.length && e.hooks.nodesChange.trigger(ie);
  }, $ = (A) => {
    const T = A instanceof Function ? A(e.edges) : A, R = Array.isArray(T) ? T : [T], j = [];
    for (const W of R) {
      const ie = typeof W == "string" ? s(W) : W;
      ie && (Ve(ie.deletable) && !ie.deletable || j.push(
        Bl(
          typeof W == "string" ? W : W.id,
          ie.source,
          ie.target,
          ie.sourceHandle,
          ie.targetHandle
        )
      ));
    }
    e.hooks.edgesChange.trigger(j);
  }, X = (A, T, R = !0) => {
    const j = s(A.id);
    if (!j)
      return !1;
    const W = e.edges.indexOf(j), ie = Tm(A, T, j, R, e.hooks.error.trigger);
    if (ie) {
      const [ue] = jr(
        [ie],
        e.isValidConnection,
        c,
        s,
        e.hooks.error.trigger,
        e.defaultEdgeOptions,
        e.nodes,
        e.edges
      );
      return e.edges = e.edges.map((me, pe) => pe === W ? ue : me), Kr(e.connectionLookup, n.value, [ue]), ue;
    }
    return !1;
  }, U = (A, T, R = { replace: !1 }) => {
    const j = s(A);
    if (!j)
      return;
    const W = typeof T == "function" ? T(j) : T;
    j.data = R.replace ? W : { ...j.data, ...W };
  }, z = (A) => Ol(A, e.nodes), x = (A) => {
    const T = Ol(A, e.edges);
    return Kr(e.connectionLookup, n.value, T), T;
  }, V = (A, T, R = { replace: !1 }) => {
    const j = c(A);
    if (!j)
      return;
    const W = typeof T == "function" ? T(j) : T;
    R.replace ? e.nodes.splice(e.nodes.indexOf(j), 1, W) : Object.assign(j, W);
  }, ne = (A, T, R = { replace: !1 }) => {
    const j = c(A);
    if (!j)
      return;
    const W = typeof T == "function" ? T(j) : T;
    j.data = R.replace ? W : { ...j.data, ...W };
  }, H = (A, T, R = !1) => {
    R ? e.connectionClickStartHandle = A : e.connectionStartHandle = A, e.connectionEndHandle = null, e.connectionStatus = null, T && (e.connectionPosition = T);
  }, q = (A, T = null, R = null) => {
    e.connectionStartHandle && (e.connectionPosition = A, e.connectionEndHandle = T, e.connectionStatus = R);
  }, Y = (A, T) => {
    e.connectionPosition = { x: Number.NaN, y: Number.NaN }, e.connectionEndHandle = null, e.connectionStatus = null, T ? e.connectionClickStartHandle = null : e.connectionStartHandle = null;
  }, Z = (A) => {
    const T = im(A), R = T ? null : On(A) ? A : c(A.id);
    return !T && !R ? [null, null, T] : [T ? A : nr(R), R, T];
  }, ee = (A, T = !0, R = e.nodes) => {
    const [j, W, ie] = Z(A);
    if (!j)
      return [];
    const ue = [];
    for (const me of R || e.nodes) {
      if (!ie && (me.id === W.id || !me.computedPosition))
        continue;
      const pe = nr(me), we = or(pe, j);
      (T && we > 0 || we >= pe.width * pe.height || we >= Number(j.width) * Number(j.height)) && ue.push(me);
    }
    return ue;
  }, ae = (A, T, R = !0) => {
    const [j] = Z(A);
    if (!j)
      return !1;
    const W = or(j, T);
    return R && W > 0 || W >= Number(j.width) * Number(j.height);
  }, ye = (A) => {
    const { viewport: T, dimensions: R, d3Zoom: j, d3Selection: W, translateExtent: ie } = e;
    if (!j || !W || !A.x && !A.y)
      return !1;
    const ue = yn.translate(T.x + A.x, T.y + A.y).scale(T.zoom), me = [
      [0, 0],
      [R.width, R.height]
    ], pe = j.constrain()(ue, me, ie), we = e.viewport.x !== pe.x || e.viewport.y !== pe.y || e.viewport.zoom !== pe.k;
    return j.transform(W, pe), we;
  }, ve = (A) => {
    const T = A instanceof Function ? A(e) : A, R = [
      "d3Zoom",
      "d3Selection",
      "d3ZoomHandler",
      "viewportRef",
      "vueFlowRef",
      "dimensions",
      "hooks"
    ];
    Ve(T.defaultEdgeOptions) && (e.defaultEdgeOptions = T.defaultEdgeOptions);
    const j = T.modelValue || T.nodes || T.edges ? [] : void 0;
    j && (T.modelValue && j.push(...T.modelValue), T.nodes && j.push(...T.nodes), T.edges && j.push(...T.edges), S(j));
    const W = () => {
      Ve(T.maxZoom) && P(T.maxZoom), Ve(T.minZoom) && _(T.minZoom), Ve(T.translateExtent) && G(T.translateExtent);
    };
    for (const ie of Object.keys(T)) {
      const ue = ie, me = T[ue];
      ![...qm, ...R].includes(ue) && Ve(me) && (e[ue] = me);
    }
    Ji(() => e.d3Zoom).not.toBeNull().then(W), e.initialized || (e.initialized = !0);
  };
  return {
    updateNodePositions: d,
    updateNodeDimensions: f,
    setElements: S,
    setNodes: M,
    setEdges: L,
    addNodes: Q,
    addEdges: y,
    removeNodes: O,
    removeEdges: $,
    findNode: c,
    findEdge: s,
    updateEdge: X,
    updateEdgeData: U,
    updateNode: V,
    updateNodeData: ne,
    applyEdgeChanges: x,
    applyNodeChanges: z,
    addSelectedElements: m,
    addSelectedNodes: b,
    addSelectedEdges: w,
    setMinZoom: _,
    setMaxZoom: P,
    setTranslateExtent: G,
    setNodeExtent: K,
    setPaneClickDistance: N,
    removeSelectedElements: g,
    removeSelectedNodes: p,
    removeSelectedEdges: v,
    startConnection: H,
    updateConnection: q,
    endConnection: Y,
    setInteractive: C,
    setState: ve,
    getIntersectingNodes: ee,
    getIncomers: a,
    getOutgoers: i,
    getConnectedEdges: l,
    getHandleConnections: u,
    isNodeIntersecting: ae,
    panBy: ye,
    fitView: (A) => o.value.fitView(A),
    zoomIn: (A) => o.value.zoomIn(A),
    zoomOut: (A) => o.value.zoomOut(A),
    zoomTo: (A, T) => o.value.zoomTo(A, T),
    setViewport: (A, T) => o.value.setViewport(A, T),
    setTransform: (A, T) => o.value.setTransform(A, T),
    getViewport: () => o.value.getViewport(),
    getTransform: () => o.value.getTransform(),
    setCenter: (A, T, R) => o.value.setCenter(A, T, R),
    fitBounds: (A, T) => o.value.fitBounds(A, T),
    project: (A) => o.value.project(A),
    screenToFlowCoordinate: (A) => o.value.screenToFlowCoordinate(A),
    flowToScreenCoordinate: (A) => o.value.flowToScreenCoordinate(A),
    toObject: () => {
      const A = [], T = [];
      for (const R of e.nodes) {
        const {
          computedPosition: j,
          handleBounds: W,
          selected: ie,
          dimensions: ue,
          isParent: me,
          resizing: pe,
          dragging: we,
          events: $e,
          ...Te
        } = R;
        A.push(Te);
      }
      for (const R of e.edges) {
        const { selected: j, sourceNode: W, targetNode: ie, events: ue, ...me } = R;
        T.push(me);
      }
      return JSON.parse(
        JSON.stringify({
          nodes: A,
          edges: T,
          position: [e.viewport.x, e.viewport.y],
          zoom: e.viewport.zoom,
          viewport: e.viewport
        })
      );
    },
    fromObject: (A) => new Promise((T) => {
      const { nodes: R, edges: j, position: W, zoom: ie, viewport: ue } = A;
      R && M(R), j && L(j);
      const [me, pe] = ue?.x && ue?.y ? [ue.x, ue.y] : W ?? [null, null];
      if (me && pe) {
        const we = ue?.zoom || ie || e.viewport.zoom;
        return Ji(() => o.value.viewportInitialized).toBe(!0).then(() => {
          o.value.setViewport({
            x: me,
            y: pe,
            zoom: we
          }).then(() => {
            T(!0);
          });
        });
      } else
        T(!0);
    }),
    updateNodeInternals: r,
    viewportHelper: o,
    $reset: () => {
      const A = Tc();
      if (e.edges = [], e.nodes = [], e.d3Zoom && e.d3Selection) {
        const T = yn.translate(A.defaultViewport.x ?? 0, A.defaultViewport.y ?? 0).scale(on(A.defaultViewport.zoom ?? 1, A.minZoom, A.maxZoom)), R = e.viewportRef.getBoundingClientRect(), j = [
          [0, 0],
          [R.width, R.height]
        ], W = e.d3Zoom.constrain()(T, j, A.translateExtent);
        e.d3Zoom.transform(e.d3Selection, W);
      }
      ve(A);
    },
    $destroy: () => {
    }
  };
}
const Wm = ["data-id", "data-handleid", "data-nodeid", "data-handlepos"], Km = {
  name: "Handle",
  compatConfig: { MODE: 3 }
}, vt = /* @__PURE__ */ Ee({
  ...Km,
  props: {
    id: { default: null },
    type: {},
    position: { default: () => ce.Top },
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
      connectionEndHandle: u,
      vueFlowRef: c,
      nodesConnectable: s,
      noDragClassName: d,
      noPanClassName: f
    } = ze(), { id: h, node: b, nodeEl: w, connectedEdges: m } = Cc(), p = he(), v = De(() => typeof e.connectableStart < "u" ? e.connectableStart : !0), g = De(() => typeof e.connectableEnd < "u" ? e.connectableEnd : !0), _ = De(
      () => {
        var L, S, Q, y, O, $;
        return ((L = i.value) == null ? void 0 : L.nodeId) === h && ((S = i.value) == null ? void 0 : S.id) === e.id && ((Q = i.value) == null ? void 0 : Q.type) === o.value || ((y = u.value) == null ? void 0 : y.nodeId) === h && ((O = u.value) == null ? void 0 : O.id) === e.id && (($ = u.value) == null ? void 0 : $.type) === o.value;
      }
    ), P = De(
      () => {
        var L, S, Q;
        return ((L = l.value) == null ? void 0 : L.nodeId) === h && ((S = l.value) == null ? void 0 : S.id) === e.id && ((Q = l.value) == null ? void 0 : Q.type) === o.value;
      }
    ), { handlePointerDown: G, handleClick: K } = Nc({
      nodeId: h,
      handleId: e.id,
      isValidConnection: r,
      type: o
    }), N = oe(() => typeof e.connectable == "string" && e.connectable === "single" ? !m.value.some((L) => {
      const S = L[`${o.value}Handle`];
      return L[o.value] !== h ? !1 : S ? S === e.id : !0;
    }) : typeof e.connectable == "number" ? m.value.filter((L) => {
      const S = L[`${o.value}Handle`];
      return L[o.value] !== h ? !1 : S ? S === e.id : !0;
    }).length < e.connectable : typeof e.connectable == "function" ? e.connectable(b, m.value) : Ve(e.connectable) ? e.connectable : s.value);
    lt(() => {
      var L;
      if (!b.dimensions.width || !b.dimensions.height)
        return;
      const S = (L = b.handleBounds[o.value]) == null ? void 0 : L.find((z) => z.id === e.id);
      if (!c.value || S)
        return;
      const Q = c.value.querySelector(".vue-flow__transformationpane");
      if (!w.value || !p.value || !Q || !e.id)
        return;
      const y = w.value.getBoundingClientRect(), O = p.value.getBoundingClientRect(), $ = window.getComputedStyle(Q), { m22: X } = new window.DOMMatrixReadOnly($.transform), U = {
        id: e.id,
        position: e.position,
        x: (O.left - y.left) / X,
        y: (O.top - y.top) / X,
        type: o.value,
        nodeId: h,
        ...yr(p.value)
      };
      b.handleBounds[o.value] = [...b.handleBounds[o.value] ?? [], U];
    });
    function C(L) {
      const S = La(L);
      N.value && v.value && (S && L.button === 0 || !S) && G(L);
    }
    function M(L) {
      !h || !l.value && !v.value || N.value && K(L);
    }
    return t({
      handleClick: K,
      handlePointerDown: G,
      onClick: M,
      onPointerDown: C
    }), (L, S) => (D(), F("div", {
      ref_key: "handle",
      ref: p,
      "data-id": `${te(a)}-${te(h)}-${e.id}-${o.value}`,
      "data-handleid": e.id,
      "data-nodeid": te(h),
      "data-handlepos": L.position,
      class: Ne(["vue-flow__handle", [
        `vue-flow__handle-${L.position}`,
        `vue-flow__handle-${e.id}`,
        te(d),
        te(f),
        o.value,
        {
          connectable: N.value,
          connecting: P.value,
          connectablestart: v.value,
          connectableend: g.value,
          connectionindicator: N.value && (v.value && !_.value || g.value && _.value)
        }
      ]]),
      onMousedown: C,
      onTouchstartPassive: C,
      onClick: M
    }, [
      Pe(L.$slots, "default", { id: L.id })
    ], 42, Wm));
  }
}), _r = function({
  sourcePosition: e = ce.Bottom,
  targetPosition: t = ce.Top,
  label: n,
  connectable: o = !0,
  isValidTargetPos: r,
  isValidSourcePos: a,
  data: i
}) {
  const l = i.label ?? n;
  return [
    Ae(vt, { type: "target", position: t, connectable: o, isValidConnection: r }),
    typeof l != "string" && l ? Ae(l) : Ae(be, [l]),
    Ae(vt, { type: "source", position: e, connectable: o, isValidConnection: a })
  ];
};
_r.props = ["sourcePosition", "targetPosition", "label", "isValidTargetPos", "isValidSourcePos", "connectable", "data"];
_r.inheritAttrs = !1;
_r.compatConfig = { MODE: 3 };
const jm = _r, kr = function({
  targetPosition: e = ce.Top,
  label: t,
  connectable: n = !0,
  isValidTargetPos: o,
  data: r
}) {
  const a = r.label ?? t;
  return [
    Ae(vt, { type: "target", position: e, connectable: n, isValidConnection: o }),
    typeof a != "string" && a ? Ae(a) : Ae(be, [a])
  ];
};
kr.props = ["targetPosition", "label", "isValidTargetPos", "connectable", "data"];
kr.inheritAttrs = !1;
kr.compatConfig = { MODE: 3 };
const Zm = kr, xr = function({
  sourcePosition: e = ce.Bottom,
  label: t,
  connectable: n = !0,
  isValidSourcePos: o,
  data: r
}) {
  const a = r.label ?? t;
  return [
    typeof a != "string" && a ? Ae(a) : Ae(be, [a]),
    Ae(vt, { type: "source", position: e, connectable: n, isValidConnection: o })
  ];
};
xr.props = ["sourcePosition", "label", "isValidSourcePos", "connectable", "data"];
xr.inheritAttrs = !1;
xr.compatConfig = { MODE: 3 };
const Jm = xr, Qm = ["transform"], ey = ["width", "height", "x", "y", "rx", "ry"], ty = ["y"], ny = {
  name: "EdgeText",
  compatConfig: { MODE: 3 }
}, oy = /* @__PURE__ */ Ee({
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
    const t = he({ x: 0, y: 0, width: 0, height: 0 }), n = he(null), o = oe(() => `translate(${e.x - t.value.width / 2} ${e.y - t.value.height / 2})`);
    lt(r), xe([() => e.x, () => e.y, n, () => e.label], r);
    function r() {
      if (!n.value)
        return;
      const a = n.value.getBBox();
      (a.width !== t.value.width || a.height !== t.value.height) && (t.value = a);
    }
    return (a, i) => (D(), F("g", {
      transform: o.value,
      class: "vue-flow__edge-textwrapper"
    }, [
      a.labelShowBg ? (D(), F("rect", {
        key: 0,
        class: "vue-flow__edge-textbg",
        width: `${t.value.width + 2 * a.labelBgPadding[0]}px`,
        height: `${t.value.height + 2 * a.labelBgPadding[1]}px`,
        x: -a.labelBgPadding[0],
        y: -a.labelBgPadding[1],
        style: Re(a.labelBgStyle),
        rx: a.labelBgBorderRadius,
        ry: a.labelBgBorderRadius
      }, null, 12, ey)) : se("", !0),
      I("text", We(a.$attrs, {
        ref_key: "el",
        ref: n,
        class: "vue-flow__edge-text",
        y: t.value.height / 2,
        dy: "0.3em",
        style: a.labelStyle
      }), [
        Pe(a.$slots, "default", {}, () => [
          typeof a.label != "string" ? (D(), Me(Lt(a.label), { key: 0 })) : (D(), F(be, { key: 1 }, [
            bt(fe(a.label), 1)
          ], 64))
        ])
      ], 16, ty)
    ], 8, Qm));
  }
}), ry = ["id", "d", "marker-end", "marker-start"], iy = ["d", "stroke-width"], ay = {
  name: "BaseEdge",
  inheritAttrs: !1,
  compatConfig: { MODE: 3 }
}, Er = /* @__PURE__ */ Ee({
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
    const n = he(null), o = he(null), r = he(null), a = Ca();
    return t({
      pathEl: n,
      interactionEl: o,
      labelEl: r
    }), (i, l) => (D(), F(be, null, [
      I("path", We(te(a), {
        id: i.id,
        ref_key: "pathEl",
        ref: n,
        d: i.path,
        class: "vue-flow__edge-path",
        "marker-end": i.markerEnd,
        "marker-start": i.markerStart
      }), null, 16, ry),
      i.interactionWidth ? (D(), F("path", {
        key: 0,
        ref_key: "interactionEl",
        ref: o,
        fill: "none",
        d: i.path,
        "stroke-width": i.interactionWidth,
        "stroke-opacity": 0,
        class: "vue-flow__edge-interaction"
      }, null, 8, iy)) : se("", !0),
      i.label && i.labelX && i.labelY ? (D(), Me(oy, {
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
      }, null, 8, ["x", "y", "label", "label-show-bg", "label-bg-style", "label-bg-padding", "label-bg-border-radius", "label-style"])) : se("", !0)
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
  const u = e * 0.125 + r * 0.375 + i * 0.375 + n * 0.125, c = t * 0.125 + a * 0.375 + l * 0.375 + o * 0.125, s = Math.abs(u - e), d = Math.abs(c - t);
  return [u, c, s, d];
}
function No(e, t) {
  return e >= 0 ? 0.5 * e : t * 25 * Math.sqrt(-e);
}
function Kl({ pos: e, x1: t, y1: n, x2: o, y2: r, c: a }) {
  let i, l;
  switch (e) {
    case ce.Left:
      i = t - No(t - o, a), l = n;
      break;
    case ce.Right:
      i = t + No(o - t, a), l = n;
      break;
    case ce.Top:
      i = t, l = n - No(n - r, a);
      break;
    case ce.Bottom:
      i = t, l = n + No(r - n, a);
      break;
  }
  return [i, l];
}
function Ac(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: o = ce.Bottom,
    targetX: r,
    targetY: a,
    targetPosition: i = ce.Top,
    curvature: l = 0.25
  } = e, [u, c] = Kl({
    pos: o,
    x1: t,
    y1: n,
    x2: r,
    y2: a,
    c: l
  }), [s, d] = Kl({
    pos: i,
    x1: r,
    y1: a,
    x2: t,
    y2: n,
    c: l
  }), [f, h, b, w] = Dc({
    sourceX: t,
    sourceY: n,
    targetX: r,
    targetY: a,
    sourceControlX: u,
    sourceControlY: c,
    targetControlX: s,
    targetControlY: d
  });
  return [
    `M${t},${n} C${u},${c} ${s},${d} ${r},${a}`,
    f,
    h,
    b,
    w
  ];
}
function jl({ pos: e, x1: t, y1: n, x2: o, y2: r }) {
  let a, i;
  switch (e) {
    case ce.Left:
    case ce.Right:
      a = 0.5 * (t + o), i = n;
      break;
    case ce.Top:
    case ce.Bottom:
      a = t, i = 0.5 * (n + r);
      break;
  }
  return [a, i];
}
function Pc(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: o = ce.Bottom,
    targetX: r,
    targetY: a,
    targetPosition: i = ce.Top
  } = e, [l, u] = jl({
    pos: o,
    x1: t,
    y1: n,
    x2: r,
    y2: a
  }), [c, s] = jl({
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
    sourceControlY: u,
    targetControlX: c,
    targetControlY: s
  });
  return [
    `M${t},${n} C${l},${u} ${c},${s} ${r},${a}`,
    d,
    f,
    h,
    b
  ];
}
const Zl = {
  [ce.Left]: { x: -1, y: 0 },
  [ce.Right]: { x: 1, y: 0 },
  [ce.Top]: { x: 0, y: -1 },
  [ce.Bottom]: { x: 0, y: 1 }
};
function ly({
  source: e,
  sourcePosition: t = ce.Bottom,
  target: n
}) {
  return t === ce.Left || t === ce.Right ? e.x < n.x ? { x: 1, y: 0 } : { x: -1, y: 0 } : e.y < n.y ? { x: 0, y: 1 } : { x: 0, y: -1 };
}
function Jl(e, t) {
  return Math.sqrt((t.x - e.x) ** 2 + (t.y - e.y) ** 2);
}
function sy({
  source: e,
  sourcePosition: t = ce.Bottom,
  target: n,
  targetPosition: o = ce.Top,
  center: r,
  offset: a
}) {
  const i = Zl[t], l = Zl[o], u = { x: e.x + i.x * a, y: e.y + i.y * a }, c = { x: n.x + l.x * a, y: n.y + l.y * a }, s = ly({
    source: u,
    sourcePosition: t,
    target: c
  }), d = s.x !== 0 ? "x" : "y", f = s[d];
  let h, b, w;
  const m = { x: 0, y: 0 }, p = { x: 0, y: 0 }, [v, g, _, P] = Ic({
    sourceX: e.x,
    sourceY: e.y,
    targetX: n.x,
    targetY: n.y
  });
  if (i[d] * l[d] === -1) {
    b = r.x ?? v, w = r.y ?? g;
    const K = [
      { x: b, y: u.y },
      { x: b, y: c.y }
    ], N = [
      { x: u.x, y: w },
      { x: c.x, y: w }
    ];
    i[d] === f ? h = d === "x" ? K : N : h = d === "x" ? N : K;
  } else {
    const K = [{ x: u.x, y: c.y }], N = [{ x: c.x, y: u.y }];
    if (d === "x" ? h = i.x === f ? N : K : h = i.y === f ? K : N, t === o) {
      const Q = Math.abs(e[d] - n[d]);
      if (Q <= a) {
        const y = Math.min(a - 1, a - Q);
        i[d] === f ? m[d] = (u[d] > e[d] ? -1 : 1) * y : p[d] = (c[d] > n[d] ? -1 : 1) * y;
      }
    }
    if (t !== o) {
      const Q = d === "x" ? "y" : "x", y = i[d] === l[Q], O = u[Q] > c[Q], $ = u[Q] < c[Q];
      (i[d] === 1 && (!y && O || y && $) || i[d] !== 1 && (!y && $ || y && O)) && (h = d === "x" ? K : N);
    }
    const C = { x: u.x + m.x, y: u.y + m.y }, M = { x: c.x + p.x, y: c.y + p.y }, L = Math.max(Math.abs(C.x - h[0].x), Math.abs(M.x - h[0].x)), S = Math.max(Math.abs(C.y - h[0].y), Math.abs(M.y - h[0].y));
    L >= S ? (b = (C.x + M.x) / 2, w = h[0].y) : (b = h[0].x, w = (C.y + M.y) / 2);
  }
  return [[
    e,
    { x: u.x + m.x, y: u.y + m.y },
    ...h,
    { x: c.x + p.x, y: c.y + p.y },
    n
  ], b, w, _, P];
}
function uy(e, t, n, o) {
  const r = Math.min(Jl(e, t) / 2, Jl(t, n) / 2, o), { x: a, y: i } = t;
  if (e.x === a && a === n.x || e.y === i && i === n.y)
    return `L${a} ${i}`;
  if (e.y === i) {
    const c = e.x < n.x ? -1 : 1, s = e.y < n.y ? 1 : -1;
    return `L ${a + r * c},${i}Q ${a},${i} ${a},${i + r * s}`;
  }
  const l = e.x < n.x ? 1 : -1, u = e.y < n.y ? -1 : 1;
  return `L ${a},${i + r * u}Q ${a},${i} ${a + r * l},${i}`;
}
function da(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: o = ce.Bottom,
    targetX: r,
    targetY: a,
    targetPosition: i = ce.Top,
    borderRadius: l = 5,
    centerX: u,
    centerY: c,
    offset: s = 20
  } = e, [d, f, h, b, w] = sy({
    source: { x: t, y: n },
    sourcePosition: o,
    target: { x: r, y: a },
    targetPosition: i,
    center: { x: u, y: c },
    offset: s
  });
  return [d.reduce((p, v, g) => {
    let _;
    return g > 0 && g < d.length - 1 ? _ = uy(d[g - 1], v, d[g + 1], l) : _ = `${g === 0 ? "M" : "L"}${v.x} ${v.y}`, p += _, p;
  }, ""), f, h, b, w];
}
function cy(e) {
  const { sourceX: t, sourceY: n, targetX: o, targetY: r } = e, [a, i, l, u] = Ic({
    sourceX: t,
    sourceY: n,
    targetX: o,
    targetY: r
  });
  return [`M ${t},${n}L ${o},${r}`, a, i, l, u];
}
const dy = Ee({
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
}), fy = dy, hy = Ee({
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
        sourcePosition: e.sourcePosition ?? ce.Bottom,
        targetPosition: e.targetPosition ?? ce.Top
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
}), Oc = hy, py = Ee({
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
}), gy = py, vy = Ee({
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
        sourcePosition: e.sourcePosition ?? ce.Bottom,
        targetPosition: e.targetPosition ?? ce.Top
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
}), my = vy, yy = Ee({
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
        sourcePosition: e.sourcePosition ?? ce.Bottom,
        targetPosition: e.targetPosition ?? ce.Top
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
  const o = oe(() => (w) => t.value.get(w)), r = oe(() => (w) => n.value.get(w)), a = oe(() => {
    const w = {
      ..._y,
      ...e.edgeTypes
    }, m = Object.keys(w);
    for (const p of e.edges)
      p.type && !m.includes(p.type) && (w[p.type] = p.type);
    return w;
  }), i = oe(() => {
    const w = {
      ...wy,
      ...e.nodeTypes
    }, m = Object.keys(w);
    for (const p of e.nodes)
      p.type && !m.includes(p.type) && (w[p.type] = p.type);
    return w;
  }), l = oe(() => e.onlyRenderVisibleElements ? mc(
    e.nodes,
    {
      x: 0,
      y: 0,
      width: e.dimensions.width,
      height: e.dimensions.height
    },
    e.viewport,
    !0
  ) : e.nodes), u = oe(() => {
    if (e.onlyRenderVisibleElements) {
      const w = [];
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
        }) && w.push(m);
      }
      return w;
    }
    return e.edges;
  }), c = oe(() => [...l.value, ...u.value]), s = oe(() => {
    const w = [];
    for (const m of e.nodes)
      m.selected && w.push(m);
    return w;
  }), d = oe(() => {
    const w = [];
    for (const m of e.edges)
      m.selected && w.push(m);
    return w;
  }), f = oe(() => [
    ...s.value,
    ...d.value
  ]), h = oe(() => {
    const w = [];
    for (const m of e.nodes)
      m.dimensions.width && m.dimensions.height && m.handleBounds !== void 0 && w.push(m);
    return w;
  }), b = oe(
    () => l.value.length > 0 && h.value.length === l.value.length
  );
  return {
    getNode: o,
    getEdge: r,
    getElements: c,
    getEdgeTypes: a,
    getNodeTypes: i,
    getEdges: u,
    getNodes: l,
    getSelectedElements: f,
    getSelectedNodes: s,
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
    const l = oe(() => {
      const f = /* @__PURE__ */ new Map();
      for (const h of r.nodes)
        f.set(h.id, h);
      return f;
    }), u = oe(() => {
      const f = /* @__PURE__ */ new Map();
      for (const h of r.edges)
        f.set(h.id, h);
      return f;
    }), c = ky(r, l, u), s = Xm(r, l, u);
    s.setState({ ...r, ...n });
    const d = {
      ...a,
      ...c,
      ...s,
      ...ph(r),
      nodeLookup: l,
      edgeLookup: u,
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
    const u = Tt(Wl, null);
    typeof u < "u" && u !== null && (!i || u.id === i) && (l = u);
  }
  if (l || i && (l = t.get(i)), !l || i && l.id !== i) {
    const u = a ?? t.getId(), c = t.create(u, r);
    l = c, (n ?? $u(!0)).run(() => {
      xe(
        c.applyDefault,
        (d, f, h) => {
          const b = (m) => {
            c.applyNodeChanges(m);
          }, w = (m) => {
            c.applyEdgeChanges(m);
          };
          d ? (c.onNodesChange(b), c.onEdgesChange(w)) : (c.hooks.value.nodesChange.off(b), c.hooks.value.edgesChange.off(w)), h(() => {
            c.hooks.value.nodesChange.off(b), c.hooks.value.edgesChange.off(w);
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
    const u = kn();
    u?.type.name !== "VueFlow" && l.emits.error(new Ge(He.USEVUEFLOW_OPTIONS));
  }
  return l;
}
function xy(e) {
  const { emits: t, dimensions: n } = ze();
  let o;
  lt(() => {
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
}, $y = /* @__PURE__ */ Ee({
  ...Ey,
  props: {
    userSelectionRect: {}
  },
  setup(e) {
    return (t, n) => (D(), F("div", {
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
}, Cy = /* @__PURE__ */ Ee({
  ...Ny,
  setup(e) {
    const { emits: t, viewport: n, getSelectedNodes: o, noPanClassName: r, disableKeyboardA11y: a, userSelectionActive: i } = ze(), l = Mc(), u = he(null), c = Sc({
      el: u,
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
    lt(() => {
      var b;
      a.value || (b = u.value) == null || b.focus({ preventScroll: !0 });
    });
    const s = oe(() => za(o.value)), d = oe(() => ({
      width: `${s.value.width}px`,
      height: `${s.value.height}px`,
      top: `${s.value.y}px`,
      left: `${s.value.x}px`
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
    return (b, w) => !te(i) && s.value.width && s.value.height ? (D(), F("div", {
      key: 0,
      class: Ne(["vue-flow__nodesselection vue-flow__container", te(r)]),
      style: Re({ transform: `translate(${te(n).x}px,${te(n).y}px) scale(${te(n).zoom})` })
    }, [
      I("div", {
        ref_key: "el",
        ref: u,
        class: Ne([{ dragging: te(c) }, "vue-flow__nodesselection-rect"]),
        style: Re(d.value),
        tabIndex: te(a) ? void 0 : -1,
        onContextmenu: f,
        onKeydown: h
      }, null, 46, Sy)
    ], 6)) : se("", !0);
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
}, Iy = /* @__PURE__ */ Ee({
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
      elementsSelectable: u,
      nodesSelectionActive: c,
      getSelectedEdges: s,
      getSelectedNodes: d,
      removeNodes: f,
      removeEdges: h,
      selectionMode: b,
      deleteKeyCode: w,
      multiSelectionKeyCode: m,
      multiSelectionActive: p,
      edgeLookup: v,
      nodeLookup: g,
      connectionLookup: _,
      defaultEdgeOptions: P,
      connectionStartHandle: G,
      panOnDrag: K
    } = ze(), N = St(null), C = St(/* @__PURE__ */ new Set()), M = St(/* @__PURE__ */ new Set()), L = St(null), S = De(() => u.value && (e.isSelecting || a.value)), Q = De(() => G.value !== null);
    let y = !1, O = !1;
    const $ = Hn(w, { actInsideInputWithModifier: !1 }), X = Hn(m);
    xe($, (Y) => {
      Y && (f(d.value), h(s.value), c.value = !1);
    }), xe(X, (Y) => {
      p.value = Y;
    });
    function U(Y, Z) {
      return (ee) => {
        ee.target === Z && Y?.(ee);
      };
    }
    function z(Y) {
      if (y || Q.value) {
        y = !1;
        return;
      }
      r.paneClick(Y), i(), c.value = !1;
    }
    function x(Y) {
      var Z;
      if (Array.isArray(K.value) && ((Z = K.value) != null && Z.includes(2))) {
        Y.preventDefault();
        return;
      }
      r.paneContextMenu(Y);
    }
    function V(Y) {
      r.paneScroll(Y);
    }
    function ne(Y) {
      var Z, ee, ae;
      if (L.value = ((Z = t.value) == null ? void 0 : Z.getBoundingClientRect()) ?? null, !u.value || !e.isSelecting || Y.button !== 0 || Y.target !== N.value || !L.value)
        return;
      (ae = (ee = Y.target) == null ? void 0 : ee.setPointerCapture) == null || ae.call(ee, Y.pointerId);
      const { x: ye, y: ve } = My(Y, L.value);
      O = !0, y = !1, i(), l.value = {
        width: 0,
        height: 0,
        startX: ye,
        startY: ve,
        x: ye,
        y: ve
      }, r.selectionStart(Y);
    }
    function H(Y) {
      var Z;
      if (!L.value || !l.value)
        return;
      y = !0;
      const { x: ee, y: ae } = gt(Y, L.value), { startX: ye = 0, startY: ve = 0 } = l.value, _e = {
        startX: ye,
        startY: ve,
        x: ee < ye ? ee : ye,
        y: ae < ve ? ae : ve,
        width: Math.abs(ee - ye),
        height: Math.abs(ae - ve)
      }, re = C.value, le = M.value;
      C.value = new Set(
        mc(n.value, _e, o.value, b.value === Ra.Partial, !0).map(
          (T) => T.id
        )
      ), M.value = /* @__PURE__ */ new Set();
      const A = ((Z = P.value) == null ? void 0 : Z.selectable) ?? !0;
      for (const T of C.value) {
        const R = _.value.get(T);
        if (R)
          for (const { edgeId: j } of R.values()) {
            const W = v.value.get(j);
            W && (W.selectable ?? A) && M.value.add(j);
          }
      }
      if (!Xl(re, C.value)) {
        const T = zt(g.value, C.value, !0);
        r.nodesChange(T);
      }
      if (!Xl(le, M.value)) {
        const T = zt(v.value, M.value);
        r.edgesChange(T);
      }
      l.value = _e, a.value = !0, c.value = !1;
    }
    function q(Y) {
      var Z;
      Y.button !== 0 || !O || ((Z = Y.target) == null || Z.releasePointerCapture(Y.pointerId), !a.value && l.value && Y.target === N.value && z(Y), a.value = !1, l.value = null, c.value = C.value.size > 0, r.selectionEnd(Y), e.selectionKeyPressed && (y = !1), O = !1);
    }
    return (Y, Z) => (D(), F("div", {
      ref_key: "container",
      ref: N,
      class: Ne(["vue-flow__pane vue-flow__container", { selection: Y.isSelecting }]),
      onClick: Z[0] || (Z[0] = (ee) => S.value ? void 0 : U(z, N.value)(ee)),
      onContextmenu: Z[1] || (Z[1] = (ee) => U(x, N.value)(ee)),
      onWheelPassive: Z[2] || (Z[2] = (ee) => U(V, N.value)(ee)),
      onPointerenter: Z[3] || (Z[3] = (ee) => S.value ? void 0 : te(r).paneMouseEnter(ee)),
      onPointerdown: Z[4] || (Z[4] = (ee) => S.value ? ne(ee) : te(r).paneMouseMove(ee)),
      onPointermove: Z[5] || (Z[5] = (ee) => S.value ? H(ee) : te(r).paneMouseMove(ee)),
      onPointerup: Z[6] || (Z[6] = (ee) => S.value ? q(ee) : void 0),
      onPointerleave: Z[7] || (Z[7] = (ee) => te(r).paneMouseLeave(ee))
    }, [
      Pe(Y.$slots, "default"),
      te(a) && te(l) ? (D(), Me($y, {
        key: 0,
        "user-selection-rect": te(l)
      }, null, 8, ["user-selection-rect"])) : se("", !0),
      te(c) && te(d).length ? (D(), Me(Cy, { key: 1 })) : se("", !0)
    ], 34));
  }
}), Dy = {
  name: "Transform",
  compatConfig: { MODE: 3 }
}, Ay = /* @__PURE__ */ Ee({
  ...Dy,
  setup(e) {
    const { viewport: t, fitViewOnInit: n, fitViewOnInitDone: o } = ze(), r = oe(() => n.value ? !o.value : !1), a = oe(() => `translate(${t.value.x}px,${t.value.y}px) scale(${t.value.zoom})`);
    return (i, l) => (D(), F("div", {
      class: "vue-flow__transformationpane vue-flow__container",
      style: Re({ transform: a.value, opacity: r.value ? 0 : void 0 })
    }, [
      Pe(i.$slots, "default")
    ], 4));
  }
}), Py = {
  name: "Viewport",
  compatConfig: { MODE: 3 }
}, Oy = /* @__PURE__ */ Ee({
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
      panOnScroll: u,
      panOnScrollMode: c,
      panOnScrollSpeed: s,
      panOnDrag: d,
      zoomOnDoubleClick: f,
      zoomOnPinch: h,
      zoomOnScroll: b,
      preventScrolling: w,
      noWheelClassName: m,
      noPanClassName: p,
      emits: v,
      connectionStartHandle: g,
      userSelectionActive: _,
      paneDragging: P,
      d3Zoom: G,
      d3Selection: K,
      d3ZoomHandler: N,
      viewport: C,
      viewportRef: M,
      paneClickDistance: L
    } = ze();
    xy(M);
    const S = St(!1), Q = St(!1);
    let y = null, O = !1, $ = 0, X = {
      x: 0,
      y: 0,
      zoom: 0
    };
    const U = Hn(l), z = Hn(i), x = Hn(a), V = De(
      () => (!z.value || z.value && i.value === !0) && (U.value || d.value)
    ), ne = De(() => U.value || u.value), H = De(() => i.value === !0 && V.value !== !0), q = De(
      () => z.value && i.value !== !0 || _.value || H.value
    ), Y = De(() => g.value !== null);
    lt(() => {
      if (!M.value) {
        co("Viewport element is missing");
        return;
      }
      const ve = M.value, _e = ve.getBoundingClientRect(), re = Jv().clickDistance(L.value).scaleExtent([t.value, n.value]).translateExtent(r.value), le = ot(ve).call(re), A = le.on("wheel.zoom"), T = yn.translate(o.value.x ?? 0, o.value.y ?? 0).scale(on(o.value.zoom ?? 1, t.value, n.value)), R = [
        [0, 0],
        [_e.width, _e.height]
      ], j = re.constrain()(T, R, r.value);
      re.transform(le, j), re.wheelDelta(sa), G.value = re, K.value = le, N.value = A, C.value = { x: j.x, y: j.y, zoom: j.k }, re.on("start", (W) => {
        var ie;
        if (!W.sourceEvent)
          return null;
        $ = W.sourceEvent.button, S.value = !0;
        const ue = ae(W.transform);
        ((ie = W.sourceEvent) == null ? void 0 : ie.type) === "mousedown" && (P.value = !0), X = ue, v.viewportChangeStart(ue), v.moveStart({ event: W, flowTransform: ue });
      }), re.on("end", (W) => {
        if (!W.sourceEvent)
          return null;
        if (S.value = !1, P.value = !1, Z(V.value, $ ?? 0) && !O && v.paneContextMenu(W.sourceEvent), O = !1, ee(X, W.transform)) {
          const ie = ae(W.transform);
          X = ie, v.viewportChangeEnd(ie), v.moveEnd({ event: W, flowTransform: ie });
        }
      }), re.filter((W) => {
        var ie;
        const ue = x.value || b.value, me = h.value && W.ctrlKey, pe = W.button, we = W.type === "wheel";
        if (pe === 1 && W.type === "mousedown" && (ye(W, "vue-flow__node") || ye(W, "vue-flow__edge")))
          return !0;
        if (!V.value && !ue && !ne.value && !f.value && !h.value || _.value || Y.value && !we || !f.value && W.type === "dblclick" || ye(W, m.value) && we || ye(W, p.value) && (!we || ne.value && we && !x.value) || !h.value && W.ctrlKey && we || !ue && !ne.value && !me && we)
          return !1;
        if (!h && W.type === "touchstart" && ((ie = W.touches) == null ? void 0 : ie.length) > 1)
          return W.preventDefault(), !1;
        if (!V.value && (W.type === "mousedown" || W.type === "touchstart") || H.value && Array.isArray(d.value) && d.value.includes(0) && pe === 0 || Array.isArray(d.value) && !d.value.includes(pe) && (W.type === "mousedown" || W.type === "touchstart"))
          return !1;
        const $e = Array.isArray(d.value) && d.value.includes(pe) || i.value === !0 && Array.isArray(d.value) && !d.value.includes(0) || !pe || pe <= 1;
        return (!W.ctrlKey || U.value || we) && $e;
      }), xe(
        [_, V],
        () => {
          _.value && !S.value ? re.on("zoom", null) : _.value || re.on("zoom", (W) => {
            C.value = { x: W.transform.x, y: W.transform.y, zoom: W.transform.k };
            const ie = ae(W.transform);
            O = Z(V.value, $ ?? 0), v.viewportChange(ie), v.move({ event: W, flowTransform: ie });
          });
        },
        { immediate: !0 }
      ), xe(
        [_, ne, c, x, h, w, m],
        () => {
          ne.value && !x.value && !_.value ? le.on(
            "wheel.zoom",
            (W) => {
              if (ye(W, m.value))
                return !1;
              const ie = x.value || b.value, ue = h.value && W.ctrlKey;
              if (!(!w.value || ne.value || ie || ue))
                return !1;
              W.preventDefault(), W.stopImmediatePropagation();
              const pe = le.property("__zoom").k || 1, we = no();
              if (!U.value && W.ctrlKey && h.value && we) {
                const xn = ht(W), Cr = sa(W), an = pe * 2 ** Cr;
                re.scaleTo(le, an, xn, W);
                return;
              }
              const $e = W.deltaMode === 1 ? 20 : 1;
              let Te = c.value === Vn.Vertical ? 0 : W.deltaX * $e, ct = c.value === Vn.Horizontal ? 0 : W.deltaY * $e;
              !we && W.shiftKey && c.value !== Vn.Vertical && !Te && ct && (Te = ct, ct = 0), re.translateBy(
                le,
                -(Te / pe) * s.value,
                -(ct / pe) * s.value
              );
              const Ye = ae(le.property("__zoom"));
              y && clearTimeout(y), Q.value ? (v.move({ event: W, flowTransform: Ye }), v.viewportChange(Ye), y = setTimeout(() => {
                v.moveEnd({ event: W, flowTransform: Ye }), v.viewportChangeEnd(Ye), Q.value = !1;
              }, 150)) : (Q.value = !0, v.moveStart({ event: W, flowTransform: Ye }), v.viewportChangeStart(Ye));
            },
            { passive: !1 }
          ) : typeof A < "u" && le.on(
            "wheel.zoom",
            function(W, ie) {
              const ue = !w.value && W.type === "wheel" && !W.ctrlKey, me = x.value || b.value, pe = h.value && W.ctrlKey;
              if (!me && !u.value && !pe && W.type === "wheel" || ue || ye(W, m.value))
                return null;
              W.preventDefault(), A.call(this, W, ie);
            },
            { passive: !1 }
          );
        },
        { immediate: !0 }
      );
    });
    function Z(ve, _e) {
      return _e === 2 && Array.isArray(ve) && ve.includes(2);
    }
    function ee(ve, _e) {
      return ve.x !== _e.x && !Number.isNaN(_e.x) || ve.y !== _e.y && !Number.isNaN(_e.y) || ve.zoom !== _e.k && !Number.isNaN(_e.k);
    }
    function ae(ve) {
      return {
        x: ve.x,
        y: ve.y,
        zoom: ve.k
      };
    }
    function ye(ve, _e) {
      return ve.target.closest(`.${_e}`);
    }
    return (ve, _e) => (D(), F("div", {
      ref_key: "viewportRef",
      ref: M,
      class: "vue-flow__viewport vue-flow__container"
    }, [
      Ie(Iy, {
        "is-selecting": q.value,
        "selection-key-pressed": te(z),
        class: Ne({
          connecting: Y.value,
          dragging: te(P),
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
}, Vy = /* @__PURE__ */ Ee({
  ...Ly,
  setup(e) {
    const { id: t, disableKeyboardA11y: n, ariaLiveMessage: o } = ze();
    return (r, a) => (D(), F(be, null, [
      I("div", {
        id: `${te(sc)}-${te(t)}`,
        style: { display: "none" }
      }, " Press enter or space to select a node. " + fe(te(n) ? "" : "You can then use the arrow keys to move the node around.") + " You can then use the arrow keys to move the node around, press delete to remove it and press escape to cancel. ", 9, Ry),
      I("div", {
        id: `${te(uc)}-${te(t)}`,
        style: { display: "none" }
      }, " Press enter or space to select an edge. You can then press delete to remove it or press escape to cancel. ", 8, zy),
      te(n) ? se("", !0) : (D(), F("div", {
        key: 0,
        id: `${te(rm)}-${te(t)}`,
        "aria-live": "assertive",
        "aria-atomic": "true",
        style: { position: "absolute", width: "1px", height: "1px", margin: "-1px", border: "0", padding: "0", overflow: "hidden", clip: "rect(0px, 0px, 0px, 0px)", "clip-path": "inset(100%)" }
      }, fe(te(o)), 9, By))
    ], 64));
  }
});
function Hy() {
  const e = ze();
  xe(
    () => e.viewportHelper.value.viewportInitialized,
    (t) => {
      t && setTimeout(() => {
        e.emits.init(e), e.emits.paneReady(e);
      }, 1);
    }
  );
}
function Fy(e, t, n) {
  return n === ce.Left ? e - t : n === ce.Right ? e + t : e;
}
function Gy(e, t, n) {
  return n === ce.Top ? e - t : n === ce.Bottom ? e + t : e;
}
const Va = function({
  radius: e = 10,
  centerX: t = 0,
  centerY: n = 0,
  position: o = ce.Top,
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
const Ql = Va, Yy = Ee({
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
      getEdgeTypes: u,
      removeSelectedEdges: c,
      findEdge: s,
      findNode: d,
      isValidConnection: f,
      multiSelectionActive: h,
      disableKeyboardA11y: b,
      elementsSelectable: w,
      edgesUpdatable: m,
      edgesFocusable: p,
      hooks: v
    } = ze(), g = oe(() => s(e.id)), { emit: _, on: P } = Pm(g.value, a), G = Tt(wr), K = kn(), N = he(!1), C = he(!1), M = he(""), L = he(null), S = he("source"), Q = he(null), y = De(
      () => typeof g.value.selectable > "u" ? w.value : g.value.selectable
    ), O = De(() => typeof g.value.updatable > "u" ? m.value : g.value.updatable), $ = De(() => typeof g.value.focusable > "u" ? p.value : g.value.focusable);
    It(Im, e.id), It(Dm, Q);
    const X = oe(() => g.value.class instanceof Function ? g.value.class(g.value) : g.value.class), U = oe(() => g.value.style instanceof Function ? g.value.style(g.value) : g.value.style), z = oe(() => {
      const T = g.value.type || "default", R = G?.[`edge-${T}`];
      if (R)
        return R;
      let j = g.value.template ?? u.value[T];
      if (typeof j == "string" && K) {
        const W = Object.keys(K.appContext.components);
        W && W.includes(T) && (j = Wo(T, !1));
      }
      return j && typeof j != "string" ? j : (a.error(new Ge(He.EDGE_TYPE_MISSING, j)), !1);
    }), { handlePointerDown: x } = Nc({
      nodeId: M,
      handleId: L,
      type: S,
      isValidConnection: f,
      edgeUpdaterType: S,
      onEdgeUpdate: H,
      onEdgeUpdateEnd: q
    });
    return () => {
      const T = d(g.value.source), R = d(g.value.target), j = "pathOptions" in g.value ? g.value.pathOptions : {};
      if (!T && !R)
        return a.error(new Ge(He.EDGE_SOURCE_TARGET_MISSING, g.value.id, g.value.source, g.value.target)), null;
      if (!T)
        return a.error(new Ge(He.EDGE_SOURCE_MISSING, g.value.id, g.value.source)), null;
      if (!R)
        return a.error(new Ge(He.EDGE_TARGET_MISSING, g.value.id, g.value.target)), null;
      if (!g.value || g.value.hidden || T.hidden || R.hidden)
        return null;
      let W;
      o.value === Ht.Strict ? W = T.handleBounds.source : W = [...T.handleBounds.source || [], ...T.handleBounds.target || []];
      const ie = Hl(W, g.value.sourceHandle);
      let ue;
      o.value === Ht.Strict ? ue = R.handleBounds.target : ue = [...R.handleBounds.target || [], ...R.handleBounds.source || []];
      const me = Hl(ue, g.value.targetHandle), pe = ie?.position || ce.Bottom, we = me?.position || ce.Top, { x: $e, y: Te } = bn(T, ie, pe), { x: ct, y: Ye } = bn(R, me, we);
      return g.value.sourceX = $e, g.value.sourceY = Te, g.value.targetX = ct, g.value.targetY = Ye, Ae(
        "g",
        {
          ref: Q,
          key: e.id,
          "data-id": e.id,
          class: [
            "vue-flow__edge",
            `vue-flow__edge-${z.value === !1 ? "default" : g.value.type || "default"}`,
            l.value,
            X.value,
            {
              updating: N.value,
              selected: g.value.selected,
              animated: g.value.animated,
              inactive: !y.value && !v.value.edgeClick.hasListeners()
            }
          ],
          tabIndex: $.value ? 0 : void 0,
          "aria-label": g.value.ariaLabel === null ? void 0 : g.value.ariaLabel ?? `Edge from ${g.value.source} to ${g.value.target}`,
          "aria-describedby": $.value ? `${uc}-${t}` : void 0,
          "aria-roledescription": "edge",
          role: $.value ? "group" : "img",
          ...g.value.domAttributes,
          onClick: Z,
          onContextmenu: ee,
          onDblclick: ae,
          onMouseenter: ye,
          onMousemove: ve,
          onMouseleave: _e,
          onKeyDown: $.value ? A : void 0
        },
        [
          C.value ? null : Ae(z.value === !1 ? u.value.default : z.value, {
            id: e.id,
            sourceNode: T,
            targetNode: R,
            source: g.value.source,
            target: g.value.target,
            type: g.value.type,
            updatable: O.value,
            selected: g.value.selected,
            animated: g.value.animated,
            label: g.value.label,
            labelStyle: g.value.labelStyle,
            labelShowBg: g.value.labelShowBg,
            labelBgStyle: g.value.labelBgStyle,
            labelBgPadding: g.value.labelBgPadding,
            labelBgBorderRadius: g.value.labelBgBorderRadius,
            data: g.value.data,
            events: { ...g.value.events, ...P },
            style: U.value,
            markerStart: `url('#${to(g.value.markerStart, t)}')`,
            markerEnd: `url('#${to(g.value.markerEnd, t)}')`,
            sourcePosition: pe,
            targetPosition: we,
            sourceX: $e,
            sourceY: Te,
            targetX: ct,
            targetY: Ye,
            sourceHandleId: g.value.sourceHandle,
            targetHandleId: g.value.targetHandle,
            interactionWidth: g.value.interactionWidth,
            ...j
          }),
          [
            O.value === "source" || O.value === !0 ? [
              Ae(
                "g",
                {
                  onMousedown: re,
                  onMouseenter: V,
                  onMouseout: ne
                },
                Ae(Ql, {
                  position: pe,
                  centerX: $e,
                  centerY: Te,
                  radius: r.value,
                  type: "source",
                  "data-type": "source"
                })
              )
            ] : null,
            O.value === "target" || O.value === !0 ? [
              Ae(
                "g",
                {
                  onMousedown: le,
                  onMouseenter: V,
                  onMouseout: ne
                },
                Ae(Ql, {
                  position: we,
                  centerX: ct,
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
    function V() {
      N.value = !0;
    }
    function ne() {
      N.value = !1;
    }
    function H(T, R) {
      _.update({ event: T, edge: g.value, connection: R });
    }
    function q(T) {
      _.updateEnd({ event: T, edge: g.value }), C.value = !1;
    }
    function Y(T, R) {
      T.button === 0 && (C.value = !0, M.value = R ? g.value.target : g.value.source, L.value = (R ? g.value.targetHandle : g.value.sourceHandle) ?? null, S.value = R ? "target" : "source", _.updateStart({ event: T, edge: g.value }), x(T));
    }
    function Z(T) {
      var R;
      const j = { event: T, edge: g.value };
      y.value && (i.value = !1, g.value.selected && h.value ? (c([g.value]), (R = Q.value) == null || R.blur()) : n([g.value])), _.click(j);
    }
    function ee(T) {
      _.contextMenu({ event: T, edge: g.value });
    }
    function ae(T) {
      _.doubleClick({ event: T, edge: g.value });
    }
    function ye(T) {
      _.mouseEnter({ event: T, edge: g.value });
    }
    function ve(T) {
      _.mouseMove({ event: T, edge: g.value });
    }
    function _e(T) {
      _.mouseLeave({ event: T, edge: g.value });
    }
    function re(T) {
      Y(T, !0);
    }
    function le(T) {
      Y(T, !1);
    }
    function A(T) {
      var R;
      !b.value && cc.includes(T.key) && y.value && (T.key === "Escape" ? ((R = Q.value) == null || R.blur(), c([s(e.id)])) : n([s(e.id)]));
    }
  }
}), Uy = Yy, qy = Ee({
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
      connectionLineOptions: u,
      connectionStatus: c,
      viewport: s,
      findNode: d
    } = ze(), f = (e = Tt(wr)) == null ? void 0 : e["connection-line"], h = oe(() => {
      var v;
      return d((v = o.value) == null ? void 0 : v.nodeId);
    }), b = oe(() => {
      var v;
      return d((v = r.value) == null ? void 0 : v.nodeId) ?? null;
    }), w = oe(() => ({
      x: (a.value.x - s.value.x) / s.value.zoom,
      y: (a.value.y - s.value.y) / s.value.zoom
    })), m = oe(
      () => u.value.markerStart ? `url(#${to(u.value.markerStart, t)})` : ""
    ), p = oe(
      () => u.value.markerEnd ? `url(#${to(u.value.markerEnd, t)})` : ""
    );
    return () => {
      var v, g, _;
      if (!h.value || !o.value)
        return null;
      const P = o.value.id, G = o.value.type, K = h.value.handleBounds;
      let N = K?.[G] ?? [];
      if (n.value === Ht.Loose) {
        const U = K?.[G === "source" ? "target" : "source"] ?? [];
        N = [...N, ...U];
      }
      if (!N)
        return null;
      const C = (P ? N.find((U) => U.id === P) : N[0]) ?? null, M = C?.position ?? ce.Top, { x: L, y: S } = bn(h.value, C, M);
      let Q = null;
      b.value && (n.value === Ht.Strict ? Q = ((v = b.value.handleBounds[G === "source" ? "target" : "source"]) == null ? void 0 : v.find(
        (U) => {
          var z;
          return U.id === ((z = r.value) == null ? void 0 : z.id);
        }
      )) || null : Q = ((g = [...b.value.handleBounds.source ?? [], ...b.value.handleBounds.target ?? []]) == null ? void 0 : g.find(
        (U) => {
          var z;
          return U.id === ((z = r.value) == null ? void 0 : z.id);
        }
      )) || null);
      const y = ((_ = r.value) == null ? void 0 : _.position) ?? (M ? ua[M] : null);
      if (!M || !y)
        return null;
      const O = i.value ?? u.value.type ?? Yt.Bezier;
      let $ = "";
      const X = {
        sourceX: L,
        sourceY: S,
        sourcePosition: M,
        targetX: w.value.x,
        targetY: w.value.y,
        targetPosition: y
      };
      return O === Yt.Bezier ? [$] = Ac(X) : O === Yt.Step ? [$] = da({
        ...X,
        borderRadius: 0
      }) : O === Yt.SmoothStep ? [$] = da(X) : O === Yt.SimpleBezier ? [$] = Pc(X) : $ = `M${L},${S} ${w.value.x},${w.value.y}`, Ae(
        "svg",
        { class: "vue-flow__edges vue-flow__connectionline vue-flow__container" },
        Ae(
          "g",
          { class: "vue-flow__connection" },
          f ? Ae(f, {
            sourceX: L,
            sourceY: S,
            sourcePosition: M,
            targetX: w.value.x,
            targetY: w.value.y,
            targetPosition: y,
            sourceNode: h.value,
            sourceHandle: C,
            targetNode: b.value,
            targetHandle: Q,
            markerEnd: p.value,
            markerStart: m.value,
            connectionStatus: c.value
          }) : Ae("path", {
            d: $,
            class: [u.value.class, c.value, "vue-flow__connection-path"],
            style: {
              ...l.value,
              ...u.value.style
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
}, jy = /* @__PURE__ */ Ee({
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
    return (t, n) => (D(), F("marker", {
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
      t.type === te(Jn).ArrowClosed ? (D(), F("polyline", {
        key: 0,
        style: Re({
          stroke: t.color,
          fill: t.color,
          strokeWidth: t.strokeWidth
        }),
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        points: "-5,-4 0,0 -5,4 -5,-4"
      }, null, 4)) : se("", !0),
      t.type === te(Jn).Arrow ? (D(), F("polyline", {
        key: 1,
        style: Re({
          stroke: t.color,
          strokeWidth: t.strokeWidth
        }),
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        fill: "none",
        points: "-5,-4 0,0 -5,4"
      }, null, 4)) : se("", !0)
    ], 8, Wy));
  }
}), Zy = {
  class: "vue-flow__marker vue-flow__container",
  "aria-hidden": "true"
}, Jy = {
  name: "MarkerDefinitions",
  compatConfig: { MODE: 3 }
}, Qy = /* @__PURE__ */ Ee({
  ...Jy,
  setup(e) {
    const { id: t, edges: n, connectionLineOptions: o, defaultMarkerColor: r } = ze(), a = oe(() => {
      const i = /* @__PURE__ */ new Set(), l = [], u = (c) => {
        if (c) {
          const s = to(c, t);
          i.has(s) || (typeof c == "object" ? l.push({ ...c, id: s, color: c.color || r.value }) : l.push({ id: s, color: r.value, type: c }), i.add(s));
        }
      };
      for (const c of [o.value.markerEnd, o.value.markerStart])
        u(c);
      for (const c of n.value)
        for (const s of [c.markerStart, c.markerEnd])
          u(s);
      return l.sort((c, s) => c.id.localeCompare(s.id));
    });
    return (i, l) => (D(), F("svg", Zy, [
      I("defs", null, [
        (D(!0), F(be, null, Se(a.value, (u) => (D(), Me(jy, {
          id: u.id,
          key: u.id,
          type: u.type,
          color: u.color,
          width: u.width,
          height: u.height,
          markerUnits: u.markerUnits,
          "stroke-width": u.strokeWidth,
          orient: u.orient
        }, null, 8, ["id", "type", "color", "width", "height", "markerUnits", "stroke-width", "orient"]))), 128))
      ])
    ]));
  }
}), eb = {
  name: "Edges",
  compatConfig: { MODE: 3 }
}, tb = /* @__PURE__ */ Ee({
  ...eb,
  setup(e) {
    const { findNode: t, getEdges: n, elevateEdgesOnSelect: o } = ze();
    return (r, a) => (D(), F(be, null, [
      Ie(Qy),
      (D(!0), F(be, null, Se(te(n), (i) => (D(), F("svg", {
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
}), nb = Ee({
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
      addSelectedNodes: u,
      updateNodeDimensions: c,
      onUpdateNodeInternals: s,
      getNodeTypes: d,
      nodeExtent: f,
      elevateNodesOnSelect: h,
      disableKeyboardA11y: b,
      ariaLiveMessage: w,
      snapToGrid: m,
      snapGrid: p,
      nodeDragThreshold: v,
      nodesDraggable: g,
      elementsSelectable: _,
      nodesConnectable: P,
      nodesFocusable: G,
      hooks: K
    } = ze(), N = he(null);
    It($c, N), It(Ec, e.id);
    const C = Tt(wr), M = kn(), L = Mc(), { node: S, parentNode: Q } = Cc(e.id), { emit: y, on: O } = Bm(S, i), $ = De(() => typeof S.draggable > "u" ? g.value : S.draggable), X = De(() => typeof S.selectable > "u" ? _.value : S.selectable), U = De(() => typeof S.connectable > "u" ? P.value : S.connectable), z = De(() => typeof S.focusable > "u" ? G.value : S.focusable), x = oe(
      () => X.value || $.value || K.value.nodeClick.hasListeners() || K.value.nodeDoubleClick.hasListeners() || K.value.nodeMouseEnter.hasListeners() || K.value.nodeMouseMove.hasListeners() || K.value.nodeMouseLeave.hasListeners()
    ), V = De(() => !!S.dimensions.width && !!S.dimensions.height), ne = oe(() => {
      const R = S.type || "default", j = C?.[`node-${R}`];
      if (j)
        return j;
      let W = S.template || d.value[R];
      if (typeof W == "string" && M) {
        const ie = Object.keys(M.appContext.components);
        ie && ie.includes(R) && (W = Wo(R, !1));
      }
      return W && typeof W != "string" ? W : (i.error(new Ge(He.NODE_TYPE_MISSING, W)), !1);
    }), H = Sc({
      id: e.id,
      el: N,
      disabled: () => !$.value,
      selectable: X,
      dragHandle: () => S.dragHandle,
      onStart(R) {
        y.dragStart(R);
      },
      onDrag(R) {
        y.drag(R);
      },
      onStop(R) {
        y.dragStop(R);
      },
      onClick(R) {
        A(R);
      }
    }), q = oe(() => S.class instanceof Function ? S.class(S) : S.class), Y = oe(() => {
      const R = (S.style instanceof Function ? S.style(S) : S.style) || {}, j = S.width instanceof Function ? S.width(S) : S.width, W = S.height instanceof Function ? S.height(S) : S.height;
      return !R.width && j && (R.width = typeof j == "string" ? j : `${j}px`), !R.height && W && (R.height = typeof W == "string" ? W : `${W}px`), R;
    }), Z = De(() => Number(S.zIndex ?? Y.value.zIndex ?? 0));
    return s((R) => {
      (R.includes(e.id) || !R.length) && ae();
    }), lt(() => {
      xe(
        () => S.hidden,
        (R = !1, j, W) => {
          !R && N.value && (e.resizeObserver.observe(N.value), W(() => {
            N.value && e.resizeObserver.unobserve(N.value);
          }));
        },
        { immediate: !0, flush: "post" }
      );
    }), xe([() => S.type, () => S.sourcePosition, () => S.targetPosition], () => {
      Ze(() => {
        c([{ id: e.id, nodeElement: N.value, forceUpdate: !0 }]);
      });
    }), xe(
      [
        () => S.position.x,
        () => S.position.y,
        () => {
          var R;
          return (R = Q.value) == null ? void 0 : R.computedPosition.x;
        },
        () => {
          var R;
          return (R = Q.value) == null ? void 0 : R.computedPosition.y;
        },
        () => {
          var R;
          return (R = Q.value) == null ? void 0 : R.computedPosition.z;
        },
        Z,
        () => S.selected,
        () => S.dimensions.height,
        () => S.dimensions.width,
        () => {
          var R;
          return (R = Q.value) == null ? void 0 : R.dimensions.height;
        },
        () => {
          var R;
          return (R = Q.value) == null ? void 0 : R.dimensions.width;
        }
      ],
      ([R, j, W, ie, ue, me]) => {
        const pe = {
          x: R,
          y: j,
          z: me + (h.value && S.selected ? 1e3 : 0)
        };
        typeof W < "u" && typeof ie < "u" ? S.computedPosition = hm({ x: W, y: ie, z: ue }, pe) : S.computedPosition = pe;
      },
      { flush: "post", immediate: !0 }
    ), xe([() => S.extent, f], ([R, j], [W, ie]) => {
      (R !== W || j !== ie) && ee();
    }), S.extent === "parent" || typeof S.extent == "object" && "range" in S.extent && S.extent.range === "parent" ? Ji(() => V).toBe(!0).then(ee) : ee(), () => S.hidden ? null : Ae(
      "div",
      {
        ref: N,
        "data-id": S.id,
        class: [
          "vue-flow__node",
          `vue-flow__node-${ne.value === !1 ? "default" : S.type || "default"}`,
          {
            [n.value]: $.value,
            dragging: H?.value,
            draggable: $.value,
            selected: S.selected,
            selectable: X.value,
            parent: S.isParent
          },
          q.value
        ],
        style: {
          visibility: V.value ? "visible" : "hidden",
          zIndex: S.computedPosition.z ?? Z.value,
          transform: `translate(${S.computedPosition.x}px,${S.computedPosition.y}px)`,
          pointerEvents: x.value ? "all" : "none",
          ...Y.value
        },
        tabIndex: z.value ? 0 : void 0,
        role: z.value ? "group" : void 0,
        "aria-describedby": b.value ? void 0 : `${sc}-${t}`,
        "aria-label": S.ariaLabel,
        "aria-roledescription": "node",
        ...S.domAttributes,
        onMouseenter: ye,
        onMousemove: ve,
        onMouseleave: _e,
        onContextmenu: re,
        onClick: A,
        onDblclick: le,
        onKeydown: T
      },
      [
        Ae(ne.value === !1 ? d.value.default : ne.value, {
          id: S.id,
          type: S.type,
          data: S.data,
          events: { ...S.events, ...O },
          selected: S.selected,
          resizing: S.resizing,
          dragging: H.value,
          connectable: U.value,
          position: S.computedPosition,
          dimensions: S.dimensions,
          isValidTargetPos: S.isValidTargetPos,
          isValidSourcePos: S.isValidSourcePos,
          parent: S.parentNode,
          parentNodeId: S.parentNode,
          zIndex: S.computedPosition.z ?? Z.value,
          targetPosition: S.targetPosition,
          sourcePosition: S.sourcePosition,
          label: S.label,
          dragHandle: S.dragHandle,
          onUpdateNodeInternals: ae
        })
      ]
    );
    function ee() {
      const R = S.computedPosition, { computedPosition: j, position: W } = Ba(
        S,
        m.value ? br(R, p.value) : R,
        i.error,
        f.value,
        Q.value
      );
      (S.computedPosition.x !== j.x || S.computedPosition.y !== j.y) && (S.computedPosition = { ...S.computedPosition, ...j }), (S.position.x !== W.x || S.position.y !== W.y) && (S.position = W);
    }
    function ae() {
      N.value && c([{ id: e.id, nodeElement: N.value, forceUpdate: !0 }]);
    }
    function ye(R) {
      H?.value || y.mouseEnter({ event: R, node: S });
    }
    function ve(R) {
      H?.value || y.mouseMove({ event: R, node: S });
    }
    function _e(R) {
      H?.value || y.mouseLeave({ event: R, node: S });
    }
    function re(R) {
      return y.contextMenu({ event: R, node: S });
    }
    function le(R) {
      return y.doubleClick({ event: R, node: S });
    }
    function A(R) {
      X.value && (!o.value || !$.value || v.value > 0) && ca(
        S,
        a.value,
        u,
        l,
        r,
        !1,
        N.value
      ), y.click({ event: R, node: S });
    }
    function T(R) {
      if (!(la(R) || b.value))
        if (cc.includes(R.key) && X.value) {
          const j = R.key === "Escape";
          ca(
            S,
            a.value,
            u,
            l,
            r,
            j,
            N.value
          );
        } else $.value && S.selected && pn[R.key] && (R.preventDefault(), w.value = `Moved selected node ${R.key.replace("Arrow", "").toLowerCase()}. New position, x: ${~~S.position.x}, y: ${~~S.position.y}`, L(
          {
            x: pn[R.key].x,
            y: pn[R.key].y
          },
          R.shiftKey
        ));
    }
  }
}), ob = nb;
function rb(e = { includeHiddenNodes: !1 }) {
  const { nodes: t } = ze();
  return oe(() => {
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
}, lb = /* @__PURE__ */ Ee({
  ...ab,
  setup(e) {
    const { getNodes: t, updateNodeDimensions: n, emits: o } = ze(), r = rb(), a = he();
    return xe(
      r,
      (i) => {
        i && Ze(() => {
          o.nodesInitialized(t.value);
        });
      },
      { immediate: !0 }
    ), lt(() => {
      a.value = new ResizeObserver((i) => {
        const l = i.map((u) => ({
          id: u.target.getAttribute("data-id"),
          nodeElement: u.target,
          forceUpdate: !0
        }));
        Ze(() => n(l));
      });
    }), lo(() => {
      var i;
      return (i = a.value) == null ? void 0 : i.disconnect();
    }), (i, l) => (D(), F("div", ib, [
      a.value ? (D(!0), F(be, { key: 0 }, Se(te(t), (u, c, s, d) => {
        const f = [u.id];
        if (d && d.key === u.id && xf(d, f))
          return d;
        const h = (D(), Me(te(ob), {
          id: u.id,
          key: u.id,
          "resize-observer": a.value
        }, null, 8, ["id", "resize-observer"]));
        return h.memo = f, h;
      }, l, 0), 128)) : se("", !0)
    ]));
  }
});
function sb() {
  const { emits: e } = ze();
  lt(() => {
    if (xc()) {
      const t = document.querySelector(".vue-flow__pane");
      t && window.getComputedStyle(t).zIndex !== "1" && e.error(new Ge(He.MISSING_STYLES));
    }
  });
}
const ub = /* @__PURE__ */ I("div", { class: "vue-flow__edge-labels" }, null, -1), cb = {
  name: "VueFlow",
  compatConfig: { MODE: 3 }
}, db = /* @__PURE__ */ Ee({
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
    const o = e, r = Su(), a = Hr(o, "modelValue", n), i = Hr(o, "nodes", n), l = Hr(o, "edges", n), u = ze(o), c = Fm({ modelValue: a, nodes: i, edges: l }, o, u);
    return Ym(n, u.hooks), Hy(), sb(), It(wr, r), wf(c), t(u), (s, d) => (D(), F("div", {
      ref: te(u).vueFlowRef,
      class: "vue-flow"
    }, [
      Ie(Oy, null, {
        default: Ue(() => [
          Ie(tb),
          ub,
          Ie(lb),
          Pe(s.$slots, "zoom-pane")
        ]),
        _: 3
      }),
      Pe(s.$slots, "default"),
      Ie(Vy)
    ], 512));
  }
}), fb = {
  name: "Panel",
  compatConfig: { MODE: 3 }
}, Rc = /* @__PURE__ */ Ee({
  ...fb,
  props: {
    position: {}
  },
  setup(e) {
    const t = e, { userSelectionActive: n } = ze(), o = oe(() => `${t.position}`.split("-"));
    return (r, a) => (D(), F("div", {
      class: Ne(["vue-flow__panel", o.value]),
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
}, bb = /* @__PURE__ */ Ee({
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
    const { id: t, viewport: n } = ze(), o = oe(() => {
      const i = n.value.zoom, [l, u] = Array.isArray(e.gap) ? e.gap : [e.gap, e.gap], c = [l * i || 1, u * i || 1], s = e.size * i, [d, f] = Array.isArray(e.offset) ? e.offset : [e.offset, e.offset], h = [d * i || 1 + c[0] / 2, f * i || 1 + c[1] / 2];
      return {
        scaledGap: c,
        offset: h,
        size: s
      };
    }), r = De(() => `pattern-${t}${e.id ? `-${e.id}` : ""}`), a = De(() => e.color || e.patternColor || hb[e.variant || Ct.Dots]);
    return (i, l) => (D(), F("svg", {
      class: "vue-flow__background vue-flow__container",
      style: Re({
        height: `${i.height > 100 ? 100 : i.height}%`,
        width: `${i.width > 100 ? 100 : i.width}%`
      })
    }, [
      Pe(i.$slots, "pattern-container", { id: r.value }, () => [
        I("pattern", {
          id: r.value,
          x: te(n).x % o.value.scaledGap[0],
          y: te(n).y % o.value.scaledGap[1],
          width: o.value.scaledGap[0],
          height: o.value.scaledGap[1],
          patternTransform: `translate(-${o.value.offset[0]},-${o.value.offset[1]})`,
          patternUnits: "userSpaceOnUse"
        }, [
          Pe(i.$slots, "pattern", {}, () => [
            i.variant === te(Ct).Lines ? (D(), Me(te(zc), {
              key: 0,
              size: i.lineWidth,
              color: a.value,
              dimensions: o.value.scaledGap
            }, null, 8, ["size", "color", "dimensions"])) : i.variant === te(Ct).Dots ? (D(), Me(te(Bc), {
              key: 1,
              color: a.value,
              radius: o.value.size / 2
            }, null, 8, ["color", "radius"])) : se("", !0),
            i.bgColor ? (D(), F("svg", gb, [
              I("rect", {
                width: "100%",
                height: "100%",
                fill: i.bgColor
              }, null, 8, vb)
            ])) : se("", !0)
          ])
        ], 8, pb)
      ]),
      I("rect", {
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
  return D(), F("button", kb, [
    Pe(e.$slots, "default")
  ]);
}
const Co = /* @__PURE__ */ _b(wb, [["render", xb]]), Eb = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 32"
}, $b = /* @__PURE__ */ I("path", { d: "M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z" }, null, -1), Sb = [
  $b
];
function Nb(e, t) {
  return D(), F("svg", Eb, Sb);
}
const Cb = { render: Nb }, Mb = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 5"
}, Tb = /* @__PURE__ */ I("path", { d: "M0 0h32v4.2H0z" }, null, -1), Ib = [
  Tb
];
function Db(e, t) {
  return D(), F("svg", Mb, Ib);
}
const Ab = { render: Db }, Pb = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 30"
}, Ob = /* @__PURE__ */ I("path", { d: "M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0 0 27.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94a.919.919 0 0 1-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z" }, null, -1), Rb = [
  Ob
];
function zb(e, t) {
  return D(), F("svg", Pb, Rb);
}
const Bb = { render: zb }, Lb = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 25 32"
}, Vb = /* @__PURE__ */ I("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 0 0 0 13.714v15.238A3.056 3.056 0 0 0 3.048 32h18.285a3.056 3.056 0 0 0 3.048-3.048V13.714a3.056 3.056 0 0 0-3.048-3.047zM12.19 24.533a3.056 3.056 0 0 1-3.047-3.047 3.056 3.056 0 0 1 3.047-3.048 3.056 3.056 0 0 1 3.048 3.048 3.056 3.056 0 0 1-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z" }, null, -1), Hb = [
  Vb
];
function Fb(e, t) {
  return D(), F("svg", Lb, Hb);
}
const Gb = { render: Fb }, Yb = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 25 32"
}, Ub = /* @__PURE__ */ I("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 0 0 0 13.714v15.238A3.056 3.056 0 0 0 3.048 32h18.285a3.056 3.056 0 0 0 3.048-3.048V13.714a3.056 3.056 0 0 0-3.048-3.047zM12.19 24.533a3.056 3.056 0 0 1-3.047-3.047 3.056 3.056 0 0 1 3.047-3.048 3.056 3.056 0 0 1 3.048 3.048 3.056 3.056 0 0 1-3.048 3.047z" }, null, -1), qb = [
  Ub
];
function Xb(e, t) {
  return D(), F("svg", Yb, qb);
}
const Wb = { render: Xb }, Kb = {
  name: "Controls",
  compatConfig: { MODE: 3 }
}, jb = /* @__PURE__ */ Ee({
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
      fitView: u,
      viewport: c,
      minZoom: s,
      maxZoom: d
    } = ze(), f = De(() => n.value || o.value || r.value), h = De(() => c.value.zoom <= s.value), b = De(() => c.value.zoom >= d.value);
    function w() {
      i(), t("zoomIn");
    }
    function m() {
      l(), t("zoomOut");
    }
    function p() {
      u(e.fitViewParams), t("fitView");
    }
    function v() {
      a(!f.value), t("interactionChange", !f.value);
    }
    return (g, _) => (D(), Me(te(Rc), {
      class: "vue-flow__controls",
      position: g.position
    }, {
      default: Ue(() => [
        Pe(g.$slots, "top"),
        g.showZoom ? (D(), F(be, { key: 0 }, [
          Pe(g.$slots, "control-zoom-in", {}, () => [
            Ie(Co, {
              class: "vue-flow__controls-zoomin",
              disabled: b.value,
              onClick: w
            }, {
              default: Ue(() => [
                Pe(g.$slots, "icon-zoom-in", {}, () => [
                  (D(), Me(Lt(te(Cb))))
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
                  (D(), Me(Lt(te(Ab))))
                ])
              ]),
              _: 3
            }, 8, ["disabled"])
          ])
        ], 64)) : se("", !0),
        g.showFitView ? Pe(g.$slots, "control-fit-view", { key: 1 }, () => [
          Ie(Co, {
            class: "vue-flow__controls-fitview",
            onClick: p
          }, {
            default: Ue(() => [
              Pe(g.$slots, "icon-fit-view", {}, () => [
                (D(), Me(Lt(te(Bb))))
              ])
            ]),
            _: 3
          })
        ]) : se("", !0),
        g.showInteractive ? Pe(g.$slots, "control-interactive", { key: 2 }, () => [
          g.showInteractive ? (D(), Me(Co, {
            key: 0,
            class: "vue-flow__controls-interactive",
            onClick: v
          }, {
            default: Ue(() => [
              f.value ? Pe(g.$slots, "icon-unlock", { key: 0 }, () => [
                (D(), Me(Lt(te(Wb))))
              ]) : se("", !0),
              f.value ? se("", !0) : Pe(g.$slots, "icon-lock", { key: 1 }, () => [
                (D(), Me(Lt(te(Gb))))
              ])
            ]),
            _: 3
          })) : se("", !0)
        ]) : se("", !0),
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
    for (var a = t[r], i = a.length, l = o[r] = new Array(i), u, c, s = 0; s < i; ++s)
      (u = a[s]) && (c = e.call(u, u.__data__, s, a)) && ("__data__" in u && (c.__data__ = u.__data__), l[s] = c);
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
    for (var i = t[a], l = i.length, u, c = 0; c < l; ++c)
      (u = i[c]) && (o.push(e.call(u, u.__data__, c, i)), r.push(u));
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
    for (var a = t[r], i = a.length, l = o[r] = [], u, c = 0; c < i; ++c)
      (u = a[c]) && e.call(u, u.__data__, c, a) && l.push(u);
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
  for (var i = 0, l, u = t.length, c = a.length; i < c; ++i)
    (l = t[i]) ? (l.__data__ = a[i], o[i] = l) : n[i] = new ir(e, a[i]);
  for (; i < u; ++i)
    (l = t[i]) && (r[i] = l);
}
function w1(e, t, n, o, r, a, i) {
  var l, u, c = /* @__PURE__ */ new Map(), s = t.length, d = a.length, f = new Array(s), h;
  for (l = 0; l < s; ++l)
    (u = t[l]) && (f[l] = h = i.call(u, u.__data__, l, t) + "", c.has(h) ? r[l] = u : c.set(h, u));
  for (l = 0; l < d; ++l)
    h = i.call(e, a[l], l, a) + "", (u = c.get(h)) ? (o[l] = u, u.__data__ = a[l], c.delete(h)) : n[l] = new ir(e, a[l]);
  for (l = 0; l < s; ++l)
    (u = t[l]) && c.get(f[l]) === u && (r[l] = u);
}
function _1(e) {
  return e.__data__;
}
function k1(e, t) {
  if (!arguments.length) return Array.from(this, _1);
  var n = t ? w1 : b1, o = this._parents, r = this._groups;
  typeof e != "function" && (e = y1(e));
  for (var a = r.length, i = new Array(a), l = new Array(a), u = new Array(a), c = 0; c < a; ++c) {
    var s = o[c], d = r[c], f = d.length, h = x1(e.call(s, s && s.__data__, c, o)), b = h.length, w = l[c] = new Array(b), m = i[c] = new Array(b), p = u[c] = new Array(f);
    n(s, d, w, m, p, h, t);
    for (var v = 0, g = 0, _, P; v < b; ++v)
      if (_ = w[v]) {
        for (v >= g && (g = v + 1); !(P = m[g]) && ++g < b; ) ;
        _._next = P || null;
      }
  }
  return i = new tt(i, o), i._enter = l, i._exit = u, i;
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
  for (var t = e.selection ? e.selection() : e, n = this._groups, o = t._groups, r = n.length, a = o.length, i = Math.min(r, a), l = new Array(r), u = 0; u < i; ++u)
    for (var c = n[u], s = o[u], d = c.length, f = l[u] = new Array(d), h, b = 0; b < d; ++b)
      (h = c[b] || s[b]) && (f[b] = h);
  for (; u < r; ++u)
    l[u] = n[u];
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
    for (var i = n[a], l = i.length, u = r[a] = new Array(l), c, s = 0; s < l; ++s)
      (c = i[s]) && (u[s] = c);
    u.sort(t);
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
      for (var u = 0, c = l.length, s; u < c; ++u)
        for (r = 0, s = l[u]; r < a; ++r)
          if ((i = o[r]).type === s.type && i.name === s.name)
            return s.value;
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
  return o <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new it(e, t, n, o);
}
function Jc(e) {
  if (e instanceof it) return new it(e.h, e.s, e.l, e.opacity);
  if (e instanceof ho || (e = io(e)), !e) return new it();
  if (e instanceof it) return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, o = e.b / 255, r = Math.min(t, n, o), a = Math.max(t, n, o), i = NaN, l = a - r, u = (a + r) / 2;
  return l ? (t === a ? i = (n - o) / l + (n < o) * 6 : n === a ? i = (o - t) / l + 2 : i = (t - n) / l + 4, l /= u < 0.5 ? a + r : 2 - a - r, i *= 60) : l = u > 0 && u < 1 ? 0 : i, new it(i, l, u, e.opacity);
}
function q0(e, t, n, o) {
  return arguments.length === 1 ? Jc(e) : new it(e, t, n, o ?? 1);
}
function it(e, t, n, o) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +o;
}
Ya(it, q0, Zc(ho, {
  brighter(e) {
    return e = e == null ? ar : Math.pow(ar, e), new it(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? oo : Math.pow(oo, e), new it(this.h, this.s, this.l * e, this.opacity);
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
    return new it(us(this.h), To(this.s), To(this.l), lr(this.opacity));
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
    var i = n((r = ga(r)).r, (a = ga(a)).r), l = n(r.g, a.g), u = n(r.b, a.b), c = ed(r.opacity, a.opacity);
    return function(s) {
      return r.r = i(s), r.g = l(s), r.b = u(s), r.opacity = c(s), r + "";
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
  var n = va.lastIndex = Qr.lastIndex = 0, o, r, a, i = -1, l = [], u = [];
  for (e = e + "", t = t + ""; (o = va.exec(e)) && (r = Qr.exec(t)); )
    (a = r.index) > n && (a = t.slice(n, a), l[i] ? l[i] += a : l[++i] = a), (o = o[0]) === (r = r[0]) ? l[i] ? l[i] += r : l[++i] = r : (l[++i] = null, u.push({ i, x: Bt(o, r) })), n = Qr.lastIndex;
  return n < t.length && (a = t.slice(n), l[i] ? l[i] += a : l[++i] = a), l.length < 2 ? u[0] ? Z0(u[0].x) : j0(t) : (t = u.length, function(c) {
    for (var s = 0, d; s < t; ++s) l[(d = u[s]).i] = d.x(c);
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
  var i, l, u;
  return (i = Math.sqrt(e * e + t * t)) && (e /= i, t /= i), (u = e * n + t * o) && (n -= e * u, o -= t * u), (l = Math.sqrt(n * n + o * o)) && (n /= l, o /= l, u /= l), e * o < t * n && (e = -e, t = -t, u = -u, i = -i), {
    translateX: r,
    translateY: a,
    rotate: Math.atan2(t, e) * ds,
    skewX: Math.atan(u) * ds,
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
  function a(c, s, d, f, h, b) {
    if (c !== d || s !== f) {
      var w = h.push("translate(", null, t, null, n);
      b.push({ i: w - 4, x: Bt(c, d) }, { i: w - 2, x: Bt(s, f) });
    } else (d || f) && h.push("translate(" + d + t + f + n);
  }
  function i(c, s, d, f) {
    c !== s ? (c - s > 180 ? s += 360 : s - c > 180 && (c += 360), f.push({ i: d.push(r(d) + "rotate(", null, o) - 2, x: Bt(c, s) })) : s && d.push(r(d) + "rotate(" + s + o);
  }
  function l(c, s, d, f) {
    c !== s ? f.push({ i: d.push(r(d) + "skewX(", null, o) - 2, x: Bt(c, s) }) : s && d.push(r(d) + "skewX(" + s + o);
  }
  function u(c, s, d, f, h, b) {
    if (c !== d || s !== f) {
      var w = h.push(r(h) + "scale(", null, ",", null, ")");
      b.push({ i: w - 4, x: Bt(c, d) }, { i: w - 2, x: Bt(s, f) });
    } else (d !== 1 || f !== 1) && h.push(r(h) + "scale(" + d + "," + f + ")");
  }
  return function(c, s) {
    var d = [], f = [];
    return c = e(c), s = e(s), a(c.translateX, c.translateY, s.translateX, s.translateY, d, f), i(c.rotate, s.rotate, d, f), l(c.skewX, s.skewX, d, f), u(c.scaleX, c.scaleY, s.scaleX, s.scaleY, d, f), c = s = null, function(h) {
      for (var b = -1, w = f.length, m; ++b < w; ) d[(m = f[b]).i] = m.x(h);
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
    var l = a[0], u = a[1], c = a[2], s = i[0], d = i[1], f = i[2], h = s - l, b = d - u, w = h * h + b * b, m, p;
    if (w < ow)
      p = Math.log(f / c) / t, m = function(K) {
        return [
          l + K * h,
          u + K * b,
          c * Math.exp(t * K * p)
        ];
      };
    else {
      var v = Math.sqrt(w), g = (f * f - c * c + o * w) / (2 * c * n * v), _ = (f * f - c * c - o * w) / (2 * f * n * v), P = Math.log(Math.sqrt(g * g + 1) - g), G = Math.log(Math.sqrt(_ * _ + 1) - _);
      p = (G - P) / t, m = function(K) {
        var N = K * p, C = fs(P), M = c / (n * v) * (C * iw(t * N + P) - rw(P));
        return [
          l + M * h,
          u + M * b,
          c * C / fs(t * N + P)
        ];
      };
    }
    return m.duration = p * 1e3 * t / Math.SQRT2, m;
  }
  return r.rho = function(a) {
    var i = Math.max(1e-3, +a), l = i * i, u = l * l;
    return e(i, l, u);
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
  var n = ut(e, t);
  if (n.state > ad) throw new Error("too late; already scheduled");
  return n;
}
function _t(e, t) {
  var n = ut(e, t);
  if (n.state > Yo) throw new Error("too late; already running");
  return n;
}
function ut(e, t) {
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
    var s, d, f, h;
    if (n.state !== gs) return u();
    for (s in o)
      if (h = o[s], h.name === n.name) {
        if (h.state === Yo) return ps(i);
        h.state === vs ? (h.state = Uo, h.timer.stop(), h.on.call("interrupt", e, e.__data__, h.index, h.group), delete o[s]) : +s < t && (h.state = Uo, h.timer.stop(), h.on.call("cancel", e, e.__data__, h.index, h.group), delete o[s]);
      }
    if (ps(function() {
      n.state === Yo && (n.state = vs, n.timer.restart(l, n.delay, n.time), l(c));
    }), n.state = ba, n.on.call("start", e, e.__data__, n.index, n.group), n.state === ba) {
      for (n.state = Yo, r = new Array(f = n.tween.length), s = 0, d = -1; s < f; ++s)
        (h = n.tween[s].value.call(e, e.__data__, n.index, n.group)) && (r[++d] = h);
      r.length = d + 1;
    }
  }
  function l(c) {
    for (var s = c < n.duration ? n.ease.call(null, c / n.duration) : (n.timer.restart(u), n.state = wa, 1), d = -1, f = r.length; ++d < f; )
      r[d].call(e, s);
    n.state === wa && (n.on.call("end", e, e.__data__, n.index, n.group), u());
  }
  function u() {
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
      for (var l = { name: t, value: n }, u = 0, c = r.length; u < c; ++u)
        if (r[u].name === t) {
          r[u] = l;
          break;
        }
      u === c && r.push(l);
    }
    a.tween = r;
  };
}
function mw(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var o = ut(this.node(), n).tween, r = 0, a = o.length, i; r < a; ++r)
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
    return ut(r, o).value[t];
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
    var i, l = n(this), u;
    return l == null ? void this.removeAttribute(e) : (i = this.getAttribute(e), u = l + "", i === u ? null : i === o && u === r ? a : (r = u, a = t(o = i, l)));
  };
}
function xw(e, t, n) {
  var o, r, a;
  return function() {
    var i, l = n(this), u;
    return l == null ? void this.removeAttributeNS(e.space, e.local) : (i = this.getAttributeNS(e.space, e.local), u = l + "", i === u ? null : i === o && u === r ? a : (r = u, a = t(o = i, l)));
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
  return arguments.length ? this.each((typeof e == "function" ? Tw : Iw)(t, e)) : ut(this.node(), t).delay;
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
  return arguments.length ? this.each((typeof e == "function" ? Aw : Pw)(t, e)) : ut(this.node(), t).duration;
}
function Rw(e, t) {
  if (typeof t != "function") throw new Error();
  return function() {
    _t(this, e).ease = t;
  };
}
function zw(e) {
  var t = this._id;
  return arguments.length ? this.each(Rw(t, e)) : ut(this.node(), t).ease;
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
    for (var a = t[r], i = a.length, l = o[r] = [], u, c = 0; c < i; ++c)
      (u = a[c]) && e.call(u, u.__data__, c, a) && l.push(u);
  return new At(o, this._parents, this._name, this._id);
}
function Hw(e) {
  if (e._id !== this._id) throw new Error();
  for (var t = this._groups, n = e._groups, o = t.length, r = n.length, a = Math.min(o, r), i = new Array(o), l = 0; l < a; ++l)
    for (var u = t[l], c = n[l], s = u.length, d = i[l] = new Array(s), f, h = 0; h < s; ++h)
      (f = u[h] || c[h]) && (d[h] = f);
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
  return arguments.length < 2 ? ut(this.node(), n).on.on(e) : this.each(Gw(n, e, t));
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
    for (var l = o[i], u = l.length, c = a[i] = new Array(u), s, d, f = 0; f < u; ++f)
      (s = l[f]) && (d = e.call(s, s.__data__, f, l)) && ("__data__" in s && (d.__data__ = s.__data__), c[f] = d, Nr(c[f], t, n, f, c, ut(s, n)));
  return new At(a, this._parents, t, n);
}
function Ww(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Vc(e));
  for (var o = this._groups, r = o.length, a = [], i = [], l = 0; l < r; ++l)
    for (var u = o[l], c = u.length, s, d = 0; d < c; ++d)
      if (s = u[d]) {
        for (var f = e.call(s, s.__data__, d, u), h, b = ut(s, n), w = 0, m = f.length; w < m; ++w)
          (h = f[w]) && Nr(h, t, n, w, f, b);
        a.push(f), i.push(s);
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
    var i = wn(this, e), l = n(this), u = l + "";
    return l == null && (u = l = (this.style.removeProperty(e), wn(this, e))), i === u ? null : i === o && u === r ? a : (r = u, a = t(o = i, l));
  };
}
function e_(e, t) {
  var n, o, r, a = "style." + t, i = "end." + a, l;
  return function() {
    var u = _t(this, e), c = u.on, s = u.value[a] == null ? l || (l = sd(t)) : void 0;
    (c !== n || r !== s) && (o = (n = c).copy()).on(i, r = s), u.on = o;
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
    for (var i = o[a], l = i.length, u, c = 0; c < l; ++c)
      if (u = i[c]) {
        var s = ut(u, t);
        Nr(u, e, n, c, i, {
          time: s.time + s.delay + s.duration,
          delay: 0,
          duration: s.duration,
          ease: s.ease
        });
      }
  return new At(o, this._parents, e, n);
}
function f_() {
  var e, t, n = this, o = n._id, r = n.size();
  return new Promise(function(a, i) {
    var l = { value: i }, u = { value: function() {
      --r === 0 && a();
    } };
    n.each(function() {
      var c = _t(this, o), s = c.on;
      s !== e && (t = (e = s).copy(), t._.cancel.push(l), t._.interrupt.push(l), t._.end.push(u)), c.on = t;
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
    for (var i = o[a], l = i.length, u, c = 0; c < l; ++c)
      (u = i[c]) && Nr(u, e, t, c, i, n || v_(u, t));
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
  var e = b_, t = w_, n = x_, o = __, r = k_, a = [0, 1 / 0], i = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], l = 250, u = aw, c = Ha("start", "zoom", "end"), s, d, f, h = 500, b = 150, w = 0, m = 10;
  function p(y) {
    y.property("__zoom", ms).on("wheel.zoom", N, { passive: !1 }).on("mousedown.zoom", C).on("dblclick.zoom", M).filter(r).on("touchstart.zoom", L).on("touchmove.zoom", S).on("touchend.zoom touchcancel.zoom", Q).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  p.transform = function(y, O, $, X) {
    var U = y.selection ? y.selection() : y;
    U.property("__zoom", ms), y !== U ? P(y, O, $, X) : U.interrupt().each(function() {
      G(this, arguments).event(X).start().zoom(null, typeof O == "function" ? O.apply(this, arguments) : O).end();
    });
  }, p.scaleBy = function(y, O, $, X) {
    p.scaleTo(y, function() {
      var U = this.__zoom.k, z = typeof O == "function" ? O.apply(this, arguments) : O;
      return U * z;
    }, $, X);
  }, p.scaleTo = function(y, O, $, X) {
    p.transform(y, function() {
      var U = t.apply(this, arguments), z = this.__zoom, x = $ == null ? _(U) : typeof $ == "function" ? $.apply(this, arguments) : $, V = z.invert(x), ne = typeof O == "function" ? O.apply(this, arguments) : O;
      return n(g(v(z, ne), x, V), U, i);
    }, $, X);
  }, p.translateBy = function(y, O, $, X) {
    p.transform(y, function() {
      return n(this.__zoom.translate(
        typeof O == "function" ? O.apply(this, arguments) : O,
        typeof $ == "function" ? $.apply(this, arguments) : $
      ), t.apply(this, arguments), i);
    }, null, X);
  }, p.translateTo = function(y, O, $, X, U) {
    p.transform(y, function() {
      var z = t.apply(this, arguments), x = this.__zoom, V = X == null ? _(z) : typeof X == "function" ? X.apply(this, arguments) : X;
      return n(Wa.translate(V[0], V[1]).scale(x.k).translate(
        typeof O == "function" ? -O.apply(this, arguments) : -O,
        typeof $ == "function" ? -$.apply(this, arguments) : -$
      ), z, i);
    }, X, U);
  };
  function v(y, O) {
    return O = Math.max(a[0], Math.min(a[1], O)), O === y.k ? y : new Mt(O, y.x, y.y);
  }
  function g(y, O, $) {
    var X = O[0] - $[0] * y.k, U = O[1] - $[1] * y.k;
    return X === y.x && U === y.y ? y : new Mt(y.k, X, U);
  }
  function _(y) {
    return [(+y[0][0] + +y[1][0]) / 2, (+y[0][1] + +y[1][1]) / 2];
  }
  function P(y, O, $, X) {
    y.on("start.zoom", function() {
      G(this, arguments).event(X).start();
    }).on("interrupt.zoom end.zoom", function() {
      G(this, arguments).event(X).end();
    }).tween("zoom", function() {
      var U = this, z = arguments, x = G(U, z).event(X), V = t.apply(U, z), ne = $ == null ? _(V) : typeof $ == "function" ? $.apply(U, z) : $, H = Math.max(V[1][0] - V[0][0], V[1][1] - V[0][1]), q = U.__zoom, Y = typeof O == "function" ? O.apply(U, z) : O, Z = u(q.invert(ne).concat(H / q.k), Y.invert(ne).concat(H / Y.k));
      return function(ee) {
        if (ee === 1) ee = Y;
        else {
          var ae = Z(ee), ye = H / ae[2];
          ee = new Mt(ye, ne[0] - ae[0] * ye, ne[1] - ae[1] * ye);
        }
        x.zoom(null, ee);
      };
    });
  }
  function G(y, O, $) {
    return !$ && y.__zooming || new K(y, O);
  }
  function K(y, O) {
    this.that = y, this.args = O, this.active = 0, this.sourceEvent = null, this.extent = t.apply(y, O), this.taps = 0;
  }
  K.prototype = {
    event: function(y) {
      return y && (this.sourceEvent = y), this;
    },
    start: function() {
      return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
    },
    zoom: function(y, O) {
      return this.mouse && y !== "mouse" && (this.mouse[1] = O.invert(this.mouse[0])), this.touch0 && y !== "touch" && (this.touch0[1] = O.invert(this.touch0[0])), this.touch1 && y !== "touch" && (this.touch1[1] = O.invert(this.touch1[0])), this.that.__zoom = O, this.emit("zoom"), this;
    },
    end: function() {
      return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
    },
    emit: function(y) {
      var O = Vt(this.that).datum();
      c.call(
        y,
        this.that,
        new y_(y, {
          sourceEvent: this.sourceEvent,
          target: p,
          transform: this.that.__zoom,
          dispatch: c
        }),
        O
      );
    }
  };
  function N(y, ...O) {
    if (!e.apply(this, arguments)) return;
    var $ = G(this, O).event(y), X = this.__zoom, U = Math.max(a[0], Math.min(a[1], X.k * Math.pow(2, o.apply(this, arguments)))), z = Rt(y);
    if ($.wheel)
      ($.mouse[0][0] !== z[0] || $.mouse[0][1] !== z[1]) && ($.mouse[1] = X.invert($.mouse[0] = z)), clearTimeout($.wheel);
    else {
      if (X.k === U) return;
      $.mouse = [z, X.invert(z)], qo(this), $.start();
    }
    Dn(y), $.wheel = setTimeout(x, b), $.zoom("mouse", n(g(v(X, U), $.mouse[0], $.mouse[1]), $.extent, i));
    function x() {
      $.wheel = null, $.end();
    }
  }
  function C(y, ...O) {
    if (f || !e.apply(this, arguments)) return;
    var $ = y.currentTarget, X = G(this, O, !0).event(y), U = Vt(y.view).on("mousemove.zoom", ne, !0).on("mouseup.zoom", H, !0), z = Rt(y, $), x = y.clientX, V = y.clientY;
    A0(y.view), ei(y), X.mouse = [z, this.__zoom.invert(z)], qo(this), X.start();
    function ne(q) {
      if (Dn(q), !X.moved) {
        var Y = q.clientX - x, Z = q.clientY - V;
        X.moved = Y * Y + Z * Z > w;
      }
      X.event(q).zoom("mouse", n(g(X.that.__zoom, X.mouse[0] = Rt(q, $), X.mouse[1]), X.extent, i));
    }
    function H(q) {
      U.on("mousemove.zoom mouseup.zoom", null), P0(q.view, X.moved), Dn(q), X.event(q).end();
    }
  }
  function M(y, ...O) {
    if (e.apply(this, arguments)) {
      var $ = this.__zoom, X = Rt(y.changedTouches ? y.changedTouches[0] : y, this), U = $.invert(X), z = $.k * (y.shiftKey ? 0.5 : 2), x = n(g(v($, z), X, U), t.apply(this, O), i);
      Dn(y), l > 0 ? Vt(this).transition().duration(l).call(P, x, X, y) : Vt(this).call(p.transform, x, X, y);
    }
  }
  function L(y, ...O) {
    if (e.apply(this, arguments)) {
      var $ = y.touches, X = $.length, U = G(this, O, y.changedTouches.length === X).event(y), z, x, V, ne;
      for (ei(y), x = 0; x < X; ++x)
        V = $[x], ne = Rt(V, this), ne = [ne, this.__zoom.invert(ne), V.identifier], U.touch0 ? !U.touch1 && U.touch0[2] !== ne[2] && (U.touch1 = ne, U.taps = 0) : (U.touch0 = ne, z = !0, U.taps = 1 + !!s);
      s && (s = clearTimeout(s)), z && (U.taps < 2 && (d = ne[0], s = setTimeout(function() {
        s = null;
      }, h)), qo(this), U.start());
    }
  }
  function S(y, ...O) {
    if (this.__zooming) {
      var $ = G(this, O).event(y), X = y.changedTouches, U = X.length, z, x, V, ne;
      for (Dn(y), z = 0; z < U; ++z)
        x = X[z], V = Rt(x, this), $.touch0 && $.touch0[2] === x.identifier ? $.touch0[0] = V : $.touch1 && $.touch1[2] === x.identifier && ($.touch1[0] = V);
      if (x = $.that.__zoom, $.touch1) {
        var H = $.touch0[0], q = $.touch0[1], Y = $.touch1[0], Z = $.touch1[1], ee = (ee = Y[0] - H[0]) * ee + (ee = Y[1] - H[1]) * ee, ae = (ae = Z[0] - q[0]) * ae + (ae = Z[1] - q[1]) * ae;
        x = v(x, Math.sqrt(ee / ae)), V = [(H[0] + Y[0]) / 2, (H[1] + Y[1]) / 2], ne = [(q[0] + Z[0]) / 2, (q[1] + Z[1]) / 2];
      } else if ($.touch0) V = $.touch0[0], ne = $.touch0[1];
      else return;
      $.zoom("touch", n(g(x, V, ne), $.extent, i));
    }
  }
  function Q(y, ...O) {
    if (this.__zooming) {
      var $ = G(this, O).event(y), X = y.changedTouches, U = X.length, z, x;
      for (ei(y), f && clearTimeout(f), f = setTimeout(function() {
        f = null;
      }, h), z = 0; z < U; ++z)
        x = X[z], $.touch0 && $.touch0[2] === x.identifier ? delete $.touch0 : $.touch1 && $.touch1[2] === x.identifier && delete $.touch1;
      if ($.touch1 && !$.touch0 && ($.touch0 = $.touch1, delete $.touch1), $.touch0) $.touch0[1] = this.__zoom.invert($.touch0[0]);
      else if ($.end(), $.taps === 2 && (x = Rt(x, this), Math.hypot(d[0] - x[0], d[1] - x[1]) < m)) {
        var V = Vt(this).on("dblclick.zoom");
        V && V.apply(this, arguments);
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
    return arguments.length ? (u = y, p) : u;
  }, p.on = function() {
    var y = c.on.apply(c, arguments);
    return y === c ? p : y;
  }, p.clickDistance = function(y) {
    return arguments.length ? (w = (y = +y) * y, p) : Math.sqrt(w);
  }, p.tapDistance = function(y) {
    return arguments.length ? (m = +y, p) : m;
  }, p;
}
const cd = Symbol("MiniMapSlots"), $_ = ["id", "x", "y", "rx", "ry", "width", "height", "fill", "stroke", "stroke-width", "shape-rendering"], S_ = {
  name: "MiniMapNode",
  compatConfig: { MODE: 3 },
  inheritAttrs: !1
}, N_ = /* @__PURE__ */ Ee({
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
    function u(d) {
      t("mouseenter", d);
    }
    function c(d) {
      t("mousemove", d);
    }
    function s(d) {
      t("mouseleave", d);
    }
    return (d, f) => !d.hidden && d.dimensions.width !== 0 && d.dimensions.height !== 0 ? (D(), F(be, { key: 0 }, [
      te(o)[`node-${n.type}`] ? (D(), Me(Lt(te(o)[`node-${n.type}`]), Cf(We({ key: 0 }, { ...n, ...d.$attrs })), null, 16)) : (D(), F("rect", We({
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
        onMouseenter: u,
        onMousemove: c,
        onMouseleave: s
      }), null, 16, $_))
    ], 64)) : se("", !0);
  }
}), C_ = ["width", "height", "viewBox", "aria-labelledby"], M_ = ["id"], T_ = ["d", "fill", "stroke", "stroke-width"], I_ = {
  name: "MiniMap",
  compatConfig: { MODE: 3 }
}, D_ = /* @__PURE__ */ Ee({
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
    const n = Su(), o = Ca(), r = 200, a = 150, { id: i, edges: l, viewport: u, translateExtent: c, dimensions: s, emits: d, d3Selection: f, d3Zoom: h, getNodesInitialized: b } = ze(), w = he();
    It(cd, n);
    const m = De(() => {
      var U;
      return e.width ?? ((U = o.style) == null ? void 0 : U.width) ?? r;
    }), p = De(() => {
      var U;
      return e.height ?? ((U = o.style) == null ? void 0 : U.height) ?? a;
    }), v = typeof window > "u" || window.chrome ? "crispEdges" : "geometricPrecision", g = oe(() => typeof e.nodeColor == "string" ? () => e.nodeColor : e.nodeColor), _ = oe(
      () => typeof e.nodeStrokeColor == "string" ? () => e.nodeStrokeColor : e.nodeStrokeColor
    ), P = oe(
      () => typeof e.nodeClassName == "string" ? () => e.nodeClassName : typeof e.nodeClassName == "function" ? e.nodeClassName : () => ""
    ), G = oe(() => za(b.value.filter((U) => !U.hidden))), K = oe(() => ({
      x: -u.value.x / u.value.zoom,
      y: -u.value.y / u.value.zoom,
      width: s.value.width / u.value.zoom,
      height: s.value.height / u.value.zoom
    })), N = oe(
      () => b.value && b.value.length ? cm(G.value, K.value) : K.value
    ), C = oe(() => {
      const U = N.value.width / m.value, z = N.value.height / p.value;
      return Math.max(U, z);
    }), M = oe(() => {
      const U = C.value * m.value, z = C.value * p.value, x = e.offsetScale * C.value;
      return {
        offset: x,
        x: N.value.x - (U - N.value.width) / 2 - x,
        y: N.value.y - (z - N.value.height) / 2 - x,
        width: U + x * 2,
        height: z + x * 2
      };
    }), L = oe(() => !M.value.x || !M.value.y ? "" : `
    M${M.value.x - M.value.offset},${M.value.y - M.value.offset}
    h${M.value.width + M.value.offset * 2}
    v${M.value.height + M.value.offset * 2}
    h${-M.value.width - M.value.offset * 2}z
    M${K.value.x + e.maskBorderRadius},${K.value.y}
    h${K.value.width - 2 * e.maskBorderRadius}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 ${e.maskBorderRadius},${e.maskBorderRadius}
    v${K.value.height - 2 * e.maskBorderRadius}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 -${e.maskBorderRadius},${e.maskBorderRadius}
    h${-(K.value.width - 2 * e.maskBorderRadius)}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 -${e.maskBorderRadius},-${e.maskBorderRadius}
    v${-(K.value.height - 2 * e.maskBorderRadius)}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 ${e.maskBorderRadius},-${e.maskBorderRadius}z`);
    Nf(
      (U) => {
        if (w.value) {
          const z = Vt(w.value), x = (H) => {
            if (H.sourceEvent.type !== "wheel" || !f.value || !h.value)
              return;
            const q = H.sourceEvent.ctrlKey && no() ? 10 : 1, Y = -H.sourceEvent.deltaY * (H.sourceEvent.deltaMode === 1 ? 0.05 : H.sourceEvent.deltaMode ? 1 : 2e-3) * e.zoomStep, Z = u.value.zoom * 2 ** (Y * q);
            h.value.scaleTo(f.value, Z);
          }, V = (H) => {
            if (H.sourceEvent.type !== "mousemove" || !f.value || !h.value)
              return;
            const q = C.value * Math.max(1, u.value.zoom) * (e.inversePan ? -1 : 1), Y = {
              x: u.value.x - H.sourceEvent.movementX * q,
              y: u.value.y - H.sourceEvent.movementY * q
            }, Z = [
              [0, 0],
              [s.value.width, s.value.height]
            ], ee = Wa.translate(Y.x, Y.y).scale(u.value.zoom), ae = h.value.constrain()(ee, Z, c.value);
            h.value.transform(f.value, ae);
          }, ne = E_().wheelDelta((H) => sa(H) * (e.zoomStep / 10)).on("zoom", e.pannable ? V : () => {
          }).on("zoom.wheel", e.zoomable ? x : () => {
          });
          z.call(ne), U(() => {
            z.on("zoom", null);
          });
        }
      },
      { flush: "post" }
    );
    function S(U) {
      const [z, x] = Rt(U);
      t("click", { event: U, position: { x: z, y: x } });
    }
    function Q(U, z) {
      const x = { event: U, node: z, connectedEdges: Ut([z], l.value) };
      d.miniMapNodeClick(x), t("nodeClick", x);
    }
    function y(U, z) {
      const x = { event: U, node: z, connectedEdges: Ut([z], l.value) };
      d.miniMapNodeDoubleClick(x), t("nodeDblclick", x);
    }
    function O(U, z) {
      const x = { event: U, node: z, connectedEdges: Ut([z], l.value) };
      d.miniMapNodeMouseEnter(x), t("nodeMouseenter", x);
    }
    function $(U, z) {
      const x = { event: U, node: z, connectedEdges: Ut([z], l.value) };
      d.miniMapNodeMouseMove(x), t("nodeMousemove", x);
    }
    function X(U, z) {
      const x = { event: U, node: z, connectedEdges: Ut([z], l.value) };
      d.miniMapNodeMouseLeave(x), t("nodeMouseleave", x);
    }
    return (U, z) => (D(), Me(te(Rc), {
      position: U.position,
      class: Ne(["vue-flow__minimap", { pannable: U.pannable, zoomable: U.zoomable }])
    }, {
      default: Ue(() => [
        (D(), F("svg", {
          ref_key: "el",
          ref: w,
          width: m.value,
          height: p.value,
          viewBox: [M.value.x, M.value.y, M.value.width, M.value.height].join(" "),
          role: "img",
          "aria-labelledby": `vue-flow__minimap-${te(i)}`,
          onClick: S
        }, [
          U.ariaLabel ? (D(), F("title", {
            key: 0,
            id: `vue-flow__minimap-${te(i)}`
          }, fe(U.ariaLabel), 9, M_)) : se("", !0),
          (D(!0), F(be, null, Se(te(b), (x) => (D(), Me(N_, {
            id: x.id,
            key: x.id,
            f: "",
            position: x.computedPosition,
            dimensions: x.dimensions,
            selected: x.selected,
            dragging: x.dragging,
            style: Re(x.style),
            class: Ne(P.value(x)),
            color: g.value(x),
            "border-radius": U.nodeBorderRadius,
            "stroke-color": _.value(x),
            "stroke-width": U.nodeStrokeWidth,
            "shape-rendering": te(v),
            type: x.type,
            hidden: x.hidden,
            onClick: (V) => Q(V, x),
            onDblclick: (V) => y(V, x),
            onMouseenter: (V) => O(V, x),
            onMousemove: (V) => $(V, x),
            onMouseleave: (V) => X(V, x)
          }, null, 8, ["id", "position", "dimensions", "selected", "dragging", "style", "class", "color", "border-radius", "stroke-color", "stroke-width", "shape-rendering", "type", "hidden", "onClick", "onDblclick", "onMouseenter", "onMousemove", "onMouseleave"]))), 128)),
          I("path", {
            class: "vue-flow__minimap-mask",
            d: L.value,
            fill: U.maskColor,
            stroke: U.maskStrokeColor,
            "stroke-width": U.maskStrokeWidth,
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
    const s = /^\s*\d+\.\s+(.*)$/.exec(l), d = /^\s*[-*]\s+(.*)$/.exec(l);
    if (s || d) {
      const f = s ? "ol" : "ul";
      o && o !== f && i(), o || (o = f, n.push(`<${f}>`)), n.push(`<li>${ti(s ? s[1] : d[1])}</li>`);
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
}, ys = 150, bs = 640, G_ = /* @__PURE__ */ Ee({
  __name: "GraphNode",
  props: {
    id: {},
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    const t = e, n = {
      top: ce.Top,
      bottom: ce.Bottom,
      left: ce.Left,
      right: ce.Right
    }, o = Tt(dd, () => {
    }), r = Tt(fd, () => ({ state: St(null), commit: () => {
    }, close: () => {
    } }), !0), { viewport: a } = ze(), i = he(null), l = he(""), u = oe(() => r.state.value?.id === t.id);
    xe(u, (p) => {
      if (!p) return;
      const v = r.state.value?.seed;
      l.value = v ?? t.data.label, Ze(() => {
        const g = i.value;
        g && (g.focus(), v == null ? g.select() : g.setSelectionRange(g.value.length, g.value.length));
      });
    });
    function c() {
      u.value && r.commit(t.id, l.value);
    }
    function s(p) {
      p.stopPropagation(), p.key === "Enter" ? (p.preventDefault(), c()) : p.key === "Escape" && (p.preventDefault(), r.close());
    }
    const d = he(null);
    xe(() => t.data.width, () => {
      d.value = null;
    });
    const f = oe(() => Math.max(ys, Math.min(bs, Number(d.value ?? t.data.width ?? 210)))), h = oe(() => Math.max(0, Math.min(30, Number(t.data.radius ?? 6)))), b = oe(() => ka(t.data.description));
    function w(p) {
      const v = p.clientX, g = f.value, _ = p.target;
      _.setPointerCapture(p.pointerId);
      const P = (K) => {
        const N = a.value.zoom || 1;
        d.value = Math.max(ys, Math.min(bs, Math.round(g + (K.clientX - v) / N)));
      }, G = () => {
        _.removeEventListener("pointermove", P), _.removeEventListener("pointerup", G), d.value !== null && d.value !== t.data.width && o(t.id, d.value);
      };
      _.addEventListener("pointermove", P), _.addEventListener("pointerup", G);
    }
    const m = oe(() => {
      const p = {};
      t.data.handles.forEach((g, _) => {
        (p[g.side] ||= []).push(_);
      });
      const v = {};
      for (const [g, _] of Object.entries(p))
        _.forEach((P, G) => {
          if (_.length <= 1) {
            v[P] = {};
            return;
          }
          const K = (G + 1) / (_.length + 1) * 100;
          v[P] = g === "top" || g === "bottom" ? { left: `${K}%` } : { top: `${K}%` };
        });
      return v;
    });
    return (p, v) => (D(), F("div", {
      class: Ne(["g-node", [{ "g-node--selected": e.selected }, e.data.animation ? "g-anim-" + e.data.animation : ""]]),
      style: Re({ "--node-color": e.data.color, "--node-bg": e.data.bg, "--node-border": e.data.border, width: f.value + "px", borderRadius: h.value + "px", borderStyle: e.data.borderStyle || "solid" })
    }, [
      (D(!0), F(be, null, Se(e.data.handles, (g, _) => (D(), Me(te(vt), {
        key: g.id,
        id: g.id,
        type: g.type,
        position: n[g.side],
        style: Re(m.value[_]),
        class: "g-port"
      }, null, 8, ["id", "type", "position", "style"]))), 128)),
      I("div", A_, [
        v[5] || (v[5] = I("span", { class: "g-dot" }, null, -1)),
        I("span", {
          class: "g-type",
          title: e.data.typeLabel
        }, fe(e.data.typeLabel), 9, P_),
        e.data.status && e.data.status !== "active" ? (D(), F("span", {
          key: 0,
          class: "g-status",
          title: "status: " + e.data.status
        }, fe(e.data.status), 9, O_)) : se("", !0),
        e.data.materialCount ? (D(), F("span", {
          key: 1,
          class: "g-clip",
          title: e.data.materialCount + " material(s) — open panel"
        }, [
          v[4] || (v[4] = I("svg", {
            width: "9",
            height: "9",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2.2",
            "stroke-linecap": "round",
            "stroke-linejoin": "round"
          }, [
            I("path", { d: "M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" })
          ], -1)),
          bt(" " + fe(e.data.materialCount), 1)
        ], 8, R_)) : se("", !0),
        e.data.childCount ? (D(), F("span", z_, fe(e.data.childCount), 1)) : se("", !0)
      ]),
      u.value ? jt((D(), F("input", {
        key: 0,
        ref_key: "nameInput",
        ref: i,
        "onUpdate:modelValue": v[0] || (v[0] = (g) => l.value = g),
        class: "g-name-input nodrag",
        spellcheck: "false",
        onKeydown: s,
        onBlur: c,
        onPointerdown: v[1] || (v[1] = qe(() => {
        }, ["stop"])),
        onClick: v[2] || (v[2] = qe(() => {
        }, ["stop"])),
        onDblclick: v[3] || (v[3] = qe(() => {
        }, ["stop"]))
      }, null, 544)), [
        [dn, l.value]
      ]) : (D(), F("div", {
        key: 1,
        class: "g-name",
        title: e.data.label
      }, fe(e.data.label), 9, B_)),
      b.value ? (D(), F("div", {
        key: 2,
        class: "g-desc",
        title: e.data.description,
        innerHTML: b.value
      }, null, 8, L_)) : se("", !0),
      e.data.badges.length ? (D(), F("div", V_, [
        (D(!0), F(be, null, Se(e.data.badges, (g, _) => (D(), F("span", {
          key: _,
          class: "g-badge",
          style: Re({ "--badge-color": g.color }),
          title: g.text
        }, fe(g.text), 13, H_))), 128))
      ])) : se("", !0),
      e.data.tags.length ? (D(), F("div", F_, [
        (D(!0), F(be, null, Se(e.data.tags, (g) => (D(), F("span", {
          key: g,
          class: "g-tag"
        }, fe(g), 1))), 128))
      ])) : se("", !0),
      e.selected ? (D(), F("div", {
        key: 5,
        class: "g-resize nodrag",
        title: "Drag to resize",
        onPointerdown: qe(w, ["stop", "prevent"])
      }, null, 32)) : se("", !0)
    ], 6));
  }
}), Y_ = { class: "g-boundary-title" }, U_ = /* @__PURE__ */ Ee({
  __name: "BoundaryNode",
  props: {
    data: {},
    selected: { type: Boolean }
  },
  setup(e) {
    return (t, n) => (D(), F("div", {
      class: Ne(["g-boundary", { "g-boundary--selected": e.selected }]),
      style: Re({ "--node-color": e.data.color })
    }, [
      Ie(te(vt), {
        id: "top",
        type: "target",
        position: te(ce).Top,
        class: "g-port"
      }, null, 8, ["position"]),
      Ie(te(vt), {
        id: "left",
        type: "target",
        position: te(ce).Left,
        class: "g-port"
      }, null, 8, ["position"]),
      Ie(te(vt), {
        id: "bottom",
        type: "source",
        position: te(ce).Bottom,
        class: "g-port"
      }, null, 8, ["position"]),
      Ie(te(vt), {
        id: "right",
        type: "source",
        position: te(ce).Right,
        class: "g-port"
      }, null, 8, ["position"]),
      I("div", Y_, fe(e.data.label), 1)
    ], 6));
  }
}), q_ = ["title"], X_ = { class: "g-portal-chip-body" }, W_ = ["title"], K_ = ["title"], j_ = /* @__PURE__ */ Ee({
  __name: "PortalNode",
  props: {
    id: {},
    data: {}
  },
  setup(e) {
    const t = {
      top: ce.Top,
      bottom: ce.Bottom,
      left: ce.Left,
      right: ce.Right
    };
    return (n, o) => (D(), F("div", {
      class: "g-portal-chip",
      style: Re({ "--node-color": e.data.color }),
      title: "Reference — lives " + (e.data.contextLabel ? "in " + e.data.contextLabel : "outside this view") + ". Click to open the real node."
    }, [
      (D(!0), F(be, null, Se(e.data.handles, (r) => (D(), Me(te(vt), {
        key: r.id,
        id: r.id,
        type: r.type,
        position: t[r.side],
        class: "g-portal-port"
      }, null, 8, ["id", "type", "position"]))), 128)),
      o[0] || (o[0] = I("span", { class: "g-portal-glyph" }, "⤢", -1)),
      I("span", X_, [
        I("span", {
          class: "g-portal-chip-name",
          title: e.data.label
        }, fe(e.data.label), 9, W_),
        e.data.contextLabel ? (D(), F("span", {
          key: 0,
          class: "g-portal-chip-ctx",
          title: "in " + e.data.contextLabel
        }, "in " + fe(e.data.contextLabel), 9, K_)) : se("", !0)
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
    constructor(s) {
      s && (this._isDirected = Object.hasOwn(s, "directed") ? s.directed : !0, this._isMultigraph = Object.hasOwn(s, "multigraph") ? s.multigraph : !1, this._isCompound = Object.hasOwn(s, "compound") ? s.compound : !1), this._isCompound && (this._parent = {}, this._children = {}, this._children[t] = {});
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
    setGraph(s) {
      return this._label = s, this;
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
    setDefaultNodeLabel(s) {
      return this._defaultNodeLabelFn = s, typeof s != "function" && (this._defaultNodeLabelFn = () => s), this;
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
      var s = this;
      return this.nodes().filter((d) => Object.keys(s._in[d]).length === 0);
    }
    /**
     * Gets list of nodes without out-edges.
     * Complexity: O(|V|).
     */
    sinks() {
      var s = this;
      return this.nodes().filter((d) => Object.keys(s._out[d]).length === 0);
    }
    /**
     * Invokes setNode method for each node in names list.
     * Complexity: O(|names|).
     */
    setNodes(s, d) {
      var f = arguments, h = this;
      return s.forEach(function(b) {
        f.length > 1 ? h.setNode(b, d) : h.setNode(b);
      }), this;
    }
    /**
     * Creates or updates the value for the node v in the graph. If label is supplied
     * it is set as the value for the node. If label is not supplied and the node was
     * created by this call then the default node label will be assigned.
     * Complexity: O(1).
     */
    setNode(s, d) {
      return Object.hasOwn(this._nodes, s) ? (arguments.length > 1 && (this._nodes[s] = d), this) : (this._nodes[s] = arguments.length > 1 ? d : this._defaultNodeLabelFn(s), this._isCompound && (this._parent[s] = t, this._children[s] = {}, this._children[t][s] = !0), this._in[s] = {}, this._preds[s] = {}, this._out[s] = {}, this._sucs[s] = {}, ++this._nodeCount, this);
    }
    /**
     * Gets the label of node with specified name.
     * Complexity: O(|V|).
     */
    node(s) {
      return this._nodes[s];
    }
    /**
     * Detects whether graph has a node with specified name or not.
     */
    hasNode(s) {
      return Object.hasOwn(this._nodes, s);
    }
    /**
     * Remove the node with the name from the graph or do nothing if the node is not in
     * the graph. If the node was removed this function also removes any incident
     * edges.
     * Complexity: O(1).
     */
    removeNode(s) {
      var d = this;
      if (Object.hasOwn(this._nodes, s)) {
        var f = (h) => d.removeEdge(d._edgeObjs[h]);
        delete this._nodes[s], this._isCompound && (this._removeFromParentsChildList(s), delete this._parent[s], this.children(s).forEach(function(h) {
          d.setParent(h);
        }), delete this._children[s]), Object.keys(this._in[s]).forEach(f), delete this._in[s], delete this._preds[s], Object.keys(this._out[s]).forEach(f), delete this._out[s], delete this._sucs[s], --this._nodeCount;
      }
      return this;
    }
    /**
     * Sets node p as a parent for node v if it is defined, or removes the
     * parent for v if p is undefined. Method throws an exception in case of
     * invoking it in context of noncompound graph.
     * Average-case complexity: O(1).
     */
    setParent(s, d) {
      if (!this._isCompound)
        throw new Error("Cannot set parent in a non-compound graph");
      if (d === void 0)
        d = t;
      else {
        d += "";
        for (var f = d; f !== void 0; f = this.parent(f))
          if (f === s)
            throw new Error("Setting " + d + " as parent of " + s + " would create a cycle");
        this.setNode(d);
      }
      return this.setNode(s), this._removeFromParentsChildList(s), this._parent[s] = d, this._children[d][s] = !0, this;
    }
    _removeFromParentsChildList(s) {
      delete this._children[this._parent[s]][s];
    }
    /**
     * Gets parent node for node v.
     * Complexity: O(1).
     */
    parent(s) {
      if (this._isCompound) {
        var d = this._parent[s];
        if (d !== t)
          return d;
      }
    }
    /**
     * Gets list of direct children of node v.
     * Complexity: O(1).
     */
    children(s = t) {
      if (this._isCompound) {
        var d = this._children[s];
        if (d)
          return Object.keys(d);
      } else {
        if (s === t)
          return this.nodes();
        if (this.hasNode(s))
          return [];
      }
    }
    /**
     * Return all nodes that are predecessors of the specified node or undefined if node v is not in
     * the graph. Behavior is undefined for undirected graphs - use neighbors instead.
     * Complexity: O(|V|).
     */
    predecessors(s) {
      var d = this._preds[s];
      if (d)
        return Object.keys(d);
    }
    /**
     * Return all nodes that are successors of the specified node or undefined if node v is not in
     * the graph. Behavior is undefined for undirected graphs - use neighbors instead.
     * Complexity: O(|V|).
     */
    successors(s) {
      var d = this._sucs[s];
      if (d)
        return Object.keys(d);
    }
    /**
     * Return all nodes that are predecessors or successors of the specified node or undefined if
     * node v is not in the graph.
     * Complexity: O(|V|).
     */
    neighbors(s) {
      var d = this.predecessors(s);
      if (d) {
        const h = new Set(d);
        for (var f of this.successors(s))
          h.add(f);
        return Array.from(h.values());
      }
    }
    isLeaf(s) {
      var d;
      return this.isDirected() ? d = this.successors(s) : d = this.neighbors(s), d.length === 0;
    }
    /**
     * Creates new graph with nodes filtered via filter. Edges incident to rejected node
     * are also removed. In case of compound graph, if parent is rejected by filter,
     * than all its children are rejected too.
     * Average-case complexity: O(|E|+|V|).
     */
    filterNodes(s) {
      var d = new this.constructor({
        directed: this._isDirected,
        multigraph: this._isMultigraph,
        compound: this._isCompound
      });
      d.setGraph(this.graph());
      var f = this;
      Object.entries(this._nodes).forEach(function([w, m]) {
        s(w) && d.setNode(w, m);
      }), Object.values(this._edgeObjs).forEach(function(w) {
        d.hasNode(w.v) && d.hasNode(w.w) && d.setEdge(w, f.edge(w));
      });
      var h = {};
      function b(w) {
        var m = f.parent(w);
        return m === void 0 || d.hasNode(m) ? (h[w] = m, m) : m in h ? h[m] : b(m);
      }
      return this._isCompound && d.nodes().forEach((w) => d.setParent(w, b(w))), d;
    }
    /* === Edge functions ========== */
    /**
     * Sets the default edge label or factory function. This label will be
     * assigned as default label in case if no label was specified while setting
     * an edge or this function will be invoked each time when setting an edge
     * with no label specified and returned value * will be used as a label for edge.
     * Complexity: O(1).
     */
    setDefaultEdgeLabel(s) {
      return this._defaultEdgeLabelFn = s, typeof s != "function" && (this._defaultEdgeLabelFn = () => s), this;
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
    setPath(s, d) {
      var f = this, h = arguments;
      return s.reduce(function(b, w) {
        return h.length > 1 ? f.setEdge(b, w, d) : f.setEdge(b, w), w;
      }), this;
    }
    /**
     * Creates or updates the label for the edge (v, w) with the optionally supplied
     * name. If label is supplied it is set as the value for the edge. If label is not
     * supplied and the edge was created by this call then the default edge label will
     * be assigned. The name parameter is only useful with multigraphs.
     */
    setEdge() {
      var s, d, f, h, b = !1, w = arguments[0];
      typeof w == "object" && w !== null && "v" in w ? (s = w.v, d = w.w, f = w.name, arguments.length === 2 && (h = arguments[1], b = !0)) : (s = w, d = arguments[1], f = arguments[3], arguments.length > 2 && (h = arguments[2], b = !0)), s = "" + s, d = "" + d, f !== void 0 && (f = "" + f);
      var m = i(this._isDirected, s, d, f);
      if (Object.hasOwn(this._edgeLabels, m))
        return b && (this._edgeLabels[m] = h), this;
      if (f !== void 0 && !this._isMultigraph)
        throw new Error("Cannot set a named edge when isMultigraph = false");
      this.setNode(s), this.setNode(d), this._edgeLabels[m] = b ? h : this._defaultEdgeLabelFn(s, d, f);
      var p = l(this._isDirected, s, d, f);
      return s = p.v, d = p.w, Object.freeze(p), this._edgeObjs[m] = p, r(this._preds[d], s), r(this._sucs[s], d), this._in[d][m] = p, this._out[s][m] = p, this._edgeCount++, this;
    }
    /**
     * Gets the label for the specified edge.
     * Complexity: O(1).
     */
    edge(s, d, f) {
      var h = arguments.length === 1 ? u(this._isDirected, arguments[0]) : i(this._isDirected, s, d, f);
      return this._edgeLabels[h];
    }
    /**
     * Gets the label for the specified edge and converts it to an object.
     * Complexity: O(1)
     */
    edgeAsObj() {
      const s = this.edge(...arguments);
      return typeof s != "object" ? { label: s } : s;
    }
    /**
     * Detects whether the graph contains specified edge or not. No subgraphs are considered.
     * Complexity: O(1).
     */
    hasEdge(s, d, f) {
      var h = arguments.length === 1 ? u(this._isDirected, arguments[0]) : i(this._isDirected, s, d, f);
      return Object.hasOwn(this._edgeLabels, h);
    }
    /**
     * Removes the specified edge from the graph. No subgraphs are considered.
     * Complexity: O(1).
     */
    removeEdge(s, d, f) {
      var h = arguments.length === 1 ? u(this._isDirected, arguments[0]) : i(this._isDirected, s, d, f), b = this._edgeObjs[h];
      return b && (s = b.v, d = b.w, delete this._edgeLabels[h], delete this._edgeObjs[h], a(this._preds[d], s), a(this._sucs[s], d), delete this._in[d][h], delete this._out[s][h], this._edgeCount--), this;
    }
    /**
     * Return all edges that point to the node v. Optionally filters those edges down to just those
     * coming from node u. Behavior is undefined for undirected graphs - use nodeEdges instead.
     * Complexity: O(|E|).
     */
    inEdges(s, d) {
      var f = this._in[s];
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
    outEdges(s, d) {
      var f = this._out[s];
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
    nodeEdges(s, d) {
      var f = this.inEdges(s, d);
      if (f)
        return f.concat(this.outEdges(s, d));
    }
  }
  function r(c, s) {
    c[s] ? c[s]++ : c[s] = 1;
  }
  function a(c, s) {
    --c[s] || delete c[s];
  }
  function i(c, s, d, f) {
    var h = "" + s, b = "" + d;
    if (!c && h > b) {
      var w = h;
      h = b, b = w;
    }
    return h + n + b + n + (f === void 0 ? e : f);
  }
  function l(c, s, d, f) {
    var h = "" + s, b = "" + d;
    if (!c && h > b) {
      var w = h;
      h = b, b = w;
    }
    var m = { v: h, w: b };
    return f && (m.name = f), m;
  }
  function u(c, s) {
    return i(c, s.v, s.w, s.name);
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
      var l = a.node(i), u = a.parent(i), c = { v: i };
      return l !== void 0 && (c.value = l), u !== void 0 && (c.parent = u), c;
    });
  }
  function o(a) {
    return a.edges().map(function(i) {
      var l = a.edge(i), u = { v: i.v, w: i.w };
      return i.name !== void 0 && (u.name = i.name), l !== void 0 && (u.value = l), u;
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
      l || function(u) {
        return r.outEdges(u);
      }
    );
  }
  function o(r, a, i, l) {
    var u = {}, c = new e(), s, d, f = function(h) {
      var b = h.v !== s ? h.v : h.w, w = u[b], m = i(h), p = d.distance + m;
      if (m < 0)
        throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + h + " Weight: " + m);
      p < w.distance && (w.distance = p, w.predecessor = s, c.decrease(b, p));
    };
    for (r.nodes().forEach(function(h) {
      var b = h === a ? 0 : Number.POSITIVE_INFINITY;
      u[h] = { distance: b }, c.add(h, b);
    }); c.size() > 0 && (s = c.removeMin(), d = u[s], d.distance !== Number.POSITIVE_INFINITY); )
      l(s).forEach(f);
    return u;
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
      var u = r[l] = {
        onStack: !0,
        lowlink: n,
        index: n++
      };
      if (o.push(l), t.successors(l).forEach(function(d) {
        Object.hasOwn(r, d) ? r[d].onStack && (u.lowlink = Math.min(u.lowlink, r[d].index)) : (i(d), u.lowlink = Math.min(u.lowlink, r[d].lowlink));
      }), u.lowlink === u.index) {
        var c = [], s;
        do
          s = o.pop(), r[s].onStack = !1, c.push(s);
        while (l !== s);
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
    return l.forEach(function(u) {
      i[u] = {}, i[u][u] = { distance: 0 }, l.forEach(function(c) {
        u !== c && (i[u][c] = { distance: Number.POSITIVE_INFINITY });
      }), a(u).forEach(function(c) {
        var s = c.v === u ? c.w : c.v, d = r(c);
        i[u][s] = { distance: d, predecessor: u };
      });
    }), l.forEach(function(u) {
      var c = i[u];
      l.forEach(function(s) {
        var d = i[s];
        l.forEach(function(f) {
          var h = d[u], b = c[f], w = d[f], m = h.distance + b.distance;
          m < w.distance && (w.distance = m, w.predecessor = b.predecessor);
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
    var l = r.isDirected() ? (d) => r.successors(d) : (d) => r.neighbors(d), u = i === "post" ? t : n, c = [], s = {};
    return a.forEach((d) => {
      if (!r.hasNode(d))
        throw new Error("Graph does not have node: " + d);
      u(d, l, s, c);
    }), c;
  }
  function t(r, a, i, l) {
    for (var u = [[r, !1]]; u.length > 0; ) {
      var c = u.pop();
      c[1] ? l.push(c[0]) : Object.hasOwn(i, c[0]) || (i[c[0]] = !0, u.push([c[0], !0]), o(a(c[0]), (s) => u.push([s, !1])));
    }
  }
  function n(r, a, i, l) {
    for (var u = [r]; u.length > 0; ) {
      var c = u.pop();
      Object.hasOwn(i, c) || (i[c] = !0, l.push(c), o(a(c), (s) => u.push(s)));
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
    var a = new e(), i = {}, l = new t(), u;
    function c(d) {
      var f = d.v === u ? d.w : d.v, h = l.priority(f);
      if (h !== void 0) {
        var b = r(d);
        b < h && (i[f] = u, l.decrease(f, b));
      }
    }
    if (o.nodeCount() === 0)
      return a;
    o.nodes().forEach(function(d) {
      l.add(d, Number.POSITIVE_INFINITY), a.setNode(d);
    }), l.decrease(o.nodes()[0], 0);
    for (var s = !1; l.size() > 0; ) {
      if (u = l.removeMin(), Object.hasOwn(i, u))
        a.setEdge(u, i[u]);
      else {
        if (s)
          throw new Error("Input graph is not connected: " + o);
        s = !0;
      }
      o.nodeEdges(u).forEach(c);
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
function at() {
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
  let e = at().Graph, t = ck();
  ki = o;
  let n = () => 1;
  function o(c, s) {
    if (c.nodeCount() <= 1)
      return [];
    let d = i(c, s || n);
    return r(d.graph, d.buckets, d.zeroIdx).flatMap((h) => c.outEdges(h.v, h.w));
  }
  function r(c, s, d) {
    let f = [], h = s[s.length - 1], b = s[0], w;
    for (; c.nodeCount(); ) {
      for (; w = b.dequeue(); )
        a(c, s, d, w);
      for (; w = h.dequeue(); )
        a(c, s, d, w);
      if (c.nodeCount()) {
        for (let m = s.length - 2; m > 0; --m)
          if (w = s[m].dequeue(), w) {
            f = f.concat(a(c, s, d, w, !0));
            break;
          }
      }
    }
    return f;
  }
  function a(c, s, d, f, h) {
    let b = h ? [] : void 0;
    return c.inEdges(f.v).forEach((w) => {
      let m = c.edge(w), p = c.node(w.v);
      h && b.push({ v: w.v, w: w.w }), p.out -= m, l(s, d, p);
    }), c.outEdges(f.v).forEach((w) => {
      let m = c.edge(w), p = w.w, v = c.node(p);
      v.in -= m, l(s, d, v);
    }), c.removeNode(f.v), b;
  }
  function i(c, s) {
    let d = new e(), f = 0, h = 0;
    c.nodes().forEach((m) => {
      d.setNode(m, { v: m, in: 0, out: 0 });
    }), c.edges().forEach((m) => {
      let p = d.edge(m.v, m.w) || 0, v = s(m), g = p + v;
      d.setEdge(m.v, m.w, g), h = Math.max(h, d.node(m.v).out += v), f = Math.max(f, d.node(m.w).in += v);
    });
    let b = u(h + f + 3).map(() => new t()), w = f + 1;
    return d.nodes().forEach((m) => {
      l(b, w, d.node(m));
    }), { graph: d, buckets: b, zeroIdx: w };
  }
  function l(c, s, d) {
    d.out ? d.in ? c[d.out - d.in + s].enqueue(d) : c[c.length - 1].enqueue(d) : c[0].enqueue(d);
  }
  function u(c) {
    const s = [];
    for (let d = 0; d < c; d++)
      s.push(d);
    return s;
  }
  return ki;
}
var xi, Hs;
function Fe() {
  if (Hs) return xi;
  Hs = 1;
  let e = at().Graph;
  xi = {
    addBorderNode: s,
    addDummyNode: t,
    applyWithChunking: h,
    asNonCompoundGraph: o,
    buildLayerMatrix: l,
    intersectRect: i,
    mapValues: G,
    maxRank: b,
    normalizeRanks: u,
    notime: p,
    partition: w,
    pick: P,
    predecessorWeights: a,
    range: _,
    removeEmptyRanks: c,
    simplify: n,
    successorWeights: r,
    time: m,
    uniqueId: g,
    zipObject: K
  };
  function t(N, C, M, L) {
    for (var S = L; N.hasNode(S); )
      S = g(L);
    return M.dummy = C, N.setNode(S, M), S;
  }
  function n(N) {
    let C = new e().setGraph(N.graph());
    return N.nodes().forEach((M) => C.setNode(M, N.node(M))), N.edges().forEach((M) => {
      let L = C.edge(M.v, M.w) || { weight: 0, minlen: 1 }, S = N.edge(M);
      C.setEdge(M.v, M.w, {
        weight: L.weight + S.weight,
        minlen: Math.max(L.minlen, S.minlen)
      });
    }), C;
  }
  function o(N) {
    let C = new e({ multigraph: N.isMultigraph() }).setGraph(N.graph());
    return N.nodes().forEach((M) => {
      N.children(M).length || C.setNode(M, N.node(M));
    }), N.edges().forEach((M) => {
      C.setEdge(M, N.edge(M));
    }), C;
  }
  function r(N) {
    let C = N.nodes().map((M) => {
      let L = {};
      return N.outEdges(M).forEach((S) => {
        L[S.w] = (L[S.w] || 0) + N.edge(S).weight;
      }), L;
    });
    return K(N.nodes(), C);
  }
  function a(N) {
    let C = N.nodes().map((M) => {
      let L = {};
      return N.inEdges(M).forEach((S) => {
        L[S.v] = (L[S.v] || 0) + N.edge(S).weight;
      }), L;
    });
    return K(N.nodes(), C);
  }
  function i(N, C) {
    let M = N.x, L = N.y, S = C.x - M, Q = C.y - L, y = N.width / 2, O = N.height / 2;
    if (!S && !Q)
      throw new Error("Not possible to find intersection inside of the rectangle");
    let $, X;
    return Math.abs(Q) * y > Math.abs(S) * O ? (Q < 0 && (O = -O), $ = O * S / Q, X = O) : (S < 0 && (y = -y), $ = y, X = y * Q / S), { x: M + $, y: L + X };
  }
  function l(N) {
    let C = _(b(N) + 1).map(() => []);
    return N.nodes().forEach((M) => {
      let L = N.node(M), S = L.rank;
      S !== void 0 && (C[S][L.order] = M);
    }), C;
  }
  function u(N) {
    let C = N.nodes().map((L) => {
      let S = N.node(L).rank;
      return S === void 0 ? Number.MAX_VALUE : S;
    }), M = h(Math.min, C);
    N.nodes().forEach((L) => {
      let S = N.node(L);
      Object.hasOwn(S, "rank") && (S.rank -= M);
    });
  }
  function c(N) {
    let C = N.nodes().map((y) => N.node(y).rank), M = h(Math.min, C), L = [];
    N.nodes().forEach((y) => {
      let O = N.node(y).rank - M;
      L[O] || (L[O] = []), L[O].push(y);
    });
    let S = 0, Q = N.graph().nodeRankFactor;
    Array.from(L).forEach((y, O) => {
      y === void 0 && O % Q !== 0 ? --S : y !== void 0 && S && y.forEach(($) => N.node($).rank += S);
    });
  }
  function s(N, C, M, L) {
    let S = {
      width: 0,
      height: 0
    };
    return arguments.length >= 4 && (S.rank = M, S.order = L), t(N, "border", S, C);
  }
  function d(N, C = f) {
    const M = [];
    for (let L = 0; L < N.length; L += C) {
      const S = N.slice(L, L + C);
      M.push(S);
    }
    return M;
  }
  const f = 65535;
  function h(N, C) {
    if (C.length > f) {
      const M = d(C);
      return N.apply(null, M.map((L) => N.apply(null, L)));
    } else
      return N.apply(null, C);
  }
  function b(N) {
    const M = N.nodes().map((L) => {
      let S = N.node(L).rank;
      return S === void 0 ? Number.MIN_VALUE : S;
    });
    return h(Math.max, M);
  }
  function w(N, C) {
    let M = { lhs: [], rhs: [] };
    return N.forEach((L) => {
      C(L) ? M.lhs.push(L) : M.rhs.push(L);
    }), M;
  }
  function m(N, C) {
    let M = Date.now();
    try {
      return C();
    } finally {
      console.log(N + " time: " + (Date.now() - M) + "ms");
    }
  }
  function p(N, C) {
    return C();
  }
  let v = 0;
  function g(N) {
    var C = ++v;
    return N + ("" + C);
  }
  function _(N, C, M = 1) {
    C == null && (C = N, N = 0);
    let L = (Q) => Q < C;
    M < 0 && (L = (Q) => C < Q);
    const S = [];
    for (let Q = N; L(Q); Q += M)
      S.push(Q);
    return S;
  }
  function P(N, C) {
    const M = {};
    for (const L of C)
      N[L] !== void 0 && (M[L] = N[L]);
    return M;
  }
  function G(N, C) {
    let M = C;
    return typeof C == "string" && (M = (L) => L[C]), Object.entries(N).reduce((L, [S, Q]) => (L[S] = M(Q, S), L), {});
  }
  function K(N, C) {
    return N.reduce((M, L, S) => (M[L] = C[S], M), {});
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
    (a.graph().acyclicer === "greedy" ? e(a, l(a)) : o(a)).forEach((u) => {
      let c = a.edge(u);
      a.removeEdge(u), c.forwardName = u.name, c.reversed = !0, a.setEdge(u.w, u.v, c, t("rev"));
    });
    function l(u) {
      return (c) => u.edge(c).weight;
    }
  }
  function o(a) {
    let i = [], l = {}, u = {};
    function c(s) {
      Object.hasOwn(u, s) || (u[s] = !0, l[s] = !0, a.outEdges(s).forEach((d) => {
        Object.hasOwn(l, d.w) ? i.push(d) : c(d.w);
      }), delete l[s]);
    }
    return a.nodes().forEach(c), i;
  }
  function r(a) {
    a.edges().forEach((i) => {
      let l = a.edge(i);
      if (l.reversed) {
        a.removeEdge(i);
        let u = l.forwardName;
        delete l.reversed, delete l.forwardName, a.setEdge(i.w, i.v, l, u);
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
    let i = a.v, l = r.node(i).rank, u = a.w, c = r.node(u).rank, s = a.name, d = r.edge(a), f = d.labelRank;
    if (c === l + 1) return;
    r.removeEdge(a);
    let h, b, w;
    for (w = 0, ++l; l < c; ++w, ++l)
      d.points = [], b = {
        width: 0,
        height: 0,
        edgeLabel: d,
        edgeObj: a,
        rank: l
      }, h = e.addDummyNode(r, "edge", b, "_d"), l === f && (b.width = d.width, b.height = d.height, b.dummy = "edge-label", b.labelpos = d.labelpos), r.setEdge(i, h, { weight: d.weight }, s), w === 0 && r.graph().dummyChains.push(h), i = h;
    r.setEdge(i, u, { weight: d.weight }, s);
  }
  function o(r) {
    r.graph().dummyChains.forEach((a) => {
      let i = r.node(a), l = i.edgeLabel, u;
      for (r.setEdge(i.edgeObj, l); i.dummy; )
        u = r.successors(a)[0], r.removeNode(a), l.points.push({ x: i.x, y: i.y }), i.dummy === "edge-label" && (l.x = i.x, l.y = i.y, l.width = i.width, l.height = i.height), a = u, i = r.node(a);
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
      let u = o.outEdges(i).map((s) => s == null ? Number.POSITIVE_INFINITY : a(s.w) - o.edge(s).minlen);
      var c = e(Math.min, u);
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
  var e = at().Graph, t = fr().slack;
  Ni = n;
  function n(i) {
    var l = new e({ directed: !1 }), u = i.nodes()[0], c = i.nodeCount();
    l.setNode(u, {});
    for (var s, d; o(l, i) < c; )
      s = r(l, i), d = l.hasNode(s.v) ? t(i, s) : -t(i, s), a(l, i, d);
    return l;
  }
  function o(i, l) {
    function u(c) {
      l.nodeEdges(c).forEach((s) => {
        var d = s.v, f = c === d ? s.w : d;
        !i.hasNode(f) && !t(l, s) && (i.setNode(f, {}), i.setEdge(c, f, {}), u(f));
      });
    }
    return i.nodes().forEach(u), i.nodeCount();
  }
  function r(i, l) {
    return l.edges().reduce((c, s) => {
      let d = Number.POSITIVE_INFINITY;
      return i.hasNode(s.v) !== i.hasNode(s.w) && (d = t(l, s)), d < c[0] ? [d, s] : c;
    }, [Number.POSITIVE_INFINITY, null])[1];
  }
  function a(i, l, u) {
    i.nodes().forEach((c) => l.node(c).rank += u);
  }
  return Ni;
}
var Ci, qs;
function pk() {
  if (qs) return Ci;
  qs = 1;
  var e = yd(), t = fr().slack, n = fr().longestPath, o = at().alg.preorder, r = at().alg.postorder, a = Fe().simplify;
  Ci = i, i.initLowLimValues = s, i.initCutValues = l, i.calcCutValue = c, i.leaveEdge = f, i.enterEdge = h, i.exchangeEdges = b;
  function i(v) {
    v = a(v), n(v);
    var g = e(v);
    s(g), l(g, v);
    for (var _, P; _ = f(g); )
      P = h(g, v, _), b(g, v, _, P);
  }
  function l(v, g) {
    var _ = r(v, v.nodes());
    _ = _.slice(0, _.length - 1), _.forEach((P) => u(v, g, P));
  }
  function u(v, g, _) {
    var P = v.node(_), G = P.parent;
    v.edge(_, G).cutvalue = c(v, g, _);
  }
  function c(v, g, _) {
    var P = v.node(_), G = P.parent, K = !0, N = g.edge(_, G), C = 0;
    return N || (K = !1, N = g.edge(G, _)), C = N.weight, g.nodeEdges(_).forEach((M) => {
      var L = M.v === _, S = L ? M.w : M.v;
      if (S !== G) {
        var Q = L === K, y = g.edge(M).weight;
        if (C += Q ? y : -y, m(v, _, S)) {
          var O = v.edge(_, S).cutvalue;
          C += Q ? -O : O;
        }
      }
    }), C;
  }
  function s(v, g) {
    arguments.length < 2 && (g = v.nodes()[0]), d(v, {}, 1, g);
  }
  function d(v, g, _, P, G) {
    var K = _, N = v.node(P);
    return g[P] = !0, v.neighbors(P).forEach((C) => {
      Object.hasOwn(g, C) || (_ = d(v, g, _, C, P));
    }), N.low = K, N.lim = _++, G ? N.parent = G : delete N.parent, _;
  }
  function f(v) {
    return v.edges().find((g) => v.edge(g).cutvalue < 0);
  }
  function h(v, g, _) {
    var P = _.v, G = _.w;
    g.hasEdge(P, G) || (P = _.w, G = _.v);
    var K = v.node(P), N = v.node(G), C = K, M = !1;
    K.lim > N.lim && (C = N, M = !0);
    var L = g.edges().filter((S) => M === p(v, v.node(S.v), C) && M !== p(v, v.node(S.w), C));
    return L.reduce((S, Q) => t(g, Q) < t(g, S) ? Q : S);
  }
  function b(v, g, _, P) {
    var G = _.v, K = _.w;
    v.removeEdge(G, K), v.setEdge(P.v, P.w, {}), s(v), l(v, g), w(v, g);
  }
  function w(v, g) {
    var _ = v.nodes().find((G) => !g.node(G).parent), P = o(v, _);
    P = P.slice(1), P.forEach((G) => {
      var K = v.node(G).parent, N = g.edge(G, K), C = !1;
      N || (N = g.edge(K, G), C = !0), g.node(G).rank = g.node(K).rank + (C ? N.minlen : -N.minlen);
    });
  }
  function m(v, g, _) {
    return v.hasEdge(g, _);
  }
  function p(v, g, _) {
    return _.low <= g.lim && g.lim <= _.lim;
  }
  return Ci;
}
var Mi, Xs;
function gk() {
  if (Xs) return Mi;
  Xs = 1;
  var e = fr(), t = e.longestPath, n = yd(), o = pk();
  Mi = r;
  function r(u) {
    var c = u.graph().ranker;
    if (c instanceof Function)
      return c(u);
    switch (u.graph().ranker) {
      case "network-simplex":
        l(u);
        break;
      case "tight-tree":
        i(u);
        break;
      case "longest-path":
        a(u);
        break;
      case "none":
        break;
      default:
        l(u);
    }
  }
  var a = t;
  function i(u) {
    t(u), n(u);
  }
  function l(u) {
    o(u);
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
      let i = o.node(a), l = i.edgeObj, u = t(o, r, l.v, l.w), c = u.path, s = u.lca, d = 0, f = c[d], h = !0;
      for (; a !== l.w; ) {
        if (i = o.node(a), h) {
          for (; (f = c[d]) !== s && o.node(f).maxRank < i.rank; )
            d++;
          f === s && (h = !1);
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
    let l = [], u = [], c = Math.min(r[a].low, r[i].low), s = Math.max(r[a].lim, r[i].lim), d, f;
    d = a;
    do
      d = o.parent(d), l.push(d);
    while (d && (r[d].low > c || s > r[d].lim));
    for (f = d, d = i; (d = o.parent(d)) !== f; )
      u.push(d);
    return { path: l.concat(u.reverse()), lca: f };
  }
  function n(o) {
    let r = {}, a = 0;
    function i(l) {
      let u = a;
      o.children(l).forEach(i), r[l] = { low: u, lim: a++ };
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
    let l = e.addDummyNode(i, "root", {}, "_root"), u = o(i), c = Object.values(u), s = e.applyWithChunking(Math.max, c) - 1, d = 2 * s + 1;
    i.graph().nestingRoot = l, i.edges().forEach((h) => i.edge(h).minlen *= d);
    let f = r(i) + 1;
    i.children().forEach((h) => n(i, l, d, f, s, u, h)), i.graph().nodeRankFactor = d;
  }
  function n(i, l, u, c, s, d, f) {
    let h = i.children(f);
    if (!h.length) {
      f !== l && i.setEdge(l, f, { weight: 0, minlen: u });
      return;
    }
    let b = e.addBorderNode(i, "_bt"), w = e.addBorderNode(i, "_bb"), m = i.node(f);
    i.setParent(b, f), m.borderTop = b, i.setParent(w, f), m.borderBottom = w, h.forEach((p) => {
      n(i, l, u, c, s, d, p);
      let v = i.node(p), g = v.borderTop ? v.borderTop : p, _ = v.borderBottom ? v.borderBottom : p, P = v.borderTop ? c : 2 * c, G = g !== _ ? 1 : s - d[f] + 1;
      i.setEdge(b, g, {
        weight: P,
        minlen: G,
        nestingEdge: !0
      }), i.setEdge(_, w, {
        weight: P,
        minlen: G,
        nestingEdge: !0
      });
    }), i.parent(f) || i.setEdge(l, b, { weight: 0, minlen: s + d[f] });
  }
  function o(i) {
    var l = {};
    function u(c, s) {
      var d = i.children(c);
      d && d.length && d.forEach((f) => u(f, s + 1)), l[c] = s;
    }
    return i.children().forEach((c) => u(c, 1)), l;
  }
  function r(i) {
    return i.edges().reduce((l, u) => l + i.edge(u).weight, 0);
  }
  function a(i) {
    var l = i.graph();
    i.removeNode(l.nestingRoot), delete l.nestingRoot, i.edges().forEach((u) => {
      var c = i.edge(u);
      c.nestingEdge && i.removeEdge(u);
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
        for (let u = l.minRank, c = l.maxRank + 1; u < c; ++u)
          n(o, "borderLeft", "_bl", a, l, u), n(o, "borderRight", "_br", a, l, u);
      }
    }
    o.children().forEach(r);
  }
  function n(o, r, a, i, l, u) {
    let c = { width: 0, height: 0, rank: u, borderType: r }, s = l[r][u - 1], d = e.addDummyNode(o, "border", c, a);
    l[r][u] = d, o.setParent(d, i), s && o.setEdge(s, d, { weight: 1 });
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
  function e(u) {
    let c = u.graph().rankdir.toLowerCase();
    (c === "lr" || c === "rl") && n(u);
  }
  function t(u) {
    let c = u.graph().rankdir.toLowerCase();
    (c === "bt" || c === "rl") && r(u), (c === "lr" || c === "rl") && (i(u), n(u));
  }
  function n(u) {
    u.nodes().forEach((c) => o(u.node(c))), u.edges().forEach((c) => o(u.edge(c)));
  }
  function o(u) {
    let c = u.width;
    u.width = u.height, u.height = c;
  }
  function r(u) {
    u.nodes().forEach((c) => a(u.node(c))), u.edges().forEach((c) => {
      let s = u.edge(c);
      s.points.forEach(a), Object.hasOwn(s, "y") && a(s);
    });
  }
  function a(u) {
    u.y = -u.y;
  }
  function i(u) {
    u.nodes().forEach((c) => l(u.node(c))), u.edges().forEach((c) => {
      let s = u.edge(c);
      s.points.forEach(l), Object.hasOwn(s, "x") && l(s);
    });
  }
  function l(u) {
    let c = u.x;
    u.x = u.y, u.y = c;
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
    let o = {}, r = n.nodes().filter((s) => !n.children(s).length), a = r.map((s) => n.node(s).rank), i = e.applyWithChunking(Math.max, a), l = e.range(i + 1).map(() => []);
    function u(s) {
      if (o[s]) return;
      o[s] = !0;
      let d = n.node(s);
      l[d.rank].push(s), n.successors(s).forEach(u);
    }
    return r.sort((s, d) => n.node(s).rank - n.node(d).rank).forEach(u), l;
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
    let i = e(a, a.map((f, h) => h)), l = r.flatMap((f) => o.outEdges(f).map((h) => ({ pos: i[h.w], weight: o.edge(h).weight })).sort((h, b) => h.pos - b.pos)), u = 1;
    for (; u < a.length; ) u <<= 1;
    let c = 2 * u - 1;
    u -= 1;
    let s = new Array(c).fill(0), d = 0;
    return l.forEach((f) => {
      let h = f.pos + u;
      s[h] += f.weight;
      let b = 0;
      for (; h > 0; )
        h % 2 && (b += s[h + 1]), h = h - 1 >> 1, s[h] += f.weight;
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
          let u = t.edge(l), c = t.node(l.v);
          return {
            sum: i.sum + u.weight * c.order,
            weight: i.weight + u.weight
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
    r.forEach((u, c) => {
      let s = i[u.v] = {
        indegree: 0,
        in: [],
        out: [],
        vs: [u.v],
        i: c
      };
      u.barycenter !== void 0 && (s.barycenter = u.barycenter, s.weight = u.weight);
    }), a.edges().forEach((u) => {
      let c = i[u.v], s = i[u.w];
      c !== void 0 && s !== void 0 && (s.indegree++, c.out.push(i[u.w]));
    });
    let l = Object.values(i).filter((u) => !u.indegree);
    return n(l);
  }
  function n(r) {
    let a = [];
    function i(u) {
      return (c) => {
        c.merged || (c.barycenter === void 0 || u.barycenter === void 0 || c.barycenter >= u.barycenter) && o(u, c);
      };
    }
    function l(u) {
      return (c) => {
        c.in.push(u), --c.indegree === 0 && r.push(c);
      };
    }
    for (; r.length; ) {
      let u = r.pop();
      a.push(u), u.in.reverse().forEach(i(u)), u.out.forEach(l(u));
    }
    return a.filter((u) => !u.merged).map((u) => e.pick(u, ["vs", "i", "barycenter", "weight"]));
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
    let i = e.partition(r, (b) => Object.hasOwn(b, "barycenter")), l = i.lhs, u = i.rhs.sort((b, w) => w.i - b.i), c = [], s = 0, d = 0, f = 0;
    l.sort(o(!!a)), f = n(c, u, f), l.forEach((b) => {
      f += b.vs.length, c.push(b.vs), s += b.barycenter * b.weight, d += b.weight, f = n(c, u, f);
    });
    let h = { vs: c.flat(!0) };
    return d && (h.barycenter = s / d, h.weight = d), h;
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
  function o(i, l, u, c) {
    let s = i.children(l), d = i.node(l), f = d ? d.borderLeft : void 0, h = d ? d.borderRight : void 0, b = {};
    f && (s = s.filter((v) => v !== f && v !== h));
    let w = e(i, s);
    w.forEach((v) => {
      if (i.children(v.v).length) {
        let g = o(i, v.v, u, c);
        b[v.v] = g, Object.hasOwn(g, "barycenter") && a(v, g);
      }
    });
    let m = t(w, u);
    r(m, b);
    let p = n(m, c);
    if (f && (p.vs = [f, p.vs, h].flat(!0), i.predecessors(f).length)) {
      let v = i.node(i.predecessors(f)[0]), g = i.node(i.predecessors(h)[0]);
      Object.hasOwn(p, "barycenter") || (p.barycenter = 0, p.weight = 0), p.barycenter = (p.barycenter * p.weight + v.order + g.order) / (p.weight + 2), p.weight += 2;
    }
    return p;
  }
  function r(i, l) {
    i.forEach((u) => {
      u.vs = u.vs.flatMap((c) => l[c] ? l[c].vs : c);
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
  let e = at().Graph, t = Fe();
  Vi = n;
  function n(r, a, i, l) {
    l || (l = r.nodes());
    let u = o(r), c = new e({ compound: !0 }).setGraph({ root: u }).setDefaultNodeLabel((s) => r.node(s));
    return l.forEach((s) => {
      let d = r.node(s), f = r.parent(s);
      (d.rank === a || d.minRank <= a && a <= d.maxRank) && (c.setNode(s), c.setParent(s, f || u), r[i](s).forEach((h) => {
        let b = h.v === s ? h.w : h.v, w = c.edge(b, s), m = w !== void 0 ? w.weight : 0;
        c.setEdge(b, s, { weight: r.edge(h).weight + m });
      }), Object.hasOwn(d, "minRank") && c.setNode(s, {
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
      let l = t.parent(i), u, c;
      for (; l; ) {
        if (u = t.parent(l), u ? (c = r[u], r[u] = l) : (c = a, a = l), c && c !== l) {
          n.setEdge(c, l);
          return;
        }
        l = u;
      }
    });
  }
  return Hi;
}
var Fi, au;
function Ck() {
  if (au) return Fi;
  au = 1;
  let e = wk(), t = _k(), n = $k(), o = Sk(), r = Nk(), a = at().Graph, i = Fe();
  Fi = l;
  function l(d, f) {
    if (f && typeof f.customOrder == "function") {
      f.customOrder(d, l);
      return;
    }
    let h = i.maxRank(d), b = u(d, i.range(1, h + 1), "inEdges"), w = u(d, i.range(h - 1, -1, -1), "outEdges"), m = e(d);
    if (s(d, m), f && f.disableOptimalOrderHeuristic)
      return;
    let p = Number.POSITIVE_INFINITY, v;
    for (let g = 0, _ = 0; _ < 4; ++g, ++_) {
      c(g % 2 ? b : w, g % 4 >= 2), m = i.buildLayerMatrix(d);
      let P = t(d, m);
      P < p && (_ = 0, v = Object.assign({}, m), p = P);
    }
    s(d, v);
  }
  function u(d, f, h) {
    const b = /* @__PURE__ */ new Map(), w = (m, p) => {
      b.has(m) || b.set(m, []), b.get(m).push(p);
    };
    for (const m of d.nodes()) {
      const p = d.node(m);
      if (typeof p.rank == "number" && w(p.rank, m), typeof p.minRank == "number" && typeof p.maxRank == "number")
        for (let v = p.minRank; v <= p.maxRank; v++)
          v !== p.rank && w(v, m);
    }
    return f.map(function(m) {
      return o(d, m, h, b.get(m) || []);
    });
  }
  function c(d, f) {
    let h = new a();
    d.forEach(function(b) {
      let w = b.graph().root, m = n(b, w, h, f);
      m.vs.forEach((p, v) => b.node(p).order = v), r(b, h, m.vs);
    });
  }
  function s(d, f) {
    Object.values(f).forEach((h) => h.forEach((b, w) => d.node(b).order = w));
  }
  return Fi;
}
var Gi, lu;
function Mk() {
  if (lu) return Gi;
  lu = 1;
  let e = at().Graph, t = Fe();
  Gi = {
    positionX: h,
    findType1Conflicts: n,
    findType2Conflicts: o,
    addConflict: a,
    hasConflict: i,
    verticalAlignment: l,
    horizontalCompaction: u,
    alignCoordinates: d,
    findSmallestWidthAlignment: s,
    balance: f
  };
  function n(m, p) {
    let v = {};
    function g(_, P) {
      let G = 0, K = 0, N = _.length, C = P[P.length - 1];
      return P.forEach((M, L) => {
        let S = r(m, M), Q = S ? m.node(S).order : N;
        (S || M === C) && (P.slice(K, L + 1).forEach((y) => {
          m.predecessors(y).forEach((O) => {
            let $ = m.node(O), X = $.order;
            (X < G || Q < X) && !($.dummy && m.node(y).dummy) && a(v, O, y);
          });
        }), K = L + 1, G = Q);
      }), P;
    }
    return p.length && p.reduce(g), v;
  }
  function o(m, p) {
    let v = {};
    function g(P, G, K, N, C) {
      let M;
      t.range(G, K).forEach((L) => {
        M = P[L], m.node(M).dummy && m.predecessors(M).forEach((S) => {
          let Q = m.node(S);
          Q.dummy && (Q.order < N || Q.order > C) && a(v, S, M);
        });
      });
    }
    function _(P, G) {
      let K = -1, N, C = 0;
      return G.forEach((M, L) => {
        if (m.node(M).dummy === "border") {
          let S = m.predecessors(M);
          S.length && (N = m.node(S[0]).order, g(G, C, L, K, N), C = L, K = N);
        }
        g(G, C, G.length, N, P.length);
      }), G;
    }
    return p.length && p.reduce(_), v;
  }
  function r(m, p) {
    if (m.node(p).dummy)
      return m.predecessors(p).find((v) => m.node(v).dummy);
  }
  function a(m, p, v) {
    if (p > v) {
      let _ = p;
      p = v, v = _;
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
    let _ = {}, P = {}, G = {};
    return p.forEach((K) => {
      K.forEach((N, C) => {
        _[N] = N, P[N] = N, G[N] = C;
      });
    }), p.forEach((K) => {
      let N = -1;
      K.forEach((C) => {
        let M = g(C);
        if (M.length) {
          M = M.sort((S, Q) => G[S] - G[Q]);
          let L = (M.length - 1) / 2;
          for (let S = Math.floor(L), Q = Math.ceil(L); S <= Q; ++S) {
            let y = M[S];
            P[C] === C && N < G[y] && !i(v, C, y) && (P[y] = C, P[C] = _[C] = _[y], N = G[y]);
          }
        }
      });
    }), { root: _, align: P };
  }
  function u(m, p, v, g, _) {
    let P = {}, G = c(m, p, v, _), K = _ ? "borderLeft" : "borderRight";
    function N(L, S) {
      let Q = G.nodes(), y = Q.pop(), O = {};
      for (; y; )
        O[y] ? L(y) : (O[y] = !0, Q.push(y), Q = Q.concat(S(y))), y = Q.pop();
    }
    function C(L) {
      P[L] = G.inEdges(L).reduce((S, Q) => Math.max(S, P[Q.v] + G.edge(Q)), 0);
    }
    function M(L) {
      let S = G.outEdges(L).reduce((y, O) => Math.min(y, P[O.w] - G.edge(O)), Number.POSITIVE_INFINITY), Q = m.node(L);
      S !== Number.POSITIVE_INFINITY && Q.borderType !== K && (P[L] = Math.max(P[L], S));
    }
    return N(C, G.predecessors.bind(G)), N(M, G.successors.bind(G)), Object.keys(g).forEach((L) => P[L] = P[v[L]]), P;
  }
  function c(m, p, v, g) {
    let _ = new e(), P = m.graph(), G = b(P.nodesep, P.edgesep, g);
    return p.forEach((K) => {
      let N;
      K.forEach((C) => {
        let M = v[C];
        if (_.setNode(M), N) {
          var L = v[N], S = _.edge(L, M);
          _.setEdge(L, M, Math.max(G(m, C, N), S || 0));
        }
        N = C;
      });
    }), _;
  }
  function s(m, p) {
    return Object.values(p).reduce((v, g) => {
      let _ = Number.NEGATIVE_INFINITY, P = Number.POSITIVE_INFINITY;
      Object.entries(g).forEach(([K, N]) => {
        let C = w(m, K) / 2;
        _ = Math.max(N + C, _), P = Math.min(N - C, P);
      });
      const G = _ - P;
      return G < v[0] && (v = [G, g]), v;
    }, [Number.POSITIVE_INFINITY, null])[1];
  }
  function d(m, p) {
    let v = Object.values(p), g = t.applyWithChunking(Math.min, v), _ = t.applyWithChunking(Math.max, v);
    ["u", "d"].forEach((P) => {
      ["l", "r"].forEach((G) => {
        let K = P + G, N = m[K];
        if (N === p) return;
        let C = Object.values(N), M = g - t.applyWithChunking(Math.min, C);
        G !== "l" && (M = _ - t.applyWithChunking(Math.max, C)), M && (m[K] = t.mapValues(N, (L) => L + M));
      });
    });
  }
  function f(m, p) {
    return t.mapValues(m.ul, (v, g) => {
      if (p)
        return m[p.toLowerCase()][g];
      {
        let _ = Object.values(m).map((P) => P[g]).sort((P, G) => P - G);
        return (_[1] + _[2]) / 2;
      }
    });
  }
  function h(m) {
    let p = t.buildLayerMatrix(m), v = Object.assign(
      n(m, p),
      o(m, p)
    ), g = {}, _;
    ["u", "d"].forEach((G) => {
      _ = G === "u" ? p : Object.values(p).reverse(), ["l", "r"].forEach((K) => {
        K === "r" && (_ = _.map((L) => Object.values(L).reverse()));
        let N = (G === "u" ? m.predecessors : m.successors).bind(m), C = l(m, _, v, N), M = u(
          m,
          _,
          C.root,
          C.align,
          K === "r"
        );
        K === "r" && (M = t.mapValues(M, (L) => -L)), g[G + K] = M;
      });
    });
    let P = s(m, g);
    return d(g, P), f(g, m.graph().align);
  }
  function b(m, p, v) {
    return (g, _, P) => {
      let G = g.node(_), K = g.node(P), N = 0, C;
      if (N += G.width / 2, Object.hasOwn(G, "labelpos"))
        switch (G.labelpos.toLowerCase()) {
          case "l":
            C = -G.width / 2;
            break;
          case "r":
            C = G.width / 2;
            break;
        }
      if (C && (N += v ? C : -C), C = 0, N += (G.dummy ? p : m) / 2, N += (K.dummy ? p : m) / 2, N += K.width / 2, Object.hasOwn(K, "labelpos"))
        switch (K.labelpos.toLowerCase()) {
          case "l":
            C = K.width / 2;
            break;
          case "r":
            C = -K.width / 2;
            break;
        }
      return C && (N += v ? C : -C), C = 0, N;
    };
  }
  function w(m, p) {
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
    a.forEach((u) => {
      const c = u.reduce((s, d) => {
        const f = r.node(d).height;
        return s > f ? s : f;
      }, 0);
      u.forEach((s) => r.node(s).y = l + c / 2), l += c + i;
    });
  }
  return Yi;
}
var Ui, uu;
function Ik() {
  if (uu) return Ui;
  uu = 1;
  let e = fk(), t = hk(), n = gk(), o = Fe().normalizeRanks, r = vk(), a = Fe().removeEmptyRanks, i = mk(), l = yk(), u = bk(), c = Ck(), s = Tk(), d = Fe(), f = at().Graph;
  Ui = h;
  function h(H, q) {
    let Y = q && q.debugTiming ? d.time : d.notime;
    Y("layout", () => {
      let Z = Y("  buildLayoutGraph", () => N(H));
      Y("  runLayout", () => b(Z, Y, q)), Y("  updateInputGraph", () => w(H, Z));
    });
  }
  function b(H, q, Y) {
    q("    makeSpaceForEdgeLabels", () => C(H)), q("    removeSelfEdges", () => U(H)), q("    acyclic", () => e.run(H)), q("    nestingGraph.run", () => i.run(H)), q("    rank", () => n(d.asNonCompoundGraph(H))), q("    injectEdgeLabelProxies", () => M(H)), q("    removeEmptyRanks", () => a(H)), q("    nestingGraph.cleanup", () => i.cleanup(H)), q("    normalizeRanks", () => o(H)), q("    assignRankMinMax", () => L(H)), q("    removeEdgeLabelProxies", () => S(H)), q("    normalize.run", () => t.run(H)), q("    parentDummyChains", () => r(H)), q("    addBorderSegments", () => l(H)), q("    order", () => c(H, Y)), q("    insertSelfEdges", () => z(H)), q("    adjustCoordinateSystem", () => u.adjust(H)), q("    position", () => s(H)), q("    positionSelfEdges", () => x(H)), q("    removeBorderNodes", () => X(H)), q("    normalize.undo", () => t.undo(H)), q("    fixupEdgeLabelCoords", () => O(H)), q("    undoCoordinateSystem", () => u.undo(H)), q("    translateGraph", () => Q(H)), q("    assignNodeIntersects", () => y(H)), q("    reversePoints", () => $(H)), q("    acyclic.undo", () => e.undo(H));
  }
  function w(H, q) {
    H.nodes().forEach((Y) => {
      let Z = H.node(Y), ee = q.node(Y);
      Z && (Z.x = ee.x, Z.y = ee.y, Z.rank = ee.rank, q.children(Y).length && (Z.width = ee.width, Z.height = ee.height));
    }), H.edges().forEach((Y) => {
      let Z = H.edge(Y), ee = q.edge(Y);
      Z.points = ee.points, Object.hasOwn(ee, "x") && (Z.x = ee.x, Z.y = ee.y);
    }), H.graph().width = q.graph().width, H.graph().height = q.graph().height;
  }
  let m = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], p = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, v = ["acyclicer", "ranker", "rankdir", "align"], g = ["width", "height", "rank"], _ = { width: 0, height: 0 }, P = ["minlen", "weight", "width", "height", "labeloffset"], G = {
    minlen: 1,
    weight: 1,
    width: 0,
    height: 0,
    labeloffset: 10,
    labelpos: "r"
  }, K = ["labelpos"];
  function N(H) {
    let q = new f({ multigraph: !0, compound: !0 }), Y = ne(H.graph());
    return q.setGraph(Object.assign(
      {},
      p,
      V(Y, m),
      d.pick(Y, v)
    )), H.nodes().forEach((Z) => {
      let ee = ne(H.node(Z));
      const ae = V(ee, g);
      Object.keys(_).forEach((ye) => {
        ae[ye] === void 0 && (ae[ye] = _[ye]);
      }), q.setNode(Z, ae), q.setParent(Z, H.parent(Z));
    }), H.edges().forEach((Z) => {
      let ee = ne(H.edge(Z));
      q.setEdge(Z, Object.assign(
        {},
        G,
        V(ee, P),
        d.pick(ee, K)
      ));
    }), q;
  }
  function C(H) {
    let q = H.graph();
    q.ranksep /= 2, H.edges().forEach((Y) => {
      let Z = H.edge(Y);
      Z.minlen *= 2, Z.labelpos.toLowerCase() !== "c" && (q.rankdir === "TB" || q.rankdir === "BT" ? Z.width += Z.labeloffset : Z.height += Z.labeloffset);
    });
  }
  function M(H) {
    H.edges().forEach((q) => {
      let Y = H.edge(q);
      if (Y.width && Y.height) {
        let Z = H.node(q.v), ae = { rank: (H.node(q.w).rank - Z.rank) / 2 + Z.rank, e: q };
        d.addDummyNode(H, "edge-proxy", ae, "_ep");
      }
    });
  }
  function L(H) {
    let q = 0;
    H.nodes().forEach((Y) => {
      let Z = H.node(Y);
      Z.borderTop && (Z.minRank = H.node(Z.borderTop).rank, Z.maxRank = H.node(Z.borderBottom).rank, q = Math.max(q, Z.maxRank));
    }), H.graph().maxRank = q;
  }
  function S(H) {
    H.nodes().forEach((q) => {
      let Y = H.node(q);
      Y.dummy === "edge-proxy" && (H.edge(Y.e).labelRank = Y.rank, H.removeNode(q));
    });
  }
  function Q(H) {
    let q = Number.POSITIVE_INFINITY, Y = 0, Z = Number.POSITIVE_INFINITY, ee = 0, ae = H.graph(), ye = ae.marginx || 0, ve = ae.marginy || 0;
    function _e(re) {
      let le = re.x, A = re.y, T = re.width, R = re.height;
      q = Math.min(q, le - T / 2), Y = Math.max(Y, le + T / 2), Z = Math.min(Z, A - R / 2), ee = Math.max(ee, A + R / 2);
    }
    H.nodes().forEach((re) => _e(H.node(re))), H.edges().forEach((re) => {
      let le = H.edge(re);
      Object.hasOwn(le, "x") && _e(le);
    }), q -= ye, Z -= ve, H.nodes().forEach((re) => {
      let le = H.node(re);
      le.x -= q, le.y -= Z;
    }), H.edges().forEach((re) => {
      let le = H.edge(re);
      le.points.forEach((A) => {
        A.x -= q, A.y -= Z;
      }), Object.hasOwn(le, "x") && (le.x -= q), Object.hasOwn(le, "y") && (le.y -= Z);
    }), ae.width = Y - q + ye, ae.height = ee - Z + ve;
  }
  function y(H) {
    H.edges().forEach((q) => {
      let Y = H.edge(q), Z = H.node(q.v), ee = H.node(q.w), ae, ye;
      Y.points ? (ae = Y.points[0], ye = Y.points[Y.points.length - 1]) : (Y.points = [], ae = ee, ye = Z), Y.points.unshift(d.intersectRect(Z, ae)), Y.points.push(d.intersectRect(ee, ye));
    });
  }
  function O(H) {
    H.edges().forEach((q) => {
      let Y = H.edge(q);
      if (Object.hasOwn(Y, "x"))
        switch ((Y.labelpos === "l" || Y.labelpos === "r") && (Y.width -= Y.labeloffset), Y.labelpos) {
          case "l":
            Y.x -= Y.width / 2 + Y.labeloffset;
            break;
          case "r":
            Y.x += Y.width / 2 + Y.labeloffset;
            break;
        }
    });
  }
  function $(H) {
    H.edges().forEach((q) => {
      let Y = H.edge(q);
      Y.reversed && Y.points.reverse();
    });
  }
  function X(H) {
    H.nodes().forEach((q) => {
      if (H.children(q).length) {
        let Y = H.node(q), Z = H.node(Y.borderTop), ee = H.node(Y.borderBottom), ae = H.node(Y.borderLeft[Y.borderLeft.length - 1]), ye = H.node(Y.borderRight[Y.borderRight.length - 1]);
        Y.width = Math.abs(ye.x - ae.x), Y.height = Math.abs(ee.y - Z.y), Y.x = ae.x + Y.width / 2, Y.y = Z.y + Y.height / 2;
      }
    }), H.nodes().forEach((q) => {
      H.node(q).dummy === "border" && H.removeNode(q);
    });
  }
  function U(H) {
    H.edges().forEach((q) => {
      if (q.v === q.w) {
        var Y = H.node(q.v);
        Y.selfEdges || (Y.selfEdges = []), Y.selfEdges.push({ e: q, label: H.edge(q) }), H.removeEdge(q);
      }
    });
  }
  function z(H) {
    var q = d.buildLayerMatrix(H);
    q.forEach((Y) => {
      var Z = 0;
      Y.forEach((ee, ae) => {
        var ye = H.node(ee);
        ye.order = ae + Z, (ye.selfEdges || []).forEach((ve) => {
          d.addDummyNode(H, "selfedge", {
            width: ve.label.width,
            height: ve.label.height,
            rank: ye.rank,
            order: ae + ++Z,
            e: ve.e,
            label: ve.label
          }, "_se");
        }), delete ye.selfEdges;
      });
    });
  }
  function x(H) {
    H.nodes().forEach((q) => {
      var Y = H.node(q);
      if (Y.dummy === "selfedge") {
        var Z = H.node(Y.e.v), ee = Z.x + Z.width / 2, ae = Z.y, ye = Y.x - ee, ve = Z.height / 2;
        H.setEdge(Y.e, Y.label), H.removeNode(q), Y.label.points = [
          { x: ee + 2 * ye / 3, y: ae - ve },
          { x: ee + 5 * ye / 6, y: ae - ve },
          { x: ee + ye, y: ae },
          { x: ee + 5 * ye / 6, y: ae + ve },
          { x: ee + 2 * ye / 3, y: ae + ve }
        ], Y.label.x = Y.x, Y.label.y = Y.y;
      }
    });
  }
  function V(H, q) {
    return d.mapValues(d.pick(H, q), Number);
  }
  function ne(H) {
    var q = {};
    return H && Object.entries(H).forEach(([Y, Z]) => {
      typeof Y == "string" && (Y = Y.toLowerCase()), q[Y] = Z;
    }), q;
  }
  return Ui;
}
var qi, cu;
function Dk() {
  if (cu) return qi;
  cu = 1;
  let e = Fe(), t = at().Graph;
  qi = {
    debugOrdering: n
  };
  function n(o) {
    let r = e.buildLayerMatrix(o), a = new t({ compound: !0, multigraph: !0 }).setGraph({});
    return o.nodes().forEach((i) => {
      a.setNode(i, { label: i }), a.setParent(i, "layer" + o.node(i).rank);
    }), o.edges().forEach((i) => a.setEdge(i.v, i.w, {}, i.name)), r.forEach((i, l) => {
      let u = "layer" + l;
      a.setNode(u, { rank: "same" }), i.reduce((c, s) => (a.setEdge(c, s, { style: "invis" }), s));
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
    graphlib: at(),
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
      const u = { ...l, parent_id: l.parent_id || i || void 0 };
      t.push(u), n.set(u.id, u);
      const c = u.parent_id || "";
      o.has(c) || o.set(c, []), o.get(c).push(u), l.children?.length && r(l.children, l.id);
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
  const i = e.layout?.positions || {}, l = Ja(t, r), u = Math.max(1, Math.min(n.length, 3)), c = [];
  let s = 0;
  for (const m of n)
    if (i[m.id]) c.push(i[m.id]);
    else {
      const p = s % u, v = Math.floor(s / u);
      c.push({ x: Fn + p * (ja + xa), y: bd + v * (Ea + wd) }), s++;
    }
  let d = 0, f = 0;
  n.forEach((m, p) => {
    d = Math.max(d, c[p].x + hr(m)), f = Math.max(f, c[p].y + Ea);
  });
  const h = Math.max(300, d + Fn), b = Math.max(200, f + Fn), w = [{
    id: t.id,
    type: "boundary",
    position: { x: o.x, y: o.y },
    data: { label: t.name, color: l, width: h, height: b },
    style: { width: `${h}px`, height: `${b}px` }
  }];
  return n.forEach((m, p) => {
    w.push({
      id: m.id,
      type: "graphNode",
      parentNode: t.id,
      extent: "parent",
      expandParent: !0,
      position: { x: c[p].x, y: c[p].y },
      data: $d(m, [], r, a)
    });
  }), w;
}
function pu(e, t) {
  const n = t.get(e.type), o = e.properties || {}, r = String(o.stroke || n?.stroke || n?.color || zk), a = Number(o.strokeWidth || o.stroke_width || n?.stroke_width || n?.strokeWidth || 1.6), i = String(o.routing || n?.render?.routing || "default"), l = o.animated === !0 || o.animated === "true" || n?.animated === !0, u = String(o.dash || n?.dash || n?.dash_array || ""), c = String(o.direction || n?.direction || "directed"), s = o.bidirectional === !0 || c === "bidirectional", d = {
    id: e.id,
    source: e.source_id,
    target: e.target_id,
    type: i,
    label: e.label || "",
    animated: l,
    style: { stroke: r, strokeWidth: a, strokeDasharray: u },
    labelStyle: { fill: "var(--kg-muted)", fontSize: "10px" },
    labelBgStyle: { fill: "var(--kg-bg)", fillOpacity: 0.9 },
    markerEnd: { type: Jn.ArrowClosed, color: r, width: 16, height: 12 }
  };
  return s && (d.markerStart = { type: Jn.ArrowClosed, color: r, width: 16, height: 12 }), o.sourceHandle && (d.sourceHandle = String(o.sourceHandle)), o.targetHandle && (d.targetHandle = String(o.targetHandle)), d;
}
function Wk(e, t, n) {
  const o = Za(e.nodes || []), r = Gn(e.schema?.node_types || []), a = Gn(e.schema?.edge_types || []), i = Gn(e.schema?.material_types || []), l = [], u = [];
  (o.childrenByParent.get(n || "") || []).forEach((p, v) => {
    const g = o.childrenByParent.get(p.id) || [], _ = qk(e, p, v);
    g.length && t.has(p.id) ? l.push(...Xk(e, p, g, _, r, i)) : l.push({ id: p.id, type: "graphNode", position: { x: _.x, y: _.y }, data: $d(p, g, r, i) });
  });
  const s = new Set(l.map((p) => p.id));
  function d(p) {
    let v = p;
    for (; v; ) {
      if (s.has(v)) return v;
      v = o.nodeById.get(v)?.parent_id;
    }
  }
  function f(p) {
    return o.nodeById.get(p)?.name || p;
  }
  function h(p) {
    let v = p, g = o.nodeById.get(p);
    for (; v; ) {
      const _ = o.nodeById.get(v)?.parent_id;
      if (!_) break;
      v = _, g = o.nodeById.get(v);
    }
    return g?.name || "";
  }
  const b = /* @__PURE__ */ new Map();
  function w(p) {
    const v = `${kd}${p}`;
    if (!b.has(v)) {
      const _ = o.nodeById.get(p) || { type: "", name: p };
      b.set(v, {
        id: v,
        type: "portalNode",
        position: { x: 0, y: 0 },
        draggable: !1,
        selectable: !1,
        connectable: !1,
        data: {
          label: _.name,
          color: Ja(_, r),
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
    let v = d(p.source_id), g = d(p.target_id), _ = !1;
    if (v && !g ? (g = w(p.target_id), _ = !0) : !v && g && (v = w(p.source_id), _ = !0), !v || !g || v === g) continue;
    if (!_ && v === p.source_id && g === p.target_id) {
      u.push(pu(p, a));
      continue;
    }
    const G = `${p.type}|${v}|${g}`;
    let K = m.get(G);
    K || (K = { s: v, t: g, sample: p, portal: _, members: [] }, m.set(G, K)), K.members.push({ id: p.id, type: p.type, label: p.label || "", source: f(p.source_id), target: f(p.target_id), sourceId: p.source_id, targetId: p.target_id });
  }
  for (const p of m.values()) {
    const v = {
      ...p.sample,
      id: `agg:${p.sample.type}:${p.s}:${p.t}`,
      source_id: p.s,
      target_id: p.t,
      properties: { ...p.sample.properties || {}, sourceHandle: void 0, targetHandle: void 0 }
    }, g = pu(v, a);
    g.data = { ...g.data || {}, aggregated: !0, portal: p.portal, count: p.members.length, members: p.members }, p.members.length > 1 && (g.label = p.sample.label ? `${p.sample.label} ×${p.members.length}` : `×${p.members.length}`), u.push(g);
  }
  if (b.size) {
    let p = 0, v = Number.POSITIVE_INFINITY;
    for (const P of l)
      p = Math.max(p, P.position.x + Number(P.data?.width || ja)), v = Math.min(v, P.position.y);
    Number.isFinite(v) || (v = 40);
    const g = 52;
    let _ = 0;
    for (const P of b.values())
      P.position = { x: p + 120, y: v + _ * g }, _ += 1, l.push(P);
  }
  return { flowNodes: l, flowEdges: u, flat: o };
}
function Kk(e, t, n) {
  const o = Za(e.nodes || []), r = o.childrenByParent.get(n || "") || [];
  if (!r.length) return {};
  const a = new Set(r.map((s) => s.id)), i = new hu.graphlib.Graph();
  i.setGraph({ rankdir: t, nodesep: 46, ranksep: 70, marginx: 30, marginy: 30 }), i.setDefaultEdgeLabel(() => ({}));
  for (const s of r) {
    const d = o.childrenByParent.get(s.id) || [];
    let f = hr(s), h = Bk;
    if (d.length) {
      const b = Math.max(1, Math.min(d.length, 3)), w = Math.ceil(d.length / 3), m = Math.max(...d.map((p) => hr(p)));
      f = Math.max(300, b * (m + xa) - xa + Fn * 2), h = w * Ea + (w - 1) * wd + bd + Fn;
    }
    i.setNode(s.id, { width: f, height: h });
  }
  function l(s) {
    let d = s;
    for (; d; ) {
      if (a.has(d)) return d;
      d = o.nodeById.get(d)?.parent_id;
    }
  }
  const u = /* @__PURE__ */ new Set();
  for (const s of e.edges || []) {
    const d = l(s.source_id), f = l(s.target_id);
    if (!d || !f || d === f) continue;
    const h = `${d}->${f}`;
    u.has(h) || (u.add(h), i.setEdge(d, f));
  }
  hu.layout(i);
  const c = {};
  for (const s of r) {
    const d = i.node(s.id);
    d && (c[s.id] = { x: Math.round(d.x - d.width / 2), y: Math.round(d.y - d.height / 2) });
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
}, ox = ["aria-label"], rx = /* @__PURE__ */ Ee({
  __name: "ComponentPicker",
  props: {
    modelValue: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = e, o = t, r = he(null), a = he([]), i = he(null), l = he(!1), u = he(""), c = oe(() => jk(a.value.at(-1)?.id || null));
    let s = null, d = 0, f = 0;
    async function h(v) {
      const g = ++f;
      if (i.value = null, !!v)
        try {
          const { data: _ } = await zo.get(Zk(v));
          if (!_.success || !_.entry) throw new Error(_.error || "Could not load the selected component.");
          g === f && (i.value = _.entry);
        } catch (_) {
          g === f && (u.value = _ instanceof Error ? _.message : "Could not load the selected component.");
        }
    }
    function b(v) {
      const g = v.detail;
      if (typeof g?.thread_id != "string") {
        u.value = "Component picker returns an invalid selection.";
        return;
      }
      o("update:modelValue", g.thread_id), h(g.thread_id);
    }
    function w(v) {
      u.value = v.detail?.message || "Component picker is unavailable.";
    }
    async function m() {
      const v = ++d;
      l.value = !0, u.value = "";
      try {
        if (await Tf("wc-component-picker", { timeoutMs: 8e3 }), v !== d || !r.value) return;
        s?.removeEventListener("change", b), s?.removeEventListener("error", w), s = document.createElement("wc-component-picker"), s.setAttribute("source", c.value), s.setAttribute("placeholder", "Select a component…"), s.setAttribute("value", JSON.stringify({ thread_id: n.modelValue || "" })), s.addEventListener("change", b), s.addEventListener("error", w), r.value.replaceChildren(s);
      } catch (g) {
        v === d && (u.value = g instanceof Error ? g.message : "Component picker is unavailable.");
      } finally {
        v === d && (l.value = !1);
      }
    }
    function p() {
      i.value && gu(i.value) && (a.value = [...a.value, i.value]);
    }
    return xe(c, (v) => s?.setAttribute("source", v)), xe(() => n.modelValue || "", (v) => {
      s?.setAttribute("value", JSON.stringify({ thread_id: v })), h(v);
    }), lt(() => {
      m(), h(n.modelValue || "");
    }), lo(() => {
      d += 1, f += 1, s?.removeEventListener("change", b), s?.removeEventListener("error", w), s = null;
    }), (v, g) => (D(), F("div", Jk, [
      I("div", Qk, [
        I("button", {
          class: Ne(["kg-mini kg-mini--wide", { active: !a.value.length }]),
          onClick: g[0] || (g[0] = (_) => a.value = [])
        }, "Root", 2),
        (D(!0), F(be, null, Se(a.value, (_, P) => (D(), F("button", {
          key: _.id,
          class: "kg-mini kg-mini--wide",
          onClick: (G) => a.value = a.value.slice(0, P + 1)
        }, fe(_.name || "Untitled folder"), 9, ex))), 128))
      ]),
      I("div", {
        ref_key: "host",
        ref: r
      }, null, 512),
      l.value ? (D(), F("span", tx, "Loading component picker…")) : se("", !0),
      u.value ? (D(), F("div", nx, [
        bt(fe(u.value) + " ", 1),
        I("button", {
          class: "kg-mini kg-mini--wide",
          onClick: m
        }, "Retry")
      ])) : se("", !0),
      i.value && te(gu)(i.value) ? (D(), F("button", {
        key: 2,
        class: "kg-mini kg-mini--wide",
        "aria-label": `Browse ${i.value.name || "folder"}`,
        onClick: p
      }, "Browse " + fe(i.value.name || "folder"), 9, ox)) : se("", !0)
    ]));
  }
}), ix = { class: "kg-source" }, ax = ["value"], lx = ["value"], sx = {
  key: 1,
  class: "kg-url"
}, ux = ["value"], cx = ["href"], dx = ["value"], fx = /* @__PURE__ */ Ee({
  __name: "MaterialSourceEditor",
  props: {
    material: {}
  },
  emits: ["update"],
  setup(e, { emit: t }) {
    const n = e, o = t, r = oe(() => String(n.material.source?.type || "inline"));
    function a(l) {
      o("update", { source: { ...n.material.source || {}, type: l } });
    }
    function i(l, u) {
      o("update", { source: { ...n.material.source || {}, [l]: u } });
    }
    return (l, u) => (D(), F("div", ix, [
      I("select", {
        class: "kg-input kg-small",
        value: r.value,
        onChange: u[0] || (u[0] = (c) => a(c.target.value))
      }, [...u[5] || (u[5] = [
        I("option", { value: "inline" }, "inline", -1),
        I("option", { value: "url" }, "url", -1),
        I("option", { value: "upload" }, "upload", -1),
        I("option", { value: "component" }, "component", -1)
      ])], 40, ax),
      r.value === "inline" ? (D(), F("textarea", {
        key: 0,
        class: "kg-textarea kg-small",
        rows: "2",
        value: String(e.material.source?.text || ""),
        placeholder: "inline text",
        onChange: u[1] || (u[1] = (c) => i("text", c.target.value))
      }, null, 40, lx)) : r.value === "url" ? (D(), F("div", sx, [
        I("input", {
          class: "kg-input kg-small",
          value: String(e.material.source?.url || ""),
          placeholder: "https://...",
          onChange: u[2] || (u[2] = (c) => i("url", c.target.value))
        }, null, 40, ux),
        e.material.source?.url ? (D(), F("a", {
          key: 0,
          class: "kg-url-go",
          href: String(e.material.source?.url),
          target: "_blank",
          rel: "noopener",
          title: "Open"
        }, "↗", 8, cx)) : se("", !0)
      ])) : r.value === "upload" ? (D(), F("input", {
        key: 2,
        class: "kg-input kg-small",
        value: String(e.material.source?.upload_id || ""),
        placeholder: "upload id",
        onChange: u[3] || (u[3] = (c) => i("upload_id", c.target.value))
      }, null, 40, dx)) : r.value === "component" ? (D(), Me(rx, {
        key: 3,
        "model-value": String(e.material.source?.component_id || ""),
        "onUpdate:modelValue": u[4] || (u[4] = (c) => i("component_id", c))
      }, null, 8, ["model-value"])) : se("", !0)
    ]));
  }
}), hx = { class: "kg-mat-kind" }, px = ["title"], gx = ["aria-label"], vx = ["value"], mx = ["value"], yx = ["value", "placeholder", "onChange"], bx = ["value", "onChange"], wx = { value: "" }, _x = ["value"], kx = ["type", "value", "placeholder", "onChange"], Qa = /* @__PURE__ */ Ee({
  __name: "MaterialCard",
  props: {
    material: {},
    materialTypes: {},
    expanded: { type: Boolean }
  },
  emits: ["toggle", "update", "remove"],
  setup(e, { emit: t }) {
    const n = e, o = t, r = oe(() => n.materialTypes.find((c) => c.id === n.material.kind)), a = oe(() => String(r.value?.title || n.material.kind)), i = oe(() => {
      const c = r.value?.fields;
      return Array.isArray(c) ? c : c && typeof c == "object" ? Object.entries(c).map(([s, d]) => ({ key: s, ...d || {} })) : [];
    }), l = oe(() => {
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
      const s = String(c?.text || n.material.summary || "");
      return s ? s.slice(0, 60) : "empty";
    });
    function u(c, s) {
      o("update", { meta: { ...n.material.meta || {}, [c]: s } });
    }
    return (c, s) => (D(), F("div", {
      class: Ne(["kg-material", { "kg-material--open": e.expanded }])
    }, [
      I("div", {
        class: "kg-material-head",
        role: "button",
        tabindex: "0",
        onClick: s[1] || (s[1] = (d) => o("toggle")),
        onKeydown: [
          s[2] || (s[2] = Qe((d) => o("toggle"), ["enter"])),
          s[3] || (s[3] = Qe(qe((d) => o("toggle"), ["prevent"]), ["space"]))
        ]
      }, [
        I("span", hx, fe(a.value), 1),
        I("span", {
          class: "kg-mat-title",
          title: l.value
        }, fe(l.value), 9, px),
        I("span", {
          class: Ne(["kg-mat-chevron", { open: e.expanded }])
        }, "›", 2),
        I("button", {
          class: "kg-mini kg-danger",
          "aria-label": `Remove ${a.value} material`,
          onClick: s[0] || (s[0] = qe((d) => o("remove"), ["stop"]))
        }, "×", 8, gx)
      ], 32),
      e.expanded ? (D(), F(be, { key: 0 }, [
        I("input", {
          class: "kg-input kg-small",
          value: e.material.title || "",
          placeholder: "title",
          onChange: s[4] || (s[4] = (d) => o("update", { title: d.target.value }))
        }, null, 40, vx),
        I("textarea", {
          class: "kg-textarea kg-small",
          rows: "2",
          value: e.material.summary || "",
          placeholder: "summary",
          onChange: s[5] || (s[5] = (d) => o("update", { summary: d.target.value }))
        }, null, 40, mx),
        (D(!0), F(be, null, Se(i.value, (d) => (D(), F(be, {
          key: d.key
        }, [
          d.type === "textarea" || d.key === "body" ? (D(), F("textarea", {
            key: 0,
            class: "kg-textarea kg-small",
            rows: "2",
            value: String(e.material.meta?.[d.key] ?? ""),
            placeholder: d.label || d.key,
            onChange: (f) => u(d.key, f.target.value)
          }, null, 40, yx)) : d.type === "select" ? (D(), F("select", {
            key: 1,
            class: "kg-input kg-small",
            value: String(e.material.meta?.[d.key] ?? ""),
            onChange: (f) => u(d.key, f.target.value)
          }, [
            I("option", wx, fe(d.label || d.key), 1),
            (D(!0), F(be, null, Se(d.options || [], (f) => (D(), F("option", {
              key: f,
              value: f
            }, fe(f), 9, _x))), 128))
          ], 40, bx)) : (D(), F("input", {
            key: 2,
            class: "kg-input kg-small",
            type: d.type === "number" ? "number" : "text",
            value: String(e.material.meta?.[d.key] ?? ""),
            placeholder: d.label || d.key,
            onChange: (f) => u(d.key, f.target.value)
          }, null, 40, kx))
        ], 64))), 128)),
        Ie(fx, {
          material: e.material,
          onUpdate: s[6] || (s[6] = (d) => o("update", d))
        }, null, 8, ["material"])
      ], 64)) : se("", !0)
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
}, sE = { class: "kg-materials" }, uE = /* @__PURE__ */ Ee({
  __name: "NodePanel",
  props: {
    readOnly: { type: Boolean },
    node: {},
    nodeTypes: {},
    materialTypes: {},
    materials: {},
    hasChildren: { type: Boolean },
    expanded: { type: Boolean }
  },
  emits: ["update", "delete", "material-add", "component-ref-add", "material-update", "material-remove", "drill", "toggle-expand", "collapse", "close"],
  setup(e, { emit: t }) {
    const n = e, o = t, r = he(null), a = he(""), i = he(""), l = he(!1), u = he(!1), c = he(/* @__PURE__ */ new Set());
    xe(() => n.materials.length, (z, x) => {
      if (z > (x ?? 0)) {
        const V = n.materials[n.materials.length - 1];
        V && (c.value = /* @__PURE__ */ new Set([...c.value, V.id]));
      }
    }), xe(() => n.node.id, () => {
      c.value = /* @__PURE__ */ new Set(), u.value = !1, r.value = null;
    });
    const s = oe(() => n.node.properties || {}), d = oe(() => String(s.value.accent || s.value.color || v(n.node.type))), f = oe(() => String(s.value.style || "solid")), h = oe(() => String(s.value.animation || "")), b = oe(() => Number(s.value.width || 210)), w = oe(() => Number(s.value.radius ?? 6)), m = oe(() => [...n.nodeTypes].sort((z, x) => (z.title || z.id).localeCompare(x.title || x.id))), p = oe(() => n.materialTypes.filter((z) => !z.targets || z.targets.includes("node")));
    function v(z) {
      return String(n.nodeTypes.find((x) => x.id === z)?.color || "var(--p-primary-color)");
    }
    function g(z, x) {
      r.value = z, a.value = x;
    }
    function _(z) {
      r.value = null;
      const x = z === "name" ? n.node.name : n.node.description || "";
      a.value !== x && o("update", { [z]: a.value });
    }
    function P(z) {
      z !== n.node.type && o("update", { type: z });
    }
    function G(z, x) {
      o("update", { properties: { ...s.value, [z]: x } });
    }
    function K() {
      const z = i.value.trim();
      if (!z) return;
      const x = n.node.tags || [];
      x.includes(z) || o("update", { tags: [...x, z] }), i.value = "";
    }
    function N(z) {
      o("update", { tags: (n.node.tags || []).filter((x) => x !== z) });
    }
    function C() {
      return xd(s.value.handles);
    }
    function M(z) {
      return C().filter((x) => x.side === z).length;
    }
    function L(z) {
      const x = s.value[`_port_${z}`];
      return typeof x == "number" ? x : M(z);
    }
    function S(z) {
      const x = [...C()], V = L(z), ne = z === "top" || z === "left" ? "target" : "source";
      x.push({ id: `${z}-${V}`, type: ne, side: z }), o("update", { properties: { ...s.value, handles: JSON.stringify(x), [`_port_${z}`]: V + 1 } });
    }
    function Q(z) {
      const x = [...C()], V = x.filter((q) => q.side === z);
      if (!V.length) return;
      const ne = V[V.length - 1], H = x.findIndex((q) => q.id === ne.id);
      H >= 0 && x.splice(H, 1), o("update", { properties: { ...s.value, handles: JSON.stringify(x), [`_port_${z}`]: L(z) } });
    }
    function y(z) {
      l.value = !1, o("material-add", z);
    }
    function O() {
      return p.value.find((z) => z.id === "reference")?.id || p.value.find((z) => z.id === "component")?.id || p.value[0]?.id || "reference";
    }
    function $(z) {
      const x = new Set(c.value);
      x.has(z) ? x.delete(z) : x.add(z), c.value = x;
    }
    const X = ["", "pulse", "glow", "blink", "breathe", "shake"], U = [
      { k: "top", l: "T" },
      { k: "left", l: "L" },
      { k: "right", l: "R" },
      { k: "bottom", l: "B" }
    ];
    return (z, x) => (D(), F("div", xx, [
      e.readOnly ? (D(), F("div", Ex, [
        I("div", $x, [
          x[26] || (x[26] = I("span", { class: "kg-kicker" }, "Node", -1)),
          I("button", {
            class: "kg-x",
            "aria-label": "Close node inspector",
            onClick: x[0] || (x[0] = (V) => o("close"))
          }, "×")
        ]),
        I("h3", Sx, fe(e.node.name), 1),
        I("div", {
          class: "kg-desc-preview",
          innerHTML: te(ka)(e.node.description || e.node.name)
        }, null, 8, Nx),
        x[27] || (x[27] = I("p", { class: "kg-muted" }, "Read only", -1))
      ])) : (D(), F(be, { key: 1 }, [
        I("div", {
          class: "kg-hdr",
          style: Re({ borderLeftColor: d.value })
        }, [
          I("div", Cx, [
            I("span", {
              class: "kg-hdr-dot",
              style: Re({ background: d.value })
            }, null, 4),
            I("select", {
              class: "kg-type-sel",
              value: e.node.type,
              onChange: x[1] || (x[1] = (V) => P(V.target.value))
            }, [
              (D(!0), F(be, null, Se(m.value, (V) => (D(), F("option", {
                key: V.id,
                value: V.id
              }, fe(V.title || V.id), 9, Tx))), 128)),
              m.value.length ? se("", !0) : (D(), F("option", Ix, "note"))
            ], 40, Mx),
            I("button", {
              class: "kg-x kg-x--chev",
              title: "Hide inspector",
              "aria-label": "Hide inspector",
              onClick: x[2] || (x[2] = (V) => o("collapse"))
            }, "»"),
            I("button", {
              class: "kg-x",
              title: "Close",
              "aria-label": "Close node inspector",
              onClick: x[3] || (x[3] = (V) => o("close"))
            }, "×")
          ]),
          r.value === "name" ? (D(), F("div", Dx, [
            jt(I("input", {
              class: "kg-input kg-title-input",
              "onUpdate:modelValue": x[4] || (x[4] = (V) => a.value = V),
              onKeyup: x[5] || (x[5] = Qe((V) => _("name"), ["enter"])),
              onBlur: x[6] || (x[6] = (V) => _("name")),
              autofocus: ""
            }, null, 544), [
              [dn, a.value]
            ])
          ])) : (D(), F("div", {
            key: 1,
            class: "kg-editable-title",
            role: "button",
            tabindex: "0",
            onClick: x[7] || (x[7] = (V) => g("name", e.node.name)),
            onKeydown: [
              x[8] || (x[8] = Qe((V) => g("name", e.node.name), ["enter"])),
              x[9] || (x[9] = Qe(qe((V) => g("name", e.node.name), ["prevent"]), ["space"]))
            ]
          }, fe(e.node.name), 33)),
          r.value === "description" ? (D(), F("div", Ax, [
            jt(I("textarea", {
              class: "kg-textarea",
              rows: "4",
              "onUpdate:modelValue": x[10] || (x[10] = (V) => a.value = V),
              onBlur: x[11] || (x[11] = (V) => _("description")),
              autofocus: ""
            }, null, 544), [
              [dn, a.value]
            ])
          ])) : (D(), F("div", {
            key: 3,
            class: "kg-desc-preview",
            role: "button",
            tabindex: "0",
            onClick: x[12] || (x[12] = (V) => g("description", e.node.description || "")),
            onKeydown: [
              x[13] || (x[13] = Qe((V) => g("description", e.node.description || ""), ["enter"])),
              x[14] || (x[14] = Qe(qe((V) => g("description", e.node.description || ""), ["prevent"]), ["space"]))
            ],
            innerHTML: e.node.description ? te(ka)(e.node.description) : "<em>add description…</em>"
          }, null, 40, Px))
        ], 4),
        e.hasChildren ? (D(), F("div", Ox, [
          I("button", {
            class: "kg-btn kg-btn--ghost",
            onClick: x[15] || (x[15] = (V) => o("toggle-expand"))
          }, fe(e.expanded ? "Collapse" : "Expand"), 1),
          I("button", {
            class: "kg-btn kg-btn--ghost",
            onClick: x[16] || (x[16] = (V) => o("drill"))
          }, "Open ›")
        ])) : se("", !0),
        I("button", {
          class: Ne(["kg-disclosure", { open: u.value }]),
          onClick: x[17] || (x[17] = (V) => u.value = !u.value)
        }, [
          x[28] || (x[28] = I("span", null, "Style", -1)),
          I("span", Rx, [
            I("span", {
              class: "kg-swatch kg-swatch--peek",
              style: Re({ background: d.value })
            }, null, 4)
          ]),
          x[29] || (x[29] = I("span", { class: "kg-disclosure-chevron" }, "›", -1))
        ], 2),
        u.value ? (D(), F("div", zx, [
          I("div", Bx, [
            (D(!0), F(be, null, Se(te(dr), (V) => (D(), F("button", {
              key: V.value,
              class: Ne(["kg-swatch", { active: d.value === V.value }]),
              style: Re({ background: V.value }),
              "aria-label": `Use node color ${V.label}`,
              onClick: (ne) => G("accent", V.value)
            }, null, 14, Lx))), 128))
          ]),
          I("div", Vx, [
            x[30] || (x[30] = I("span", { class: "kg-mini-label" }, "Border", -1)),
            I("button", {
              class: Ne(["kg-chip", { active: f.value === "solid" }]),
              onClick: x[18] || (x[18] = (V) => G("style", "solid"))
            }, "solid", 2),
            I("button", {
              class: Ne(["kg-chip", { active: f.value === "dashed" }]),
              onClick: x[19] || (x[19] = (V) => G("style", "dashed"))
            }, "dashed", 2)
          ]),
          I("div", Hx, [
            x[31] || (x[31] = I("span", { class: "kg-mini-label" }, "Animate", -1)),
            (D(), F(be, null, Se(X, (V) => I("button", {
              key: V,
              class: Ne(["kg-chip", { active: h.value === V }]),
              onClick: (ne) => G("animation", V)
            }, fe(V || "none"), 11, Fx)), 64))
          ]),
          I("div", Gx, [
            x[32] || (x[32] = I("span", { class: "kg-mini-label" }, "W", -1)),
            I("input", {
              type: "range",
              min: "150",
              max: "640",
              step: "10",
              value: b.value,
              onInput: x[20] || (x[20] = (V) => G("width", Number(V.target.value)))
            }, null, 40, Yx),
            I("span", Ux, fe(b.value), 1),
            x[33] || (x[33] = I("span", { class: "kg-mini-label" }, "R", -1)),
            I("input", {
              type: "range",
              min: "0",
              max: "30",
              step: "2",
              value: w.value,
              onInput: x[21] || (x[21] = (V) => G("radius", Number(V.target.value)))
            }, null, 40, qx),
            I("span", Xx, fe(w.value), 1)
          ])
        ])) : se("", !0),
        I("div", Wx, [
          x[34] || (x[34] = I("span", { class: "kg-mini-label" }, "Ports", -1)),
          I("div", Kx, [
            (D(), F(be, null, Se(U, (V) => I("div", {
              key: V.k,
              class: "kg-port-cell"
            }, [
              I("button", {
                class: "kg-mini",
                "aria-label": `Remove ${V.k} port`,
                onClick: (ne) => Q(V.k)
              }, "−", 8, jx),
              I("span", Zx, fe(M(V.k)), 1),
              I("button", {
                class: "kg-mini",
                "aria-label": `Add ${V.k} port`,
                onClick: (ne) => S(V.k)
              }, "+", 8, Jx),
              I("span", Qx, fe(V.l), 1)
            ])), 64))
          ])
        ]),
        x[36] || (x[36] = I("label", { class: "kg-label" }, "Tags", -1)),
        I("div", eE, [
          (D(!0), F(be, null, Se(e.node.tags || [], (V) => (D(), F("span", {
            key: V,
            class: "kg-tagchip"
          }, [
            bt(fe(V), 1),
            I("button", {
              class: "kg-tagx",
              "aria-label": `Remove tag ${V}`,
              onClick: (ne) => N(V)
            }, "×", 8, tE)
          ]))), 128))
        ]),
        jt(I("input", {
          class: "kg-input kg-small",
          "onUpdate:modelValue": x[22] || (x[22] = (V) => i.value = V),
          placeholder: "add tag + Enter",
          onKeyup: Qe(K, ["enter"])
        }, null, 544), [
          [dn, i.value]
        ]),
        I("div", nE, [
          x[35] || (x[35] = I("span", null, "Materials", -1)),
          I("button", {
            class: "kg-mini kg-mini--wide",
            title: "Attach a workspace component reference",
            onClick: x[23] || (x[23] = (V) => o("component-ref-add", O()))
          }, "+ Component ref"),
          I("div", oE, [
            I("button", {
              class: "kg-mini",
              title: p.value.length ? "Attach material" : "No material types — open Types",
              "aria-label": "Attach material",
              onClick: x[24] || (x[24] = (V) => l.value = !l.value)
            }, "+", 8, rE),
            l.value ? (D(), F("div", iE, [
              (D(!0), F(be, null, Se(p.value, (V) => (D(), F("button", {
                key: V.id,
                class: "kg-add-item",
                onClick: (ne) => y(V.id)
              }, fe(V.title || V.id), 9, aE))), 128)),
              p.value.length ? se("", !0) : (D(), F("div", lE, "no material types"))
            ])) : se("", !0)
          ])
        ]),
        I("div", sE, [
          (D(!0), F(be, null, Se(e.materials, (V) => (D(), Me(Qa, {
            key: V.id,
            material: V,
            "material-types": e.materialTypes,
            expanded: c.value.has(V.id),
            onToggle: (ne) => $(V.id),
            onUpdate: (ne) => o("material-update", { id: V.id, patch: ne }),
            onRemove: (ne) => o("material-remove", V.id)
          }, null, 8, ["material", "material-types", "expanded", "onToggle", "onUpdate", "onRemove"]))), 128)),
          e.materials.length ? se("", !0) : (D(), Me(Tu, {
            key: 0,
            icon: "tabler:paperclip",
            title: "No materials yet"
          }))
        ]),
        I("button", {
          class: "kg-btn kg-danger kg-block",
          onClick: x[25] || (x[25] = (V) => o("delete"))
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
}, LE = /* @__PURE__ */ Ee({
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
    const n = e, o = t, r = he(!1), a = he(""), i = he(!1), l = he(!1), u = he(/* @__PURE__ */ new Set());
    xe(() => n.materials.length, (N, C) => {
      if (N > (C ?? 0)) {
        const M = n.materials[n.materials.length - 1];
        M && (u.value = /* @__PURE__ */ new Set([...u.value, M.id]));
      }
    }), xe(() => n.edge.id, () => {
      u.value = /* @__PURE__ */ new Set(), l.value = !1, r.value = !1;
    });
    const c = oe(() => n.edge.properties || {}), s = oe(() => c.value.animated === !0 || c.value.animated === "true"), d = oe(() => c.value.bidirectional === !0 || c.value.direction === "bidirectional"), f = oe(() => String(c.value.stroke || "")), h = oe(() => Number(c.value.strokeWidth || 0)), b = oe(() => String(c.value.routing || "default")), w = oe(() => n.materialTypes.filter((N) => !N.targets || N.targets.includes("edge")));
    function m() {
      r.value = !0, a.value = n.edge.label || "";
    }
    function p() {
      r.value = !1, a.value !== (n.edge.label || "") && o("update", { label: a.value });
    }
    function v(N) {
      N !== n.edge.type && o("update", { type: N });
    }
    function g(N, C) {
      o("update", { properties: { ...c.value, [N]: C } });
    }
    function _(N) {
      g("direction", N ? "bidirectional" : "directed");
    }
    function P(N) {
      i.value = !1, o("material-add", N);
    }
    function G() {
      return w.value.find((N) => N.id === "reference")?.id || w.value.find((N) => N.id === "component")?.id || w.value[0]?.id || "reference";
    }
    function K(N) {
      const C = new Set(u.value);
      C.has(N) ? C.delete(N) : C.add(N), u.value = C;
    }
    return (N, C) => (D(), F("div", cE, [
      e.readOnly ? (D(), F("div", dE, [
        I("div", fE, [
          C[12] || (C[12] = I("span", { class: "kg-kicker" }, "Relation", -1)),
          I("button", {
            class: "kg-x",
            "aria-label": "Close edge inspector",
            onClick: C[0] || (C[0] = (M) => o("close"))
          }, "×")
        ]),
        I("h3", null, fe(e.edge.label || "Relation"), 1),
        I("p", null, fe(e.sourceName || "Source node") + " → " + fe(e.targetName || "Target node"), 1),
        C[13] || (C[13] = I("p", { class: "kg-muted" }, "Read only", -1))
      ])) : (D(), F(be, { key: 1 }, [
        I("div", {
          class: "kg-hdr",
          style: Re({ borderLeftColor: f.value || "var(--kg-line)" })
        }, [
          I("div", hE, [
            C[14] || (C[14] = I("span", { class: "kg-kicker" }, "Edge", -1)),
            I("button", {
              class: "kg-x kg-x--chev",
              title: "Hide inspector",
              "aria-label": "Hide inspector",
              onClick: C[1] || (C[1] = (M) => o("collapse"))
            }, "»"),
            I("button", {
              class: "kg-x",
              title: "Close",
              "aria-label": "Close edge inspector",
              onClick: C[2] || (C[2] = (M) => o("close"))
            }, "×")
          ]),
          r.value ? jt((D(), F("input", {
            key: 0,
            class: "kg-input kg-title-input",
            "onUpdate:modelValue": C[3] || (C[3] = (M) => a.value = M),
            onKeyup: Qe(p, ["enter"]),
            onBlur: p,
            autofocus: ""
          }, null, 544)), [
            [dn, a.value]
          ]) : (D(), F("div", {
            key: 1,
            class: "kg-editable-title",
            role: "button",
            tabindex: "0",
            onClick: m,
            onKeydown: [
              Qe(m, ["enter"]),
              Qe(qe(m, ["prevent"]), ["space"])
            ]
          }, fe(e.edge.label || "set label…"), 41, pE)),
          I("div", gE, [
            I("span", {
              class: "kg-edge-node",
              title: e.sourceName || "Source node"
            }, fe(e.sourceName || "Source node"), 9, vE),
            I("span", mE, fe(d.value ? "↔" : "→"), 1),
            I("span", {
              class: "kg-edge-node",
              title: e.targetName || "Target node"
            }, fe(e.targetName || "Target node"), 9, yE)
          ])
        ], 4),
        C[21] || (C[21] = I("label", { class: "kg-label" }, "Type", -1)),
        I("div", bE, [
          (D(!0), F(be, null, Se(e.edgeTypes, (M) => (D(), F("button", {
            key: M.id,
            class: Ne(["kg-chip", { active: e.edge.type === M.id }]),
            onClick: (L) => v(M.id)
          }, fe(M.title || M.id), 11, wE))), 128)),
          e.edgeTypes.length ? se("", !0) : (D(), F("span", _E, fe(e.edge.type), 1))
        ]),
        C[22] || (C[22] = I("label", { class: "kg-label" }, "Direction", -1)),
        I("div", kE, [
          I("button", {
            class: "kg-chip",
            title: "Swap source and target",
            onClick: C[4] || (C[4] = (M) => o("reverse"))
          }, "reverse"),
          I("button", {
            class: Ne(["kg-chip", { active: d.value }]),
            title: "Render arrows in both directions",
            onClick: C[5] || (C[5] = (M) => _(!d.value))
          }, "bidirectional", 2)
        ]),
        I("button", {
          class: Ne(["kg-disclosure", { open: l.value }]),
          onClick: C[6] || (C[6] = (M) => l.value = !l.value)
        }, [
          C[15] || (C[15] = I("span", null, "Style", -1)),
          I("span", xE, [
            I("span", {
              class: "kg-swatch kg-swatch--peek",
              style: Re({ background: f.value || "var(--p-text-muted-color)" })
            }, null, 4)
          ]),
          C[16] || (C[16] = I("span", { class: "kg-disclosure-chevron" }, "›", -1))
        ], 2),
        l.value ? (D(), F("div", EE, [
          I("div", $E, [
            (D(!0), F(be, null, Se(te(dr), (M) => (D(), F("button", {
              key: M.value,
              class: Ne(["kg-swatch", { active: f.value === M.value }]),
              style: Re({ background: M.value }),
              "aria-label": `Use edge color ${M.label}`,
              onClick: (L) => g("stroke", M.value)
            }, null, 14, SE))), 128)),
            I("select", {
              class: "kg-input kg-small kg-wsel",
              value: h.value || "",
              onChange: C[7] || (C[7] = (M) => g("strokeWidth", Number(M.target.value)))
            }, [...C[17] || (C[17] = [
              Mf('<option value="">width</option><option value="1">1px</option><option value="2">2px</option><option value="3">3px</option><option value="4">4px</option>', 5)
            ])], 40, NE)
          ]),
          I("div", CE, [
            C[18] || (C[18] = I("span", { class: "kg-mini-label" }, "Effect", -1)),
            I("button", {
              class: Ne(["kg-chip", { active: s.value }]),
              onClick: C[8] || (C[8] = (M) => g("animated", !s.value))
            }, "animated", 2)
          ]),
          I("div", ME, [
            C[19] || (C[19] = I("span", { class: "kg-mini-label" }, "Routing", -1)),
            (D(!0), F(be, null, Se(te(Xo), (M) => (D(), F("button", {
              key: M,
              class: Ne(["kg-chip", { active: b.value === M }]),
              onClick: (L) => g("routing", M)
            }, fe(M), 11, TE))), 128))
          ])
        ])) : se("", !0),
        I("div", IE, [
          C[20] || (C[20] = I("span", null, "Materials", -1)),
          I("button", {
            class: "kg-mini kg-mini--wide",
            title: "Attach a workspace component reference",
            onClick: C[9] || (C[9] = (M) => o("component-ref-add", G()))
          }, "+ Component ref"),
          I("div", DE, [
            I("button", {
              class: "kg-mini",
              title: w.value.length ? "Attach material" : "No material types — open Types",
              "aria-label": "Attach material",
              onClick: C[10] || (C[10] = (M) => i.value = !i.value)
            }, "+", 8, AE),
            i.value ? (D(), F("div", PE, [
              (D(!0), F(be, null, Se(w.value, (M) => (D(), F("button", {
                key: M.id,
                class: "kg-add-item",
                onClick: (L) => P(M.id)
              }, fe(M.title || M.id), 9, OE))), 128)),
              w.value.length ? se("", !0) : (D(), F("div", RE, "no material types"))
            ])) : se("", !0)
          ])
        ]),
        I("div", zE, [
          (D(!0), F(be, null, Se(e.materials, (M) => (D(), Me(Qa, {
            key: M.id,
            material: M,
            "material-types": e.materialTypes,
            expanded: u.value.has(M.id),
            onToggle: (L) => K(M.id),
            onUpdate: (L) => o("material-update", { id: M.id, patch: L }),
            onRemove: (L) => o("material-remove", M.id)
          }, null, 8, ["material", "material-types", "expanded", "onToggle", "onUpdate", "onRemove"]))), 128)),
          e.materials.length ? se("", !0) : (D(), F("div", BE, "none"))
        ]),
        I("button", {
          class: "kg-btn kg-danger kg-block",
          onClick: C[11] || (C[11] = (M) => o("delete"))
        }, "Delete edge")
      ], 64))
    ]));
  }
}), VE = { class: "kg-panel-inner" }, HE = { class: "kg-panel-head" }, FE = { class: "kg-head-actions" }, GE = { class: "kg-type-group" }, YE = { class: "kg-section-head" }, UE = ["value", "onChange"], qE = ["aria-label", "value", "onChange"], XE = ["value"], WE = ["aria-label", "onClick"], KE = { class: "kg-type-group" }, jE = { class: "kg-section-head" }, ZE = ["value", "onChange"], JE = ["aria-label", "value", "onChange"], QE = ["value"], e$ = { class: "kg-anim-lbl" }, t$ = ["checked", "onChange"], n$ = ["aria-label", "onClick"], o$ = { class: "kg-type-group" }, r$ = { class: "kg-section-head" }, i$ = { class: "kg-type-row" }, a$ = ["value", "onChange"], l$ = ["value", "onChange"], s$ = ["value"], u$ = ["aria-label", "onClick"], c$ = { class: "kg-targets" }, d$ = ["checked", "onChange"], f$ = /* @__PURE__ */ Ee({
  __name: "SchemaPanel",
  props: {
    nodeTypes: {},
    edgeTypes: {},
    materialTypes: {}
  },
  emits: ["type-add", "type-update", "type-remove", "seed", "collapse", "close"],
  setup(e, { emit: t }) {
    const n = t, o = ["panel", "badge", "both"], r = ["graph", "node", "edge"];
    function a(u, c, s) {
      n("type-update", { kind: u, id: c, patch: s });
    }
    function i(u, c) {
      const s = Array.isArray(u.targets) ? u.targets : [], d = s.includes(c) ? s.filter((f) => f !== c) : [...s, c];
      a("material", u.id, { targets: d });
    }
    function l(u, c) {
      return !u.targets || Array.isArray(u.targets) && u.targets.includes(c);
    }
    return (u, c) => (D(), F("div", VE, [
      I("div", HE, [
        c[6] || (c[6] = I("span", { class: "kg-panel-title" }, "Types", -1)),
        I("div", FE, [
          I("button", {
            class: "kg-mini kg-mini--wide",
            title: "Seed default types",
            onClick: c[0] || (c[0] = (s) => n("seed"))
          }, "Seed"),
          I("button", {
            class: "kg-x kg-x--chev",
            title: "Hide inspector",
            "aria-label": "Hide inspector",
            onClick: c[1] || (c[1] = (s) => n("collapse"))
          }, "»"),
          I("button", {
            class: "kg-x",
            title: "Close",
            "aria-label": "Close schema editor",
            onClick: c[2] || (c[2] = (s) => n("close"))
          }, "×")
        ])
      ]),
      I("div", GE, [
        I("div", YE, [
          c[7] || (c[7] = I("span", null, "Node types", -1)),
          I("button", {
            class: "kg-mini",
            "aria-label": "Add node type",
            onClick: c[3] || (c[3] = (s) => n("type-add", "node"))
          }, "+")
        ]),
        (D(!0), F(be, null, Se(e.nodeTypes, (s) => (D(), F("div", {
          key: s.id,
          class: "kg-type-row"
        }, [
          I("input", {
            class: "kg-input kg-small",
            value: s.title || s.id,
            onChange: (d) => a("node", s.id, { title: d.target.value })
          }, null, 40, UE),
          I("select", {
            class: "kg-input kg-small kg-theme-select",
            "aria-label": `${s.title || s.id} color`,
            value: String(s.color || "var(--p-primary-color)"),
            onChange: (d) => a("node", s.id, { color: d.target.value })
          }, [
            (D(!0), F(be, null, Se(te(dr), (d) => (D(), F("option", {
              key: d.value,
              value: d.value
            }, fe(d.label), 9, XE))), 128))
          ], 40, qE),
          I("button", {
            class: "kg-mini kg-danger",
            "aria-label": `Remove node type ${s.title || s.id}`,
            onClick: (d) => n("type-remove", { kind: "node", id: s.id })
          }, "×", 8, WE)
        ]))), 128))
      ]),
      I("div", KE, [
        I("div", jE, [
          c[8] || (c[8] = I("span", null, "Edge types", -1)),
          I("button", {
            class: "kg-mini",
            "aria-label": "Add edge type",
            onClick: c[4] || (c[4] = (s) => n("type-add", "edge"))
          }, "+")
        ]),
        (D(!0), F(be, null, Se(e.edgeTypes, (s) => (D(), F("div", {
          key: s.id,
          class: "kg-type-row"
        }, [
          I("input", {
            class: "kg-input kg-small",
            value: s.title || s.id,
            onChange: (d) => a("edge", s.id, { title: d.target.value })
          }, null, 40, ZE),
          I("select", {
            class: "kg-input kg-small kg-theme-select",
            "aria-label": `${s.title || s.id} color`,
            value: String(s.color || s.stroke || "var(--p-text-muted-color)"),
            onChange: (d) => a("edge", s.id, { color: d.target.value, stroke: d.target.value })
          }, [
            (D(!0), F(be, null, Se(te(dr), (d) => (D(), F("option", {
              key: d.value,
              value: d.value
            }, fe(d.label), 9, QE))), 128))
          ], 40, JE),
          I("label", e$, [
            I("input", {
              type: "checkbox",
              checked: s.animated === !0,
              onChange: (d) => a("edge", s.id, { animated: d.target.checked })
            }, null, 40, t$),
            c[9] || (c[9] = bt("anim", -1))
          ]),
          I("button", {
            class: "kg-mini kg-danger",
            "aria-label": `Remove edge type ${s.title || s.id}`,
            onClick: (d) => n("type-remove", { kind: "edge", id: s.id })
          }, "×", 8, n$)
        ]))), 128))
      ]),
      I("div", o$, [
        I("div", r$, [
          c[10] || (c[10] = I("span", null, "Material types", -1)),
          I("button", {
            class: "kg-mini",
            "aria-label": "Add material type",
            onClick: c[5] || (c[5] = (s) => n("type-add", "material"))
          }, "+")
        ]),
        (D(!0), F(be, null, Se(e.materialTypes, (s) => (D(), F("div", {
          key: s.id,
          class: "kg-type-row kg-type-row--mat"
        }, [
          I("div", i$, [
            I("input", {
              class: "kg-input kg-small",
              value: s.title || s.id,
              onChange: (d) => a("material", s.id, { title: d.target.value })
            }, null, 40, a$),
            I("select", {
              class: "kg-input kg-small",
              value: String(s.display || "panel"),
              onChange: (d) => a("material", s.id, { display: d.target.value })
            }, [
              (D(), F(be, null, Se(o, (d) => I("option", {
                key: d,
                value: d
              }, fe(d), 9, s$)), 64))
            ], 40, l$),
            I("button", {
              class: "kg-mini kg-danger",
              "aria-label": `Remove material type ${s.title || s.id}`,
              onClick: (d) => n("type-remove", { kind: "material", id: s.id })
            }, "×", 8, u$)
          ]),
          I("div", c$, [
            (D(), F(be, null, Se(r, (d) => I("label", {
              key: d,
              class: "kg-anim-lbl"
            }, [
              I("input", {
                type: "checkbox",
                checked: l(s, d),
                onChange: (f) => i(s, d)
              }, null, 40, d$),
              bt(fe(d), 1)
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
}, x$ = /* @__PURE__ */ Ee({
  __name: "GraphSearch",
  props: {
    nodes: {},
    nodeById: {},
    typeDefs: {}
  },
  emits: ["pick"],
  setup(e, { expose: t, emit: n }) {
    const o = e, r = n, a = he(null), i = he(""), l = he(!1), u = he(0), c = oe(() => g$(o.nodes, i.value, o.typeDefs)), s = oe(() => l.value && i.value.trim().length > 0);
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
        m.preventDefault(), u.value = Math.min(u.value + 1, c.value.length - 1);
      else if (m.key === "ArrowUp")
        m.preventDefault(), u.value = Math.max(u.value - 1, 0);
      else if (m.key === "Enter") {
        m.preventDefault();
        const p = c.value[u.value];
        p && h(p.node.id);
      } else m.key === "Escape" ? (m.stopPropagation(), i.value = "", a.value?.blur()) : u.value = 0;
    }
    function w(m = "") {
      i.value = m, u.value = 0, Ze(() => {
        a.value?.focus(), a.value?.setSelectionRange(m.length, m.length);
      });
    }
    return t({ focus: w }), (m, p) => (D(), F("div", m$, [
      jt(I("input", {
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
      s.value ? (D(), F("div", y$, [
        (D(!0), F(be, null, Se(c.value, (v, g) => (D(), F("button", {
          key: v.node.id,
          class: Ne(["kg-search-item", { active: g === u.value }]),
          onMousedown: qe((_) => h(v.node.id), ["prevent"]),
          onMousemove: (_) => u.value = g
        }, [
          I("span", {
            class: "kg-tree-dot",
            style: Re({ background: d(v.node) })
          }, null, 4),
          I("span", {
            class: "kg-search-name",
            title: v.node.name
          }, fe(v.node.name), 9, w$),
          f(v.node) ? (D(), F("span", {
            key: 0,
            class: "kg-search-crumb",
            title: f(v.node)
          }, fe(f(v.node)), 9, _$)) : se("", !0)
        ], 42, b$))), 128)),
        c.value.length ? se("", !0) : (D(), F("div", k$, "No matches"))
      ])) : se("", !0)
    ]));
  }
}), E$ = ["onClick"], $$ = /* @__PURE__ */ Ee({
  __name: "ContextMenu",
  props: {
    x: {},
    y: {},
    items: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = e, o = he(null), r = he(null), a = he({ left: "0px", top: "0px", visibility: "hidden" });
    function i() {
      const c = o.value?.getBoundingClientRect(), s = r.value?.getBoundingClientRect();
      if (!c || !s) return;
      const d = Math.max(0, Math.min(n.x - c.left, c.width - s.width)), f = Math.max(0, Math.min(n.y - c.top, c.height - s.height));
      a.value = { left: `${d}px`, top: `${f}px`, visibility: "visible" };
    }
    xe(() => [n.x, n.y], () => {
      Ze(i);
    }), lt(() => {
      Ze(i), window.addEventListener("resize", i);
    }), lo(() => window.removeEventListener("resize", i));
    const l = t;
    function u(c) {
      c.action(), l("close");
    }
    return (c, s) => (D(), F("div", {
      ref_key: "layer",
      ref: o,
      class: "kg-ctx-overlay",
      onClick: s[2] || (s[2] = (d) => l("close")),
      onContextmenu: s[3] || (s[3] = qe((d) => l("close"), ["prevent"]))
    }, [
      I("div", {
        ref_key: "panel",
        ref: r,
        class: "kg-ctx",
        style: Re(a.value),
        onClick: s[0] || (s[0] = qe(() => {
        }, ["stop"])),
        onContextmenu: s[1] || (s[1] = qe(() => {
        }, ["prevent", "stop"]))
      }, [
        (D(!0), F(be, null, Se(e.items, (d, f) => (D(), F("button", {
          key: f,
          class: Ne(["kg-ctx-item", { "kg-ctx-danger": d.danger }]),
          onClick: (h) => u(d)
        }, fe(d.label), 11, E$))), 128))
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
  for (const u of t) {
    if (u.id === e.id || !u.width || !u.height) continue;
    const c = vu(u), s = vu(e);
    for (let h = 0; h < c.length; h++)
      for (let b = 0; b < s.length; b++) {
        if (!yu(h, b)) continue;
        const w = c[h] - s[b];
        Math.abs(w) <= n && (!o || Math.abs(w) < Math.abs(o.delta)) && (o = { delta: w, at: c[h], other: u });
      }
    const d = mu(u), f = mu(e);
    for (let h = 0; h < d.length; h++)
      for (let b = 0; b < f.length; b++) {
        if (!yu(h, b)) continue;
        const w = d[h] - f[b];
        Math.abs(w) <= n && (!r || Math.abs(w) < Math.abs(r.delta)) && (r = { delta: w, at: d[h], other: u });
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
  const n = Math.min(...e.map((u) => u.x)), o = Math.max(...e.map((u) => u.x + u.width)), r = Math.min(...e.map((u) => u.y)), a = Math.max(...e.map((u) => u.y + u.height)), i = (n + o) / 2, l = (r + a) / 2;
  return e.map((u) => {
    let c = u.x, s = u.y;
    return t === "left" ? c = n : t === "right" ? c = o - u.width : t === "center-h" ? c = Math.round(i - u.width / 2) : t === "top" ? s = r : t === "bottom" ? s = a - u.height : t === "center-v" && (s = Math.round(l - u.height / 2)), { id: u.id, x: c, y: s };
  });
}
function T$(e, t) {
  if (e.length < 3) return [];
  const n = [...e].sort((s, d) => t === "h" ? s.x - d.x : s.y - d.y), o = n[0], r = n[n.length - 1], a = n.reduce((s, d) => s + (t === "h" ? d.width : d.height), 0), l = ((t === "h" ? r.x + r.width - o.x : r.y + r.height - o.y) - a) / (n.length - 1), u = [];
  let c = t === "h" ? o.x : o.y;
  for (const s of n)
    u.push({ id: s.id, x: t === "h" ? Math.round(c) : s.x, y: t === "v" ? Math.round(c) : s.y }), c += (t === "h" ? s.width : s.height) + l;
  return u;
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
  let i = !0, l = 0, u = null;
  function c() {
    u !== null && (a(u), u = null);
  }
  function s() {
    l += 1, c(), n.refresh();
  }
  function d() {
    const h = ++l, b = n.fingerprint();
    c();
    const w = async (m) => {
      await n.refresh(), !(!i || h !== l) && n.fingerprint() === b && (m >= o.length || (u = r(() => {
        u = null, w(m + 1);
      }, o[m])));
    };
    w(0);
  }
  const f = [];
  try {
    f.push(n.subscribe(A$(e, t), s)), f.push(n.subscribe(P$(e), d));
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
      } catch (w) {
        h.push(w);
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
      const u = o.get(l.source_id) || [];
      u.push(l), o.set(l.source_id, u);
    }
  const r = new Set(t.map((l) => `${l.source_id}→${l.target_id}`)), a = [], i = /* @__PURE__ */ new Set();
  for (const l of t) {
    if (n.has(l.source_id) || !n.has(l.target_id)) continue;
    const u = /* @__PURE__ */ new Set([l.target_id]), c = [l.target_id];
    for (; c.length; ) {
      const s = c.shift();
      for (const d of o.get(s) || []) {
        if (n.has(d.target_id)) {
          u.has(d.target_id) || (u.add(d.target_id), c.push(d.target_id));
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
}, F2 = /* @__PURE__ */ Ee({
  __name: "GraphApp",
  setup(e) {
    const t = gf(), n = oe(() => t.value?.entryId || ""), o = oe(() => (t.value?.mode || "preview") === "full"), r = oe(() => o.value && !t.value?.readOnly && a.value !== null), a = he(null), i = he(Za([])), l = he([]), u = he([]), c = he(!0), s = he(""), d = he(null), f = he(null), h = he(null), b = he(/* @__PURE__ */ new Set()), w = he(/* @__PURE__ */ new Set()), m = he(!0), p = he(!0), v = he(!1), g = he([]), _ = he("TB"), P = he(null), G = he(!1), K = he(null), N = he(null), C = he(!1);
    let M;
    function L() {
      m.value = !m.value, C.value && m.value && (p.value = !1);
    }
    xe([d, f, v], () => {
      C.value && (d.value || f.value || v.value) && (m.value = !1);
    });
    const S = /* @__PURE__ */ new Map();
    let Q = 0, y = 0, O = Promise.resolve();
    const $ = he(null);
    function X(k, E) {
      r.value && l.value.find((B) => B.id === k)?.type === "graphNode" && ($.value = { id: k, seed: E });
    }
    function U() {
      $.value = null, N.value?.focus();
    }
    It(fd, {
      state: $,
      commit: (k, E) => {
        const B = E.trim(), J = i.value.nodeById.get(k)?.name;
        B && B !== J && Oe([Ki(k, { name: B })]), U();
      },
      close: U
    }), xe(d, (k) => {
      $.value && $.value.id !== k && ($.value = null);
    });
    const z = { graphNode: Zt(G_), boundary: Zt(U_), portalNode: Zt(j_) }, x = `graph-${n.value || "entry"}-${t.value?.mode || "preview"}`, { fitView: V, getSelectedNodes: ne, setCenter: H, viewport: q, screenToFlowCoordinate: Y, getNodes: Z, onNodesInitialized: ee } = ze(x), ae = () => `/api/v1/workspace/graphs/${encodeURIComponent(n.value)}`;
    function ye(k) {
      const E = k, B = E?.response?.data?.error ?? E?.data?.error;
      return typeof B == "string" && B ? B : k instanceof Error && k.message && !/^request failed/i.test(k.message) && !/status code/i.test(k.message) ? k.message : "";
    }
    function ve(k, E) {
      const B = ye(k);
      return B ? /nothing to undo/i.test(B) ? "Nothing to undo." : /nothing to redo/i.test(B) ? "Nothing to redo." : B : E;
    }
    const _e = oe(() => g.value.length ? g.value[g.value.length - 1] : void 0), re = oe(() => d.value && i.value.nodeById.get(d.value) || null), le = oe(() => f.value && (a.value?.edges || []).find((k) => k.id === f.value) || null), A = oe(() => a.value?.schema.node_types || []), T = oe(() => a.value?.schema.edge_types || []), R = oe(() => a.value?.schema.material_types || []), j = oe(() => Gn(A.value));
    oe(() => Gn(T.value));
    const W = oe(() => [...A.value].sort((k, E) => (k.title || k.id).localeCompare(E.title || E.id))), ie = oe(() => a.value?.materials || []), ue = he(/* @__PURE__ */ new Set());
    xe(() => ie.value.length, (k, E) => {
      if (k > (E ?? 0)) {
        const B = ie.value[ie.value.length - 1];
        B && (ue.value = /* @__PURE__ */ new Set([...ue.value, B.id]));
      }
    });
    function me(k) {
      const E = new Set(ue.value);
      E.has(k) ? E.delete(k) : E.add(k), ue.value = E;
    }
    const pe = oe(() => ({
      nodes: l.value.filter((k) => k.type === "graphNode").length,
      edges: u.value.length
    })), we = oe(() => !!(re.value && (i.value.childrenByParent.get(re.value.id) || []).length)), $e = oe(() => {
      const k = [];
      function E(B, J) {
        for (const ge of i.value.childrenByParent.get(B) || []) {
          const ke = i.value.childrenByParent.get(ge.id) || [], Be = w.value.has(ge.id);
          k.push({ node: ge, depth: J, childCount: ke.length, expanded: Be }), Be && E(ge.id, J + 1);
        }
      }
      return E("", 0), k;
    }), Te = oe(() => g.value.map((k) => ({ id: k, name: i.value.nodeById.get(k)?.name || k })));
    function ct(k) {
      return String(j.value.get(k)?.color || "var(--p-primary-color)");
    }
    function Ye() {
      return A.value[0]?.id || "note";
    }
    function xn() {
      return T.value[0]?.id || "relates-to";
    }
    function Cr(k) {
      return R.value.find((E) => !E.targets || E.targets.includes(k))?.id || "note";
    }
    let an = !1;
    ee(() => {
      an && (an = !1, yo());
    });
    function En(k = !1) {
      if (!a.value) return;
      const E = Wk(a.value, b.value, _e.value);
      i.value = E.flat, l.value = E.flowNodes, u.value = E.flowEdges, k && (an = !0, l.value.length || (an = !1));
    }
    function Mr(k, E = !1, B = {}) {
      const J = a.value?.seq;
      if (B.committed === !0 && typeof k.seq == "number" && typeof J == "number" && k.seq < J)
        return !1;
      const ge = V$(k, S, B.committed === !0);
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
      }, B.preserveCanvas || En(E), !0;
    }
    async function Tr(k = !1, E = !1) {
      if (!n.value) {
        s.value = "entry id required", c.value = !1;
        return;
      }
      const B = ++y;
      try {
        const { data: J } = await zo.get(ae());
        if (!J.success) throw new Error(J.error || "failed to load graph");
        if (B !== y) return;
        Mr(J.graph, k, { committed: E }), s.value = "";
      } catch (J) {
        if (B !== y) return;
        s.value = ve(J, "Couldn’t load the graph.");
      } finally {
        B === y && (c.value = !1);
      }
    }
    function tl(k) {
      const E = O.then(k);
      return O = E.catch((B) => {
        s.value = ve(B, "Couldn’t save the change.");
      }), E;
    }
    async function Cd(k, E = !1, B = {}) {
      if (k.length)
        try {
          const { data: J } = await zo.post(`${ae()}/apply`, { commands: k });
          if (!J.success) throw new Error(J.error || "apply failed");
          y += 1, Mr(J.graph, E, { preserveCanvas: B.preserveCanvas }), s.value = "";
        } catch (J) {
          B.layoutRevision !== void 0 && (B$(S, B.layoutRevision), await Tr(!1)), s.value = ve(J, "Couldn’t save the change.");
        }
    }
    function Oe(k, E = !1, B = {}) {
      return !r.value || !k.length ? Promise.resolve() : tl(() => Cd(k, E, B));
    }
    async function Md(k) {
      if (a.value && !(k === "undo" && !a.value.can_undo) && !(k === "redo" && !a.value.can_redo))
        try {
          S.clear();
          const { data: E } = await zo.post(`${ae()}/${k}`, {});
          if (!E.success) throw new Error(E.error || `${k} failed`);
          y += 1, Mr(E.graph), s.value = "";
        } catch (E) {
          s.value = ve(E, k === "undo" ? "Nothing to undo." : "Nothing to redo.");
        }
    }
    function po(k) {
      return r.value ? tl(() => Md(k)) : Promise.resolve();
    }
    function Td(k) {
      re.value && Oe([Ki(re.value.id, k)]);
    }
    function Id(k) {
      le.value && Oe([Sa(le.value.id, k)]);
    }
    function Dd() {
      le.value && Oe([G$(le.value)]);
    }
    function $n(k = Ye(), E = _e.value, B) {
      const J = Kt(), ge = [Ao({ id: J, type: k, name: "New node", parentId: E })];
      return B && ge.push(Gt(J, Math.round(B.x), Math.round(B.y))), Oe(ge), d.value = J, f.value = null, v.value = !1, p.value = !0, J;
    }
    const nl = he(null);
    function Ad() {
      const k = ne.value.length ? ne.value : d.value ? Z.value.filter((ge) => ge.id === d.value) : [];
      if (!k.length) return;
      const E = new Set(k.map((ge) => String(ge.id))), B = k.flatMap((ge) => {
        const ke = i.value.nodeById.get(String(ge.id));
        return ke ? [{ id: ke.id, type: ke.type, name: ke.name, properties: ke.properties, tags: ke.tags, x: ge.position.x, y: ge.position.y }] : [];
      }), J = (a.value?.edges || []).filter((ge) => E.has(ge.source_id) && E.has(ge.target_id)).map((ge) => ({ type: ge.type, source_id: ge.source_id, target_id: ge.target_id, label: ge.label, properties: ge.properties }));
      nl.value = { nodes: B, edges: J };
    }
    function Pd() {
      const k = nl.value;
      if (!k || !k.nodes.length) return;
      const E = I$(k, Kt), B = [];
      for (const J of E.nodes)
        B.push(Ao({ id: J.id, type: J.type, name: J.name, parentId: _e.value, properties: J.properties, tags: J.tags })), B.push(Gt(J.id, Math.round(J.x), Math.round(J.y)));
      for (const J of E.edges) B.push(cn({ type: J.type, sourceId: J.source_id, targetId: J.target_id, label: J.label, properties: J.properties }));
      Oe(B), E.nodes.length === 1 && (d.value = E.nodes[0].id);
    }
    function Od(k) {
      const E = ne.value.filter((J) => J.dimensions?.width).map(Sn), B = M$(E, k);
      B.length && Oe(B.map((J) => Gt(J.id, J.x, J.y)));
    }
    function ol(k) {
      const E = ne.value.filter((J) => J.dimensions?.width).map(Sn), B = T$(E, k);
      B.length && Oe(B.map((J) => Gt(J.id, J.x, J.y)));
    }
    function Rd() {
      const k = d.value ? i.value.nodeById.get(d.value) : null;
      if (!k) return;
      const E = Kt(), B = Z.value.find((ke) => ke.id === k.id), J = B ? B.position : { x: 0, y: 0 }, ge = [
        Ao({ id: E, type: k.type, name: k.name, parentId: k.parent_id ?? void 0, properties: k.properties, tags: k.tags }),
        Gt(E, Math.round(J.x + 32), Math.round(J.y + 32))
      ];
      for (const ke of a.value?.edges || [])
        ke.target_id === k.id && ge.push(cn({ type: ke.type, sourceId: ke.source_id, targetId: E, label: ke.label, properties: ke.properties }));
      Oe(ge), d.value = E;
    }
    function zd(k) {
      const E = Kt();
      Oe([Ao({ id: E, type: Ye(), name: "New child", parentId: k })]);
    }
    function go(k) {
      if (k = k.filter((J) => !Lk(J)), !k.length) return;
      const E = a.value?.edges || [], B = J$(k, E.map((J) => ({ id: String(J.id), type: String(J.type), source_id: String(J.source_id), target_id: String(J.target_id) })));
      Oe([
        ...B.map((J) => cn({ type: J.type, sourceId: J.source_id, targetId: J.target_id })),
        ...k.map((J) => F$(J))
      ]);
    }
    function Ir() {
      const k = ne.value;
      if (k.length > 1) {
        d.value = null, go(k.map((E) => String(E.id)));
        return;
      }
      if (le.value) {
        const E = le.value.id;
        f.value = null, Oe([Y$(E)]);
      } else if (re.value) {
        const E = re.value.id;
        d.value = null, go([E]);
      }
    }
    function vo(k, E) {
      Oe(k.map((B) => H$(B, E)));
    }
    let Dr = null, Ar = !1;
    function Bd(k) {
      r.value && (G.value = !0, Ar = !1, Dr = k?.nodeId ?? null);
    }
    function Ld(k) {
      if (!r.value || !k.source || !k.target || k.source === k.target) return;
      Ar = !0;
      const E = {};
      k.sourceHandle && (E.sourceHandle = k.sourceHandle), k.targetHandle && (E.targetHandle = k.targetHandle), Oe([cn({ type: xn(), sourceId: k.source, targetId: k.target, properties: E })]);
    }
    function Vd(k) {
      G.value = !1;
      const E = Dr;
      if (Dr = null, Ar || !E || !(k instanceof MouseEvent)) return;
      const B = Y({ x: k.clientX, y: k.clientY }), J = Z.value.map((Be) => ({
        id: Be.id,
        x: Be.computedPosition?.x ?? Be.position.x,
        y: Be.computedPosition?.y ?? Be.position.y,
        width: Be.dimensions?.width ?? 0,
        height: Be.dimensions?.height ?? 0
      })), ge = C$(E, B, J);
      if (ge) {
        Oe([cn({ type: xn(), sourceId: E, targetId: ge, properties: {} })]);
        return;
      }
      const ke = N$({
        nodeTypes: W.value,
        addConnected: (Be) => {
          const kt = $n(Be ?? Ye(), _e.value, B);
          Oe([cn({ type: xn(), sourceId: E, targetId: kt, properties: {} })]);
        }
      });
      ll = Date.now() + 300, P.value = { x: k.clientX, y: k.clientY, items: ke };
    }
    function Hd(k, E) {
      const B = i.value.nodeById.get(k);
      B && Oe([Ki(k, { properties: { ...B.properties || {}, width: E } })]);
    }
    It(dd, Hd);
    const mo = he([]);
    function Sn(k) {
      return { id: String(k.id), x: k.position.x, y: k.position.y, width: Number(k.dimensions?.width || 0), height: Number(k.dimensions?.height || 0) };
    }
    function rl(k) {
      return Z.value.filter((E) => E.id !== k && E.dimensions?.width).map(Sn);
    }
    function Fd(k) {
      const E = !(k.nodes?.length > 1), B = k.event;
      if (!E || B?.ctrlKey) {
        mo.value = [];
        return;
      }
      mo.value = bu(Sn(k.node), rl(String(k.node.id)), 6).guides;
    }
    function Gd(k) {
      if (!r.value) return;
      mo.value = [];
      const E = k.nodes?.length ? k.nodes : [k.node], B = k.event;
      if (E.length === 1 && E[0] && !B?.ctrlKey) {
        const ke = bu(Sn(E[0]), rl(String(E[0].id)), 6);
        E[0].position = { x: ke.x, y: ke.y };
      }
      const J = E.filter(Boolean).map((ke) => Gt(
        String(ke.id),
        ke.position.x,
        ke.position.y,
        Number(ke.dimensions?.width || 0) || void 0,
        Number(ke.dimensions?.height || 0) || void 0
      )), ge = ++Q;
      z$(S, J, ge), Oe(J, !1, { layoutRevision: ge, preserveCanvas: !0 });
    }
    function Pr(k, E, B) {
      Oe([wu({ targetType: k, targetId: B, kind: E })]);
    }
    function il(k, E, B) {
      Oe([wu({ targetType: k, targetId: B, kind: E, title: "Component ref", source: { type: "component" } })]);
    }
    function Or(k) {
      Oe([U$(k.id, k.patch)]);
    }
    function Rr(k) {
      Oe([q$(k)]);
    }
    function Yd(k) {
      const B = { id: `${k}-${Math.floor(Math.random() * 1e4)}`, title: k === "node" ? "Node" : k === "edge" ? "Relation" : "Note" };
      k === "node" && (B.color = "var(--p-primary-color)"), k === "edge" && (B.color = "var(--p-text-muted-color)", B.stroke = "var(--p-text-muted-color)"), k === "material" && (B.targets = ["graph", "node", "edge"], B.display = "panel"), Oe([Po(k, B)]);
    }
    function Ud(k) {
      Oe([j$(k.kind, k.id, k.patch)]);
    }
    function qd(k) {
      Oe([Z$(k.kind, k.id)]);
    }
    function Xd() {
      const k = [], E = [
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
      for (const [ge, ke, Be] of E) k.push(Po("node", { id: ge, title: ke, color: Be }));
      const B = [
        ["relates-to", "Relates To", "var(--p-text-muted-color)", !1],
        ["leads-to", "Leads To", "color-mix(in srgb, var(--p-primary-color) 70%, var(--p-text-color))", !1],
        ["depends-on", "Depends On", "color-mix(in srgb, var(--p-primary-color) 85%, var(--p-text-color))", !1],
        ["supports", "Supports", "var(--p-primary-color)", !1],
        ["blocks", "Blocks", "color-mix(in srgb, var(--p-primary-color) 60%, var(--p-text-color))", !1],
        ["part-of", "Part Of", "color-mix(in srgb, var(--p-primary-color) 55%, var(--p-text-color))", !1]
      ];
      for (const [ge, ke, Be, kt] of B) k.push(Po("edge", { id: ge, title: ke, color: Be, stroke: Be, animated: kt }));
      const J = [
        ["note", "Note", "panel"],
        ["reference", "Reference", "badge"],
        ["constraint", "Constraint", "badge"],
        ["metric", "Metric", "badge"]
      ];
      for (const [ge, ke, Be] of J) k.push(Po("material", { id: ge, title: ke, display: Be, targets: ["graph", "node", "edge"] }));
      Oe(k);
    }
    function Wd(k) {
      const E = k.node.data?.portalTarget;
      if (E) {
        ln(E);
        return;
      }
      d.value = k.node.id, f.value = null, h.value = null, v.value = !1, p.value = !0;
    }
    function Kd(k) {
      const E = k.edge.data;
      if (E?.aggregated) {
        h.value = { label: k.edge.label || "", count: E.count || (E.members?.length ?? 0), members: E.members || [] }, f.value = null, d.value = null, v.value = !1, p.value = !0;
        return;
      }
      h.value = null, f.value = k.edge.id, d.value = null, v.value = !1, p.value = !0;
    }
    const al = oe(() => {
      const k = q.value;
      return mo.value.map((E) => E.axis === "x" ? { key: `x${E.at}`, left: E.at * k.zoom + k.x, top: E.from * k.zoom + k.y, length: (E.to - E.from) * k.zoom, vertical: !0 } : { key: `y${E.at}`, left: E.from * k.zoom + k.x, top: E.at * k.zoom + k.y, length: (E.to - E.from) * k.zoom, vertical: !1 });
    });
    let ll = 0;
    function jd() {
      d.value = null, f.value = null, h.value = null, Date.now() >= ll && (P.value = null);
    }
    function Zd(k) {
      const E = k.node.data?.portalTarget;
      if (E) {
        ln(E);
        return;
      }
      (i.value.childrenByParent.get(k.node.id) || []).length ? Nn(k.node.id) : X(k.node.id, null);
    }
    function Jd(k) {
      if (k.edge.data?.aggregated) {
        const ge = [k.edge.source, k.edge.target].find((Be) => String(Be).startsWith("portal:"));
        if (ge) {
          ln(String(ge).slice(7));
          return;
        }
        const ke = [k.edge.source, k.edge.target].find((Be) => (i.value.childrenByParent.get(String(Be)) || []).length);
        ke && Nn(String(ke));
        return;
      }
      const E = (a.value?.edges || []).find((ge) => ge.id === k.edge.id);
      if (!E) return;
      const B = String(E.properties?.routing || "default"), J = Xo[(Xo.indexOf(B) + 1) % Xo.length];
      Oe([Sa(E.id, { properties: { ...E.properties || {}, routing: J } })]);
    }
    function sl(k) {
      const E = new Set(b.value);
      E.has(k) ? E.delete(k) : E.add(k), b.value = E, En();
    }
    function Qd(k) {
      const E = new Set(w.value);
      E.has(k) ? E.delete(k) : E.add(k), w.value = E;
    }
    function Nn(k) {
      const E = g.value.indexOf(k);
      g.value = E >= 0 ? g.value.slice(0, E + 1) : [...g.value, k], b.value = /* @__PURE__ */ new Set(), d.value = null, f.value = null, h.value = null, En(!0);
    }
    function zr(k) {
      g.value = k < 0 ? [] : g.value.slice(0, k + 1), b.value = /* @__PURE__ */ new Set(), d.value = null, f.value = null, h.value = null, En(!0);
    }
    function ul() {
      g.value.length && zr(g.value.length - 2);
    }
    function ln(k) {
      const E = Sd(i.value.nodeById, k);
      !l.value.some((J) => J.id === k) && JSON.stringify(E) !== JSON.stringify(g.value) && (g.value = E, b.value = /* @__PURE__ */ new Set(), En()), d.value = k, f.value = null, v.value = !1, p.value = !0, Ze(async () => {
        const J = l.value.find((kt) => kt.id === k);
        if (!J) return;
        const ge = Number(J.dimensions?.width || J.data?.width || 210), ke = Number(J.dimensions?.height || 104), Be = Math.max(q.value.zoom || 1, 0.85);
        try {
          await H(J.position.x + ge / 2, J.position.y + ke / 2, { zoom: Be, duration: 250 });
        } catch (kt) {
          s.value = ve(kt, "Couldn’t center this node. Try Fit view.");
        }
      });
    }
    function Br(k) {
      const E = k instanceof MouseEvent ? k : k.touches[0];
      return { x: E.clientX, y: E.clientY };
    }
    function ef(k) {
      if (!r.value || (k.event.preventDefault(), !a.value)) return;
      const E = k.node.id, B = k.node.data?.portalTarget;
      if (B) {
        const { x: dt, y: Vr } = Br(k.event);
        P.value = { x: dt, y: Vr, items: [{ label: "Open real node", action: () => ln(B) }] };
        return;
      }
      const J = [], ge = ne.value, ke = ge.length > 1 ? ge.map((dt) => String(dt.id)) : null;
      if (ke) {
        const dt = [
          ["Align left", "left"],
          ["Align centers", "center-h"],
          ["Align right", "right"],
          ["Align top", "top"],
          ["Align middles", "center-v"],
          ["Align bottom", "bottom"]
        ];
        for (const [Cn, df] of dt) J.push({ label: Cn, action: () => Od(df) });
        ke.length > 2 && (J.push({ label: "Distribute horizontally", action: () => ol("h") }), J.push({ label: "Distribute vertically", action: () => ol("v") }));
        for (const Cn of i.value.childrenByParent.get(_e.value || "") || [])
          ke.includes(Cn.id) || J.push({ label: `Move into "${Cn.name}"`, action: () => vo(ke, Cn.id) });
        _e.value && J.push({ label: "Move to root", action: () => vo(ke, null) }), J.push({ label: `Delete ${ke.length} nodes`, danger: !0, action: () => {
          d.value = null, go(ke);
        } });
        const { x: Vr, y: cf } = Br(k.event);
        P.value = { x: Vr, y: cf, items: J };
        return;
      }
      (i.value.childrenByParent.get(E) || []).length > 0 && (J.push({ label: "Drill into", action: () => Nn(E) }), J.push({ label: b.value.has(E) ? "Collapse" : "Expand as boundary", action: () => sl(E) })), J.push({ label: "Add child", action: () => zd(E) });
      const kt = (i.value.childrenByParent.get(_e.value || "") || []).filter((dt) => dt.id !== E);
      for (const dt of kt.slice(0, 8)) J.push({ label: `Move into "${dt.name}"`, action: () => vo([E], dt.id) });
      i.value.nodeById.get(E)?.parent_id && J.push({ label: "Move to root", action: () => vo([E], null) }), J.push({ label: "Delete", danger: !0, action: () => {
        d.value = null, go([E]);
      } });
      const { x: sf, y: uf } = Br(k.event);
      P.value = { x: sf, y: uf, items: J };
    }
    function tf(k) {
      if (!a.value || !r.value) return;
      const E = Y({ x: k.clientX, y: k.clientY }), B = $n(Ye(), _e.value, E);
      X(B, null);
    }
    function nf(k) {
      if (!r.value || (k.preventDefault(), !a.value)) return;
      const E = Y({ x: k.clientX, y: k.clientY }), B = S$({
        viewRoot: _e.value,
        nodeTypes: W.value,
        navigateUp: () => ul(),
        addNode: (J) => $n(J ?? Ye(), _e.value, E)
      });
      P.value = { x: k.clientX, y: k.clientY, items: B };
    }
    async function cl() {
      if (!r.value || !a.value) return;
      const k = Kk(a.value, _.value, _e.value), E = Object.entries(k).map(([B, J]) => Gt(B, J.x, J.y));
      E.length && await Oe(E, !0);
    }
    function of() {
      _.value = _.value === "TB" ? "LR" : "TB", cl();
    }
    async function yo(k = { padding: 0.16, duration: 200 }) {
      try {
        await V(k);
      } catch (E) {
        s.value = ve(E, "Couldn’t fit the graph. Try Fit view again.");
      }
    }
    function Je(k) {
      k.preventDefault(), k.stopPropagation();
    }
    function rf(k) {
      if (!o.value) return;
      if (el(k.target)) {
        if (k.key === "Escape") {
          const J = k.target;
          typeof J.blur == "function" && J.blur(), Je(k);
        }
        return;
      }
      const E = t2({ key: k.key, ctrlKey: k.ctrlKey, metaKey: k.metaKey, altKey: k.altKey, target: k.target }, !!d.value);
      if (E === "rename" && r.value && d.value) {
        Je(k), X(d.value, k.key.length === 1 ? k.key : null);
        return;
      }
      if (E === "search") {
        Je(k), K.value?.focus(k.key === "/" ? "" : k.key);
        return;
      }
      const B = e2({ key: k.key, ctrlKey: k.ctrlKey, metaKey: k.metaKey, shiftKey: k.shiftKey, target: k.target });
      !r.value && ["delete", "undo", "redo", "duplicate", "paste"].includes(B || "") || (B === "delete" ? (Je(k), Ir()) : B === "undo" ? (Je(k), po("undo")) : B === "redo" ? (Je(k), po("redo")) : B === "duplicate" ? (Je(k), Rd()) : B === "copy" ? Ad() : B === "paste" ? (Je(k), Pd()) : B === "fit" ? (Je(k), yo()) : B === "zoom-selection" ? d.value && (Je(k), yo({ nodes: [d.value], padding: 0.4, duration: 200, maxZoom: 1.2 })) : B === "escape" && (P.value ? (Je(k), P.value = null) : d.value || f.value ? (Je(k), d.value = null, f.value = null) : _e.value && (Je(k), ul())));
    }
    function af(k) {
      const E = k.target.value;
      E && ($n(E), k.target.value = "");
    }
    function lf() {
      v.value = !v.value, v.value && (p.value = !0);
    }
    let Lr = [];
    return lt(async () => {
      M = new ResizeObserver(([E]) => {
        if (!E) return;
        const B = E.contentRect.width <= 900;
        B && !C.value && (m.value = !1, p.value = !1), C.value = B;
      }), N.value && M.observe(N.value), await Tr(!0);
      const k = a.value?.thread_id;
      if (k)
        try {
          Lr.push(R$(k, D$, {
            subscribe: If,
            refresh: () => Tr(!1, !0),
            fingerprint: () => a.value ? JSON.stringify(a.value) : ""
          }));
        } catch {
          s.value = "Live updates are unavailable. Reload to read the latest graph.";
        }
    }), lo(() => {
      M?.disconnect();
      const k = [];
      for (const E of Lr)
        try {
          E();
        } catch (B) {
          k.push(B);
        }
      if (Lr = [], k.length) throw new AggregateError(k, "Couldn’t close live updates.");
    }), (k, E) => (D(), F("div", {
      ref_key: "rootEl",
      ref: N,
      class: Ne(["kg", { "kg--preview": !o.value, "kg-connecting": G.value }]),
      tabindex: "0",
      onKeydown: rf
    }, [
      I("div", n2, [
        I("div", o2, [
          o.value ? (D(), F("button", {
            key: 0,
            class: "kg-icon-btn",
            title: m.value ? "Hide structure" : "Show structure",
            "aria-label": m.value ? "Hide structure" : "Show structure",
            onClick: L
          }, [
            Ie(te(nt), {
              icon: "tabler:layout-sidebar",
              "aria-hidden": "true"
            })
          ], 8, r2)) : se("", !0),
          I("button", {
            class: Ne(["kg-crumb", { active: !Te.value.length }]),
            onClick: E[0] || (E[0] = (B) => zr(-1))
          }, "Graph", 2),
          (D(!0), F(be, null, Se(Te.value, (B, J) => (D(), F(be, {
            key: B.id
          }, [
            E[26] || (E[26] = I("span", { class: "kg-sep" }, "/", -1)),
            I("button", {
              class: Ne(["kg-crumb", { active: J === Te.value.length - 1 }]),
              title: B.name,
              onClick: (ge) => zr(J)
            }, fe(B.name), 11, i2)
          ], 64))), 128))
        ]),
        o.value ? (D(), F("div", a2, [
          Ie(x$, {
            ref_key: "searchRef",
            ref: K,
            nodes: i.value.nodes,
            "node-by-id": i.value.nodeById,
            "type-defs": j.value,
            onPick: ln
          }, null, 8, ["nodes", "node-by-id", "type-defs"]),
          E[28] || (E[28] = I("span", { class: "kg-vsep" }, null, -1)),
          r.value ? (D(), F("select", {
            key: 0,
            class: "kg-sel",
            onChange: af
          }, [
            E[27] || (E[27] = I("option", {
              value: "",
              disabled: "",
              selected: ""
            }, "+ Node", -1)),
            (D(!0), F(be, null, Se(W.value, (B) => (D(), F("option", {
              key: B.id,
              value: B.id
            }, fe(B.title || B.id), 9, l2))), 128))
          ], 32)) : se("", !0),
          E[29] || (E[29] = I("span", { class: "kg-vsep" }, null, -1)),
          r.value ? (D(), F("button", {
            key: 1,
            class: "kg-icon-btn",
            disabled: !a.value?.can_undo,
            title: "Undo",
            "aria-label": "Undo",
            onClick: E[1] || (E[1] = (B) => po("undo"))
          }, [
            Ie(te(nt), {
              icon: "tabler:arrow-back-up",
              "aria-hidden": "true"
            })
          ], 8, s2)) : se("", !0),
          r.value ? (D(), F("button", {
            key: 2,
            class: "kg-icon-btn",
            disabled: !a.value?.can_redo,
            title: "Redo",
            "aria-label": "Redo",
            onClick: E[2] || (E[2] = (B) => po("redo"))
          }, [
            Ie(te(nt), {
              icon: "tabler:arrow-forward-up",
              "aria-hidden": "true"
            })
          ], 8, u2)) : se("", !0),
          E[30] || (E[30] = I("span", { class: "kg-vsep" }, null, -1)),
          I("button", {
            class: "kg-icon-btn",
            title: "Fit view",
            "aria-label": "Fit view",
            onClick: E[3] || (E[3] = (B) => yo())
          }, [
            Ie(te(nt), {
              icon: "tabler:arrows-maximize",
              "aria-hidden": "true"
            })
          ]),
          r.value ? (D(), F("button", {
            key: 3,
            class: "kg-icon-btn",
            title: "Arrange nodes",
            "aria-label": "Auto layout",
            onClick: cl
          }, [
            Ie(te(nt), {
              icon: "tabler:layout-distribute-horizontal",
              "aria-hidden": "true"
            })
          ])) : se("", !0),
          r.value ? (D(), F("button", {
            key: 4,
            class: "kg-icon-btn",
            title: _.value === "TB" ? "Top→Bottom" : "Left→Right",
            "aria-label": _.value === "TB" ? "Use left-to-right layout" : "Use top-to-bottom layout",
            onClick: of
          }, [
            Ie(te(nt), {
              icon: _.value === "TB" ? "tabler:arrows-vertical" : "tabler:arrows-horizontal",
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ], 8, c2)) : se("", !0),
          E[31] || (E[31] = I("span", { class: "kg-vsep" }, null, -1)),
          r.value ? (D(), F("button", {
            key: 5,
            class: Ne(["kg-btn kg-btn--ghost", { active: v.value }]),
            onClick: lf
          }, "Types", 2)) : se("", !0),
          I("span", d2, fe(pe.value.nodes) + " nodes · " + fe(pe.value.edges) + " edges", 1)
        ])) : se("", !0)
      ]),
      s.value ? (D(), F("div", f2, [
        I("span", null, fe(s.value), 1),
        I("button", {
          class: "kg-error-x",
          title: "Dismiss",
          "aria-label": "Dismiss error",
          onClick: E[4] || (E[4] = (B) => s.value = "")
        }, "×")
      ])) : se("", !0),
      I("div", h2, [
        o.value && m.value ? (D(), F("aside", p2, [
          I("div", g2, [
            E[32] || (E[32] = I("span", null, "Structure", -1)),
            I("span", v2, fe(i.value.nodes.length), 1)
          ]),
          I("div", m2, [
            (D(!0), F(be, null, Se($e.value, (B) => (D(), F("div", {
              key: B.node.id,
              class: Ne(["kg-tree-row", { active: d.value === B.node.id }]),
              role: "button",
              tabindex: "0",
              style: Re({ paddingLeft: `${8 + B.depth * 12}px` }),
              onClick: (J) => {
                d.value = B.node.id, f.value = null, v.value = !1, p.value = !0;
              },
              onKeydown: [
                Qe((J) => {
                  d.value = B.node.id, f.value = null, v.value = !1, p.value = !0;
                }, ["enter"]),
                Qe(qe((J) => {
                  d.value = B.node.id, f.value = null, v.value = !1, p.value = !0;
                }, ["prevent"]), ["space"])
              ],
              onDblclick: (J) => Nn(B.node.id)
            }, [
              B.childCount ? (D(), F("button", {
                key: 0,
                class: "kg-twist",
                "aria-label": B.expanded ? `Collapse ${B.node.name}` : `Expand ${B.node.name}`,
                onClick: qe((J) => Qd(B.node.id), ["stop"])
              }, fe(B.expanded ? "▾" : "▸"), 9, b2)) : (D(), F("span", w2)),
              I("span", {
                class: "kg-tree-dot",
                style: Re({ background: ct(B.node.type) })
              }, null, 4),
              I("span", {
                class: "kg-tree-name",
                title: B.node.name
              }, fe(B.node.name), 9, _2),
              B.childCount ? (D(), F("span", k2, fe(B.childCount), 1)) : se("", !0)
            ], 46, y2))), 128)),
            $e.value.length ? se("", !0) : (D(), F("div", x2, "No nodes"))
          ])
        ])) : se("", !0),
        I("main", E2, [
          Ie(te(db), {
            id: x,
            nodes: l.value,
            "onUpdate:nodes": E[5] || (E[5] = (B) => l.value = B),
            edges: u.value,
            "onUpdate:edges": E[6] || (E[6] = (B) => u.value = B),
            "node-types": z,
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
            class: Ne(["kg-flow", { "kg-connect-live": G.value }]),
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
              o.value ? (D(), Me(te(jb), {
                key: 0,
                position: "bottom-left",
                "show-interactive": !1
              }, {
                "icon-zoom-in": Ue(() => [
                  Ie(te(nt), {
                    icon: "tabler:plus",
                    "aria-hidden": "true"
                  }),
                  E[33] || (E[33] = I("span", { class: "kg-sr" }, "Zoom in", -1))
                ]),
                "icon-zoom-out": Ue(() => [
                  Ie(te(nt), {
                    icon: "tabler:minus",
                    "aria-hidden": "true"
                  }),
                  E[34] || (E[34] = I("span", { class: "kg-sr" }, "Zoom out", -1))
                ]),
                "icon-fit-view": Ue(() => [
                  Ie(te(nt), {
                    icon: "tabler:maximize",
                    "aria-hidden": "true"
                  }),
                  E[35] || (E[35] = I("span", { class: "kg-sr" }, "Fit view", -1))
                ]),
                _: 1
              })) : se("", !0),
              o.value ? (D(), Me(te(D_), {
                key: 1,
                position: "bottom-right",
                pannable: !0,
                zoomable: !0
              })) : se("", !0)
            ]),
            _: 1
          }, 8, ["nodes", "edges", "nodes-draggable", "nodes-connectable", "elements-selectable", "class"]),
          al.value.length ? (D(), F("div", $2, [
            (D(!0), F(be, null, Se(al.value, (B) => (D(), F("div", {
              key: B.key,
              class: Ne(["kg-guide", { vertical: B.vertical }]),
              style: Re(B.vertical ? { left: B.left + "px", top: B.top + "px", height: B.length + "px" } : { left: B.left + "px", top: B.top + "px", width: B.length + "px" })
            }, null, 6))), 128))
          ])) : se("", !0),
          a.value && !c.value && !s.value && !l.value.length ? (D(), F("div", S2, [
            Ie(Tu, {
              icon: "tabler:hierarchy-2",
              title: _e.value ? "No children here" : "Empty graph",
              cta: r.value ? "Add a node" : void 0,
              "cta-icon": "tabler:plus",
              onCta: E[7] || (E[7] = (B) => $n())
            }, null, 8, ["title", "cta"])
          ])) : se("", !0),
          r.value ? (D(), F("span", N2, "Drag a port to connect · / to find")) : se("", !0)
        ]),
        o.value && !p.value ? (D(), F("button", {
          key: 1,
          class: "kg-panel-rail",
          title: "Show inspector",
          "aria-label": "Show inspector",
          onClick: E[8] || (E[8] = (B) => p.value = !0)
        }, "‹")) : o.value ? (D(), F("aside", C2, [
          v.value ? (D(), Me(f$, {
            key: 0,
            "node-types": A.value,
            "edge-types": T.value,
            "material-types": R.value,
            onTypeAdd: Yd,
            onTypeUpdate: Ud,
            onTypeRemove: qd,
            onSeed: Xd,
            onCollapse: E[9] || (E[9] = (B) => p.value = !1),
            onClose: E[10] || (E[10] = (B) => v.value = !1)
          }, null, 8, ["node-types", "edge-types", "material-types"])) : re.value ? (D(), Me(uE, {
            key: 1,
            "read-only": !r.value,
            node: re.value,
            "node-types": A.value,
            "material-types": R.value,
            materials: re.value.materials || [],
            "has-children": we.value,
            expanded: b.value.has(re.value.id),
            onUpdate: Td,
            onDelete: Ir,
            onMaterialAdd: E[11] || (E[11] = (B) => re.value && Pr("node", B, re.value.id)),
            onComponentRefAdd: E[12] || (E[12] = (B) => re.value && il("node", B, re.value.id)),
            onMaterialUpdate: Or,
            onMaterialRemove: Rr,
            onDrill: E[13] || (E[13] = () => re.value && Nn(re.value.id)),
            onToggleExpand: E[14] || (E[14] = () => re.value && sl(re.value.id)),
            onCollapse: E[15] || (E[15] = (B) => p.value = !1),
            onClose: E[16] || (E[16] = (B) => d.value = null)
          }, null, 8, ["read-only", "node", "node-types", "material-types", "materials", "has-children", "expanded"])) : h.value ? (D(), F("div", M2, [
            I("div", T2, [
              E[36] || (E[36] = I("span", { class: "kg-kicker" }, "Virtual edge", -1)),
              I("button", {
                class: "kg-x kg-x--chev",
                title: "Hide inspector",
                "aria-label": "Hide inspector",
                onClick: E[17] || (E[17] = (B) => p.value = !1)
              }, "»"),
              I("button", {
                class: "kg-x",
                title: "Close",
                "aria-label": "Close",
                onClick: E[18] || (E[18] = (B) => h.value = null)
              }, "×")
            ]),
            I("div", I2, "Summarizes " + fe(h.value.count) + " relation" + fe(h.value.count === 1 ? "" : "s") + " hidden by the current layer. Double-click the edge to jump to where they live.", 1),
            E[38] || (E[38] = I("div", { class: "kg-section-head" }, [
              I("span", null, "Underlying relations")
            ], -1)),
            I("div", D2, [
              (D(!0), F(be, null, Se(h.value.members, (B) => (D(), F("button", {
                key: B.id,
                class: "kg-agg-row",
                title: "Jump to " + B.source,
                onClick: (J) => ln(B.sourceId)
              }, [
                I("span", P2, [
                  bt(fe(B.source) + " ", 1),
                  E[37] || (E[37] = I("span", { class: "kg-agg-arrow" }, "→", -1)),
                  bt(" " + fe(B.target), 1)
                ]),
                I("span", O2, fe(B.label || B.type), 1)
              ], 8, A2))), 128))
            ])
          ])) : le.value ? (D(), Me(LE, {
            key: 3,
            "read-only": !r.value,
            edge: le.value,
            "edge-types": T.value,
            "material-types": R.value,
            materials: le.value.materials || [],
            "source-name": i.value.nodeById.get(le.value.source_id)?.name,
            "target-name": i.value.nodeById.get(le.value.target_id)?.name,
            onUpdate: Id,
            onReverse: Dd,
            onDelete: Ir,
            onMaterialAdd: E[19] || (E[19] = (B) => le.value && Pr("edge", B, le.value.id)),
            onComponentRefAdd: E[20] || (E[20] = (B) => le.value && il("edge", B, le.value.id)),
            onMaterialUpdate: Or,
            onMaterialRemove: Rr,
            onCollapse: E[21] || (E[21] = (B) => p.value = !1),
            onClose: E[22] || (E[22] = (B) => f.value = null)
          }, null, 8, ["read-only", "edge", "edge-types", "material-types", "materials", "source-name", "target-name"])) : (D(), F("div", R2, [
            I("div", z2, [
              E[39] || (E[39] = I("span", { class: "kg-panel-title" }, "Graph", -1)),
              I("button", {
                class: "kg-x kg-x--chev",
                title: "Hide inspector",
                "aria-label": "Hide inspector",
                onClick: E[23] || (E[23] = (B) => p.value = !1)
              }, "»")
            ]),
            I("div", B2, [
              I("span", null, fe(pe.value.nodes) + " nodes", 1),
              I("span", null, fe(pe.value.edges) + " edges", 1),
              I("span", null, fe(ie.value.length) + " materials", 1)
            ]),
            I("div", L2, [
              E[40] || (E[40] = I("span", null, "Graph materials", -1)),
              r.value ? (D(), F("button", {
                key: 0,
                class: "kg-mini",
                "aria-label": "Add graph material",
                onClick: E[24] || (E[24] = (B) => Pr("graph", Cr("graph")))
              }, "+")) : se("", !0)
            ]),
            r.value ? (D(), F("div", V2, [
              (D(!0), F(be, null, Se(ie.value, (B) => (D(), Me(Qa, {
                key: B.id,
                material: B,
                "material-types": R.value,
                expanded: ue.value.has(B.id),
                onToggle: (J) => me(B.id),
                onUpdate: (J) => Or({ id: B.id, patch: J }),
                onRemove: (J) => Rr(B.id)
              }, null, 8, ["material", "material-types", "expanded", "onToggle", "onUpdate", "onRemove"]))), 128)),
              ie.value.length ? se("", !0) : (D(), F("div", H2, "no graph materials"))
            ])) : se("", !0)
          ]))
        ])) : se("", !0)
      ]),
      P.value ? (D(), Me($$, {
        key: 1,
        x: P.value.x,
        y: P.value.y,
        items: P.value.items,
        onClose: E[25] || (E[25] = (B) => P.value = null)
      }, null, 8, ["x", "y", "items"])) : se("", !0)
    ], 34));
  }
}), X2 = {
  rootComponent: F2,
  plugins: [vf]
};
export {
  X2 as mountConfig
};
//# sourceMappingURL=lazy-mount-CEhs2iC_.js.map
