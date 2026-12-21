import { s as Ce, B as Tt, R as je, a as _t, f as dt, b as Te, c as Ke, u as Ge, d as Je, P as Ye } from "./wc-runtime-2ob_4l37.js";
import { openBlock as i, createElementBlock as b, mergeProps as j, createElementVNode as f, resolveComponent as Qt, resolveDirective as _e, createBlock as m, Transition as Qe, withCtx as X, renderSlot as q, normalizeClass as H, resolveDynamicComponent as At, createCommentVNode as v, withDirectives as oe, createTextVNode as D, toDisplayString as y, defineComponent as K, createVNode as I, unref as l, createSlots as Ze, useId as Xe, ref as A, Fragment as T, renderList as L, computed as x, useModel as tn, withKeys as en, vModelText as nn, shallowRef as lt, watch as Ht, onMounted as Ae, onBeforeUnmount as Pe, isRef as be, nextTick as on } from "vue";
import { Icon as F } from "@iconify/vue";
import { api as pt, on as rn } from "@wippy-fe/proxy";
var Ie = {
  name: "TimesIcon",
  extends: Ce
};
function an(t) {
  return un(t) || dn(t) || ln(t) || sn();
}
function sn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ln(t, e) {
  if (t) {
    if (typeof t == "string") return Zt(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Zt(t, e) : void 0;
  }
}
function dn(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function un(t) {
  if (Array.isArray(t)) return Zt(t);
}
function Zt(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, o = Array(e); n < e; n++) o[n] = t[n];
  return o;
}
function cn(t, e, n, o, a, r) {
  return i(), b("svg", j({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), an(e[0] || (e[0] = [f("path", {
    d: "M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Ie.render = cn;
var bn = `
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
`, pn = {
  root: function(e) {
    var n = e.props;
    return ["p-message p-component p-message-" + n.severity, {
      "p-message-outlined": n.variant === "outlined",
      "p-message-simple": n.variant === "simple",
      "p-message-sm": n.size === "small",
      "p-message-lg": n.size === "large"
    }];
  },
  contentWrapper: "p-message-content-wrapper",
  content: "p-message-content",
  icon: "p-message-icon",
  text: "p-message-text",
  closeButton: "p-message-close-button",
  closeIcon: "p-message-close-icon"
}, gn = Tt.extend({
  name: "message",
  style: bn,
  classes: pn
}), fn = {
  name: "BaseMessage",
  extends: _t,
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
  style: gn,
  provide: function() {
    return {
      $pcMessage: this,
      $parentInstance: this
    };
  }
};
function kt(t) {
  "@babel/helpers - typeof";
  return kt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, kt(t);
}
function pe(t, e, n) {
  return (e = vn(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function vn(t) {
  var e = hn(t, "string");
  return kt(e) == "symbol" ? e : e + "";
}
function hn(t, e) {
  if (kt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (kt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var qt = {
  name: "Message",
  extends: fn,
  inheritAttrs: !1,
  emits: ["close", "life-end"],
  timeout: null,
  data: function() {
    return {
      visible: !0
    };
  },
  mounted: function() {
    var e = this;
    this.life && setTimeout(function() {
      e.visible = !1, e.$emit("life-end");
    }, this.life);
  },
  methods: {
    close: function(e) {
      this.visible = !1, this.$emit("close", e);
    }
  },
  computed: {
    closeAriaLabel: function() {
      return this.$primevue.config.locale.aria ? this.$primevue.config.locale.aria.close : void 0;
    },
    dataP: function() {
      return dt(pe(pe({
        outlined: this.variant === "outlined",
        simple: this.variant === "simple"
      }, this.severity, this.severity), this.size, this.size));
    }
  },
  directives: {
    ripple: je
  },
  components: {
    TimesIcon: Ie
  }
};
function wt(t) {
  "@babel/helpers - typeof";
  return wt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, wt(t);
}
function ge(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    e && (o = o.filter(function(a) {
      return Object.getOwnPropertyDescriptor(t, a).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function fe(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? ge(Object(n), !0).forEach(function(o) {
      mn(t, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : ge(Object(n)).forEach(function(o) {
      Object.defineProperty(t, o, Object.getOwnPropertyDescriptor(n, o));
    });
  }
  return t;
}
function mn(t, e, n) {
  return (e = yn(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function yn(t) {
  var e = kn(t, "string");
  return wt(e) == "symbol" ? e : e + "";
}
function kn(t, e) {
  if (wt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (wt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var wn = ["data-p"], $n = ["data-p"], Sn = ["data-p"], xn = ["aria-label", "data-p"], Cn = ["data-p"];
function jn(t, e, n, o, a, r) {
  var c = Qt("TimesIcon"), s = _e("ripple");
  return i(), m(Qe, j({
    name: "p-message",
    appear: ""
  }, t.ptmi("transition")), {
    default: X(function() {
      return [a.visible ? (i(), b("div", j({
        key: 0,
        class: t.cx("root"),
        role: "alert",
        "aria-live": "assertive",
        "aria-atomic": "true",
        "data-p": r.dataP
      }, t.ptm("root")), [f("div", j({
        class: t.cx("contentWrapper")
      }, t.ptm("contentWrapper")), [t.$slots.container ? q(t.$slots, "container", {
        key: 0,
        closeCallback: r.close
      }) : (i(), b("div", j({
        key: 1,
        class: t.cx("content"),
        "data-p": r.dataP
      }, t.ptm("content")), [q(t.$slots, "icon", {
        class: H(t.cx("icon"))
      }, function() {
        return [(i(), m(At(t.icon ? "span" : null), j({
          class: [t.cx("icon"), t.icon],
          "data-p": r.dataP
        }, t.ptm("icon")), null, 16, ["class", "data-p"]))];
      }), t.$slots.default ? (i(), b("div", j({
        key: 0,
        class: t.cx("text"),
        "data-p": r.dataP
      }, t.ptm("text")), [q(t.$slots, "default")], 16, Sn)) : v("", !0), t.closable ? oe((i(), b("button", j({
        key: 1,
        class: t.cx("closeButton"),
        "aria-label": r.closeAriaLabel,
        type: "button",
        onClick: e[0] || (e[0] = function(u) {
          return r.close(u);
        }),
        "data-p": r.dataP
      }, fe(fe({}, t.closeButtonProps), t.ptm("closeButton"))), [q(t.$slots, "closeicon", {}, function() {
        return [t.closeIcon ? (i(), b("i", j({
          key: 0,
          class: [t.cx("closeIcon"), t.closeIcon],
          "data-p": r.dataP
        }, t.ptm("closeIcon")), null, 16, Cn)) : (i(), m(c, j({
          key: 1,
          class: [t.cx("closeIcon"), t.closeIcon],
          "data-p": r.dataP
        }, t.ptm("closeIcon")), null, 16, ["class", "data-p"]))];
      })], 16, xn)), [[s]]) : v("", !0)], 16, $n))], 16)], 16, wn)) : v("", !0)];
    }),
    _: 3
  }, 16);
}
qt.render = jn;
var ze = {
  name: "SpinnerIcon",
  extends: Ce
};
function Tn(t) {
  return In(t) || Pn(t) || An(t) || _n();
}
function _n() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function An(t, e) {
  if (t) {
    if (typeof t == "string") return Xt(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Xt(t, e) : void 0;
  }
}
function Pn(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function In(t) {
  if (Array.isArray(t)) return Xt(t);
}
function Xt(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, o = Array(e); n < e; n++) o[n] = t[n];
  return o;
}
function zn(t, e, n, o, a, r) {
  return i(), b("svg", j({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), Tn(e[0] || (e[0] = [f("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ze.render = zn;
var On = `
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
`, Bn = {
  root: function(e) {
    var n = e.props, o = e.instance;
    return ["p-badge p-component", {
      "p-badge-circle": Ke(n.value) && String(n.value).length === 1,
      "p-badge-dot": Te(n.value) && !o.$slots.default,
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
}, qn = Tt.extend({
  name: "badge",
  style: On,
  classes: Bn
}), Mn = {
  name: "BaseBadge",
  extends: _t,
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
  style: qn,
  provide: function() {
    return {
      $pcBadge: this,
      $parentInstance: this
    };
  }
};
function $t(t) {
  "@babel/helpers - typeof";
  return $t = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, $t(t);
}
function ve(t, e, n) {
  return (e = Ln(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Ln(t) {
  var e = En(t, "string");
  return $t(e) == "symbol" ? e : e + "";
}
function En(t, e) {
  if ($t(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if ($t(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Oe = {
  name: "Badge",
  extends: Mn,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return dt(ve(ve({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, Nn = ["data-p"];
function Dn(t, e, n, o, a, r) {
  return i(), b("span", j({
    class: t.cx("root"),
    "data-p": r.dataP
  }, t.ptmi("root")), [q(t.$slots, "default", {}, function() {
    return [D(y(t.value), 1)];
  })], 16, Nn);
}
Oe.render = Dn;
var Fn = `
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
function St(t) {
  "@babel/helpers - typeof";
  return St = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, St(t);
}
function Z(t, e, n) {
  return (e = Rn(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Rn(t) {
  var e = Un(t, "string");
  return St(e) == "symbol" ? e : e + "";
}
function Un(t, e) {
  if (St(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (St(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Vn = {
  root: function(e) {
    var n = e.instance, o = e.props;
    return ["p-button p-component", Z(Z(Z(Z(Z(Z(Z(Z(Z({
      "p-button-icon-only": n.hasIcon && !o.label && !o.badge,
      "p-button-vertical": (o.iconPos === "top" || o.iconPos === "bottom") && o.label,
      "p-button-loading": o.loading,
      "p-button-link": o.link || o.variant === "link"
    }, "p-button-".concat(o.severity), o.severity), "p-button-raised", o.raised), "p-button-rounded", o.rounded), "p-button-text", o.text || o.variant === "text"), "p-button-outlined", o.outlined || o.variant === "outlined"), "p-button-sm", o.size === "small"), "p-button-lg", o.size === "large"), "p-button-plain", o.plain), "p-button-fluid", n.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(e) {
    var n = e.props;
    return ["p-button-icon", Z({}, "p-button-icon-".concat(n.iconPos), n.label)];
  },
  label: "p-button-label"
}, Wn = Tt.extend({
  name: "button",
  style: Fn,
  classes: Vn
}), Hn = {
  name: "BaseButton",
  extends: _t,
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
  style: Wn,
  provide: function() {
    return {
      $pcButton: this,
      $parentInstance: this
    };
  }
};
function xt(t) {
  "@babel/helpers - typeof";
  return xt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, xt(t);
}
function N(t, e, n) {
  return (e = Kn(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Kn(t) {
  var e = Gn(t, "string");
  return xt(e) == "symbol" ? e : e + "";
}
function Gn(t, e) {
  if (xt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (xt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var re = {
  name: "Button",
  extends: Hn,
  inheritAttrs: !1,
  inject: {
    $pcFluid: {
      default: null
    }
  },
  methods: {
    getPTOptions: function(e) {
      var n = e === "root" ? this.ptmi : this.ptm;
      return n(e, {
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
      return j(this.asAttrs, this.a11yAttrs, this.getPTOptions("root"));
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
      return Te(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return dt(N(N(N(N(N(N(N(N(N(N({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return dt(N(N({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return dt(N(N({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: ze,
    Badge: Oe
  },
  directives: {
    ripple: je
  }
}, Jn = ["data-p"], Yn = ["data-p"];
function Qn(t, e, n, o, a, r) {
  var c = Qt("SpinnerIcon"), s = Qt("Badge"), u = _e("ripple");
  return t.asChild ? q(t.$slots, "default", {
    key: 1,
    class: H(t.cx("root")),
    a11yAttrs: r.a11yAttrs
  }) : oe((i(), m(At(t.as), j({
    key: 0,
    class: t.cx("root"),
    "data-p": r.dataP
  }, r.attrs), {
    default: X(function() {
      return [q(t.$slots, "default", {}, function() {
        return [t.loading ? q(t.$slots, "loadingicon", j({
          key: 0,
          class: [t.cx("loadingIcon"), t.cx("icon")]
        }, t.ptm("loadingIcon")), function() {
          return [t.loadingIcon ? (i(), b("span", j({
            key: 0,
            class: [t.cx("loadingIcon"), t.cx("icon"), t.loadingIcon]
          }, t.ptm("loadingIcon")), null, 16)) : (i(), m(c, j({
            key: 1,
            class: [t.cx("loadingIcon"), t.cx("icon")],
            spin: ""
          }, t.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : q(t.$slots, "icon", j({
          key: 1,
          class: [t.cx("icon")]
        }, t.ptm("icon")), function() {
          return [t.icon ? (i(), b("span", j({
            key: 0,
            class: [t.cx("icon"), t.icon, t.iconClass],
            "data-p": r.dataIconP
          }, t.ptm("icon")), null, 16, Jn)) : v("", !0)];
        }), t.label ? (i(), b("span", j({
          key: 2,
          class: t.cx("label")
        }, t.ptm("label"), {
          "data-p": r.dataLabelP
        }), y(t.label), 17, Yn)) : v("", !0), t.badge ? (i(), m(s, {
          key: 3,
          value: t.badge,
          class: H(t.badgeClass),
          severity: t.badgeSeverity,
          unstyled: t.unstyled,
          pt: t.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : v("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[u]]);
}
re.render = Qn;
const Zn = { class: "kx-empty" }, Xn = { class: "kx-empty-ico" }, to = { class: "kx-empty-title" }, eo = {
  key: 0,
  class: "kx-empty-sub"
}, ft = /* @__PURE__ */ K({
  __name: "EmptyState",
  props: {
    icon: {},
    title: {},
    hint: {},
    cta: {},
    ctaIcon: {}
  },
  emits: ["cta"],
  setup(t) {
    return (e, n) => (i(), b("div", Zn, [
      f("div", Xn, [
        I(l(F), {
          icon: t.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      f("div", to, y(t.title), 1),
      t.hint || e.$slots.hint ? (i(), b("p", eo, [
        q(e.$slots, "hint", {}, () => [
          D(y(t.hint), 1)
        ])
      ])) : v("", !0),
      t.cta ? (i(), m(l(re), {
        key: 1,
        label: t.cta,
        onClick: n[0] || (n[0] = (o) => e.$emit("cta"))
      }, Ze({ _: 2 }, [
        t.ctaIcon ? {
          name: "icon",
          fn: X(({ class: o }) => [
            I(l(F), {
              icon: t.ctaIcon,
              class: H(o),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : v("", !0)
    ]));
  }
}), no = ["aria-labelledby"], oo = { class: "kx-railhead" }, ro = ["id"], ao = { key: 0 }, so = { class: "kx-railhead-acts" }, io = { class: "kx-rail-body" }, lo = /* @__PURE__ */ K({
  __name: "ListRail",
  props: {
    title: {},
    count: {},
    settings: { type: Boolean }
  },
  setup(t) {
    const e = Xe();
    return (n, o) => (i(), b("aside", {
      class: H(["kx-rail", { "kx-settings-list-rail": t.settings }]),
      "aria-labelledby": l(e)
    }, [
      f("div", oo, [
        f("span", {
          id: l(e),
          class: "kx-railhead-title"
        }, [
          D(y(t.title), 1),
          t.count !== void 0 ? (i(), b("b", ao, y(t.count), 1)) : v("", !0)
        ], 8, ro),
        f("div", so, [
          q(n.$slots, "actions")
        ])
      ]),
      q(n.$slots, "toolbar"),
      f("div", io, [
        q(n.$slots, "default")
      ])
    ], 10, no));
  }
}), uo = { class: "system-section-head" }, co = { class: "system-section-head-text" }, bo = {
  key: 0,
  class: "kx-head-actions"
}, Be = /* @__PURE__ */ K({
  __name: "SettingsSectionHead",
  props: {
    title: {},
    description: {}
  },
  setup(t) {
    return (e, n) => (i(), b("header", uo, [
      f("div", co, [
        f("h1", null, y(t.title), 1),
        f("p", null, y(t.description), 1)
      ]),
      e.$slots.actions ? (i(), b("div", bo, [
        q(e.$slots, "actions")
      ])) : v("", !0)
    ]));
  }
});
var po = `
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
`, go = {
  root: function(e) {
    var n = e.props;
    return ["p-tag p-component", {
      "p-tag-info": n.severity === "info",
      "p-tag-success": n.severity === "success",
      "p-tag-warn": n.severity === "warn",
      "p-tag-danger": n.severity === "danger",
      "p-tag-secondary": n.severity === "secondary",
      "p-tag-contrast": n.severity === "contrast",
      "p-tag-rounded": n.rounded
    }];
  },
  icon: "p-tag-icon",
  label: "p-tag-label"
}, fo = Tt.extend({
  name: "tag",
  style: po,
  classes: go
}), vo = {
  name: "BaseTag",
  extends: _t,
  props: {
    value: null,
    severity: null,
    rounded: Boolean,
    icon: String
  },
  style: fo,
  provide: function() {
    return {
      $pcTag: this,
      $parentInstance: this
    };
  }
};
function Ct(t) {
  "@babel/helpers - typeof";
  return Ct = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Ct(t);
}
function ho(t, e, n) {
  return (e = mo(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function mo(t) {
  var e = yo(t, "string");
  return Ct(e) == "symbol" ? e : e + "";
}
function yo(t, e) {
  if (Ct(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Ct(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var gt = {
  name: "Tag",
  extends: vo,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return dt(ho({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, ko = ["data-p"];
function wo(t, e, n, o, a, r) {
  return i(), b("span", j({
    class: t.cx("root"),
    "data-p": r.dataP
  }, t.ptmi("root")), [t.$slots.icon ? (i(), m(At(t.$slots.icon), j({
    key: 0,
    class: t.cx("icon")
  }, t.ptm("icon")), null, 16, ["class"])) : t.icon ? (i(), b("span", j({
    key: 1,
    class: [t.cx("icon"), t.icon]
  }, t.ptm("icon")), null, 16)) : v("", !0), t.value != null || t.$slots.default ? q(t.$slots, "default", {
    key: 2
  }, function() {
    return [f("span", j({
      class: t.cx("label")
    }, t.ptm("label")), y(t.value), 17)];
  }) : v("", !0)], 16, ko);
}
gt.render = wo;
const ae = "Task not loaded";
function vt(t, e) {
  if (!t) return "";
  const n = Math.max(0, Math.floor(e - t));
  return n < 60 ? "just now" : n < 3600 ? `${Math.floor(n / 60)}m ago` : n < 86400 ? `${Math.floor(n / 3600)}h ago` : `${Math.floor(n / 86400)}d ago`;
}
function se(t) {
  return t ? new Date(t * 1e3).toLocaleString([], { dateStyle: "medium", timeStyle: "short" }) : "";
}
function $o(t, e) {
  const n = new Date(t * 1e3), o = new Date(e * 1e3), a = new Date(o.getFullYear(), o.getMonth(), o.getDate()).getTime() / 1e3;
  if (t >= a) return "Today";
  const r = new Date(o.getFullYear(), o.getMonth(), o.getDate() - 1).getTime() / 1e3;
  return t >= r ? "Yesterday" : n.toLocaleDateString([], { weekday: "long", month: "short", day: "numeric" });
}
function qe(t) {
  const e = t.replace(/^.*:/, "").replace(/[._-]+/g, " ").trim();
  return e ? e.charAt(0).toUpperCase() + e.slice(1) : "";
}
function Et(t) {
  return qe(t) || "Note";
}
function yt(t) {
  return qe(t) || "Open";
}
function te(t) {
  const e = String(t || "").toLowerCase();
  return e === "blocked" ? "danger" : e === "in_progress" ? "info" : ["done", "closed", "completed", "resolved"].includes(e) ? "success" : "secondary";
}
function ie(t) {
  const e = t.replace(/^.*:/, "").toLowerCase();
  return e === "blocker" || e === "risk" ? "danger" : e === "question" || e === "handoff" ? "warn" : e === "decision" || e === "milestone" ? "success" : "secondary";
}
const So = ["aria-current"], xo = { class: "jr-row-main" }, Co = { class: "jr-row-line" }, jo = ["title"], To = ["title"], _o = {
  key: 0,
  class: "jr-row-line"
}, Ao = ["title"], tt = /* @__PURE__ */ K({
  __name: "ItemRow",
  props: {
    title: {},
    detail: {},
    at: {},
    now: {},
    tag: {},
    severity: {},
    active: { type: Boolean },
    fresh: { type: Boolean }
  },
  emits: ["open"],
  setup(t) {
    return (e, n) => (i(), b("button", {
      type: "button",
      class: H(["jr-row", { fresh: t.fresh }]),
      "aria-current": t.active ? "true" : void 0,
      onClick: n[0] || (n[0] = (o) => e.$emit("open"))
    }, [
      f("span", xo, [
        f("span", Co, [
          f("span", {
            class: "jr-row-title",
            title: t.title
          }, y(t.title), 9, jo),
          t.at ? (i(), b("time", {
            key: 0,
            class: "jr-row-time",
            title: l(se)(t.at)
          }, y(l(vt)(t.at, t.now)), 9, To)) : v("", !0)
        ]),
        t.detail || t.tag ? (i(), b("span", _o, [
          t.tag ? (i(), m(l(gt), {
            key: 0,
            value: t.tag,
            severity: t.severity || "secondary",
            class: "kx-tag-sm"
          }, null, 8, ["value", "severity"])) : v("", !0),
          t.detail ? (i(), b("span", {
            key: 1,
            class: "jr-row-detail",
            title: t.detail
          }, y(t.detail), 9, Ao)) : v("", !0)
        ])) : v("", !0)
      ])
    ], 10, So));
  }
}), he = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i, me = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
function Po(t) {
  let e = 2166136261;
  for (let n = 0; n < t.length; n++)
    e ^= t.charCodeAt(n), e = Math.imul(e, 16777619) >>> 0;
  return me[e % 26] + me[(e >>> 8) % 26];
}
function Io(t) {
  const e = t.split(/\s+/).filter(Boolean);
  return e.length ? e.length === 1 ? e[0].slice(0, 2).toUpperCase() : (e[0][0] + e[1][0]).toUpperCase() : "??";
}
function Nt(t) {
  const e = (t || "").trim(), n = (e.replace(/[^a-z0-9]/gi, "").slice(-6) || "unknown").toUpperCase(), o = e.replace(he, " ").replace(/[-_.:/]+/g, " ").replace(/\s+/g, " ").trim(), a = !o || he.test(e), r = o.length > 24 ? `${o.slice(0, 23)}…` : o, c = r ? r.charAt(0).toUpperCase() + r.slice(1) : "";
  return {
    label: c ? a ? `${c} ${n}` : c : `Agent ${n}`,
    initials: a ? Po(e || n) : Io(r)
  };
}
const zo = 3600, Oo = 86400;
function Bo(t, e) {
  const n = e - t;
  return n <= zo ? "now" : n <= Oo ? "today" : "older";
}
function qo(t, e) {
  const n = (t || "").trim();
  if (n) return n;
  const o = (e || "").trim();
  return o ? `cursor:${o}` : "";
}
function Mo(t) {
  return t === "auto" ? "Position tracked while working" : "Recorded position";
}
function Lo(t) {
  return {
    id: t,
    agentId: "",
    cursorId: "",
    label: "",
    initials: "",
    liveness: "older",
    purpose: "",
    headline: "",
    lastActivityAt: 0,
    openSpans: 0,
    factCount: 0,
    working: !1,
    origin: "",
    lastSeenSeq: 0
  };
}
function Eo(t, e) {
  t.agentId = t.agentId || e.agentId, t.cursorId = t.cursorId || e.cursorId, t.origin = t.origin || e.origin, t.lastActivityAt = Math.max(t.lastActivityAt, e.lastActivityAt), t.lastSeenSeq = Math.max(t.lastSeenSeq, e.lastSeenSeq), t.factCount += e.factCount, t.openSpans += e.openSpans, t.purpose = t.purpose || e.purpose, t.headline = t.headline || e.headline, e.lastTouch && e.lastTouch.seq > (t.lastTouch?.seq || 0) && (t.lastTouch = e.lastTouch), e.spanTask && e.spanTask.at > (t.spanTask?.at ?? -1) && (t.spanTask = e.spanTask);
}
function No(t, e, n) {
  const o = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  function r(s, u) {
    const d = [(s || "").trim(), u ? `cursor:${u.trim()}` : ""].filter(Boolean), g = qo(s, u) || `cursor:${o.size}`, p = [...new Set(d.map((P) => a.get(P)).filter(Boolean))], $ = p[0] || g, C = o.get($) || Lo($);
    o.set($, C);
    for (const P of p.slice(1)) {
      const z = o.get(P);
      z && (Eo(C, z), o.delete(P));
      for (const [U, k] of a) k === P && a.set(U, $);
    }
    for (const P of d) a.set(P, $);
    C.agentId = C.agentId || (s || "").trim(), C.cursorId = C.cursorId || (u || "").trim(), C.id = C.agentId || (C.cursorId ? `cursor:${C.cursorId}` : $);
    const R = Nt(C.agentId || C.cursorId);
    return C.label = R.label, C.initials = R.initials, C;
  }
  for (const s of t) {
    const u = r(s.agent_id, s.cursor_id);
    u.origin = s.origin || u.origin, u.lastActivityAt = Math.max(u.lastActivityAt, s.updated_at), u.lastSeenSeq = Math.max(u.lastSeenSeq, s.last_seen_seq || 0), u.purpose = s.purpose || s.checkpoint?.headline || u.purpose, u.headline = s.last_touch?.title || u.headline, s.last_touch && s.last_touch.seq > (u.lastTouch?.seq || 0) && (u.lastTouch = s.last_touch);
  }
  for (const s of [...e].sort((u, d) => u.last_activity_at - d.last_activity_at)) {
    const u = r(s.agent_id, s.cursor_id);
    u.origin = s.origin || u.origin, u.lastActivityAt = Math.max(u.lastActivityAt, s.last_activity_at, s.ended_at || 0), u.lastSeenSeq = Math.max(u.lastSeenSeq, s.last_seq || 0), u.factCount += s.fact_count || 0, s.state === "open" && (u.openSpans += 1), u.purpose = s.working_on?.text || u.purpose, u.headline = s.last_fact?.title || u.headline;
    const d = s.working_on?.task_id || s.task_id || s.last_fact?.task_id;
    d && (u.spanTask = { id: d, at: s.last_activity_at });
  }
  const c = [...o.values()];
  for (const s of c)
    s.working = s.openSpans > 0, s.liveness = Bo(s.lastActivityAt, n), s.purpose = s.purpose || s.headline || Mo(s.origin);
  return c.sort((s, u) => u.lastActivityAt - s.lastActivityAt || s.label.localeCompare(u.label));
}
function Do(t) {
  const e = { now: [], today: [], older: [] };
  for (const n of t) e[n.liveness].push(n);
  return e;
}
function Fo(t, e) {
  return t.spanTask?.id || e.get(t.lastTouch?.event_id || "") || "";
}
const Me = {
  "task.updated": "Updated",
  "task.closed": "Closed",
  "task.focused": "Made the current focus",
  "task.transitioned": "Status changed",
  "verification.requested": "Verification requested",
  "verification.receipt": "Verification recorded",
  "digest.updated": "Summary refreshed",
  checkpoint: "Checkpoint saved",
  "audit.coverage": "Audit coverage recorded",
  integration: "Integration recorded",
  artifact: "File attached",
  "cursor.updated": "Agent position moved",
  "graph.operations.requested": "Map updated",
  "graph.configuration.requested": "Map settings changed",
  health: "Processing fell behind"
};
function Dt(t) {
  return t.event_type.replace(/^.*:/, "").toLowerCase();
}
function Ft(t) {
  return t === "task.linked" || t === "task.unlinked";
}
function le(t) {
  const e = Dt(t);
  return !(e in Me) && !Ft(e) && !!(t.title || t.body || "").trim();
}
function Ro(t) {
  return t.task_id || Ft(Dt(t)) && t.linked_task_ids?.[0] || "";
}
function Uo(t) {
  return t.replace(/[._-]+/g, " ").trim().toLowerCase() || "relates to";
}
function Le(t, e) {
  const n = Dt(t);
  if (Ft(n)) {
    const [o, a] = t.linked_task_ids || [], r = Uo(String(t.metadata?.relation || "")), c = e(o), s = e(a);
    return !c || !s ? n === "task.linked" ? "Two tasks were linked" : "Two tasks were unlinked" : n === "task.linked" ? `${c} now ${r} ${s}` : `${c} no longer ${r} ${s}`;
  }
  return Me[n] || Et(t.event_type);
}
function de(t, e) {
  return le(t) ? (t.title || t.body || "").trim().split(`
`)[0] : Le(t, e);
}
function Kt(t) {
  const e = /* @__PURE__ */ new Map();
  let n = !1;
  for (const a of t) {
    const r = Dt(a);
    if (r === "task.closed") {
      n = !0;
      continue;
    }
    const c = Ft(r) ? "link" : r === "task.updated" || r === "task.transitioned" ? "update" : "other change";
    e.set(c, (e.get(c) || 0) + 1);
  }
  const o = ["update", "link", "other change"].filter((a) => e.get(a)).map((a) => `${e.get(a)} ${a}${e.get(a) === 1 ? "" : "s"}`);
  return n && o.push("closed"), o.join(", ");
}
function ee(t) {
  return t.actor_id ? Nt(t.actor_id).label : "";
}
function Ee(t, e) {
  const n = [], o = /* @__PURE__ */ new Map();
  for (const a of t) {
    const r = a.fresh === !0;
    if (le(a)) {
      n.push({ kind: "fact", key: a.id, event: a, fresh: r, at: a.ts });
      continue;
    }
    const c = Ro(a), s = o.get(c);
    if (s) {
      s.events.push(a), s.fresh = s.fresh || r, s.at = Math.max(s.at, a.ts);
      continue;
    }
    const u = { kind: "changes", key: `${e}:${c}`, taskId: c, events: [a], fresh: r, at: a.ts };
    o.set(c, u), n.push(u);
  }
  return n;
}
const Vo = ["aria-expanded", "onClick"], Wo = { class: "jr-row-main" }, Ho = { class: "jr-row-line" }, Ko = ["title"], Go = { class: "jr-fold-task" }, Jo = ["title"], Yo = {
  key: 0,
  class: "jr-fold-list"
}, Qo = { key: 0 }, Zo = ["onClick"], Ne = /* @__PURE__ */ K({
  __name: "ChangeList",
  props: {
    entries: {},
    taskTitle: { type: Function },
    showTask: { type: Boolean },
    now: {}
  },
  emits: ["open"],
  setup(t) {
    const e = t, n = A(/* @__PURE__ */ new Set());
    function o(s) {
      const u = new Set(n.value);
      u.has(s) ? u.delete(s) : u.add(s), n.value = u;
    }
    function a(s) {
      return [ee(s.event), e.showTask ? e.taskTitle(s.event.task_id) : ""].filter(Boolean).join(" · ");
    }
    function r(s) {
      return e.showTask ? e.taskTitle(s.taskId) || "Other updates" : Kt(s.events);
    }
    function c(s) {
      return e.showTask ? `${r(s)} · ${Kt(s.events)}` : r(s);
    }
    return (s, u) => (i(!0), b(T, null, L(t.entries, (d) => (i(), b(T, {
      key: d.key
    }, [
      d.kind === "fact" ? (i(), m(tt, {
        key: 0,
        title: l(de)(d.event, t.taskTitle),
        detail: a(d),
        at: d.at,
        now: t.now,
        tag: l(Et)(d.event.event_type),
        severity: l(ie)(d.event.event_type),
        fresh: d.fresh,
        onOpen: (g) => s.$emit("open", { kind: "fact", id: d.event.id })
      }, null, 8, ["title", "detail", "at", "now", "tag", "severity", "fresh", "onOpen"])) : (i(), b("div", {
        key: 1,
        class: H(["jr-fold", { open: n.value.has(d.key) }])
      }, [
        f("button", {
          type: "button",
          class: H(["jr-row jr-fold-head", { fresh: d.fresh }]),
          "aria-expanded": n.value.has(d.key),
          onClick: (g) => o(d.key)
        }, [
          I(l(F), {
            icon: "tabler:chevron-right",
            class: "jr-fold-chev",
            "aria-hidden": "true"
          }),
          f("span", Wo, [
            f("span", Ho, [
              f("span", {
                class: "jr-row-detail",
                title: c(d)
              }, [
                t.showTask ? (i(), b(T, { key: 0 }, [
                  f("span", Go, y(r(d)), 1),
                  D(" · " + y(l(Kt)(d.events)), 1)
                ], 64)) : (i(), b(T, { key: 1 }, [
                  D(y(r(d)), 1)
                ], 64))
              ], 8, Ko),
              f("time", {
                class: "jr-row-time",
                title: l(se)(d.at)
              }, y(l(vt)(d.at, t.now)), 9, Jo)
            ])
          ])
        ], 10, Vo),
        n.value.has(d.key) ? (i(), b("ul", Yo, [
          (i(!0), b(T, null, L(d.events, (g) => (i(), b("li", {
            key: g.id
          }, [
            f("span", null, y(l(Le)(g, t.taskTitle)), 1),
            f("small", null, y([l(ee)(g), l(vt)(g.ts, t.now)].filter(Boolean).join(" · ")), 1)
          ]))), 128)),
          t.showTask && d.taskId && t.taskTitle(d.taskId) ? (i(), b("li", Qo, [
            f("button", {
              type: "button",
              class: "jr-link",
              onClick: (g) => s.$emit("open", { kind: "task", id: d.taskId })
            }, "Open " + y(t.taskTitle(d.taskId)), 9, Zo)
          ])) : v("", !0)
        ])) : v("", !0)
      ], 2))
    ], 64))), 128));
  }
}), Xo = {
  class: "jr-section",
  "aria-labelledby": "jr-changes"
}, ye = 40, tr = /* @__PURE__ */ K({
  __name: "Changes",
  props: {
    days: {},
    fresh: {},
    visited: { type: Boolean },
    moreHistory: { type: Boolean },
    taskTitle: { type: Function },
    now: {}
  },
  emits: ["open"],
  setup(t) {
    const e = t, n = A(ye), o = x(() => e.days.reduce((s, u) => s + u.entries.length, 0)), a = x(() => {
      let s = n.value;
      return e.days.flatMap((u) => {
        const d = s;
        s -= u.entries.length;
        const g = u.entries.filter((p, $) => $ < d || p.fresh);
        return g.length ? [{ day: u.day, entries: g }] : [];
      });
    }), r = x(() => a.value.reduce((s, u) => s + u.entries.length, 0) < o.value), c = x(() => o.value ? e.visited ? e.fresh ? `${e.fresh >= o.value && e.moreHistory ? `More than ${e.fresh}` : String(e.fresh)} new since your last visit.` : "Nothing new since your last visit." : "The latest facts recorded in this journal." : "Facts agents and people record appear here.");
    return (s, u) => (i(), b("section", Xo, [
      I(Be, {
        id: "jr-changes",
        title: "What changed",
        description: c.value
      }, null, 8, ["description"]),
      o.value ? v("", !0) : (i(), m(ft, {
        key: 0,
        icon: "tabler:notes",
        title: "No facts yet",
        hint: "When an agent or a person records a fact in this journal, it shows up here."
      })),
      (i(!0), b(T, null, L(a.value, (d) => (i(), b("div", {
        key: d.day,
        class: "jr-block"
      }, [
        f("h2", null, y(d.day), 1),
        I(Ne, {
          entries: d.entries,
          "task-title": t.taskTitle,
          "show-task": "",
          now: t.now,
          onOpen: u[0] || (u[0] = (g) => s.$emit("open", g))
        }, null, 8, ["entries", "task-title", "now"])
      ]))), 128)),
      r.value ? (i(), m(l(re), {
        key: 1,
        class: "jr-more",
        label: "Show older",
        severity: "secondary",
        text: "",
        size: "small",
        onClick: u[1] || (u[1] = (d) => n.value += ye)
      })) : v("", !0)
    ]));
  }
}), er = {
  class: "jr-detail",
  "aria-live": "polite"
}, nr = { class: "jr-detail-head" }, or = { class: "jr-detail-titles" }, rr = {
  key: 0,
  class: "jr-path",
  "aria-label": "Part of"
}, ar = ["onClick"], sr = {
  key: 1,
  class: "jr-path",
  "aria-label": "Task"
}, ir = { class: "jr-title-line" }, lr = {
  key: 2,
  class: "jr-meta"
}, dr = {
  key: 3,
  class: "jr-meta"
}, ur = {
  key: 1,
  class: "kx-loading"
}, cr = {
  key: 0,
  class: "jr-body"
}, br = {
  key: 1,
  class: "jr-block"
}, pr = {
  key: 2,
  class: "jr-block"
}, gr = {
  key: 3,
  class: "jr-block"
}, fr = {
  key: 4,
  class: "jr-block"
}, vr = { class: "jr-count" }, hr = { class: "jr-block" }, mr = {
  key: 0,
  class: "jr-tags"
}, yr = {
  key: 1,
  class: "jr-body"
}, kr = /* @__PURE__ */ K({
  __name: "ItemDetail",
  props: {
    detail: {},
    loading: { type: Boolean },
    error: {},
    canBack: { type: Boolean },
    compact: { type: Boolean },
    taskTitle: { type: Function },
    now: {}
  },
  emits: ["open", "back", "close"],
  setup(t, { emit: e }) {
    const n = t, o = e, a = x(() => n.detail?.kind === "task" ? n.detail.branch : null), r = x(() => n.detail?.kind === "fact" ? n.detail.event : null), c = x(() => a.value?.task || null), s = x(() => (a.value?.deps?.incoming || []).filter((k) => k.kind === "blocks").map((k) => k.from_task_id)), u = x(() => (a.value?.deps?.outgoing || []).filter((k) => k.kind === "blocks").map((k) => k.to_task_id)), d = x(() => [
      ...(a.value?.deps?.outgoing || []).filter((k) => k.kind !== "blocks").map((k) => ({ id: k.to_task_id, kind: k.kind })),
      ...(a.value?.deps?.incoming || []).filter((k) => k.kind !== "blocks").map((k) => ({ id: k.from_task_id, kind: k.kind }))
    ]), g = x(() => Ee(a.value?.facts || [], "history")), p = x(() => c.value?.title || (r.value ? de(r.value, n.taskTitle) : "")), $ = x(() => c.value?.description || c.value?.digest || ""), C = x(() => {
      const k = (r.value?.body || "").trim();
      return k && k !== p.value ? k : "";
    }), R = x(() => {
      const k = String(r.value?.effective_state || r.value?.lifecycle || "active").toLowerCase();
      return k === "active" ? "" : yt(k);
    });
    function P(k) {
      return n.taskTitle(k) || ae;
    }
    function z(k) {
      o("open", k);
    }
    function U() {
      n.canBack ? o("back") : o("close");
    }
    return (k, _) => (i(), b("article", er, [
      f("header", nr, [
        t.compact || t.canBack ? (i(), b("button", {
          key: 0,
          type: "button",
          class: "kx-iconbtn",
          "aria-label": "Back",
          title: "Back",
          onClick: U
        }, [
          I(l(F), {
            icon: "tabler:arrow-left",
            "aria-hidden": "true"
          })
        ])) : v("", !0),
        f("div", or, [
          a.value && a.value.ancestors.length ? (i(), b("nav", rr, [
            (i(!0), b(T, null, L(a.value.ancestors, (h, O) => (i(), b(T, {
              key: h.id
            }, [
              O ? (i(), m(l(F), {
                key: 0,
                icon: "tabler:chevron-right",
                "aria-hidden": "true"
              })) : v("", !0),
              f("button", {
                type: "button",
                onClick: (G) => z({ kind: "task", id: h.id })
              }, y(h.title), 9, ar)
            ], 64))), 128))
          ])) : r.value?.task_id ? (i(), b("nav", sr, [
            f("button", {
              type: "button",
              onClick: _[0] || (_[0] = (h) => z({ kind: "task", id: r.value.task_id }))
            }, y(P(r.value.task_id)), 1)
          ])) : v("", !0),
          f("div", ir, [
            f("h1", null, y(t.loading && !t.detail ? "Opening…" : p.value), 1),
            c.value ? (i(), m(l(gt), {
              key: 0,
              value: l(yt)(c.value.status),
              severity: l(te)(c.value.status),
              class: "kx-tag-sm"
            }, null, 8, ["value", "severity"])) : r.value ? (i(), m(l(gt), {
              key: 1,
              value: l(Et)(r.value.event_type),
              severity: l(ie)(r.value.event_type),
              class: "kx-tag-sm"
            }, null, 8, ["value", "severity"])) : v("", !0)
          ]),
          r.value ? (i(), b("p", lr, y([l(ee)(r.value), l(se)(r.value.ts)].filter(Boolean).join(" · ")), 1)) : c.value ? (i(), b("p", dr, "Updated " + y(l(vt)(c.value.updated_at, t.now)), 1)) : v("", !0)
        ]),
        t.compact ? v("", !0) : (i(), b("button", {
          key: 1,
          type: "button",
          class: "kx-iconbtn",
          "aria-label": "Close",
          title: "Close",
          onClick: _[1] || (_[1] = (h) => o("close"))
        }, [
          I(l(F), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ]))
      ]),
      t.error ? (i(), m(ft, {
        key: 0,
        icon: "tabler:alert-triangle",
        title: "This item could not be opened",
        hint: t.error
      }, null, 8, ["hint"])) : t.loading && !t.detail ? (i(), b("div", ur, [
        I(l(F), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        _[2] || (_[2] = D(" Loading…", -1))
      ])) : a.value && c.value ? (i(), b(T, { key: 2 }, [
        $.value ? (i(), b("p", cr, y($.value), 1)) : v("", !0),
        s.value.length ? (i(), b("section", br, [
          _[3] || (_[3] = f("h2", null, "Waiting on", -1)),
          (i(!0), b(T, null, L(s.value, (h) => (i(), m(tt, {
            key: h,
            title: P(h),
            now: t.now,
            onOpen: (O) => z({ kind: "task", id: h })
          }, null, 8, ["title", "now", "onOpen"]))), 128))
        ])) : v("", !0),
        u.value.length ? (i(), b("section", pr, [
          _[4] || (_[4] = f("h2", null, "Holds up", -1)),
          (i(!0), b(T, null, L(u.value, (h) => (i(), m(tt, {
            key: h,
            title: P(h),
            now: t.now,
            onOpen: (O) => z({ kind: "task", id: h })
          }, null, 8, ["title", "now", "onOpen"]))), 128))
        ])) : v("", !0),
        d.value.length ? (i(), b("section", gr, [
          _[5] || (_[5] = f("h2", null, "Related", -1)),
          (i(!0), b(T, null, L(d.value, (h) => (i(), m(tt, {
            key: `${h.kind}:${h.id}`,
            title: P(h.id),
            tag: l(yt)(h.kind),
            now: t.now,
            onOpen: (O) => z({ kind: "task", id: h.id })
          }, null, 8, ["title", "tag", "now", "onOpen"]))), 128))
        ])) : v("", !0),
        a.value.children.length ? (i(), b("section", fr, [
          f("h2", null, [
            _[6] || (_[6] = D("Parts ", -1)),
            f("span", vr, y(a.value.children.length), 1)
          ]),
          (i(!0), b(T, null, L(a.value.children, (h) => (i(), m(tt, {
            key: h.id,
            title: h.title,
            at: h.updated_at,
            now: t.now,
            tag: l(yt)(h.status),
            severity: l(te)(h.status),
            detail: h.open_count ? `${h.open_count} open inside` : "",
            onOpen: (O) => z({ kind: "task", id: h.id })
          }, null, 8, ["title", "at", "now", "tag", "severity", "detail", "onOpen"]))), 128))
        ])) : v("", !0),
        f("section", hr, [
          _[7] || (_[7] = f("h2", null, "History", -1)),
          g.value.length ? v("", !0) : (i(), m(ft, {
            key: 0,
            icon: "tabler:notes",
            title: "Nothing recorded on this task yet"
          })),
          I(Ne, {
            entries: g.value,
            "task-title": t.taskTitle,
            "show-task": !1,
            now: t.now,
            onOpen: z
          }, null, 8, ["entries", "task-title", "now"])
        ])
      ], 64)) : a.value ? (i(), m(ft, {
        key: 3,
        icon: "tabler:file-unknown",
        title: "This task is no longer in the journal"
      })) : r.value ? (i(), b(T, { key: 4 }, [
        R.value || r.value.tags?.length ? (i(), b("div", mr, [
          R.value ? (i(), m(l(gt), {
            key: 0,
            value: R.value,
            severity: "secondary",
            class: "kx-tag-sm"
          }, null, 8, ["value"])) : v("", !0),
          (i(!0), b(T, null, L(r.value.tags || [], (h) => (i(), m(l(gt), {
            key: h,
            value: h,
            severity: "secondary",
            class: "kx-tag-sm"
          }, null, 8, ["value"]))), 128))
        ])) : v("", !0),
        C.value ? (i(), b("p", yr, y(C.value), 1)) : v("", !0)
      ], 64)) : v("", !0)
    ]));
  }
}), De = 3 * 86400;
function ne(t, e) {
  const n = Math.max(0, Math.floor(e - t)), o = n < 3600 ? "live" : n < De ? "recent" : "dormant";
  return { seconds: n, label: vt(t, e), tier: o };
}
const wr = /* @__PURE__ */ new Set([
  "done",
  "closed",
  "completed",
  "resolved",
  "retired",
  "canceled",
  "cancelled",
  "folded",
  "failed",
  "abandoned",
  "inconclusive",
  "rejected",
  "superseded"
]);
function Mt(t) {
  return wr.has(String(t || "").toLowerCase());
}
function $r(t) {
  const e = new Set(t.map((o) => o.id)), n = /* @__PURE__ */ new Map();
  for (const o of t) {
    const a = o.parent_task_id && o.parent_task_id !== o.id && e.has(o.parent_task_id) ? o.parent_task_id : "", r = n.get(a) || [];
    r.push(o), n.set(a, r);
  }
  return n;
}
const ke = /* @__PURE__ */ new WeakMap();
function Sr(t) {
  const e = ke.get(t);
  if (e) return e;
  const n = $r(t), o = { children: n, activity: Cr(t, n) };
  return ke.set(t, o), o;
}
function xr(t, e, n) {
  const o = [], a = [...e.get(t.id) || []];
  for (; a.length; ) {
    const r = a.shift();
    n.has(r.id) || (n.add(r.id), o.push(r), a.push(...e.get(r.id) || []));
  }
  return o;
}
function Cr(t, e) {
  const n = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set(), a = [], r = (c) => {
    for (a.push({ task: c, opened: !1 }); a.length; ) {
      const s = a.pop(), u = s.task;
      if (s.opened) {
        let d = u.updated_at;
        for (const g of e.get(u.id) || [])
          d = Math.max(d, n.get(g.id) ?? g.updated_at);
        n.set(u.id, d);
        continue;
      }
      if (!o.has(u.id)) {
        o.add(u.id), a.push({ task: u, opened: !0 });
        for (const d of e.get(u.id) || []) a.push({ task: d, opened: !1 });
      }
    }
  };
  for (const c of e.get("") || []) r(c);
  for (const c of t) o.has(c.id) || r(c);
  return n;
}
function jr(t, e) {
  const { children: n, activity: o } = Sr(t), a = new Map(t.map((s) => [s.id, s])), r = (s) => ne(o.get(s.id) ?? s.updated_at, e).tier === "dormant", c = [];
  for (const s of t) {
    if (!r(s)) continue;
    const u = s.parent_task_id && s.parent_task_id !== s.id ? a.get(s.parent_task_id) : void 0;
    if (u && r(u)) continue;
    const d = xr(s, n, /* @__PURE__ */ new Set([s.id])), g = o.get(s.id) ?? s.updated_at, p = {
      root: s,
      members: d,
      lastActivityAt: g,
      age: ne(g, e),
      openCount: 0,
      blockedCount: 0,
      doneCount: 0
    };
    for (const $ of [s, ...d]) {
      const C = String($.status || "").toLowerCase();
      Mt(C) ? p.doneCount += 1 : C === "blocked" ? p.blockedCount += 1 : p.openCount += 1;
    }
    c.push(p);
  }
  return c.sort((s, u) => s.lastActivityAt - u.lastActivityAt || s.root.title.localeCompare(u.root.title));
}
function Tr(t, e) {
  const n = new Map(t.map((r) => [r.id, r])), o = (r) => {
    let c = r;
    const s = /* @__PURE__ */ new Set();
    for (; c.parent_task_id && n.has(c.parent_task_id) && !s.has(c.id); )
      s.add(c.id), c = n.get(c.parent_task_id);
    return c;
  }, a = /* @__PURE__ */ new Map();
  for (const r of jr(t, e)) {
    if (!r.openCount && !r.blockedCount) continue;
    const c = o(r.root), s = a.get(c.id) || { root: c, tasks: 0, open: 0, lastActivityAt: 0 };
    s.tasks += r.members.length + 1, s.open += r.openCount + r.blockedCount, s.lastActivityAt = Math.max(s.lastActivityAt, r.lastActivityAt), a.set(c.id, s);
  }
  return [...a.values()].sort((r, c) => r.lastActivityAt - c.lastActivityAt);
}
const _r = {
  class: "jr-section",
  "aria-labelledby": "jr-quiet"
}, Ar = { class: "jr-block" }, Pr = /* @__PURE__ */ K({
  __name: "QuietList",
  props: {
    quiet: {},
    now: {}
  },
  emits: ["open", "close"],
  setup(t) {
    const e = Math.round(De / 86400);
    return (n, o) => (i(), b("section", _r, [
      I(Be, {
        id: "jr-quiet",
        title: "Gone quiet",
        description: `Open work nothing has touched for ${l(e)} days or more. Ask an agent to settle it after reading its history.`
      }, {
        actions: X(() => [
          f("button", {
            type: "button",
            class: "kx-iconbtn",
            "aria-label": "Close",
            title: "Close",
            onClick: o[0] || (o[0] = (a) => n.$emit("close"))
          }, [
            I(l(F), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ])
        ]),
        _: 1
      }, 8, ["description"]),
      f("div", Ar, [
        (i(!0), b(T, null, L(t.quiet, (a) => (i(), m(tt, {
          key: a.root.id,
          title: a.root.title,
          detail: `${a.open} open of ${a.tasks} tasks`,
          at: a.lastActivityAt,
          now: t.now,
          onOpen: (r) => n.$emit("open", { kind: "task", id: a.root.id })
        }, null, 8, ["title", "detail", "at", "now", "onOpen"]))), 128))
      ])
    ]));
  }
}), Ir = { class: "kx-search jr-search" }, we = /* @__PURE__ */ K({
  __name: "SearchBox",
  props: {
    modelValue: { required: !0 },
    modelModifiers: {}
  },
  emits: ["update:modelValue"],
  setup(t, { expose: e }) {
    const n = tn(t, "modelValue"), o = A(null);
    return e({ focus: () => o.value?.focus() }), (a, r) => (i(), b("div", Ir, [
      I(l(F), {
        icon: "tabler:search",
        class: "kx-search-ico",
        "aria-hidden": "true"
      }),
      oe(f("input", {
        ref_key: "input",
        ref: o,
        "onUpdate:modelValue": r[0] || (r[0] = (c) => n.value = c),
        class: "kx-search-input",
        type: "search",
        placeholder: "Find a task or fact",
        "aria-label": "Find a task or fact",
        onKeydown: r[1] || (r[1] = en((c) => n.value = "", ["esc"]))
      }, null, 544), [
        [nn, n.value]
      ]),
      n.value ? (i(), b("button", {
        key: 0,
        type: "button",
        class: "kx-search-clear",
        "aria-label": "Clear search",
        onClick: r[2] || (r[2] = (c) => n.value = "")
      }, [
        I(l(F), {
          icon: "tabler:x",
          "aria-hidden": "true"
        })
      ])) : v("", !0)
    ]));
  }
});
var zr = `
    .p-avatar {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: dt('avatar.width');
        height: dt('avatar.height');
        font-size: dt('avatar.font.size');
        background: dt('avatar.background');
        color: dt('avatar.color');
        border-radius: dt('avatar.border.radius');
    }

    .p-avatar-image {
        background: transparent;
    }

    .p-avatar-circle {
        border-radius: 50%;
    }

    .p-avatar-circle img {
        border-radius: 50%;
    }

    .p-avatar-icon {
        font-size: dt('avatar.icon.size');
        width: dt('avatar.icon.size');
        height: dt('avatar.icon.size');
    }

    .p-avatar img {
        width: 100%;
        height: 100%;
    }

    .p-avatar-lg {
        width: dt('avatar.lg.width');
        height: dt('avatar.lg.width');
        font-size: dt('avatar.lg.font.size');
    }

    .p-avatar-lg .p-avatar-icon {
        font-size: dt('avatar.lg.icon.size');
        width: dt('avatar.lg.icon.size');
        height: dt('avatar.lg.icon.size');
    }

    .p-avatar-xl {
        width: dt('avatar.xl.width');
        height: dt('avatar.xl.width');
        font-size: dt('avatar.xl.font.size');
    }

    .p-avatar-xl .p-avatar-icon {
        font-size: dt('avatar.xl.icon.size');
        width: dt('avatar.xl.icon.size');
        height: dt('avatar.xl.icon.size');
    }

    .p-avatar-group {
        display: flex;
        align-items: center;
    }

    .p-avatar-group .p-avatar + .p-avatar {
        margin-inline-start: dt('avatar.group.offset');
    }

    .p-avatar-group .p-avatar {
        border: 2px solid dt('avatar.group.border.color');
    }

    .p-avatar-group .p-avatar-lg + .p-avatar-lg {
        margin-inline-start: dt('avatar.lg.group.offset');
    }

    .p-avatar-group .p-avatar-xl + .p-avatar-xl {
        margin-inline-start: dt('avatar.xl.group.offset');
    }
`, Or = {
  root: function(e) {
    var n = e.props;
    return ["p-avatar p-component", {
      "p-avatar-image": n.image != null,
      "p-avatar-circle": n.shape === "circle",
      "p-avatar-lg": n.size === "large",
      "p-avatar-xl": n.size === "xlarge"
    }];
  },
  label: "p-avatar-label",
  icon: "p-avatar-icon"
}, Br = Tt.extend({
  name: "avatar",
  style: zr,
  classes: Or
}), qr = {
  name: "BaseAvatar",
  extends: _t,
  props: {
    label: {
      type: String,
      default: null
    },
    icon: {
      type: String,
      default: null
    },
    image: {
      type: String,
      default: null
    },
    size: {
      type: String,
      default: "normal"
    },
    shape: {
      type: String,
      default: "square"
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
  style: Br,
  provide: function() {
    return {
      $pcAvatar: this,
      $parentInstance: this
    };
  }
};
function jt(t) {
  "@babel/helpers - typeof";
  return jt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, jt(t);
}
function $e(t, e, n) {
  return (e = Mr(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Mr(t) {
  var e = Lr(t, "string");
  return jt(e) == "symbol" ? e : e + "";
}
function Lr(t, e) {
  if (jt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (jt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Fe = {
  name: "Avatar",
  extends: qr,
  inheritAttrs: !1,
  emits: ["error"],
  methods: {
    onError: function(e) {
      this.$emit("error", e);
    }
  },
  computed: {
    dataP: function() {
      return dt($e($e({}, this.shape, this.shape), this.size, this.size));
    }
  }
}, Er = ["aria-labelledby", "aria-label", "data-p"], Nr = ["data-p"], Dr = ["data-p"], Fr = ["src", "alt", "data-p"];
function Rr(t, e, n, o, a, r) {
  return i(), b("div", j({
    class: t.cx("root"),
    "aria-labelledby": t.ariaLabelledby,
    "aria-label": t.ariaLabel
  }, t.ptmi("root"), {
    "data-p": r.dataP
  }), [q(t.$slots, "default", {}, function() {
    return [t.label ? (i(), b("span", j({
      key: 0,
      class: t.cx("label")
    }, t.ptm("label"), {
      "data-p": r.dataP
    }), y(t.label), 17, Nr)) : t.$slots.icon ? (i(), m(At(t.$slots.icon), {
      key: 1,
      class: H(t.cx("icon"))
    }, null, 8, ["class"])) : t.icon ? (i(), b("span", j({
      key: 2,
      class: [t.cx("icon"), t.icon]
    }, t.ptm("icon"), {
      "data-p": r.dataP
    }), null, 16, Dr)) : t.image ? (i(), b("img", j({
      key: 3,
      src: t.image,
      alt: t.ariaLabel,
      onError: e[0] || (e[0] = function() {
        return r.onError && r.onError.apply(r, arguments);
      })
    }, t.ptm("image"), {
      "data-p": r.dataP
    }), null, 16, Fr)) : v("", !0)];
  })], 16, Er);
}
Fe.render = Rr;
const Ur = { class: "jr-list" }, Vr = {
  key: 0,
  class: "jr-list-empty"
}, Wr = {
  key: 1,
  class: "jr-list-empty"
}, Hr = {
  key: 2,
  class: "jr-list-empty"
}, Kr = {
  key: 3,
  class: "jr-list-empty"
}, Gr = { class: "kx-settings-rail-group" }, Jr = {
  key: 0,
  class: "jr-count"
}, Yr = { class: "kx-settings-rail-group" }, Qr = { class: "jr-count" }, Zr = { class: "kx-settings-rail-group" }, Xr = { class: "jr-count" }, ta = { class: "jr-row-main" }, ea = { class: "jr-row-line" }, na = ["title"], oa = { class: "jr-row-time" }, ra = { class: "jr-row-line" }, aa = ["title"], sa = ["aria-current"], ia = ["title"], Se = /* @__PURE__ */ K({
  __name: "WorkList",
  props: {
    needs: {},
    working: {},
    query: {},
    matchedTasks: {},
    matchedFacts: {},
    searching: { type: Boolean },
    searchError: {},
    agents: {},
    agentTasks: {},
    quietCount: {},
    quietOpen: { type: Boolean },
    selected: {},
    taskTitle: { type: Function },
    now: {}
  },
  emits: ["open", "quiet"],
  setup(t, { emit: e }) {
    const n = t, o = e;
    function a(d) {
      return n.agentTasks.get(d.id) || "";
    }
    function r(d) {
      return n.taskTitle(a(d)) || d.headline || d.purpose;
    }
    function c(d) {
      const g = a(d);
      g && o("open", { kind: "task", id: g });
    }
    const s = {
      blocked: { label: "Blocked", severity: "danger" },
      blocker: { label: "Blocker", severity: "danger" },
      question: { label: "Question", severity: "warn" },
      stalled: { label: "Stopped", severity: "warn" }
    };
    function u(d) {
      return n.selected?.kind === d.kind && n.selected.id === d.id;
    }
    return (d, g) => (i(), b("div", Ur, [
      t.query.trim() ? (i(), b(T, { key: 0 }, [
        g[1] || (g[1] = f("div", { class: "kx-settings-rail-group" }, "Tasks", -1)),
        t.matchedTasks.length ? v("", !0) : (i(), b("p", Vr, "No task matches.")),
        (i(!0), b(T, null, L(t.matchedTasks, (p) => (i(), m(tt, {
          key: `t:${p.id}`,
          title: p.title,
          detail: t.taskTitle(p.parent_task_id),
          at: p.updated_at,
          now: t.now,
          tag: l(yt)(p.status),
          severity: l(te)(p.status),
          active: u({ kind: "task", id: p.id }),
          onOpen: ($) => d.$emit("open", { kind: "task", id: p.id })
        }, null, 8, ["title", "detail", "at", "now", "tag", "severity", "active", "onOpen"]))), 128)),
        g[2] || (g[2] = f("div", { class: "kx-settings-rail-group" }, "Facts", -1)),
        t.searching ? (i(), b("p", Wr, "Searching…")) : t.searchError ? (i(), b("p", Hr, y(t.searchError), 1)) : t.matchedFacts.length ? v("", !0) : (i(), b("p", Kr, "No fact matches.")),
        (i(!0), b(T, null, L(t.matchedFacts, (p) => (i(), m(tt, {
          key: `f:${p.id}`,
          title: l(de)(p, t.taskTitle),
          detail: t.taskTitle(p.task_id),
          at: p.ts,
          now: t.now,
          tag: l(Et)(p.event_type),
          severity: l(ie)(p.event_type),
          active: u({ kind: "fact", id: p.id }),
          onOpen: ($) => d.$emit("open", { kind: "fact", id: p.id })
        }, null, 8, ["title", "detail", "at", "now", "tag", "severity", "active", "onOpen"]))), 128))
      ], 64)) : (i(), b(T, { key: 1 }, [
        f("div", Gr, [
          g[3] || (g[3] = D("Needs you ", -1)),
          t.needs.length ? (i(), b("span", Jr, y(t.needs.length), 1)) : v("", !0)
        ]),
        t.needs.length ? v("", !0) : (i(), m(ft, {
          key: 0,
          icon: "tabler:circle-check",
          title: "Nothing needs you right now"
        })),
        (i(!0), b(T, null, L(t.needs, (p) => (i(), m(tt, {
          key: `${p.ref.kind}:${p.ref.id}`,
          title: p.title,
          detail: p.detail,
          at: p.at,
          now: t.now,
          tag: s[p.reason].label,
          severity: s[p.reason].severity,
          active: u(p.ref),
          onOpen: ($) => d.$emit("open", p.ref)
        }, null, 8, ["title", "detail", "at", "now", "tag", "severity", "active", "onOpen"]))), 128)),
        t.working.length ? (i(), b(T, { key: 1 }, [
          f("div", Yr, [
            g[4] || (g[4] = D("In progress ", -1)),
            f("span", Qr, y(t.working.length), 1)
          ]),
          (i(!0), b(T, null, L(t.working, (p) => (i(), m(tt, {
            key: `${p.ref.kind}:${p.ref.id}`,
            title: p.title,
            detail: p.detail,
            at: p.at,
            now: t.now,
            active: u(p.ref),
            onOpen: ($) => d.$emit("open", p.ref)
          }, null, 8, ["title", "detail", "at", "now", "active", "onOpen"]))), 128))
        ], 64)) : v("", !0),
        t.agents.length ? (i(), b(T, { key: 2 }, [
          f("div", Zr, [
            g[5] || (g[5] = D("Agents now ", -1)),
            f("span", Xr, y(t.agents.length), 1)
          ]),
          (i(!0), b(T, null, L(t.agents, (p) => (i(), m(At(a(p) ? "button" : "div"), {
            key: p.id,
            type: a(p) ? "button" : void 0,
            class: "jr-row jr-agent",
            onClick: ($) => c(p)
          }, {
            default: X(() => [
              I(l(Fe), {
                label: p.initials,
                shape: "circle",
                class: H(["jr-avatar", { working: p.working }])
              }, null, 8, ["label", "class"]),
              f("span", ta, [
                f("span", ea, [
                  f("span", {
                    class: "jr-row-title",
                    title: p.label
                  }, y(p.label), 9, na),
                  f("time", oa, y(l(vt)(p.lastActivityAt, t.now)), 1)
                ]),
                f("span", ra, [
                  f("span", {
                    class: "jr-row-detail",
                    title: r(p)
                  }, y(r(p)), 9, aa)
                ])
              ])
            ]),
            _: 2
          }, 1032, ["type", "onClick"]))), 128))
        ], 64)) : v("", !0),
        t.quietCount ? (i(), b("button", {
          key: 3,
          type: "button",
          class: "jr-row jr-quiet",
          "aria-current": t.quietOpen ? "true" : void 0,
          onClick: g[0] || (g[0] = (p) => d.$emit("quiet"))
        }, [
          I(l(F), {
            icon: "tabler:moon",
            "aria-hidden": "true"
          }),
          f("span", {
            class: "jr-row-title",
            title: `${t.quietCount} gone quiet`
          }, y(t.quietCount) + " gone quiet", 9, ia),
          I(l(F), {
            icon: "tabler:chevron-right",
            "aria-hidden": "true"
          })
        ], 8, sa)) : v("", !0)
      ], 64))
    ]));
  }
});
class Rt extends Error {
  constructor() {
    super("This journal was deleted or is no longer shared with you."), this.name = "JournalGoneError";
  }
}
function la(t) {
  const e = t, n = e?.response?.status ?? e?.status;
  return typeof n == "number" ? n : void 0;
}
function Lt(t) {
  if (t instanceof Rt) return !0;
  const e = la(t);
  return e === 404 || e === 403;
}
function Gt(t) {
  const e = new URLSearchParams();
  for (const [o, a] of Object.entries(t)) a !== void 0 && a !== "" && e.set(o, String(a));
  const n = e.toString();
  return n ? `?${n}` : "";
}
function mt(t, e) {
  return Lt(t) ? new Rt() : new Error(da(t, e));
}
function da(t, e) {
  const n = t, o = n?.response?.data?.error ?? n?.data?.error;
  return typeof o == "string" && o ? o : typeof n?.message == "string" && n.message && !/status code|request failed/i.test(n.message) ? n.message : e;
}
const ua = 200;
class ca {
  constructor(e) {
    this.journalId = e;
  }
  base() {
    return `/api/v1/workspace/journals/${this.journalId}`;
  }
  /** Counts, the newest facts, agent positions, open spans and live editing sessions. */
  async state() {
    try {
      const e = Gt({ limit: ua, cursor_limit: 200, span_limit: 200, task_limit: 1, graph_limit: 1, artifact_limit: 1 }), { data: n } = await pt.get(`${this.base()}${e}`);
      if (!n.success) throw new Error(n.error || "failed to read the journal");
      return n.journal;
    } catch (e) {
      throw mt(e, "Couldn’t read this journal.");
    }
  }
  /**
   * The whole task tree, flattened. The state read carries one page of tasks,
   * so counts and searches are taken over the tree read instead.
   */
  async tasks(e = 5e3, n = 6) {
    try {
      const { data: o } = await pt.get(`${this.base()}/tree${Gt({ depth: n, limit: e })}`);
      if (!o.success) throw new Error(o.error || "failed to read the task tree");
      const a = [], r = (c, s) => {
        for (const u of c || []) {
          const { children: d, ...g } = u;
          a.push({ ...g, parent_task_id: g.parent_task_id || s }), d?.length && r(d, g.id);
        }
      };
      return r(o.tree?.children || []), { tasks: a, bounded: a.length >= e };
    } catch (o) {
      throw mt(o, "Couldn’t read this journal’s work.");
    }
  }
  /** One task with its parents, children, dependencies and the facts recorded on it. */
  async branch(e, n = 100) {
    try {
      const { data: o } = await pt.get(`${this.base()}/branch${Gt({ task_id: e, fact_limit: n })}`);
      if (!o.success) throw new Error(o.error || "failed to read the task");
      return o.branch;
    } catch (o) {
      throw mt(o, "Couldn’t open this task.");
    }
  }
  async event(e) {
    try {
      const { data: n } = await pt.get(`${this.base()}/events/${encodeURIComponent(e)}`);
      if (!n.success) throw new Error(n.error || "failed to read the fact");
      return n.event;
    } catch (n) {
      throw mt(n, "Couldn’t open this fact.");
    }
  }
  /** Facts across the whole journal that match by text or, when available, by meaning. */
  async recall(e, n = 30) {
    try {
      const { data: o } = await pt.post(`${this.base()}/search`, { query: e, limit: n });
      if (!o.success) throw new Error(o.error || "search failed");
      return o.events || [];
    } catch (o) {
      throw mt(o, "Couldn’t search this journal.");
    }
  }
  async health() {
    try {
      const { data: e } = await pt.get(`${this.base()}/health`);
      return e.success ? e.health || {} : { status: "unknown" };
    } catch (e) {
      if (Lt(e)) throw new Rt();
      return { status: "unknown" };
    }
  }
}
const ba = { blocker: "blocker", question: "question" }, xe = { blocked: 0, blocker: 1, question: 2, stalled: 3 };
function pa(t) {
  return t.event_type.replace(/^.*:/, "").toLowerCase();
}
function ga(t, e) {
  return String(t.effective_state || t.lifecycle || "active").toLowerCase() === "active" && !t.superseded_by_event_id && !e.has(t.id);
}
function fa(t, e, n, o) {
  const a = new Map(t.map((d) => [d.id, d])), r = new Set(e.map((d) => d.supersedes_event_id || "").filter(Boolean)), c = [], s = /* @__PURE__ */ new Set(), u = (d) => {
    const g = d?.parent_task_id ? a.get(d.parent_task_id) : void 0;
    return g ? g.title : "";
  };
  for (const d of t)
    d.status === "blocked" && (s.add(d.id), c.push({ ref: { kind: "task", id: d.id }, reason: "blocked", title: d.title, detail: u(d), at: d.updated_at }));
  for (const d of e) {
    const g = ba[pa(d)], p = (d.title || d.body || "").trim();
    if (!g || !p || !ga(d, r)) continue;
    const $ = d.task_id ? a.get(d.task_id) : void 0;
    $ && Mt($.status) || c.push({
      ref: { kind: "fact", id: d.id },
      reason: g,
      title: p.split(`
`)[0],
      detail: $?.title || Nt(d.actor_id || "").label,
      at: d.ts
    });
  }
  for (const d of n.resumable) {
    if (s.has(d.task_id)) continue;
    const g = d.task_updated_at || a.get(d.task_id)?.updated_at || 0;
    ne(g, o).tier !== "live" && (s.add(d.task_id), c.push({ ref: { kind: "task", id: d.task_id }, reason: "stalled", title: d.task_title || a.get(d.task_id)?.title || ae, detail: u(a.get(d.task_id)), at: g }));
  }
  return c.sort((d, g) => xe[d.reason] - xe[g.reason] || g.at - d.at);
}
function va(t, e, n) {
  const o = new Set(e.filter((r) => r.ref.kind === "task").map((r) => r.ref.id)), a = /* @__PURE__ */ new Map();
  for (const r of t.leases)
    o.has(r.task_id) || a.has(r.task_id) || a.set(r.task_id, {
      ref: { kind: "task", id: r.task_id },
      title: r.task_title || n(r.task_id) || ae,
      detail: `${Nt(r.agent_id).label} · ${r.capability === "WRITE" ? "editing" : "planning"}`,
      at: r.issued_at
    });
  return [...a.values()].sort((r, c) => c.at - r.at);
}
function ha(t, e, n) {
  const o = /* @__PURE__ */ new Map();
  for (const a of [...t].sort((r, c) => c.ts - r.ts || c.seq - r.seq)) {
    const r = $o(a.ts, n), c = o.get(r) || [];
    c.push({ ...a, fresh: e !== null && a.seq > e }), o.set(r, c);
  }
  return [...o.entries()].map(([a, r]) => ({ day: a, entries: Ee(r, a) }));
}
function ma(t) {
  return t.reduce((e, n) => e + n.entries.filter((o) => o.fresh).length, 0);
}
function ya(t, e, n = 20) {
  const o = e.toLowerCase().split(/\s+/).filter(Boolean);
  return o.length ? t.filter((a) => {
    const r = `${a.title} ${a.description || ""}`.toLowerCase();
    return o.every((c) => r.includes(c));
  }).sort((a, r) => Number(Mt(a.status)) - Number(Mt(r.status)) || r.updated_at - a.updated_at).slice(0, n) : [];
}
const Jt = {
  now: 0,
  leases: [],
  resumable: [],
  counts: { active: 0, write: 0, planning: 0, resumable: 0 },
  limit: 100,
  has_more: !1
};
function Re(t) {
  return `chestor.journal.seen:${t}`;
}
function ka(t) {
  try {
    const e = Number(localStorage.getItem(Re(t)));
    return Number.isFinite(e) && e > 0 ? e : null;
  } catch {
    return null;
  }
}
function wa(t, e) {
  try {
    e > 0 && localStorage.setItem(Re(t), String(e));
  } catch {
  }
}
function Yt(t, e) {
  return t instanceof Error ? t.message : e;
}
function $a(t) {
  const e = x(() => new ca(t.value)), n = lt([]), o = A(!1), a = lt([]), r = A(!1), c = lt(Jt), s = lt([]), u = lt([]), d = A({ status: "unknown" }), g = A(!0), p = A(!1), $ = A(""), C = A(!1), R = A(null), P = A(Math.floor(Date.now() / 1e3)), z = A(""), U = lt([]), k = A(!1), _ = A(""), h = A(null), O = A([]), G = lt(null), et = A(!1), M = A("");
  let ut, ct, nt, J = 0, E = 0, Y = 0;
  const Pt = x(() => fa(n.value, a.value, c.value, P.value)), It = x(() => new Map(n.value.map((w) => [w.id, w])));
  function zt(w) {
    return w && It.value.get(w)?.title || "";
  }
  const Ot = x(() => va(c.value, Pt.value, zt)), rt = x(() => ha(a.value, R.value, P.value)), Ut = x(() => ma(rt.value)), at = x(() => No(s.value, u.value, P.value)), st = x(() => Do(at.value)), Vt = x(() => {
    const w = new Map(a.value.map((S) => [S.id, S.task_id]));
    return new Map(at.value.map((S) => [S.id, Fo(S, w)]));
  }), ot = x(() => Tr(n.value, P.value)), Bt = x(() => ya(n.value, z.value));
  async function ht(w) {
    const [S, W, it] = await Promise.all([e.value.state(), e.value.tasks(), e.value.health()]);
    w === Y && (n.value = W.tasks, o.value = W.bounded, a.value = S.events || [], r.value = S.event_page?.has_more === !0, c.value = S.work_control || Jt, s.value = S.cursors?.items || [], u.value = S.spans?.items || [], d.value = it, p.value || (R.value = ka(t.value)), wa(t.value, S.stats?.last_seq || 0), p.value = !0);
  }
  async function bt() {
    const w = ++Y;
    if (!t.value) {
      $.value = "Journal entry id is required.", g.value = !1;
      return;
    }
    g.value = !0;
    try {
      await ht(w), w === Y && ($.value = "");
    } catch (S) {
      w === Y && (Lt(S) ? B() : $.value = Yt(S, "Couldn’t read this journal."));
    } finally {
      w === Y && (g.value = !1);
    }
  }
  async function V() {
    if (C.value || !t.value || g.value) return;
    const w = ++Y;
    try {
      await ht(w), w === Y && h.value?.kind === "task" && await Wt(h.value, !0);
    } catch (S) {
      Lt(S) && B();
    }
  }
  function B() {
    C.value = !0, $.value = new Rt().message, nt && (clearInterval(nt), nt = void 0);
  }
  let Q = [];
  function Ue(w) {
    return Q.find((S) => S.id === w);
  }
  function ue() {
    Q = [...a.value, ...U.value, ...G.value?.kind === "task" ? G.value.branch.facts : []];
  }
  async function Wt(w, S = !1) {
    const W = ++E;
    S || (et.value = !0, M.value = "");
    try {
      let it;
      if (w.kind === "task" ? it = { kind: "task", branch: await e.value.branch(w.id) } : it = { kind: "fact", event: Ue(w.id) || await e.value.event(w.id) }, W !== E) return;
      G.value = it, M.value = "";
    } catch (it) {
      W === E && !S && (M.value = Yt(it, "Couldn’t open this item."));
    } finally {
      W === E && (et.value = !1);
    }
  }
  function Ve(w, S = !1) {
    O.value = S && h.value ? [...O.value, h.value] : [], ue(), h.value = w, G.value = null, Wt(w);
  }
  function We() {
    const w = O.value[O.value.length - 1];
    w && (O.value = O.value.slice(0, -1), ue(), h.value = w, G.value = null, Wt(w));
  }
  function ce() {
    E++, O.value = [], h.value = null, G.value = null, M.value = "", et.value = !1;
  }
  async function He() {
    const w = z.value.trim(), S = ++J;
    if (!w) {
      U.value = [], k.value = !1, _.value = "";
      return;
    }
    k.value = !0;
    try {
      const W = await e.value.recall(w);
      if (S !== J) return;
      U.value = W.filter(le), _.value = "";
    } catch (W) {
      S === J && (U.value = [], _.value = Yt(W, "Search failed."));
    } finally {
      S === J && (k.value = !1);
    }
  }
  return Ht(z, () => {
    J++, clearTimeout(ut), ut = setTimeout(He, 300);
  }), Ht(t, () => {
    p.value = !1, C.value = !1, n.value = [], a.value = [], c.value = Jt, u.value = [], s.value = [], U.value = [], Q = [], J++, z.value = "", _.value = "", k.value = !1, ce(), bt();
  }), Ae(() => {
    Ht(t, (w, S, W) => {
      w && W(rn(`kickside.thread.${w}.projection.chestor.journal:state`, () => {
        V();
      }));
    }, { immediate: !0 }), nt = setInterval(V, 15e3), ct = setInterval(() => {
      P.value = Math.floor(Date.now() / 1e3);
    }, 3e4);
  }), Pe(() => {
    clearTimeout(ut), nt && clearInterval(nt), ct && clearInterval(ct), Y++, J++, E++;
  }), {
    tasks: n,
    tasksBounded: o,
    events: a,
    eventsHasMore: r,
    health: d,
    loading: g,
    loaded: p,
    error: $,
    gone: C,
    clock: P,
    seenSeq: R,
    needs: Pt,
    working: Ot,
    days: rt,
    fresh: Ut,
    agents: st,
    agentTasks: Vt,
    quiet: ot,
    taskById: It,
    taskTitle: zt,
    query: z,
    matchedTasks: Bt,
    matchedFacts: U,
    searching: k,
    searchError: _,
    selected: h,
    trail: O,
    detail: G,
    detailLoading: et,
    detailError: M,
    load: bt,
    refresh: V,
    open: Ve,
    back: We,
    close: ce
  };
}
const Sa = {
  key: 0,
  class: "kx-loading kx-loading-centered"
}, xa = { class: "kx-loading-inner" }, Ca = {
  key: 2,
  class: "kx-shell jr-shell"
}, ja = { class: "jr-rail-search" }, Ta = { class: "kx-main" }, _a = { class: "kx-main-scroll" }, Aa = { class: "jr-reader" }, Pa = 760, Ia = /* @__PURE__ */ K({
  __name: "JournalApp",
  setup(t) {
    const e = Ge(), n = x(() => e.value?.entryId || ""), o = A(null), a = A(Number.POSITIVE_INFINITY), r = x(() => (e.value?.mode || "preview") === "preview" || a.value < Pa), c = $a(n), {
      loading: s,
      loaded: u,
      error: d,
      health: g,
      clock: p,
      seenSeq: $,
      eventsHasMore: C,
      tasksBounded: R,
      needs: P,
      working: z,
      days: U,
      fresh: k,
      agents: _,
      agentTasks: h,
      quiet: O,
      taskById: G,
      taskTitle: et,
      query: M,
      matchedTasks: ut,
      matchedFacts: ct,
      searching: nt,
      searchError: J,
      selected: E,
      trail: Y,
      detail: Pt,
      detailLoading: It,
      detailError: zt,
      load: Ot,
      open: rt,
      back: Ut,
      close: at
    } = c;
    Je(Ot);
    const st = A(null), Vt = x(() => g.value.status === "degraded"), ot = A(!1);
    function Bt() {
      ot.value = E.value ? !0 : !ot.value, at();
    }
    function ht(V) {
      const B = V.composedPath()[0];
      B && ["INPUT", "TEXTAREA"].includes(B.tagName) || (V.key === "/" ? st.value ? (V.preventDefault(), st.value.focus()) : r.value && (E.value || ot.value) && (V.preventDefault(), at(), ot.value = !1, on(() => st.value?.focus())) : V.key === "Escape" && E.value && at());
    }
    let bt;
    return Ae(() => {
      window.addEventListener("keydown", ht), !(typeof ResizeObserver > "u" || !o.value) && (bt = new ResizeObserver((V) => {
        a.value = V[0]?.contentRect.width || a.value;
      }), bt.observe(o.value));
    }), Pe(() => {
      window.removeEventListener("keydown", ht), bt?.disconnect();
    }), (V, B) => (i(), b("div", {
      ref_key: "root",
      ref: o,
      class: H(["jr", { compact: r.value }])
    }, [
      !l(u) && l(s) ? (i(), b("div", Sa, [
        f("div", xa, [
          I(l(F), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          B[4] || (B[4] = D("Opening the journal…", -1))
        ])
      ])) : l(u) ? (i(), b("div", Ca, [
        r.value ? v("", !0) : (i(), m(lo, {
          key: 0,
          title: "Journal"
        }, {
          toolbar: X(() => [
            f("div", ja, [
              I(we, {
                ref_key: "searchBox",
                ref: st,
                modelValue: l(M),
                "onUpdate:modelValue": B[0] || (B[0] = (Q) => be(M) ? M.value = Q : null)
              }, null, 8, ["modelValue"])
            ])
          ]),
          default: X(() => [
            I(Se, {
              needs: l(P),
              working: l(z),
              query: l(M),
              "matched-tasks": l(ut),
              "matched-facts": l(ct),
              searching: l(nt),
              "search-error": l(J),
              agents: l(_).now,
              "agent-tasks": l(h),
              "quiet-count": l(O).length,
              "quiet-open": ot.value && !l(E),
              selected: l(E),
              "task-title": l(et),
              now: l(p),
              onOpen: l(rt),
              onQuiet: Bt
            }, null, 8, ["needs", "working", "query", "matched-tasks", "matched-facts", "searching", "search-error", "agents", "agent-tasks", "quiet-count", "quiet-open", "selected", "task-title", "now", "onOpen"])
          ]),
          _: 1
        })),
        f("main", Ta, [
          f("div", _a, [
            f("div", Aa, [
              l(d) ? (i(), m(l(qt), {
                key: 0,
                severity: "error",
                closable: !1
              }, {
                default: X(() => [
                  D(y(l(d)), 1)
                ]),
                _: 1
              })) : v("", !0),
              Vt.value ? (i(), m(l(qt), {
                key: 1,
                severity: "warn",
                closable: !1
              }, {
                default: X(() => [
                  D(" This journal is behind on processing new facts" + y(l(g).reasons?.length ? `: ${l(g).reasons.join(", ")}` : "") + ". What you see may be out of date. ", 1)
                ]),
                _: 1
              })) : v("", !0),
              l(R) ? (i(), m(l(qt), {
                key: 2,
                severity: "secondary",
                closable: !1
              }, {
                default: X(() => [
                  D(" This journal holds more tasks than the page reads at once; search and counts cover the first " + y(l(G).size.toLocaleString()) + ". ", 1)
                ]),
                _: 1
              })) : v("", !0),
              l(E) ? (i(), m(kr, {
                key: 3,
                detail: l(Pt),
                loading: l(It),
                error: l(zt),
                "can-back": l(Y).length > 0,
                compact: r.value,
                "task-title": l(et),
                now: l(p),
                onOpen: B[1] || (B[1] = (Q) => l(rt)(Q, !0)),
                onBack: l(Ut),
                onClose: l(at)
              }, null, 8, ["detail", "loading", "error", "can-back", "compact", "task-title", "now", "onBack", "onClose"])) : ot.value ? (i(), m(Pr, {
                key: 4,
                quiet: l(O),
                now: l(p),
                onOpen: l(rt),
                onClose: B[2] || (B[2] = (Q) => ot.value = !1)
              }, null, 8, ["quiet", "now", "onOpen"])) : (i(), b(T, { key: 5 }, [
                r.value ? (i(), b(T, { key: 0 }, [
                  I(we, {
                    ref_key: "searchBox",
                    ref: st,
                    modelValue: l(M),
                    "onUpdate:modelValue": B[3] || (B[3] = (Q) => be(M) ? M.value = Q : null)
                  }, null, 8, ["modelValue"]),
                  I(Se, {
                    needs: l(P),
                    working: l(z),
                    query: l(M),
                    "matched-tasks": l(ut),
                    "matched-facts": l(ct),
                    searching: l(nt),
                    "search-error": l(J),
                    agents: l(_).now,
                    "agent-tasks": l(h),
                    "quiet-count": l(O).length,
                    "quiet-open": !1,
                    selected: l(E),
                    "task-title": l(et),
                    now: l(p),
                    onOpen: l(rt),
                    onQuiet: Bt
                  }, null, 8, ["needs", "working", "query", "matched-tasks", "matched-facts", "searching", "search-error", "agents", "agent-tasks", "quiet-count", "selected", "task-title", "now", "onOpen"])
                ], 64)) : v("", !0),
                !r.value || !l(M).trim() ? (i(), m(tr, {
                  key: 1,
                  days: l(U),
                  fresh: l(k),
                  visited: l($) !== null,
                  "more-history": l(C),
                  "task-title": l(et),
                  now: l(p),
                  onOpen: l(rt)
                }, null, 8, ["days", "fresh", "visited", "more-history", "task-title", "now", "onOpen"])) : v("", !0)
              ], 64))
            ])
          ])
        ])
      ])) : (i(), m(ft, {
        key: 1,
        icon: "tabler:alert-triangle",
        title: "Journal is unavailable",
        hint: l(d),
        cta: "Try again",
        "cta-icon": "tabler:refresh",
        onCta: l(Ot)
      }, null, 8, ["hint", "onCta"]))
    ], 2));
  }
}), Ma = {
  rootComponent: Ia,
  plugins: [Ye]
};
export {
  Ma as mountConfig
};
//# sourceMappingURL=lazy-mount-BgXuzDt9.js.map
