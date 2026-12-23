import { s as hn, B as Je, R as fn, a as Ye, f as le, b as yn, c as zn, u as Ln, d as Pn, P as Bn } from "./wc-runtime-2ob_4l37.js";
import { openBlock as a, createElementBlock as i, mergeProps as st, createElementVNode as e, resolveComponent as We, resolveDirective as kn, createBlock as J, Transition as On, withCtx as Xt, renderSlot as Tt, normalizeClass as F, resolveDynamicComponent as mn, createCommentVNode as m, withDirectives as gt, createTextVNode as U, toDisplayString as u, defineComponent as mt, createVNode as E, unref as r, createSlots as qn, ref as q, computed as z, Fragment as N, normalizeStyle as Ie, renderList as K, withModifiers as Ht, vModelText as Ut, withKeys as He, vModelSelect as wn, onMounted as Xe, nextTick as Dn, watch as kt, onBeforeUnmount as Ze, shallowRef as vt, isRef as nn } from "vue";
import { Icon as L } from "@iconify/vue";
import { api as lt, on } from "@wippy-fe/proxy";
var jn = {
  name: "TimesIcon",
  extends: hn
};
function Fn(t) {
  return Wn(t) || Rn(t) || Un(t) || Nn();
}
function Nn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Un(t, n) {
  if (t) {
    if (typeof t == "string") return Ve(t, n);
    var o = {}.toString.call(t).slice(8, -1);
    return o === "Object" && t.constructor && (o = t.constructor.name), o === "Map" || o === "Set" ? Array.from(t) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? Ve(t, n) : void 0;
  }
}
function Rn(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function Wn(t) {
  if (Array.isArray(t)) return Ve(t);
}
function Ve(t, n) {
  (n == null || n > t.length) && (n = t.length);
  for (var o = 0, s = Array(n); o < n; o++) s[o] = t[o];
  return s;
}
function Hn(t, n, o, s, c, l) {
  return a(), i("svg", st({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), Fn(n[0] || (n[0] = [e("path", {
    d: "M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
jn.render = Hn;
var Vn = `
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
`, Gn = {
  root: function(n) {
    var o = n.props;
    return ["p-message p-component p-message-" + o.severity, {
      "p-message-outlined": o.variant === "outlined",
      "p-message-simple": o.variant === "simple",
      "p-message-sm": o.size === "small",
      "p-message-lg": o.size === "large"
    }];
  },
  contentWrapper: "p-message-content-wrapper",
  content: "p-message-content",
  icon: "p-message-icon",
  text: "p-message-text",
  closeButton: "p-message-close-button",
  closeIcon: "p-message-close-icon"
}, Kn = Je.extend({
  name: "message",
  style: Vn,
  classes: Gn
}), Jn = {
  name: "BaseMessage",
  extends: Ye,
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
  style: Kn,
  provide: function() {
    return {
      $pcMessage: this,
      $parentInstance: this
    };
  }
};
function de(t) {
  "@babel/helpers - typeof";
  return de = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(n) {
    return typeof n;
  } : function(n) {
    return n && typeof Symbol == "function" && n.constructor === Symbol && n !== Symbol.prototype ? "symbol" : typeof n;
  }, de(t);
}
function sn(t, n, o) {
  return (n = Yn(n)) in t ? Object.defineProperty(t, n, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : t[n] = o, t;
}
function Yn(t) {
  var n = Xn(t, "string");
  return de(n) == "symbol" ? n : n + "";
}
function Xn(t, n) {
  if (de(t) != "object" || !t) return t;
  var o = t[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(t, n);
    if (de(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(t);
}
var Me = {
  name: "Message",
  extends: Jn,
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
      return le(sn(sn({
        outlined: this.variant === "outlined",
        simple: this.variant === "simple"
      }, this.severity, this.severity), this.size, this.size));
    }
  },
  directives: {
    ripple: fn
  },
  components: {
    TimesIcon: jn
  }
};
function ce(t) {
  "@babel/helpers - typeof";
  return ce = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(n) {
    return typeof n;
  } : function(n) {
    return n && typeof Symbol == "function" && n.constructor === Symbol && n !== Symbol.prototype ? "symbol" : typeof n;
  }, ce(t);
}
function an(t, n) {
  var o = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(t);
    n && (s = s.filter(function(c) {
      return Object.getOwnPropertyDescriptor(t, c).enumerable;
    })), o.push.apply(o, s);
  }
  return o;
}
function rn(t) {
  for (var n = 1; n < arguments.length; n++) {
    var o = arguments[n] != null ? arguments[n] : {};
    n % 2 ? an(Object(o), !0).forEach(function(s) {
      Zn(t, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(o)) : an(Object(o)).forEach(function(s) {
      Object.defineProperty(t, s, Object.getOwnPropertyDescriptor(o, s));
    });
  }
  return t;
}
function Zn(t, n, o) {
  return (n = Qn(n)) in t ? Object.defineProperty(t, n, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : t[n] = o, t;
}
function Qn(t) {
  var n = to(t, "string");
  return ce(n) == "symbol" ? n : n + "";
}
function to(t, n) {
  if (ce(t) != "object" || !t) return t;
  var o = t[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(t, n);
    if (ce(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(t);
}
var eo = ["data-p"], no = ["data-p"], oo = ["data-p"], so = ["aria-label", "data-p"], ao = ["data-p"];
function ro(t, n, o, s, c, l) {
  var g = We("TimesIcon"), p = kn("ripple");
  return a(), J(On, st({
    name: "p-message",
    appear: ""
  }, t.ptmi("transition")), {
    default: Xt(function() {
      return [c.visible ? (a(), i("div", st({
        key: 0,
        class: t.cx("root"),
        role: "alert",
        "aria-live": "assertive",
        "aria-atomic": "true",
        "data-p": l.dataP
      }, t.ptm("root")), [e("div", st({
        class: t.cx("contentWrapper")
      }, t.ptm("contentWrapper")), [t.$slots.container ? Tt(t.$slots, "container", {
        key: 0,
        closeCallback: l.close
      }) : (a(), i("div", st({
        key: 1,
        class: t.cx("content"),
        "data-p": l.dataP
      }, t.ptm("content")), [Tt(t.$slots, "icon", {
        class: F(t.cx("icon"))
      }, function() {
        return [(a(), J(mn(t.icon ? "span" : null), st({
          class: [t.cx("icon"), t.icon],
          "data-p": l.dataP
        }, t.ptm("icon")), null, 16, ["class", "data-p"]))];
      }), t.$slots.default ? (a(), i("div", st({
        key: 0,
        class: t.cx("text"),
        "data-p": l.dataP
      }, t.ptm("text")), [Tt(t.$slots, "default")], 16, oo)) : m("", !0), t.closable ? gt((a(), i("button", st({
        key: 1,
        class: t.cx("closeButton"),
        "aria-label": l.closeAriaLabel,
        type: "button",
        onClick: n[0] || (n[0] = function(h) {
          return l.close(h);
        }),
        "data-p": l.dataP
      }, rn(rn({}, t.closeButtonProps), t.ptm("closeButton"))), [Tt(t.$slots, "closeicon", {}, function() {
        return [t.closeIcon ? (a(), i("i", st({
          key: 0,
          class: [t.cx("closeIcon"), t.closeIcon],
          "data-p": l.dataP
        }, t.ptm("closeIcon")), null, 16, ao)) : (a(), J(g, st({
          key: 1,
          class: [t.cx("closeIcon"), t.closeIcon],
          "data-p": l.dataP
        }, t.ptm("closeIcon")), null, 16, ["class", "data-p"]))];
      })], 16, so)), [[p]]) : m("", !0)], 16, no))], 16)], 16, eo)) : m("", !0)];
    }),
    _: 3
  }, 16);
}
Me.render = ro;
var $n = {
  name: "SpinnerIcon",
  extends: hn
};
function io(t) {
  return po(t) || uo(t) || co(t) || lo();
}
function lo() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function co(t, n) {
  if (t) {
    if (typeof t == "string") return Ge(t, n);
    var o = {}.toString.call(t).slice(8, -1);
    return o === "Object" && t.constructor && (o = t.constructor.name), o === "Map" || o === "Set" ? Array.from(t) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? Ge(t, n) : void 0;
  }
}
function uo(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function po(t) {
  if (Array.isArray(t)) return Ge(t);
}
function Ge(t, n) {
  (n == null || n > t.length) && (n = t.length);
  for (var o = 0, s = Array(n); o < n; o++) s[o] = t[o];
  return s;
}
function bo(t, n, o, s, c, l) {
  return a(), i("svg", st({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), io(n[0] || (n[0] = [e("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
$n.render = bo;
var vo = `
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
`, go = {
  root: function(n) {
    var o = n.props, s = n.instance;
    return ["p-badge p-component", {
      "p-badge-circle": zn(o.value) && String(o.value).length === 1,
      "p-badge-dot": yn(o.value) && !s.$slots.default,
      "p-badge-sm": o.size === "small",
      "p-badge-lg": o.size === "large",
      "p-badge-xl": o.size === "xlarge",
      "p-badge-info": o.severity === "info",
      "p-badge-success": o.severity === "success",
      "p-badge-warn": o.severity === "warn",
      "p-badge-danger": o.severity === "danger",
      "p-badge-secondary": o.severity === "secondary",
      "p-badge-contrast": o.severity === "contrast"
    }];
  }
}, ho = Je.extend({
  name: "badge",
  style: vo,
  classes: go
}), fo = {
  name: "BaseBadge",
  extends: Ye,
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
  style: ho,
  provide: function() {
    return {
      $pcBadge: this,
      $parentInstance: this
    };
  }
};
function ue(t) {
  "@babel/helpers - typeof";
  return ue = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(n) {
    return typeof n;
  } : function(n) {
    return n && typeof Symbol == "function" && n.constructor === Symbol && n !== Symbol.prototype ? "symbol" : typeof n;
  }, ue(t);
}
function ln(t, n, o) {
  return (n = yo(n)) in t ? Object.defineProperty(t, n, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : t[n] = o, t;
}
function yo(t) {
  var n = ko(t, "string");
  return ue(n) == "symbol" ? n : n + "";
}
function ko(t, n) {
  if (ue(t) != "object" || !t) return t;
  var o = t[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(t, n);
    if (ue(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(t);
}
var xn = {
  name: "Badge",
  extends: fo,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return le(ln(ln({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, mo = ["data-p"];
function wo(t, n, o, s, c, l) {
  return a(), i("span", st({
    class: t.cx("root"),
    "data-p": l.dataP
  }, t.ptmi("root")), [Tt(t.$slots, "default", {}, function() {
    return [U(u(t.value), 1)];
  })], 16, mo);
}
xn.render = wo;
var jo = `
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
function pe(t) {
  "@babel/helpers - typeof";
  return pe = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(n) {
    return typeof n;
  } : function(n) {
    return n && typeof Symbol == "function" && n.constructor === Symbol && n !== Symbol.prototype ? "symbol" : typeof n;
  }, pe(t);
}
function Ct(t, n, o) {
  return (n = $o(n)) in t ? Object.defineProperty(t, n, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : t[n] = o, t;
}
function $o(t) {
  var n = xo(t, "string");
  return pe(n) == "symbol" ? n : n + "";
}
function xo(t, n) {
  if (pe(t) != "object" || !t) return t;
  var o = t[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(t, n);
    if (pe(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(t);
}
var _o = {
  root: function(n) {
    var o = n.instance, s = n.props;
    return ["p-button p-component", Ct(Ct(Ct(Ct(Ct(Ct(Ct(Ct(Ct({
      "p-button-icon-only": o.hasIcon && !s.label && !s.badge,
      "p-button-vertical": (s.iconPos === "top" || s.iconPos === "bottom") && s.label,
      "p-button-loading": s.loading,
      "p-button-link": s.link || s.variant === "link"
    }, "p-button-".concat(s.severity), s.severity), "p-button-raised", s.raised), "p-button-rounded", s.rounded), "p-button-text", s.text || s.variant === "text"), "p-button-outlined", s.outlined || s.variant === "outlined"), "p-button-sm", s.size === "small"), "p-button-lg", s.size === "large"), "p-button-plain", s.plain), "p-button-fluid", o.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(n) {
    var o = n.props;
    return ["p-button-icon", Ct({}, "p-button-icon-".concat(o.iconPos), o.label)];
  },
  label: "p-button-label"
}, Co = Je.extend({
  name: "button",
  style: jo,
  classes: _o
}), To = {
  name: "BaseButton",
  extends: Ye,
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
  style: Co,
  provide: function() {
    return {
      $pcButton: this,
      $parentInstance: this
    };
  }
};
function be(t) {
  "@babel/helpers - typeof";
  return be = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(n) {
    return typeof n;
  } : function(n) {
    return n && typeof Symbol == "function" && n.constructor === Symbol && n !== Symbol.prototype ? "symbol" : typeof n;
  }, be(t);
}
function ct(t, n, o) {
  return (n = So(n)) in t ? Object.defineProperty(t, n, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : t[n] = o, t;
}
function So(t) {
  var n = Eo(t, "string");
  return be(n) == "symbol" ? n : n + "";
}
function Eo(t, n) {
  if (be(t) != "object" || !t) return t;
  var o = t[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(t, n);
    if (be(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(t);
}
var _n = {
  name: "Button",
  extends: To,
  inheritAttrs: !1,
  inject: {
    $pcFluid: {
      default: null
    }
  },
  methods: {
    getPTOptions: function(n) {
      var o = n === "root" ? this.ptmi : this.ptm;
      return o(n, {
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
      return st(this.asAttrs, this.a11yAttrs, this.getPTOptions("root"));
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
      return yn(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return le(ct(ct(ct(ct(ct(ct(ct(ct(ct(ct({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return le(ct(ct({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return le(ct(ct({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: $n,
    Badge: xn
  },
  directives: {
    ripple: fn
  }
}, Mo = ["data-p"], Io = ["data-p"];
function Ao(t, n, o, s, c, l) {
  var g = We("SpinnerIcon"), p = We("Badge"), h = kn("ripple");
  return t.asChild ? Tt(t.$slots, "default", {
    key: 1,
    class: F(t.cx("root")),
    a11yAttrs: l.a11yAttrs
  }) : gt((a(), J(mn(t.as), st({
    key: 0,
    class: t.cx("root"),
    "data-p": l.dataP
  }, l.attrs), {
    default: Xt(function() {
      return [Tt(t.$slots, "default", {}, function() {
        return [t.loading ? Tt(t.$slots, "loadingicon", st({
          key: 0,
          class: [t.cx("loadingIcon"), t.cx("icon")]
        }, t.ptm("loadingIcon")), function() {
          return [t.loadingIcon ? (a(), i("span", st({
            key: 0,
            class: [t.cx("loadingIcon"), t.cx("icon"), t.loadingIcon]
          }, t.ptm("loadingIcon")), null, 16)) : (a(), J(g, st({
            key: 1,
            class: [t.cx("loadingIcon"), t.cx("icon")],
            spin: ""
          }, t.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : Tt(t.$slots, "icon", st({
          key: 1,
          class: [t.cx("icon")]
        }, t.ptm("icon")), function() {
          return [t.icon ? (a(), i("span", st({
            key: 0,
            class: [t.cx("icon"), t.icon, t.iconClass],
            "data-p": l.dataIconP
          }, t.ptm("icon")), null, 16, Mo)) : m("", !0)];
        }), t.label ? (a(), i("span", st({
          key: 2,
          class: t.cx("label")
        }, t.ptm("label"), {
          "data-p": l.dataLabelP
        }), u(t.label), 17, Io)) : m("", !0), t.badge ? (a(), J(p, {
          key: 3,
          value: t.badge,
          class: F(t.badgeClass),
          severity: t.badgeSeverity,
          unstyled: t.unstyled,
          pt: t.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : m("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[h]]);
}
_n.render = Ao;
const zo = { class: "kx-empty" }, Lo = { class: "kx-empty-ico" }, Po = { class: "kx-empty-title" }, Bo = {
  key: 0,
  class: "kx-empty-sub"
}, bt = /* @__PURE__ */ mt({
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
    return (n, o) => (a(), i("div", zo, [
      e("div", Lo, [
        E(r(L), {
          icon: t.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      e("div", Po, u(t.title), 1),
      t.hint || n.$slots.hint ? (a(), i("p", Bo, [
        Tt(n.$slots, "hint", {}, () => [
          U(u(t.hint), 1)
        ])
      ])) : m("", !0),
      t.cta ? (a(), J(r(_n), {
        key: 1,
        label: t.cta,
        onClick: o[0] || (o[0] = (s) => n.$emit("cta"))
      }, qn({ _: 2 }, [
        t.ctaIcon ? {
          name: "icon",
          fn: Xt(({ class: s }) => [
            E(r(L), {
              icon: t.ctaIcon,
              class: F(s),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : m("", !0)
    ]));
  }
}), dn = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i, cn = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
function Oo(t) {
  let n = 2166136261;
  for (let o = 0; o < t.length; o++)
    n ^= t.charCodeAt(o), n = Math.imul(n, 16777619) >>> 0;
  return cn[n % 26] + cn[(n >>> 8) % 26];
}
function qo(t) {
  const n = t.split(/\s+/).filter(Boolean);
  return n.length ? n.length === 1 ? n[0].slice(0, 2).toUpperCase() : (n[0][0] + n[1][0]).toUpperCase() : "??";
}
function Mt(t) {
  const n = (t || "").trim(), o = (n.replace(/[^a-z0-9]/gi, "").slice(-6) || "unknown").toUpperCase(), s = n.replace(dn, " ").replace(/[-_.:/]+/g, " ").replace(/\s+/g, " ").trim(), c = !s || dn.test(n), l = s.length > 24 ? `${s.slice(0, 23)}…` : s, g = l ? l.charAt(0).toUpperCase() + l.slice(1) : "";
  return {
    label: g ? c ? `${g} ${o}` : g : `Agent ${o}`,
    initials: c ? Oo(n || o) : qo(l)
  };
}
const Do = 3600, Fo = 86400;
function No(t, n) {
  const o = n - t;
  return o <= Do ? "now" : o <= Fo ? "today" : "older";
}
function Uo(t, n) {
  const o = (t || "").trim();
  if (o) return o;
  const s = (n || "").trim();
  return s ? `cursor:${s}` : "";
}
function Ro(t) {
  return t === "auto" ? "Position tracked while working" : "Recorded position";
}
function Wo(t) {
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
function Ho(t, n) {
  t.agentId = t.agentId || n.agentId, t.cursorId = t.cursorId || n.cursorId, t.origin = t.origin || n.origin, t.lastActivityAt = Math.max(t.lastActivityAt, n.lastActivityAt), t.lastSeenSeq = Math.max(t.lastSeenSeq, n.lastSeenSeq), t.factCount += n.factCount, t.openSpans += n.openSpans, t.purpose = t.purpose || n.purpose, t.headline = t.headline || n.headline, n.lastTouch && n.lastTouch.seq > (t.lastTouch?.seq || 0) && (t.lastTouch = n.lastTouch), n.spanTask && n.spanTask.at > (t.spanTask?.at ?? -1) && (t.spanTask = n.spanTask);
}
function Vo(t, n, o) {
  const s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map();
  function l(p, h) {
    const b = [(p || "").trim(), h ? `cursor:${h.trim()}` : ""].filter(Boolean), f = Uo(p, h) || `cursor:${s.size}`, M = [...new Set(b.map((j) => c.get(j)).filter(Boolean))], S = M[0] || f, O = s.get(S) || Wo(S);
    s.set(S, O);
    for (const j of M.slice(1)) {
      const v = s.get(j);
      v && (Ho(O, v), s.delete(j));
      for (const [d, x] of c) x === j && c.set(d, S);
    }
    for (const j of b) c.set(j, S);
    O.agentId = O.agentId || (p || "").trim(), O.cursorId = O.cursorId || (h || "").trim(), O.id = O.agentId || (O.cursorId ? `cursor:${O.cursorId}` : S);
    const P = Mt(O.agentId || O.cursorId);
    return O.label = P.label, O.initials = P.initials, O;
  }
  for (const p of t) {
    const h = l(p.agent_id, p.cursor_id);
    h.origin = p.origin || h.origin, h.lastActivityAt = Math.max(h.lastActivityAt, p.updated_at), h.lastSeenSeq = Math.max(h.lastSeenSeq, p.last_seen_seq || 0), h.purpose = p.purpose || p.checkpoint?.headline || h.purpose, h.headline = p.last_touch?.title || h.headline, p.last_touch && p.last_touch.seq > (h.lastTouch?.seq || 0) && (h.lastTouch = p.last_touch);
  }
  for (const p of [...n].sort((h, b) => h.last_activity_at - b.last_activity_at)) {
    const h = l(p.agent_id, p.cursor_id);
    h.origin = p.origin || h.origin, h.lastActivityAt = Math.max(h.lastActivityAt, p.last_activity_at, p.ended_at || 0), h.lastSeenSeq = Math.max(h.lastSeenSeq, p.last_seq || 0), h.factCount += p.fact_count || 0, p.state === "open" && (h.openSpans += 1), h.purpose = p.working_on?.text || h.purpose, h.headline = p.last_fact?.title || h.headline;
    const b = p.working_on?.task_id || p.task_id || p.last_fact?.task_id;
    b && (h.spanTask = { id: b, at: p.last_activity_at });
  }
  const g = [...s.values()];
  for (const p of g)
    p.working = p.openSpans > 0, p.liveness = No(p.lastActivityAt, o), p.purpose = p.purpose || p.headline || Ro(p.origin);
  return g.sort((p, h) => h.lastActivityAt - p.lastActivityAt || p.label.localeCompare(h.label));
}
function Go(t) {
  const n = { now: [], today: [], older: [] };
  for (const o of t) n[o.liveness].push(o);
  return n;
}
function Ko(t, n) {
  return t.spanTask?.id || n.get(t.lastTouch?.event_id || "") || "";
}
const Ae = "Task not loaded";
function rt(t, n) {
  if (!t) return "";
  const o = Math.max(0, Math.floor(n - t));
  return o < 60 ? "just now" : o < 3600 ? `${Math.floor(o / 60)}m ago` : o < 86400 ? `${Math.floor(o / 3600)}h ago` : `${Math.floor(o / 86400)}d ago`;
}
function ve(t) {
  return !t || t <= 0 ? "" : t < 60 ? `${Math.ceil(t)}s left` : t < 3600 ? `${Math.ceil(t / 60)}m left` : `${Math.ceil(t / 3600)}h left`;
}
function Jo(t) {
  return t ? new Date(t * 1e3).toLocaleString([], { dateStyle: "medium", timeStyle: "short" }) : "";
}
function Yo(t) {
  return t ? new Date(t * 1e3).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "";
}
function Xo(t, n) {
  const o = new Date(t * 1e3), s = new Date(n * 1e3), c = new Date(s.getFullYear(), s.getMonth(), s.getDate()).getTime() / 1e3;
  if (t >= c) return "Today";
  const l = new Date(s.getFullYear(), s.getMonth(), s.getDate() - 1).getTime() / 1e3;
  return t >= l ? "Yesterday" : o.toLocaleDateString([], { weekday: "long", month: "short", day: "numeric" });
}
function Cn(t) {
  const n = t.replace(/^.*:/, "").replace(/[._-]+/g, " ").trim();
  return n ? n.charAt(0).toUpperCase() + n.slice(1) : "";
}
function It(t) {
  return Cn(t) || "Note";
}
function Qt(t) {
  return Cn(t) || "Open";
}
function At(t) {
  const n = String(t || "").replace(/^.*:/, "").toLowerCase();
  return n === "decision" || n === "ruling" || n === "acceptance" ? "decision" : n === "rule" || n === "invariant" || n === "policy" || n === "constraint" ? "rule" : n === "milestone" ? "milestone" : n === "blocker" || n === "risk" || n === "contradiction" ? "blocker" : n === "checkpoint" ? "checkpoint" : n === "finding" || n === "evidence" || n === "observation" || n === "verification" ? "finding" : n === "handoff" || n === "question" || n === "open" ? "handoff" : n === "task" || n === "goal" || n === "work" || n === "branch" || n === "anchor" ? "task" : "note";
}
function St(t) {
  const n = t || 0;
  return n >= 1e4 ? `${(n / 1e3).toFixed(1)}k` : n.toLocaleString();
}
const Tn = {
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
function ht(t) {
  return t.event_type.replace(/^.*:/, "").toLowerCase();
}
function Le(t) {
  return t === "task.linked" || t === "task.unlinked";
}
function Qe(t) {
  const n = ht(t);
  return !(n in Tn) && !Le(n) && !!(t.title || t.body || "").trim();
}
function Zo(t) {
  return t.task_id || Le(ht(t)) && t.linked_task_ids?.[0] || "";
}
function Qo(t) {
  return t.replace(/[._-]+/g, " ").trim().toLowerCase() || "relates to";
}
function Sn(t, n) {
  const o = ht(t);
  if (Le(o)) {
    const [s, c] = t.linked_task_ids || [], l = Qo(String(t.metadata?.relation || "")), g = n(s), p = n(c);
    return !g || !p ? o === "task.linked" ? "Two tasks were linked" : "Two tasks were unlinked" : o === "task.linked" ? `${g} now ${l} ${p}` : `${g} no longer ${l} ${p}`;
  }
  return Tn[o] || It(t.event_type);
}
function Et(t, n) {
  return Qe(t) ? (t.title || t.body || "").trim().split(`
`)[0] : Sn(t, n);
}
function ts(t) {
  const n = /* @__PURE__ */ new Map();
  let o = !1;
  for (const c of t) {
    const l = ht(c);
    if (l === "task.closed") {
      o = !0;
      continue;
    }
    const g = Le(l) ? "link" : l === "task.updated" || l === "task.transitioned" ? "update" : "other change";
    n.set(g, (n.get(g) || 0) + 1);
  }
  const s = ["update", "link", "other change"].filter((c) => n.get(c)).map((c) => `${n.get(c)} ${c}${n.get(c) === 1 ? "" : "s"}`);
  return o && s.push("closed"), s.join(", ");
}
function Ot(t) {
  return t.actor_id ? Mt(t.actor_id).label : "";
}
function es(t, n) {
  const o = [], s = /* @__PURE__ */ new Map();
  for (const c of t) {
    const l = c.fresh === !0;
    if (Qe(c)) {
      o.push({ kind: "fact", key: c.id, event: c, fresh: l, at: c.ts });
      continue;
    }
    const g = Zo(c), p = s.get(g);
    if (p) {
      p.events.push(c), p.fresh = p.fresh || l, p.at = Math.max(p.at, c.ts);
      continue;
    }
    const h = { kind: "changes", key: `${n}:${g}`, taskId: g, events: [c], fresh: l, at: c.ts };
    s.set(g, h), o.push(h);
  }
  return o;
}
function ge(t) {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function ns(t) {
  const n = t.trim();
  return /^https?:\/\/[^\s<>"]+$/i.test(n) ? ge(n) : null;
}
function Ee(t) {
  const n = [], o = t.replace(/`([^`]+)`/g, (c, l) => `\0CODE${n.push(`<code>${ge(l)}</code>`) - 1}\0`);
  let s = ge(o);
  return s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (c, l, g) => {
    const p = ns(g);
    return p ? `<a href="${p}" target="_blank" rel="noopener noreferrer">${l}</a>` : l;
  }), s = s.replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>"), s = s.replace(/\*([^*\n]+)\*/g, "<em>$1</em>"), s.replace(/\u0000CODE(\d+)\u0000/g, (c, l) => n[Number(l)] || "");
}
function Gt(t) {
  const n = (t || "").replace(/\r\n?/g, `
`).trim();
  if (!n) return "";
  const o = n.split(`
`), s = [];
  let c = !1, l = [], g = null, p = [], h = [];
  const b = () => {
    h.length && (s.push(`<p>${h.map(Ee).join("<br>")}</p>`), h = []);
  }, f = () => {
    !g || !p.length || (s.push(`<${g}>${p.map((M) => `<li>${Ee(M)}</li>`).join("")}</${g}>`), g = null, p = []);
  };
  for (const M of o) {
    const S = M.trim();
    if (S.startsWith("```")) {
      b(), f(), c ? (s.push(`<pre><code>${ge(l.join(`
`))}</code></pre>`), c = !1, l = []) : (c = !0, l = []);
      continue;
    }
    if (c) {
      l.push(M);
      continue;
    }
    if (!S) {
      b(), f();
      continue;
    }
    const O = S.match(/^(#{1,4})\s+(.+)$/);
    if (O) {
      b(), f();
      const v = Math.min(O[1].length + 2, 6);
      s.push(`<h${v}>${Ee(O[2])}</h${v}>`);
      continue;
    }
    if (S.startsWith("> ")) {
      b(), f(), s.push(`<blockquote>${Ee(S.slice(2))}</blockquote>`);
      continue;
    }
    const P = S.match(/^[-*]\s+(.+)$/);
    if (P) {
      b(), g !== "ul" && (f(), g = "ul"), p.push(P[1]);
      continue;
    }
    const j = S.match(/^\d+\.\s+(.+)$/);
    if (j) {
      b(), g !== "ol" && (f(), g = "ol"), p.push(j[1]);
      continue;
    }
    f(), h.push(S);
  }
  return b(), f(), c && l.length && s.push(`<pre><code>${ge(l.join(`
`))}</code></pre>`), s.join("");
}
function Wt(t, n = 180) {
  const o = (t || "").replace(/```[\s\S]*?```/g, " ").replace(/[#>*_`[\]]/g, "").replace(/\s+/g, " ").trim();
  return o ? o.length > n ? `${o.slice(0, n - 1).trimEnd()}…` : o : "";
}
const os = { class: "jr-container" }, ss = { class: "jr-brief" }, as = {
  class: "jr-card",
  "aria-label": "Executive summary"
}, rs = { class: "jr-digest-top" }, is = { class: "jr-digest-head" }, ls = { class: "jr-digest-head-copy" }, ds = { class: "jr-digest-kicker" }, cs = {
  key: 0,
  class: "jr-fresh-pill jr-tnum"
}, us = {
  key: 1,
  class: "jr-fresh-pill lag jr-tnum"
}, ps = ["innerHTML"], bs = {
  key: 1,
  style: { margin: "0", color: "var(--p-text-muted-color)", "font-size": "13.5px" }
}, vs = {
  key: 0,
  class: "jr-digest-actions"
}, gs = ["disabled"], hs = ["disabled"], fs = {
  key: 0,
  class: "jr-digest-bar"
}, ys = { class: "jr-digest-bar-info" }, ks = { class: "jr-digest-bar-title" }, ms = {
  class: "jr-mono",
  style: { "font-size": "11.5px", color: "var(--p-text-muted-color)", "flex-shrink": "0" }
}, ws = {
  class: "jr-kpi-grid",
  "aria-label": "Journal overview"
}, js = { class: "jr-kpi-sub" }, $s = {
  class: "jr-kpi-ico",
  style: { background: "var(--jr-blocker-wash)", color: "var(--jr-blocker)" }
}, xs = {
  class: "jr-kpi-val jr-tnum",
  style: { color: "var(--jr-decision)" }
}, _s = {
  class: "jr-kpi-ico",
  style: { background: "var(--jr-decision-wash)", color: "var(--jr-decision)" }
}, Cs = {
  class: "jr-kpi-val jr-tnum",
  style: { color: "var(--p-primary-color)" }
}, Ts = { class: "jr-kpi-sub" }, Ss = {
  class: "jr-kpi-ico",
  style: { background: "var(--kx-wash-primary)", color: "var(--p-primary-color)" }
}, Es = {
  class: "jr-kpi-val jr-tnum",
  style: { color: "var(--jr-milestone)" }
}, Ms = { class: "jr-kpi-sub" }, Is = {
  class: "jr-kpi-ico",
  style: { background: "var(--jr-milestone-wash)", color: "var(--jr-milestone)" }
}, As = { class: "jr-two-col" }, zs = { class: "jr-card" }, Ls = { class: "jr-card-head" }, Ps = { class: "jr-card-title-group" }, Bs = { class: "jr-count-pill jr-tnum" }, Os = {
  key: 0,
  style: { padding: "0 16px 16px" }
}, qs = {
  key: 1,
  class: "jr-stack-list"
}, Ds = { class: "jr-attn-head" }, Fs = ["onClick"], Ns = {
  class: "jr-mono",
  style: { "font-size": "11px", color: "var(--p-text-muted-color)", "flex-shrink": "0" }
}, Us = {
  key: 0,
  class: "jr-attn-desc"
}, Rs = { class: "jr-attn-foot" }, Ws = ["onClick"], Hs = { style: { display: "flex", gap: "6px", "margin-left": "auto" } }, Vs = ["onClick"], Gs = ["disabled", "onClick"], Ks = { class: "jr-card" }, Js = { class: "jr-card-head" }, Ys = { class: "jr-card-title-group" }, Xs = { class: "jr-count-pill jr-tnum" }, Zs = {
  key: 0,
  style: { padding: "0 16px 16px" }
}, Qs = {
  key: 1,
  class: "jr-stack-list"
}, ta = ["onClick"], ea = { class: "jr-attn-head" }, na = { class: "jr-attn-title" }, oa = {
  class: "jr-mono",
  style: { "font-size": "11px", color: "var(--p-text-muted-color)", "flex-shrink": "0" }
}, sa = {
  key: 0,
  class: "jr-attn-desc"
}, aa = { class: "jr-attn-foot" }, ra = { style: { "font-size": "12px", color: "var(--p-text-muted-color)" } }, ia = {
  key: 0,
  class: "jr-chip"
}, la = {
  class: "jr-card",
  "aria-label": "Active work"
}, da = { class: "jr-card-head" }, ca = { style: { display: "flex", "align-items": "center", gap: "10px", "flex-wrap": "wrap" } }, ua = {
  class: "jr-subtabs",
  role: "tablist"
}, pa = ["aria-selected"], ba = ["aria-selected"], va = ["aria-selected"], ga = {
  key: 0,
  class: "jr-work-rows"
}, ha = {
  key: 0,
  style: { padding: "18px 20px", color: "var(--p-text-muted-color)", "font-size": "13px" }
}, fa = ["onClick"], ya = { class: "jr-work-title" }, ka = { class: "jr-work-sub" }, ma = { class: "jr-work-meta" }, wa = {
  key: 0,
  class: "jr-live-pill"
}, ja = {
  class: "jr-tnum",
  style: { "font-size": "12px", color: "var(--p-text-muted-color)" }
}, $a = {
  key: 1,
  class: "jr-work-rows"
}, xa = {
  key: 0,
  style: { padding: "18px 20px", color: "var(--p-text-muted-color)", "font-size": "13px" }
}, _a = ["onClick"], Ca = { class: "jr-work-title" }, Ta = { class: "jr-work-sub" }, Sa = { class: "jr-work-meta" }, Ea = ["disabled", "onClick"], Ma = {
  key: 2,
  class: "jr-work-rows"
}, Ia = {
  key: 0,
  style: { padding: "18px 20px", color: "var(--p-text-muted-color)", "font-size": "13px" }
}, Aa = ["onClick"], za = { class: "jr-work-title" }, La = { class: "jr-work-sub" }, Pa = { class: "jr-work-meta" }, Ba = ["disabled", "onClick"], Oa = { class: "jr-two-col" }, qa = { class: "jr-card" }, Da = { class: "jr-card-head" }, Fa = { class: "jr-card-title-group" }, Na = {
  key: 0,
  style: { padding: "0 16px 16px" }
}, Ua = {
  key: 1,
  class: "jr-stack-list"
}, Ra = ["onClick"], Wa = { class: "jr-mini-copy" }, Ha = { class: "jr-mini-title" }, Va = { class: "jr-mini-sub" }, Ga = { class: "jr-card" }, Ka = { class: "jr-card-head" }, Ja = { class: "jr-card-title-group" }, Ya = { class: "jr-count-pill jr-tnum" }, Xa = {
  key: 0,
  style: { padding: "0 16px 16px" }
}, Za = {
  key: 1,
  class: "jr-stack-list"
}, Qa = {
  class: "jr-chip jr-mono",
  style: { "font-size": "11px", "flex-shrink": "0" }
}, tr = { class: "jr-mini-copy" }, er = {
  class: "jr-mini-title jr-mono",
  style: { "font-size": "12.5px" }
}, nr = { class: "jr-mini-sub" }, or = /* @__PURE__ */ mt({
  __name: "BriefView",
  props: {
    digest: {},
    digestUpdatedAt: {},
    digestLag: {},
    stats: {},
    events: {},
    tasks: {},
    artifacts: {},
    frontier: {},
    control: {},
    needs: {},
    quiet: {},
    taskTitle: { type: Function },
    now: {},
    canEdit: { type: Boolean },
    saving: { type: Boolean }
  },
  emits: ["openEntry", "openTask", "switchView", "openComposer", "openDigestModal", "transitionTask"],
  setup(t, { emit: n }) {
    const o = t, s = n, c = q("active"), l = z(() => o.tasks.filter((j) => j.status === "blocked")), g = z(() => o.events.filter((j) => ht(j) === "blocker").slice(0, 4)), p = z(() => o.events.filter((j) => ht(j) === "decision").slice(0, 4)), h = z(() => o.events.filter((j) => ["milestone", "checkpoint"].includes(ht(j))).slice(0, 4)), b = z(() => h.value[0] || o.events[0] || null), f = z(() => o.tasks.filter((j) => j.status === "in_progress" || j.status === "blocked").sort((j, v) => v.updated_at - j.updated_at).slice(0, 12)), M = z(() => new Map(o.control.leases.map((j) => [j.task_id, j]))), S = z(() => {
      if (o.frontier.actionable?.length) {
        const j = new Map(o.tasks.map((v) => [v.id, v]));
        return o.frontier.actionable.slice(0, 12).map((v) => ({
          id: v.task_id,
          title: j.get(v.task_id)?.title || v.path?.split(">").pop()?.trim() || v.task_id,
          subtitle: v.why_now || v.path || "Ready to start",
          status: j.get(v.task_id)?.status || "open",
          updated: j.get(v.task_id)?.updated_at || 0
        }));
      }
      return o.tasks.filter((j) => j.status === "open").sort((j, v) => v.updated_at - j.updated_at).slice(0, 12).map((j) => ({
        id: j.id,
        title: j.title,
        subtitle: j.description || j.claim || "Open task",
        status: j.status,
        updated: j.updated_at
      }));
    }), O = z(() => g.value.length ? g.value.map((j) => ({
      key: `ev:${j.id}`,
      entryId: j.id,
      taskId: j.task_id || "",
      title: Et(j, o.taskTitle),
      snippet: Wt(j.body || "", 150),
      age: rt(j.ts, o.now),
      canUnblock: !!(j.task_id && o.tasks.some((v) => v.id === j.task_id && v.status === "blocked"))
    })) : l.value.slice(0, 4).map((j) => ({
      key: `t:${j.id}`,
      entryId: "",
      taskId: j.id,
      title: j.title,
      snippet: Wt(j.description || j.claim || "Waiting for review or resolution.", 150),
      age: rt(j.updated_at, o.now),
      canUnblock: !0
    }))), P = z(() => Gt(o.digest));
    return (j, v) => (a(), i("div", os, [
      e("div", ss, [
        e("section", as, [
          e("div", rs, [
            e("div", is, [
              e("div", ls, [
                e("div", ds, [
                  v[14] || (v[14] = e("span", { class: "jr-kicker-label" }, "Executive Summary", -1)),
                  t.digestUpdatedAt ? (a(), i("span", cs, [
                    U(" Updated " + u(r(rt)(t.digestUpdatedAt, t.now)) + " ", 1),
                    t.stats.lastSeq ? (a(), i(N, { key: 0 }, [
                      U(" · #" + u(t.stats.lastSeq.toLocaleString()), 1)
                    ], 64)) : m("", !0)
                  ])) : m("", !0),
                  t.digestLag >= 25 ? (a(), i("span", us, u(t.digestLag) + " new entries since summary ", 1)) : m("", !0)
                ]),
                t.digest ? (a(), i("div", {
                  key: 0,
                  class: "jr-prose",
                  innerHTML: P.value
                }, null, 8, ps)) : (a(), i("p", bs, " No summary written yet. Add an executive summary so anyone opening this journal immediately knows where things stand. "))
              ]),
              t.canEdit ? (a(), i("div", vs, [
                e("button", {
                  type: "button",
                  class: "jr-btn-secondary jr-btn-sm",
                  disabled: t.saving,
                  onClick: v[0] || (v[0] = (d) => s("openDigestModal"))
                }, [
                  E(r(L), {
                    icon: "tabler:pencil",
                    "aria-hidden": "true"
                  }),
                  U(" " + u(t.digest ? "Edit summary" : "Write summary"), 1)
                ], 8, gs),
                e("button", {
                  type: "button",
                  class: "jr-btn-secondary jr-btn-sm",
                  disabled: t.saving,
                  onClick: v[1] || (v[1] = (d) => s("openComposer", "checkpoint"))
                }, [
                  E(r(L), {
                    icon: "tabler:flag",
                    "aria-hidden": "true"
                  }),
                  v[15] || (v[15] = U(" Checkpoint ", -1))
                ], 8, hs)
              ])) : m("", !0)
            ])
          ]),
          b.value ? (a(), i("div", fs, [
            e("div", ys, [
              e("span", {
                class: F(["jr-kind", `kind-${r(At)(b.value.event_type)}`])
              }, u(r(It)(b.value.event_type)), 3),
              e("span", ks, u(r(Et)(b.value, t.taskTitle)), 1),
              e("span", ms, " #" + u(b.value.seq.toLocaleString()) + " · " + u(r(rt)(b.value.ts, t.now)), 1)
            ]),
            e("button", {
              type: "button",
              class: "jr-btn-ghost",
              onClick: v[2] || (v[2] = (d) => s("openEntry", b.value.id))
            }, [
              v[16] || (v[16] = U(" Read update ", -1)),
              E(r(L), {
                icon: "tabler:arrow-up-right",
                "aria-hidden": "true"
              })
            ])
          ])) : m("", !0)
        ]),
        e("section", ws, [
          e("button", {
            type: "button",
            class: "jr-kpi",
            onClick: v[3] || (v[3] = (d) => s("switchView", "tasks", "blocked"))
          }, [
            e("div", null, [
              v[17] || (v[17] = e("div", { class: "jr-kpi-label" }, "Active Blockers", -1)),
              e("div", {
                class: "jr-kpi-val jr-tnum",
                style: Ie(l.value.length ? { color: "var(--jr-blocker)" } : void 0)
              }, u(l.value.length), 5),
              e("div", js, u(t.needs.length) + " items need attention", 1)
            ]),
            e("span", $s, [
              E(r(L), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              })
            ])
          ]),
          e("button", {
            type: "button",
            class: "jr-kpi",
            onClick: v[4] || (v[4] = (d) => s("switchView", "timeline", "decision"))
          }, [
            e("div", null, [
              v[18] || (v[18] = e("div", { class: "jr-kpi-label" }, "Recent Decisions", -1)),
              e("div", xs, u(p.value.length), 1),
              v[19] || (v[19] = e("div", { class: "jr-kpi-sub" }, "Recorded rulings & calls", -1))
            ]),
            e("span", _s, [
              E(r(L), {
                icon: "tabler:gavel",
                "aria-hidden": "true"
              })
            ])
          ]),
          e("button", {
            type: "button",
            class: "jr-kpi",
            onClick: v[5] || (v[5] = (d) => s("switchView", "tasks"))
          }, [
            e("div", null, [
              v[20] || (v[20] = e("div", { class: "jr-kpi-label" }, "Open Tasks", -1)),
              e("div", Cs, u(r(St)(t.stats.openTasks)), 1),
              e("div", Ts, u(t.control.leases.length) + " active editing sessions", 1)
            ]),
            e("span", Ss, [
              E(r(L), {
                icon: "tabler:git-branch",
                "aria-hidden": "true"
              })
            ])
          ]),
          e("button", {
            type: "button",
            class: "jr-kpi",
            onClick: v[6] || (v[6] = (d) => s("switchView", "timeline"))
          }, [
            e("div", null, [
              v[21] || (v[21] = e("div", { class: "jr-kpi-label" }, "Journal Entries", -1)),
              e("div", Es, u(r(St)(t.stats.total)), 1),
              e("div", Ms, u(r(St)(t.stats.artifactCount)) + " linked artifacts", 1)
            ]),
            e("span", Is, [
              E(r(L), {
                icon: "tabler:notebook",
                "aria-hidden": "true"
              })
            ])
          ])
        ]),
        e("section", As, [
          e("div", zs, [
            e("div", Ls, [
              e("div", Ps, [
                E(r(L), {
                  icon: "tabler:alert-triangle",
                  style: { color: "var(--jr-blocker)" },
                  "aria-hidden": "true"
                }),
                v[22] || (v[22] = e("h2", { class: "jr-card-title" }, "Active Blockers", -1)),
                e("span", Bs, u(O.value.length), 1)
              ]),
              e("button", {
                type: "button",
                class: "jr-btn-ghost",
                onClick: v[7] || (v[7] = (d) => s("switchView", "timeline", "blocker"))
              }, "View all")
            ]),
            O.value.length ? (a(), i("div", qs, [
              (a(!0), i(N, null, K(O.value, (d) => (a(), i("div", {
                key: d.key,
                class: "jr-attn-item is-blocker"
              }, [
                e("div", Ds, [
                  e("button", {
                    type: "button",
                    class: "jr-attn-title",
                    onClick: (x) => d.entryId ? s("openEntry", d.entryId) : s("openTask", d.taskId)
                  }, u(d.title), 9, Fs),
                  e("span", Ns, u(d.age), 1)
                ]),
                d.snippet ? (a(), i("div", Us, u(d.snippet), 1)) : m("", !0),
                e("div", Rs, [
                  d.taskId ? (a(), i("button", {
                    key: 0,
                    type: "button",
                    class: "jr-chip jr-chip-link",
                    onClick: (x) => s("openTask", d.taskId)
                  }, [
                    E(r(L), {
                      icon: "tabler:git-branch",
                      "aria-hidden": "true"
                    }),
                    e("span", null, u(t.taskTitle(d.taskId) || d.taskId), 1)
                  ], 8, Ws)) : m("", !0),
                  e("div", Hs, [
                    d.entryId ? (a(), i("button", {
                      key: 0,
                      type: "button",
                      class: "jr-btn-ghost",
                      onClick: (x) => s("openEntry", d.entryId)
                    }, "Read", 8, Vs)) : m("", !0),
                    t.canEdit && d.canUnblock && d.taskId ? (a(), i("button", {
                      key: 1,
                      type: "button",
                      class: "jr-btn-secondary jr-btn-sm",
                      disabled: t.saving,
                      onClick: (x) => s("transitionTask", d.taskId, "unblock")
                    }, [
                      E(r(L), {
                        icon: "tabler:check",
                        "aria-hidden": "true"
                      }),
                      v[23] || (v[23] = U(" Unblock ", -1))
                    ], 8, Gs)) : m("", !0)
                  ])
                ])
              ]))), 128))
            ])) : (a(), i("div", Os, [
              E(bt, {
                icon: "tabler:circle-check",
                title: "No active blockers",
                hint: "Nothing is currently waiting on a blocker."
              })
            ]))
          ]),
          e("div", Ks, [
            e("div", Js, [
              e("div", Ys, [
                E(r(L), {
                  icon: "tabler:gavel",
                  style: { color: "var(--jr-decision)" },
                  "aria-hidden": "true"
                }),
                v[24] || (v[24] = e("h2", { class: "jr-card-title" }, "Recent Decisions", -1)),
                e("span", Xs, u(p.value.length), 1)
              ]),
              e("button", {
                type: "button",
                class: "jr-btn-ghost",
                onClick: v[8] || (v[8] = (d) => s("switchView", "timeline", "decision"))
              }, "View all")
            ]),
            p.value.length ? (a(), i("div", Qs, [
              (a(!0), i(N, null, K(p.value, (d) => (a(), i("button", {
                key: d.id,
                type: "button",
                class: "jr-attn-item is-decision",
                onClick: (x) => s("openEntry", d.id)
              }, [
                e("div", ea, [
                  e("span", na, u(r(Et)(d, t.taskTitle)), 1),
                  e("span", oa, "#" + u(d.seq.toLocaleString()), 1)
                ]),
                d.body ? (a(), i("div", sa, u(r(Wt)(d.body, 140)), 1)) : m("", !0),
                e("div", aa, [
                  e("span", ra, u([r(Ot)(d), r(rt)(d.ts, t.now)].filter(Boolean).join(" · ")), 1),
                  d.tags?.[0] ? (a(), i("span", ia, "#" + u(d.tags[0]), 1)) : m("", !0)
                ])
              ], 8, ta))), 128))
            ])) : (a(), i("div", Zs, [
              E(bt, {
                icon: "tabler:gavel",
                title: "No decisions recorded yet",
                hint: "Record key decisions so teammates and agents share the same context."
              })
            ]))
          ])
        ]),
        e("section", la, [
          e("div", da, [
            v[26] || (v[26] = e("div", { class: "jr-card-title-group" }, [
              e("h2", { class: "jr-card-title" }, "Active Work & Next Up")
            ], -1)),
            e("div", ca, [
              e("div", ua, [
                e("button", {
                  type: "button",
                  role: "tab",
                  "aria-selected": c.value === "active",
                  class: F(["jr-subtab", { active: c.value === "active" }]),
                  onClick: v[9] || (v[9] = (d) => c.value = "active")
                }, " Active (" + u(f.value.length) + ") ", 11, pa),
                e("button", {
                  type: "button",
                  role: "tab",
                  "aria-selected": c.value === "ready",
                  class: F(["jr-subtab", { active: c.value === "ready" }]),
                  onClick: v[10] || (v[10] = (d) => c.value = "ready")
                }, " Ready Next (" + u(S.value.length) + ") ", 11, ba),
                e("button", {
                  type: "button",
                  role: "tab",
                  "aria-selected": c.value === "stale",
                  class: F(["jr-subtab", { active: c.value === "stale" }]),
                  onClick: v[11] || (v[11] = (d) => c.value = "stale")
                }, " Stale (" + u(t.quiet.length) + ") ", 11, va)
              ]),
              e("button", {
                type: "button",
                class: "jr-btn-ghost",
                onClick: v[12] || (v[12] = (d) => s("switchView", "tasks"))
              }, [
                v[25] || (v[25] = U(" All tasks ", -1)),
                E(r(L), {
                  icon: "tabler:arrow-up-right",
                  "aria-hidden": "true"
                })
              ])
            ])
          ]),
          c.value === "active" ? (a(), i("div", ga, [
            f.value.length ? m("", !0) : (a(), i("div", ha, " No tasks are currently in progress or blocked. ")),
            (a(!0), i(N, null, K(f.value, (d) => (a(), i("div", {
              key: d.id,
              class: "jr-work-row"
            }, [
              e("span", {
                class: F(["jr-dot", `st-${d.status}`]),
                "aria-hidden": "true"
              }, null, 2),
              e("button", {
                type: "button",
                class: "jr-work-main",
                onClick: (x) => s("openTask", d.id)
              }, [
                e("span", ya, u(d.title), 1),
                e("span", ka, u([d.parent_task_id ? t.taskTitle(d.parent_task_id) : "", r(Wt)(d.claim || d.description, 120)].filter(Boolean).join(" · ") || "Open branch details"), 1)
              ], 8, fa),
              e("div", ma, [
                M.value.get(d.id) ? (a(), i("span", wa, [
                  v[27] || (v[27] = e("span", {
                    class: "jr-pulse",
                    "aria-hidden": "true"
                  }, null, -1)),
                  U(" " + u(r(Mt)(M.value.get(d.id).agent_id).label) + " ", 1),
                  r(ve)(M.value.get(d.id).remaining_s) ? (a(), i(N, { key: 0 }, [
                    U(" · " + u(r(ve)(M.value.get(d.id).remaining_s)), 1)
                  ], 64)) : m("", !0)
                ])) : (a(), i("span", {
                  key: 1,
                  class: F(["jr-status", `st-${d.status}`])
                }, u(r(Qt)(d.status)), 3)),
                e("span", ja, u(r(rt)(d.updated_at, t.now)), 1)
              ])
            ]))), 128))
          ])) : c.value === "ready" ? (a(), i("div", $a, [
            S.value.length ? m("", !0) : (a(), i("div", xa, " No queued tasks waiting to start. ")),
            (a(!0), i(N, null, K(S.value, (d) => (a(), i("div", {
              key: d.id,
              class: "jr-work-row"
            }, [
              v[29] || (v[29] = e("span", {
                class: "jr-dot",
                "aria-hidden": "true"
              }, null, -1)),
              e("button", {
                type: "button",
                class: "jr-work-main",
                onClick: (x) => s("openTask", d.id)
              }, [
                e("span", Ca, u(d.title), 1),
                e("span", Ta, u(d.subtitle), 1)
              ], 8, _a),
              e("div", Sa, [
                v[28] || (v[28] = e("span", { class: "jr-status" }, "Ready next", -1)),
                t.canEdit ? (a(), i("button", {
                  key: 0,
                  type: "button",
                  class: "jr-btn-secondary jr-btn-sm",
                  disabled: t.saving,
                  onClick: (x) => s("transitionTask", d.id, "start")
                }, " Start ", 8, Ea)) : m("", !0)
              ])
            ]))), 128))
          ])) : (a(), i("div", Ma, [
            t.quiet.length ? m("", !0) : (a(), i("div", Ia, " Everything in this journal has recent activity. ")),
            (a(!0), i(N, null, K(t.quiet, (d) => (a(), i("div", {
              key: d.root.id,
              class: "jr-work-row"
            }, [
              v[31] || (v[31] = e("span", {
                class: "jr-dot",
                "aria-hidden": "true"
              }, null, -1)),
              e("button", {
                type: "button",
                class: "jr-work-main",
                onClick: (x) => s("openTask", d.root.id)
              }, [
                e("span", za, u(d.root.title), 1),
                e("span", La, u(d.open) + " open of " + u(d.tasks) + " tasks · quiet since " + u(r(rt)(d.lastActivityAt, t.now)), 1)
              ], 8, Aa),
              e("div", Pa, [
                v[30] || (v[30] = e("span", { class: "jr-status st-stale" }, "Stale", -1)),
                t.canEdit ? (a(), i("button", {
                  key: 0,
                  type: "button",
                  class: "jr-btn-secondary jr-btn-sm",
                  disabled: t.saving,
                  onClick: (x) => s("transitionTask", d.root.id, "fold")
                }, " Archive ", 8, Ba)) : m("", !0)
              ])
            ]))), 128))
          ]))
        ]),
        e("section", Oa, [
          e("div", qa, [
            e("div", Da, [
              e("div", Fa, [
                E(r(L), {
                  icon: "tabler:flag",
                  style: { color: "var(--jr-milestone)" },
                  "aria-hidden": "true"
                }),
                v[32] || (v[32] = e("h2", { class: "jr-card-title" }, "Recent Milestones & Checkpoints", -1))
              ]),
              e("button", {
                type: "button",
                class: "jr-btn-ghost",
                onClick: v[13] || (v[13] = (d) => s("switchView", "timeline"))
              }, "Timeline")
            ]),
            h.value.length ? (a(), i("div", Ua, [
              (a(!0), i(N, null, K(h.value, (d) => (a(), i("button", {
                key: d.id,
                type: "button",
                class: "jr-mini-row",
                onClick: (x) => s("openEntry", d.id)
              }, [
                e("span", {
                  class: F(["jr-kind", `kind-${r(At)(d.event_type)}`])
                }, u(r(It)(d.event_type)), 3),
                e("span", Wa, [
                  e("span", Ha, u(d.title || r(Et)(d, t.taskTitle)), 1),
                  e("span", Va, u([r(Ot)(d), r(rt)(d.ts, t.now), `#${d.seq.toLocaleString()}`].filter(Boolean).join(" · ")), 1)
                ])
              ], 8, Ra))), 128))
            ])) : (a(), i("div", Na, [
              E(bt, {
                icon: "tabler:flag",
                title: "No milestones yet",
                hint: "Log a milestone or checkpoint to mark verified progress."
              })
            ]))
          ]),
          e("div", Ga, [
            e("div", Ka, [
              e("div", Ja, [
                E(r(L), {
                  icon: "tabler:paperclip",
                  "aria-hidden": "true"
                }),
                v[33] || (v[33] = e("h2", { class: "jr-card-title" }, "Linked Artifacts", -1)),
                e("span", Ya, u(r(St)(t.stats.artifactCount)), 1)
              ])
            ]),
            t.artifacts.length ? (a(), i("div", Za, [
              (a(!0), i(N, null, K(t.artifacts.slice(0, 5), (d) => (a(), i("div", {
                key: d.id,
                class: "jr-mini-row"
              }, [
                e("span", Qa, u(d.kind || d.artifact_type || "File"), 1),
                e("span", tr, [
                  e("span", er, u(d.title || d.name || d.path || d.ref || d.id), 1),
                  e("span", nr, u([d.path || d.uri, r(rt)(d.created_at, t.now)].filter(Boolean).join(" · ")), 1)
                ])
              ]))), 128))
            ])) : (a(), i("div", Xa, [
              E(bt, {
                icon: "tabler:file",
                title: "No linked artifacts",
                hint: "Commits, reports, and files attached to this journal appear here."
              })
            ]))
          ])
        ])
      ])
    ]));
  }
}), sr = { class: "jr-modal-head" }, ar = { class: "jr-modal-body" }, rr = { class: "jr-modal-foot" }, ir = { style: { display: "flex", gap: "8px" } }, lr = ["disabled"], dr = /* @__PURE__ */ mt({
  __name: "DigestModal",
  props: {
    digest: {},
    saving: { type: Boolean }
  },
  emits: ["close", "save"],
  setup(t, { emit: n }) {
    const o = t, s = n, c = q(o.digest);
    function l() {
      !c.value.trim() || o.saving || s("save", c.value.trim());
    }
    return (g, p) => (a(), i("div", {
      class: "jr-scrim center",
      onClick: p[4] || (p[4] = (h) => s("close"))
    }, [
      e("div", {
        class: "jr-modal",
        role: "dialog",
        "aria-label": "Edit executive summary",
        onClick: p[3] || (p[3] = Ht(() => {
        }, ["stop"]))
      }, [
        e("header", sr, [
          p[5] || (p[5] = e("strong", { style: { "font-family": "var(--kx-font-heading)", "font-size": "16px" } }, "Edit Executive Summary", -1)),
          e("button", {
            type: "button",
            class: "jr-icon-btn",
            "aria-label": "Close",
            onClick: p[0] || (p[0] = (h) => s("close"))
          }, [
            E(r(L), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ])
        ]),
        e("div", ar, [
          e("div", null, [
            p[6] || (p[6] = e("label", {
              class: "jr-label",
              for: "jr-digest-text"
            }, "Current summary (Markdown supported)", -1)),
            gt(e("textarea", {
              id: "jr-digest-text",
              "onUpdate:modelValue": p[1] || (p[1] = (h) => c.value = h),
              class: "jr-textarea",
              style: { "min-height": "180px" },
              placeholder: "Summarize where the project stands, key decisions, and what happens next…"
            }, null, 512), [
              [Ut, c.value]
            ])
          ])
        ]),
        e("footer", rr, [
          p[7] || (p[7] = e("span", { style: { "font-size": "12px", color: "var(--p-text-muted-color)" } }, "Shown at the top of Brief and Preview cards", -1)),
          e("div", ir, [
            e("button", {
              type: "button",
              class: "jr-btn-secondary",
              onClick: p[2] || (p[2] = (h) => s("close"))
            }, "Cancel"),
            e("button", {
              type: "button",
              class: "jr-btn-primary",
              disabled: !c.value.trim() || t.saving,
              onClick: l
            }, [
              E(r(L), {
                icon: t.saving ? "tabler:loader-2" : "tabler:check",
                class: F({ spin: t.saving }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              U(" " + u(t.saving ? "Saving…" : "Save summary"), 1)
            ], 8, lr)
          ])
        ])
      ])
    ]));
  }
}), cr = { class: "jr-modal-head" }, ur = { class: "jr-modal-body" }, pr = {
  class: "jr-pills",
  role: "radiogroup",
  "aria-label": "Entry type"
}, br = ["aria-checked", "onClick"], vr = ["placeholder", "onKeydown"], gr = { style: { display: "flex", "align-items": "center", "justify-content": "space-between", "margin-bottom": "6px" } }, hr = { class: "jr-subtabs" }, fr = ["innerHTML"], yr = { class: "jr-two-fields" }, kr = ["value"], mr = { class: "jr-modal-foot" }, wr = { style: { display: "flex", gap: "8px" } }, jr = ["disabled"], $r = /* @__PURE__ */ mt({
  __name: "EntryComposerModal",
  props: {
    initialKind: {},
    initialTaskId: {},
    tasks: {},
    saving: { type: Boolean }
  },
  emits: ["close", "submit"],
  setup(t, { emit: n }) {
    const o = t, s = n, c = q(o.initialKind), l = q(""), g = q(""), p = q(o.initialTaskId || ""), h = q(""), b = q(!1), f = [
      { id: "note", label: "Note", placeholder: "Quick note or observation…" },
      { id: "decision", label: "Decision", placeholder: "What was decided and why?" },
      { id: "milestone", label: "Milestone", placeholder: "What milestone just landed?" },
      { id: "checkpoint", label: "Checkpoint", placeholder: "Summary of current verified state…" },
      { id: "blocker", label: "Blocker", placeholder: "What is blocked and what unblocks it?" },
      { id: "finding", label: "Finding", placeholder: "What did you observe or verify?" },
      { id: "handoff", label: "Handoff", placeholder: "Context for the next person or agent…" }
    ], M = z(() => f.find((j) => j.id === c.value) || f[0]), S = z(() => Gt(g.value || "*Nothing written yet.*")), O = z(() => !!l.value.trim() && !o.saving);
    function P() {
      if (!O.value) return;
      const j = h.value.split(",").map((v) => v.trim()).filter(Boolean);
      s("submit", {
        event_type: c.value,
        title: l.value.trim(),
        body: g.value.trim() || void 0,
        task_id: p.value || void 0,
        tags: j.length ? j : void 0
      });
    }
    return (j, v) => (a(), i("div", {
      class: "jr-scrim center",
      onClick: v[9] || (v[9] = (d) => s("close"))
    }, [
      e("div", {
        class: "jr-modal",
        role: "dialog",
        "aria-label": "Log journal entry",
        onClick: v[8] || (v[8] = Ht(() => {
        }, ["stop"]))
      }, [
        e("header", cr, [
          v[10] || (v[10] = e("strong", { style: { "font-family": "var(--kx-font-heading)", "font-size": "16px" } }, "Log Journal Entry", -1)),
          e("button", {
            type: "button",
            class: "jr-icon-btn",
            "aria-label": "Close",
            onClick: v[0] || (v[0] = (d) => s("close"))
          }, [
            E(r(L), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ])
        ]),
        e("div", ur, [
          e("div", null, [
            v[11] || (v[11] = e("label", { class: "jr-label" }, "Entry type", -1)),
            e("div", pr, [
              (a(), i(N, null, K(f, (d) => e("button", {
                key: d.id,
                type: "button",
                role: "radio",
                "aria-checked": c.value === d.id,
                class: F(["jr-pill", { active: c.value === d.id }]),
                onClick: (x) => c.value = d.id
              }, u(d.label), 11, br)), 64))
            ])
          ]),
          e("div", null, [
            v[12] || (v[12] = e("label", {
              class: "jr-label",
              for: "jr-comp-title"
            }, "Title", -1)),
            gt(e("input", {
              id: "jr-comp-title",
              "onUpdate:modelValue": v[1] || (v[1] = (d) => l.value = d),
              type: "text",
              class: "jr-field",
              placeholder: M.value.placeholder,
              onKeydown: [
                He(Ht(P, ["meta"]), ["enter"]),
                He(Ht(P, ["ctrl"]), ["enter"])
              ]
            }, null, 40, vr), [
              [Ut, l.value]
            ])
          ]),
          e("div", null, [
            e("div", gr, [
              v[13] || (v[13] = e("label", {
                class: "jr-label",
                for: "jr-comp-body",
                style: { margin: "0" }
              }, "Details (Markdown supported)", -1)),
              e("div", hr, [
                e("button", {
                  type: "button",
                  class: F(["jr-subtab", { active: !b.value }]),
                  onClick: v[2] || (v[2] = (d) => b.value = !1)
                }, "Write", 2),
                e("button", {
                  type: "button",
                  class: F(["jr-subtab", { active: b.value }]),
                  onClick: v[3] || (v[3] = (d) => b.value = !0)
                }, "Preview", 2)
              ])
            ]),
            b.value ? (a(), i("div", {
              key: 0,
              class: "jr-prose",
              style: { "min-height": "136px", padding: "12px", "border-radius": "var(--kx-radius-6)", border: "1px solid var(--p-content-border-color)", background: "var(--kx-surface-1)" },
              innerHTML: S.value
            }, null, 8, fr)) : gt((a(), i("textarea", {
              key: 1,
              id: "jr-comp-body",
              "onUpdate:modelValue": v[4] || (v[4] = (d) => g.value = d),
              class: "jr-textarea",
              placeholder: "Add rationale, measurements, code snippets, or next steps…"
            }, null, 512)), [
              [Ut, g.value]
            ])
          ]),
          e("div", yr, [
            e("div", null, [
              v[15] || (v[15] = e("label", {
                class: "jr-label",
                for: "jr-comp-task"
              }, "Link to task (optional)", -1)),
              gt(e("select", {
                id: "jr-comp-task",
                "onUpdate:modelValue": v[5] || (v[5] = (d) => p.value = d),
                class: "jr-select",
                style: { width: "100%" }
              }, [
                v[14] || (v[14] = e("option", { value: "" }, "No linked task", -1)),
                (a(!0), i(N, null, K(t.tasks.slice(0, 100), (d) => (a(), i("option", {
                  key: d.id,
                  value: d.id
                }, u(d.title), 9, kr))), 128))
              ], 512), [
                [wn, p.value]
              ])
            ]),
            e("div", null, [
              v[16] || (v[16] = e("label", {
                class: "jr-label",
                for: "jr-comp-tags"
              }, "Tags (comma separated)", -1)),
              gt(e("input", {
                id: "jr-comp-tags",
                "onUpdate:modelValue": v[6] || (v[6] = (d) => h.value = d),
                type: "text",
                class: "jr-field",
                placeholder: "e.g. architecture, release"
              }, null, 512), [
                [Ut, h.value]
              ])
            ])
          ])
        ]),
        e("footer", mr, [
          v[17] || (v[17] = e("span", { style: { "font-size": "12px", color: "var(--p-text-muted-color)" } }, "Saved to journal timeline", -1)),
          e("div", wr, [
            e("button", {
              type: "button",
              class: "jr-btn-secondary",
              onClick: v[7] || (v[7] = (d) => s("close"))
            }, "Cancel"),
            e("button", {
              type: "button",
              class: "jr-btn-primary",
              disabled: !O.value,
              onClick: P
            }, [
              E(r(L), {
                icon: t.saving ? "tabler:loader-2" : "tabler:check",
                class: F({ spin: t.saving }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              U(" " + u(t.saving ? "Publishing…" : `Publish ${M.value.label}`), 1)
            ], 8, jr)
          ])
        ])
      ])
    ]));
  }
}), xr = { class: "jr-drawer-head" }, _r = {
  key: 0,
  style: { display: "flex", "align-items": "center", gap: "8px" }
}, Cr = {
  class: "jr-mono",
  style: { "font-size": "12px", color: "var(--p-text-muted-color)" }
}, Tr = {
  key: 1,
  style: { "font-weight": "600", "font-size": "14px" }
}, Sr = { style: { display: "flex", "align-items": "center", gap: "6px" } }, Er = { class: "jr-drawer-body" }, Mr = {
  key: 0,
  class: "kx-loading"
}, Ir = { style: { margin: "0 0 8px", "font-family": "var(--kx-font-heading)", "font-size": "20px", "line-height": "1.3" } }, Ar = { class: "jr-entry-meta" }, zr = {
  key: 0,
  class: "jr-author"
}, Lr = { class: "jr-avatar" }, Pr = ["innerHTML"], Br = {
  key: 1,
  style: { margin: "0", color: "var(--p-text-muted-color)", "font-size": "13.5px" }
}, Or = { style: { "border-top": "1px solid var(--p-content-border-color)", "padding-top": "16px", display: "flex", "flex-direction": "column", gap: "10px" } }, qr = { class: "jr-conn-label" }, Dr = { class: "jr-conn-label" }, Fr = { class: "jr-conn-label" }, Nr = { key: 3 }, Ur = { style: { display: "flex", gap: "6px", "flex-wrap": "wrap" } }, Rr = {
  key: 4,
  style: { display: "flex", gap: "6px", "flex-wrap": "wrap" }
}, Wr = { style: { display: "flex", gap: "8px", "margin-top": "auto", "padding-top": "14px", "border-top": "1px solid var(--p-content-border-color)", "flex-wrap": "wrap" } }, Hr = /* @__PURE__ */ mt({
  __name: "EntryReaderDrawer",
  props: {
    event: {},
    loading: { type: Boolean },
    error: {},
    taskTitle: { type: Function },
    now: {},
    canEdit: { type: Boolean }
  },
  emits: ["close", "openTask", "openEntry", "openGraph", "followUp", "copySeq"],
  setup(t, { emit: n }) {
    const o = t, s = n, c = z(() => o.event ? Et(o.event, o.taskTitle) : ""), l = z(() => o.event ? Ot(o.event) : ""), g = z(() => o.event?.actor_id ? Mt(o.event.actor_id).initials : "JR"), p = z(() => o.event?.body ? Gt(o.event.body) : "");
    return (h, b) => (a(), i("div", {
      class: "jr-scrim",
      onClick: b[8] || (b[8] = (f) => s("close"))
    }, [
      e("aside", {
        class: "jr-drawer",
        role: "dialog",
        "aria-label": "Entry reader",
        onClick: b[7] || (b[7] = Ht(() => {
        }, ["stop"]))
      }, [
        e("header", xr, [
          t.event ? (a(), i("div", _r, [
            e("span", {
              class: F(["jr-kind", `kind-${r(At)(t.event.event_type)}`])
            }, u(r(It)(t.event.event_type)), 3),
            e("span", Cr, "#" + u(t.event.seq.toLocaleString()), 1)
          ])) : (a(), i("span", Tr, "Entry")),
          e("div", Sr, [
            t.event ? (a(), i("button", {
              key: 0,
              type: "button",
              class: "jr-btn-secondary jr-btn-sm",
              onClick: b[0] || (b[0] = (f) => s("copySeq", t.event.seq))
            }, " Copy #seq ")) : m("", !0),
            e("button", {
              type: "button",
              class: "jr-icon-btn",
              "aria-label": "Close",
              onClick: b[1] || (b[1] = (f) => s("close"))
            }, [
              E(r(L), {
                icon: "tabler:x",
                "aria-hidden": "true"
              })
            ])
          ])
        ]),
        e("div", Er, [
          t.loading && !t.event ? (a(), i("div", Mr, [
            E(r(L), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            b[9] || (b[9] = U(" Loading entry… ", -1))
          ])) : t.error ? (a(), J(bt, {
            key: 1,
            icon: "tabler:alert-triangle",
            title: "Could not open entry",
            hint: t.error
          }, null, 8, ["hint"])) : t.event ? (a(), i(N, { key: 2 }, [
            e("div", null, [
              e("h2", Ir, u(c.value), 1),
              e("div", Ar, [
                l.value ? (a(), i("span", zr, [
                  e("span", Lr, u(g.value), 1),
                  U(" " + u(l.value), 1)
                ])) : m("", !0),
                e("span", null, u([r(Jo)(t.event.ts), r(rt)(t.event.ts, t.now)].filter(Boolean).join(" · ")), 1)
              ])
            ]),
            p.value ? (a(), i("div", {
              key: 0,
              class: "jr-prose",
              innerHTML: p.value
            }, null, 8, Pr)) : (a(), i("p", Br, "No additional prose recorded for this entry.")),
            e("div", Or, [
              b[14] || (b[14] = e("h3", {
                class: "jr-section-title",
                style: { margin: "0" }
              }, "Provenance & Context", -1)),
              t.event.task_id ? (a(), i("button", {
                key: 0,
                type: "button",
                class: "jr-conn-row",
                onClick: b[2] || (b[2] = (f) => s("openTask", t.event.task_id))
              }, [
                b[10] || (b[10] = e("span", { class: "jr-conn-rel" }, "Task", -1)),
                e("span", qr, u(t.taskTitle(t.event.task_id) || t.event.task_id), 1),
                E(r(L), {
                  icon: "tabler:chevron-right",
                  "aria-hidden": "true"
                })
              ])) : m("", !0),
              t.event.supersedes_event_id ? (a(), i("button", {
                key: 1,
                type: "button",
                class: "jr-conn-row",
                onClick: b[3] || (b[3] = (f) => s("openEntry", t.event.supersedes_event_id))
              }, [
                b[11] || (b[11] = e("span", { class: "jr-conn-rel rel-supersedes" }, "Supersedes", -1)),
                e("span", Dr, u(t.event.supersedes_event_id), 1),
                E(r(L), {
                  icon: "tabler:chevron-right",
                  "aria-hidden": "true"
                })
              ])) : m("", !0),
              t.event.superseded_by_event_id ? (a(), i("button", {
                key: 2,
                type: "button",
                class: "jr-conn-row",
                onClick: b[4] || (b[4] = (f) => s("openEntry", t.event.superseded_by_event_id))
              }, [
                b[12] || (b[12] = e("span", { class: "jr-conn-rel rel-supersedes" }, "Superseded by", -1)),
                e("span", Fr, u(t.event.superseded_by_event_id), 1),
                E(r(L), {
                  icon: "tabler:chevron-right",
                  "aria-hidden": "true"
                })
              ])) : m("", !0),
              t.event.linked_file_paths?.length ? (a(), i("div", Nr, [
                b[13] || (b[13] = e("div", { class: "jr-label" }, "Linked files", -1)),
                e("div", Ur, [
                  (a(!0), i(N, null, K(t.event.linked_file_paths, (f) => (a(), i("span", {
                    key: f,
                    class: "jr-chip jr-mono",
                    style: { "font-size": "11.5px" }
                  }, [
                    E(r(L), {
                      icon: "tabler:file",
                      "aria-hidden": "true"
                    }),
                    U(" " + u(f), 1)
                  ]))), 128))
                ])
              ])) : m("", !0),
              t.event.tags?.length ? (a(), i("div", Rr, [
                (a(!0), i(N, null, K(t.event.tags, (f) => (a(), i("span", {
                  key: f,
                  class: "jr-chip"
                }, "#" + u(f), 1))), 128))
              ])) : m("", !0)
            ]),
            e("div", Wr, [
              t.canEdit ? (a(), i("button", {
                key: 0,
                type: "button",
                class: "jr-btn-primary jr-btn-sm",
                onClick: b[5] || (b[5] = (f) => s("followUp", "note", t.event.task_id))
              }, [
                E(r(L), {
                  icon: "tabler:plus",
                  "aria-hidden": "true"
                }),
                b[15] || (b[15] = U(" Add follow-up note ", -1))
              ])) : m("", !0),
              e("button", {
                type: "button",
                class: "jr-btn-secondary jr-btn-sm",
                onClick: b[6] || (b[6] = (f) => s("openGraph"))
              }, [
                b[16] || (b[16] = U(" View in Graph ", -1)),
                E(r(L), {
                  icon: "tabler:arrow-up-right",
                  "aria-hidden": "true"
                })
              ])
            ])
          ], 64)) : m("", !0)
        ])
      ])
    ]));
  }
}), Vr = { style: { padding: "12px 16px", "border-bottom": "1px solid var(--p-content-border-color)", display: "flex", "align-items": "center", gap: "10px" } }, Gr = ["value"], Kr = { class: "jr-subtabs" }, Jr = {
  class: "jr-modal-body",
  style: { padding: "12px 14px", gap: "14px" }
}, Yr = {
  key: 0,
  style: { margin: "0", color: "var(--jr-blocker)", "font-size": "13px" }
}, Xr = {
  key: 1,
  class: "kx-loading"
}, Zr = {
  key: 2,
  style: { margin: "6px 8px", color: "var(--p-text-muted-color)", "font-size": "13px" }
}, Qr = { key: 0 }, ti = ["onClick"], ei = { style: { flex: "1", "min-width": "0" } }, ni = { style: { "font-size": "13.5px", "font-weight": "600", color: "var(--p-text-color)" } }, oi = {
  key: 0,
  style: { "font-size": "12px", color: "var(--p-text-muted-color)", overflow: "hidden", "text-overflow": "ellipsis", "white-space": "nowrap" }
}, si = {
  class: "jr-mono",
  style: { "font-size": "11px", color: "var(--p-text-muted-color)", "flex-shrink": "0" }
}, ai = { key: 1 }, ri = ["onClick"], ii = { style: { flex: "1", "min-width": "0" } }, li = { style: { "font-size": "13.5px", "font-weight": "600", color: "var(--p-text-color)" } }, di = {
  key: 0,
  style: { "font-size": "12px", color: "var(--p-text-muted-color)", overflow: "hidden", "text-overflow": "ellipsis", "white-space": "nowrap" }
}, ci = {
  key: 2,
  style: { margin: "6px 8px", color: "var(--p-text-muted-color)", "font-size": "13px" }
}, ui = /* @__PURE__ */ mt({
  __name: "GlobalSearchModal",
  props: {
    query: {},
    searchMode: {},
    matchedTasks: {},
    matchedFacts: {},
    searching: { type: Boolean },
    searchError: {},
    taskTitle: { type: Function }
  },
  emits: ["update:query", "update:searchMode", "openEntry", "openTask", "close"],
  setup(t, { emit: n }) {
    const o = n, s = q(null);
    return Xe(() => void Dn(() => s.value?.focus())), (c, l) => (a(), i("div", {
      class: "jr-scrim center",
      onClick: l[5] || (l[5] = (g) => o("close"))
    }, [
      e("div", {
        class: "jr-modal",
        role: "dialog",
        "aria-label": "Search journal",
        onClick: l[4] || (l[4] = Ht(() => {
        }, ["stop"]))
      }, [
        e("div", Vr, [
          E(r(L), {
            icon: "tabler:search",
            style: { width: "16px", height: "16px", color: "var(--p-text-muted-color)", "flex-shrink": "0" },
            "aria-hidden": "true"
          }),
          e("input", {
            ref_key: "inputEl",
            ref: s,
            type: "search",
            value: t.query,
            placeholder: "Search entries, decisions, tasks, or commits…",
            "aria-label": "Search journal",
            style: { flex: "1", border: "0", background: "none", "font-size": "14.5px", outline: "none", color: "var(--p-text-color)" },
            onInput: l[0] || (l[0] = (g) => o("update:query", g.target.value))
          }, null, 40, Gr),
          e("div", Kr, [
            e("button", {
              type: "button",
              class: F(["jr-subtab", { active: t.searchMode === "semantic" }]),
              onClick: l[1] || (l[1] = (g) => o("update:searchMode", "semantic"))
            }, " Smart ", 2),
            e("button", {
              type: "button",
              class: F(["jr-subtab", { active: t.searchMode === "text" }]),
              onClick: l[2] || (l[2] = (g) => o("update:searchMode", "text"))
            }, " Exact ", 2)
          ]),
          e("button", {
            type: "button",
            class: "jr-icon-btn",
            "aria-label": "Close search",
            onClick: l[3] || (l[3] = (g) => o("close"))
          }, [
            E(r(L), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ])
        ]),
        e("div", Jr, [
          t.searchError ? (a(), i("p", Yr, u(t.searchError), 1)) : t.searching ? (a(), i("div", Xr, [
            E(r(L), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            l[6] || (l[6] = U(" Searching… ", -1))
          ])) : t.query.trim() ? (a(), i(N, { key: 3 }, [
            t.matchedFacts.length ? (a(), i("div", Qr, [
              l[7] || (l[7] = e("div", {
                class: "jr-label",
                style: { padding: "0 10px" }
              }, "Journal Entries", -1)),
              (a(!0), i(N, null, K(t.matchedFacts.slice(0, 8), (g) => (a(), i("button", {
                key: g.id,
                type: "button",
                class: "jr-search-row",
                onClick: (p) => o("openEntry", g.id)
              }, [
                e("span", {
                  class: F(["jr-kind", `kind-${r(At)(g.event_type)}`])
                }, u(r(It)(g.event_type)), 3),
                e("div", ei, [
                  e("div", ni, u(r(Et)(g, t.taskTitle)), 1),
                  g.body ? (a(), i("div", oi, u(r(Wt)(g.body, 110)), 1)) : m("", !0)
                ]),
                e("span", si, "#" + u(g.seq.toLocaleString()), 1)
              ], 8, ti))), 128))
            ])) : m("", !0),
            t.matchedTasks.length ? (a(), i("div", ai, [
              l[8] || (l[8] = e("div", {
                class: "jr-label",
                style: { padding: "0 10px" }
              }, "Tasks", -1)),
              (a(!0), i(N, null, K(t.matchedTasks.slice(0, 6), (g) => (a(), i("button", {
                key: g.id,
                type: "button",
                class: "jr-search-row",
                onClick: (p) => o("openTask", g.id)
              }, [
                e("span", {
                  class: F(["jr-status", `st-${g.status}`])
                }, u(r(Qt)(g.status)), 3),
                e("div", ii, [
                  e("div", li, u(g.title), 1),
                  g.description ? (a(), i("div", di, u(r(Wt)(g.description, 110)), 1)) : m("", !0)
                ])
              ], 8, ri))), 128))
            ])) : m("", !0),
            !t.matchedFacts.length && !t.matchedTasks.length ? (a(), i("p", ci, " Nothing matched “" + u(t.query) + "”. Try a broader phrase or switch between Smart and Exact mode. ", 1)) : m("", !0)
          ], 64)) : (a(), i("p", Zr, " Type a phrase to search across journal entries and tasks by meaning or exact text. "))
        ])
      ])
    ]));
  }
}), Nt = 232, yt = 108, un = 132, Ue = 64, pn = 32, bn = 48;
function pi(t) {
  const n = String(t || "").toLowerCase();
  return /unblock|support|verif|evidenc|enable|enforc|prov/.test(n) ? "supports" : /block|threat|invalid|conflict|contradict/.test(n) ? "blocks" : /decid|govern|rule|shape|author/.test(n) ? "decides" : /supersed|replac|succeed/.test(n) ? "supersedes" : "part_of";
}
function bi(t) {
  return (t.label || t.kind || "related").replace(/^.*:/, "").replace(/[._-]+/g, " ").trim() || "related";
}
function vi(t) {
  return t === "decision" || t === "rule" ? 0 : t === "task" ? 1 : 2;
}
function gi(t, n, o = 24) {
  const s = t.filter((d) => !/^agent:/i.test(d.id) && d.kind.toLowerCase() !== "agent"), c = /* @__PURE__ */ new Map();
  for (const d of n)
    c.set(d.from, (c.get(d.from) || 0) + 1), c.set(d.to, (c.get(d.to) || 0) + 1);
  const l = [...s].sort((d, x) => (c.get(x.id) || 0) - (c.get(d.id) || 0) || (x.updated_at || 0) - (d.updated_at || 0)).slice(0, o), g = new Set(l.map((d) => d.id)), p = n.filter((d) => d.from !== d.to && g.has(d.from) && g.has(d.to)), h = /* @__PURE__ */ new Map();
  for (const d of p)
    h.set(d.from, (h.get(d.from) || 0) + 1), h.set(d.to, (h.get(d.to) || 0) + 1);
  const b = [[], [], []];
  for (const d of l)
    b[vi(At(d.kind))].push(d);
  const f = b.filter((d) => d.length > 0), M = [], S = /* @__PURE__ */ new Map();
  f.forEach((d, x) => {
    d.sort((C, D) => (h.get(D.id) || 0) - (h.get(C.id) || 0) || C.label.localeCompare(D.label)), d.forEach((C, D) => {
      const _ = {
        node: C,
        role: At(C.kind),
        x: pn + x * (Nt + un),
        y: bn + D * (yt + Ue),
        linkCount: h.get(C.id) || 0
      };
      M.push(_), S.set(C.id, _);
    });
  });
  const O = Math.max(1, ...f.map((d) => d.length)), P = Math.max(640, pn * 2 + Math.max(1, f.length) * Nt + Math.max(0, f.length - 1) * un), j = Math.max(420, bn * 2 + O * yt + Math.max(0, O - 1) * Ue), v = [];
  for (const d of p) {
    const x = S.get(d.from), C = S.get(d.to);
    if (!x || !C) continue;
    const D = Math.abs(x.x - C.x) < 40;
    let _, H, T, y, k, R, ot;
    if (D)
      if (Math.abs(x.y - C.y) <= yt + Ue + 10)
        _ = x.x + Nt / 2, H = x.y < C.y ? x.y + yt + 2 : x.y - 2, T = C.x + Nt / 2, y = x.y < C.y ? C.y - 4 : C.y + yt + 4, k = `M ${_} ${H} L ${T} ${y}`, R = _, ot = (H + y) / 2;
      else {
        _ = x.x + Nt + 2, H = x.y + yt / 2, T = C.x + Nt + 4, y = C.y + yt / 2;
        const at = _ + 54;
        k = `M ${_} ${H} C ${at} ${H}, ${at} ${y}, ${T} ${y}`, R = at - 8, ot = (H + y) / 2;
      }
    else if (x.x < C.x) {
      _ = x.x + Nt + 2, H = x.y + yt / 2, T = C.x - 4, y = C.y + yt / 2;
      const Z = Math.max(54, (T - _) * 0.48);
      k = `M ${_} ${H} C ${_ + Z} ${H}, ${T - Z} ${y}, ${T} ${y}`, R = (_ + T) / 2, ot = (H + y) / 2;
    } else {
      _ = x.x - 2, H = x.y + yt / 2, T = C.x + Nt + 4, y = C.y + yt / 2;
      const Z = Math.max(54, (_ - T) * 0.48);
      k = `M ${_} ${H} C ${_ - Z} ${H}, ${T + Z} ${y}, ${T} ${y}`, R = (_ + T) / 2, ot = (H + y) / 2;
    }
    const Q = bi(d);
    v.push({
      id: d.id,
      from: d.from,
      to: d.to,
      tone: pi(d.kind),
      label: Q,
      path: k,
      labelX: R,
      labelY: ot,
      pillWidth: Math.max(66, Q.length * 6.8 + 18)
    });
  }
  return { cards: M, edges: v, width: P, height: j };
}
function hi(t, n) {
  const o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set();
  if (!t) return { nodes: o, edges: s };
  o.add(t);
  for (const c of n)
    (c.from === t || c.to === t) && (o.add(c.from), o.add(c.to), s.add(c.id));
  return { nodes: o, edges: s };
}
const fi = {
  class: "jr-graph-shell",
  "aria-label": "Knowledge and decision graph"
}, yi = { class: "jr-graph-bar" }, ki = { class: "jr-graph-bar-group" }, mi = ["value"], wi = ["value"], ji = { class: "jr-pills" }, $i = ["onClick"], xi = { class: "jr-graph-bar-group" }, _i = {
  key: 0,
  class: "kx-loading kx-loading-centered",
  style: { flex: "1" }
}, Ci = { class: "kx-loading-inner" }, Ti = {
  key: 3,
  class: "jr-graph-work"
}, Si = { class: "jr-graph-note jr-tnum" }, Ei = ["width", "height", "viewBox"], Mi = ["id"], Ii = ["fill"], Ai = ["d", "stroke", "stroke-dasharray", "marker-end"], zi = ["x", "y", "width", "stroke"], Li = ["x", "y", "fill"], Pi = ["onClick"], Bi = { class: "jr-gnode-head" }, Oi = { class: "jr-gnode-kind" }, qi = {
  class: "jr-mono",
  style: { "font-size": "10.5px", color: "var(--p-text-muted-color)" }
}, Di = { class: "jr-gnode-title" }, Fi = { class: "jr-gnode-foot" }, Ni = { class: "jr-graph-hud" }, Ui = {
  class: "jr-mono",
  style: { "font-size": "11.5px", "min-width": "40px", "text-align": "center" }
}, Ri = {
  key: 0,
  class: "jr-inspector",
  "aria-label": "Selected record details"
}, Wi = { style: { display: "flex", "align-items": "center", "justify-content": "space-between", gap: "8px", "margin-bottom": "8px" } }, Hi = { style: { margin: "0 0 10px", "font-family": "var(--kx-font-heading)", "font-size": "18px", "line-height": "1.3" } }, Vi = ["innerHTML"], Gi = {
  key: 1,
  style: { margin: "0", color: "var(--p-text-muted-color)", "font-size": "13px" }
}, Ki = { style: { display: "flex", gap: "8px", "flex-wrap": "wrap" } }, Ji = { key: 0 }, Yi = { class: "jr-section-title" }, Xi = { class: "jr-count-pill jr-tnum" }, Zi = { class: "jr-conn-list" }, Qi = ["onClick"], tl = { class: "jr-conn-label" }, el = { key: 1 }, nl = { class: "jr-section-title" }, ol = { class: "jr-count-pill jr-tnum" }, sl = { class: "jr-conn-list" }, al = ["onClick"], rl = { class: "jr-conn-label" }, il = /* @__PURE__ */ mt({
  __name: "GraphView",
  props: {
    graphs: {},
    activeGraphId: {},
    graphWindow: {},
    loading: { type: Boolean },
    error: {},
    now: {}
  },
  emits: ["selectGraph", "openEntry", "openTask"],
  setup(t, { emit: n }) {
    const o = t, s = n, c = q(null), l = q("all"), g = q(!1), p = q(""), h = q(0.95), b = q({ x: 20, y: 24 });
    let f = null, M;
    const S = z(() => gi(o.graphWindow?.nodes || [], o.graphWindow?.edges || [], 24));
    kt(S, (I) => {
      if (!I.cards.length) {
        p.value = "";
        return;
      }
      I.cards.some((W) => W.node.id === p.value) || (p.value = I.cards[0].node.id);
    }, { immediate: !0 });
    const O = z(() => l.value === "all" ? S.value.cards : S.value.cards.filter((I) => I.role === l.value)), P = z(() => new Set(O.value.map((I) => I.node.id))), j = z(() => S.value.edges.filter((I) => P.value.has(I.from) && P.value.has(I.to))), v = z(() => hi(p.value, j.value)), d = z(() => S.value.cards.find((I) => I.node.id === p.value) || O.value[0] || null), x = z(() => new Map(S.value.cards.map((I) => [I.node.id, I]))), C = z(() => d.value ? S.value.edges.filter((I) => I.to === d.value.node.id) : []), D = z(() => d.value ? S.value.edges.filter((I) => I.from === d.value.node.id) : []), _ = z(() => o.graphs.find((I) => I.id === o.activeGraphId) || o.graphWindow?.graph || null);
    function H(I) {
      switch (I) {
        case "decision":
        case "rule":
          return "var(--jr-decision)";
        case "milestone":
          return "var(--jr-milestone)";
        case "blocker":
          return "var(--jr-blocker)";
        case "checkpoint":
          return "var(--jr-checkpoint)";
        case "finding":
          return "var(--jr-finding)";
        case "handoff":
          return "var(--jr-handoff)";
        case "task":
          return "var(--p-primary-color)";
        default:
          return "var(--p-text-muted-color)";
      }
    }
    function T(I) {
      switch (I) {
        case "blocks":
          return "var(--jr-blocker)";
        case "decides":
          return "var(--jr-decision)";
        case "supports":
          return "var(--jr-milestone)";
        case "supersedes":
          return "var(--jr-handoff)";
        default:
          return "var(--kx-border-strong)";
      }
    }
    function y(I) {
      return /^task:/i.test(I) ? I.replace(/^task:/i, "") : null;
    }
    function k(I, W) {
      if (/^event:/i.test(I)) return I.replace(/^event:/i, "");
      const w = W?.event_id;
      return typeof w == "string" && w ? w : null;
    }
    function R(I) {
      h.value = Math.max(0.45, Math.min(1.6, +(h.value + I).toFixed(2)));
    }
    function ot() {
      const I = c.value;
      if (!I || !S.value.width) {
        h.value = 0.95, b.value = { x: 20, y: 24 };
        return;
      }
      const W = Math.max(280, I.clientWidth - 28), w = Math.max(240, I.clientHeight - 84), it = Math.min(0.96, W / S.value.width, w / S.value.height);
      h.value = Math.max(0.32, +it.toFixed(2)), b.value = {
        x: Math.max(8, Math.round((I.clientWidth - S.value.width * h.value) / 2)),
        y: Math.max(44, Math.round((I.clientHeight - S.value.height * h.value) / 2))
      };
    }
    kt(c, (I) => {
      M?.disconnect(), I && typeof ResizeObserver < "u" && (M = new ResizeObserver(() => ot()), M.observe(I)), I && ot();
    }, { immediate: !0 }), kt(() => S.value.width, () => ot());
    function Q(I) {
      I.target?.closest(".jr-gnode, .jr-graph-hud") || (f = { x: I.clientX, y: I.clientY, px: b.value.x, py: b.value.y }, window.addEventListener("pointermove", Z), window.addEventListener("pointerup", at, { once: !0 }));
    }
    function Z(I) {
      f && (b.value = { x: f.px + (I.clientX - f.x), y: f.py + (I.clientY - f.y) });
    }
    function at() {
      f = null, window.removeEventListener("pointermove", Z);
    }
    Ze(() => {
      window.removeEventListener("pointermove", Z), M?.disconnect();
    });
    const tt = [
      { id: "all", label: "All types" },
      { id: "decision", label: "Decisions" },
      { id: "task", label: "Tasks" },
      { id: "blocker", label: "Blockers" },
      { id: "milestone", label: "Milestones" },
      { id: "finding", label: "Findings" },
      { id: "rule", label: "Rules" }
    ];
    return (I, W) => (a(), i("section", fi, [
      e("div", yi, [
        e("div", ki, [
          t.graphs.length ? (a(), i("select", {
            key: 0,
            class: "jr-select",
            value: t.activeGraphId,
            "aria-label": "Choose graph",
            onChange: W[0] || (W[0] = (w) => s("selectGraph", w.target.value))
          }, [
            (a(!0), i(N, null, K(t.graphs, (w) => (a(), i("option", {
              key: w.id,
              value: w.id
            }, u(w.title) + " (" + u(w.node_count.toLocaleString()) + ") ", 9, wi))), 128))
          ], 40, mi)) : m("", !0),
          e("div", ji, [
            (a(), i(N, null, K(tt, (w) => e("button", {
              key: w.id,
              type: "button",
              class: F(["jr-pill", { active: l.value === w.id }]),
              onClick: (it) => l.value = w.id
            }, u(w.label), 11, $i)), 64))
          ])
        ]),
        e("div", xi, [
          e("button", {
            type: "button",
            class: F(["jr-pill", { active: g.value }]),
            onClick: W[1] || (W[1] = (w) => g.value = !g.value)
          }, [
            E(r(L), {
              icon: "tabler:focus-2",
              "aria-hidden": "true"
            }),
            W[7] || (W[7] = U(" Focus 1-hop ", -1))
          ], 2)
        ])
      ]),
      t.loading && !S.value.cards.length ? (a(), i("div", _i, [
        e("div", Ci, [
          E(r(L), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          W[8] || (W[8] = U(" Loading relationship map…", -1))
        ])
      ])) : t.error ? (a(), J(bt, {
        key: 1,
        icon: "tabler:alert-triangle",
        title: "Could not load graph",
        hint: t.error,
        style: { flex: "1", "justify-content": "center" }
      }, null, 8, ["hint"])) : S.value.cards.length ? (a(), i("div", Ti, [
        e("div", {
          ref_key: "stageEl",
          ref: c,
          class: "jr-graph-stage",
          onPointerdown: Q
        }, [
          e("div", Si, [
            U(" Showing " + u(O.value.length) + " connected records ", 1),
            _.value && _.value.node_count > O.value.length ? (a(), i(N, { key: 0 }, [
              U(" (of " + u(_.value.node_count.toLocaleString()) + " in " + u(_.value.title) + ") ", 1)
            ], 64)) : m("", !0)
          ]),
          e("div", {
            class: "jr-graph-vp",
            style: Ie({ transform: `translate(${b.value.x}px, ${b.value.y}px) scale(${h.value})` })
          }, [
            (a(), i("svg", {
              class: "jr-graph-svg",
              width: S.value.width,
              height: S.value.height,
              viewBox: `0 0 ${S.value.width} ${S.value.height}`
            }, [
              e("defs", null, [
                (a(), i(N, null, K(["blocks", "decides", "supports", "supersedes", "part_of"], (w) => e("marker", {
                  key: w,
                  id: `jr-arrow-${w}`,
                  viewBox: "0 0 10 10",
                  refX: "8.5",
                  refY: "5",
                  markerWidth: "6.5",
                  markerHeight: "6.5",
                  orient: "auto-start-reverse"
                }, [
                  e("path", {
                    d: "M 0 1.5 L 9 5 L 0 8.5 z",
                    fill: T(w)
                  }, null, 8, Ii)
                ], 8, Mi)), 64))
              ]),
              (a(!0), i(N, null, K(j.value, (w) => (a(), i("g", {
                key: w.id
              }, [
                e("path", {
                  class: F(["jr-edge-path", { hi: v.value.edges.has(w.id), dimmed: g.value && !v.value.edges.has(w.id) }]),
                  d: w.path,
                  stroke: T(w.tone),
                  "stroke-dasharray": w.tone === "blocks" ? "5 4" : void 0,
                  "marker-end": `url(#jr-arrow-${w.tone})`
                }, null, 10, Ai),
                !g.value || v.value.edges.has(w.id) ? (a(), i(N, { key: 0 }, [
                  e("rect", {
                    x: w.labelX - w.pillWidth / 2,
                    y: w.labelY - 10,
                    width: w.pillWidth,
                    height: "20",
                    rx: "10",
                    fill: "var(--p-content-background)",
                    stroke: v.value.edges.has(w.id) ? T(w.tone) : "var(--p-content-border-color)",
                    "stroke-width": "1"
                  }, null, 8, zi),
                  e("text", {
                    x: w.labelX,
                    y: w.labelY + 3.5,
                    "text-anchor": "middle",
                    fill: v.value.edges.has(w.id) ? T(w.tone) : "var(--p-text-muted-color)",
                    class: "jr-edge-text"
                  }, u(w.label), 9, Li)
                ], 64)) : m("", !0)
              ]))), 128))
            ], 8, Ei)),
            (a(!0), i(N, null, K(O.value, (w) => (a(), i("button", {
              key: w.node.id,
              type: "button",
              class: F(["jr-gnode", { selected: d.value?.node.id === w.node.id, dimmed: g.value && !v.value.nodes.has(w.node.id) }]),
              style: Ie({ left: `${w.x}px`, top: `${w.y}px`, "--node-accent": H(w.role) }),
              onClick: (it) => p.value = w.node.id
            }, [
              e("div", Bi, [
                e("span", Oi, u(r(It)(w.node.kind)), 1),
                e("span", qi, u(w.linkCount) + " links", 1)
              ]),
              e("div", Di, u(w.node.label), 1),
              e("div", Fi, u([w.node.status ? r(Qt)(w.node.status) : "", r(rt)(w.node.updated_at, t.now)].filter(Boolean).join(" · ") || "Connected record"), 1)
            ], 14, Pi))), 128))
          ], 4),
          e("div", Ni, [
            e("button", {
              type: "button",
              class: "jr-btn-ghost",
              "aria-label": "Zoom out",
              onClick: W[2] || (W[2] = (w) => R(-0.15))
            }, "−"),
            e("span", Ui, u(Math.round(h.value * 100)) + "%", 1),
            e("button", {
              type: "button",
              class: "jr-btn-ghost",
              "aria-label": "Zoom in",
              onClick: W[3] || (W[3] = (w) => R(0.15))
            }, "+"),
            W[9] || (W[9] = e("span", {
              style: { width: "1px", height: "16px", background: "var(--p-content-border-color)" },
              "aria-hidden": "true"
            }, null, -1)),
            e("button", {
              type: "button",
              class: "jr-btn-ghost",
              onClick: ot
            }, "Fit view")
          ])
        ], 544),
        d.value ? (a(), i("aside", Ri, [
          e("div", null, [
            e("div", Wi, [
              e("span", {
                class: F(["jr-kind", `kind-${d.value.role}`])
              }, u(r(It)(d.value.node.kind)), 3),
              d.value.node.status ? (a(), i("span", {
                key: 0,
                class: F(["jr-status", `st-${d.value.node.status}`])
              }, u(r(Qt)(d.value.node.status)), 3)) : m("", !0)
            ]),
            e("h2", Hi, u(d.value.node.label), 1),
            d.value.node.summary ? (a(), i("div", {
              key: 0,
              class: "jr-prose",
              style: { "font-size": "13.5px" },
              innerHTML: r(Gt)(d.value.node.summary)
            }, null, 8, Vi)) : (a(), i("p", Gi, "No detailed summary recorded on this node."))
          ]),
          e("div", Ki, [
            y(d.value.node.id) ? (a(), i("button", {
              key: 0,
              type: "button",
              class: "jr-btn-primary jr-btn-sm",
              onClick: W[4] || (W[4] = (w) => s("openTask", y(d.value.node.id)))
            }, [
              W[10] || (W[10] = U(" Open task branch ", -1)),
              E(r(L), {
                icon: "tabler:arrow-up-right",
                "aria-hidden": "true"
              })
            ])) : k(d.value.node.id, d.value.node.attrs) ? (a(), i("button", {
              key: 1,
              type: "button",
              class: "jr-btn-primary jr-btn-sm",
              onClick: W[5] || (W[5] = (w) => s("openEntry", k(d.value.node.id, d.value.node.attrs)))
            }, [
              W[11] || (W[11] = U(" Open full entry ", -1)),
              E(r(L), {
                icon: "tabler:arrow-up-right",
                "aria-hidden": "true"
              })
            ])) : m("", !0),
            e("button", {
              type: "button",
              class: "jr-btn-secondary jr-btn-sm",
              onClick: W[6] || (W[6] = (w) => g.value = !g.value)
            }, u(g.value ? "Show full map" : "Isolate connections"), 1)
          ]),
          C.value.length ? (a(), i("div", Ji, [
            e("h3", Yi, [
              W[12] || (W[12] = U("Incoming ", -1)),
              e("span", Xi, u(C.value.length), 1)
            ]),
            e("div", Zi, [
              (a(!0), i(N, null, K(C.value, (w) => (a(), i("button", {
                key: w.id,
                type: "button",
                class: "jr-conn-row",
                onClick: (it) => p.value = w.from
              }, [
                e("span", {
                  class: F(["jr-conn-rel", `rel-${w.tone}`])
                }, u(w.label), 3),
                e("span", tl, u(x.value.get(w.from)?.node.label || w.from), 1),
                E(r(L), {
                  icon: "tabler:chevron-right",
                  "aria-hidden": "true"
                })
              ], 8, Qi))), 128))
            ])
          ])) : m("", !0),
          D.value.length ? (a(), i("div", el, [
            e("h3", nl, [
              W[13] || (W[13] = U("Outgoing ", -1)),
              e("span", ol, u(D.value.length), 1)
            ]),
            e("div", sl, [
              (a(!0), i(N, null, K(D.value, (w) => (a(), i("button", {
                key: w.id,
                type: "button",
                class: "jr-conn-row",
                onClick: (it) => p.value = w.to
              }, [
                e("span", {
                  class: F(["jr-conn-rel", `rel-${w.tone}`])
                }, u(w.label), 3),
                e("span", rl, u(x.value.get(w.to)?.node.label || w.to), 1),
                E(r(L), {
                  icon: "tabler:chevron-right",
                  "aria-hidden": "true"
                })
              ], 8, al))), 128))
            ])
          ])) : m("", !0)
        ])) : m("", !0)
      ])) : (a(), J(bt, {
        key: 2,
        icon: "tabler:topology-star-3",
        title: "No connected records yet",
        hint: "As decisions, tasks, and evidence are linked, their relationships appear here.",
        style: { flex: "1", "justify-content": "center" }
      }))
    ]));
  }
}), ll = { class: "jr-preview-wrap" }, dl = {
  class: "jr-preview-card",
  "aria-label": "Journal summary preview"
}, cl = { class: "jr-preview-head" }, ul = { class: "jr-brand" }, pl = { class: "jr-brand-mark" }, bl = { class: "jr-brand-text" }, vl = { class: "jr-brand-row" }, gl = { class: "jr-brand-sub" }, hl = { class: "jr-preview-body" }, fl = { class: "jr-preview-digest" }, yl = { class: "jr-preview-stats" }, kl = { class: "jr-pstat-val jr-tnum" }, ml = { class: "jr-pstat" }, wl = { class: "jr-pstat-val jr-tnum" }, jl = { class: "jr-pstat" }, $l = { class: "jr-pstat-val jr-tnum" }, xl = { class: "jr-pstat" }, _l = { class: "jr-pstat-val jr-tnum" }, Cl = {
  key: 0,
  style: { display: "flex", "flex-direction": "column", gap: "6px" }
}, Tl = ["onClick"], Sl = { class: "jr-preview-hl-title" }, El = {
  class: "jr-mono",
  style: { "font-size": "11px", color: "var(--p-text-muted-color)", "flex-shrink": "0" }
}, Ml = { class: "jr-preview-foot" }, Il = {
  class: "jr-tnum",
  style: { "font-size": "12px", color: "var(--p-text-muted-color)" }
}, Al = { style: { display: "flex", "align-items": "center", gap: "6px" } }, zl = /* @__PURE__ */ mt({
  __name: "PreviewCard",
  props: {
    digest: {},
    digestUpdatedAt: {},
    health: {},
    activeAgentsCount: {},
    stats: {},
    tasks: {},
    events: {},
    taskTitle: { type: Function },
    now: {},
    canEdit: { type: Boolean }
  },
  emits: ["openFull", "openEntry", "openComposer"],
  setup(t, { emit: n }) {
    const o = t, s = n, c = z(() => o.tasks.filter((b) => b.status === "blocked").length), l = z(() => o.events.filter((b) => ht(b) === "decision").length), g = z(() => {
      const b = [], f = o.events.find((S) => ht(S) === "blocker"), M = o.events.find((S) => ["milestone", "decision", "checkpoint"].includes(ht(S)));
      return f && b.push(f), M && M.id !== f?.id && b.push(M), !b.length && o.events[0] && b.push(o.events[0]), b;
    }), p = z(() => o.health.status === "ok" ? "ok" : o.health.status === "degraded" ? "degraded" : "unknown"), h = z(() => p.value === "ok" ? "Healthy" : p.value === "degraded" ? "Behind" : "Ready");
    return (b, f) => (a(), i("div", ll, [
      e("article", dl, [
        e("header", cl, [
          e("div", ul, [
            e("span", pl, [
              E(r(L), {
                icon: "tabler:notebook",
                "aria-hidden": "true"
              })
            ]),
            e("div", bl, [
              e("div", vl, [
                f[3] || (f[3] = e("span", { class: "jr-brand-title" }, "Journal", -1)),
                e("span", {
                  class: F(["jr-health", p.value])
                }, u(h.value), 3)
              ]),
              e("span", gl, u([t.digestUpdatedAt ? `Updated ${r(rt)(t.digestUpdatedAt, t.now)}` : "", t.activeAgentsCount ? `${t.activeAgentsCount} active` : ""].filter(Boolean).join(" · ") || "Project log & decisions"), 1)
            ])
          ]),
          e("button", {
            type: "button",
            class: "jr-btn-primary jr-btn-sm",
            onClick: f[0] || (f[0] = (M) => s("openFull", "brief"))
          }, [
            f[4] || (f[4] = U(" Open journal ", -1)),
            E(r(L), {
              icon: "tabler:arrow-up-right",
              "aria-hidden": "true"
            })
          ])
        ]),
        e("div", hl, [
          e("p", fl, u(r(Wt)(t.digest, 240) || "Track executive summaries, decisions, active blockers, tasks, and milestones in one readable journal."), 1),
          e("div", yl, [
            e("div", {
              class: F(["jr-pstat", { alert: c.value > 0 }])
            }, [
              e("div", kl, u(c.value), 1),
              f[5] || (f[5] = e("div", { class: "jr-pstat-lbl" }, "Blockers", -1))
            ], 2),
            e("div", ml, [
              e("div", wl, u(r(St)(t.stats.openTasks)), 1),
              f[6] || (f[6] = e("div", { class: "jr-pstat-lbl" }, "Open tasks", -1))
            ]),
            e("div", jl, [
              e("div", $l, u(l.value), 1),
              f[7] || (f[7] = e("div", { class: "jr-pstat-lbl" }, "Decisions", -1))
            ]),
            e("div", xl, [
              e("div", _l, u(r(St)(t.stats.total)), 1),
              f[8] || (f[8] = e("div", { class: "jr-pstat-lbl" }, "Entries", -1))
            ])
          ]),
          g.value.length ? (a(), i("div", Cl, [
            (a(!0), i(N, null, K(g.value, (M) => (a(), i("button", {
              key: M.id,
              type: "button",
              class: "jr-preview-hl",
              onClick: (S) => s("openEntry", M.id)
            }, [
              e("span", {
                class: F(["jr-kind", `kind-${r(At)(M.event_type)}`])
              }, u(r(It)(M.event_type)), 3),
              e("span", Sl, u(r(Et)(M, t.taskTitle)), 1),
              e("span", El, u(r(rt)(M.ts, t.now)), 1)
            ], 8, Tl))), 128))
          ])) : m("", !0)
        ]),
        e("footer", Ml, [
          e("span", Il, [
            t.stats.lastSeq ? (a(), i(N, { key: 0 }, [
              U("#" + u(t.stats.lastSeq.toLocaleString()) + " · ", 1)
            ], 64)) : m("", !0),
            U(" " + u(r(St)(t.stats.artifactCount)) + " artifacts ", 1)
          ]),
          e("div", Al, [
            t.canEdit ? (a(), i("button", {
              key: 0,
              type: "button",
              class: "jr-btn-secondary jr-btn-sm",
              onClick: f[1] || (f[1] = (M) => s("openComposer", "note"))
            }, [
              E(r(L), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              }),
              f[9] || (f[9] = U(" Quick note ", -1))
            ])) : m("", !0),
            e("button", {
              type: "button",
              class: "jr-btn-ghost",
              onClick: f[2] || (f[2] = (M) => s("openFull", "timeline"))
            }, " Timeline → ")
          ])
        ])
      ])
    ]));
  }
}), Ll = {
  class: "jr-tree-panel",
  "aria-label": "Tasks and branches"
}, Pl = { class: "jr-tree-head" }, Bl = { style: { display: "flex", "align-items": "center", "justify-content": "space-between", gap: "8px" } }, Ol = {
  key: 0,
  style: { display: "flex", "flex-direction": "column", gap: "8px", padding: "10px", "border-radius": "var(--kx-radius-8)", background: "var(--kx-surface-1)", border: "1px solid var(--p-content-border-color)" }
}, ql = { style: { display: "flex", "justify-content": "flex-end", gap: "6px" } }, Dl = ["disabled"], Fl = { class: "jr-input-wrap" }, Nl = { class: "jr-pills" }, Ul = ["onClick"], Rl = {
  class: "jr-tree-scroll",
  role: "tree"
}, Wl = ["aria-selected", "onClick"], Hl = ["aria-label", "onClick"], Vl = {
  key: 1,
  style: { width: "18px", "flex-shrink": "0" },
  "aria-hidden": "true"
}, Gl = ["title"], Kl = {
  key: 2,
  class: "jr-count-pill jr-tnum",
  style: { "font-size": "10.5px" }
}, Jl = {
  class: "jr-branch-pane",
  "aria-label": "Selected task branch"
}, Yl = {
  key: 0,
  class: "jr-crumbs",
  "aria-label": "Task hierarchy"
}, Xl = { key: 0 }, Zl = ["onClick"], Ql = { style: { color: "var(--p-text-color)", "font-weight": "500" } }, td = { class: "jr-branch-head" }, ed = { class: "jr-branch-title" }, nd = { class: "jr-branch-meta" }, od = { class: "jr-branch-pills" }, sd = {
  key: 0,
  class: "jr-live-pill"
}, ad = { style: { "font-size": "12px", color: "var(--p-text-muted-color)" } }, rd = {
  key: 0,
  class: "jr-branch-actions"
}, id = ["disabled"], ld = ["disabled"], dd = ["disabled"], cd = ["disabled"], ud = ["disabled"], pd = ["disabled"], bd = ["disabled"], vd = {
  key: 1,
  class: "kx-loading"
}, gd = {
  key: 0,
  class: "jr-claim-box"
}, hd = {
  key: 0,
  class: "jr-prose",
  style: { "margin-bottom": "6px", "font-weight": "500" }
}, fd = ["innerHTML"], yd = {
  key: 1,
  class: "jr-contract"
}, kd = {
  class: "jr-tnum",
  style: { "font-size": "11.5px", "font-weight": "500" }
}, md = { class: "jr-contract-body" }, wd = { style: { display: "flex", "flex-wrap": "wrap", gap: "5px" } }, jd = { style: { display: "flex", "flex-wrap": "wrap", gap: "5px" } }, $d = {
  key: 2,
  style: { display: "flex", gap: "16px", "flex-wrap": "wrap" }
}, xd = { key: 0 }, _d = { style: { display: "flex", gap: "6px", "flex-wrap": "wrap" } }, Cd = ["onClick"], Td = { key: 1 }, Sd = { style: { display: "flex", gap: "6px", "flex-wrap": "wrap" } }, Ed = ["onClick"], Md = { key: 3 }, Id = { class: "jr-section-title" }, Ad = { class: "jr-count-pill jr-tnum" }, zd = {
  class: "jr-card",
  style: { overflow: "hidden" }
}, Ld = ["onClick"], Pd = { class: "jr-work-title" }, Bd = { class: "jr-section-title" }, Od = {
  class: "jr-count-pill jr-tnum",
  style: { "margin-left": "4px" }
}, qd = {
  key: 1,
  style: { display: "flex", "flex-direction": "column", gap: "10px" }
}, Dd = { style: { display: "flex", "align-items": "center", "justify-content": "space-between", gap: "8px", "margin-bottom": "6px", "flex-wrap": "wrap" } }, Fd = { style: { display: "flex", "align-items": "center", gap: "8px", "min-width": "0" } }, Nd = ["onClick"], Ud = {
  class: "jr-mono",
  style: { "font-size": "11.5px", color: "var(--p-text-muted-color)" }
}, Rd = ["innerHTML"], Wd = /* @__PURE__ */ mt({
  __name: "TasksView",
  props: {
    tasks: {},
    selectedTaskId: {},
    branch: {},
    branchLoading: { type: Boolean },
    branchError: {},
    control: {},
    taskTitle: { type: Function },
    initialStatus: {},
    now: {},
    canEdit: { type: Boolean },
    saving: { type: Boolean }
  },
  emits: ["selectTask", "openEntry", "openComposer", "transitionTask", "focusTask", "createTask"],
  setup(t, { emit: n }) {
    const o = t, s = n, c = q(o.initialStatus || "all"), l = q(""), g = q(/* @__PURE__ */ new Set()), p = q(!1), h = q(!1), b = q(""), f = q("");
    kt(() => o.initialStatus, (T) => {
      T && (c.value = T);
    }), kt(() => o.tasks, (T) => {
      if (g.value.size === 0 && T.length) {
        const y = /* @__PURE__ */ new Set();
        for (const R of T) R.parent_task_id && y.add(R.parent_task_id);
        const k = /* @__PURE__ */ new Set();
        for (const R of T) !R.parent_task_id && y.has(R.id) && k.add(R.id);
        g.value = k;
      }
    }, { immediate: !0 });
    const M = z(() => {
      const T = /* @__PURE__ */ new Map();
      for (const y of o.tasks) {
        const k = y.parent_task_id || "", R = T.get(k) || [];
        R.push(y), T.set(k, R);
      }
      return T;
    });
    function S(T) {
      if (c.value !== "all" && T.status !== c.value) return !1;
      const y = l.value.trim().toLowerCase();
      return !(y && !`${T.title} ${T.description || ""} ${T.claim || ""}`.toLowerCase().includes(y));
    }
    const O = z(() => {
      const T = [], y = new Map(o.tasks.map((Q) => [Q.id, Q])), k = o.tasks.filter((Q) => !Q.parent_task_id || !y.has(Q.parent_task_id)), R = (Q, Z) => {
        const at = M.value.get(Q) || [];
        for (const tt of at)
          if (!Z.has(tt.id) && (Z.add(tt.id), S(tt) || R(tt.id, Z)))
            return !0;
        return !1;
      }, ot = (Q, Z, at) => {
        for (const tt of Q) {
          if (at.has(tt.id)) continue;
          at.add(tt.id);
          const I = M.value.get(tt.id) || [], W = S(tt), w = R(tt.id, new Set(at));
          if (!W && !w) continue;
          const it = I.filter((dt) => ["done", "closed", "completed"].includes(dt.status)).length, pt = g.value.has(tt.id) || !!l.value.trim() || c.value !== "all";
          T.push({
            task: tt,
            depth: Z,
            hasChildren: I.length > 0,
            isExpanded: pt,
            progress: I.length ? `${it}/${I.length}` : ""
          }), I.length && pt && ot(I, Z + 1, at);
        }
      };
      return ot(k, 0, /* @__PURE__ */ new Set()), T;
    }), P = z(() => o.branch?.task || o.tasks.find((T) => T.id === o.selectedTaskId) || o.tasks[0] || null), j = z(() => P.value ? o.control.leases.find((T) => T.task_id === P.value.id) : void 0), v = z(() => (o.branch?.deps?.incoming || []).filter((T) => T.kind === "blocks").map((T) => T.from_task_id)), d = z(() => (o.branch?.deps?.outgoing || []).filter((T) => T.kind === "blocks").map((T) => T.to_task_id)), x = z(() => {
      const T = P.value?.metadata?.contract;
      return !T || !T.allowed?.length && !T.forbidden?.length ? null : { allowed: T.allowed || [], forbidden: T.forbidden || [] };
    });
    function C(T) {
      const y = new Set(g.value);
      y.has(T) ? y.delete(T) : y.add(T), g.value = y;
    }
    function D(T) {
      p.value = !0, s("selectTask", T);
    }
    function _() {
      const T = b.value.trim();
      T && (s("createTask", {
        title: T,
        description: f.value.trim() || void 0,
        parent_task_id: P.value?.id
      }), b.value = "", f.value = "", h.value = !1);
    }
    const H = [
      { id: "all", label: "All" },
      { id: "in_progress", label: "In progress" },
      { id: "blocked", label: "Blocked" },
      { id: "open", label: "Open" },
      { id: "done", label: "Done" }
    ];
    return (T, y) => (a(), i("div", {
      class: F(["jr-tasks-layout", { "mobile-detail": p.value }])
    }, [
      e("aside", Ll, [
        e("div", Pl, [
          e("div", Bl, [
            y[15] || (y[15] = e("strong", { style: { "font-family": "var(--kx-font-heading)", "font-size": "15px" } }, "Tasks & Branches", -1)),
            t.canEdit ? (a(), i("button", {
              key: 0,
              type: "button",
              class: "jr-btn-secondary jr-btn-sm",
              onClick: y[0] || (y[0] = (k) => h.value = !h.value)
            }, [
              E(r(L), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              }),
              y[14] || (y[14] = U(" New task ", -1))
            ])) : m("", !0)
          ]),
          h.value && t.canEdit ? (a(), i("div", Ol, [
            gt(e("input", {
              "onUpdate:modelValue": y[1] || (y[1] = (k) => b.value = k),
              class: "jr-field",
              placeholder: "Task title…",
              "aria-label": "New task title",
              onKeydown: He(_, ["enter"])
            }, null, 544), [
              [Ut, b.value]
            ]),
            gt(e("input", {
              "onUpdate:modelValue": y[2] || (y[2] = (k) => f.value = k),
              class: "jr-field",
              placeholder: "Short goal or description (optional)",
              "aria-label": "New task description"
            }, null, 512), [
              [Ut, f.value]
            ]),
            e("div", ql, [
              e("button", {
                type: "button",
                class: "jr-btn-ghost",
                onClick: y[3] || (y[3] = (k) => h.value = !1)
              }, "Cancel"),
              e("button", {
                type: "button",
                class: "jr-btn-primary jr-btn-sm",
                disabled: !b.value.trim() || t.saving,
                onClick: _
              }, "Create", 8, Dl)
            ])
          ])) : m("", !0),
          e("div", Fl, [
            E(r(L), {
              icon: "tabler:search",
              "aria-hidden": "true"
            }),
            gt(e("input", {
              "onUpdate:modelValue": y[4] || (y[4] = (k) => l.value = k),
              type: "search",
              class: "jr-input",
              placeholder: "Filter tasks…",
              "aria-label": "Filter tasks"
            }, null, 512), [
              [Ut, l.value]
            ])
          ]),
          e("div", Nl, [
            (a(), i(N, null, K(H, (k) => e("button", {
              key: k.id,
              type: "button",
              class: F(["jr-pill", { active: c.value === k.id }]),
              onClick: (R) => c.value = k.id
            }, u(k.label), 11, Ul)), 64))
          ])
        ]),
        e("div", Rl, [
          O.value.length ? m("", !0) : (a(), J(bt, {
            key: 0,
            icon: "tabler:list-check",
            title: "No tasks match",
            hint: "Adjust your filter or create a new task."
          })),
          (a(!0), i(N, null, K(O.value, (k) => (a(), i("div", {
            key: k.task.id,
            role: "treeitem",
            "aria-selected": P.value?.id === k.task.id,
            class: F(["jr-tree-node", { selected: P.value?.id === k.task.id, "is-root": k.depth === 0 }]),
            style: Ie({ "--depth": k.depth }),
            onClick: (R) => D(k.task.id)
          }, [
            k.hasChildren ? (a(), i("button", {
              key: 0,
              type: "button",
              class: "jr-tree-chev",
              "aria-label": k.isExpanded ? "Collapse branch" : "Expand branch",
              onClick: Ht((R) => C(k.task.id), ["stop"])
            }, [
              E(r(L), {
                icon: k.isExpanded ? "tabler:chevron-down" : "tabler:chevron-right",
                "aria-hidden": "true"
              }, null, 8, ["icon"])
            ], 8, Hl)) : (a(), i("span", Vl)),
            e("span", {
              class: F(["jr-dot", `st-${k.task.status}`]),
              "aria-hidden": "true"
            }, null, 2),
            e("span", {
              class: "jr-tree-title",
              title: k.task.title
            }, u(k.task.title), 9, Gl),
            k.progress ? (a(), i("span", Kl, u(k.progress), 1)) : m("", !0)
          ], 14, Wl))), 128))
        ])
      ]),
      e("section", Jl, [
        e("button", {
          type: "button",
          class: "jr-btn-ghost jr-mobile-back",
          onClick: y[5] || (y[5] = (k) => p.value = !1)
        }, [
          E(r(L), {
            icon: "tabler:arrow-left",
            "aria-hidden": "true"
          }),
          y[16] || (y[16] = U(" Back to tasks ", -1))
        ]),
        P.value ? (a(), i(N, { key: 1 }, [
          t.branch?.ancestors?.length ? (a(), i("nav", Yl, [
            (a(!0), i(N, null, K(t.branch.ancestors, (k, R) => (a(), i(N, {
              key: k.id
            }, [
              R ? (a(), i("span", Xl, "/")) : m("", !0),
              e("button", {
                type: "button",
                onClick: (ot) => D(k.id)
              }, u(k.title), 9, Zl)
            ], 64))), 128)),
            y[17] || (y[17] = e("span", null, "/", -1)),
            e("span", Ql, u(P.value.title), 1)
          ])) : m("", !0),
          e("header", td, [
            e("h1", ed, u(P.value.title), 1),
            e("div", nd, [
              e("div", od, [
                e("span", {
                  class: F(["jr-status", `st-${P.value.status}`])
                }, u(r(Qt)(P.value.status)), 3),
                j.value ? (a(), i("span", sd, [
                  y[18] || (y[18] = e("span", {
                    class: "jr-pulse",
                    "aria-hidden": "true"
                  }, null, -1)),
                  U(" " + u(r(Mt)(j.value.agent_id).label) + " · " + u(j.value.capability === "WRITE" ? "editing" : "planning") + " ", 1),
                  r(ve)(j.value.remaining_s) ? (a(), i(N, { key: 0 }, [
                    U(" (" + u(r(ve)(j.value.remaining_s)) + ") ", 1)
                  ], 64)) : m("", !0)
                ])) : m("", !0),
                e("span", ad, "Updated " + u(r(rt)(P.value.updated_at, t.now)), 1)
              ]),
              t.canEdit ? (a(), i("div", rd, [
                P.value.status === "blocked" ? (a(), i("button", {
                  key: 0,
                  type: "button",
                  class: "jr-btn-primary jr-btn-sm",
                  disabled: t.saving,
                  onClick: y[6] || (y[6] = (k) => s("transitionTask", P.value.id, "unblock"))
                }, [
                  E(r(L), {
                    icon: "tabler:check",
                    "aria-hidden": "true"
                  }),
                  y[19] || (y[19] = U(" Unblock ", -1))
                ], 8, id)) : P.value.status === "open" ? (a(), i("button", {
                  key: 1,
                  type: "button",
                  class: "jr-btn-primary jr-btn-sm",
                  disabled: t.saving,
                  onClick: y[7] || (y[7] = (k) => s("transitionTask", P.value.id, "start"))
                }, " Start ", 8, ld)) : P.value.status === "in_progress" ? (a(), i(N, { key: 2 }, [
                  e("button", {
                    type: "button",
                    class: "jr-btn-secondary jr-btn-sm",
                    disabled: t.saving,
                    onClick: y[8] || (y[8] = (k) => s("transitionTask", P.value.id, "block"))
                  }, " Mark blocked ", 8, dd),
                  e("button", {
                    type: "button",
                    class: "jr-btn-primary jr-btn-sm",
                    disabled: t.saving,
                    onClick: y[9] || (y[9] = (k) => s("transitionTask", P.value.id, "complete"))
                  }, [
                    E(r(L), {
                      icon: "tabler:check",
                      "aria-hidden": "true"
                    }),
                    y[20] || (y[20] = U(" Complete ", -1))
                  ], 8, cd)
                ], 64)) : (a(), i("button", {
                  key: 3,
                  type: "button",
                  class: "jr-btn-secondary jr-btn-sm",
                  disabled: t.saving,
                  onClick: y[10] || (y[10] = (k) => s("transitionTask", P.value.id, "reopen"))
                }, " Reopen ", 8, ud)),
                e("button", {
                  type: "button",
                  class: "jr-btn-secondary jr-btn-sm",
                  disabled: t.saving,
                  onClick: y[11] || (y[11] = (k) => s("focusTask", P.value.id))
                }, " Focus ", 8, pd),
                e("button", {
                  type: "button",
                  class: "jr-btn-secondary jr-btn-sm",
                  disabled: t.saving,
                  onClick: y[12] || (y[12] = (k) => s("openComposer", "note", P.value.id))
                }, [
                  E(r(L), {
                    icon: "tabler:plus",
                    "aria-hidden": "true"
                  }),
                  y[21] || (y[21] = U(" Add note ", -1))
                ], 8, bd)
              ])) : m("", !0)
            ])
          ]),
          t.branchLoading && !t.branch ? (a(), i("div", vd, [
            E(r(L), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            y[22] || (y[22] = U(" Loading branch…", -1))
          ])) : t.branchError ? (a(), J(bt, {
            key: 2,
            icon: "tabler:alert-triangle",
            title: "Could not load branch",
            hint: t.branchError
          }, null, 8, ["hint"])) : (a(), i(N, { key: 3 }, [
            P.value.claim || P.value.description || P.value.digest ? (a(), i("div", gd, [
              y[23] || (y[23] = e("div", { class: "jr-claim-label" }, "Goal & Summary", -1)),
              P.value.claim ? (a(), i("div", hd, u(P.value.claim), 1)) : m("", !0),
              P.value.description || P.value.digest ? (a(), i("div", {
                key: 1,
                class: "jr-prose",
                innerHTML: r(Gt)(P.value.description || P.value.digest)
              }, null, 8, fd)) : m("", !0)
            ])) : m("", !0),
            x.value ? (a(), i("details", yd, [
              e("summary", null, [
                y[24] || (y[24] = e("span", null, "Scope Contract", -1)),
                e("span", kd, u(x.value.allowed.length) + " allowed · " + u(x.value.forbidden.length) + " forbidden", 1)
              ]),
              e("div", md, [
                e("div", null, [
                  y[25] || (y[25] = e("div", { class: "jr-label" }, "Allowed paths", -1)),
                  e("div", wd, [
                    (a(!0), i(N, null, K(x.value.allowed, (k) => (a(), i("span", {
                      key: k,
                      class: "jr-path-pill jr-mono"
                    }, u(k), 1))), 128))
                  ])
                ]),
                e("div", null, [
                  y[26] || (y[26] = e("div", { class: "jr-label" }, "Forbidden", -1)),
                  e("div", jd, [
                    (a(!0), i(N, null, K(x.value.forbidden, (k) => (a(), i("span", {
                      key: k,
                      class: "jr-path-pill forbidden jr-mono"
                    }, u(k), 1))), 128))
                  ])
                ])
              ])
            ])) : m("", !0),
            v.value.length || d.value.length ? (a(), i("div", $d, [
              v.value.length ? (a(), i("div", xd, [
                y[27] || (y[27] = e("div", { class: "jr-label" }, "Waiting on", -1)),
                e("div", _d, [
                  (a(!0), i(N, null, K(v.value, (k) => (a(), i("button", {
                    key: k,
                    type: "button",
                    class: "jr-chip jr-chip-link",
                    onClick: (R) => D(k)
                  }, [
                    E(r(L), {
                      icon: "tabler:link",
                      "aria-hidden": "true"
                    }),
                    U(" " + u(t.taskTitle(k) || r(Ae)), 1)
                  ], 8, Cd))), 128))
                ])
              ])) : m("", !0),
              d.value.length ? (a(), i("div", Td, [
                y[28] || (y[28] = e("div", { class: "jr-label" }, "Blocks", -1)),
                e("div", Sd, [
                  (a(!0), i(N, null, K(d.value, (k) => (a(), i("button", {
                    key: k,
                    type: "button",
                    class: "jr-chip jr-chip-link",
                    onClick: (R) => D(k)
                  }, [
                    E(r(L), {
                      icon: "tabler:alert-triangle",
                      "aria-hidden": "true"
                    }),
                    U(" " + u(t.taskTitle(k) || r(Ae)), 1)
                  ], 8, Ed))), 128))
                ])
              ])) : m("", !0)
            ])) : m("", !0),
            t.branch?.children?.length ? (a(), i("div", Md, [
              e("h3", Id, [
                y[29] || (y[29] = U("Sub-tasks ", -1)),
                e("span", Ad, u(t.branch.children.length), 1)
              ]),
              e("div", zd, [
                (a(!0), i(N, null, K(t.branch.children, (k) => (a(), i("div", {
                  key: k.id,
                  class: "jr-work-row",
                  style: { padding: "10px 14px" }
                }, [
                  e("span", {
                    class: F(["jr-dot", `st-${k.status}`]),
                    "aria-hidden": "true"
                  }, null, 2),
                  e("button", {
                    type: "button",
                    class: "jr-work-main",
                    onClick: (R) => D(k.id)
                  }, [
                    e("span", Pd, u(k.title), 1)
                  ], 8, Ld),
                  e("span", {
                    class: F(["jr-status", `st-${k.status}`])
                  }, u(r(Qt)(k.status)), 3)
                ]))), 128))
              ])
            ])) : m("", !0),
            e("div", null, [
              e("div", Bd, [
                e("span", null, [
                  y[30] || (y[30] = U("Branch Entries ", -1)),
                  e("span", Od, u(t.branch?.facts?.length || 0), 1)
                ]),
                t.canEdit ? (a(), i("button", {
                  key: 0,
                  type: "button",
                  class: "jr-btn-ghost",
                  onClick: y[13] || (y[13] = (k) => s("openComposer", "checkpoint", P.value.id))
                }, " + Log checkpoint ")) : m("", !0)
              ]),
              t.branch?.facts?.length ? (a(), i("div", qd, [
                (a(!0), i(N, null, K(t.branch.facts, (k) => (a(), i("article", {
                  key: k.id,
                  class: F(["jr-fact-card", { "is-blocker": r(ht)(k) === "blocker" }])
                }, [
                  e("div", Dd, [
                    e("div", Fd, [
                      e("span", {
                        class: F(["jr-kind", `kind-${r(At)(k.event_type)}`])
                      }, u(r(It)(k.event_type)), 3),
                      e("button", {
                        type: "button",
                        style: { "font-size": "14px", "font-weight": "600", "text-align": "left" },
                        onClick: (R) => s("openEntry", k.id)
                      }, u(k.title || r(Et)(k, t.taskTitle)), 9, Nd)
                    ]),
                    e("span", Ud, " #" + u(k.seq.toLocaleString()) + " · " + u([r(Ot)(k), r(rt)(k.ts, t.now)].filter(Boolean).join(" · ")), 1)
                  ]),
                  k.body ? (a(), i("div", {
                    key: 0,
                    class: "jr-prose",
                    style: { "font-size": "13.5px" },
                    innerHTML: r(Gt)(k.body)
                  }, null, 8, Rd)) : m("", !0)
                ], 2))), 128))
              ])) : (a(), J(bt, {
                key: 0,
                icon: "tabler:notes",
                title: "Nothing recorded on this task yet",
                hint: "Log a decision, finding, blocker, or checkpoint to capture progress on this branch."
              }))
            ])
          ], 64))
        ], 64)) : (a(), J(bt, {
          key: 0,
          icon: "tabler:git-branch",
          title: "Select a task",
          hint: "Pick a task from the tree to inspect its goal, status, dependencies, and entries."
        }))
      ])
    ], 2));
  }
}), Hd = { class: "jr-container-narrow" }, Vd = {
  key: 0,
  class: "jr-banner-stack"
}, Gd = {
  class: "jr-card",
  style: { padding: "10px 14px", display: "flex", "align-items": "center", gap: "8px", "border-left": "3px solid var(--p-primary-color)" }
}, Kd = { style: { "font-size": "13px", "font-weight": "500" } }, Jd = { class: "jr-filter-bar" }, Yd = { class: "jr-filter-row" }, Xd = { class: "jr-input-wrap" }, Zd = ["value"], Qd = {
  class: "jr-pills",
  role: "group",
  "aria-label": "Filter by entry type"
}, tc = ["onClick"], ec = { class: "jr-day-head" }, nc = { class: "jr-day-title" }, oc = { class: "jr-day-count jr-tnum" }, sc = { class: "jr-feed" }, ac = { class: "jr-entry-top" }, rc = { class: "jr-entry-badges" }, ic = {
  class: "jr-mono",
  style: { "font-size": "11.5px", color: "var(--p-text-muted-color)" }
}, lc = ["onClick"], dc = ["innerHTML"], cc = ["onClick"], uc = { class: "jr-entry-foot" }, pc = { class: "jr-entry-meta" }, bc = {
  key: 0,
  class: "jr-author"
}, vc = { class: "jr-avatar" }, gc = ["onClick"], hc = ["onClick"], fc = ["aria-expanded", "onClick"], yc = { style: { flex: "1", "min-width": "0", overflow: "hidden", "text-overflow": "ellipsis", "white-space": "nowrap" } }, kc = {
  key: 0,
  style: { color: "var(--p-text-color)", "font-weight": "500" }
}, mc = {
  class: "jr-tnum",
  style: { "font-size": "11.5px" }
}, wc = {
  key: 0,
  class: "jr-fold-list"
}, jc = { key: 0 }, $c = ["onClick"], xc = {
  key: 2,
  style: { display: "flex", "justify-content": "center", "margin-top": "8px" }
}, _c = ["disabled"], Cc = /* @__PURE__ */ mt({
  __name: "TimelineView",
  props: {
    days: {},
    events: {},
    fresh: {},
    visited: { type: Boolean },
    moreHistory: { type: Boolean },
    loadingMore: { type: Boolean },
    initialKind: {},
    taskTitle: { type: Function },
    now: {}
  },
  emits: ["openEntry", "openTask", "openSearch", "loadMore"],
  setup(t, { emit: n }) {
    const o = t, s = n, c = q(o.initialKind || "all"), l = q("all"), g = q(""), p = q(/* @__PURE__ */ new Set()), h = q(/* @__PURE__ */ new Set());
    kt(() => o.initialKind, (x) => {
      x && (c.value = x);
    });
    const b = [
      { id: "all", label: "All" },
      { id: "decision", label: "Decisions" },
      { id: "milestone", label: "Milestones" },
      { id: "blocker", label: "Blockers" },
      { id: "checkpoint", label: "Checkpoints" },
      { id: "finding", label: "Findings" },
      { id: "handoff", label: "Handoffs" },
      { id: "note", label: "Notes" }
    ], f = z(() => {
      const x = /* @__PURE__ */ new Set();
      for (const C of o.events) {
        const D = Ot(C);
        D && x.add(D);
      }
      return [...x].sort((C, D) => C.localeCompare(D));
    });
    function M(x) {
      if (c.value !== "all") {
        const D = At(x.event_type), _ = ht(x);
        if (D !== c.value && _ !== c.value) return !1;
      }
      if (l.value !== "all" && Ot(x) !== l.value) return !1;
      const C = g.value.trim().toLowerCase();
      return !(C && !`${x.title || ""} ${x.body || ""} ${(x.tags || []).join(" ")} ${o.taskTitle(x.task_id)} #${x.seq}`.toLowerCase().includes(C));
    }
    const S = z(() => {
      const x = c.value !== "all" || l.value !== "all" || !!g.value.trim(), C = [];
      for (const D of o.days) {
        const _ = D.entries.filter((H) => H.kind === "fact" ? M(H.event) : !x);
        _.length && C.push({ day: D.day, entries: _ });
      }
      return C;
    });
    function O(x) {
      return (x || "").length > 280 || (x || "").split(`
`).length > 6;
    }
    function P(x) {
      const C = new Set(p.value);
      C.has(x) ? C.delete(x) : C.add(x), p.value = C;
    }
    function j(x) {
      const C = new Set(h.value);
      C.has(x) ? C.delete(x) : C.add(x), h.value = C;
    }
    function v() {
      c.value = "all", l.value = "all", g.value = "";
    }
    function d(x) {
      return x.actor_id ? Mt(x.actor_id).initials : "JR";
    }
    return (x, C) => (a(), i("div", Hd, [
      t.visited && t.fresh > 0 ? (a(), i("div", Vd, [
        e("div", Gd, [
          C[4] || (C[4] = e("span", {
            class: "jr-dot st-in_progress",
            "aria-hidden": "true"
          }, null, -1)),
          e("span", Kd, u(t.fresh) + " new since your last visit.", 1)
        ])
      ])) : m("", !0),
      e("div", Jd, [
        e("div", Yd, [
          e("div", Xd, [
            E(r(L), {
              icon: "tabler:search",
              "aria-hidden": "true"
            }),
            gt(e("input", {
              "onUpdate:modelValue": C[0] || (C[0] = (D) => g.value = D),
              type: "search",
              class: "jr-input",
              placeholder: "Filter entries, #seq, tags, or decisions…",
              "aria-label": "Filter timeline entries"
            }, null, 512), [
              [Ut, g.value]
            ])
          ]),
          gt(e("select", {
            "onUpdate:modelValue": C[1] || (C[1] = (D) => l.value = D),
            class: "jr-select",
            "aria-label": "Filter by author"
          }, [
            C[5] || (C[5] = e("option", { value: "all" }, "All authors", -1)),
            (a(!0), i(N, null, K(f.value, (D) => (a(), i("option", {
              key: D,
              value: D
            }, u(D), 9, Zd))), 128))
          ], 512), [
            [wn, l.value]
          ]),
          e("button", {
            type: "button",
            class: "jr-btn-secondary jr-btn-sm",
            onClick: C[2] || (C[2] = (D) => s("openSearch"))
          }, [
            E(r(L), {
              icon: "tabler:sparkles",
              "aria-hidden": "true"
            }),
            C[6] || (C[6] = U(" Search full journal ", -1))
          ])
        ]),
        e("div", Qd, [
          (a(), i(N, null, K(b, (D) => e("button", {
            key: D.id,
            type: "button",
            class: F(["jr-pill", { active: c.value === D.id }]),
            onClick: (_) => c.value = D.id
          }, u(D.label), 11, tc)), 64))
        ])
      ]),
      S.value.length ? m("", !0) : (a(), J(bt, {
        key: 1,
        icon: "tabler:notes",
        title: "No matching entries",
        hint: "Try clearing your filters or run a full-journal search.",
        cta: "Reset filters",
        onCta: v
      })),
      (a(!0), i(N, null, K(S.value, (D) => (a(), i("section", {
        key: D.day,
        class: "jr-day-group"
      }, [
        e("div", ec, [
          e("span", nc, u(D.day), 1),
          C[7] || (C[7] = e("span", {
            class: "jr-day-line",
            "aria-hidden": "true"
          }, null, -1)),
          e("span", oc, u(D.entries.length) + " " + u(D.entries.length === 1 ? "item" : "items"), 1)
        ]),
        e("div", sc, [
          (a(!0), i(N, null, K(D.entries, (_) => (a(), i(N, {
            key: _.key
          }, [
            _.kind === "fact" ? (a(), i("article", {
              key: 0,
              class: F(["jr-entry-card", { fresh: _.fresh }])
            }, [
              e("div", ac, [
                e("div", rc, [
                  e("span", {
                    class: F(["jr-kind", `kind-${r(At)(_.event.event_type)}`])
                  }, u(r(It)(_.event.event_type)), 3),
                  (a(!0), i(N, null, K((_.event.tags || []).slice(0, 3), (H) => (a(), i("span", {
                    key: H,
                    class: "jr-chip",
                    style: { "font-size": "11px", padding: "1px 7px" }
                  }, " #" + u(H), 1))), 128))
                ]),
                e("span", ic, " #" + u(_.event.seq.toLocaleString()) + " · " + u(r(Yo)(_.event.ts)), 1)
              ]),
              e("h2", {
                class: "jr-entry-title",
                onClick: (H) => s("openEntry", _.event.id)
              }, u(r(Et)(_.event, t.taskTitle)), 9, lc),
              _.event.body && _.event.body.trim() !== r(Et)(_.event, t.taskTitle) ? (a(), i(N, { key: 0 }, [
                e("div", {
                  class: F(["jr-prose", { "jr-prose-collapsed": O(_.event.body) && !p.value.has(_.event.id) }]),
                  innerHTML: r(Gt)(_.event.body)
                }, null, 10, dc),
                O(_.event.body) ? (a(), i("button", {
                  key: 0,
                  type: "button",
                  class: "jr-btn-ghost",
                  style: { "margin-top": "6px", "padding-left": "0", color: "var(--p-primary-color)" },
                  onClick: (H) => P(_.event.id)
                }, u(p.value.has(_.event.id) ? "Show less" : "Read full entry"), 9, cc)) : m("", !0)
              ], 64)) : m("", !0),
              e("div", uc, [
                e("div", pc, [
                  r(Ot)(_.event) ? (a(), i("span", bc, [
                    e("span", vc, u(d(_.event)), 1),
                    U(" " + u(r(Ot)(_.event)), 1)
                  ])) : m("", !0),
                  e("span", null, u(r(rt)(_.event.ts, t.now)), 1),
                  _.event.task_id ? (a(), i("button", {
                    key: 1,
                    type: "button",
                    class: "jr-chip jr-chip-link",
                    onClick: (H) => s("openTask", _.event.task_id)
                  }, [
                    E(r(L), {
                      icon: "tabler:git-branch",
                      "aria-hidden": "true"
                    }),
                    e("span", null, u(t.taskTitle(_.event.task_id) || _.event.task_id), 1)
                  ], 8, gc)) : m("", !0)
                ]),
                e("button", {
                  type: "button",
                  class: "jr-btn-ghost",
                  onClick: (H) => s("openEntry", _.event.id)
                }, [
                  C[8] || (C[8] = U(" Inspect ", -1)),
                  E(r(L), {
                    icon: "tabler:arrow-up-right",
                    "aria-hidden": "true"
                  })
                ], 8, hc)
              ])
            ], 2)) : (a(), i("div", {
              key: 1,
              class: F(["jr-fold-card", { open: h.value.has(_.key) }])
            }, [
              e("button", {
                type: "button",
                class: "jr-fold-head",
                "aria-expanded": h.value.has(_.key),
                onClick: (H) => j(_.key)
              }, [
                E(r(L), {
                  icon: "tabler:chevron-right",
                  "aria-hidden": "true"
                }),
                e("span", yc, [
                  _.taskId && t.taskTitle(_.taskId) ? (a(), i("strong", kc, u(t.taskTitle(_.taskId)) + " · ", 1)) : m("", !0),
                  U(" " + u(r(ts)(_.events)), 1)
                ]),
                e("span", mc, u(r(rt)(_.at, t.now)), 1)
              ], 8, fc),
              h.value.has(_.key) ? (a(), i("ul", wc, [
                (a(!0), i(N, null, K(_.events, (H) => (a(), i("li", {
                  key: H.id
                }, [
                  e("span", null, u(r(Sn)(H, t.taskTitle)), 1),
                  e("small", null, u([r(Ot)(H), r(rt)(H.ts, t.now)].filter(Boolean).join(" · ")), 1)
                ]))), 128)),
                _.taskId ? (a(), i("li", jc, [
                  e("button", {
                    type: "button",
                    class: "jr-btn-ghost",
                    style: { "padding-left": "0", color: "var(--p-primary-color)" },
                    onClick: (H) => s("openTask", _.taskId)
                  }, " Open task branch ", 8, $c)
                ])) : m("", !0)
              ])) : m("", !0)
            ], 2))
          ], 64))), 128))
        ])
      ]))), 128)),
      t.moreHistory ? (a(), i("div", xc, [
        e("button", {
          type: "button",
          class: "jr-btn-secondary",
          disabled: t.loadingMore,
          onClick: C[3] || (C[3] = (D) => s("loadMore"))
        }, [
          E(r(L), {
            icon: t.loadingMore ? "tabler:loader-2" : "tabler:history",
            class: F({ spin: t.loadingMore }),
            "aria-hidden": "true"
          }, null, 8, ["icon", "class"]),
          U(" " + u(t.loadingMore ? "Loading earlier entries…" : "Load earlier entries"), 1)
        ], 8, _c)
      ])) : m("", !0)
    ]));
  }
});
class Zt extends Error {
  constructor() {
    super("This journal was deleted or is no longer shared with you."), this.name = "JournalGoneError";
  }
}
function Tc(t) {
  const n = t, o = n?.response?.status ?? n?.status;
  return typeof o == "number" ? o : void 0;
}
function Vt(t) {
  if (t instanceof Zt) return !0;
  const n = Tc(t);
  return n === 404 || n === 403;
}
function Rt(t) {
  const n = new URLSearchParams();
  for (const [s, c] of Object.entries(t)) c !== void 0 && c !== "" && n.set(s, String(c));
  const o = n.toString();
  return o ? `?${o}` : "";
}
function ut(t, n) {
  return Vt(t) ? new Zt() : new Error(Sc(t, n));
}
function Sc(t, n) {
  const o = t, s = o?.response?.data?.error ?? o?.data?.error;
  return typeof s == "string" && s ? s : typeof o?.message == "string" && o.message && !/status code|request failed/i.test(o.message) ? o.message : n;
}
const Ec = 200;
class Mc {
  constructor(n) {
    this.journalId = n;
  }
  base() {
    return `/api/v1/workspace/journals/${this.journalId}`;
  }
  /** Counts, executive summary, newest facts, artifacts, graphs, agent positions, spans and live editing sessions. */
  async state() {
    try {
      const n = Rt({
        limit: Ec,
        cursor_limit: 200,
        span_limit: 200,
        task_limit: 1,
        graph_limit: 25,
        artifact_limit: 25
      }), { data: o } = await lt.get(`${this.base()}${n}`);
      if (!o.success) throw new Error(o.error || "failed to read the journal");
      return o.journal;
    } catch (n) {
      throw ut(n, "Couldn’t read this journal.");
    }
  }
  /**
   * The whole task tree, flattened. The state read carries one page of tasks,
   * so counts and searches are taken over the tree read instead.
   */
  async tasks(n = 5e3, o = 6) {
    try {
      const { data: s } = await lt.get(`${this.base()}/tree${Rt({ depth: o, limit: n })}`);
      if (!s.success) throw new Error(s.error || "failed to read the task tree");
      const c = [], l = (g, p) => {
        for (const h of g || []) {
          const { children: b, ...f } = h;
          c.push({ ...f, parent_task_id: f.parent_task_id || p }), b?.length && l(b, f.id);
        }
      };
      return l(s.tree?.children || []), { tasks: c, bounded: c.length >= n };
    } catch (s) {
      throw ut(s, "Couldn’t read this journal’s work.");
    }
  }
  /** Paginated chronological entries for loading earlier timeline history. */
  async events(n = {}) {
    try {
      const { data: o } = await lt.get(`${this.base()}/events${Rt({ limit: n.limit ?? 60, before_seq: n.beforeSeq })}`);
      if (!o.success) throw new Error(o.error || "failed to read entries");
      const s = o.page || o;
      return {
        events: s.events || [],
        hasMore: s.has_more === !0,
        nextBeforeSeq: s.next_before_seq
      };
    } catch (o) {
      throw ut(o, "Couldn’t load earlier entries.");
    }
  }
  /** Actionable next tasks ready to pick up. */
  async frontier(n = 25) {
    try {
      const { data: o } = await lt.get(`${this.base()}/frontier${Rt({ limit: n })}`);
      return o.success ? o.frontier || { actionable: [] } : { actionable: [] };
    } catch (o) {
      if (Vt(o)) throw new Zt();
      return { actionable: [] };
    }
  }
  /** One task with its parents, children, dependencies and the facts recorded on it. */
  async branch(n, o = 100) {
    try {
      const { data: s } = await lt.get(`${this.base()}/branch${Rt({ task_id: n, fact_limit: o })}`);
      if (!s.success) throw new Error(s.error || "failed to read the task");
      return s.branch;
    } catch (s) {
      throw ut(s, "Couldn’t open this task.");
    }
  }
  async event(n) {
    try {
      const { data: o } = await lt.get(`${this.base()}/events/${encodeURIComponent(n)}`);
      if (!o.success) throw new Error(o.error || "failed to read the fact");
      return o.event;
    } catch (o) {
      throw ut(o, "Couldn’t open this fact.");
    }
  }
  /** Available knowledge & decision graphs on this journal. */
  async graphs(n = 50) {
    try {
      const { data: o } = await lt.get(`${this.base()}/graphs${Rt({ limit: n })}`);
      return o.success ? o.graphs || [] : [];
    } catch (o) {
      if (Vt(o)) throw new Zt();
      return [];
    }
  }
  /** Focused window of one graph for readable card-based exploration. */
  async graphWindow(n, o) {
    try {
      const s = Rt({ mode: "window", node_id: o, levels: 2, limit: 60, edge_limit: 160 }), { data: c } = await lt.get(`${this.base()}/graphs/${encodeURIComponent(n)}${s}`);
      if (!c.success) throw new Error(c.error || "failed to load graph");
      return c.result || { nodes: [], edges: [] };
    } catch (s) {
      throw ut(s, "Couldn’t load the relationship map.");
    }
  }
  /** Facts across the whole journal that match by text or, when available, by meaning. */
  async recall(n, o = 30) {
    try {
      const { data: s } = await lt.post(`${this.base()}/search`, { query: n, limit: o });
      if (!s.success) throw new Error(s.error || "search failed");
      return s.events || [];
    } catch (s) {
      throw ut(s, "Couldn’t search this journal.");
    }
  }
  /** Exact full-text search across the journal. */
  async searchText(n, o = 30) {
    try {
      const { data: s } = await lt.post(`${this.base()}/search_text`, { query: n, limit: o });
      if (!s.success) throw new Error(s.error || "search failed");
      return s.events || [];
    } catch (s) {
      throw ut(s, "Couldn’t search this journal.");
    }
  }
  async health() {
    try {
      const { data: n } = await lt.get(`${this.base()}/health`);
      return n.success ? n.health || {} : { status: "unknown" };
    } catch (n) {
      if (Vt(n)) throw new Zt();
      return { status: "unknown" };
    }
  }
  // ── Human Write Mutations ───────────────────────────────────────────────
  async appendEntry(n) {
    try {
      const { data: o } = await lt.post(`${this.base()}/events`, n);
      if (!o.success) throw new Error(o.error || "failed to save entry");
      return o.journal || o;
    } catch (o) {
      throw ut(o, "Couldn’t save this entry.");
    }
  }
  async createCheckpoint(n) {
    try {
      const { data: o } = await lt.post(`${this.base()}/checkpoints`, n);
      if (!o.success) throw new Error(o.error || "failed to save checkpoint");
      return o.result || o;
    } catch (o) {
      throw ut(o, "Couldn’t save this checkpoint.");
    }
  }
  async updateDigest(n) {
    try {
      const { data: o } = await lt.put(`${this.base()}/digest`, n);
      if (!o.success) throw new Error(o.error || "failed to update summary");
    } catch (o) {
      throw ut(o, "Couldn’t update the summary.");
    }
  }
  async upsertTask(n) {
    try {
      const { data: o } = await lt.post(`${this.base()}/tasks`, n);
      if (!o.success) throw new Error(o.error || "failed to save task");
      return o.journal || o;
    } catch (o) {
      throw ut(o, "Couldn’t save this task.");
    }
  }
  async transitionTask(n, o) {
    try {
      const { data: s } = await lt.post(`${this.base()}/tasks/${encodeURIComponent(n)}/transition`, o);
      if (!s.success) throw new Error(s.error || "failed to update task status");
    } catch (s) {
      throw ut(s, "Couldn’t update task status.");
    }
  }
  async focusTask(n) {
    try {
      const { data: o } = await lt.post(`${this.base()}/focus`, { task_id: n });
      if (!o.success) throw new Error(o.error || "failed to focus task");
    } catch (o) {
      throw ut(o, "Couldn’t focus this task.");
    }
  }
}
const Ic = 3 * 86400;
function Ke(t, n) {
  const o = Math.max(0, Math.floor(n - t)), s = o < 3600 ? "live" : o < Ic ? "recent" : "dormant";
  return { seconds: o, label: rt(t, n), tier: s };
}
const Ac = /* @__PURE__ */ new Set([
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
function ze(t) {
  return Ac.has(String(t || "").toLowerCase());
}
function zc(t) {
  const n = new Set(t.map((s) => s.id)), o = /* @__PURE__ */ new Map();
  for (const s of t) {
    const c = s.parent_task_id && s.parent_task_id !== s.id && n.has(s.parent_task_id) ? s.parent_task_id : "", l = o.get(c) || [];
    l.push(s), o.set(c, l);
  }
  return o;
}
const vn = /* @__PURE__ */ new WeakMap();
function Lc(t) {
  const n = vn.get(t);
  if (n) return n;
  const o = zc(t), s = { children: o, activity: Bc(t, o) };
  return vn.set(t, s), s;
}
function Pc(t, n, o) {
  const s = [], c = [...n.get(t.id) || []];
  for (; c.length; ) {
    const l = c.shift();
    o.has(l.id) || (o.add(l.id), s.push(l), c.push(...n.get(l.id) || []));
  }
  return s;
}
function Bc(t, n) {
  const o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set(), c = [], l = (g) => {
    for (c.push({ task: g, opened: !1 }); c.length; ) {
      const p = c.pop(), h = p.task;
      if (p.opened) {
        let b = h.updated_at;
        for (const f of n.get(h.id) || [])
          b = Math.max(b, o.get(f.id) ?? f.updated_at);
        o.set(h.id, b);
        continue;
      }
      if (!s.has(h.id)) {
        s.add(h.id), c.push({ task: h, opened: !0 });
        for (const b of n.get(h.id) || []) c.push({ task: b, opened: !1 });
      }
    }
  };
  for (const g of n.get("") || []) l(g);
  for (const g of t) s.has(g.id) || l(g);
  return o;
}
function Oc(t, n) {
  const { children: o, activity: s } = Lc(t), c = new Map(t.map((p) => [p.id, p])), l = (p) => Ke(s.get(p.id) ?? p.updated_at, n).tier === "dormant", g = [];
  for (const p of t) {
    if (!l(p)) continue;
    const h = p.parent_task_id && p.parent_task_id !== p.id ? c.get(p.parent_task_id) : void 0;
    if (h && l(h)) continue;
    const b = Pc(p, o, /* @__PURE__ */ new Set([p.id])), f = s.get(p.id) ?? p.updated_at, M = {
      root: p,
      members: b,
      lastActivityAt: f,
      age: Ke(f, n),
      openCount: 0,
      blockedCount: 0,
      doneCount: 0
    };
    for (const S of [p, ...b]) {
      const O = String(S.status || "").toLowerCase();
      ze(O) ? M.doneCount += 1 : O === "blocked" ? M.blockedCount += 1 : M.openCount += 1;
    }
    g.push(M);
  }
  return g.sort((p, h) => p.lastActivityAt - h.lastActivityAt || p.root.title.localeCompare(h.root.title));
}
function qc(t, n) {
  const o = new Map(t.map((l) => [l.id, l])), s = (l) => {
    let g = l;
    const p = /* @__PURE__ */ new Set();
    for (; g.parent_task_id && o.has(g.parent_task_id) && !p.has(g.id); )
      p.add(g.id), g = o.get(g.parent_task_id);
    return g;
  }, c = /* @__PURE__ */ new Map();
  for (const l of Oc(t, n)) {
    if (!l.openCount && !l.blockedCount) continue;
    const g = s(l.root), p = c.get(g.id) || { root: g, tasks: 0, open: 0, lastActivityAt: 0 };
    p.tasks += l.members.length + 1, p.open += l.openCount + l.blockedCount, p.lastActivityAt = Math.max(p.lastActivityAt, l.lastActivityAt), c.set(g.id, p);
  }
  return [...c.values()].sort((l, g) => l.lastActivityAt - g.lastActivityAt);
}
const Dc = { blocker: "blocker", question: "question" }, gn = { blocked: 0, blocker: 1, question: 2, stalled: 3 };
function Fc(t) {
  return t.event_type.replace(/^.*:/, "").toLowerCase();
}
function Nc(t, n) {
  return String(t.effective_state || t.lifecycle || "active").toLowerCase() === "active" && !t.superseded_by_event_id && !n.has(t.id);
}
function Uc(t, n, o, s) {
  const c = new Map(t.map((b) => [b.id, b])), l = new Set(n.map((b) => b.supersedes_event_id || "").filter(Boolean)), g = [], p = /* @__PURE__ */ new Set(), h = (b) => {
    const f = b?.parent_task_id ? c.get(b.parent_task_id) : void 0;
    return f ? f.title : "";
  };
  for (const b of t)
    b.status === "blocked" && (p.add(b.id), g.push({ ref: { kind: "task", id: b.id }, reason: "blocked", title: b.title, detail: h(b), at: b.updated_at }));
  for (const b of n) {
    const f = Dc[Fc(b)], M = (b.title || b.body || "").trim();
    if (!f || !M || !Nc(b, l)) continue;
    const S = b.task_id ? c.get(b.task_id) : void 0;
    S && ze(S.status) || g.push({
      ref: { kind: "fact", id: b.id },
      reason: f,
      title: M.split(`
`)[0],
      detail: S?.title || Mt(b.actor_id || "").label,
      at: b.ts
    });
  }
  for (const b of o.resumable) {
    if (p.has(b.task_id)) continue;
    const f = b.task_updated_at || c.get(b.task_id)?.updated_at || 0;
    Ke(f, s).tier !== "live" && (p.add(b.task_id), g.push({ ref: { kind: "task", id: b.task_id }, reason: "stalled", title: b.task_title || c.get(b.task_id)?.title || Ae, detail: h(c.get(b.task_id)), at: f }));
  }
  return g.sort((b, f) => gn[b.reason] - gn[f.reason] || f.at - b.at);
}
function Rc(t, n, o) {
  const s = new Set(n.filter((l) => l.ref.kind === "task").map((l) => l.ref.id)), c = /* @__PURE__ */ new Map();
  for (const l of t.leases)
    s.has(l.task_id) || c.has(l.task_id) || c.set(l.task_id, {
      ref: { kind: "task", id: l.task_id },
      title: l.task_title || o(l.task_id) || Ae,
      detail: `${Mt(l.agent_id).label} · ${l.capability === "WRITE" ? "editing" : "planning"}`,
      at: l.issued_at
    });
  return [...c.values()].sort((l, g) => g.at - l.at);
}
function Wc(t, n, o) {
  const s = /* @__PURE__ */ new Map();
  for (const c of [...t].sort((l, g) => g.ts - l.ts || g.seq - l.seq)) {
    const l = Xo(c.ts, o), g = s.get(l) || [];
    g.push({ ...c, fresh: n !== null && c.seq > n }), s.set(l, g);
  }
  return [...s.entries()].map(([c, l]) => ({ day: c, entries: es(l, c) }));
}
function Hc(t) {
  return t.reduce((n, o) => n + o.entries.filter((s) => s.fresh).length, 0);
}
function Vc(t, n, o = 20) {
  const s = n.toLowerCase().split(/\s+/).filter(Boolean);
  return s.length ? t.filter((c) => {
    const l = `${c.title} ${c.description || ""}`.toLowerCase();
    return s.every((g) => l.includes(g));
  }).sort((c, l) => Number(ze(c.status)) - Number(ze(l.status)) || l.updated_at - c.updated_at).slice(0, o) : [];
}
const Re = {
  now: 0,
  leases: [],
  resumable: [],
  counts: { active: 0, write: 0, planning: 0, resumable: 0 },
  limit: 100,
  has_more: !1
};
function En(t) {
  return `chestor.journal.seen:${t}`;
}
function Gc(t) {
  try {
    const n = Number(localStorage.getItem(En(t)));
    return Number.isFinite(n) && n > 0 ? n : null;
  } catch {
    return null;
  }
}
function Kc(t, n) {
  try {
    n > 0 && localStorage.setItem(En(t), String(n));
  } catch {
  }
}
function ie(t, n) {
  return t instanceof Error ? t.message : n;
}
function Jc(t, n) {
  const o = z(() => new Mc(t.value)), s = vt([]), c = q(!1), l = vt([]), g = q(!1), p = q(void 0), h = q(!1), b = vt({}), f = vt([]), M = q({
    total: 0,
    lastSeq: 0,
    lastTs: 0,
    openTasks: 0,
    artifactCount: 0
  }), S = vt({ actionable: [] }), O = vt([]), P = q(""), j = vt(null), v = q(!1), d = q(""), x = vt(Re), C = vt([]), D = vt([]), _ = q({ status: "unknown" }), H = q(!0), T = q(!1), y = q(""), k = q(!1), R = q(!1), ot = q(null), Q = q(Math.floor(Date.now() / 1e3)), Z = q(""), at = q("semantic"), tt = vt([]), I = q(!1), W = q(""), w = q(null), it = q([]), pt = vt(null), dt = q(!1), wt = q("");
  let jt, te, qt, zt = 0, $t = 0, xt = 0, Lt = 0;
  const he = z(() => Uc(s.value, l.value, x.value, Q.value)), fe = z(() => new Map(s.value.map((A) => [A.id, A])));
  function _t(A) {
    return A && fe.value.get(A)?.title || "";
  }
  const ee = z(() => Rc(x.value, he.value, _t)), Kt = z(() => Wc(l.value, ot.value, Q.value)), Pe = z(() => Hc(Kt.value)), ye = z(() => Vo(C.value, D.value, Q.value)), Be = z(() => Go(ye.value)), Oe = z(() => {
    const A = new Map(l.value.map((B) => [B.id, B.task_id]));
    return new Map(ye.value.map((B) => [B.id, Ko(B, A)]));
  }), ke = z(() => qc(s.value, Q.value)), Jt = z(() => Vc(s.value, Z.value)), me = z(() => (b.value.digest || "").trim()), we = z(() => b.value.digest_updated_at || 0), je = z(() => {
    const A = b.value.digest_source_seq || 0;
    return A > 0 && M.value.lastSeq > A ? M.value.lastSeq - A : 0;
  });
  async function $e(A) {
    const [B, Y, et, X] = await Promise.all([
      o.value.state(),
      o.value.tasks(),
      o.value.health(),
      o.value.frontier(25)
    ]);
    if (A === xt) {
      if (s.value = Y.tasks, c.value = Y.bounded, l.value = B.events || [], g.value = B.event_page?.has_more === !0, p.value = B.event_page?.next_before_seq, b.value = B.journal_state || {}, f.value = B.artifacts || [], B.graphs?.length && (O.value = B.graphs, !P.value)) {
        const Yt = B.graphs.find((re) => re.kind === "current-work") || B.graphs.find((re) => re.id !== "map") || B.graphs[0];
        P.value = Yt?.id || "";
      }
      M.value = {
        total: B.stats?.total || (B.events || []).length,
        lastSeq: B.stats?.last_seq || 0,
        lastTs: B.stats?.last_ts || 0,
        openTasks: B.stats?.open_task_count ?? Y.tasks.filter((Yt) => !["done", "closed", "completed", "cancelled", "canceled", "abandoned"].includes(Yt.status)).length,
        artifactCount: B.stats?.artifact_count ?? (B.artifacts || []).length
      }, S.value = X || { actionable: [] }, x.value = B.work_control || Re, C.value = B.cursors?.items || [], D.value = B.spans?.items || [], _.value = et, T.value || (ot.value = Gc(t.value)), Kc(t.value, B.stats?.last_seq || 0), T.value = !0;
    }
  }
  async function ne() {
    const A = ++xt;
    if (!t.value) {
      y.value = "Journal entry id is required.", H.value = !1;
      return;
    }
    H.value = !0;
    try {
      await $e(A), A === xt && (y.value = "");
    } catch (B) {
      A === xt && (Vt(B) ? Dt() : y.value = ie(B, "Couldn’t read this journal."));
    } finally {
      A === xt && (H.value = !1);
    }
  }
  async function ft() {
    if (k.value || !t.value || H.value) return;
    const A = ++xt;
    try {
      await $e(A), A === xt && w.value?.kind === "task" && await se(w.value, !0);
    } catch (B) {
      Vt(B) && Dt();
    }
  }
  function Dt() {
    k.value = !0, y.value = new Zt().message, qt && (clearInterval(qt), qt = void 0);
  }
  async function qe() {
    if (h.value || !g.value) return;
    const A = p.value ?? l.value[l.value.length - 1]?.seq;
    if (A) {
      h.value = !0;
      try {
        const B = await o.value.events({ limit: 60, beforeSeq: A }), Y = new Set(l.value.map((X) => X.id)), et = B.events.filter((X) => !Y.has(X.id));
        l.value = [...l.value, ...et], g.value = B.hasMore, p.value = B.nextBeforeSeq;
      } catch (B) {
        Vt(B) ? Dt() : y.value = ie(B, "Couldn’t load earlier entries.");
      } finally {
        h.value = !1;
      }
    }
  }
  async function xe(A, B) {
    const Y = ++Lt;
    if (!O.value.length)
      try {
        const X = await o.value.graphs();
        if (Y !== Lt) return;
        O.value = X;
      } catch {
      }
    const et = A || P.value || O.value.find((X) => X.kind === "current-work")?.id || O.value.find((X) => X.id !== "map")?.id || O.value[0]?.id || "";
    if (!et) {
      j.value = { nodes: [], edges: [] };
      return;
    }
    P.value = et, v.value = !0, d.value = "";
    try {
      const X = await o.value.graphWindow(et, B);
      if (Y !== Lt) return;
      j.value = X;
    } catch (X) {
      Y === Lt && (d.value = ie(X, "Couldn’t load the relationship map."));
    } finally {
      Y === Lt && (v.value = !1);
    }
  }
  let oe = [];
  function De(A) {
    return oe.find((B) => B.id === A);
  }
  function _e() {
    oe = [...l.value, ...tt.value, ...pt.value?.kind === "task" ? pt.value.branch.facts : []];
  }
  async function se(A, B = !1) {
    const Y = ++$t;
    B || (dt.value = !0, wt.value = "");
    try {
      let et;
      if (A.kind === "task")
        et = { kind: "task", branch: await o.value.branch(A.id) };
      else {
        const X = De(A.id);
        et = { kind: "fact", event: X && X.body !== void 0 ? X : await o.value.event(A.id) };
      }
      if (Y !== $t) return;
      pt.value = et, wt.value = "";
    } catch (et) {
      Y === $t && !B && (wt.value = ie(et, "Couldn’t open this item."));
    } finally {
      Y === $t && (dt.value = !1);
    }
  }
  function Ce(A, B = !1) {
    it.value = B && w.value ? [...it.value, w.value] : [], _e(), w.value = A, pt.value = null, se(A);
  }
  function ae() {
    const A = it.value[it.value.length - 1];
    A && (it.value = it.value.slice(0, -1), _e(), w.value = A, pt.value = null, se(A));
  }
  function Te() {
    $t++, it.value = [], w.value = null, pt.value = null, wt.value = "", dt.value = !1;
  }
  async function Pt() {
    const A = Z.value.trim(), B = ++zt;
    if (!A) {
      tt.value = [], I.value = !1, W.value = "";
      return;
    }
    I.value = !0;
    try {
      const Y = at.value === "text" ? await o.value.searchText(A) : await o.value.recall(A);
      if (B !== zt) return;
      tt.value = Y.filter(Qe), W.value = "";
    } catch (Y) {
      B === zt && (tt.value = [], W.value = ie(Y, "Search failed."));
    } finally {
      B === zt && (I.value = !1);
    }
  }
  async function Fe(A) {
    if (!n.value) throw new Error("This journal is read-only.");
    R.value = !0;
    try {
      A.event_type === "checkpoint" ? await o.value.createCheckpoint({
        title: A.title,
        body: A.body?.trim() || A.title,
        task_id: A.task_id,
        tags: A.tags
      }) : await o.value.appendEntry(A), await ft();
    } finally {
      R.value = !1;
    }
  }
  async function Ne(A) {
    if (!n.value) throw new Error("This journal is read-only.");
    R.value = !0;
    try {
      await o.value.updateDigest({ digest: A, source_seq: M.value.lastSeq || void 0 }), await ft();
    } finally {
      R.value = !1;
    }
  }
  async function Se(A) {
    if (!n.value) throw new Error("This journal is read-only.");
    R.value = !0;
    try {
      const B = await o.value.upsertTask(A);
      return await ft(), B.task_id;
    } finally {
      R.value = !1;
    }
  }
  async function Ft(A, B, Y) {
    if (!n.value) throw new Error("This journal is read-only.");
    R.value = !0;
    try {
      await o.value.transitionTask(A, { action: B, reason: Y }), await ft();
    } finally {
      R.value = !1;
    }
  }
  async function Bt(A) {
    if (!n.value) throw new Error("This journal is read-only.");
    R.value = !0;
    try {
      await o.value.focusTask(A), await ft();
    } finally {
      R.value = !1;
    }
  }
  return kt(Z, () => {
    zt++, clearTimeout(jt), jt = setTimeout(Pt, 300);
  }), kt(at, () => {
    Z.value.trim() && Pt();
  }), kt(t, () => {
    T.value = !1, k.value = !1, s.value = [], l.value = [], b.value = {}, f.value = [], O.value = [], P.value = "", j.value = null, S.value = { actionable: [] }, x.value = Re, D.value = [], C.value = [], tt.value = [], oe = [], zt++, Lt++, Z.value = "", W.value = "", I.value = !1, Te(), ne();
  }), Xe(() => {
    kt(t, (A, B, Y) => {
      if (!A) return;
      const et = on(`kickside.thread.${A}.projection.chestor.journal:state`, () => {
        ft();
      }), X = on(`kickside.thread.${A}.projection.chestor.journal:graph_state`, () => {
        j.value && P.value && xe(P.value);
      });
      Y(() => {
        et(), X();
      });
    }, { immediate: !0 }), qt = setInterval(ft, 15e3), te = setInterval(() => {
      Q.value = Math.floor(Date.now() / 1e3);
    }, 3e4);
  }), Ze(() => {
    clearTimeout(jt), qt && clearInterval(qt), te && clearInterval(te), xt++, zt++, $t++, Lt++;
  }), {
    tasks: s,
    tasksBounded: c,
    events: l,
    eventsHasMore: g,
    loadingMoreEvents: h,
    summaryState: b,
    digest: me,
    digestUpdatedAt: we,
    digestLag: je,
    artifacts: f,
    stats: M,
    frontier: S,
    graphs: O,
    activeGraphId: P,
    graphWindow: j,
    graphLoading: v,
    graphError: d,
    control: x,
    spans: D,
    health: _,
    loading: H,
    loaded: T,
    error: y,
    gone: k,
    saving: R,
    clock: Q,
    seenSeq: ot,
    needs: he,
    working: ee,
    days: Kt,
    fresh: Pe,
    agents: Be,
    agentTasks: Oe,
    quiet: ke,
    taskById: fe,
    taskTitle: _t,
    query: Z,
    searchMode: at,
    matchedTasks: Jt,
    matchedFacts: tt,
    searching: I,
    searchError: W,
    selected: w,
    trail: it,
    detail: pt,
    detailLoading: dt,
    detailError: wt,
    load: ne,
    refresh: ft,
    loadMoreEvents: qe,
    loadGraphWindow: xe,
    open: Ce,
    back: ae,
    close: Te,
    publishEntry: Fe,
    saveDigest: Ne,
    createTask: Se,
    transitionTask: Ft,
    focusTask: Bt
  };
}
const Yc = { class: "jr" }, Xc = {
  key: 0,
  class: "kx-loading kx-loading-centered"
}, Zc = { class: "kx-loading-inner" }, Qc = { class: "jr-topbar" }, tu = { class: "jr-topbar-inner" }, eu = { class: "jr-brand" }, nu = { class: "jr-brand-mark" }, ou = { class: "jr-brand-text" }, su = { class: "jr-brand-row" }, au = { class: "jr-brand-sub jr-tnum" }, ru = {
  class: "jr-nav-tabs",
  "aria-label": "Journal views"
}, iu = {
  key: 0,
  class: "jr-tab-count jr-tnum"
}, lu = {
  key: 0,
  class: "jr-tab-count jr-tnum"
}, du = { class: "jr-actions" }, cu = { class: "jr-activity-wrap" }, uu = ["aria-expanded"], pu = {
  key: 0,
  class: "jr-pulse",
  "aria-hidden": "true"
}, bu = { class: "jr-tnum" }, vu = {
  key: 0,
  class: "jr-popover",
  role: "dialog",
  "aria-label": "Active contributors"
}, gu = { class: "jr-popover-head" }, hu = {
  key: 0,
  style: { padding: "14px", "font-size": "12.5px", color: "var(--p-text-muted-color)" }
}, fu = ["onClick"], yu = { class: "jr-avatar" }, ku = { style: { flex: "1", "min-width": "0" } }, mu = { style: { display: "flex", "align-items": "center", "justify-content": "space-between", gap: "8px" } }, wu = { style: { "font-size": "13px" } }, ju = {
  key: 0,
  class: "jr-tnum",
  style: { "font-size": "11px", color: "var(--jr-milestone)", "font-weight": "600" }
}, $u = { style: { "font-size": "11.5px", color: "var(--p-text-muted-color)" } }, xu = { style: { "font-size": "12px", overflow: "hidden", "text-overflow": "ellipsis", "white-space": "nowrap", "margin-top": "2px" } }, _u = {
  key: 0,
  class: "jr-container",
  style: { "padding-bottom": "0" }
}, Cu = { class: "jr-banner-stack" }, Tu = {
  key: 8,
  class: "jr-toast",
  role: "status"
}, Su = /* @__PURE__ */ mt({
  __name: "JournalApp",
  setup(t) {
    const n = Ln(), o = z(() => n.value?.entryId || ""), s = z(() => (n.value?.mode || "preview") === "preview"), c = z(() => !n.value?.readOnly), l = q("brief"), g = q(!1), p = q(void 0), h = q(void 0), b = q(""), f = q(!1), M = q(!1), S = q(!1), O = q({ open: !1, kind: "note" }), P = q("");
    let j;
    const v = Jc(o, c), {
      tasks: d,
      tasksBounded: x,
      events: C,
      eventsHasMore: D,
      loadingMoreEvents: _,
      digest: H,
      digestUpdatedAt: T,
      digestLag: y,
      artifacts: k,
      stats: R,
      frontier: ot,
      graphs: Q,
      activeGraphId: Z,
      graphWindow: at,
      graphLoading: tt,
      graphError: I,
      control: W,
      health: w,
      loading: it,
      loaded: pt,
      error: dt,
      saving: wt,
      clock: jt,
      seenSeq: te,
      needs: qt,
      days: zt,
      fresh: $t,
      agents: xt,
      agentTasks: Lt,
      quiet: he,
      taskById: fe,
      taskTitle: _t,
      query: ee,
      searchMode: Kt,
      matchedTasks: Pe,
      matchedFacts: ye,
      searching: Be,
      searchError: Oe,
      selected: ke,
      detail: Jt,
      detailLoading: me,
      detailError: we,
      load: je,
      loadMoreEvents: $e,
      loadGraphWindow: ne,
      open: ft,
      close: Dt,
      publishEntry: qe,
      saveDigest: xe,
      createTask: oe,
      transitionTask: De,
      focusTask: _e
    } = v;
    Pn(je);
    const se = z(() => s.value && !g.value), Ce = z(() => w.value.status === "degraded"), ae = z(() => w.value.status === "ok" ? "ok" : w.value.status === "degraded" ? "degraded" : "unknown"), Te = z(() => ae.value === "ok" ? "Healthy" : ae.value === "degraded" ? "Behind" : "Ready"), Pt = z(() => {
      const V = W.value.leases.map((nt) => ({
        id: `lease:${nt.lease_id}`,
        name: Mt(nt.agent_id).label,
        initials: Mt(nt.agent_id).initials,
        role: nt.capability === "WRITE" ? "Editing" : "Planning",
        taskId: nt.task_id,
        taskTitle: nt.task_title || _t(nt.task_id) || nt.task_id,
        remaining: ve(nt.remaining_s)
      })), $ = new Set(V.map((nt) => nt.name)), G = xt.value.now.filter((nt) => nt.working && !$.has(nt.label)).map((nt) => ({
        id: nt.id,
        name: nt.label,
        initials: nt.initials,
        role: "Active",
        taskId: Lt.value.get(nt.id) || "",
        taskTitle: nt.purpose,
        remaining: ""
      }));
      return [...V, ...G];
    }), Fe = z(() => Jt.value?.kind === "task" ? Jt.value.branch : null), Ne = z(() => ke.value?.kind === "fact" && Jt.value?.kind === "fact" ? Jt.value.event : null), Se = z(() => ke.value?.kind === "fact");
    function Ft(V) {
      P.value = V, clearTimeout(j), j = setTimeout(() => {
        P.value = "";
      }, 2800);
    }
    function Bt(V, $) {
      if (l.value = V, f.value = !1, V === "timeline" && (p.value = $ || "all"), V === "tasks") {
        h.value = $ || "all";
        const G = b.value || d.value[0]?.id;
        G && Y(G);
      }
      V === "graph" && !at.value && ne();
    }
    function A(V = "brief") {
      g.value = !0, Bt(V);
    }
    function B(V) {
      M.value = !1, f.value = !1, ft({ kind: "fact", id: V });
    }
    function Y(V) {
      b.value = V, ft({ kind: "task", id: V });
    }
    function et(V) {
      g.value = !0, M.value = !1, f.value = !1, l.value = "tasks", Y(V);
    }
    function X(V = "note", $) {
      c.value && (Dt(), O.value = { open: !0, kind: V, taskId: $ });
    }
    async function Yt(V) {
      try {
        await qe(V), O.value.open = !1, Ft("Entry published to journal");
      } catch ($) {
        dt.value = $ instanceof Error ? $.message : "Could not publish entry.";
      }
    }
    async function re(V) {
      try {
        await xe(V), S.value = !1, Ft("Executive summary updated");
      } catch ($) {
        dt.value = $ instanceof Error ? $.message : "Could not update summary.";
      }
    }
    async function Mn(V) {
      try {
        const $ = await oe(V);
        $ && Y($), Ft("Task created");
      } catch ($) {
        dt.value = $ instanceof Error ? $.message : "Could not create task.";
      }
    }
    async function tn(V, $) {
      try {
        await De(V, $), Ft(`Task updated (${$})`);
      } catch (G) {
        dt.value = G instanceof Error ? G.message : "Could not update task.";
      }
    }
    async function In(V) {
      try {
        await _e(V), Ft("Task set as current focus");
      } catch ($) {
        dt.value = $ instanceof Error ? $.message : "Could not focus task.";
      }
    }
    function An(V) {
      navigator.clipboard?.writeText(`#${V}`).catch(() => {
      }), Ft(`Copied #${V.toLocaleString()}`);
    }
    function en(V) {
      const $ = V.composedPath()[0], G = !!($ && ["INPUT", "TEXTAREA", "SELECT"].includes($.tagName));
      if ((V.metaKey || V.ctrlKey) && V.key.toLowerCase() === "k") {
        V.preventDefault(), M.value = !M.value;
        return;
      }
      if (V.key === "Escape") {
        M.value = !1, O.value.open = !1, S.value = !1, f.value = !1, Se.value && Dt();
        return;
      }
      !G && V.key === "/" && (V.preventDefault(), M.value = !0);
    }
    return kt(o, () => {
      g.value = !1, b.value = "";
    }), Xe(() => {
      window.addEventListener("keydown", en);
    }), Ze(() => {
      window.removeEventListener("keydown", en), clearTimeout(j);
    }), (V, $) => (a(), i("div", Yc, [
      !r(pt) && r(it) ? (a(), i("div", Xc, [
        e("div", Zc, [
          E(r(L), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          $[17] || ($[17] = U("Opening the journal…", -1))
        ])
      ])) : r(pt) ? se.value ? (a(), J(zl, {
        key: 2,
        digest: r(H),
        "digest-updated-at": r(T),
        health: r(w),
        "active-agents-count": Pt.value.length,
        stats: r(R),
        tasks: r(d),
        events: r(C),
        "task-title": r(_t),
        now: r(jt),
        "can-edit": c.value,
        onOpenFull: A,
        onOpenEntry: B,
        onOpenComposer: $[0] || ($[0] = (G) => X(G))
      }, null, 8, ["digest", "digest-updated-at", "health", "active-agents-count", "stats", "tasks", "events", "task-title", "now", "can-edit"])) : (a(), i(N, { key: 3 }, [
        e("header", Qc, [
          e("div", tu, [
            e("div", eu, [
              e("span", nu, [
                E(r(L), {
                  icon: "tabler:notebook",
                  "aria-hidden": "true"
                })
              ]),
              e("div", ou, [
                e("div", su, [
                  $[18] || ($[18] = e("span", { class: "jr-brand-title" }, "Journal", -1)),
                  e("span", {
                    class: F(["jr-health", ae.value])
                  }, u(Te.value), 3)
                ]),
                e("span", au, u(r(St)(r(R).total)) + " entries · " + u(r(St)(r(R).openTasks)) + " open tasks ", 1)
              ])
            ]),
            e("nav", ru, [
              e("button", {
                type: "button",
                class: F(["jr-nav-tab", { active: l.value === "brief" }]),
                onClick: $[1] || ($[1] = (G) => Bt("brief"))
              }, [
                E(r(L), {
                  icon: "tabler:layout-dashboard",
                  "aria-hidden": "true"
                }),
                $[19] || ($[19] = e("span", null, "Brief", -1))
              ], 2),
              e("button", {
                type: "button",
                class: F(["jr-nav-tab", { active: l.value === "timeline" }]),
                onClick: $[2] || ($[2] = (G) => Bt("timeline"))
              }, [
                E(r(L), {
                  icon: "tabler:list-details",
                  "aria-hidden": "true"
                }),
                $[20] || ($[20] = e("span", null, "Timeline", -1)),
                r($t) > 0 ? (a(), i("span", iu, u(r($t)), 1)) : m("", !0)
              ], 2),
              e("button", {
                type: "button",
                class: F(["jr-nav-tab", { active: l.value === "tasks" }]),
                onClick: $[3] || ($[3] = (G) => Bt("tasks"))
              }, [
                E(r(L), {
                  icon: "tabler:git-branch",
                  "aria-hidden": "true"
                }),
                $[21] || ($[21] = e("span", null, "Tasks", -1)),
                r(R).openTasks ? (a(), i("span", lu, u(r(St)(r(R).openTasks)), 1)) : m("", !0)
              ], 2),
              e("button", {
                type: "button",
                class: F(["jr-nav-tab", { active: l.value === "graph" }]),
                onClick: $[4] || ($[4] = (G) => Bt("graph"))
              }, [
                E(r(L), {
                  icon: "tabler:topology-star-3",
                  "aria-hidden": "true"
                }),
                $[22] || ($[22] = e("span", null, "Graph", -1))
              ], 2)
            ]),
            $[28] || ($[28] = e("div", { class: "jr-spacer" }, null, -1)),
            e("div", du, [
              e("button", {
                type: "button",
                class: "jr-search-trigger",
                title: "Search journal (⌘K)",
                onClick: $[5] || ($[5] = (G) => M.value = !0)
              }, [
                E(r(L), {
                  icon: "tabler:search",
                  "aria-hidden": "true"
                }),
                $[23] || ($[23] = e("span", { class: "jr-search-lbl" }, "Search journal…", -1)),
                $[24] || ($[24] = e("span", { class: "jr-kbd" }, "⌘K", -1))
              ]),
              e("div", cu, [
                e("button", {
                  type: "button",
                  class: "jr-activity-pill",
                  "aria-expanded": f.value,
                  "aria-label": "Active contributors",
                  onClick: $[6] || ($[6] = (G) => f.value = !f.value)
                }, [
                  Pt.value.length ? (a(), i("span", pu)) : m("", !0),
                  e("span", bu, u(Pt.value.length), 1),
                  $[25] || ($[25] = e("span", { class: "jr-act-lbl" }, "active", -1)),
                  E(r(L), {
                    icon: "tabler:chevron-down",
                    style: { width: "14px", height: "14px" },
                    "aria-hidden": "true"
                  })
                ], 8, uu),
                f.value ? (a(), i("div", vu, [
                  e("div", gu, [
                    e("span", null, "Active right now (" + u(Pt.value.length) + ")", 1),
                    $[26] || ($[26] = e("span", { style: { "font-size": "11px", color: "var(--p-text-muted-color)", "font-weight": "500" } }, "Live sessions", -1))
                  ]),
                  Pt.value.length ? m("", !0) : (a(), i("div", hu, " No active editing sessions right now. ")),
                  (a(!0), i(N, null, K(Pt.value, (G) => (a(), i("button", {
                    key: G.id,
                    type: "button",
                    class: "jr-popover-row",
                    onClick: (nt) => G.taskId ? et(G.taskId) : f.value = !1
                  }, [
                    e("span", yu, u(G.initials), 1),
                    e("div", ku, [
                      e("div", mu, [
                        e("strong", wu, u(G.name), 1),
                        G.remaining ? (a(), i("span", ju, u(G.remaining), 1)) : m("", !0)
                      ]),
                      e("div", $u, u(G.role), 1),
                      e("div", xu, u(G.taskTitle), 1)
                    ])
                  ], 8, fu))), 128))
                ])) : m("", !0)
              ]),
              c.value ? (a(), i("button", {
                key: 0,
                type: "button",
                class: "jr-btn-primary",
                onClick: $[7] || ($[7] = (G) => X("note"))
              }, [
                E(r(L), {
                  icon: "tabler:plus",
                  "aria-hidden": "true"
                }),
                $[27] || ($[27] = e("span", { class: "jr-btn-lbl" }, "Log entry", -1))
              ])) : m("", !0)
            ])
          ])
        ]),
        e("main", {
          class: F(["jr-main", { "is-graph": l.value === "graph" }])
        }, [
          r(dt) || Ce.value || r(x) ? (a(), i("div", _u, [
            e("div", Cu, [
              r(dt) ? (a(), J(r(Me), {
                key: 0,
                severity: "error",
                closable: !1
              }, {
                default: Xt(() => [
                  U(u(r(dt)), 1)
                ]),
                _: 1
              })) : m("", !0),
              Ce.value ? (a(), J(r(Me), {
                key: 1,
                severity: "warn",
                closable: !1
              }, {
                default: Xt(() => [
                  U(" This journal is behind on processing new entries" + u(r(w).reasons?.length ? `: ${r(w).reasons.join(", ")}` : "") + ". What you see may be out of date. ", 1)
                ]),
                _: 1
              })) : m("", !0),
              r(x) ? (a(), J(r(Me), {
                key: 2,
                severity: "secondary",
                closable: !1
              }, {
                default: Xt(() => [
                  U(" Showing the first " + u(r(fe).size.toLocaleString()) + " tasks in this journal. ", 1)
                ]),
                _: 1
              })) : m("", !0)
            ])
          ])) : m("", !0),
          l.value === "brief" ? (a(), J(or, {
            key: 1,
            digest: r(H),
            "digest-updated-at": r(T),
            "digest-lag": r(y),
            stats: r(R),
            events: r(C),
            tasks: r(d),
            artifacts: r(k),
            frontier: r(ot),
            control: r(W),
            needs: r(qt),
            quiet: r(he),
            "task-title": r(_t),
            now: r(jt),
            "can-edit": c.value,
            saving: r(wt),
            onOpenEntry: B,
            onOpenTask: et,
            onSwitchView: Bt,
            onOpenComposer: X,
            onOpenDigestModal: $[8] || ($[8] = (G) => S.value = !0),
            onTransitionTask: tn
          }, null, 8, ["digest", "digest-updated-at", "digest-lag", "stats", "events", "tasks", "artifacts", "frontier", "control", "needs", "quiet", "task-title", "now", "can-edit", "saving"])) : l.value === "timeline" ? (a(), J(Cc, {
            key: 2,
            days: r(zt),
            events: r(C),
            fresh: r($t),
            visited: r(te) !== null,
            "more-history": r(D),
            "loading-more": r(_),
            "initial-kind": p.value,
            "task-title": r(_t),
            now: r(jt),
            onOpenEntry: B,
            onOpenTask: et,
            onOpenSearch: $[9] || ($[9] = (G) => M.value = !0),
            onLoadMore: r($e)
          }, null, 8, ["days", "events", "fresh", "visited", "more-history", "loading-more", "initial-kind", "task-title", "now", "onLoadMore"])) : l.value === "tasks" ? (a(), J(Wd, {
            key: 3,
            tasks: r(d),
            "selected-task-id": b.value,
            branch: Fe.value,
            "branch-loading": r(me),
            "branch-error": r(we),
            control: r(W),
            "task-title": r(_t),
            "initial-status": h.value,
            now: r(jt),
            "can-edit": c.value,
            saving: r(wt),
            onSelectTask: Y,
            onOpenEntry: B,
            onOpenComposer: X,
            onTransitionTask: tn,
            onFocusTask: In,
            onCreateTask: Mn
          }, null, 8, ["tasks", "selected-task-id", "branch", "branch-loading", "branch-error", "control", "task-title", "initial-status", "now", "can-edit", "saving"])) : (a(), J(il, {
            key: 4,
            graphs: r(Q),
            "active-graph-id": r(Z),
            "graph-window": r(at),
            loading: r(tt),
            error: r(I),
            now: r(jt),
            onSelectGraph: $[10] || ($[10] = (G) => r(ne)(G)),
            onOpenEntry: B,
            onOpenTask: et
          }, null, 8, ["graphs", "active-graph-id", "graph-window", "loading", "error", "now"]))
        ], 2)
      ], 64)) : (a(), J(bt, {
        key: 1,
        icon: "tabler:alert-triangle",
        title: "Journal is unavailable",
        hint: r(dt),
        cta: "Try again",
        "cta-icon": "tabler:refresh",
        onCta: r(je)
      }, null, 8, ["hint", "onCta"])),
      Se.value ? (a(), J(Hr, {
        key: 4,
        event: Ne.value,
        loading: r(me),
        error: r(we),
        "task-title": r(_t),
        now: r(jt),
        "can-edit": c.value,
        onClose: r(Dt),
        onOpenTask: et,
        onOpenEntry: B,
        onOpenGraph: $[11] || ($[11] = () => {
          r(Dt)(), Bt("graph");
        }),
        onFollowUp: X,
        onCopySeq: An
      }, null, 8, ["event", "loading", "error", "task-title", "now", "can-edit", "onClose"])) : m("", !0),
      O.value.open && c.value ? (a(), J($r, {
        key: 5,
        "initial-kind": O.value.kind,
        "initial-task-id": O.value.taskId,
        tasks: r(d),
        saving: r(wt),
        onClose: $[12] || ($[12] = (G) => O.value.open = !1),
        onSubmit: Yt
      }, null, 8, ["initial-kind", "initial-task-id", "tasks", "saving"])) : m("", !0),
      S.value && c.value ? (a(), J(dr, {
        key: 6,
        digest: r(H),
        saving: r(wt),
        onClose: $[13] || ($[13] = (G) => S.value = !1),
        onSave: re
      }, null, 8, ["digest", "saving"])) : m("", !0),
      M.value ? (a(), J(ui, {
        key: 7,
        query: r(ee),
        "onUpdate:query": $[14] || ($[14] = (G) => nn(ee) ? ee.value = G : null),
        "search-mode": r(Kt),
        "onUpdate:searchMode": $[15] || ($[15] = (G) => nn(Kt) ? Kt.value = G : null),
        "matched-tasks": r(Pe),
        "matched-facts": r(ye),
        searching: r(Be),
        "search-error": r(Oe),
        "task-title": r(_t),
        onOpenEntry: B,
        onOpenTask: et,
        onClose: $[16] || ($[16] = (G) => M.value = !1)
      }, null, 8, ["query", "search-mode", "matched-tasks", "matched-facts", "searching", "search-error", "task-title"])) : m("", !0),
      P.value ? (a(), i("div", Tu, [
        E(r(L), {
          icon: "tabler:check",
          "aria-hidden": "true"
        }),
        e("span", null, u(P.value), 1)
      ])) : m("", !0)
    ]));
  }
}), zu = {
  rootComponent: Su,
  plugins: [Bn]
};
export {
  zu as mountConfig
};
//# sourceMappingURL=lazy-mount-DPsSe0CD.js.map
