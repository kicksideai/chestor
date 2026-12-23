import { s as gn, B as Xe, R as fn, a as Ze, f as le, b as yn, c as zn, u as Ln, d as Pn, P as Bn } from "./wc-runtime-2ob_4l37.js";
import { openBlock as a, createElementBlock as i, mergeProps as st, createElementVNode as e, resolveComponent as Ve, resolveDirective as kn, createBlock as Y, Transition as On, withCtx as Xt, renderSlot as Et, normalizeClass as F, resolveDynamicComponent as mn, createCommentVNode as j, withDirectives as ht, createTextVNode as U, toDisplayString as d, defineComponent as wt, createVNode as E, unref as r, createSlots as qn, ref as B, computed as M, Fragment as D, normalizeStyle as Ie, renderList as H, withModifiers as Ht, vModelText as Ut, withKeys as Ge, vModelSelect as wn, onMounted as Qe, nextTick as Dn, watch as kt, onBeforeUnmount as tn, shallowRef as vt, isRef as sn } from "vue";
import { Icon as L } from "@iconify/vue";
import { api as lt, on as an } from "@wippy-fe/proxy";
var jn = {
  name: "TimesIcon",
  extends: gn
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
    if (typeof t == "string") return Ke(t, n);
    var o = {}.toString.call(t).slice(8, -1);
    return o === "Object" && t.constructor && (o = t.constructor.name), o === "Map" || o === "Set" ? Array.from(t) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? Ke(t, n) : void 0;
  }
}
function Rn(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function Wn(t) {
  if (Array.isArray(t)) return Ke(t);
}
function Ke(t, n) {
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
}, Kn = Xe.extend({
  name: "message",
  style: Vn,
  classes: Gn
}), Jn = {
  name: "BaseMessage",
  extends: Ze,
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
function rn(t, n, o) {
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
      return le(rn(rn({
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
function ln(t, n) {
  var o = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(t);
    n && (s = s.filter(function(c) {
      return Object.getOwnPropertyDescriptor(t, c).enumerable;
    })), o.push.apply(o, s);
  }
  return o;
}
function dn(t) {
  for (var n = 1; n < arguments.length; n++) {
    var o = arguments[n] != null ? arguments[n] : {};
    n % 2 ? ln(Object(o), !0).forEach(function(s) {
      Zn(t, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(o)) : ln(Object(o)).forEach(function(s) {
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
  var g = Ve("TimesIcon"), u = kn("ripple");
  return a(), Y(On, st({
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
      }, t.ptm("contentWrapper")), [t.$slots.container ? Et(t.$slots, "container", {
        key: 0,
        closeCallback: l.close
      }) : (a(), i("div", st({
        key: 1,
        class: t.cx("content"),
        "data-p": l.dataP
      }, t.ptm("content")), [Et(t.$slots, "icon", {
        class: F(t.cx("icon"))
      }, function() {
        return [(a(), Y(mn(t.icon ? "span" : null), st({
          class: [t.cx("icon"), t.icon],
          "data-p": l.dataP
        }, t.ptm("icon")), null, 16, ["class", "data-p"]))];
      }), t.$slots.default ? (a(), i("div", st({
        key: 0,
        class: t.cx("text"),
        "data-p": l.dataP
      }, t.ptm("text")), [Et(t.$slots, "default")], 16, oo)) : j("", !0), t.closable ? ht((a(), i("button", st({
        key: 1,
        class: t.cx("closeButton"),
        "aria-label": l.closeAriaLabel,
        type: "button",
        onClick: n[0] || (n[0] = function(k) {
          return l.close(k);
        }),
        "data-p": l.dataP
      }, dn(dn({}, t.closeButtonProps), t.ptm("closeButton"))), [Et(t.$slots, "closeicon", {}, function() {
        return [t.closeIcon ? (a(), i("i", st({
          key: 0,
          class: [t.cx("closeIcon"), t.closeIcon],
          "data-p": l.dataP
        }, t.ptm("closeIcon")), null, 16, ao)) : (a(), Y(g, st({
          key: 1,
          class: [t.cx("closeIcon"), t.closeIcon],
          "data-p": l.dataP
        }, t.ptm("closeIcon")), null, 16, ["class", "data-p"]))];
      })], 16, so)), [[u]]) : j("", !0)], 16, no))], 16)], 16, eo)) : j("", !0)];
    }),
    _: 3
  }, 16);
}
Me.render = ro;
var $n = {
  name: "SpinnerIcon",
  extends: gn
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
    if (typeof t == "string") return Je(t, n);
    var o = {}.toString.call(t).slice(8, -1);
    return o === "Object" && t.constructor && (o = t.constructor.name), o === "Map" || o === "Set" ? Array.from(t) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? Je(t, n) : void 0;
  }
}
function uo(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function po(t) {
  if (Array.isArray(t)) return Je(t);
}
function Je(t, n) {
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
`, ho = {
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
}, go = Xe.extend({
  name: "badge",
  style: vo,
  classes: ho
}), fo = {
  name: "BaseBadge",
  extends: Ze,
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
  style: go,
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
function cn(t, n, o) {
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
      return le(cn(cn({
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
  }, t.ptmi("root")), [Et(t.$slots, "default", {}, function() {
    return [U(d(t.value), 1)];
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
function Tt(t, n, o) {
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
    return ["p-button p-component", Tt(Tt(Tt(Tt(Tt(Tt(Tt(Tt(Tt({
      "p-button-icon-only": o.hasIcon && !s.label && !s.badge,
      "p-button-vertical": (s.iconPos === "top" || s.iconPos === "bottom") && s.label,
      "p-button-loading": s.loading,
      "p-button-link": s.link || s.variant === "link"
    }, "p-button-".concat(s.severity), s.severity), "p-button-raised", s.raised), "p-button-rounded", s.rounded), "p-button-text", s.text || s.variant === "text"), "p-button-outlined", s.outlined || s.variant === "outlined"), "p-button-sm", s.size === "small"), "p-button-lg", s.size === "large"), "p-button-plain", s.plain), "p-button-fluid", o.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(n) {
    var o = n.props;
    return ["p-button-icon", Tt({}, "p-button-icon-".concat(o.iconPos), o.label)];
  },
  label: "p-button-label"
}, Co = Xe.extend({
  name: "button",
  style: jo,
  classes: _o
}), To = {
  name: "BaseButton",
  extends: Ze,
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
function ut(t, n, o) {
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
      return le(ut(ut(ut(ut(ut(ut(ut(ut(ut(ut({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return le(ut(ut({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return le(ut(ut({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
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
  var g = Ve("SpinnerIcon"), u = Ve("Badge"), k = kn("ripple");
  return t.asChild ? Et(t.$slots, "default", {
    key: 1,
    class: F(t.cx("root")),
    a11yAttrs: l.a11yAttrs
  }) : ht((a(), Y(mn(t.as), st({
    key: 0,
    class: t.cx("root"),
    "data-p": l.dataP
  }, l.attrs), {
    default: Xt(function() {
      return [Et(t.$slots, "default", {}, function() {
        return [t.loading ? Et(t.$slots, "loadingicon", st({
          key: 0,
          class: [t.cx("loadingIcon"), t.cx("icon")]
        }, t.ptm("loadingIcon")), function() {
          return [t.loadingIcon ? (a(), i("span", st({
            key: 0,
            class: [t.cx("loadingIcon"), t.cx("icon"), t.loadingIcon]
          }, t.ptm("loadingIcon")), null, 16)) : (a(), Y(g, st({
            key: 1,
            class: [t.cx("loadingIcon"), t.cx("icon")],
            spin: ""
          }, t.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : Et(t.$slots, "icon", st({
          key: 1,
          class: [t.cx("icon")]
        }, t.ptm("icon")), function() {
          return [t.icon ? (a(), i("span", st({
            key: 0,
            class: [t.cx("icon"), t.icon, t.iconClass],
            "data-p": l.dataIconP
          }, t.ptm("icon")), null, 16, Mo)) : j("", !0)];
        }), t.label ? (a(), i("span", st({
          key: 2,
          class: t.cx("label")
        }, t.ptm("label"), {
          "data-p": l.dataLabelP
        }), d(t.label), 17, Io)) : j("", !0), t.badge ? (a(), Y(u, {
          key: 3,
          value: t.badge,
          class: F(t.badgeClass),
          severity: t.badgeSeverity,
          unstyled: t.unstyled,
          pt: t.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : j("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[k]]);
}
_n.render = Ao;
const zo = { class: "kx-empty" }, Lo = { class: "kx-empty-ico" }, Po = { class: "kx-empty-title" }, Bo = {
  key: 0,
  class: "kx-empty-sub"
}, bt = /* @__PURE__ */ wt({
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
      e("div", Po, d(t.title), 1),
      t.hint || n.$slots.hint ? (a(), i("p", Bo, [
        Et(n.$slots, "hint", {}, () => [
          U(d(t.hint), 1)
        ])
      ])) : j("", !0),
      t.cta ? (a(), Y(r(_n), {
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
      ]), 1032, ["label"])) : j("", !0)
    ]));
  }
}), un = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i, pn = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
function Oo(t) {
  let n = 2166136261;
  for (let o = 0; o < t.length; o++)
    n ^= t.charCodeAt(o), n = Math.imul(n, 16777619) >>> 0;
  return pn[n % 26] + pn[(n >>> 8) % 26];
}
function qo(t) {
  const n = t.split(/\s+/).filter(Boolean);
  return n.length ? n.length === 1 ? n[0].slice(0, 2).toUpperCase() : (n[0][0] + n[1][0]).toUpperCase() : "??";
}
function At(t) {
  const n = (t || "").trim(), o = (n.replace(/[^a-z0-9]/gi, "").slice(-6) || "unknown").toUpperCase(), s = n.replace(un, " ").replace(/[-_.:/]+/g, " ").replace(/\s+/g, " ").trim(), c = !s || un.test(n), l = s.length > 24 ? `${s.slice(0, 23)}…` : s, g = l ? l.charAt(0).toUpperCase() + l.slice(1) : "";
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
  function l(u, k) {
    const b = [(u || "").trim(), k ? `cursor:${k.trim()}` : ""].filter(Boolean), m = Uo(u, k) || `cursor:${s.size}`, I = [...new Set(b.map(($) => c.get($)).filter(Boolean))], T = I[0] || m, O = s.get(T) || Wo(T);
    s.set(T, O);
    for (const $ of I.slice(1)) {
      const h = s.get($);
      h && (Ho(O, h), s.delete($));
      for (const [v, K] of c) K === $ && c.set(v, T);
    }
    for (const $ of b) c.set($, T);
    O.agentId = O.agentId || (u || "").trim(), O.cursorId = O.cursorId || (k || "").trim(), O.id = O.agentId || (O.cursorId ? `cursor:${O.cursorId}` : T);
    const A = At(O.agentId || O.cursorId);
    return O.label = A.label, O.initials = A.initials, O;
  }
  for (const u of t) {
    const k = l(u.agent_id, u.cursor_id);
    k.origin = u.origin || k.origin, k.lastActivityAt = Math.max(k.lastActivityAt, u.updated_at), k.lastSeenSeq = Math.max(k.lastSeenSeq, u.last_seen_seq || 0), k.purpose = u.purpose || u.checkpoint?.headline || k.purpose, k.headline = u.last_touch?.title || k.headline, u.last_touch && u.last_touch.seq > (k.lastTouch?.seq || 0) && (k.lastTouch = u.last_touch);
  }
  for (const u of [...n].sort((k, b) => k.last_activity_at - b.last_activity_at)) {
    const k = l(u.agent_id, u.cursor_id);
    k.origin = u.origin || k.origin, k.lastActivityAt = Math.max(k.lastActivityAt, u.last_activity_at, u.ended_at || 0), k.lastSeenSeq = Math.max(k.lastSeenSeq, u.last_seq || 0), k.factCount += u.fact_count || 0, u.state === "open" && (k.openSpans += 1), k.purpose = u.working_on?.text || k.purpose, k.headline = u.last_fact?.title || k.headline;
    const b = u.working_on?.task_id || u.task_id || u.last_fact?.task_id;
    b && (k.spanTask = { id: b, at: u.last_activity_at });
  }
  const g = [...s.values()];
  for (const u of g)
    u.working = u.openSpans > 0, u.liveness = No(u.lastActivityAt, o), u.purpose = u.purpose || u.headline || Ro(u.origin);
  return g.sort((u, k) => k.lastActivityAt - u.lastActivityAt || u.label.localeCompare(k.label));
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
function at(t, n) {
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
function zt(t) {
  return Cn(t) || "Note";
}
function Qt(t) {
  return Cn(t) || "Open";
}
function mt(t) {
  const n = String(t || "").replace(/^.*:/, "").toLowerCase();
  return n === "decision" || n === "ruling" || n === "acceptance" ? "decision" : n === "rule" || n === "invariant" || n === "policy" || n === "constraint" ? "rule" : n === "milestone" ? "milestone" : n === "blocker" || n === "risk" || n === "contradiction" ? "blocker" : n === "checkpoint" ? "checkpoint" : n === "finding" || n === "evidence" || n === "observation" || n === "verification" ? "finding" : n === "handoff" || n === "question" || n === "open" ? "handoff" : n === "task" || n === "goal" || n === "work" || n === "branch" || n === "anchor" ? "task" : "note";
}
function Mt(t) {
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
function gt(t) {
  return t.event_type.replace(/^.*:/, "").toLowerCase();
}
function Le(t) {
  return t === "task.linked" || t === "task.unlinked";
}
function en(t) {
  const n = gt(t);
  return !(n in Tn) && !Le(n) && !!(t.title || t.body || "").trim();
}
function Zo(t) {
  return t.task_id || Le(gt(t)) && t.linked_task_ids?.[0] || "";
}
function Qo(t) {
  return t.replace(/[._-]+/g, " ").trim().toLowerCase() || "relates to";
}
function Sn(t, n) {
  const o = gt(t);
  if (Le(o)) {
    const [s, c] = t.linked_task_ids || [], l = Qo(String(t.metadata?.relation || "")), g = n(s), u = n(c);
    return !g || !u ? o === "task.linked" ? "Two tasks were linked" : "Two tasks were unlinked" : o === "task.linked" ? `${g} now ${l} ${u}` : `${g} no longer ${l} ${u}`;
  }
  return Tn[o] || zt(t.event_type);
}
function It(t, n) {
  return en(t) ? (t.title || t.body || "").trim().split(`
`)[0] : Sn(t, n);
}
function ts(t) {
  const n = /* @__PURE__ */ new Map();
  let o = !1;
  for (const c of t) {
    const l = gt(c);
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
function St(t) {
  return t.actor_id ? At(t.actor_id).label : "";
}
function es(t, n) {
  const o = [], s = /* @__PURE__ */ new Map();
  for (const c of t) {
    const l = c.fresh === !0;
    if (en(c)) {
      o.push({ kind: "fact", key: c.id, event: c, fresh: l, at: c.ts });
      continue;
    }
    const g = Zo(c), u = s.get(g);
    if (u) {
      u.events.push(c), u.fresh = u.fresh || l, u.at = Math.max(u.at, c.ts);
      continue;
    }
    const k = { kind: "changes", key: `${n}:${g}`, taskId: g, events: [c], fresh: l, at: c.ts };
    s.set(g, k), o.push(k);
  }
  return o;
}
function he(t) {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function ns(t) {
  const n = t.trim();
  return /^https?:\/\/[^\s<>"]+$/i.test(n) ? he(n) : null;
}
function Ee(t) {
  const n = [], o = t.replace(/`([^`]+)`/g, (c, l) => `\0CODE${n.push(`<code>${he(l)}</code>`) - 1}\0`);
  let s = he(o);
  return s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (c, l, g) => {
    const u = ns(g);
    return u ? `<a href="${u}" target="_blank" rel="noopener noreferrer">${l}</a>` : l;
  }), s = s.replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>"), s = s.replace(/\*([^*\n]+)\*/g, "<em>$1</em>"), s.replace(/\u0000CODE(\d+)\u0000/g, (c, l) => n[Number(l)] || "");
}
function Gt(t) {
  const n = (t || "").replace(/\r\n?/g, `
`).trim();
  if (!n) return "";
  const o = n.split(`
`), s = [];
  let c = !1, l = [], g = null, u = [], k = [];
  const b = () => {
    k.length && (s.push(`<p>${k.map(Ee).join("<br>")}</p>`), k = []);
  }, m = () => {
    !g || !u.length || (s.push(`<${g}>${u.map((I) => `<li>${Ee(I)}</li>`).join("")}</${g}>`), g = null, u = []);
  };
  for (const I of o) {
    const T = I.trim();
    if (T.startsWith("```")) {
      b(), m(), c ? (s.push(`<pre><code>${he(l.join(`
`))}</code></pre>`), c = !1, l = []) : (c = !0, l = []);
      continue;
    }
    if (c) {
      l.push(I);
      continue;
    }
    if (!T) {
      b(), m();
      continue;
    }
    const O = T.match(/^(#{1,4})\s+(.+)$/);
    if (O) {
      b(), m();
      const h = Math.min(O[1].length + 2, 6);
      s.push(`<h${h}>${Ee(O[2])}</h${h}>`);
      continue;
    }
    if (T.startsWith("> ")) {
      b(), m(), s.push(`<blockquote>${Ee(T.slice(2))}</blockquote>`);
      continue;
    }
    const A = T.match(/^[-*]\s+(.+)$/);
    if (A) {
      b(), g !== "ul" && (m(), g = "ul"), u.push(A[1]);
      continue;
    }
    const $ = T.match(/^\d+\.\s+(.+)$/);
    if ($) {
      b(), g !== "ol" && (m(), g = "ol"), u.push($[1]);
      continue;
    }
    m(), k.push(T);
  }
  return b(), m(), c && l.length && s.push(`<pre><code>${he(l.join(`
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
}, hs = ["disabled"], gs = ["disabled"], fs = {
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
}, pa = ["aria-selected"], ba = ["aria-selected"], va = ["aria-selected"], ha = {
  key: 0,
  class: "jr-work-rows"
}, ga = {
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
}, nr = { class: "jr-mini-sub" }, or = /* @__PURE__ */ wt({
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
    const o = t, s = n, c = B("active"), l = M(() => o.tasks.filter(($) => $.status === "blocked")), g = M(() => o.events.filter(($) => gt($) === "blocker").slice(0, 4)), u = M(() => o.events.filter(($) => gt($) === "decision").slice(0, 4)), k = M(() => o.events.filter(($) => ["milestone", "checkpoint"].includes(gt($))).slice(0, 4)), b = M(() => k.value[0] || o.events[0] || null), m = M(() => o.tasks.filter(($) => $.status === "in_progress" || $.status === "blocked").sort(($, h) => h.updated_at - $.updated_at).slice(0, 12)), I = M(() => new Map(o.control.leases.map(($) => [$.task_id, $]))), T = M(() => {
      if (o.frontier.actionable?.length) {
        const $ = new Map(o.tasks.map((h) => [h.id, h]));
        return o.frontier.actionable.slice(0, 12).map((h) => ({
          id: h.task_id,
          title: $.get(h.task_id)?.title || h.path?.split(">").pop()?.trim() || h.task_id,
          subtitle: h.why_now || h.path || "Ready to start",
          status: $.get(h.task_id)?.status || "open",
          updated: $.get(h.task_id)?.updated_at || 0
        }));
      }
      return o.tasks.filter(($) => $.status === "open").sort(($, h) => h.updated_at - $.updated_at).slice(0, 12).map(($) => ({
        id: $.id,
        title: $.title,
        subtitle: $.description || $.claim || "Open task",
        status: $.status,
        updated: $.updated_at
      }));
    }), O = M(() => g.value.length ? g.value.map(($) => ({
      key: `ev:${$.id}`,
      entryId: $.id,
      taskId: $.task_id || "",
      title: It($, o.taskTitle),
      snippet: Wt($.body || "", 150),
      age: at($.ts, o.now),
      canUnblock: !!($.task_id && o.tasks.some((h) => h.id === $.task_id && h.status === "blocked"))
    })) : l.value.slice(0, 4).map(($) => ({
      key: `t:${$.id}`,
      entryId: "",
      taskId: $.id,
      title: $.title,
      snippet: Wt($.description || $.claim || "Waiting for review or resolution.", 150),
      age: at($.updated_at, o.now),
      canUnblock: !0
    }))), A = M(() => Gt(o.digest));
    return ($, h) => (a(), i("div", os, [
      e("div", ss, [
        e("section", as, [
          e("div", rs, [
            e("div", is, [
              e("div", ls, [
                e("div", ds, [
                  h[14] || (h[14] = e("span", { class: "jr-kicker-label" }, "Executive Summary", -1)),
                  t.digestUpdatedAt ? (a(), i("span", cs, [
                    U(" Updated " + d(r(at)(t.digestUpdatedAt, t.now)) + " ", 1),
                    t.stats.lastSeq ? (a(), i(D, { key: 0 }, [
                      U(" · #" + d(t.stats.lastSeq.toLocaleString()), 1)
                    ], 64)) : j("", !0)
                  ])) : j("", !0),
                  t.digestLag >= 25 ? (a(), i("span", us, d(t.digestLag) + " new entries since summary ", 1)) : j("", !0)
                ]),
                t.digest ? (a(), i("div", {
                  key: 0,
                  class: "jr-prose",
                  innerHTML: A.value
                }, null, 8, ps)) : (a(), i("p", bs, " No summary written yet. Add an executive summary so anyone opening this journal immediately knows where things stand. "))
              ]),
              t.canEdit ? (a(), i("div", vs, [
                e("button", {
                  type: "button",
                  class: "jr-btn-secondary jr-btn-sm",
                  disabled: t.saving,
                  onClick: h[0] || (h[0] = (v) => s("openDigestModal"))
                }, [
                  E(r(L), {
                    icon: "tabler:pencil",
                    "aria-hidden": "true"
                  }),
                  U(" " + d(t.digest ? "Edit summary" : "Write summary"), 1)
                ], 8, hs),
                e("button", {
                  type: "button",
                  class: "jr-btn-secondary jr-btn-sm",
                  disabled: t.saving,
                  onClick: h[1] || (h[1] = (v) => s("openComposer", "checkpoint"))
                }, [
                  E(r(L), {
                    icon: "tabler:flag",
                    "aria-hidden": "true"
                  }),
                  h[15] || (h[15] = U(" Checkpoint ", -1))
                ], 8, gs)
              ])) : j("", !0)
            ])
          ]),
          b.value ? (a(), i("div", fs, [
            e("div", ys, [
              e("span", {
                class: F(["jr-kind", `kind-${r(mt)(b.value.event_type)}`])
              }, d(r(zt)(b.value.event_type)), 3),
              e("span", ks, d(r(It)(b.value, t.taskTitle)), 1),
              e("span", ms, " #" + d(b.value.seq.toLocaleString()) + " · " + d(r(at)(b.value.ts, t.now)), 1)
            ]),
            e("button", {
              type: "button",
              class: "jr-btn-ghost",
              onClick: h[2] || (h[2] = (v) => s("openEntry", b.value.id))
            }, [
              h[16] || (h[16] = U(" Read update ", -1)),
              E(r(L), {
                icon: "tabler:arrow-up-right",
                "aria-hidden": "true"
              })
            ])
          ])) : j("", !0)
        ]),
        e("section", ws, [
          e("button", {
            type: "button",
            class: "jr-kpi",
            onClick: h[3] || (h[3] = (v) => s("switchView", "tasks", "blocked"))
          }, [
            e("div", null, [
              h[17] || (h[17] = e("div", { class: "jr-kpi-label" }, "Active Blockers", -1)),
              e("div", {
                class: "jr-kpi-val jr-tnum",
                style: Ie(l.value.length ? { color: "var(--jr-blocker)" } : void 0)
              }, d(l.value.length), 5),
              e("div", js, d(t.needs.length) + " items need attention", 1)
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
            onClick: h[4] || (h[4] = (v) => s("switchView", "timeline", "decision"))
          }, [
            e("div", null, [
              h[18] || (h[18] = e("div", { class: "jr-kpi-label" }, "Recent Decisions", -1)),
              e("div", xs, d(u.value.length), 1),
              h[19] || (h[19] = e("div", { class: "jr-kpi-sub" }, "Recorded rulings & calls", -1))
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
            onClick: h[5] || (h[5] = (v) => s("switchView", "tasks"))
          }, [
            e("div", null, [
              h[20] || (h[20] = e("div", { class: "jr-kpi-label" }, "Open Tasks", -1)),
              e("div", Cs, d(r(Mt)(t.stats.openTasks)), 1),
              e("div", Ts, d(t.control.leases.length) + " active editing sessions", 1)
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
            onClick: h[6] || (h[6] = (v) => s("switchView", "timeline"))
          }, [
            e("div", null, [
              h[21] || (h[21] = e("div", { class: "jr-kpi-label" }, "Journal Entries", -1)),
              e("div", Es, d(r(Mt)(t.stats.total)), 1),
              e("div", Ms, d(r(Mt)(t.stats.artifactCount)) + " linked artifacts", 1)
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
                h[22] || (h[22] = e("h2", { class: "jr-card-title" }, "Active Blockers", -1)),
                e("span", Bs, d(O.value.length), 1)
              ]),
              e("button", {
                type: "button",
                class: "jr-btn-ghost",
                onClick: h[7] || (h[7] = (v) => s("switchView", "timeline", "blocker"))
              }, "View all")
            ]),
            O.value.length ? (a(), i("div", qs, [
              (a(!0), i(D, null, H(O.value, (v) => (a(), i("div", {
                key: v.key,
                class: "jr-attn-item is-blocker"
              }, [
                e("div", Ds, [
                  e("button", {
                    type: "button",
                    class: "jr-attn-title",
                    onClick: (K) => v.entryId ? s("openEntry", v.entryId) : s("openTask", v.taskId)
                  }, d(v.title), 9, Fs),
                  e("span", Ns, d(v.age), 1)
                ]),
                v.snippet ? (a(), i("div", Us, d(v.snippet), 1)) : j("", !0),
                e("div", Rs, [
                  v.taskId ? (a(), i("button", {
                    key: 0,
                    type: "button",
                    class: "jr-chip jr-chip-link",
                    onClick: (K) => s("openTask", v.taskId)
                  }, [
                    E(r(L), {
                      icon: "tabler:git-branch",
                      "aria-hidden": "true"
                    }),
                    e("span", null, d(t.taskTitle(v.taskId) || v.taskId), 1)
                  ], 8, Ws)) : j("", !0),
                  e("div", Hs, [
                    v.entryId ? (a(), i("button", {
                      key: 0,
                      type: "button",
                      class: "jr-btn-ghost",
                      onClick: (K) => s("openEntry", v.entryId)
                    }, "Read", 8, Vs)) : j("", !0),
                    t.canEdit && v.canUnblock && v.taskId ? (a(), i("button", {
                      key: 1,
                      type: "button",
                      class: "jr-btn-secondary jr-btn-sm",
                      disabled: t.saving,
                      onClick: (K) => s("transitionTask", v.taskId, "unblock")
                    }, [
                      E(r(L), {
                        icon: "tabler:check",
                        "aria-hidden": "true"
                      }),
                      h[23] || (h[23] = U(" Unblock ", -1))
                    ], 8, Gs)) : j("", !0)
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
                h[24] || (h[24] = e("h2", { class: "jr-card-title" }, "Recent Decisions", -1)),
                e("span", Xs, d(u.value.length), 1)
              ]),
              e("button", {
                type: "button",
                class: "jr-btn-ghost",
                onClick: h[8] || (h[8] = (v) => s("switchView", "timeline", "decision"))
              }, "View all")
            ]),
            u.value.length ? (a(), i("div", Qs, [
              (a(!0), i(D, null, H(u.value, (v) => (a(), i("button", {
                key: v.id,
                type: "button",
                class: "jr-attn-item is-decision",
                onClick: (K) => s("openEntry", v.id)
              }, [
                e("div", ea, [
                  e("span", na, d(r(It)(v, t.taskTitle)), 1),
                  e("span", oa, "#" + d(v.seq.toLocaleString()), 1)
                ]),
                v.body ? (a(), i("div", sa, d(r(Wt)(v.body, 140)), 1)) : j("", !0),
                e("div", aa, [
                  e("span", ra, d([r(St)(v), r(at)(v.ts, t.now)].filter(Boolean).join(" · ")), 1),
                  v.tags?.[0] ? (a(), i("span", ia, "#" + d(v.tags[0]), 1)) : j("", !0)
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
            h[26] || (h[26] = e("div", { class: "jr-card-title-group" }, [
              e("h2", { class: "jr-card-title" }, "Active Work & Next Up")
            ], -1)),
            e("div", ca, [
              e("div", ua, [
                e("button", {
                  type: "button",
                  role: "tab",
                  "aria-selected": c.value === "active",
                  class: F(["jr-subtab", { active: c.value === "active" }]),
                  onClick: h[9] || (h[9] = (v) => c.value = "active")
                }, " Active (" + d(m.value.length) + ") ", 11, pa),
                e("button", {
                  type: "button",
                  role: "tab",
                  "aria-selected": c.value === "ready",
                  class: F(["jr-subtab", { active: c.value === "ready" }]),
                  onClick: h[10] || (h[10] = (v) => c.value = "ready")
                }, " Ready Next (" + d(T.value.length) + ") ", 11, ba),
                e("button", {
                  type: "button",
                  role: "tab",
                  "aria-selected": c.value === "stale",
                  class: F(["jr-subtab", { active: c.value === "stale" }]),
                  onClick: h[11] || (h[11] = (v) => c.value = "stale")
                }, " Stale (" + d(t.quiet.length) + ") ", 11, va)
              ]),
              e("button", {
                type: "button",
                class: "jr-btn-ghost",
                onClick: h[12] || (h[12] = (v) => s("switchView", "tasks"))
              }, [
                h[25] || (h[25] = U(" All tasks ", -1)),
                E(r(L), {
                  icon: "tabler:arrow-up-right",
                  "aria-hidden": "true"
                })
              ])
            ])
          ]),
          c.value === "active" ? (a(), i("div", ha, [
            m.value.length ? j("", !0) : (a(), i("div", ga, " No tasks are currently in progress or blocked. ")),
            (a(!0), i(D, null, H(m.value, (v) => (a(), i("div", {
              key: v.id,
              class: "jr-work-row"
            }, [
              e("span", {
                class: F(["jr-dot", `st-${v.status}`]),
                "aria-hidden": "true"
              }, null, 2),
              e("button", {
                type: "button",
                class: "jr-work-main",
                onClick: (K) => s("openTask", v.id)
              }, [
                e("span", ya, d(v.title), 1),
                e("span", ka, d([v.parent_task_id ? t.taskTitle(v.parent_task_id) : "", r(Wt)(v.claim || v.description, 120)].filter(Boolean).join(" · ") || "Open branch details"), 1)
              ], 8, fa),
              e("div", ma, [
                I.value.get(v.id) ? (a(), i("span", wa, [
                  h[27] || (h[27] = e("span", {
                    class: "jr-pulse",
                    "aria-hidden": "true"
                  }, null, -1)),
                  U(" " + d(r(At)(I.value.get(v.id).agent_id).label) + " ", 1),
                  r(ve)(I.value.get(v.id).remaining_s) ? (a(), i(D, { key: 0 }, [
                    U(" · " + d(r(ve)(I.value.get(v.id).remaining_s)), 1)
                  ], 64)) : j("", !0)
                ])) : (a(), i("span", {
                  key: 1,
                  class: F(["jr-status", `st-${v.status}`])
                }, d(r(Qt)(v.status)), 3)),
                e("span", ja, d(r(at)(v.updated_at, t.now)), 1)
              ])
            ]))), 128))
          ])) : c.value === "ready" ? (a(), i("div", $a, [
            T.value.length ? j("", !0) : (a(), i("div", xa, " No queued tasks waiting to start. ")),
            (a(!0), i(D, null, H(T.value, (v) => (a(), i("div", {
              key: v.id,
              class: "jr-work-row"
            }, [
              h[29] || (h[29] = e("span", {
                class: "jr-dot",
                "aria-hidden": "true"
              }, null, -1)),
              e("button", {
                type: "button",
                class: "jr-work-main",
                onClick: (K) => s("openTask", v.id)
              }, [
                e("span", Ca, d(v.title), 1),
                e("span", Ta, d(v.subtitle), 1)
              ], 8, _a),
              e("div", Sa, [
                h[28] || (h[28] = e("span", { class: "jr-status" }, "Ready next", -1)),
                t.canEdit ? (a(), i("button", {
                  key: 0,
                  type: "button",
                  class: "jr-btn-secondary jr-btn-sm",
                  disabled: t.saving,
                  onClick: (K) => s("transitionTask", v.id, "start")
                }, " Start ", 8, Ea)) : j("", !0)
              ])
            ]))), 128))
          ])) : (a(), i("div", Ma, [
            t.quiet.length ? j("", !0) : (a(), i("div", Ia, " Everything in this journal has recent activity. ")),
            (a(!0), i(D, null, H(t.quiet, (v) => (a(), i("div", {
              key: v.root.id,
              class: "jr-work-row"
            }, [
              h[31] || (h[31] = e("span", {
                class: "jr-dot",
                "aria-hidden": "true"
              }, null, -1)),
              e("button", {
                type: "button",
                class: "jr-work-main",
                onClick: (K) => s("openTask", v.root.id)
              }, [
                e("span", za, d(v.root.title), 1),
                e("span", La, d(v.open) + " open of " + d(v.tasks) + " tasks · quiet since " + d(r(at)(v.lastActivityAt, t.now)), 1)
              ], 8, Aa),
              e("div", Pa, [
                h[30] || (h[30] = e("span", { class: "jr-status st-stale" }, "Stale", -1)),
                t.canEdit ? (a(), i("button", {
                  key: 0,
                  type: "button",
                  class: "jr-btn-secondary jr-btn-sm",
                  disabled: t.saving,
                  onClick: (K) => s("transitionTask", v.root.id, "fold")
                }, " Archive ", 8, Ba)) : j("", !0)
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
                h[32] || (h[32] = e("h2", { class: "jr-card-title" }, "Recent Milestones & Checkpoints", -1))
              ]),
              e("button", {
                type: "button",
                class: "jr-btn-ghost",
                onClick: h[13] || (h[13] = (v) => s("switchView", "timeline"))
              }, "Timeline")
            ]),
            k.value.length ? (a(), i("div", Ua, [
              (a(!0), i(D, null, H(k.value, (v) => (a(), i("button", {
                key: v.id,
                type: "button",
                class: "jr-mini-row",
                onClick: (K) => s("openEntry", v.id)
              }, [
                e("span", {
                  class: F(["jr-kind", `kind-${r(mt)(v.event_type)}`])
                }, d(r(zt)(v.event_type)), 3),
                e("span", Wa, [
                  e("span", Ha, d(v.title || r(It)(v, t.taskTitle)), 1),
                  e("span", Va, d([r(St)(v), r(at)(v.ts, t.now), `#${v.seq.toLocaleString()}`].filter(Boolean).join(" · ")), 1)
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
                h[33] || (h[33] = e("h2", { class: "jr-card-title" }, "Linked Artifacts", -1)),
                e("span", Ya, d(r(Mt)(t.stats.artifactCount)), 1)
              ])
            ]),
            t.artifacts.length ? (a(), i("div", Za, [
              (a(!0), i(D, null, H(t.artifacts.slice(0, 5), (v) => (a(), i("div", {
                key: v.id,
                class: "jr-mini-row"
              }, [
                e("span", Qa, d(v.kind || v.artifact_type || "File"), 1),
                e("span", tr, [
                  e("span", er, d(v.title || v.name || v.path || v.ref || v.id), 1),
                  e("span", nr, d([v.path || v.uri, r(at)(v.created_at, t.now)].filter(Boolean).join(" · ")), 1)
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
}), sr = { class: "jr-modal-head" }, ar = { class: "jr-modal-body" }, rr = { class: "jr-modal-foot" }, ir = { style: { display: "flex", gap: "8px" } }, lr = ["disabled"], dr = /* @__PURE__ */ wt({
  __name: "DigestModal",
  props: {
    digest: {},
    saving: { type: Boolean }
  },
  emits: ["close", "save"],
  setup(t, { emit: n }) {
    const o = t, s = n, c = B(o.digest);
    function l() {
      !c.value.trim() || o.saving || s("save", c.value.trim());
    }
    return (g, u) => (a(), i("div", {
      class: "jr-scrim center",
      onClick: u[4] || (u[4] = (k) => s("close"))
    }, [
      e("div", {
        class: "jr-modal",
        role: "dialog",
        "aria-label": "Edit executive summary",
        onClick: u[3] || (u[3] = Ht(() => {
        }, ["stop"]))
      }, [
        e("header", sr, [
          u[5] || (u[5] = e("strong", { style: { "font-family": "var(--kx-font-heading)", "font-size": "16px" } }, "Edit Executive Summary", -1)),
          e("button", {
            type: "button",
            class: "jr-icon-btn",
            "aria-label": "Close",
            onClick: u[0] || (u[0] = (k) => s("close"))
          }, [
            E(r(L), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ])
        ]),
        e("div", ar, [
          e("div", null, [
            u[6] || (u[6] = e("label", {
              class: "jr-label",
              for: "jr-digest-text"
            }, "Current summary (Markdown supported)", -1)),
            ht(e("textarea", {
              id: "jr-digest-text",
              "onUpdate:modelValue": u[1] || (u[1] = (k) => c.value = k),
              class: "jr-textarea",
              style: { "min-height": "180px" },
              placeholder: "Summarize where the project stands, key decisions, and what happens next…"
            }, null, 512), [
              [Ut, c.value]
            ])
          ])
        ]),
        e("footer", rr, [
          u[7] || (u[7] = e("span", { style: { "font-size": "12px", color: "var(--p-text-muted-color)" } }, "Shown at the top of Brief and Preview cards", -1)),
          e("div", ir, [
            e("button", {
              type: "button",
              class: "jr-btn-secondary",
              onClick: u[2] || (u[2] = (k) => s("close"))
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
              U(" " + d(t.saving ? "Saving…" : "Save summary"), 1)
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
}, br = ["aria-checked", "onClick"], vr = ["placeholder", "onKeydown"], hr = { style: { display: "flex", "align-items": "center", "justify-content": "space-between", "margin-bottom": "6px" } }, gr = { class: "jr-subtabs" }, fr = ["innerHTML"], yr = { class: "jr-two-fields" }, kr = ["value"], mr = { class: "jr-modal-foot" }, wr = { style: { display: "flex", gap: "8px" } }, jr = ["disabled"], $r = /* @__PURE__ */ wt({
  __name: "EntryComposerModal",
  props: {
    initialKind: {},
    initialTaskId: {},
    tasks: {},
    saving: { type: Boolean }
  },
  emits: ["close", "submit"],
  setup(t, { emit: n }) {
    const o = t, s = n, c = B(o.initialKind), l = B(""), g = B(""), u = B(o.initialTaskId || ""), k = B(""), b = B(!1), m = [
      { id: "note", label: "Note", placeholder: "Quick note or observation…" },
      { id: "decision", label: "Decision", placeholder: "What was decided and why?" },
      { id: "milestone", label: "Milestone", placeholder: "What milestone just landed?" },
      { id: "checkpoint", label: "Checkpoint", placeholder: "Summary of current verified state…" },
      { id: "blocker", label: "Blocker", placeholder: "What is blocked and what unblocks it?" },
      { id: "finding", label: "Finding", placeholder: "What did you observe or verify?" },
      { id: "handoff", label: "Handoff", placeholder: "Context for the next person or agent…" }
    ], I = M(() => m.find(($) => $.id === c.value) || m[0]), T = M(() => Gt(g.value || "*Nothing written yet.*")), O = M(() => !!l.value.trim() && !o.saving);
    function A() {
      if (!O.value) return;
      const $ = k.value.split(",").map((h) => h.trim()).filter(Boolean);
      s("submit", {
        event_type: c.value,
        title: l.value.trim(),
        body: g.value.trim() || void 0,
        task_id: u.value || void 0,
        tags: $.length ? $ : void 0
      });
    }
    return ($, h) => (a(), i("div", {
      class: "jr-scrim center",
      onClick: h[9] || (h[9] = (v) => s("close"))
    }, [
      e("div", {
        class: "jr-modal",
        role: "dialog",
        "aria-label": "Log journal entry",
        onClick: h[8] || (h[8] = Ht(() => {
        }, ["stop"]))
      }, [
        e("header", cr, [
          h[10] || (h[10] = e("strong", { style: { "font-family": "var(--kx-font-heading)", "font-size": "16px" } }, "Log Journal Entry", -1)),
          e("button", {
            type: "button",
            class: "jr-icon-btn",
            "aria-label": "Close",
            onClick: h[0] || (h[0] = (v) => s("close"))
          }, [
            E(r(L), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ])
        ]),
        e("div", ur, [
          e("div", null, [
            h[11] || (h[11] = e("label", { class: "jr-label" }, "Entry type", -1)),
            e("div", pr, [
              (a(), i(D, null, H(m, (v) => e("button", {
                key: v.id,
                type: "button",
                role: "radio",
                "aria-checked": c.value === v.id,
                class: F(["jr-pill", { active: c.value === v.id }]),
                onClick: (K) => c.value = v.id
              }, d(v.label), 11, br)), 64))
            ])
          ]),
          e("div", null, [
            h[12] || (h[12] = e("label", {
              class: "jr-label",
              for: "jr-comp-title"
            }, "Title", -1)),
            ht(e("input", {
              id: "jr-comp-title",
              "onUpdate:modelValue": h[1] || (h[1] = (v) => l.value = v),
              type: "text",
              class: "jr-field",
              placeholder: I.value.placeholder,
              onKeydown: [
                Ge(Ht(A, ["meta"]), ["enter"]),
                Ge(Ht(A, ["ctrl"]), ["enter"])
              ]
            }, null, 40, vr), [
              [Ut, l.value]
            ])
          ]),
          e("div", null, [
            e("div", hr, [
              h[13] || (h[13] = e("label", {
                class: "jr-label",
                for: "jr-comp-body",
                style: { margin: "0" }
              }, "Details (Markdown supported)", -1)),
              e("div", gr, [
                e("button", {
                  type: "button",
                  class: F(["jr-subtab", { active: !b.value }]),
                  onClick: h[2] || (h[2] = (v) => b.value = !1)
                }, "Write", 2),
                e("button", {
                  type: "button",
                  class: F(["jr-subtab", { active: b.value }]),
                  onClick: h[3] || (h[3] = (v) => b.value = !0)
                }, "Preview", 2)
              ])
            ]),
            b.value ? (a(), i("div", {
              key: 0,
              class: "jr-prose",
              style: { "min-height": "136px", padding: "12px", "border-radius": "var(--kx-radius-6)", border: "1px solid var(--p-content-border-color)", background: "var(--kx-surface-1)" },
              innerHTML: T.value
            }, null, 8, fr)) : ht((a(), i("textarea", {
              key: 1,
              id: "jr-comp-body",
              "onUpdate:modelValue": h[4] || (h[4] = (v) => g.value = v),
              class: "jr-textarea",
              placeholder: "Add rationale, measurements, code snippets, or next steps…"
            }, null, 512)), [
              [Ut, g.value]
            ])
          ]),
          e("div", yr, [
            e("div", null, [
              h[15] || (h[15] = e("label", {
                class: "jr-label",
                for: "jr-comp-task"
              }, "Link to task (optional)", -1)),
              ht(e("select", {
                id: "jr-comp-task",
                "onUpdate:modelValue": h[5] || (h[5] = (v) => u.value = v),
                class: "jr-select",
                style: { width: "100%" }
              }, [
                h[14] || (h[14] = e("option", { value: "" }, "No linked task", -1)),
                (a(!0), i(D, null, H(t.tasks.slice(0, 100), (v) => (a(), i("option", {
                  key: v.id,
                  value: v.id
                }, d(v.title), 9, kr))), 128))
              ], 512), [
                [wn, u.value]
              ])
            ]),
            e("div", null, [
              h[16] || (h[16] = e("label", {
                class: "jr-label",
                for: "jr-comp-tags"
              }, "Tags (comma separated)", -1)),
              ht(e("input", {
                id: "jr-comp-tags",
                "onUpdate:modelValue": h[6] || (h[6] = (v) => k.value = v),
                type: "text",
                class: "jr-field",
                placeholder: "e.g. architecture, release"
              }, null, 512), [
                [Ut, k.value]
              ])
            ])
          ])
        ]),
        e("footer", mr, [
          h[17] || (h[17] = e("span", { style: { "font-size": "12px", color: "var(--p-text-muted-color)" } }, "Saved to journal timeline", -1)),
          e("div", wr, [
            e("button", {
              type: "button",
              class: "jr-btn-secondary",
              onClick: h[7] || (h[7] = (v) => s("close"))
            }, "Cancel"),
            e("button", {
              type: "button",
              class: "jr-btn-primary",
              disabled: !O.value,
              onClick: A
            }, [
              E(r(L), {
                icon: t.saving ? "tabler:loader-2" : "tabler:check",
                class: F({ spin: t.saving }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              U(" " + d(t.saving ? "Publishing…" : `Publish ${I.value.label}`), 1)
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
}, Wr = { style: { display: "flex", gap: "8px", "margin-top": "auto", "padding-top": "14px", "border-top": "1px solid var(--p-content-border-color)", "flex-wrap": "wrap" } }, Hr = /* @__PURE__ */ wt({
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
    const o = t, s = n, c = M(() => o.event ? It(o.event, o.taskTitle) : ""), l = M(() => o.event ? St(o.event) : ""), g = M(() => o.event?.actor_id ? At(o.event.actor_id).initials : "JR"), u = M(() => o.event?.body ? Gt(o.event.body) : "");
    return (k, b) => (a(), i("div", {
      class: "jr-scrim",
      onClick: b[8] || (b[8] = (m) => s("close"))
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
              class: F(["jr-kind", `kind-${r(mt)(t.event.event_type)}`])
            }, d(r(zt)(t.event.event_type)), 3),
            e("span", Cr, "#" + d(t.event.seq.toLocaleString()), 1)
          ])) : (a(), i("span", Tr, "Entry")),
          e("div", Sr, [
            t.event ? (a(), i("button", {
              key: 0,
              type: "button",
              class: "jr-btn-secondary jr-btn-sm",
              onClick: b[0] || (b[0] = (m) => s("copySeq", t.event.seq))
            }, " Copy #seq ")) : j("", !0),
            e("button", {
              type: "button",
              class: "jr-icon-btn",
              "aria-label": "Close",
              onClick: b[1] || (b[1] = (m) => s("close"))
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
          ])) : t.error ? (a(), Y(bt, {
            key: 1,
            icon: "tabler:alert-triangle",
            title: "Could not open entry",
            hint: t.error
          }, null, 8, ["hint"])) : t.event ? (a(), i(D, { key: 2 }, [
            e("div", null, [
              e("h2", Ir, d(c.value), 1),
              e("div", Ar, [
                l.value ? (a(), i("span", zr, [
                  e("span", Lr, d(g.value), 1),
                  U(" " + d(l.value), 1)
                ])) : j("", !0),
                e("span", null, d([r(Jo)(t.event.ts), r(at)(t.event.ts, t.now)].filter(Boolean).join(" · ")), 1)
              ])
            ]),
            u.value ? (a(), i("div", {
              key: 0,
              class: "jr-prose",
              innerHTML: u.value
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
                onClick: b[2] || (b[2] = (m) => s("openTask", t.event.task_id))
              }, [
                b[10] || (b[10] = e("span", { class: "jr-conn-rel" }, "Task", -1)),
                e("span", qr, d(t.taskTitle(t.event.task_id) || t.event.task_id), 1),
                E(r(L), {
                  icon: "tabler:chevron-right",
                  "aria-hidden": "true"
                })
              ])) : j("", !0),
              t.event.supersedes_event_id ? (a(), i("button", {
                key: 1,
                type: "button",
                class: "jr-conn-row",
                onClick: b[3] || (b[3] = (m) => s("openEntry", t.event.supersedes_event_id))
              }, [
                b[11] || (b[11] = e("span", { class: "jr-conn-rel rel-supersedes" }, "Supersedes", -1)),
                e("span", Dr, d(t.event.supersedes_event_id), 1),
                E(r(L), {
                  icon: "tabler:chevron-right",
                  "aria-hidden": "true"
                })
              ])) : j("", !0),
              t.event.superseded_by_event_id ? (a(), i("button", {
                key: 2,
                type: "button",
                class: "jr-conn-row",
                onClick: b[4] || (b[4] = (m) => s("openEntry", t.event.superseded_by_event_id))
              }, [
                b[12] || (b[12] = e("span", { class: "jr-conn-rel rel-supersedes" }, "Superseded by", -1)),
                e("span", Fr, d(t.event.superseded_by_event_id), 1),
                E(r(L), {
                  icon: "tabler:chevron-right",
                  "aria-hidden": "true"
                })
              ])) : j("", !0),
              t.event.linked_file_paths?.length ? (a(), i("div", Nr, [
                b[13] || (b[13] = e("div", { class: "jr-label" }, "Linked files", -1)),
                e("div", Ur, [
                  (a(!0), i(D, null, H(t.event.linked_file_paths, (m) => (a(), i("span", {
                    key: m,
                    class: "jr-chip jr-mono",
                    style: { "font-size": "11.5px" }
                  }, [
                    E(r(L), {
                      icon: "tabler:file",
                      "aria-hidden": "true"
                    }),
                    U(" " + d(m), 1)
                  ]))), 128))
                ])
              ])) : j("", !0),
              t.event.tags?.length ? (a(), i("div", Rr, [
                (a(!0), i(D, null, H(t.event.tags, (m) => (a(), i("span", {
                  key: m,
                  class: "jr-chip"
                }, "#" + d(m), 1))), 128))
              ])) : j("", !0)
            ]),
            e("div", Wr, [
              t.canEdit ? (a(), i("button", {
                key: 0,
                type: "button",
                class: "jr-btn-primary jr-btn-sm",
                onClick: b[5] || (b[5] = (m) => s("followUp", "note", t.event.task_id))
              }, [
                E(r(L), {
                  icon: "tabler:plus",
                  "aria-hidden": "true"
                }),
                b[15] || (b[15] = U(" Add follow-up note ", -1))
              ])) : j("", !0),
              e("button", {
                type: "button",
                class: "jr-btn-secondary jr-btn-sm",
                onClick: b[6] || (b[6] = (m) => s("openGraph"))
              }, [
                b[16] || (b[16] = U(" View in Graph ", -1)),
                E(r(L), {
                  icon: "tabler:arrow-up-right",
                  "aria-hidden": "true"
                })
              ])
            ])
          ], 64)) : j("", !0)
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
}, ui = /* @__PURE__ */ wt({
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
    const o = n, s = B(null);
    return Qe(() => void Dn(() => s.value?.focus())), (c, l) => (a(), i("div", {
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
          t.searchError ? (a(), i("p", Yr, d(t.searchError), 1)) : t.searching ? (a(), i("div", Xr, [
            E(r(L), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            l[6] || (l[6] = U(" Searching… ", -1))
          ])) : t.query.trim() ? (a(), i(D, { key: 3 }, [
            t.matchedFacts.length ? (a(), i("div", Qr, [
              l[7] || (l[7] = e("div", {
                class: "jr-label",
                style: { padding: "0 10px" }
              }, "Journal Entries", -1)),
              (a(!0), i(D, null, H(t.matchedFacts.slice(0, 8), (g) => (a(), i("button", {
                key: g.id,
                type: "button",
                class: "jr-search-row",
                onClick: (u) => o("openEntry", g.id)
              }, [
                e("span", {
                  class: F(["jr-kind", `kind-${r(mt)(g.event_type)}`])
                }, d(r(zt)(g.event_type)), 3),
                e("div", ei, [
                  e("div", ni, d(r(It)(g, t.taskTitle)), 1),
                  g.body ? (a(), i("div", oi, d(r(Wt)(g.body, 110)), 1)) : j("", !0)
                ]),
                e("span", si, "#" + d(g.seq.toLocaleString()), 1)
              ], 8, ti))), 128))
            ])) : j("", !0),
            t.matchedTasks.length ? (a(), i("div", ai, [
              l[8] || (l[8] = e("div", {
                class: "jr-label",
                style: { padding: "0 10px" }
              }, "Tasks", -1)),
              (a(!0), i(D, null, H(t.matchedTasks.slice(0, 6), (g) => (a(), i("button", {
                key: g.id,
                type: "button",
                class: "jr-search-row",
                onClick: (u) => o("openTask", g.id)
              }, [
                e("span", {
                  class: F(["jr-status", `st-${g.status}`])
                }, d(r(Qt)(g.status)), 3),
                e("div", ii, [
                  e("div", li, d(g.title), 1),
                  g.description ? (a(), i("div", di, d(r(Wt)(g.description, 110)), 1)) : j("", !0)
                ])
              ], 8, ri))), 128))
            ])) : j("", !0),
            !t.matchedFacts.length && !t.matchedTasks.length ? (a(), i("p", ci, " Nothing matched “" + d(t.query) + "”. Try a broader phrase or switch between Smart and Exact mode. ", 1)) : j("", !0)
          ], 64)) : (a(), i("p", Zr, " Type a phrase to search across journal entries and tasks by meaning or exact text. "))
        ])
      ])
    ]));
  }
}), Nt = 232, yt = 108, bn = 132, Ue = 64, Re = 44, We = 48;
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
function hi(t, n, o = 24) {
  const s = t.filter((q) => !/^agent:/i.test(q.id) && q.kind.toLowerCase() !== "agent"), c = /* @__PURE__ */ new Map();
  for (const q of n)
    c.set(q.from, (c.get(q.from) || 0) + 1), c.set(q.to, (c.get(q.to) || 0) + 1);
  const l = [...s].sort((q, V) => (c.get(V.id) || 0) - (c.get(q.id) || 0) || (V.updated_at || 0) - (q.updated_at || 0)).slice(0, o), g = new Set(l.map((q) => q.id)), u = n.filter((q) => q.from !== q.to && g.has(q.from) && g.has(q.to)), k = /* @__PURE__ */ new Map();
  for (const q of u)
    k.set(q.from, (k.get(q.from) || 0) + 1), k.set(q.to, (k.get(q.to) || 0) + 1);
  const b = [[], [], []];
  for (const q of l)
    b[vi(mt(q.kind))].push(q);
  const m = b.filter((q) => q.length > 0), I = [], T = /* @__PURE__ */ new Map();
  m.forEach((q, V) => {
    q.sort((J, et) => (k.get(et.id) || 0) - (k.get(J.id) || 0) || J.label.localeCompare(et.label)), q.forEach((J, et) => {
      const _ = {
        node: J,
        role: mt(J.kind),
        x: Re + V * (Nt + bn),
        y: We + et * (yt + Ue),
        linkCount: k.get(J.id) || 0
      };
      I.push(_), T.set(J.id, _);
    });
  });
  const O = Math.max(1, ...m.map((q) => q.length));
  let A = Re + Math.max(1, m.length) * Nt + Math.max(0, m.length - 1) * bn, $ = We + O * yt + Math.max(0, O - 1) * Ue;
  const h = [];
  for (const q of u) {
    const V = T.get(q.from), J = T.get(q.to);
    if (!V || !J) continue;
    const et = Math.abs(V.x - J.x) < 40;
    let _, f, p, y, C, R, Q, rt = 0;
    if (et)
      if (Math.abs(V.y - J.y) <= yt + Ue + 10)
        _ = V.x + Nt / 2, f = V.y < J.y ? V.y + yt + 2 : V.y - 2, p = J.x + Nt / 2, y = V.y < J.y ? J.y - 4 : J.y + yt + 4, C = `M ${_} ${f} L ${p} ${y}`, R = _, Q = (f + y) / 2;
      else {
        _ = V.x + Nt + 2, f = V.y + yt / 2, p = J.x + Nt + 4, y = J.y + yt / 2;
        const w = _ + 54;
        C = `M ${_} ${f} C ${w} ${f}, ${w} ${y}, ${p} ${y}`, R = w - 8, Q = (f + y) / 2, rt = w + 8;
      }
    else if (V.x < J.x) {
      _ = V.x + Nt + 2, f = V.y + yt / 2, p = J.x - 4, y = J.y + yt / 2;
      const N = Math.max(54, (p - _) * 0.48);
      C = `M ${_} ${f} C ${_ + N} ${f}, ${p - N} ${y}, ${p} ${y}`, R = (_ + p) / 2, Q = (f + y) / 2;
    } else {
      _ = V.x - 2, f = V.y + yt / 2, p = J.x + Nt + 4, y = J.y + yt / 2;
      const N = Math.max(54, (_ - p) * 0.48);
      C = `M ${_} ${f} C ${_ - N} ${f}, ${p + N} ${y}, ${p} ${y}`, R = (_ + p) / 2, Q = (f + y) / 2;
    }
    const tt = bi(q), S = Math.max(66, tt.length * 6.8 + 18);
    A = Math.max(A, R + S / 2 + 12, rt), $ = Math.max($, Q + 18), h.push({
      id: q.id,
      from: q.from,
      to: q.to,
      tone: pi(q.kind),
      label: tt,
      path: C,
      labelX: R,
      labelY: Q,
      pillWidth: S
    });
  }
  const v = Math.max(640, Math.ceil(A + Re)), K = Math.max(420, Math.ceil($ + We));
  return { cards: I, edges: h, width: v, height: K };
}
function gi(t, n) {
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
}, Ki = { style: { display: "flex", gap: "8px", "flex-wrap": "wrap" } }, Ji = { key: 0 }, Yi = { class: "jr-section-title" }, Xi = { class: "jr-count-pill jr-tnum" }, Zi = { class: "jr-conn-list" }, Qi = ["onClick"], tl = { class: "jr-conn-label" }, el = { key: 1 }, nl = { class: "jr-section-title" }, ol = { class: "jr-count-pill jr-tnum" }, sl = { class: "jr-conn-list" }, al = ["onClick"], rl = { class: "jr-conn-label" }, il = /* @__PURE__ */ wt({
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
    const o = t, s = n, c = B(null), l = B("all"), g = B(!1), u = B(""), k = B(0.95), b = B({ x: 20, y: 24 });
    let m = null, I;
    const T = M(() => hi(o.graphWindow?.nodes || [], o.graphWindow?.edges || [], 24));
    kt(T, (S) => {
      if (!S.cards.length) {
        u.value = "";
        return;
      }
      S.cards.some((N) => N.node.id === u.value) || (u.value = S.cards[0].node.id);
    }, { immediate: !0 });
    const O = M(() => l.value === "all" ? T.value.cards : T.value.cards.filter((S) => S.role === l.value)), A = M(() => new Set(O.value.map((S) => S.node.id))), $ = M(() => T.value.edges.filter((S) => A.value.has(S.from) && A.value.has(S.to))), h = M(() => gi(u.value, $.value)), v = M(() => T.value.cards.find((S) => S.node.id === u.value) || O.value[0] || null), K = M(() => new Map(T.value.cards.map((S) => [S.node.id, S]))), q = M(() => v.value ? T.value.edges.filter((S) => S.to === v.value.node.id) : []), V = M(() => v.value ? T.value.edges.filter((S) => S.from === v.value.node.id) : []), J = M(() => o.graphs.find((S) => S.id === o.activeGraphId) || o.graphWindow?.graph || null);
    function et(S) {
      switch (S) {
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
    function _(S) {
      switch (S) {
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
    function f(S) {
      return /^task:/i.test(S) ? S.replace(/^task:/i, "") : null;
    }
    function p(S, N) {
      if (/^event:/i.test(S)) return S.replace(/^event:/i, "");
      const w = N?.event_id;
      return typeof w == "string" && w ? w : null;
    }
    function y(S) {
      k.value = Math.max(0.45, Math.min(1.6, +(k.value + S).toFixed(2)));
    }
    function C() {
      const S = c.value;
      if (!S || !T.value.width) {
        k.value = 0.95, b.value = { x: 24, y: 24 };
        return;
      }
      const N = S.clientWidth < 520 ? 28 : 64, w = Math.max(240, S.clientWidth - N), it = Math.max(240, S.clientHeight - 84), ct = Math.min(0.96, w / T.value.width, it / T.value.height);
      k.value = Math.max(0.32, +ct.toFixed(2)), b.value = {
        x: Math.max(16, Math.round((S.clientWidth - T.value.width * k.value) / 2)),
        y: Math.max(44, Math.round((S.clientHeight - T.value.height * k.value) / 2))
      };
    }
    kt(c, (S) => {
      I?.disconnect(), S && typeof ResizeObserver < "u" && (I = new ResizeObserver(() => C()), I.observe(S)), S && C();
    }, { immediate: !0 }), kt(() => T.value.width, () => C());
    function R(S) {
      S.target?.closest(".jr-gnode, .jr-graph-hud") || (m = { x: S.clientX, y: S.clientY, px: b.value.x, py: b.value.y }, window.addEventListener("pointermove", Q), window.addEventListener("pointerup", rt, { once: !0 }));
    }
    function Q(S) {
      m && (b.value = { x: m.px + (S.clientX - m.x), y: m.py + (S.clientY - m.y) });
    }
    function rt() {
      m = null, window.removeEventListener("pointermove", Q);
    }
    tn(() => {
      window.removeEventListener("pointermove", Q), I?.disconnect();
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
    return (S, N) => (a(), i("section", fi, [
      e("div", yi, [
        e("div", ki, [
          t.graphs.length ? (a(), i("select", {
            key: 0,
            class: "jr-select",
            value: t.activeGraphId,
            "aria-label": "Choose graph",
            onChange: N[0] || (N[0] = (w) => s("selectGraph", w.target.value))
          }, [
            (a(!0), i(D, null, H(t.graphs, (w) => (a(), i("option", {
              key: w.id,
              value: w.id
            }, d(w.title) + " (" + d(w.node_count.toLocaleString()) + ") ", 9, wi))), 128))
          ], 40, mi)) : j("", !0),
          e("div", ji, [
            (a(), i(D, null, H(tt, (w) => e("button", {
              key: w.id,
              type: "button",
              class: F(["jr-pill", { active: l.value === w.id }]),
              onClick: (it) => l.value = w.id
            }, d(w.label), 11, $i)), 64))
          ])
        ]),
        e("div", xi, [
          e("button", {
            type: "button",
            class: F(["jr-pill", { active: g.value }]),
            onClick: N[1] || (N[1] = (w) => g.value = !g.value)
          }, [
            E(r(L), {
              icon: "tabler:focus-2",
              "aria-hidden": "true"
            }),
            N[7] || (N[7] = U(" Focus 1-hop ", -1))
          ], 2)
        ])
      ]),
      t.loading && !T.value.cards.length ? (a(), i("div", _i, [
        e("div", Ci, [
          E(r(L), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          N[8] || (N[8] = U(" Loading relationship map…", -1))
        ])
      ])) : t.error ? (a(), Y(bt, {
        key: 1,
        icon: "tabler:alert-triangle",
        title: "Could not load graph",
        hint: t.error,
        style: { flex: "1", "justify-content": "center" }
      }, null, 8, ["hint"])) : T.value.cards.length ? (a(), i("div", Ti, [
        e("div", {
          ref_key: "stageEl",
          ref: c,
          class: "jr-graph-stage",
          onPointerdown: R
        }, [
          e("div", Si, [
            U(" Showing " + d(O.value.length) + " connected records ", 1),
            J.value && J.value.node_count > O.value.length ? (a(), i(D, { key: 0 }, [
              U(" (of " + d(J.value.node_count.toLocaleString()) + " in " + d(J.value.title) + ") ", 1)
            ], 64)) : j("", !0)
          ]),
          e("div", {
            class: "jr-graph-vp",
            style: Ie({ transform: `translate(${b.value.x}px, ${b.value.y}px) scale(${k.value})` })
          }, [
            (a(), i("svg", {
              class: "jr-graph-svg",
              width: T.value.width,
              height: T.value.height,
              viewBox: `0 0 ${T.value.width} ${T.value.height}`
            }, [
              e("defs", null, [
                (a(), i(D, null, H(["blocks", "decides", "supports", "supersedes", "part_of"], (w) => e("marker", {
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
                    fill: _(w)
                  }, null, 8, Ii)
                ], 8, Mi)), 64))
              ]),
              (a(!0), i(D, null, H($.value, (w) => (a(), i("g", {
                key: w.id
              }, [
                e("path", {
                  class: F(["jr-edge-path", { hi: h.value.edges.has(w.id), dimmed: g.value && !h.value.edges.has(w.id) }]),
                  d: w.path,
                  stroke: _(w.tone),
                  "stroke-dasharray": w.tone === "blocks" ? "5 4" : void 0,
                  "marker-end": `url(#jr-arrow-${w.tone})`
                }, null, 10, Ai),
                !g.value || h.value.edges.has(w.id) ? (a(), i(D, { key: 0 }, [
                  e("rect", {
                    x: w.labelX - w.pillWidth / 2,
                    y: w.labelY - 10,
                    width: w.pillWidth,
                    height: "20",
                    rx: "10",
                    fill: "var(--p-content-background)",
                    stroke: h.value.edges.has(w.id) ? _(w.tone) : "var(--p-content-border-color)",
                    "stroke-width": "1"
                  }, null, 8, zi),
                  e("text", {
                    x: w.labelX,
                    y: w.labelY + 3.5,
                    "text-anchor": "middle",
                    fill: h.value.edges.has(w.id) ? _(w.tone) : "var(--p-text-muted-color)",
                    class: "jr-edge-text"
                  }, d(w.label), 9, Li)
                ], 64)) : j("", !0)
              ]))), 128))
            ], 8, Ei)),
            (a(!0), i(D, null, H(O.value, (w) => (a(), i("button", {
              key: w.node.id,
              type: "button",
              class: F(["jr-gnode", { selected: v.value?.node.id === w.node.id, dimmed: g.value && !h.value.nodes.has(w.node.id) }]),
              style: Ie({ left: `${w.x}px`, top: `${w.y}px`, "--node-accent": et(w.role) }),
              onClick: (it) => u.value = w.node.id
            }, [
              e("div", Bi, [
                e("span", Oi, d(r(zt)(w.node.kind)), 1),
                e("span", qi, d(w.linkCount) + " links", 1)
              ]),
              e("div", Di, d(w.node.label), 1),
              e("div", Fi, d([w.node.status ? r(Qt)(w.node.status) : "", r(at)(w.node.updated_at, t.now)].filter(Boolean).join(" · ") || "Connected record"), 1)
            ], 14, Pi))), 128))
          ], 4),
          e("div", Ni, [
            e("button", {
              type: "button",
              class: "jr-btn-ghost",
              "aria-label": "Zoom out",
              onClick: N[2] || (N[2] = (w) => y(-0.15))
            }, "−"),
            e("span", Ui, d(Math.round(k.value * 100)) + "%", 1),
            e("button", {
              type: "button",
              class: "jr-btn-ghost",
              "aria-label": "Zoom in",
              onClick: N[3] || (N[3] = (w) => y(0.15))
            }, "+"),
            N[9] || (N[9] = e("span", {
              style: { width: "1px", height: "16px", background: "var(--p-content-border-color)" },
              "aria-hidden": "true"
            }, null, -1)),
            e("button", {
              type: "button",
              class: "jr-btn-ghost",
              onClick: C
            }, "Fit view")
          ])
        ], 544),
        v.value ? (a(), i("aside", Ri, [
          e("div", null, [
            e("div", Wi, [
              e("span", {
                class: F(["jr-kind", `kind-${v.value.role}`])
              }, d(r(zt)(v.value.node.kind)), 3),
              v.value.node.status ? (a(), i("span", {
                key: 0,
                class: F(["jr-status", `st-${v.value.node.status}`])
              }, d(r(Qt)(v.value.node.status)), 3)) : j("", !0)
            ]),
            e("h2", Hi, d(v.value.node.label), 1),
            v.value.node.summary ? (a(), i("div", {
              key: 0,
              class: "jr-prose",
              style: { "font-size": "13.5px" },
              innerHTML: r(Gt)(v.value.node.summary)
            }, null, 8, Vi)) : (a(), i("p", Gi, "No detailed summary recorded on this node."))
          ]),
          e("div", Ki, [
            f(v.value.node.id) ? (a(), i("button", {
              key: 0,
              type: "button",
              class: "jr-btn-primary jr-btn-sm",
              onClick: N[4] || (N[4] = (w) => s("openTask", f(v.value.node.id)))
            }, [
              N[10] || (N[10] = U(" Open task branch ", -1)),
              E(r(L), {
                icon: "tabler:arrow-up-right",
                "aria-hidden": "true"
              })
            ])) : p(v.value.node.id, v.value.node.attrs) ? (a(), i("button", {
              key: 1,
              type: "button",
              class: "jr-btn-primary jr-btn-sm",
              onClick: N[5] || (N[5] = (w) => s("openEntry", p(v.value.node.id, v.value.node.attrs)))
            }, [
              N[11] || (N[11] = U(" Open full entry ", -1)),
              E(r(L), {
                icon: "tabler:arrow-up-right",
                "aria-hidden": "true"
              })
            ])) : j("", !0),
            e("button", {
              type: "button",
              class: "jr-btn-secondary jr-btn-sm",
              onClick: N[6] || (N[6] = (w) => g.value = !g.value)
            }, d(g.value ? "Show full map" : "Isolate connections"), 1)
          ]),
          q.value.length ? (a(), i("div", Ji, [
            e("h3", Yi, [
              N[12] || (N[12] = U("Incoming ", -1)),
              e("span", Xi, d(q.value.length), 1)
            ]),
            e("div", Zi, [
              (a(!0), i(D, null, H(q.value, (w) => (a(), i("button", {
                key: w.id,
                type: "button",
                class: "jr-conn-row",
                onClick: (it) => u.value = w.from
              }, [
                e("span", {
                  class: F(["jr-conn-rel", `rel-${w.tone}`])
                }, d(w.label), 3),
                e("span", tl, d(K.value.get(w.from)?.node.label || w.from), 1),
                E(r(L), {
                  icon: "tabler:chevron-right",
                  "aria-hidden": "true"
                })
              ], 8, Qi))), 128))
            ])
          ])) : j("", !0),
          V.value.length ? (a(), i("div", el, [
            e("h3", nl, [
              N[13] || (N[13] = U("Outgoing ", -1)),
              e("span", ol, d(V.value.length), 1)
            ]),
            e("div", sl, [
              (a(!0), i(D, null, H(V.value, (w) => (a(), i("button", {
                key: w.id,
                type: "button",
                class: "jr-conn-row",
                onClick: (it) => u.value = w.to
              }, [
                e("span", {
                  class: F(["jr-conn-rel", `rel-${w.tone}`])
                }, d(w.label), 3),
                e("span", rl, d(K.value.get(w.to)?.node.label || w.to), 1),
                E(r(L), {
                  icon: "tabler:chevron-right",
                  "aria-hidden": "true"
                })
              ], 8, al))), 128))
            ])
          ])) : j("", !0)
        ])) : j("", !0)
      ])) : (a(), Y(bt, {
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
}, cl = { class: "jr-preview-head" }, ul = { class: "jr-brand" }, pl = { class: "jr-brand-mark" }, bl = { class: "jr-brand-text" }, vl = { class: "jr-brand-row" }, hl = { class: "jr-brand-sub" }, gl = { class: "jr-preview-body" }, fl = { class: "jr-preview-digest" }, yl = { class: "jr-preview-stats" }, kl = { class: "jr-pstat-val jr-tnum" }, ml = { class: "jr-pstat" }, wl = { class: "jr-pstat-val jr-tnum" }, jl = { class: "jr-pstat" }, $l = { class: "jr-pstat-val jr-tnum" }, xl = { class: "jr-pstat" }, _l = { class: "jr-pstat-val jr-tnum" }, Cl = {
  key: 0,
  style: { display: "flex", "flex-direction": "column", gap: "6px" }
}, Tl = ["onClick"], Sl = { class: "jr-preview-hl-title" }, El = {
  class: "jr-mono",
  style: { "font-size": "11px", color: "var(--p-text-muted-color)", "flex-shrink": "0" }
}, Ml = { class: "jr-preview-foot" }, Il = {
  class: "jr-tnum",
  style: { "font-size": "12px", color: "var(--p-text-muted-color)" }
}, Al = { style: { display: "flex", "align-items": "center", gap: "6px" } }, zl = /* @__PURE__ */ wt({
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
    const o = t, s = n, c = M(() => o.tasks.filter((b) => b.status === "blocked").length), l = M(() => o.events.filter((b) => gt(b) === "decision").length), g = M(() => {
      const b = [], m = o.events.find((T) => gt(T) === "blocker"), I = o.events.find((T) => ["milestone", "decision", "checkpoint"].includes(gt(T)));
      return m && b.push(m), I && I.id !== m?.id && b.push(I), !b.length && o.events[0] && b.push(o.events[0]), b;
    }), u = M(() => o.health.status === "ok" ? "ok" : o.health.status === "degraded" ? "degraded" : "unknown"), k = M(() => u.value === "ok" ? "Healthy" : u.value === "degraded" ? "Behind" : "Ready");
    return (b, m) => (a(), i("div", ll, [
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
                m[3] || (m[3] = e("span", { class: "jr-brand-title" }, "Journal", -1)),
                e("span", {
                  class: F(["jr-health", u.value])
                }, d(k.value), 3)
              ]),
              e("span", hl, d([t.digestUpdatedAt ? `Updated ${r(at)(t.digestUpdatedAt, t.now)}` : "", t.activeAgentsCount ? `${t.activeAgentsCount} active` : ""].filter(Boolean).join(" · ") || "Project log & decisions"), 1)
            ])
          ]),
          e("button", {
            type: "button",
            class: "jr-btn-primary jr-btn-sm",
            onClick: m[0] || (m[0] = (I) => s("openFull", "brief"))
          }, [
            m[4] || (m[4] = U(" Open journal ", -1)),
            E(r(L), {
              icon: "tabler:arrow-up-right",
              "aria-hidden": "true"
            })
          ])
        ]),
        e("div", gl, [
          e("p", fl, d(r(Wt)(t.digest, 240) || "Track executive summaries, decisions, active blockers, tasks, and milestones in one readable journal."), 1),
          e("div", yl, [
            e("div", {
              class: F(["jr-pstat", { alert: c.value > 0 }])
            }, [
              e("div", kl, d(c.value), 1),
              m[5] || (m[5] = e("div", { class: "jr-pstat-lbl" }, "Blockers", -1))
            ], 2),
            e("div", ml, [
              e("div", wl, d(r(Mt)(t.stats.openTasks)), 1),
              m[6] || (m[6] = e("div", { class: "jr-pstat-lbl" }, "Open tasks", -1))
            ]),
            e("div", jl, [
              e("div", $l, d(l.value), 1),
              m[7] || (m[7] = e("div", { class: "jr-pstat-lbl" }, "Decisions", -1))
            ]),
            e("div", xl, [
              e("div", _l, d(r(Mt)(t.stats.total)), 1),
              m[8] || (m[8] = e("div", { class: "jr-pstat-lbl" }, "Entries", -1))
            ])
          ]),
          g.value.length ? (a(), i("div", Cl, [
            (a(!0), i(D, null, H(g.value, (I) => (a(), i("button", {
              key: I.id,
              type: "button",
              class: "jr-preview-hl",
              onClick: (T) => s("openEntry", I.id)
            }, [
              e("span", {
                class: F(["jr-kind", `kind-${r(mt)(I.event_type)}`])
              }, d(r(zt)(I.event_type)), 3),
              e("span", Sl, d(r(It)(I, t.taskTitle)), 1),
              e("span", El, d(r(at)(I.ts, t.now)), 1)
            ], 8, Tl))), 128))
          ])) : j("", !0)
        ]),
        e("footer", Ml, [
          e("span", Il, [
            t.stats.lastSeq ? (a(), i(D, { key: 0 }, [
              U("#" + d(t.stats.lastSeq.toLocaleString()) + " · ", 1)
            ], 64)) : j("", !0),
            U(" " + d(r(Mt)(t.stats.artifactCount)) + " artifacts ", 1)
          ]),
          e("div", Al, [
            t.canEdit ? (a(), i("button", {
              key: 0,
              type: "button",
              class: "jr-btn-secondary jr-btn-sm",
              onClick: m[1] || (m[1] = (I) => s("openComposer", "note"))
            }, [
              E(r(L), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              }),
              m[9] || (m[9] = U(" Quick note ", -1))
            ])) : j("", !0),
            e("button", {
              type: "button",
              class: "jr-btn-ghost",
              onClick: m[2] || (m[2] = (I) => s("openFull", "timeline"))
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
}, hd = {
  key: 0,
  class: "jr-claim-box"
}, gd = {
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
}, Rd = ["innerHTML"], Wd = /* @__PURE__ */ wt({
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
    const o = t, s = n, c = B(o.initialStatus || "all"), l = B(""), g = B(/* @__PURE__ */ new Set()), u = B(!1), k = B(!1), b = B(""), m = B("");
    kt(() => o.initialStatus, (_) => {
      _ && (c.value = _);
    }), kt(() => o.tasks, (_) => {
      if (g.value.size === 0 && _.length) {
        const f = /* @__PURE__ */ new Set();
        for (const y of _) y.parent_task_id && f.add(y.parent_task_id);
        const p = /* @__PURE__ */ new Set();
        for (const y of _) !y.parent_task_id && f.has(y.id) && p.add(y.id);
        g.value = p;
      }
    }, { immediate: !0 });
    const I = M(() => {
      const _ = /* @__PURE__ */ new Map();
      for (const f of o.tasks) {
        const p = f.parent_task_id || "", y = _.get(p) || [];
        y.push(f), _.set(p, y);
      }
      return _;
    });
    function T(_) {
      if (c.value !== "all" && _.status !== c.value) return !1;
      const f = l.value.trim().toLowerCase();
      return !(f && !`${_.title} ${_.description || ""} ${_.claim || ""}`.toLowerCase().includes(f));
    }
    const O = M(() => {
      const _ = [], f = new Map(o.tasks.map((R) => [R.id, R])), p = o.tasks.filter((R) => !R.parent_task_id || !f.has(R.parent_task_id)), y = (R, Q) => {
        const rt = I.value.get(R) || [];
        for (const tt of rt)
          if (!Q.has(tt.id) && (Q.add(tt.id), T(tt) || y(tt.id, Q)))
            return !0;
        return !1;
      }, C = (R, Q, rt) => {
        for (const tt of R) {
          if (rt.has(tt.id)) continue;
          rt.add(tt.id);
          const S = I.value.get(tt.id) || [], N = T(tt), w = y(tt.id, new Set(rt));
          if (!N && !w) continue;
          const it = S.filter((dt) => ["done", "closed", "completed"].includes(dt.status)).length, ct = g.value.has(tt.id) || !!l.value.trim() || c.value !== "all";
          _.push({
            task: tt,
            depth: Q,
            hasChildren: S.length > 0,
            isExpanded: ct,
            progress: S.length ? `${it}/${S.length}` : ""
          }), S.length && ct && C(S, Q + 1, rt);
        }
      };
      return C(p, 0, /* @__PURE__ */ new Set()), _;
    }), A = M(() => o.branch?.task || o.tasks.find((_) => _.id === o.selectedTaskId) || o.tasks[0] || null), $ = M(() => A.value ? o.control.leases.find((_) => _.task_id === A.value.id) : void 0), h = M(() => (o.branch?.deps?.incoming || []).filter((_) => _.kind === "blocks").map((_) => _.from_task_id)), v = M(() => (o.branch?.deps?.outgoing || []).filter((_) => _.kind === "blocks").map((_) => _.to_task_id)), K = M(() => {
      const _ = A.value?.metadata?.contract;
      return !_ || !_.allowed?.length && !_.forbidden?.length ? null : { allowed: _.allowed || [], forbidden: _.forbidden || [] };
    });
    function q(_) {
      const f = new Set(g.value);
      f.has(_) ? f.delete(_) : f.add(_), g.value = f;
    }
    function V(_) {
      u.value = !0, s("selectTask", _);
    }
    function J() {
      const _ = b.value.trim();
      _ && (s("createTask", {
        title: _,
        description: m.value.trim() || void 0,
        parent_task_id: A.value?.id
      }), b.value = "", m.value = "", k.value = !1);
    }
    const et = [
      { id: "all", label: "All" },
      { id: "in_progress", label: "In progress" },
      { id: "blocked", label: "Blocked" },
      { id: "open", label: "Open" },
      { id: "done", label: "Done" }
    ];
    return (_, f) => (a(), i("div", {
      class: F(["jr-tasks-layout", { "mobile-detail": u.value }])
    }, [
      e("aside", Ll, [
        e("div", Pl, [
          e("div", Bl, [
            f[15] || (f[15] = e("strong", { style: { "font-family": "var(--kx-font-heading)", "font-size": "15px" } }, "Tasks & Branches", -1)),
            t.canEdit ? (a(), i("button", {
              key: 0,
              type: "button",
              class: "jr-btn-secondary jr-btn-sm",
              onClick: f[0] || (f[0] = (p) => k.value = !k.value)
            }, [
              E(r(L), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              }),
              f[14] || (f[14] = U(" New task ", -1))
            ])) : j("", !0)
          ]),
          k.value && t.canEdit ? (a(), i("div", Ol, [
            ht(e("input", {
              "onUpdate:modelValue": f[1] || (f[1] = (p) => b.value = p),
              class: "jr-field",
              placeholder: "Task title…",
              "aria-label": "New task title",
              onKeydown: Ge(J, ["enter"])
            }, null, 544), [
              [Ut, b.value]
            ]),
            ht(e("input", {
              "onUpdate:modelValue": f[2] || (f[2] = (p) => m.value = p),
              class: "jr-field",
              placeholder: "Short goal or description (optional)",
              "aria-label": "New task description"
            }, null, 512), [
              [Ut, m.value]
            ]),
            e("div", ql, [
              e("button", {
                type: "button",
                class: "jr-btn-ghost",
                onClick: f[3] || (f[3] = (p) => k.value = !1)
              }, "Cancel"),
              e("button", {
                type: "button",
                class: "jr-btn-primary jr-btn-sm",
                disabled: !b.value.trim() || t.saving,
                onClick: J
              }, "Create", 8, Dl)
            ])
          ])) : j("", !0),
          e("div", Fl, [
            E(r(L), {
              icon: "tabler:search",
              "aria-hidden": "true"
            }),
            ht(e("input", {
              "onUpdate:modelValue": f[4] || (f[4] = (p) => l.value = p),
              type: "search",
              class: "jr-input",
              placeholder: "Filter tasks…",
              "aria-label": "Filter tasks"
            }, null, 512), [
              [Ut, l.value]
            ])
          ]),
          e("div", Nl, [
            (a(), i(D, null, H(et, (p) => e("button", {
              key: p.id,
              type: "button",
              class: F(["jr-pill", { active: c.value === p.id }]),
              onClick: (y) => c.value = p.id
            }, d(p.label), 11, Ul)), 64))
          ])
        ]),
        e("div", Rl, [
          O.value.length ? j("", !0) : (a(), Y(bt, {
            key: 0,
            icon: "tabler:list-check",
            title: "No tasks match",
            hint: "Adjust your filter or create a new task."
          })),
          (a(!0), i(D, null, H(O.value, (p) => (a(), i("div", {
            key: p.task.id,
            role: "treeitem",
            "aria-selected": A.value?.id === p.task.id,
            class: F(["jr-tree-node", { selected: A.value?.id === p.task.id, "is-root": p.depth === 0 }]),
            style: Ie({ "--depth": p.depth }),
            onClick: (y) => V(p.task.id)
          }, [
            p.hasChildren ? (a(), i("button", {
              key: 0,
              type: "button",
              class: "jr-tree-chev",
              "aria-label": p.isExpanded ? "Collapse branch" : "Expand branch",
              onClick: Ht((y) => q(p.task.id), ["stop"])
            }, [
              E(r(L), {
                icon: p.isExpanded ? "tabler:chevron-down" : "tabler:chevron-right",
                "aria-hidden": "true"
              }, null, 8, ["icon"])
            ], 8, Hl)) : (a(), i("span", Vl)),
            e("span", {
              class: F(["jr-dot", `st-${p.task.status}`]),
              "aria-hidden": "true"
            }, null, 2),
            e("span", {
              class: "jr-tree-title",
              title: p.task.title
            }, d(p.task.title), 9, Gl),
            p.progress ? (a(), i("span", Kl, d(p.progress), 1)) : j("", !0)
          ], 14, Wl))), 128))
        ])
      ]),
      e("section", Jl, [
        e("button", {
          type: "button",
          class: "jr-btn-ghost jr-mobile-back",
          onClick: f[5] || (f[5] = (p) => u.value = !1)
        }, [
          E(r(L), {
            icon: "tabler:arrow-left",
            "aria-hidden": "true"
          }),
          f[16] || (f[16] = U(" Back to tasks ", -1))
        ]),
        A.value ? (a(), i(D, { key: 1 }, [
          t.branch?.ancestors?.length ? (a(), i("nav", Yl, [
            (a(!0), i(D, null, H(t.branch.ancestors, (p, y) => (a(), i(D, {
              key: p.id
            }, [
              y ? (a(), i("span", Xl, "/")) : j("", !0),
              e("button", {
                type: "button",
                onClick: (C) => V(p.id)
              }, d(p.title), 9, Zl)
            ], 64))), 128)),
            f[17] || (f[17] = e("span", null, "/", -1)),
            e("span", Ql, d(A.value.title), 1)
          ])) : j("", !0),
          e("header", td, [
            e("h1", ed, d(A.value.title), 1),
            e("div", nd, [
              e("div", od, [
                e("span", {
                  class: F(["jr-status", `st-${A.value.status}`])
                }, d(r(Qt)(A.value.status)), 3),
                $.value ? (a(), i("span", sd, [
                  f[18] || (f[18] = e("span", {
                    class: "jr-pulse",
                    "aria-hidden": "true"
                  }, null, -1)),
                  U(" " + d(r(At)($.value.agent_id).label) + " · " + d($.value.capability === "WRITE" ? "editing" : "planning") + " ", 1),
                  r(ve)($.value.remaining_s) ? (a(), i(D, { key: 0 }, [
                    U(" (" + d(r(ve)($.value.remaining_s)) + ") ", 1)
                  ], 64)) : j("", !0)
                ])) : j("", !0),
                e("span", ad, "Updated " + d(r(at)(A.value.updated_at, t.now)), 1)
              ]),
              t.canEdit ? (a(), i("div", rd, [
                A.value.status === "blocked" ? (a(), i("button", {
                  key: 0,
                  type: "button",
                  class: "jr-btn-primary jr-btn-sm",
                  disabled: t.saving,
                  onClick: f[6] || (f[6] = (p) => s("transitionTask", A.value.id, "unblock"))
                }, [
                  E(r(L), {
                    icon: "tabler:check",
                    "aria-hidden": "true"
                  }),
                  f[19] || (f[19] = U(" Unblock ", -1))
                ], 8, id)) : A.value.status === "open" ? (a(), i("button", {
                  key: 1,
                  type: "button",
                  class: "jr-btn-primary jr-btn-sm",
                  disabled: t.saving,
                  onClick: f[7] || (f[7] = (p) => s("transitionTask", A.value.id, "start"))
                }, " Start ", 8, ld)) : A.value.status === "in_progress" ? (a(), i(D, { key: 2 }, [
                  e("button", {
                    type: "button",
                    class: "jr-btn-secondary jr-btn-sm",
                    disabled: t.saving,
                    onClick: f[8] || (f[8] = (p) => s("transitionTask", A.value.id, "block"))
                  }, " Mark blocked ", 8, dd),
                  e("button", {
                    type: "button",
                    class: "jr-btn-primary jr-btn-sm",
                    disabled: t.saving,
                    onClick: f[9] || (f[9] = (p) => s("transitionTask", A.value.id, "complete"))
                  }, [
                    E(r(L), {
                      icon: "tabler:check",
                      "aria-hidden": "true"
                    }),
                    f[20] || (f[20] = U(" Complete ", -1))
                  ], 8, cd)
                ], 64)) : (a(), i("button", {
                  key: 3,
                  type: "button",
                  class: "jr-btn-secondary jr-btn-sm",
                  disabled: t.saving,
                  onClick: f[10] || (f[10] = (p) => s("transitionTask", A.value.id, "reopen"))
                }, " Reopen ", 8, ud)),
                e("button", {
                  type: "button",
                  class: "jr-btn-secondary jr-btn-sm",
                  disabled: t.saving,
                  onClick: f[11] || (f[11] = (p) => s("focusTask", A.value.id))
                }, " Focus ", 8, pd),
                e("button", {
                  type: "button",
                  class: "jr-btn-secondary jr-btn-sm",
                  disabled: t.saving,
                  onClick: f[12] || (f[12] = (p) => s("openComposer", "note", A.value.id))
                }, [
                  E(r(L), {
                    icon: "tabler:plus",
                    "aria-hidden": "true"
                  }),
                  f[21] || (f[21] = U(" Add note ", -1))
                ], 8, bd)
              ])) : j("", !0)
            ])
          ]),
          t.branchLoading && !t.branch ? (a(), i("div", vd, [
            E(r(L), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            f[22] || (f[22] = U(" Loading branch…", -1))
          ])) : t.branchError ? (a(), Y(bt, {
            key: 2,
            icon: "tabler:alert-triangle",
            title: "Could not load branch",
            hint: t.branchError
          }, null, 8, ["hint"])) : (a(), i(D, { key: 3 }, [
            A.value.claim || A.value.description || A.value.digest ? (a(), i("div", hd, [
              f[23] || (f[23] = e("div", { class: "jr-claim-label" }, "Goal & Summary", -1)),
              A.value.claim ? (a(), i("div", gd, d(A.value.claim), 1)) : j("", !0),
              A.value.description || A.value.digest ? (a(), i("div", {
                key: 1,
                class: "jr-prose",
                innerHTML: r(Gt)(A.value.description || A.value.digest)
              }, null, 8, fd)) : j("", !0)
            ])) : j("", !0),
            K.value ? (a(), i("details", yd, [
              e("summary", null, [
                f[24] || (f[24] = e("span", null, "Scope Contract", -1)),
                e("span", kd, d(K.value.allowed.length) + " allowed · " + d(K.value.forbidden.length) + " forbidden", 1)
              ]),
              e("div", md, [
                e("div", null, [
                  f[25] || (f[25] = e("div", { class: "jr-label" }, "Allowed paths", -1)),
                  e("div", wd, [
                    (a(!0), i(D, null, H(K.value.allowed, (p) => (a(), i("span", {
                      key: p,
                      class: "jr-path-pill jr-mono"
                    }, d(p), 1))), 128))
                  ])
                ]),
                e("div", null, [
                  f[26] || (f[26] = e("div", { class: "jr-label" }, "Forbidden", -1)),
                  e("div", jd, [
                    (a(!0), i(D, null, H(K.value.forbidden, (p) => (a(), i("span", {
                      key: p,
                      class: "jr-path-pill forbidden jr-mono"
                    }, d(p), 1))), 128))
                  ])
                ])
              ])
            ])) : j("", !0),
            h.value.length || v.value.length ? (a(), i("div", $d, [
              h.value.length ? (a(), i("div", xd, [
                f[27] || (f[27] = e("div", { class: "jr-label" }, "Waiting on", -1)),
                e("div", _d, [
                  (a(!0), i(D, null, H(h.value, (p) => (a(), i("button", {
                    key: p,
                    type: "button",
                    class: "jr-chip jr-chip-link",
                    onClick: (y) => V(p)
                  }, [
                    E(r(L), {
                      icon: "tabler:link",
                      "aria-hidden": "true"
                    }),
                    U(" " + d(t.taskTitle(p) || r(Ae)), 1)
                  ], 8, Cd))), 128))
                ])
              ])) : j("", !0),
              v.value.length ? (a(), i("div", Td, [
                f[28] || (f[28] = e("div", { class: "jr-label" }, "Blocks", -1)),
                e("div", Sd, [
                  (a(!0), i(D, null, H(v.value, (p) => (a(), i("button", {
                    key: p,
                    type: "button",
                    class: "jr-chip jr-chip-link",
                    onClick: (y) => V(p)
                  }, [
                    E(r(L), {
                      icon: "tabler:alert-triangle",
                      "aria-hidden": "true"
                    }),
                    U(" " + d(t.taskTitle(p) || r(Ae)), 1)
                  ], 8, Ed))), 128))
                ])
              ])) : j("", !0)
            ])) : j("", !0),
            t.branch?.children?.length ? (a(), i("div", Md, [
              e("h3", Id, [
                f[29] || (f[29] = U("Sub-tasks ", -1)),
                e("span", Ad, d(t.branch.children.length), 1)
              ]),
              e("div", zd, [
                (a(!0), i(D, null, H(t.branch.children, (p) => (a(), i("div", {
                  key: p.id,
                  class: "jr-work-row",
                  style: { padding: "10px 14px" }
                }, [
                  e("span", {
                    class: F(["jr-dot", `st-${p.status}`]),
                    "aria-hidden": "true"
                  }, null, 2),
                  e("button", {
                    type: "button",
                    class: "jr-work-main",
                    onClick: (y) => V(p.id)
                  }, [
                    e("span", Pd, d(p.title), 1)
                  ], 8, Ld),
                  e("span", {
                    class: F(["jr-status", `st-${p.status}`])
                  }, d(r(Qt)(p.status)), 3)
                ]))), 128))
              ])
            ])) : j("", !0),
            e("div", null, [
              e("div", Bd, [
                e("span", null, [
                  f[30] || (f[30] = U("Branch Entries ", -1)),
                  e("span", Od, d(t.branch?.facts?.length || 0), 1)
                ]),
                t.canEdit ? (a(), i("button", {
                  key: 0,
                  type: "button",
                  class: "jr-btn-ghost",
                  onClick: f[13] || (f[13] = (p) => s("openComposer", "checkpoint", A.value.id))
                }, " + Log checkpoint ")) : j("", !0)
              ]),
              t.branch?.facts?.length ? (a(), i("div", qd, [
                (a(!0), i(D, null, H(t.branch.facts, (p) => (a(), i("article", {
                  key: p.id,
                  class: F(["jr-fact-card", { "is-blocker": r(gt)(p) === "blocker" }])
                }, [
                  e("div", Dd, [
                    e("div", Fd, [
                      e("span", {
                        class: F(["jr-kind", `kind-${r(mt)(p.event_type)}`])
                      }, d(r(zt)(p.event_type)), 3),
                      e("button", {
                        type: "button",
                        style: { "font-size": "14px", "font-weight": "600", "text-align": "left" },
                        onClick: (y) => s("openEntry", p.id)
                      }, d(p.title || r(It)(p, t.taskTitle)), 9, Nd)
                    ]),
                    e("span", Ud, " #" + d(p.seq.toLocaleString()) + " · " + d([r(St)(p), r(at)(p.ts, t.now)].filter(Boolean).join(" · ")), 1)
                  ]),
                  p.body ? (a(), i("div", {
                    key: 0,
                    class: "jr-prose",
                    style: { "font-size": "13.5px" },
                    innerHTML: r(Gt)(p.body)
                  }, null, 8, Rd)) : j("", !0)
                ], 2))), 128))
              ])) : (a(), Y(bt, {
                key: 0,
                icon: "tabler:notes",
                title: "Nothing recorded on this task yet",
                hint: "Log a decision, finding, blocker, or checkpoint to capture progress on this branch."
              }))
            ])
          ], 64))
        ], 64)) : (a(), Y(bt, {
          key: 0,
          icon: "tabler:git-branch",
          title: "Select a task",
          hint: "Pick a task from the tree to inspect its goal, status, dependencies, and entries."
        }))
      ])
    ], 2));
  }
}), Hd = {
  key: 0,
  class: "jr-banner-stack"
}, Vd = {
  class: "jr-card",
  style: { padding: "10px 14px", display: "flex", "align-items": "center", gap: "8px", "border-left": "3px solid var(--p-primary-color)" }
}, Gd = { style: { "font-size": "13px", "font-weight": "500" } }, Kd = { class: "jr-filter-bar" }, Jd = {
  class: "jr-pills jr-filter-pills",
  role: "group",
  "aria-label": "Filter by entry type"
}, Yd = ["onClick"], Xd = { class: "jr-filter-controls" }, Zd = { class: "jr-input-wrap" }, Qd = ["value"], tc = { class: "jr-timeline-grid" }, ec = { class: "jr-timeline-main" }, nc = ["id"], oc = { class: "jr-day-head" }, sc = { class: "jr-day-title" }, ac = { class: "jr-day-count jr-tnum" }, rc = { class: "jr-feed" }, ic = { class: "jr-entry-top" }, lc = { class: "jr-entry-badges" }, dc = {
  class: "jr-mono",
  style: { "font-size": "11.5px", color: "var(--p-text-muted-color)" }
}, cc = ["onClick"], uc = ["innerHTML"], pc = ["onClick"], bc = { class: "jr-entry-foot" }, vc = { class: "jr-entry-meta" }, hc = {
  key: 0,
  class: "jr-author"
}, gc = { class: "jr-avatar" }, fc = ["onClick"], yc = ["onClick"], kc = ["aria-expanded", "onClick"], mc = { style: { flex: "1", "min-width": "0", overflow: "hidden", "text-overflow": "ellipsis", "white-space": "nowrap" } }, wc = {
  key: 0,
  style: { color: "var(--p-text-color)", "font-weight": "500" }
}, jc = {
  class: "jr-tnum",
  style: { "font-size": "11.5px" }
}, $c = {
  key: 0,
  class: "jr-fold-list"
}, xc = { key: 0 }, _c = ["onClick"], Cc = {
  key: 1,
  style: { display: "flex", "justify-content": "center", "margin-top": "8px" }
}, Tc = ["disabled"], Sc = {
  class: "jr-timeline-rail",
  "aria-label": "Timeline overview"
}, Ec = { class: "jr-card jr-rail-card" }, Mc = { class: "jr-rail-head" }, Ic = { class: "jr-rail-list" }, Ac = ["onClick"], zc = { class: "jr-count-pill jr-tnum" }, Lc = {
  key: 0,
  class: "jr-card jr-rail-card"
}, Pc = { class: "jr-rail-list" }, Bc = ["onClick"], Oc = {
  class: "jr-author",
  style: { "min-width": "0" }
}, qc = { class: "jr-avatar" }, Dc = { style: { overflow: "hidden", "text-overflow": "ellipsis", "white-space": "nowrap" } }, Fc = { class: "jr-count-pill jr-tnum" }, Nc = {
  key: 1,
  class: "jr-card jr-rail-card"
}, Uc = { class: "jr-rail-list" }, Rc = ["onClick"], Wc = { class: "jr-count-pill jr-tnum" }, Hc = /* @__PURE__ */ wt({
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
    const o = t, s = n, c = B(null), l = B(o.initialKind || "all"), g = B("all"), u = B(""), k = B(/* @__PURE__ */ new Set()), b = B(/* @__PURE__ */ new Set());
    kt(() => o.initialKind, (f) => {
      f && (l.value = f);
    });
    const m = [
      { id: "all", label: "All" },
      { id: "decision", label: "Decisions" },
      { id: "milestone", label: "Milestones" },
      { id: "blocker", label: "Blockers" },
      { id: "checkpoint", label: "Checkpoints" },
      { id: "finding", label: "Findings" },
      { id: "handoff", label: "Handoffs" },
      { id: "note", label: "Notes" }
    ], I = M(() => {
      const f = /* @__PURE__ */ new Set();
      for (const p of o.events) {
        const y = St(p);
        y && f.add(y);
      }
      return [...f].sort((p, y) => p.localeCompare(y));
    }), T = M(() => {
      const f = { all: o.events.length };
      for (const p of o.events) {
        const y = mt(p.event_type);
        f[y] = (f[y] || 0) + 1;
      }
      return f;
    }), O = M(() => {
      const f = /* @__PURE__ */ new Map();
      for (const p of o.events) {
        const y = St(p);
        if (!y) continue;
        const C = f.get(y);
        C ? C.count += 1 : f.set(y, { name: y, initials: _(p), count: 1 });
      }
      return [...f.values()].sort((p, y) => y.count - p.count || p.name.localeCompare(y.name)).slice(0, 6);
    }), A = M(() => (l.value !== "all" ? 1 : 0) + (g.value !== "all" ? 1 : 0) + (u.value.trim() ? 1 : 0));
    function $(f) {
      return `jr-day-${f.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
    }
    function h(f) {
      c.value?.querySelector(`#${$(f)}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    function v(f) {
      if (l.value !== "all") {
        const y = mt(f.event_type), C = gt(f);
        if (y !== l.value && C !== l.value) return !1;
      }
      if (g.value !== "all" && St(f) !== g.value) return !1;
      const p = u.value.trim().toLowerCase();
      return !(p && !`${f.title || ""} ${f.body || ""} ${(f.tags || []).join(" ")} ${o.taskTitle(f.task_id)} #${f.seq}`.toLowerCase().includes(p));
    }
    const K = M(() => {
      const f = l.value !== "all" || g.value !== "all" || !!u.value.trim(), p = [];
      for (const y of o.days) {
        const C = y.entries.filter((R) => R.kind === "fact" ? v(R.event) : !f);
        C.length && p.push({ day: y.day, entries: C });
      }
      return p;
    });
    function q(f) {
      return (f || "").length > 280 || (f || "").split(`
`).length > 6;
    }
    function V(f) {
      const p = new Set(k.value);
      p.has(f) ? p.delete(f) : p.add(f), k.value = p;
    }
    function J(f) {
      const p = new Set(b.value);
      p.has(f) ? p.delete(f) : p.add(f), b.value = p;
    }
    function et() {
      l.value = "all", g.value = "all", u.value = "";
    }
    function _(f) {
      return f.actor_id ? At(f.actor_id).initials : "JR";
    }
    return (f, p) => (a(), i("div", {
      ref_key: "wrapEl",
      ref: c,
      class: "jr-timeline-wrap"
    }, [
      t.visited && t.fresh > 0 ? (a(), i("div", Hd, [
        e("div", Vd, [
          p[4] || (p[4] = e("span", {
            class: "jr-dot st-in_progress",
            "aria-hidden": "true"
          }, null, -1)),
          e("span", Gd, d(t.fresh) + " new since your last visit.", 1)
        ])
      ])) : j("", !0),
      e("div", Kd, [
        e("div", Jd, [
          (a(), i(D, null, H(m, (y) => e("button", {
            key: y.id,
            type: "button",
            class: F(["jr-pill", { active: l.value === y.id }]),
            onClick: (C) => l.value = y.id
          }, d(y.label), 11, Yd)), 64))
        ]),
        e("div", Xd, [
          e("div", Zd, [
            E(r(L), {
              icon: "tabler:search",
              "aria-hidden": "true"
            }),
            ht(e("input", {
              "onUpdate:modelValue": p[0] || (p[0] = (y) => u.value = y),
              type: "search",
              class: "jr-input",
              placeholder: "Filter entries, #seq, or tags…",
              "aria-label": "Filter timeline entries"
            }, null, 512), [
              [Ut, u.value]
            ])
          ]),
          ht(e("select", {
            "onUpdate:modelValue": p[1] || (p[1] = (y) => g.value = y),
            class: "jr-select",
            "aria-label": "Filter by author"
          }, [
            p[5] || (p[5] = e("option", { value: "all" }, "All authors", -1)),
            (a(!0), i(D, null, H(I.value, (y) => (a(), i("option", {
              key: y,
              value: y
            }, d(y), 9, Qd))), 128))
          ], 512), [
            [wn, g.value]
          ]),
          e("button", {
            type: "button",
            class: "jr-btn-secondary jr-btn-sm",
            onClick: p[2] || (p[2] = (y) => s("openSearch"))
          }, [
            E(r(L), {
              icon: "tabler:sparkles",
              "aria-hidden": "true"
            }),
            p[6] || (p[6] = U(" Full search ", -1))
          ])
        ])
      ]),
      e("div", tc, [
        e("div", ec, [
          K.value.length ? j("", !0) : (a(), Y(bt, {
            key: 0,
            icon: "tabler:notes",
            title: "No matching entries",
            hint: "Try clearing your filters or run a full-journal search.",
            cta: "Reset filters",
            onCta: et
          })),
          (a(!0), i(D, null, H(K.value, (y) => (a(), i("section", {
            id: $(y.day),
            key: y.day,
            class: "jr-day-group"
          }, [
            e("div", oc, [
              e("span", sc, d(y.day), 1),
              p[7] || (p[7] = e("span", {
                class: "jr-day-line",
                "aria-hidden": "true"
              }, null, -1)),
              e("span", ac, d(y.entries.length) + " " + d(y.entries.length === 1 ? "item" : "items"), 1)
            ]),
            e("div", rc, [
              (a(!0), i(D, null, H(y.entries, (C) => (a(), i(D, {
                key: C.key
              }, [
                C.kind === "fact" ? (a(), i("article", {
                  key: 0,
                  class: F(["jr-entry-card", { fresh: C.fresh }])
                }, [
                  e("div", ic, [
                    e("div", lc, [
                      e("span", {
                        class: F(["jr-kind", `kind-${r(mt)(C.event.event_type)}`])
                      }, d(r(zt)(C.event.event_type)), 3),
                      (a(!0), i(D, null, H((C.event.tags || []).slice(0, 3), (R) => (a(), i("span", {
                        key: R,
                        class: "jr-chip",
                        style: { "font-size": "11px", padding: "1px 7px" }
                      }, " #" + d(R), 1))), 128))
                    ]),
                    e("span", dc, " #" + d(C.event.seq.toLocaleString()) + " · " + d(r(Yo)(C.event.ts)), 1)
                  ]),
                  e("h2", {
                    class: "jr-entry-title",
                    onClick: (R) => s("openEntry", C.event.id)
                  }, d(r(It)(C.event, t.taskTitle)), 9, cc),
                  C.event.body && C.event.body.trim() !== r(It)(C.event, t.taskTitle) ? (a(), i(D, { key: 0 }, [
                    e("div", {
                      class: F(["jr-prose", { "jr-prose-collapsed": q(C.event.body) && !k.value.has(C.event.id) }]),
                      innerHTML: r(Gt)(C.event.body)
                    }, null, 10, uc),
                    q(C.event.body) ? (a(), i("button", {
                      key: 0,
                      type: "button",
                      class: "jr-btn-ghost",
                      style: { "margin-top": "6px", "padding-left": "0", color: "var(--p-primary-color)" },
                      onClick: (R) => V(C.event.id)
                    }, d(k.value.has(C.event.id) ? "Show less" : "Read full entry"), 9, pc)) : j("", !0)
                  ], 64)) : j("", !0),
                  e("div", bc, [
                    e("div", vc, [
                      r(St)(C.event) ? (a(), i("span", hc, [
                        e("span", gc, d(_(C.event)), 1),
                        U(" " + d(r(St)(C.event)), 1)
                      ])) : j("", !0),
                      e("span", null, d(r(at)(C.event.ts, t.now)), 1),
                      C.event.task_id ? (a(), i("button", {
                        key: 1,
                        type: "button",
                        class: "jr-chip jr-chip-link",
                        onClick: (R) => s("openTask", C.event.task_id)
                      }, [
                        E(r(L), {
                          icon: "tabler:git-branch",
                          "aria-hidden": "true"
                        }),
                        e("span", null, d(t.taskTitle(C.event.task_id) || C.event.task_id), 1)
                      ], 8, fc)) : j("", !0)
                    ]),
                    e("button", {
                      type: "button",
                      class: "jr-btn-ghost",
                      onClick: (R) => s("openEntry", C.event.id)
                    }, [
                      p[8] || (p[8] = U(" Inspect ", -1)),
                      E(r(L), {
                        icon: "tabler:arrow-up-right",
                        "aria-hidden": "true"
                      })
                    ], 8, yc)
                  ])
                ], 2)) : (a(), i("div", {
                  key: 1,
                  class: F(["jr-fold-card", { open: b.value.has(C.key) }])
                }, [
                  e("button", {
                    type: "button",
                    class: "jr-fold-head",
                    "aria-expanded": b.value.has(C.key),
                    onClick: (R) => J(C.key)
                  }, [
                    E(r(L), {
                      icon: "tabler:chevron-right",
                      "aria-hidden": "true"
                    }),
                    e("span", mc, [
                      C.taskId && t.taskTitle(C.taskId) ? (a(), i("strong", wc, d(t.taskTitle(C.taskId)) + " · ", 1)) : j("", !0),
                      U(" " + d(r(ts)(C.events)), 1)
                    ]),
                    e("span", jc, d(r(at)(C.at, t.now)), 1)
                  ], 8, kc),
                  b.value.has(C.key) ? (a(), i("ul", $c, [
                    (a(!0), i(D, null, H(C.events, (R) => (a(), i("li", {
                      key: R.id
                    }, [
                      e("span", null, d(r(Sn)(R, t.taskTitle)), 1),
                      e("small", null, d([r(St)(R), r(at)(R.ts, t.now)].filter(Boolean).join(" · ")), 1)
                    ]))), 128)),
                    C.taskId ? (a(), i("li", xc, [
                      e("button", {
                        type: "button",
                        class: "jr-btn-ghost",
                        style: { "padding-left": "0", color: "var(--p-primary-color)" },
                        onClick: (R) => s("openTask", C.taskId)
                      }, " Open task branch ", 8, _c)
                    ])) : j("", !0)
                  ])) : j("", !0)
                ], 2))
              ], 64))), 128))
            ])
          ], 8, nc))), 128)),
          t.moreHistory ? (a(), i("div", Cc, [
            e("button", {
              type: "button",
              class: "jr-btn-secondary",
              disabled: t.loadingMore,
              onClick: p[3] || (p[3] = (y) => s("loadMore"))
            }, [
              E(r(L), {
                icon: t.loadingMore ? "tabler:loader-2" : "tabler:history",
                class: F({ spin: t.loadingMore }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              U(" " + d(t.loadingMore ? "Loading earlier entries…" : "Load earlier entries"), 1)
            ], 8, Tc)
          ])) : j("", !0)
        ]),
        e("aside", Sc, [
          e("div", Ec, [
            e("div", Mc, [
              p[9] || (p[9] = e("span", { class: "jr-rail-kicker" }, "By type", -1)),
              A.value > 0 ? (a(), i("button", {
                key: 0,
                type: "button",
                class: "jr-btn-ghost jr-btn-sm",
                onClick: et
              }, " Reset ")) : j("", !0)
            ]),
            e("div", Ic, [
              (a(), i(D, null, H(m, (y) => e("button", {
                key: y.id,
                type: "button",
                class: F(["jr-rail-row", { active: l.value === y.id }]),
                onClick: (C) => l.value = y.id
              }, [
                e("span", null, d(y.label), 1),
                e("span", zc, d(T.value[y.id] || 0), 1)
              ], 10, Ac)), 64))
            ])
          ]),
          O.value.length ? (a(), i("div", Lc, [
            p[10] || (p[10] = e("div", { class: "jr-rail-head" }, [
              e("span", { class: "jr-rail-kicker" }, "Contributors")
            ], -1)),
            e("div", Pc, [
              (a(!0), i(D, null, H(O.value, (y) => (a(), i("button", {
                key: y.name,
                type: "button",
                class: F(["jr-rail-row", { active: g.value === y.name }]),
                onClick: (C) => g.value = g.value === y.name ? "all" : y.name
              }, [
                e("span", Oc, [
                  e("span", qc, d(y.initials), 1),
                  e("span", Dc, d(y.name), 1)
                ]),
                e("span", Fc, d(y.count), 1)
              ], 10, Bc))), 128))
            ])
          ])) : j("", !0),
          K.value.length > 1 ? (a(), i("div", Nc, [
            p[11] || (p[11] = e("div", { class: "jr-rail-head" }, [
              e("span", { class: "jr-rail-kicker" }, "Jump to day")
            ], -1)),
            e("div", Uc, [
              (a(!0), i(D, null, H(K.value, (y) => (a(), i("button", {
                key: y.day,
                type: "button",
                class: "jr-rail-row",
                onClick: (C) => h(y.day)
              }, [
                e("span", null, d(y.day), 1),
                e("span", Wc, d(y.entries.length), 1)
              ], 8, Rc))), 128))
            ])
          ])) : j("", !0)
        ])
      ])
    ], 512));
  }
});
class Zt extends Error {
  constructor() {
    super("This journal was deleted or is no longer shared with you."), this.name = "JournalGoneError";
  }
}
function Vc(t) {
  const n = t, o = n?.response?.status ?? n?.status;
  return typeof o == "number" ? o : void 0;
}
function Vt(t) {
  if (t instanceof Zt) return !0;
  const n = Vc(t);
  return n === 404 || n === 403;
}
function Rt(t) {
  const n = new URLSearchParams();
  for (const [s, c] of Object.entries(t)) c !== void 0 && c !== "" && n.set(s, String(c));
  const o = n.toString();
  return o ? `?${o}` : "";
}
function pt(t, n) {
  return Vt(t) ? new Zt() : new Error(Gc(t, n));
}
function Gc(t, n) {
  const o = t, s = o?.response?.data?.error ?? o?.data?.error;
  return typeof s == "string" && s ? s : typeof o?.message == "string" && o.message && !/status code|request failed/i.test(o.message) ? o.message : n;
}
const Kc = 200;
class Jc {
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
        limit: Kc,
        cursor_limit: 200,
        span_limit: 200,
        task_limit: 1,
        graph_limit: 25,
        artifact_limit: 25
      }), { data: o } = await lt.get(`${this.base()}${n}`);
      if (!o.success) throw new Error(o.error || "failed to read the journal");
      return o.journal;
    } catch (n) {
      throw pt(n, "Couldn’t read this journal.");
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
      const c = [], l = (g, u) => {
        for (const k of g || []) {
          const { children: b, ...m } = k;
          c.push({ ...m, parent_task_id: m.parent_task_id || u }), b?.length && l(b, m.id);
        }
      };
      return l(s.tree?.children || []), { tasks: c, bounded: c.length >= n };
    } catch (s) {
      throw pt(s, "Couldn’t read this journal’s work.");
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
      throw pt(o, "Couldn’t load earlier entries.");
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
      throw pt(s, "Couldn’t open this task.");
    }
  }
  async event(n) {
    try {
      const { data: o } = await lt.get(`${this.base()}/events/${encodeURIComponent(n)}`);
      if (!o.success) throw new Error(o.error || "failed to read the fact");
      return o.event;
    } catch (o) {
      throw pt(o, "Couldn’t open this fact.");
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
      throw pt(s, "Couldn’t load the relationship map.");
    }
  }
  /** Facts across the whole journal that match by text or, when available, by meaning. */
  async recall(n, o = 30) {
    try {
      const { data: s } = await lt.post(`${this.base()}/search`, { query: n, limit: o });
      if (!s.success) throw new Error(s.error || "search failed");
      return s.events || [];
    } catch (s) {
      throw pt(s, "Couldn’t search this journal.");
    }
  }
  /** Exact full-text search across the journal. */
  async searchText(n, o = 30) {
    try {
      const { data: s } = await lt.post(`${this.base()}/search_text`, { query: n, limit: o });
      if (!s.success) throw new Error(s.error || "search failed");
      return s.events || [];
    } catch (s) {
      throw pt(s, "Couldn’t search this journal.");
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
      throw pt(o, "Couldn’t save this entry.");
    }
  }
  async createCheckpoint(n) {
    try {
      const { data: o } = await lt.post(`${this.base()}/checkpoints`, n);
      if (!o.success) throw new Error(o.error || "failed to save checkpoint");
      return o.result || o;
    } catch (o) {
      throw pt(o, "Couldn’t save this checkpoint.");
    }
  }
  async updateDigest(n) {
    try {
      const { data: o } = await lt.put(`${this.base()}/digest`, n);
      if (!o.success) throw new Error(o.error || "failed to update summary");
    } catch (o) {
      throw pt(o, "Couldn’t update the summary.");
    }
  }
  async upsertTask(n) {
    try {
      const { data: o } = await lt.post(`${this.base()}/tasks`, n);
      if (!o.success) throw new Error(o.error || "failed to save task");
      return o.journal || o;
    } catch (o) {
      throw pt(o, "Couldn’t save this task.");
    }
  }
  async transitionTask(n, o) {
    try {
      const { data: s } = await lt.post(`${this.base()}/tasks/${encodeURIComponent(n)}/transition`, o);
      if (!s.success) throw new Error(s.error || "failed to update task status");
    } catch (s) {
      throw pt(s, "Couldn’t update task status.");
    }
  }
  async focusTask(n) {
    try {
      const { data: o } = await lt.post(`${this.base()}/focus`, { task_id: n });
      if (!o.success) throw new Error(o.error || "failed to focus task");
    } catch (o) {
      throw pt(o, "Couldn’t focus this task.");
    }
  }
}
const Yc = 3 * 86400;
function Ye(t, n) {
  const o = Math.max(0, Math.floor(n - t)), s = o < 3600 ? "live" : o < Yc ? "recent" : "dormant";
  return { seconds: o, label: at(t, n), tier: s };
}
const Xc = /* @__PURE__ */ new Set([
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
  return Xc.has(String(t || "").toLowerCase());
}
function Zc(t) {
  const n = new Set(t.map((s) => s.id)), o = /* @__PURE__ */ new Map();
  for (const s of t) {
    const c = s.parent_task_id && s.parent_task_id !== s.id && n.has(s.parent_task_id) ? s.parent_task_id : "", l = o.get(c) || [];
    l.push(s), o.set(c, l);
  }
  return o;
}
const vn = /* @__PURE__ */ new WeakMap();
function Qc(t) {
  const n = vn.get(t);
  if (n) return n;
  const o = Zc(t), s = { children: o, activity: eu(t, o) };
  return vn.set(t, s), s;
}
function tu(t, n, o) {
  const s = [], c = [...n.get(t.id) || []];
  for (; c.length; ) {
    const l = c.shift();
    o.has(l.id) || (o.add(l.id), s.push(l), c.push(...n.get(l.id) || []));
  }
  return s;
}
function eu(t, n) {
  const o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set(), c = [], l = (g) => {
    for (c.push({ task: g, opened: !1 }); c.length; ) {
      const u = c.pop(), k = u.task;
      if (u.opened) {
        let b = k.updated_at;
        for (const m of n.get(k.id) || [])
          b = Math.max(b, o.get(m.id) ?? m.updated_at);
        o.set(k.id, b);
        continue;
      }
      if (!s.has(k.id)) {
        s.add(k.id), c.push({ task: k, opened: !0 });
        for (const b of n.get(k.id) || []) c.push({ task: b, opened: !1 });
      }
    }
  };
  for (const g of n.get("") || []) l(g);
  for (const g of t) s.has(g.id) || l(g);
  return o;
}
function nu(t, n) {
  const { children: o, activity: s } = Qc(t), c = new Map(t.map((u) => [u.id, u])), l = (u) => Ye(s.get(u.id) ?? u.updated_at, n).tier === "dormant", g = [];
  for (const u of t) {
    if (!l(u)) continue;
    const k = u.parent_task_id && u.parent_task_id !== u.id ? c.get(u.parent_task_id) : void 0;
    if (k && l(k)) continue;
    const b = tu(u, o, /* @__PURE__ */ new Set([u.id])), m = s.get(u.id) ?? u.updated_at, I = {
      root: u,
      members: b,
      lastActivityAt: m,
      age: Ye(m, n),
      openCount: 0,
      blockedCount: 0,
      doneCount: 0
    };
    for (const T of [u, ...b]) {
      const O = String(T.status || "").toLowerCase();
      ze(O) ? I.doneCount += 1 : O === "blocked" ? I.blockedCount += 1 : I.openCount += 1;
    }
    g.push(I);
  }
  return g.sort((u, k) => u.lastActivityAt - k.lastActivityAt || u.root.title.localeCompare(k.root.title));
}
function ou(t, n) {
  const o = new Map(t.map((l) => [l.id, l])), s = (l) => {
    let g = l;
    const u = /* @__PURE__ */ new Set();
    for (; g.parent_task_id && o.has(g.parent_task_id) && !u.has(g.id); )
      u.add(g.id), g = o.get(g.parent_task_id);
    return g;
  }, c = /* @__PURE__ */ new Map();
  for (const l of nu(t, n)) {
    if (!l.openCount && !l.blockedCount) continue;
    const g = s(l.root), u = c.get(g.id) || { root: g, tasks: 0, open: 0, lastActivityAt: 0 };
    u.tasks += l.members.length + 1, u.open += l.openCount + l.blockedCount, u.lastActivityAt = Math.max(u.lastActivityAt, l.lastActivityAt), c.set(g.id, u);
  }
  return [...c.values()].sort((l, g) => l.lastActivityAt - g.lastActivityAt);
}
const su = { blocker: "blocker", question: "question" }, hn = { blocked: 0, blocker: 1, question: 2, stalled: 3 };
function au(t) {
  return t.event_type.replace(/^.*:/, "").toLowerCase();
}
function ru(t, n) {
  return String(t.effective_state || t.lifecycle || "active").toLowerCase() === "active" && !t.superseded_by_event_id && !n.has(t.id);
}
function iu(t, n, o, s) {
  const c = new Map(t.map((b) => [b.id, b])), l = new Set(n.map((b) => b.supersedes_event_id || "").filter(Boolean)), g = [], u = /* @__PURE__ */ new Set(), k = (b) => {
    const m = b?.parent_task_id ? c.get(b.parent_task_id) : void 0;
    return m ? m.title : "";
  };
  for (const b of t)
    b.status === "blocked" && (u.add(b.id), g.push({ ref: { kind: "task", id: b.id }, reason: "blocked", title: b.title, detail: k(b), at: b.updated_at }));
  for (const b of n) {
    const m = su[au(b)], I = (b.title || b.body || "").trim();
    if (!m || !I || !ru(b, l)) continue;
    const T = b.task_id ? c.get(b.task_id) : void 0;
    T && ze(T.status) || g.push({
      ref: { kind: "fact", id: b.id },
      reason: m,
      title: I.split(`
`)[0],
      detail: T?.title || At(b.actor_id || "").label,
      at: b.ts
    });
  }
  for (const b of o.resumable) {
    if (u.has(b.task_id)) continue;
    const m = b.task_updated_at || c.get(b.task_id)?.updated_at || 0;
    Ye(m, s).tier !== "live" && (u.add(b.task_id), g.push({ ref: { kind: "task", id: b.task_id }, reason: "stalled", title: b.task_title || c.get(b.task_id)?.title || Ae, detail: k(c.get(b.task_id)), at: m }));
  }
  return g.sort((b, m) => hn[b.reason] - hn[m.reason] || m.at - b.at);
}
function lu(t, n, o) {
  const s = new Set(n.filter((l) => l.ref.kind === "task").map((l) => l.ref.id)), c = /* @__PURE__ */ new Map();
  for (const l of t.leases)
    s.has(l.task_id) || c.has(l.task_id) || c.set(l.task_id, {
      ref: { kind: "task", id: l.task_id },
      title: l.task_title || o(l.task_id) || Ae,
      detail: `${At(l.agent_id).label} · ${l.capability === "WRITE" ? "editing" : "planning"}`,
      at: l.issued_at
    });
  return [...c.values()].sort((l, g) => g.at - l.at);
}
function du(t, n, o) {
  const s = /* @__PURE__ */ new Map();
  for (const c of [...t].sort((l, g) => g.ts - l.ts || g.seq - l.seq)) {
    const l = Xo(c.ts, o), g = s.get(l) || [];
    g.push({ ...c, fresh: n !== null && c.seq > n }), s.set(l, g);
  }
  return [...s.entries()].map(([c, l]) => ({ day: c, entries: es(l, c) }));
}
function cu(t) {
  return t.reduce((n, o) => n + o.entries.filter((s) => s.fresh).length, 0);
}
function uu(t, n, o = 20) {
  const s = n.toLowerCase().split(/\s+/).filter(Boolean);
  return s.length ? t.filter((c) => {
    const l = `${c.title} ${c.description || ""}`.toLowerCase();
    return s.every((g) => l.includes(g));
  }).sort((c, l) => Number(ze(c.status)) - Number(ze(l.status)) || l.updated_at - c.updated_at).slice(0, o) : [];
}
const He = {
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
function pu(t) {
  try {
    const n = Number(localStorage.getItem(En(t)));
    return Number.isFinite(n) && n > 0 ? n : null;
  } catch {
    return null;
  }
}
function bu(t, n) {
  try {
    n > 0 && localStorage.setItem(En(t), String(n));
  } catch {
  }
}
function ie(t, n) {
  return t instanceof Error ? t.message : n;
}
function vu(t, n) {
  const o = M(() => new Jc(t.value)), s = vt([]), c = B(!1), l = vt([]), g = B(!1), u = B(void 0), k = B(!1), b = vt({}), m = vt([]), I = B({
    total: 0,
    lastSeq: 0,
    lastTs: 0,
    openTasks: 0,
    artifactCount: 0
  }), T = vt({ actionable: [] }), O = vt([]), A = B(""), $ = vt(null), h = B(!1), v = B(""), K = vt(He), q = vt([]), V = vt([]), J = B({ status: "unknown" }), et = B(!0), _ = B(!1), f = B(""), p = B(!1), y = B(!1), C = B(null), R = B(Math.floor(Date.now() / 1e3)), Q = B(""), rt = B("semantic"), tt = vt([]), S = B(!1), N = B(""), w = B(null), it = B([]), ct = vt(null), dt = B(!1), jt = B("");
  let $t, te, qt, Lt = 0, xt = 0, _t = 0, Pt = 0;
  const ge = M(() => iu(s.value, l.value, K.value, R.value)), fe = M(() => new Map(s.value.map((z) => [z.id, z])));
  function Ct(z) {
    return z && fe.value.get(z)?.title || "";
  }
  const ee = M(() => lu(K.value, ge.value, Ct)), Kt = M(() => du(l.value, C.value, R.value)), Pe = M(() => cu(Kt.value)), ye = M(() => Vo(q.value, V.value, R.value)), Be = M(() => Go(ye.value)), Oe = M(() => {
    const z = new Map(l.value.map((P) => [P.id, P.task_id]));
    return new Map(ye.value.map((P) => [P.id, Ko(P, z)]));
  }), ke = M(() => ou(s.value, R.value)), Jt = M(() => uu(s.value, Q.value)), me = M(() => (b.value.digest || "").trim()), we = M(() => b.value.digest_updated_at || 0), je = M(() => {
    const z = b.value.digest_source_seq || 0;
    return z > 0 && I.value.lastSeq > z ? I.value.lastSeq - z : 0;
  });
  async function $e(z) {
    const [P, X, nt, Z] = await Promise.all([
      o.value.state(),
      o.value.tasks(),
      o.value.health(),
      o.value.frontier(25)
    ]);
    if (z === _t) {
      if (s.value = X.tasks, c.value = X.bounded, l.value = P.events || [], g.value = P.event_page?.has_more === !0, u.value = P.event_page?.next_before_seq, b.value = P.journal_state || {}, m.value = P.artifacts || [], P.graphs?.length && (O.value = P.graphs, !A.value)) {
        const Yt = P.graphs.find((re) => re.kind === "current-work") || P.graphs.find((re) => re.id !== "map") || P.graphs[0];
        A.value = Yt?.id || "";
      }
      I.value = {
        total: P.stats?.total || (P.events || []).length,
        lastSeq: P.stats?.last_seq || 0,
        lastTs: P.stats?.last_ts || 0,
        openTasks: P.stats?.open_task_count ?? X.tasks.filter((Yt) => !["done", "closed", "completed", "cancelled", "canceled", "abandoned"].includes(Yt.status)).length,
        artifactCount: P.stats?.artifact_count ?? (P.artifacts || []).length
      }, T.value = Z || { actionable: [] }, K.value = P.work_control || He, q.value = P.cursors?.items || [], V.value = P.spans?.items || [], J.value = nt, _.value || (C.value = pu(t.value)), bu(t.value, P.stats?.last_seq || 0), _.value = !0;
    }
  }
  async function ne() {
    const z = ++_t;
    if (!t.value) {
      f.value = "Journal entry id is required.", et.value = !1;
      return;
    }
    et.value = !0;
    try {
      await $e(z), z === _t && (f.value = "");
    } catch (P) {
      z === _t && (Vt(P) ? Dt() : f.value = ie(P, "Couldn’t read this journal."));
    } finally {
      z === _t && (et.value = !1);
    }
  }
  async function ft() {
    if (p.value || !t.value || et.value) return;
    const z = ++_t;
    try {
      await $e(z), z === _t && w.value?.kind === "task" && await se(w.value, !0);
    } catch (P) {
      Vt(P) && Dt();
    }
  }
  function Dt() {
    p.value = !0, f.value = new Zt().message, qt && (clearInterval(qt), qt = void 0);
  }
  async function qe() {
    if (k.value || !g.value) return;
    const z = u.value ?? l.value[l.value.length - 1]?.seq;
    if (z) {
      k.value = !0;
      try {
        const P = await o.value.events({ limit: 60, beforeSeq: z }), X = new Set(l.value.map((Z) => Z.id)), nt = P.events.filter((Z) => !X.has(Z.id));
        l.value = [...l.value, ...nt], g.value = P.hasMore, u.value = P.nextBeforeSeq;
      } catch (P) {
        Vt(P) ? Dt() : f.value = ie(P, "Couldn’t load earlier entries.");
      } finally {
        k.value = !1;
      }
    }
  }
  async function xe(z, P) {
    const X = ++Pt;
    if (!O.value.length)
      try {
        const Z = await o.value.graphs();
        if (X !== Pt) return;
        O.value = Z;
      } catch {
      }
    const nt = z || A.value || O.value.find((Z) => Z.kind === "current-work")?.id || O.value.find((Z) => Z.id !== "map")?.id || O.value[0]?.id || "";
    if (!nt) {
      $.value = { nodes: [], edges: [] };
      return;
    }
    A.value = nt, h.value = !0, v.value = "";
    try {
      const Z = await o.value.graphWindow(nt, P);
      if (X !== Pt) return;
      $.value = Z;
    } catch (Z) {
      X === Pt && (v.value = ie(Z, "Couldn’t load the relationship map."));
    } finally {
      X === Pt && (h.value = !1);
    }
  }
  let oe = [];
  function De(z) {
    return oe.find((P) => P.id === z);
  }
  function _e() {
    oe = [...l.value, ...tt.value, ...ct.value?.kind === "task" ? ct.value.branch.facts : []];
  }
  async function se(z, P = !1) {
    const X = ++xt;
    P || (dt.value = !0, jt.value = "");
    try {
      let nt;
      if (z.kind === "task")
        nt = { kind: "task", branch: await o.value.branch(z.id) };
      else {
        const Z = De(z.id);
        nt = { kind: "fact", event: Z && Z.body !== void 0 ? Z : await o.value.event(z.id) };
      }
      if (X !== xt) return;
      ct.value = nt, jt.value = "";
    } catch (nt) {
      X === xt && !P && (jt.value = ie(nt, "Couldn’t open this item."));
    } finally {
      X === xt && (dt.value = !1);
    }
  }
  function Ce(z, P = !1) {
    it.value = P && w.value ? [...it.value, w.value] : [], _e(), w.value = z, ct.value = null, se(z);
  }
  function ae() {
    const z = it.value[it.value.length - 1];
    z && (it.value = it.value.slice(0, -1), _e(), w.value = z, ct.value = null, se(z));
  }
  function Te() {
    xt++, it.value = [], w.value = null, ct.value = null, jt.value = "", dt.value = !1;
  }
  async function Bt() {
    const z = Q.value.trim(), P = ++Lt;
    if (!z) {
      tt.value = [], S.value = !1, N.value = "";
      return;
    }
    S.value = !0;
    try {
      const X = rt.value === "text" ? await o.value.searchText(z) : await o.value.recall(z);
      if (P !== Lt) return;
      tt.value = X.filter(en), N.value = "";
    } catch (X) {
      P === Lt && (tt.value = [], N.value = ie(X, "Search failed."));
    } finally {
      P === Lt && (S.value = !1);
    }
  }
  async function Fe(z) {
    if (!n.value) throw new Error("This journal is read-only.");
    y.value = !0;
    try {
      z.event_type === "checkpoint" ? await o.value.createCheckpoint({
        title: z.title,
        body: z.body?.trim() || z.title,
        task_id: z.task_id,
        tags: z.tags
      }) : await o.value.appendEntry(z), await ft();
    } finally {
      y.value = !1;
    }
  }
  async function Ne(z) {
    if (!n.value) throw new Error("This journal is read-only.");
    y.value = !0;
    try {
      await o.value.updateDigest({ digest: z, source_seq: I.value.lastSeq || void 0 }), await ft();
    } finally {
      y.value = !1;
    }
  }
  async function Se(z) {
    if (!n.value) throw new Error("This journal is read-only.");
    y.value = !0;
    try {
      const P = await o.value.upsertTask(z);
      return await ft(), P.task_id;
    } finally {
      y.value = !1;
    }
  }
  async function Ft(z, P, X) {
    if (!n.value) throw new Error("This journal is read-only.");
    y.value = !0;
    try {
      await o.value.transitionTask(z, { action: P, reason: X }), await ft();
    } finally {
      y.value = !1;
    }
  }
  async function Ot(z) {
    if (!n.value) throw new Error("This journal is read-only.");
    y.value = !0;
    try {
      await o.value.focusTask(z), await ft();
    } finally {
      y.value = !1;
    }
  }
  return kt(Q, () => {
    Lt++, clearTimeout($t), $t = setTimeout(Bt, 300);
  }), kt(rt, () => {
    Q.value.trim() && Bt();
  }), kt(t, () => {
    _.value = !1, p.value = !1, s.value = [], l.value = [], b.value = {}, m.value = [], O.value = [], A.value = "", $.value = null, T.value = { actionable: [] }, K.value = He, V.value = [], q.value = [], tt.value = [], oe = [], Lt++, Pt++, Q.value = "", N.value = "", S.value = !1, Te(), ne();
  }), Qe(() => {
    kt(t, (z, P, X) => {
      if (!z) return;
      const nt = an(`kickside.thread.${z}.projection.chestor.journal:state`, () => {
        ft();
      }), Z = an(`kickside.thread.${z}.projection.chestor.journal:graph_state`, () => {
        $.value && A.value && xe(A.value);
      });
      X(() => {
        nt(), Z();
      });
    }, { immediate: !0 }), qt = setInterval(ft, 15e3), te = setInterval(() => {
      R.value = Math.floor(Date.now() / 1e3);
    }, 3e4);
  }), tn(() => {
    clearTimeout($t), qt && clearInterval(qt), te && clearInterval(te), _t++, Lt++, xt++, Pt++;
  }), {
    tasks: s,
    tasksBounded: c,
    events: l,
    eventsHasMore: g,
    loadingMoreEvents: k,
    summaryState: b,
    digest: me,
    digestUpdatedAt: we,
    digestLag: je,
    artifacts: m,
    stats: I,
    frontier: T,
    graphs: O,
    activeGraphId: A,
    graphWindow: $,
    graphLoading: h,
    graphError: v,
    control: K,
    spans: V,
    health: J,
    loading: et,
    loaded: _,
    error: f,
    gone: p,
    saving: y,
    clock: R,
    seenSeq: C,
    needs: ge,
    working: ee,
    days: Kt,
    fresh: Pe,
    agents: Be,
    agentTasks: Oe,
    quiet: ke,
    taskById: fe,
    taskTitle: Ct,
    query: Q,
    searchMode: rt,
    matchedTasks: Jt,
    matchedFacts: tt,
    searching: S,
    searchError: N,
    selected: w,
    trail: it,
    detail: ct,
    detailLoading: dt,
    detailError: jt,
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
    focusTask: Ot
  };
}
const hu = { class: "jr" }, gu = {
  key: 0,
  class: "kx-loading kx-loading-centered"
}, fu = { class: "kx-loading-inner" }, yu = { class: "jr-topbar" }, ku = { class: "jr-topbar-inner" }, mu = { class: "jr-brand" }, wu = { class: "jr-brand-mark" }, ju = { class: "jr-brand-text" }, $u = { class: "jr-brand-row" }, xu = { class: "jr-brand-sub jr-tnum" }, _u = {
  class: "jr-nav-tabs",
  "aria-label": "Journal views"
}, Cu = {
  key: 0,
  class: "jr-tab-count jr-tnum"
}, Tu = {
  key: 0,
  class: "jr-tab-count jr-tnum"
}, Su = { class: "jr-actions" }, Eu = { class: "jr-activity-wrap" }, Mu = ["aria-expanded"], Iu = {
  key: 0,
  class: "jr-pulse",
  "aria-hidden": "true"
}, Au = { class: "jr-tnum" }, zu = {
  key: 0,
  class: "jr-popover",
  role: "dialog",
  "aria-label": "Active contributors"
}, Lu = { class: "jr-popover-head" }, Pu = {
  key: 0,
  style: { padding: "14px", "font-size": "12.5px", color: "var(--p-text-muted-color)" }
}, Bu = ["onClick"], Ou = { class: "jr-avatar" }, qu = { style: { flex: "1", "min-width": "0" } }, Du = { style: { display: "flex", "align-items": "center", "justify-content": "space-between", gap: "8px" } }, Fu = { style: { "font-size": "13px" } }, Nu = {
  key: 0,
  class: "jr-tnum",
  style: { "font-size": "11px", color: "var(--jr-milestone)", "font-weight": "600" }
}, Uu = { style: { "font-size": "11.5px", color: "var(--p-text-muted-color)" } }, Ru = { style: { "font-size": "12px", overflow: "hidden", "text-overflow": "ellipsis", "white-space": "nowrap", "margin-top": "2px" } }, Wu = {
  key: 0,
  class: "jr-container",
  style: { "padding-bottom": "0" }
}, Hu = { class: "jr-banner-stack" }, Vu = {
  key: 8,
  class: "jr-toast",
  role: "status"
}, Gu = /* @__PURE__ */ wt({
  __name: "JournalApp",
  setup(t) {
    const n = Ln(), o = M(() => n.value?.entryId || ""), s = M(() => (n.value?.mode || "preview") === "preview"), c = M(() => !n.value?.readOnly), l = B("brief"), g = B(!1), u = B(void 0), k = B(void 0), b = B(""), m = B(!1), I = B(!1), T = B(!1), O = B({ open: !1, kind: "note" }), A = B("");
    let $;
    const h = vu(o, c), {
      tasks: v,
      tasksBounded: K,
      events: q,
      eventsHasMore: V,
      loadingMoreEvents: J,
      digest: et,
      digestUpdatedAt: _,
      digestLag: f,
      artifacts: p,
      stats: y,
      frontier: C,
      graphs: R,
      activeGraphId: Q,
      graphWindow: rt,
      graphLoading: tt,
      graphError: S,
      control: N,
      health: w,
      loading: it,
      loaded: ct,
      error: dt,
      saving: jt,
      clock: $t,
      seenSeq: te,
      needs: qt,
      days: Lt,
      fresh: xt,
      agents: _t,
      agentTasks: Pt,
      quiet: ge,
      taskById: fe,
      taskTitle: Ct,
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
    } = h;
    Pn(je);
    const se = M(() => s.value && !g.value), Ce = M(() => w.value.status === "degraded"), ae = M(() => w.value.status === "ok" ? "ok" : w.value.status === "degraded" ? "degraded" : "unknown"), Te = M(() => ae.value === "ok" ? "Healthy" : ae.value === "degraded" ? "Behind" : "Ready"), Bt = M(() => {
      const W = N.value.leases.map((ot) => ({
        id: `lease:${ot.lease_id}`,
        name: At(ot.agent_id).label,
        initials: At(ot.agent_id).initials,
        role: ot.capability === "WRITE" ? "Editing" : "Planning",
        taskId: ot.task_id,
        taskTitle: ot.task_title || Ct(ot.task_id) || ot.task_id,
        remaining: ve(ot.remaining_s)
      })), x = new Set(W.map((ot) => ot.name)), G = _t.value.now.filter((ot) => ot.working && !x.has(ot.label)).map((ot) => ({
        id: ot.id,
        name: ot.label,
        initials: ot.initials,
        role: "Active",
        taskId: Pt.value.get(ot.id) || "",
        taskTitle: ot.purpose,
        remaining: ""
      }));
      return [...W, ...G];
    }), Fe = M(() => Jt.value?.kind === "task" ? Jt.value.branch : null), Ne = M(() => ke.value?.kind === "fact" && Jt.value?.kind === "fact" ? Jt.value.event : null), Se = M(() => ke.value?.kind === "fact");
    function Ft(W) {
      A.value = W, clearTimeout($), $ = setTimeout(() => {
        A.value = "";
      }, 2800);
    }
    function Ot(W, x) {
      if (l.value = W, m.value = !1, W === "timeline" && (u.value = x || "all"), W === "tasks") {
        k.value = x || "all";
        const G = b.value || v.value[0]?.id;
        G && X(G);
      }
      W === "graph" && !rt.value && ne();
    }
    function z(W = "brief") {
      g.value = !0, Ot(W);
    }
    function P(W) {
      I.value = !1, m.value = !1, ft({ kind: "fact", id: W });
    }
    function X(W) {
      b.value = W, ft({ kind: "task", id: W });
    }
    function nt(W) {
      g.value = !0, I.value = !1, m.value = !1, l.value = "tasks", X(W);
    }
    function Z(W = "note", x) {
      c.value && (Dt(), O.value = { open: !0, kind: W, taskId: x });
    }
    async function Yt(W) {
      try {
        await qe(W), O.value.open = !1, Ft("Entry published to journal");
      } catch (x) {
        dt.value = x instanceof Error ? x.message : "Could not publish entry.";
      }
    }
    async function re(W) {
      try {
        await xe(W), T.value = !1, Ft("Executive summary updated");
      } catch (x) {
        dt.value = x instanceof Error ? x.message : "Could not update summary.";
      }
    }
    async function Mn(W) {
      try {
        const x = await oe(W);
        x && X(x), Ft("Task created");
      } catch (x) {
        dt.value = x instanceof Error ? x.message : "Could not create task.";
      }
    }
    async function nn(W, x) {
      try {
        await De(W, x), Ft(`Task updated (${x})`);
      } catch (G) {
        dt.value = G instanceof Error ? G.message : "Could not update task.";
      }
    }
    async function In(W) {
      try {
        await _e(W), Ft("Task set as current focus");
      } catch (x) {
        dt.value = x instanceof Error ? x.message : "Could not focus task.";
      }
    }
    function An(W) {
      navigator.clipboard?.writeText(`#${W}`).catch(() => {
      }), Ft(`Copied #${W.toLocaleString()}`);
    }
    function on(W) {
      const x = W.composedPath()[0], G = !!(x && ["INPUT", "TEXTAREA", "SELECT"].includes(x.tagName));
      if ((W.metaKey || W.ctrlKey) && W.key.toLowerCase() === "k") {
        W.preventDefault(), I.value = !I.value;
        return;
      }
      if (W.key === "Escape") {
        I.value = !1, O.value.open = !1, T.value = !1, m.value = !1, Se.value && Dt();
        return;
      }
      !G && W.key === "/" && (W.preventDefault(), I.value = !0);
    }
    return kt(o, () => {
      g.value = !1, b.value = "";
    }), Qe(() => {
      window.addEventListener("keydown", on);
    }), tn(() => {
      window.removeEventListener("keydown", on), clearTimeout($);
    }), (W, x) => (a(), i("div", hu, [
      !r(ct) && r(it) ? (a(), i("div", gu, [
        e("div", fu, [
          E(r(L), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          x[17] || (x[17] = U("Opening the journal…", -1))
        ])
      ])) : r(ct) ? se.value ? (a(), Y(zl, {
        key: 2,
        digest: r(et),
        "digest-updated-at": r(_),
        health: r(w),
        "active-agents-count": Bt.value.length,
        stats: r(y),
        tasks: r(v),
        events: r(q),
        "task-title": r(Ct),
        now: r($t),
        "can-edit": c.value,
        onOpenFull: z,
        onOpenEntry: P,
        onOpenComposer: x[0] || (x[0] = (G) => Z(G))
      }, null, 8, ["digest", "digest-updated-at", "health", "active-agents-count", "stats", "tasks", "events", "task-title", "now", "can-edit"])) : (a(), i(D, { key: 3 }, [
        e("header", yu, [
          e("div", ku, [
            e("div", mu, [
              e("span", wu, [
                E(r(L), {
                  icon: "tabler:notebook",
                  "aria-hidden": "true"
                })
              ]),
              e("div", ju, [
                e("div", $u, [
                  x[18] || (x[18] = e("span", { class: "jr-brand-title" }, "Journal", -1)),
                  e("span", {
                    class: F(["jr-health", ae.value])
                  }, d(Te.value), 3)
                ]),
                e("span", xu, d(r(Mt)(r(y).total)) + " entries · " + d(r(Mt)(r(y).openTasks)) + " open tasks ", 1)
              ])
            ]),
            e("nav", _u, [
              e("button", {
                type: "button",
                class: F(["jr-nav-tab", { active: l.value === "brief" }]),
                onClick: x[1] || (x[1] = (G) => Ot("brief"))
              }, [
                E(r(L), {
                  icon: "tabler:layout-dashboard",
                  "aria-hidden": "true"
                }),
                x[19] || (x[19] = e("span", null, "Brief", -1))
              ], 2),
              e("button", {
                type: "button",
                class: F(["jr-nav-tab", { active: l.value === "timeline" }]),
                onClick: x[2] || (x[2] = (G) => Ot("timeline"))
              }, [
                E(r(L), {
                  icon: "tabler:list-details",
                  "aria-hidden": "true"
                }),
                x[20] || (x[20] = e("span", null, "Timeline", -1)),
                r(xt) > 0 ? (a(), i("span", Cu, d(r(xt)), 1)) : j("", !0)
              ], 2),
              e("button", {
                type: "button",
                class: F(["jr-nav-tab", { active: l.value === "tasks" }]),
                onClick: x[3] || (x[3] = (G) => Ot("tasks"))
              }, [
                E(r(L), {
                  icon: "tabler:git-branch",
                  "aria-hidden": "true"
                }),
                x[21] || (x[21] = e("span", null, "Tasks", -1)),
                r(y).openTasks ? (a(), i("span", Tu, d(r(Mt)(r(y).openTasks)), 1)) : j("", !0)
              ], 2),
              e("button", {
                type: "button",
                class: F(["jr-nav-tab", { active: l.value === "graph" }]),
                onClick: x[4] || (x[4] = (G) => Ot("graph"))
              }, [
                E(r(L), {
                  icon: "tabler:topology-star-3",
                  "aria-hidden": "true"
                }),
                x[22] || (x[22] = e("span", null, "Graph", -1))
              ], 2)
            ]),
            x[28] || (x[28] = e("div", { class: "jr-spacer" }, null, -1)),
            e("div", Su, [
              e("button", {
                type: "button",
                class: "jr-search-trigger",
                title: "Search journal (⌘K)",
                onClick: x[5] || (x[5] = (G) => I.value = !0)
              }, [
                E(r(L), {
                  icon: "tabler:search",
                  "aria-hidden": "true"
                }),
                x[23] || (x[23] = e("span", { class: "jr-search-lbl" }, "Search journal…", -1)),
                x[24] || (x[24] = e("span", { class: "jr-kbd" }, "⌘K", -1))
              ]),
              e("div", Eu, [
                e("button", {
                  type: "button",
                  class: "jr-activity-pill",
                  "aria-expanded": m.value,
                  "aria-label": "Active contributors",
                  onClick: x[6] || (x[6] = (G) => m.value = !m.value)
                }, [
                  Bt.value.length ? (a(), i("span", Iu)) : j("", !0),
                  e("span", Au, d(Bt.value.length), 1),
                  x[25] || (x[25] = e("span", { class: "jr-act-lbl" }, "active", -1)),
                  E(r(L), {
                    icon: "tabler:chevron-down",
                    style: { width: "14px", height: "14px" },
                    "aria-hidden": "true"
                  })
                ], 8, Mu),
                m.value ? (a(), i("div", zu, [
                  e("div", Lu, [
                    e("span", null, "Active right now (" + d(Bt.value.length) + ")", 1),
                    x[26] || (x[26] = e("span", { style: { "font-size": "11px", color: "var(--p-text-muted-color)", "font-weight": "500" } }, "Live sessions", -1))
                  ]),
                  Bt.value.length ? j("", !0) : (a(), i("div", Pu, " No active editing sessions right now. ")),
                  (a(!0), i(D, null, H(Bt.value, (G) => (a(), i("button", {
                    key: G.id,
                    type: "button",
                    class: "jr-popover-row",
                    onClick: (ot) => G.taskId ? nt(G.taskId) : m.value = !1
                  }, [
                    e("span", Ou, d(G.initials), 1),
                    e("div", qu, [
                      e("div", Du, [
                        e("strong", Fu, d(G.name), 1),
                        G.remaining ? (a(), i("span", Nu, d(G.remaining), 1)) : j("", !0)
                      ]),
                      e("div", Uu, d(G.role), 1),
                      e("div", Ru, d(G.taskTitle), 1)
                    ])
                  ], 8, Bu))), 128))
                ])) : j("", !0)
              ]),
              c.value ? (a(), i("button", {
                key: 0,
                type: "button",
                class: "jr-btn-primary",
                onClick: x[7] || (x[7] = (G) => Z("note"))
              }, [
                E(r(L), {
                  icon: "tabler:plus",
                  "aria-hidden": "true"
                }),
                x[27] || (x[27] = e("span", { class: "jr-btn-lbl" }, "Log entry", -1))
              ])) : j("", !0)
            ])
          ])
        ]),
        e("main", {
          class: F(["jr-main", { "is-graph": l.value === "graph" }])
        }, [
          r(dt) || Ce.value || r(K) ? (a(), i("div", Wu, [
            e("div", Hu, [
              r(dt) ? (a(), Y(r(Me), {
                key: 0,
                severity: "error",
                closable: !1
              }, {
                default: Xt(() => [
                  U(d(r(dt)), 1)
                ]),
                _: 1
              })) : j("", !0),
              Ce.value ? (a(), Y(r(Me), {
                key: 1,
                severity: "warn",
                closable: !1
              }, {
                default: Xt(() => [
                  U(" This journal is behind on processing new entries" + d(r(w).reasons?.length ? `: ${r(w).reasons.join(", ")}` : "") + ". What you see may be out of date. ", 1)
                ]),
                _: 1
              })) : j("", !0),
              r(K) ? (a(), Y(r(Me), {
                key: 2,
                severity: "secondary",
                closable: !1
              }, {
                default: Xt(() => [
                  U(" Showing the first " + d(r(fe).size.toLocaleString()) + " tasks in this journal. ", 1)
                ]),
                _: 1
              })) : j("", !0)
            ])
          ])) : j("", !0),
          l.value === "brief" ? (a(), Y(or, {
            key: 1,
            digest: r(et),
            "digest-updated-at": r(_),
            "digest-lag": r(f),
            stats: r(y),
            events: r(q),
            tasks: r(v),
            artifacts: r(p),
            frontier: r(C),
            control: r(N),
            needs: r(qt),
            quiet: r(ge),
            "task-title": r(Ct),
            now: r($t),
            "can-edit": c.value,
            saving: r(jt),
            onOpenEntry: P,
            onOpenTask: nt,
            onSwitchView: Ot,
            onOpenComposer: Z,
            onOpenDigestModal: x[8] || (x[8] = (G) => T.value = !0),
            onTransitionTask: nn
          }, null, 8, ["digest", "digest-updated-at", "digest-lag", "stats", "events", "tasks", "artifacts", "frontier", "control", "needs", "quiet", "task-title", "now", "can-edit", "saving"])) : l.value === "timeline" ? (a(), Y(Hc, {
            key: 2,
            days: r(Lt),
            events: r(q),
            fresh: r(xt),
            visited: r(te) !== null,
            "more-history": r(V),
            "loading-more": r(J),
            "initial-kind": u.value,
            "task-title": r(Ct),
            now: r($t),
            onOpenEntry: P,
            onOpenTask: nt,
            onOpenSearch: x[9] || (x[9] = (G) => I.value = !0),
            onLoadMore: r($e)
          }, null, 8, ["days", "events", "fresh", "visited", "more-history", "loading-more", "initial-kind", "task-title", "now", "onLoadMore"])) : l.value === "tasks" ? (a(), Y(Wd, {
            key: 3,
            tasks: r(v),
            "selected-task-id": b.value,
            branch: Fe.value,
            "branch-loading": r(me),
            "branch-error": r(we),
            control: r(N),
            "task-title": r(Ct),
            "initial-status": k.value,
            now: r($t),
            "can-edit": c.value,
            saving: r(jt),
            onSelectTask: X,
            onOpenEntry: P,
            onOpenComposer: Z,
            onTransitionTask: nn,
            onFocusTask: In,
            onCreateTask: Mn
          }, null, 8, ["tasks", "selected-task-id", "branch", "branch-loading", "branch-error", "control", "task-title", "initial-status", "now", "can-edit", "saving"])) : (a(), Y(il, {
            key: 4,
            graphs: r(R),
            "active-graph-id": r(Q),
            "graph-window": r(rt),
            loading: r(tt),
            error: r(S),
            now: r($t),
            onSelectGraph: x[10] || (x[10] = (G) => r(ne)(G)),
            onOpenEntry: P,
            onOpenTask: nt
          }, null, 8, ["graphs", "active-graph-id", "graph-window", "loading", "error", "now"]))
        ], 2)
      ], 64)) : (a(), Y(bt, {
        key: 1,
        icon: "tabler:alert-triangle",
        title: "Journal is unavailable",
        hint: r(dt),
        cta: "Try again",
        "cta-icon": "tabler:refresh",
        onCta: r(je)
      }, null, 8, ["hint", "onCta"])),
      Se.value ? (a(), Y(Hr, {
        key: 4,
        event: Ne.value,
        loading: r(me),
        error: r(we),
        "task-title": r(Ct),
        now: r($t),
        "can-edit": c.value,
        onClose: r(Dt),
        onOpenTask: nt,
        onOpenEntry: P,
        onOpenGraph: x[11] || (x[11] = () => {
          r(Dt)(), Ot("graph");
        }),
        onFollowUp: Z,
        onCopySeq: An
      }, null, 8, ["event", "loading", "error", "task-title", "now", "can-edit", "onClose"])) : j("", !0),
      O.value.open && c.value ? (a(), Y($r, {
        key: 5,
        "initial-kind": O.value.kind,
        "initial-task-id": O.value.taskId,
        tasks: r(v),
        saving: r(jt),
        onClose: x[12] || (x[12] = (G) => O.value.open = !1),
        onSubmit: Yt
      }, null, 8, ["initial-kind", "initial-task-id", "tasks", "saving"])) : j("", !0),
      T.value && c.value ? (a(), Y(dr, {
        key: 6,
        digest: r(et),
        saving: r(jt),
        onClose: x[13] || (x[13] = (G) => T.value = !1),
        onSave: re
      }, null, 8, ["digest", "saving"])) : j("", !0),
      I.value ? (a(), Y(ui, {
        key: 7,
        query: r(ee),
        "onUpdate:query": x[14] || (x[14] = (G) => sn(ee) ? ee.value = G : null),
        "search-mode": r(Kt),
        "onUpdate:searchMode": x[15] || (x[15] = (G) => sn(Kt) ? Kt.value = G : null),
        "matched-tasks": r(Pe),
        "matched-facts": r(ye),
        searching: r(Be),
        "search-error": r(Oe),
        "task-title": r(Ct),
        onOpenEntry: P,
        onOpenTask: nt,
        onClose: x[16] || (x[16] = (G) => I.value = !1)
      }, null, 8, ["query", "search-mode", "matched-tasks", "matched-facts", "searching", "search-error", "task-title"])) : j("", !0),
      A.value ? (a(), i("div", Vu, [
        E(r(L), {
          icon: "tabler:check",
          "aria-hidden": "true"
        }),
        e("span", null, d(A.value), 1)
      ])) : j("", !0)
    ]));
  }
}), Zu = {
  rootComponent: Gu,
  plugins: [Bn]
};
export {
  Zu as mountConfig
};
//# sourceMappingURL=lazy-mount-BT2gMb0Z.js.map
