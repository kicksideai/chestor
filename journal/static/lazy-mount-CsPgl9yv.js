import { s as Ce, B as jt, R as je, a as Tt, f as dt, b as Te, c as Ke, u as Ge, d as Je, P as Ye } from "./wc-runtime-2ob_4l37.js";
import { openBlock as s, createElementBlock as p, mergeProps as C, createElementVNode as g, resolveComponent as Yt, resolveDirective as _e, createBlock as y, Transition as Qe, withCtx as X, renderSlot as q, normalizeClass as H, resolveDynamicComponent as _t, createCommentVNode as f, withDirectives as ne, createTextVNode as D, toDisplayString as h, defineComponent as K, createVNode as I, unref as d, createSlots as Ze, useId as Xe, ref as A, Fragment as j, renderList as L, computed as x, useModel as tn, withKeys as en, vModelText as nn, shallowRef as lt, watch as Ht, onMounted as Ae, onBeforeUnmount as Pe, isRef as ce, nextTick as on } from "vue";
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
    if (typeof t == "string") return Qt(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Qt(t, e) : void 0;
  }
}
function dn(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function un(t) {
  if (Array.isArray(t)) return Qt(t);
}
function Qt(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, o = Array(e); n < e; n++) o[n] = t[n];
  return o;
}
function cn(t, e, n, o, a, r) {
  return s(), p("svg", C({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), an(e[0] || (e[0] = [g("path", {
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
}, gn = jt.extend({
  name: "message",
  style: bn,
  classes: pn
}), fn = {
  name: "BaseMessage",
  extends: Tt,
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
function yt(t) {
  "@babel/helpers - typeof";
  return yt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, yt(t);
}
function be(t, e, n) {
  return (e = vn(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function vn(t) {
  var e = hn(t, "string");
  return yt(e) == "symbol" ? e : e + "";
}
function hn(t, e) {
  if (yt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (yt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Bt = {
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
      return dt(be(be({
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
function kt(t) {
  "@babel/helpers - typeof";
  return kt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, kt(t);
}
function pe(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    e && (o = o.filter(function(a) {
      return Object.getOwnPropertyDescriptor(t, a).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function ge(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? pe(Object(n), !0).forEach(function(o) {
      mn(t, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : pe(Object(n)).forEach(function(o) {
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
  return kt(e) == "symbol" ? e : e + "";
}
function kn(t, e) {
  if (kt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (kt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var wn = ["data-p"], $n = ["data-p"], xn = ["data-p"], Sn = ["aria-label", "data-p"], Cn = ["data-p"];
function jn(t, e, n, o, a, r) {
  var u = Yt("TimesIcon"), i = _e("ripple");
  return s(), y(Qe, C({
    name: "p-message",
    appear: ""
  }, t.ptmi("transition")), {
    default: X(function() {
      return [a.visible ? (s(), p("div", C({
        key: 0,
        class: t.cx("root"),
        role: "alert",
        "aria-live": "assertive",
        "aria-atomic": "true",
        "data-p": r.dataP
      }, t.ptm("root")), [g("div", C({
        class: t.cx("contentWrapper")
      }, t.ptm("contentWrapper")), [t.$slots.container ? q(t.$slots, "container", {
        key: 0,
        closeCallback: r.close
      }) : (s(), p("div", C({
        key: 1,
        class: t.cx("content"),
        "data-p": r.dataP
      }, t.ptm("content")), [q(t.$slots, "icon", {
        class: H(t.cx("icon"))
      }, function() {
        return [(s(), y(_t(t.icon ? "span" : null), C({
          class: [t.cx("icon"), t.icon],
          "data-p": r.dataP
        }, t.ptm("icon")), null, 16, ["class", "data-p"]))];
      }), t.$slots.default ? (s(), p("div", C({
        key: 0,
        class: t.cx("text"),
        "data-p": r.dataP
      }, t.ptm("text")), [q(t.$slots, "default")], 16, xn)) : f("", !0), t.closable ? ne((s(), p("button", C({
        key: 1,
        class: t.cx("closeButton"),
        "aria-label": r.closeAriaLabel,
        type: "button",
        onClick: e[0] || (e[0] = function(l) {
          return r.close(l);
        }),
        "data-p": r.dataP
      }, ge(ge({}, t.closeButtonProps), t.ptm("closeButton"))), [q(t.$slots, "closeicon", {}, function() {
        return [t.closeIcon ? (s(), p("i", C({
          key: 0,
          class: [t.cx("closeIcon"), t.closeIcon],
          "data-p": r.dataP
        }, t.ptm("closeIcon")), null, 16, Cn)) : (s(), y(u, C({
          key: 1,
          class: [t.cx("closeIcon"), t.closeIcon],
          "data-p": r.dataP
        }, t.ptm("closeIcon")), null, 16, ["class", "data-p"]))];
      })], 16, Sn)), [[i]]) : f("", !0)], 16, $n))], 16)], 16, wn)) : f("", !0)];
    }),
    _: 3
  }, 16);
}
Bt.render = jn;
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
    if (typeof t == "string") return Zt(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Zt(t, e) : void 0;
  }
}
function Pn(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function In(t) {
  if (Array.isArray(t)) return Zt(t);
}
function Zt(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, o = Array(e); n < e; n++) o[n] = t[n];
  return o;
}
function zn(t, e, n, o, a, r) {
  return s(), p("svg", C({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), Tn(e[0] || (e[0] = [g("path", {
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
}, qn = jt.extend({
  name: "badge",
  style: On,
  classes: Bn
}), Mn = {
  name: "BaseBadge",
  extends: Tt,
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
function wt(t) {
  "@babel/helpers - typeof";
  return wt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, wt(t);
}
function fe(t, e, n) {
  return (e = Ln(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Ln(t) {
  var e = En(t, "string");
  return wt(e) == "symbol" ? e : e + "";
}
function En(t, e) {
  if (wt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (wt(o) != "object") return o;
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
      return dt(fe(fe({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, Nn = ["data-p"];
function Dn(t, e, n, o, a, r) {
  return s(), p("span", C({
    class: t.cx("root"),
    "data-p": r.dataP
  }, t.ptmi("root")), [q(t.$slots, "default", {}, function() {
    return [D(h(t.value), 1)];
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
function $t(t) {
  "@babel/helpers - typeof";
  return $t = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, $t(t);
}
function Z(t, e, n) {
  return (e = Rn(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Rn(t) {
  var e = Un(t, "string");
  return $t(e) == "symbol" ? e : e + "";
}
function Un(t, e) {
  if ($t(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if ($t(o) != "object") return o;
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
}, Wn = jt.extend({
  name: "button",
  style: Fn,
  classes: Vn
}), Hn = {
  name: "BaseButton",
  extends: Tt,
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
var oe = {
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
      return C(this.asAttrs, this.a11yAttrs, this.getPTOptions("root"));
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
  var u = Yt("SpinnerIcon"), i = Yt("Badge"), l = _e("ripple");
  return t.asChild ? q(t.$slots, "default", {
    key: 1,
    class: H(t.cx("root")),
    a11yAttrs: r.a11yAttrs
  }) : ne((s(), y(_t(t.as), C({
    key: 0,
    class: t.cx("root"),
    "data-p": r.dataP
  }, r.attrs), {
    default: X(function() {
      return [q(t.$slots, "default", {}, function() {
        return [t.loading ? q(t.$slots, "loadingicon", C({
          key: 0,
          class: [t.cx("loadingIcon"), t.cx("icon")]
        }, t.ptm("loadingIcon")), function() {
          return [t.loadingIcon ? (s(), p("span", C({
            key: 0,
            class: [t.cx("loadingIcon"), t.cx("icon"), t.loadingIcon]
          }, t.ptm("loadingIcon")), null, 16)) : (s(), y(u, C({
            key: 1,
            class: [t.cx("loadingIcon"), t.cx("icon")],
            spin: ""
          }, t.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : q(t.$slots, "icon", C({
          key: 1,
          class: [t.cx("icon")]
        }, t.ptm("icon")), function() {
          return [t.icon ? (s(), p("span", C({
            key: 0,
            class: [t.cx("icon"), t.icon, t.iconClass],
            "data-p": r.dataIconP
          }, t.ptm("icon")), null, 16, Jn)) : f("", !0)];
        }), t.label ? (s(), p("span", C({
          key: 2,
          class: t.cx("label")
        }, t.ptm("label"), {
          "data-p": r.dataLabelP
        }), h(t.label), 17, Yn)) : f("", !0), t.badge ? (s(), y(i, {
          key: 3,
          value: t.badge,
          class: H(t.badgeClass),
          severity: t.badgeSeverity,
          unstyled: t.unstyled,
          pt: t.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : f("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[l]]);
}
oe.render = Qn;
const Zn = { class: "kx-empty" }, Xn = { class: "kx-empty-ico" }, to = { class: "kx-empty-title" }, eo = {
  key: 0,
  class: "kx-empty-sub"
}, qt = /* @__PURE__ */ K({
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
    return (e, n) => (s(), p("div", Zn, [
      g("div", Xn, [
        I(d(F), {
          icon: t.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      g("div", to, h(t.title), 1),
      t.hint || e.$slots.hint ? (s(), p("p", eo, [
        q(e.$slots, "hint", {}, () => [
          D(h(t.hint), 1)
        ])
      ])) : f("", !0),
      t.cta ? (s(), y(d(oe), {
        key: 1,
        label: t.cta,
        onClick: n[0] || (n[0] = (o) => e.$emit("cta"))
      }, Ze({ _: 2 }, [
        t.ctaIcon ? {
          name: "icon",
          fn: X(({ class: o }) => [
            I(d(F), {
              icon: t.ctaIcon,
              class: H(o),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : f("", !0)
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
    return (n, o) => (s(), p("aside", {
      class: H(["kx-rail", { "kx-settings-list-rail": t.settings }]),
      "aria-labelledby": d(e)
    }, [
      g("div", oo, [
        g("span", {
          id: d(e),
          class: "kx-railhead-title"
        }, [
          D(h(t.title), 1),
          t.count !== void 0 ? (s(), p("b", ao, h(t.count), 1)) : f("", !0)
        ], 8, ro),
        g("div", so, [
          q(n.$slots, "actions")
        ])
      ]),
      q(n.$slots, "toolbar"),
      g("div", io, [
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
    return (e, n) => (s(), p("header", uo, [
      g("div", co, [
        g("h1", null, h(t.title), 1),
        g("p", null, h(t.description), 1)
      ]),
      e.$slots.actions ? (s(), p("div", bo, [
        q(e.$slots, "actions")
      ])) : f("", !0)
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
}, fo = jt.extend({
  name: "tag",
  style: po,
  classes: go
}), vo = {
  name: "BaseTag",
  extends: Tt,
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
function St(t) {
  "@babel/helpers - typeof";
  return St = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, St(t);
}
function ho(t, e, n) {
  return (e = mo(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function mo(t) {
  var e = yo(t, "string");
  return St(e) == "symbol" ? e : e + "";
}
function yo(t, e) {
  if (St(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (St(o) != "object") return o;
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
  return s(), p("span", C({
    class: t.cx("root"),
    "data-p": r.dataP
  }, t.ptmi("root")), [t.$slots.icon ? (s(), y(_t(t.$slots.icon), C({
    key: 0,
    class: t.cx("icon")
  }, t.ptm("icon")), null, 16, ["class"])) : t.icon ? (s(), p("span", C({
    key: 1,
    class: [t.cx("icon"), t.icon]
  }, t.ptm("icon")), null, 16)) : f("", !0), t.value != null || t.$slots.default ? q(t.$slots, "default", {
    key: 2
  }, function() {
    return [g("span", C({
      class: t.cx("label")
    }, t.ptm("label")), h(t.value), 17)];
  }) : f("", !0)], 16, ko);
}
gt.render = wo;
const re = "Task not loaded";
function ft(t, e) {
  if (!t) return "";
  const n = Math.max(0, Math.floor(e - t));
  return n < 60 ? "just now" : n < 3600 ? `${Math.floor(n / 60)}m ago` : n < 86400 ? `${Math.floor(n / 3600)}h ago` : `${Math.floor(n / 86400)}d ago`;
}
function ae(t) {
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
function mt(t) {
  return qe(t) || "Open";
}
function Xt(t) {
  const e = String(t || "").toLowerCase();
  return e === "blocked" ? "danger" : e === "in_progress" ? "info" : ["done", "closed", "completed", "resolved"].includes(e) ? "success" : "secondary";
}
function se(t) {
  const e = t.replace(/^.*:/, "").toLowerCase();
  return e === "blocker" || e === "risk" ? "danger" : e === "question" || e === "handoff" ? "warn" : e === "decision" || e === "milestone" ? "success" : "secondary";
}
const xo = ["aria-current"], So = { class: "jr-row-main" }, Co = { class: "jr-row-line" }, jo = { class: "jr-row-title" }, To = ["title"], _o = {
  key: 0,
  class: "jr-row-line"
}, Ao = {
  key: 1,
  class: "jr-row-detail"
}, tt = /* @__PURE__ */ K({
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
    return (e, n) => (s(), p("button", {
      type: "button",
      class: H(["jr-row", { fresh: t.fresh }]),
      "aria-current": t.active ? "true" : void 0,
      onClick: n[0] || (n[0] = (o) => e.$emit("open"))
    }, [
      g("span", So, [
        g("span", Co, [
          g("span", jo, h(t.title), 1),
          t.at ? (s(), p("time", {
            key: 0,
            class: "jr-row-time",
            title: d(ae)(t.at)
          }, h(d(ft)(t.at, t.now)), 9, To)) : f("", !0)
        ]),
        t.detail || t.tag ? (s(), p("span", _o, [
          t.tag ? (s(), y(d(gt), {
            key: 0,
            value: t.tag,
            severity: t.severity || "secondary",
            class: "kx-tag-sm"
          }, null, 8, ["value", "severity"])) : f("", !0),
          t.detail ? (s(), p("span", Ao, h(t.detail), 1)) : f("", !0)
        ])) : f("", !0)
      ])
    ], 10, xo));
  }
}), ve = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i, he = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
function Po(t) {
  let e = 2166136261;
  for (let n = 0; n < t.length; n++)
    e ^= t.charCodeAt(n), e = Math.imul(e, 16777619) >>> 0;
  return he[e % 26] + he[(e >>> 8) % 26];
}
function Io(t) {
  const e = t.split(/\s+/).filter(Boolean);
  return e.length ? e.length === 1 ? e[0].slice(0, 2).toUpperCase() : (e[0][0] + e[1][0]).toUpperCase() : "??";
}
function Nt(t) {
  const e = (t || "").trim(), n = (e.replace(/[^a-z0-9]/gi, "").slice(-6) || "unknown").toUpperCase(), o = e.replace(ve, " ").replace(/[-_.:/]+/g, " ").replace(/\s+/g, " ").trim(), a = !o || ve.test(e), r = o.length > 24 ? `${o.slice(0, 23)}…` : o, u = r ? r.charAt(0).toUpperCase() + r.slice(1) : "";
  return {
    label: u ? a ? `${u} ${n}` : u : `Agent ${n}`,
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
  function r(i, l) {
    const c = [(i || "").trim(), l ? `cursor:${l.trim()}` : ""].filter(Boolean), b = qo(i, l) || `cursor:${o.size}`, w = [...new Set(c.map((P) => a.get(P)).filter(Boolean))], T = w[0] || b, S = o.get(T) || Lo(T);
    o.set(T, S);
    for (const P of w.slice(1)) {
      const z = o.get(P);
      z && (Eo(S, z), o.delete(P));
      for (const [U, m] of a) m === P && a.set(U, T);
    }
    for (const P of c) a.set(P, T);
    S.agentId = S.agentId || (i || "").trim(), S.cursorId = S.cursorId || (l || "").trim(), S.id = S.agentId || (S.cursorId ? `cursor:${S.cursorId}` : T);
    const R = Nt(S.agentId || S.cursorId);
    return S.label = R.label, S.initials = R.initials, S;
  }
  for (const i of t) {
    const l = r(i.agent_id, i.cursor_id);
    l.origin = i.origin || l.origin, l.lastActivityAt = Math.max(l.lastActivityAt, i.updated_at), l.lastSeenSeq = Math.max(l.lastSeenSeq, i.last_seen_seq || 0), l.purpose = i.purpose || i.checkpoint?.headline || l.purpose, l.headline = i.last_touch?.title || l.headline, i.last_touch && i.last_touch.seq > (l.lastTouch?.seq || 0) && (l.lastTouch = i.last_touch);
  }
  for (const i of [...e].sort((l, c) => l.last_activity_at - c.last_activity_at)) {
    const l = r(i.agent_id, i.cursor_id);
    l.origin = i.origin || l.origin, l.lastActivityAt = Math.max(l.lastActivityAt, i.last_activity_at, i.ended_at || 0), l.lastSeenSeq = Math.max(l.lastSeenSeq, i.last_seq || 0), l.factCount += i.fact_count || 0, i.state === "open" && (l.openSpans += 1), l.purpose = i.working_on?.text || l.purpose, l.headline = i.last_fact?.title || l.headline;
    const c = i.working_on?.task_id || i.task_id || i.last_fact?.task_id;
    c && (l.spanTask = { id: c, at: i.last_activity_at });
  }
  const u = [...o.values()];
  for (const i of u)
    i.working = i.openSpans > 0, i.liveness = Bo(i.lastActivityAt, n), i.purpose = i.purpose || i.headline || Mo(i.origin);
  return u.sort((i, l) => l.lastActivityAt - i.lastActivityAt || i.label.localeCompare(l.label));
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
function ie(t) {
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
    const [o, a] = t.linked_task_ids || [], r = Uo(String(t.metadata?.relation || "")), u = e(o), i = e(a);
    return !u || !i ? n === "task.linked" ? "Two tasks were linked" : "Two tasks were unlinked" : n === "task.linked" ? `${u} now ${r} ${i}` : `${u} no longer ${r} ${i}`;
  }
  return Me[n] || Et(t.event_type);
}
function le(t, e) {
  return ie(t) ? (t.title || t.body || "").trim().split(`
`)[0] : Le(t, e);
}
function me(t) {
  const e = /* @__PURE__ */ new Map();
  let n = !1;
  for (const a of t) {
    const r = Dt(a);
    if (r === "task.closed") {
      n = !0;
      continue;
    }
    const u = Ft(r) ? "link" : r === "task.updated" || r === "task.transitioned" ? "update" : "other change";
    e.set(u, (e.get(u) || 0) + 1);
  }
  const o = ["update", "link", "other change"].filter((a) => e.get(a)).map((a) => `${e.get(a)} ${a}${e.get(a) === 1 ? "" : "s"}`);
  return n && o.push("closed"), o.join(", ");
}
function te(t) {
  return t.actor_id ? Nt(t.actor_id).label : "";
}
function Ee(t, e) {
  const n = [], o = /* @__PURE__ */ new Map();
  for (const a of t) {
    const r = a.fresh === !0;
    if (ie(a)) {
      n.push({ kind: "fact", key: a.id, event: a, fresh: r, at: a.ts });
      continue;
    }
    const u = Ro(a), i = o.get(u);
    if (i) {
      i.events.push(a), i.fresh = i.fresh || r, i.at = Math.max(i.at, a.ts);
      continue;
    }
    const l = { kind: "changes", key: `${e}:${u}`, taskId: u, events: [a], fresh: r, at: a.ts };
    o.set(u, l), n.push(l);
  }
  return n;
}
const Vo = ["aria-expanded", "onClick"], Wo = { class: "jr-row-main" }, Ho = { class: "jr-row-line" }, Ko = { class: "jr-row-detail" }, Go = { class: "jr-fold-task" }, Jo = ["title"], Yo = {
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
    function o(u) {
      const i = new Set(n.value);
      i.has(u) ? i.delete(u) : i.add(u), n.value = i;
    }
    function a(u) {
      return [te(u.event), e.showTask ? e.taskTitle(u.event.task_id) : ""].filter(Boolean).join(" · ");
    }
    function r(u) {
      return e.showTask ? e.taskTitle(u.taskId) || "Other updates" : me(u.events);
    }
    return (u, i) => (s(!0), p(j, null, L(t.entries, (l) => (s(), p(j, {
      key: l.key
    }, [
      l.kind === "fact" ? (s(), y(tt, {
        key: 0,
        title: d(le)(l.event, t.taskTitle),
        detail: a(l),
        at: l.at,
        now: t.now,
        tag: d(Et)(l.event.event_type),
        severity: d(se)(l.event.event_type),
        fresh: l.fresh,
        onOpen: (c) => u.$emit("open", { kind: "fact", id: l.event.id })
      }, null, 8, ["title", "detail", "at", "now", "tag", "severity", "fresh", "onOpen"])) : (s(), p("div", {
        key: 1,
        class: H(["jr-fold", { open: n.value.has(l.key) }])
      }, [
        g("button", {
          type: "button",
          class: H(["jr-row jr-fold-head", { fresh: l.fresh }]),
          "aria-expanded": n.value.has(l.key),
          onClick: (c) => o(l.key)
        }, [
          I(d(F), {
            icon: "tabler:chevron-right",
            class: "jr-fold-chev",
            "aria-hidden": "true"
          }),
          g("span", Wo, [
            g("span", Ho, [
              g("span", Ko, [
                t.showTask ? (s(), p(j, { key: 0 }, [
                  g("span", Go, h(r(l)), 1),
                  D(" · " + h(d(me)(l.events)), 1)
                ], 64)) : (s(), p(j, { key: 1 }, [
                  D(h(r(l)), 1)
                ], 64))
              ]),
              g("time", {
                class: "jr-row-time",
                title: d(ae)(l.at)
              }, h(d(ft)(l.at, t.now)), 9, Jo)
            ])
          ])
        ], 10, Vo),
        n.value.has(l.key) ? (s(), p("ul", Yo, [
          (s(!0), p(j, null, L(l.events, (c) => (s(), p("li", {
            key: c.id
          }, [
            g("span", null, h(d(Le)(c, t.taskTitle)), 1),
            g("small", null, h([d(te)(c), d(ft)(c.ts, t.now)].filter(Boolean).join(" · ")), 1)
          ]))), 128)),
          t.showTask && l.taskId && t.taskTitle(l.taskId) ? (s(), p("li", Qo, [
            g("button", {
              type: "button",
              class: "jr-link",
              onClick: (c) => u.$emit("open", { kind: "task", id: l.taskId })
            }, "Open " + h(t.taskTitle(l.taskId)), 9, Zo)
          ])) : f("", !0)
        ])) : f("", !0)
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
    const e = t, n = A(ye), o = x(() => e.days.reduce((i, l) => i + l.entries.length, 0)), a = x(() => {
      let i = n.value;
      return e.days.flatMap((l) => {
        const c = i;
        i -= l.entries.length;
        const b = l.entries.filter((w, T) => T < c || w.fresh);
        return b.length ? [{ day: l.day, entries: b }] : [];
      });
    }), r = x(() => a.value.reduce((i, l) => i + l.entries.length, 0) < o.value), u = x(() => o.value ? e.visited ? e.fresh ? `${e.fresh >= o.value && e.moreHistory ? `More than ${e.fresh}` : String(e.fresh)} new since your last visit.` : "Nothing new since your last visit." : "The latest facts recorded in this journal." : "Facts agents and people record appear here.");
    return (i, l) => (s(), p("section", Xo, [
      I(Be, {
        id: "jr-changes",
        title: "What changed",
        description: u.value
      }, null, 8, ["description"]),
      o.value ? f("", !0) : (s(), y(qt, {
        key: 0,
        icon: "tabler:notes",
        title: "No facts yet",
        hint: "When an agent or a person records a fact in this journal, it shows up here."
      })),
      (s(!0), p(j, null, L(a.value, (c) => (s(), p("div", {
        key: c.day,
        class: "jr-block"
      }, [
        g("h2", null, h(c.day), 1),
        I(Ne, {
          entries: c.entries,
          "task-title": t.taskTitle,
          "show-task": "",
          now: t.now,
          onOpen: l[0] || (l[0] = (b) => i.$emit("open", b))
        }, null, 8, ["entries", "task-title", "now"])
      ]))), 128)),
      r.value ? (s(), y(d(oe), {
        key: 1,
        class: "jr-more",
        label: "Show older",
        severity: "secondary",
        text: "",
        size: "small",
        onClick: l[1] || (l[1] = (c) => n.value += ye)
      })) : f("", !0)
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
  class: "jr-list-empty"
}, yr = {
  key: 0,
  class: "jr-tags"
}, kr = {
  key: 1,
  class: "jr-body"
}, wr = /* @__PURE__ */ K({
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
    const n = t, o = e, a = x(() => n.detail?.kind === "task" ? n.detail.branch : null), r = x(() => n.detail?.kind === "fact" ? n.detail.event : null), u = x(() => a.value?.task || null), i = x(() => (a.value?.deps?.incoming || []).filter((m) => m.kind === "blocks").map((m) => m.from_task_id)), l = x(() => (a.value?.deps?.outgoing || []).filter((m) => m.kind === "blocks").map((m) => m.to_task_id)), c = x(() => [
      ...(a.value?.deps?.outgoing || []).filter((m) => m.kind !== "blocks").map((m) => ({ id: m.to_task_id, kind: m.kind })),
      ...(a.value?.deps?.incoming || []).filter((m) => m.kind !== "blocks").map((m) => ({ id: m.from_task_id, kind: m.kind }))
    ]), b = x(() => Ee(a.value?.facts || [], "history")), w = x(() => u.value?.title || (r.value ? le(r.value, n.taskTitle) : "")), T = x(() => u.value?.description || u.value?.digest || ""), S = x(() => {
      const m = (r.value?.body || "").trim();
      return m && m !== w.value ? m : "";
    }), R = x(() => {
      const m = String(r.value?.effective_state || r.value?.lifecycle || "active").toLowerCase();
      return m === "active" ? "" : mt(m);
    });
    function P(m) {
      return n.taskTitle(m) || re;
    }
    function z(m) {
      o("open", m);
    }
    function U() {
      n.canBack ? o("back") : o("close");
    }
    return (m, _) => (s(), p("article", er, [
      g("header", nr, [
        t.compact || t.canBack ? (s(), p("button", {
          key: 0,
          type: "button",
          class: "kx-iconbtn",
          "aria-label": "Back",
          title: "Back",
          onClick: U
        }, [
          I(d(F), {
            icon: "tabler:arrow-left",
            "aria-hidden": "true"
          })
        ])) : f("", !0),
        g("div", or, [
          a.value && a.value.ancestors.length ? (s(), p("nav", rr, [
            (s(!0), p(j, null, L(a.value.ancestors, (v, O) => (s(), p(j, {
              key: v.id
            }, [
              O ? (s(), y(d(F), {
                key: 0,
                icon: "tabler:chevron-right",
                "aria-hidden": "true"
              })) : f("", !0),
              g("button", {
                type: "button",
                onClick: (G) => z({ kind: "task", id: v.id })
              }, h(v.title), 9, ar)
            ], 64))), 128))
          ])) : r.value?.task_id ? (s(), p("nav", sr, [
            g("button", {
              type: "button",
              onClick: _[0] || (_[0] = (v) => z({ kind: "task", id: r.value.task_id }))
            }, h(P(r.value.task_id)), 1)
          ])) : f("", !0),
          g("div", ir, [
            g("h1", null, h(t.loading && !t.detail ? "Opening…" : w.value), 1),
            u.value ? (s(), y(d(gt), {
              key: 0,
              value: d(mt)(u.value.status),
              severity: d(Xt)(u.value.status),
              class: "kx-tag-sm"
            }, null, 8, ["value", "severity"])) : r.value ? (s(), y(d(gt), {
              key: 1,
              value: d(Et)(r.value.event_type),
              severity: d(se)(r.value.event_type),
              class: "kx-tag-sm"
            }, null, 8, ["value", "severity"])) : f("", !0)
          ]),
          r.value ? (s(), p("p", lr, h([d(te)(r.value), d(ae)(r.value.ts)].filter(Boolean).join(" · ")), 1)) : u.value ? (s(), p("p", dr, "Updated " + h(d(ft)(u.value.updated_at, t.now)), 1)) : f("", !0)
        ]),
        t.compact ? f("", !0) : (s(), p("button", {
          key: 1,
          type: "button",
          class: "kx-iconbtn",
          "aria-label": "Close",
          title: "Close",
          onClick: _[1] || (_[1] = (v) => o("close"))
        }, [
          I(d(F), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ]))
      ]),
      t.error ? (s(), y(qt, {
        key: 0,
        icon: "tabler:alert-triangle",
        title: "This item could not be opened",
        hint: t.error
      }, null, 8, ["hint"])) : t.loading && !t.detail ? (s(), p("div", ur, [
        I(d(F), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        _[2] || (_[2] = D(" Loading…", -1))
      ])) : a.value && u.value ? (s(), p(j, { key: 2 }, [
        T.value ? (s(), p("p", cr, h(T.value), 1)) : f("", !0),
        i.value.length ? (s(), p("section", br, [
          _[3] || (_[3] = g("h2", null, "Waiting on", -1)),
          (s(!0), p(j, null, L(i.value, (v) => (s(), y(tt, {
            key: v,
            title: P(v),
            now: t.now,
            onOpen: (O) => z({ kind: "task", id: v })
          }, null, 8, ["title", "now", "onOpen"]))), 128))
        ])) : f("", !0),
        l.value.length ? (s(), p("section", pr, [
          _[4] || (_[4] = g("h2", null, "Holds up", -1)),
          (s(!0), p(j, null, L(l.value, (v) => (s(), y(tt, {
            key: v,
            title: P(v),
            now: t.now,
            onOpen: (O) => z({ kind: "task", id: v })
          }, null, 8, ["title", "now", "onOpen"]))), 128))
        ])) : f("", !0),
        c.value.length ? (s(), p("section", gr, [
          _[5] || (_[5] = g("h2", null, "Related", -1)),
          (s(!0), p(j, null, L(c.value, (v) => (s(), y(tt, {
            key: `${v.kind}:${v.id}`,
            title: P(v.id),
            tag: d(mt)(v.kind),
            now: t.now,
            onOpen: (O) => z({ kind: "task", id: v.id })
          }, null, 8, ["title", "tag", "now", "onOpen"]))), 128))
        ])) : f("", !0),
        a.value.children.length ? (s(), p("section", fr, [
          g("h2", null, [
            _[6] || (_[6] = D("Parts ", -1)),
            g("span", vr, h(a.value.children.length), 1)
          ]),
          (s(!0), p(j, null, L(a.value.children, (v) => (s(), y(tt, {
            key: v.id,
            title: v.title,
            at: v.updated_at,
            now: t.now,
            tag: d(mt)(v.status),
            severity: d(Xt)(v.status),
            detail: v.open_count ? `${v.open_count} open inside` : "",
            onOpen: (O) => z({ kind: "task", id: v.id })
          }, null, 8, ["title", "at", "now", "tag", "severity", "detail", "onOpen"]))), 128))
        ])) : f("", !0),
        g("section", hr, [
          _[7] || (_[7] = g("h2", null, "History", -1)),
          b.value.length ? f("", !0) : (s(), p("p", mr, "Nothing has been recorded on this task yet.")),
          I(Ne, {
            entries: b.value,
            "task-title": t.taskTitle,
            "show-task": !1,
            now: t.now,
            onOpen: z
          }, null, 8, ["entries", "task-title", "now"])
        ])
      ], 64)) : a.value ? (s(), y(qt, {
        key: 3,
        icon: "tabler:file-unknown",
        title: "This task is no longer in the journal"
      })) : r.value ? (s(), p(j, { key: 4 }, [
        R.value || r.value.tags?.length ? (s(), p("div", yr, [
          R.value ? (s(), y(d(gt), {
            key: 0,
            value: R.value,
            severity: "secondary",
            class: "kx-tag-sm"
          }, null, 8, ["value"])) : f("", !0),
          (s(!0), p(j, null, L(r.value.tags || [], (v) => (s(), y(d(gt), {
            key: v,
            value: v,
            severity: "secondary",
            class: "kx-tag-sm"
          }, null, 8, ["value"]))), 128))
        ])) : f("", !0),
        S.value ? (s(), p("p", kr, h(S.value), 1)) : f("", !0)
      ], 64)) : f("", !0)
    ]));
  }
}), De = 3 * 86400;
function ee(t, e) {
  const n = Math.max(0, Math.floor(e - t)), o = n < 3600 ? "live" : n < De ? "recent" : "dormant";
  return { seconds: n, label: ft(t, e), tier: o };
}
const $r = /* @__PURE__ */ new Set([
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
  return $r.has(String(t || "").toLowerCase());
}
function xr(t) {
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
  const n = xr(t), o = { children: n, activity: jr(t, n) };
  return ke.set(t, o), o;
}
function Cr(t, e, n) {
  const o = [], a = [...e.get(t.id) || []];
  for (; a.length; ) {
    const r = a.shift();
    n.has(r.id) || (n.add(r.id), o.push(r), a.push(...e.get(r.id) || []));
  }
  return o;
}
function jr(t, e) {
  const n = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set(), a = [], r = (u) => {
    for (a.push({ task: u, opened: !1 }); a.length; ) {
      const i = a.pop(), l = i.task;
      if (i.opened) {
        let c = l.updated_at;
        for (const b of e.get(l.id) || [])
          c = Math.max(c, n.get(b.id) ?? b.updated_at);
        n.set(l.id, c);
        continue;
      }
      if (!o.has(l.id)) {
        o.add(l.id), a.push({ task: l, opened: !0 });
        for (const c of e.get(l.id) || []) a.push({ task: c, opened: !1 });
      }
    }
  };
  for (const u of e.get("") || []) r(u);
  for (const u of t) o.has(u.id) || r(u);
  return n;
}
function Tr(t, e) {
  const { children: n, activity: o } = Sr(t), a = new Map(t.map((i) => [i.id, i])), r = (i) => ee(o.get(i.id) ?? i.updated_at, e).tier === "dormant", u = [];
  for (const i of t) {
    if (!r(i)) continue;
    const l = i.parent_task_id && i.parent_task_id !== i.id ? a.get(i.parent_task_id) : void 0;
    if (l && r(l)) continue;
    const c = Cr(i, n, /* @__PURE__ */ new Set([i.id])), b = o.get(i.id) ?? i.updated_at, w = {
      root: i,
      members: c,
      lastActivityAt: b,
      age: ee(b, e),
      openCount: 0,
      blockedCount: 0,
      doneCount: 0
    };
    for (const T of [i, ...c]) {
      const S = String(T.status || "").toLowerCase();
      Mt(S) ? w.doneCount += 1 : S === "blocked" ? w.blockedCount += 1 : w.openCount += 1;
    }
    u.push(w);
  }
  return u.sort((i, l) => i.lastActivityAt - l.lastActivityAt || i.root.title.localeCompare(l.root.title));
}
function _r(t, e) {
  const n = new Map(t.map((r) => [r.id, r])), o = (r) => {
    let u = r;
    const i = /* @__PURE__ */ new Set();
    for (; u.parent_task_id && n.has(u.parent_task_id) && !i.has(u.id); )
      i.add(u.id), u = n.get(u.parent_task_id);
    return u;
  }, a = /* @__PURE__ */ new Map();
  for (const r of Tr(t, e)) {
    if (!r.openCount && !r.blockedCount) continue;
    const u = o(r.root), i = a.get(u.id) || { root: u, tasks: 0, open: 0, lastActivityAt: 0 };
    i.tasks += r.members.length + 1, i.open += r.openCount + r.blockedCount, i.lastActivityAt = Math.max(i.lastActivityAt, r.lastActivityAt), a.set(u.id, i);
  }
  return [...a.values()].sort((r, u) => r.lastActivityAt - u.lastActivityAt);
}
const Ar = {
  class: "jr-section",
  "aria-labelledby": "jr-quiet"
}, Pr = /* @__PURE__ */ K({
  __name: "QuietList",
  props: {
    quiet: {},
    now: {}
  },
  emits: ["open", "close"],
  setup(t) {
    const e = Math.round(De / 86400);
    return (n, o) => (s(), p("section", Ar, [
      I(Be, {
        id: "jr-quiet",
        title: "Gone quiet",
        description: `Open work nothing has touched for ${d(e)} days or more. Ask an agent to settle it after reading its history.`
      }, {
        actions: X(() => [
          g("button", {
            type: "button",
            class: "kx-iconbtn",
            "aria-label": "Close",
            title: "Close",
            onClick: o[0] || (o[0] = (a) => n.$emit("close"))
          }, [
            I(d(F), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ])
        ]),
        _: 1
      }, 8, ["description"]),
      (s(!0), p(j, null, L(t.quiet, (a) => (s(), y(tt, {
        key: a.root.id,
        title: a.root.title,
        detail: `${a.open} open of ${a.tasks} tasks`,
        at: a.lastActivityAt,
        now: t.now,
        onOpen: (r) => n.$emit("open", { kind: "task", id: a.root.id })
      }, null, 8, ["title", "detail", "at", "now", "onOpen"]))), 128))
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
    return e({ focus: () => o.value?.focus() }), (a, r) => (s(), p("div", Ir, [
      I(d(F), {
        icon: "tabler:search",
        class: "kx-search-ico",
        "aria-hidden": "true"
      }),
      ne(g("input", {
        ref_key: "input",
        ref: o,
        "onUpdate:modelValue": r[0] || (r[0] = (u) => n.value = u),
        class: "kx-search-input",
        type: "search",
        placeholder: "Find a task or fact",
        "aria-label": "Find a task or fact",
        onKeydown: r[1] || (r[1] = en((u) => n.value = "", ["esc"]))
      }, null, 544), [
        [nn, n.value]
      ]),
      n.value ? (s(), p("button", {
        key: 0,
        type: "button",
        class: "kx-search-clear",
        "aria-label": "Clear search",
        onClick: r[2] || (r[2] = (u) => n.value = "")
      }, [
        I(d(F), {
          icon: "tabler:x",
          "aria-hidden": "true"
        })
      ])) : f("", !0)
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
}, Br = jt.extend({
  name: "avatar",
  style: zr,
  classes: Or
}), qr = {
  name: "BaseAvatar",
  extends: Tt,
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
function Ct(t) {
  "@babel/helpers - typeof";
  return Ct = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Ct(t);
}
function $e(t, e, n) {
  return (e = Mr(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Mr(t) {
  var e = Lr(t, "string");
  return Ct(e) == "symbol" ? e : e + "";
}
function Lr(t, e) {
  if (Ct(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Ct(o) != "object") return o;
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
  return s(), p("div", C({
    class: t.cx("root"),
    "aria-labelledby": t.ariaLabelledby,
    "aria-label": t.ariaLabel
  }, t.ptmi("root"), {
    "data-p": r.dataP
  }), [q(t.$slots, "default", {}, function() {
    return [t.label ? (s(), p("span", C({
      key: 0,
      class: t.cx("label")
    }, t.ptm("label"), {
      "data-p": r.dataP
    }), h(t.label), 17, Nr)) : t.$slots.icon ? (s(), y(_t(t.$slots.icon), {
      key: 1,
      class: H(t.cx("icon"))
    }, null, 8, ["class"])) : t.icon ? (s(), p("span", C({
      key: 2,
      class: [t.cx("icon"), t.icon]
    }, t.ptm("icon"), {
      "data-p": r.dataP
    }), null, 16, Dr)) : t.image ? (s(), p("img", C({
      key: 3,
      src: t.image,
      alt: t.ariaLabel,
      onError: e[0] || (e[0] = function() {
        return r.onError && r.onError.apply(r, arguments);
      })
    }, t.ptm("image"), {
      "data-p": r.dataP
    }), null, 16, Fr)) : f("", !0)];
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
  class: "kx-count"
}, Yr = {
  key: 0,
  class: "jr-list-empty"
}, Qr = { class: "kx-settings-rail-group" }, Zr = { class: "kx-count" }, Xr = { class: "kx-settings-rail-group" }, ta = { class: "kx-count" }, ea = { class: "jr-row-main" }, na = { class: "jr-row-line" }, oa = { class: "jr-row-title" }, ra = { class: "jr-row-time" }, aa = { class: "jr-row-line" }, sa = { class: "jr-row-detail" }, ia = ["aria-current"], la = { class: "jr-row-title" }, xe = /* @__PURE__ */ K({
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
    function a(l) {
      return n.agentTasks.get(l.id) || "";
    }
    function r(l) {
      const c = a(l);
      c && o("open", { kind: "task", id: c });
    }
    const u = {
      blocked: { label: "Blocked", severity: "danger" },
      blocker: { label: "Blocker", severity: "danger" },
      question: { label: "Question", severity: "warn" },
      stalled: { label: "Stopped", severity: "warn" }
    };
    function i(l) {
      return n.selected?.kind === l.kind && n.selected.id === l.id;
    }
    return (l, c) => (s(), p("div", Ur, [
      t.query.trim() ? (s(), p(j, { key: 0 }, [
        c[1] || (c[1] = g("div", { class: "kx-settings-rail-group" }, "Tasks", -1)),
        t.matchedTasks.length ? f("", !0) : (s(), p("p", Vr, "No task matches.")),
        (s(!0), p(j, null, L(t.matchedTasks, (b) => (s(), y(tt, {
          key: `t:${b.id}`,
          title: b.title,
          detail: t.taskTitle(b.parent_task_id),
          at: b.updated_at,
          now: t.now,
          tag: d(mt)(b.status),
          severity: d(Xt)(b.status),
          active: i({ kind: "task", id: b.id }),
          onOpen: (w) => l.$emit("open", { kind: "task", id: b.id })
        }, null, 8, ["title", "detail", "at", "now", "tag", "severity", "active", "onOpen"]))), 128)),
        c[2] || (c[2] = g("div", { class: "kx-settings-rail-group" }, "Facts", -1)),
        t.searching ? (s(), p("p", Wr, "Searching…")) : t.searchError ? (s(), p("p", Hr, h(t.searchError), 1)) : t.matchedFacts.length ? f("", !0) : (s(), p("p", Kr, "No fact matches.")),
        (s(!0), p(j, null, L(t.matchedFacts, (b) => (s(), y(tt, {
          key: `f:${b.id}`,
          title: d(le)(b, t.taskTitle),
          detail: t.taskTitle(b.task_id),
          at: b.ts,
          now: t.now,
          tag: d(Et)(b.event_type),
          severity: d(se)(b.event_type),
          active: i({ kind: "fact", id: b.id }),
          onOpen: (w) => l.$emit("open", { kind: "fact", id: b.id })
        }, null, 8, ["title", "detail", "at", "now", "tag", "severity", "active", "onOpen"]))), 128))
      ], 64)) : (s(), p(j, { key: 1 }, [
        g("div", Gr, [
          c[3] || (c[3] = D("Needs you ", -1)),
          t.needs.length ? (s(), p("span", Jr, h(t.needs.length), 1)) : f("", !0)
        ]),
        t.needs.length ? f("", !0) : (s(), p("p", Yr, "Nothing needs you right now.")),
        (s(!0), p(j, null, L(t.needs, (b) => (s(), y(tt, {
          key: `${b.ref.kind}:${b.ref.id}`,
          title: b.title,
          detail: b.detail,
          at: b.at,
          now: t.now,
          tag: u[b.reason].label,
          severity: u[b.reason].severity,
          active: i(b.ref),
          onOpen: (w) => l.$emit("open", b.ref)
        }, null, 8, ["title", "detail", "at", "now", "tag", "severity", "active", "onOpen"]))), 128)),
        t.working.length ? (s(), p(j, { key: 1 }, [
          g("div", Qr, [
            c[4] || (c[4] = D("In progress ", -1)),
            g("span", Zr, h(t.working.length), 1)
          ]),
          (s(!0), p(j, null, L(t.working, (b) => (s(), y(tt, {
            key: `${b.ref.kind}:${b.ref.id}`,
            title: b.title,
            detail: b.detail,
            at: b.at,
            now: t.now,
            active: i(b.ref),
            onOpen: (w) => l.$emit("open", b.ref)
          }, null, 8, ["title", "detail", "at", "now", "active", "onOpen"]))), 128))
        ], 64)) : f("", !0),
        t.agents.length ? (s(), p(j, { key: 2 }, [
          g("div", Xr, [
            c[5] || (c[5] = D("Agents now ", -1)),
            g("span", ta, h(t.agents.length), 1)
          ]),
          (s(!0), p(j, null, L(t.agents, (b) => (s(), y(_t(a(b) ? "button" : "div"), {
            key: b.id,
            type: a(b) ? "button" : void 0,
            class: "jr-row jr-agent",
            onClick: (w) => r(b)
          }, {
            default: X(() => [
              I(d(Fe), {
                label: b.initials,
                shape: "circle",
                class: H(["jr-avatar", { working: b.working }])
              }, null, 8, ["label", "class"]),
              g("span", ea, [
                g("span", na, [
                  g("span", oa, h(b.label), 1),
                  g("time", ra, h(d(ft)(b.lastActivityAt, t.now)), 1)
                ]),
                g("span", aa, [
                  g("span", sa, h(t.taskTitle(a(b)) || b.headline || b.purpose), 1)
                ])
              ])
            ]),
            _: 2
          }, 1032, ["type", "onClick"]))), 128))
        ], 64)) : f("", !0),
        t.quietCount ? (s(), p("button", {
          key: 3,
          type: "button",
          class: "jr-row jr-quiet",
          "aria-current": t.quietOpen ? "true" : void 0,
          onClick: c[0] || (c[0] = (b) => l.$emit("quiet"))
        }, [
          I(d(F), {
            icon: "tabler:moon",
            "aria-hidden": "true"
          }),
          g("span", la, h(t.quietCount) + " gone quiet", 1),
          I(d(F), {
            icon: "tabler:chevron-right",
            "aria-hidden": "true"
          })
        ], 8, ia)) : f("", !0)
      ], 64))
    ]));
  }
});
class Rt extends Error {
  constructor() {
    super("This journal was deleted or is no longer shared with you."), this.name = "JournalGoneError";
  }
}
function da(t) {
  const e = t, n = e?.response?.status ?? e?.status;
  return typeof n == "number" ? n : void 0;
}
function Lt(t) {
  if (t instanceof Rt) return !0;
  const e = da(t);
  return e === 404 || e === 403;
}
function Kt(t) {
  const e = new URLSearchParams();
  for (const [o, a] of Object.entries(t)) a !== void 0 && a !== "" && e.set(o, String(a));
  const n = e.toString();
  return n ? `?${n}` : "";
}
function ht(t, e) {
  return Lt(t) ? new Rt() : new Error(ua(t, e));
}
function ua(t, e) {
  const n = t, o = n?.response?.data?.error ?? n?.data?.error;
  return typeof o == "string" && o ? o : typeof n?.message == "string" && n.message && !/status code|request failed/i.test(n.message) ? n.message : e;
}
const ca = 200;
class ba {
  constructor(e) {
    this.journalId = e;
  }
  base() {
    return `/api/v1/workspace/journals/${this.journalId}`;
  }
  /** Counts, the newest facts, agent positions, open spans and live editing sessions. */
  async state() {
    try {
      const e = Kt({ limit: ca, cursor_limit: 200, span_limit: 200, task_limit: 1, graph_limit: 1, artifact_limit: 1 }), { data: n } = await pt.get(`${this.base()}${e}`);
      if (!n.success) throw new Error(n.error || "failed to read the journal");
      return n.journal;
    } catch (e) {
      throw ht(e, "Couldn’t read this journal.");
    }
  }
  /**
   * The whole task tree, flattened. The state read carries one page of tasks,
   * so counts and searches are taken over the tree read instead.
   */
  async tasks(e = 5e3, n = 6) {
    try {
      const { data: o } = await pt.get(`${this.base()}/tree${Kt({ depth: n, limit: e })}`);
      if (!o.success) throw new Error(o.error || "failed to read the task tree");
      const a = [], r = (u, i) => {
        for (const l of u || []) {
          const { children: c, ...b } = l;
          a.push({ ...b, parent_task_id: b.parent_task_id || i }), c?.length && r(c, b.id);
        }
      };
      return r(o.tree?.children || []), { tasks: a, bounded: a.length >= e };
    } catch (o) {
      throw ht(o, "Couldn’t read this journal’s work.");
    }
  }
  /** One task with its parents, children, dependencies and the facts recorded on it. */
  async branch(e, n = 100) {
    try {
      const { data: o } = await pt.get(`${this.base()}/branch${Kt({ task_id: e, fact_limit: n })}`);
      if (!o.success) throw new Error(o.error || "failed to read the task");
      return o.branch;
    } catch (o) {
      throw ht(o, "Couldn’t open this task.");
    }
  }
  async event(e) {
    try {
      const { data: n } = await pt.get(`${this.base()}/events/${encodeURIComponent(e)}`);
      if (!n.success) throw new Error(n.error || "failed to read the fact");
      return n.event;
    } catch (n) {
      throw ht(n, "Couldn’t open this fact.");
    }
  }
  /** Facts across the whole journal that match by text or, when available, by meaning. */
  async recall(e, n = 30) {
    try {
      const { data: o } = await pt.post(`${this.base()}/search`, { query: e, limit: n });
      if (!o.success) throw new Error(o.error || "search failed");
      return o.events || [];
    } catch (o) {
      throw ht(o, "Couldn’t search this journal.");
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
const pa = { blocker: "blocker", question: "question" }, Se = { blocked: 0, blocker: 1, question: 2, stalled: 3 };
function ga(t) {
  return t.event_type.replace(/^.*:/, "").toLowerCase();
}
function fa(t, e) {
  return String(t.effective_state || t.lifecycle || "active").toLowerCase() === "active" && !t.superseded_by_event_id && !e.has(t.id);
}
function va(t, e, n, o) {
  const a = new Map(t.map((c) => [c.id, c])), r = new Set(e.map((c) => c.supersedes_event_id || "").filter(Boolean)), u = [], i = /* @__PURE__ */ new Set(), l = (c) => {
    const b = c?.parent_task_id ? a.get(c.parent_task_id) : void 0;
    return b ? b.title : "";
  };
  for (const c of t)
    c.status === "blocked" && (i.add(c.id), u.push({ ref: { kind: "task", id: c.id }, reason: "blocked", title: c.title, detail: l(c), at: c.updated_at }));
  for (const c of e) {
    const b = pa[ga(c)], w = (c.title || c.body || "").trim();
    if (!b || !w || !fa(c, r)) continue;
    const T = c.task_id ? a.get(c.task_id) : void 0;
    T && Mt(T.status) || u.push({
      ref: { kind: "fact", id: c.id },
      reason: b,
      title: w.split(`
`)[0],
      detail: T?.title || Nt(c.actor_id || "").label,
      at: c.ts
    });
  }
  for (const c of n.resumable) {
    if (i.has(c.task_id)) continue;
    const b = c.task_updated_at || a.get(c.task_id)?.updated_at || 0;
    ee(b, o).tier !== "live" && (i.add(c.task_id), u.push({ ref: { kind: "task", id: c.task_id }, reason: "stalled", title: c.task_title || a.get(c.task_id)?.title || re, detail: l(a.get(c.task_id)), at: b }));
  }
  return u.sort((c, b) => Se[c.reason] - Se[b.reason] || b.at - c.at);
}
function ha(t, e, n) {
  const o = new Set(e.filter((r) => r.ref.kind === "task").map((r) => r.ref.id)), a = /* @__PURE__ */ new Map();
  for (const r of t.leases)
    o.has(r.task_id) || a.has(r.task_id) || a.set(r.task_id, {
      ref: { kind: "task", id: r.task_id },
      title: r.task_title || n(r.task_id) || re,
      detail: `${Nt(r.agent_id).label} · ${r.capability === "WRITE" ? "editing" : "planning"}`,
      at: r.issued_at
    });
  return [...a.values()].sort((r, u) => u.at - r.at);
}
function ma(t, e, n) {
  const o = /* @__PURE__ */ new Map();
  for (const a of [...t].sort((r, u) => u.ts - r.ts || u.seq - r.seq)) {
    const r = $o(a.ts, n), u = o.get(r) || [];
    u.push({ ...a, fresh: e !== null && a.seq > e }), o.set(r, u);
  }
  return [...o.entries()].map(([a, r]) => ({ day: a, entries: Ee(r, a) }));
}
function ya(t) {
  return t.reduce((e, n) => e + n.entries.filter((o) => o.fresh).length, 0);
}
function ka(t, e, n = 20) {
  const o = e.toLowerCase().split(/\s+/).filter(Boolean);
  return o.length ? t.filter((a) => {
    const r = `${a.title} ${a.description || ""}`.toLowerCase();
    return o.every((u) => r.includes(u));
  }).sort((a, r) => Number(Mt(a.status)) - Number(Mt(r.status)) || r.updated_at - a.updated_at).slice(0, n) : [];
}
const Gt = {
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
function wa(t) {
  try {
    const e = Number(localStorage.getItem(Re(t)));
    return Number.isFinite(e) && e > 0 ? e : null;
  } catch {
    return null;
  }
}
function $a(t, e) {
  try {
    e > 0 && localStorage.setItem(Re(t), String(e));
  } catch {
  }
}
function Jt(t, e) {
  return t instanceof Error ? t.message : e;
}
function xa(t) {
  const e = x(() => new ba(t.value)), n = lt([]), o = A(!1), a = lt([]), r = A(!1), u = lt(Gt), i = lt([]), l = lt([]), c = A({ status: "unknown" }), b = A(!0), w = A(!1), T = A(""), S = A(!1), R = A(null), P = A(Math.floor(Date.now() / 1e3)), z = A(""), U = lt([]), m = A(!1), _ = A(""), v = A(null), O = A([]), G = lt(null), et = A(!1), M = A("");
  let ut, ct, nt, J = 0, E = 0, Y = 0;
  const At = x(() => va(n.value, a.value, u.value, P.value)), Pt = x(() => new Map(n.value.map((k) => [k.id, k])));
  function It(k) {
    return k && Pt.value.get(k)?.title || "";
  }
  const zt = x(() => ha(u.value, At.value, It)), rt = x(() => ma(a.value, R.value, P.value)), Ut = x(() => ya(rt.value)), at = x(() => No(i.value, l.value, P.value)), st = x(() => Do(at.value)), Vt = x(() => {
    const k = new Map(a.value.map(($) => [$.id, $.task_id]));
    return new Map(at.value.map(($) => [$.id, Fo($, k)]));
  }), ot = x(() => _r(n.value, P.value)), Ot = x(() => ka(n.value, z.value));
  async function vt(k) {
    const [$, W, it] = await Promise.all([e.value.state(), e.value.tasks(), e.value.health()]);
    k === Y && (n.value = W.tasks, o.value = W.bounded, a.value = $.events || [], r.value = $.event_page?.has_more === !0, u.value = $.work_control || Gt, i.value = $.cursors?.items || [], l.value = $.spans?.items || [], c.value = it, w.value || (R.value = wa(t.value)), $a(t.value, $.stats?.last_seq || 0), w.value = !0);
  }
  async function bt() {
    const k = ++Y;
    if (!t.value) {
      T.value = "Journal entry id is required.", b.value = !1;
      return;
    }
    b.value = !0;
    try {
      await vt(k), k === Y && (T.value = "");
    } catch ($) {
      k === Y && (Lt($) ? B() : T.value = Jt($, "Couldn’t read this journal."));
    } finally {
      k === Y && (b.value = !1);
    }
  }
  async function V() {
    if (S.value || !t.value || b.value) return;
    const k = ++Y;
    try {
      await vt(k), k === Y && v.value?.kind === "task" && await Wt(v.value, !0);
    } catch ($) {
      Lt($) && B();
    }
  }
  function B() {
    S.value = !0, T.value = new Rt().message, nt && (clearInterval(nt), nt = void 0);
  }
  let Q = [];
  function Ue(k) {
    return Q.find(($) => $.id === k);
  }
  function de() {
    Q = [...a.value, ...U.value, ...G.value?.kind === "task" ? G.value.branch.facts : []];
  }
  async function Wt(k, $ = !1) {
    const W = ++E;
    $ || (et.value = !0, M.value = "");
    try {
      let it;
      if (k.kind === "task" ? it = { kind: "task", branch: await e.value.branch(k.id) } : it = { kind: "fact", event: Ue(k.id) || await e.value.event(k.id) }, W !== E) return;
      G.value = it, M.value = "";
    } catch (it) {
      W === E && !$ && (M.value = Jt(it, "Couldn’t open this item."));
    } finally {
      W === E && (et.value = !1);
    }
  }
  function Ve(k, $ = !1) {
    O.value = $ && v.value ? [...O.value, v.value] : [], de(), v.value = k, G.value = null, Wt(k);
  }
  function We() {
    const k = O.value[O.value.length - 1];
    k && (O.value = O.value.slice(0, -1), de(), v.value = k, G.value = null, Wt(k));
  }
  function ue() {
    E++, O.value = [], v.value = null, G.value = null, M.value = "", et.value = !1;
  }
  async function He() {
    const k = z.value.trim(), $ = ++J;
    if (!k) {
      U.value = [], m.value = !1, _.value = "";
      return;
    }
    m.value = !0;
    try {
      const W = await e.value.recall(k);
      if ($ !== J) return;
      U.value = W.filter(ie), _.value = "";
    } catch (W) {
      $ === J && (U.value = [], _.value = Jt(W, "Search failed."));
    } finally {
      $ === J && (m.value = !1);
    }
  }
  return Ht(z, () => {
    J++, clearTimeout(ut), ut = setTimeout(He, 300);
  }), Ht(t, () => {
    w.value = !1, S.value = !1, n.value = [], a.value = [], u.value = Gt, l.value = [], i.value = [], U.value = [], Q = [], J++, z.value = "", _.value = "", m.value = !1, ue(), bt();
  }), Ae(() => {
    Ht(t, (k, $, W) => {
      k && W(rn(`kickside.thread.${k}.projection.chestor.journal:state`, () => {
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
    health: c,
    loading: b,
    loaded: w,
    error: T,
    gone: S,
    clock: P,
    seenSeq: R,
    needs: At,
    working: zt,
    days: rt,
    fresh: Ut,
    agents: st,
    agentTasks: Vt,
    quiet: ot,
    taskById: Pt,
    taskTitle: It,
    query: z,
    matchedTasks: Ot,
    matchedFacts: U,
    searching: m,
    searchError: _,
    selected: v,
    trail: O,
    detail: G,
    detailLoading: et,
    detailError: M,
    load: bt,
    refresh: V,
    open: Ve,
    back: We,
    close: ue
  };
}
const Sa = {
  key: 0,
  class: "kx-loading kx-loading-centered"
}, Ca = { class: "kx-loading-inner" }, ja = {
  key: 2,
  class: "kx-shell jr-shell"
}, Ta = { class: "jr-rail-search" }, _a = { class: "kx-main" }, Aa = { class: "kx-main-scroll" }, Pa = { class: "jr-reader" }, Ia = 760, za = /* @__PURE__ */ K({
  __name: "JournalApp",
  setup(t) {
    const e = Ge(), n = x(() => e.value?.entryId || ""), o = A(null), a = A(Number.POSITIVE_INFINITY), r = x(() => (e.value?.mode || "preview") === "preview" || a.value < Ia), u = xa(n), {
      loading: i,
      loaded: l,
      error: c,
      health: b,
      clock: w,
      seenSeq: T,
      eventsHasMore: S,
      tasksBounded: R,
      needs: P,
      working: z,
      days: U,
      fresh: m,
      agents: _,
      agentTasks: v,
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
      detail: At,
      detailLoading: Pt,
      detailError: It,
      load: zt,
      open: rt,
      back: Ut,
      close: at
    } = u;
    Je(zt);
    const st = A(null), Vt = x(() => b.value.status === "degraded"), ot = A(!1);
    function Ot() {
      ot.value = E.value ? !0 : !ot.value, at();
    }
    function vt(V) {
      const B = V.composedPath()[0];
      B && ["INPUT", "TEXTAREA"].includes(B.tagName) || (V.key === "/" ? st.value ? (V.preventDefault(), st.value.focus()) : r.value && (E.value || ot.value) && (V.preventDefault(), at(), ot.value = !1, on(() => st.value?.focus())) : V.key === "Escape" && E.value && at());
    }
    let bt;
    return Ae(() => {
      window.addEventListener("keydown", vt), !(typeof ResizeObserver > "u" || !o.value) && (bt = new ResizeObserver((V) => {
        a.value = V[0]?.contentRect.width || a.value;
      }), bt.observe(o.value));
    }), Pe(() => {
      window.removeEventListener("keydown", vt), bt?.disconnect();
    }), (V, B) => (s(), p("div", {
      ref_key: "root",
      ref: o,
      class: H(["jr", { compact: r.value }])
    }, [
      !d(l) && d(i) ? (s(), p("div", Sa, [
        g("div", Ca, [
          I(d(F), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          B[4] || (B[4] = D("Opening the journal…", -1))
        ])
      ])) : d(l) ? (s(), p("div", ja, [
        r.value ? f("", !0) : (s(), y(lo, {
          key: 0,
          title: "Journal"
        }, {
          toolbar: X(() => [
            g("div", Ta, [
              I(we, {
                ref_key: "searchBox",
                ref: st,
                modelValue: d(M),
                "onUpdate:modelValue": B[0] || (B[0] = (Q) => ce(M) ? M.value = Q : null)
              }, null, 8, ["modelValue"])
            ])
          ]),
          default: X(() => [
            I(xe, {
              needs: d(P),
              working: d(z),
              query: d(M),
              "matched-tasks": d(ut),
              "matched-facts": d(ct),
              searching: d(nt),
              "search-error": d(J),
              agents: d(_).now,
              "agent-tasks": d(v),
              "quiet-count": d(O).length,
              "quiet-open": ot.value && !d(E),
              selected: d(E),
              "task-title": d(et),
              now: d(w),
              onOpen: d(rt),
              onQuiet: Ot
            }, null, 8, ["needs", "working", "query", "matched-tasks", "matched-facts", "searching", "search-error", "agents", "agent-tasks", "quiet-count", "quiet-open", "selected", "task-title", "now", "onOpen"])
          ]),
          _: 1
        })),
        g("main", _a, [
          g("div", Aa, [
            g("div", Pa, [
              d(c) ? (s(), y(d(Bt), {
                key: 0,
                severity: "error",
                closable: !1
              }, {
                default: X(() => [
                  D(h(d(c)), 1)
                ]),
                _: 1
              })) : f("", !0),
              Vt.value ? (s(), y(d(Bt), {
                key: 1,
                severity: "warn",
                closable: !1
              }, {
                default: X(() => [
                  D(" This journal is behind on processing new facts" + h(d(b).reasons?.length ? `: ${d(b).reasons.join(", ")}` : "") + ". What you see may be out of date. ", 1)
                ]),
                _: 1
              })) : f("", !0),
              d(R) ? (s(), y(d(Bt), {
                key: 2,
                severity: "secondary",
                closable: !1
              }, {
                default: X(() => [
                  D(" This journal holds more tasks than the page reads at once; search and counts cover the first " + h(d(G).size.toLocaleString()) + ". ", 1)
                ]),
                _: 1
              })) : f("", !0),
              d(E) ? (s(), y(wr, {
                key: 3,
                detail: d(At),
                loading: d(Pt),
                error: d(It),
                "can-back": d(Y).length > 0,
                compact: r.value,
                "task-title": d(et),
                now: d(w),
                onOpen: B[1] || (B[1] = (Q) => d(rt)(Q, !0)),
                onBack: d(Ut),
                onClose: d(at)
              }, null, 8, ["detail", "loading", "error", "can-back", "compact", "task-title", "now", "onBack", "onClose"])) : ot.value ? (s(), y(Pr, {
                key: 4,
                quiet: d(O),
                now: d(w),
                onOpen: d(rt),
                onClose: B[2] || (B[2] = (Q) => ot.value = !1)
              }, null, 8, ["quiet", "now", "onOpen"])) : (s(), p(j, { key: 5 }, [
                r.value ? (s(), p(j, { key: 0 }, [
                  I(we, {
                    ref_key: "searchBox",
                    ref: st,
                    modelValue: d(M),
                    "onUpdate:modelValue": B[3] || (B[3] = (Q) => ce(M) ? M.value = Q : null)
                  }, null, 8, ["modelValue"]),
                  I(xe, {
                    needs: d(P),
                    working: d(z),
                    query: d(M),
                    "matched-tasks": d(ut),
                    "matched-facts": d(ct),
                    searching: d(nt),
                    "search-error": d(J),
                    agents: d(_).now,
                    "agent-tasks": d(v),
                    "quiet-count": d(O).length,
                    "quiet-open": !1,
                    selected: d(E),
                    "task-title": d(et),
                    now: d(w),
                    onOpen: d(rt),
                    onQuiet: Ot
                  }, null, 8, ["needs", "working", "query", "matched-tasks", "matched-facts", "searching", "search-error", "agents", "agent-tasks", "quiet-count", "selected", "task-title", "now", "onOpen"])
                ], 64)) : f("", !0),
                !r.value || !d(M).trim() ? (s(), y(tr, {
                  key: 1,
                  days: d(U),
                  fresh: d(m),
                  visited: d(T) !== null,
                  "more-history": d(S),
                  "task-title": d(et),
                  now: d(w),
                  onOpen: d(rt)
                }, null, 8, ["days", "fresh", "visited", "more-history", "task-title", "now", "onOpen"])) : f("", !0)
              ], 64))
            ])
          ])
        ])
      ])) : (s(), y(qt, {
        key: 1,
        icon: "tabler:alert-triangle",
        title: "Journal is unavailable",
        hint: d(c),
        cta: "Try again",
        "cta-icon": "tabler:refresh",
        onCta: d(zt)
      }, null, 8, ["hint", "onCta"]))
    ], 2));
  }
}), La = {
  rootComponent: za,
  plugins: [Ye]
};
export {
  La as mountConfig
};
//# sourceMappingURL=lazy-mount-CsPgl9yv.js.map
