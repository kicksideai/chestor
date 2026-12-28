import { getCurrentScope as ps, inject as Ft, effectScope as gs, watch as Ce, provide as Rt, getCurrentInstance as nn, defineComponent as Ne, createPropsRestProxy as xl, toRef as xe, ref as Ee, computed as ue, onMounted as rt, openBlock as H, createElementBlock as ee, normalizeClass as Le, unref as V, renderSlot as Te, useSlots as ms, onUnmounted as Sl, createVNode as Oe, withCtx as Ye, reactive as ys, onScopeDispose as Jn, nextTick as Ue, onBeforeMount as Nl, shallowRef as $t, createElementVNode as K, Fragment as Ae, renderList as nt, normalizeStyle as Be, onBeforeUnmount as ko, isMemoSame as Cl, createBlock as Ie, createCommentVNode as ge, toDisplayString as Me, isRef as Pi, toRefs as kl, customRef as Ml, toValue as we, resolveComponent as _s, h as Se, useAttrs as Oi, mergeProps as uo, resolveDynamicComponent as Ct, createTextVNode as jn, markRaw as vn, readonly as Tl, watchEffect as Il, normalizeProps as Dl, withModifiers as It, withKeys as Rn } from "vue";
import { u as Al } from "./wc-runtime-soyJW63L.js";
import { on as Pl, api as rr } from "@wippy-fe/proxy";
import { Icon as qo } from "@iconify/vue";
function yn(e) {
  return ps() ? (Jn(e), !0) : !1;
}
function ct(e) {
  return typeof e == "function" ? e() : V(e);
}
const Ol = typeof window < "u" && typeof document < "u", zl = (e) => typeof e < "u", Rl = Object.prototype.toString, Bl = (e) => Rl.call(e) === "[object Object]", Ll = () => {
};
function Vl(e, t) {
  function n(...o) {
    return new Promise((i, r) => {
      Promise.resolve(e(() => t.apply(this, o), { fn: t, thisArg: this, args: o })).then(i).catch(r);
    });
  }
  return n;
}
const ws = (e) => e();
function Hl(e = ws) {
  const t = Ee(!0);
  function n() {
    t.value = !1;
  }
  function o() {
    t.value = !0;
  }
  const i = (...r) => {
    t.value && e(...r);
  };
  return { isActive: Tl(t), pause: n, resume: o, eventFilter: i };
}
function sr(e, t = !1, n = "Timeout") {
  return new Promise((o, i) => {
    setTimeout(t ? () => i(n) : o, e);
  });
}
function Fl(e, t, n = {}) {
  const {
    eventFilter: o = ws,
    ...i
  } = n;
  return Ce(
    e,
    Vl(
      o,
      t
    ),
    i
  );
}
function Yt(e, t, n = {}) {
  const {
    eventFilter: o,
    ...i
  } = n, { eventFilter: r, pause: s, resume: a, isActive: l } = Hl(o);
  return { stop: Fl(
    e,
    t,
    {
      ...i,
      eventFilter: r
    }
  ), pause: s, resume: a, isActive: l };
}
function Yl(e, t = {}) {
  if (!Pi(e))
    return kl(e);
  const n = Array.isArray(e.value) ? Array.from({ length: e.value.length }) : {};
  for (const o in e.value)
    n[o] = Ml(() => ({
      get() {
        return e.value[o];
      },
      set(i) {
        var r;
        if ((r = ct(t.replaceRef)) != null ? r : !0)
          if (Array.isArray(e.value)) {
            const a = [...e.value];
            a[o] = i, e.value = a;
          } else {
            const a = { ...e.value, [o]: i };
            Object.setPrototypeOf(a, Object.getPrototypeOf(e.value)), e.value = a;
          }
        else
          e.value[o] = i;
      }
    }));
  return n;
}
function ci(e, t = !1) {
  function n(d, { flush: v = "sync", deep: f = !1, timeout: m, throwOnTimeout: y } = {}) {
    let C = null;
    const O = [new Promise((b) => {
      C = Ce(
        e,
        (x) => {
          d(x) !== t && (C?.(), b(x));
        },
        {
          flush: v,
          deep: f,
          immediate: !0
        }
      );
    })];
    return m != null && O.push(
      sr(m, y).then(() => ct(e)).finally(() => C?.())
    ), Promise.race(O);
  }
  function o(d, v) {
    if (!Pi(d))
      return n((x) => x === d, v);
    const { flush: f = "sync", deep: m = !1, timeout: y, throwOnTimeout: C } = v ?? {};
    let E = null;
    const b = [new Promise((x) => {
      E = Ce(
        [e, d],
        ([B, U]) => {
          t !== (B === U) && (E?.(), x(B));
        },
        {
          flush: f,
          deep: m,
          immediate: !0
        }
      );
    })];
    return y != null && b.push(
      sr(y, C).then(() => ct(e)).finally(() => (E?.(), ct(e)))
    ), Promise.race(b);
  }
  function i(d) {
    return n((v) => !!v, d);
  }
  function r(d) {
    return o(null, d);
  }
  function s(d) {
    return o(void 0, d);
  }
  function a(d) {
    return n(Number.isNaN, d);
  }
  function l(d, v) {
    return n((f) => {
      const m = Array.from(f);
      return m.includes(d) || m.includes(ct(d));
    }, v);
  }
  function u(d) {
    return c(1, d);
  }
  function c(d = 1, v) {
    let f = -1;
    return n(() => (f += 1, f >= d), v);
  }
  return Array.isArray(ct(e)) ? {
    toMatch: n,
    toContains: l,
    changed: u,
    changedTimes: c,
    get not() {
      return ci(e, !t);
    }
  } : {
    toMatch: n,
    toBe: o,
    toBeTruthy: i,
    toBeNull: r,
    toBeNaN: a,
    toBeUndefined: s,
    changed: u,
    changedTimes: c,
    get not() {
      return ci(e, !t);
    }
  };
}
function di(e) {
  return ci(e);
}
function Ul(e) {
  var t;
  const n = ct(e);
  return (t = n?.$el) != null ? t : n;
}
const bs = Ol ? window : void 0;
function $s(...e) {
  let t, n, o, i;
  if (typeof e[0] == "string" || Array.isArray(e[0]) ? ([n, o, i] = e, t = bs) : [t, n, o, i] = e, !t)
    return Ll;
  Array.isArray(n) || (n = [n]), Array.isArray(o) || (o = [o]);
  const r = [], s = () => {
    r.forEach((c) => c()), r.length = 0;
  }, a = (c, d, v, f) => (c.addEventListener(d, v, f), () => c.removeEventListener(d, v, f)), l = Ce(
    () => [Ul(t), ct(i)],
    ([c, d]) => {
      if (s(), !c)
        return;
      const v = Bl(d) ? { ...d } : d;
      r.push(
        ...n.flatMap((f) => o.map((m) => a(c, f, m, v)))
      );
    },
    { immediate: !0, flush: "post" }
  ), u = () => {
    l(), s();
  };
  return yn(u), u;
}
function Xl(e) {
  return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function ar(...e) {
  let t, n, o = {};
  e.length === 3 ? (t = e[0], n = e[1], o = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], o = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
  const {
    target: i = bs,
    eventName: r = "keydown",
    passive: s = !1,
    dedupe: a = !1
  } = o, l = Xl(t);
  return $s(i, r, (c) => {
    c.repeat && ct(a) || l(c) && n(c);
  }, s);
}
function Gl(e) {
  return JSON.parse(JSON.stringify(e));
}
function Zo(e, t, n, o = {}) {
  var i, r, s;
  const {
    clone: a = !1,
    passive: l = !1,
    eventName: u,
    deep: c = !1,
    defaultValue: d,
    shouldEmit: v
  } = o, f = nn(), m = n || f?.emit || ((i = f?.$emit) == null ? void 0 : i.bind(f)) || ((s = (r = f?.proxy) == null ? void 0 : r.$emit) == null ? void 0 : s.bind(f?.proxy));
  let y = u;
  t || (t = "modelValue"), y = y || `update:${t.toString()}`;
  const C = (b) => a ? typeof a == "function" ? a(b) : Gl(b) : b, E = () => zl(e[t]) ? C(e[t]) : d, O = (b) => {
    v ? v(b) && m(y, b) : m(y, b);
  };
  if (l) {
    const b = E(), x = Ee(b);
    let B = !1;
    return Ce(
      () => e[t],
      (U) => {
        B || (B = !0, x.value = C(U), Ue(() => B = !1));
      }
    ), Ce(
      x,
      (U) => {
        !B && (U !== e[t] || c) && O(U);
      },
      { deep: c }
    ), x;
  } else
    return ue({
      get() {
        return E();
      },
      set(b) {
        O(b);
      }
    });
}
var ql = { value: () => {
} };
function Mo() {
  for (var e = 0, t = arguments.length, n = {}, o; e < t; ++e) {
    if (!(o = arguments[e] + "") || o in n || /[\s.]/.test(o))
      throw new Error("illegal type: " + o);
    n[o] = [];
  }
  return new eo(n);
}
function eo(e) {
  this._ = e;
}
function Zl(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var o = "", i = n.indexOf(".");
    if (i >= 0 && (o = n.slice(i + 1), n = n.slice(0, i)), n && !t.hasOwnProperty(n))
      throw new Error("unknown type: " + n);
    return { type: n, name: o };
  });
}
eo.prototype = Mo.prototype = {
  constructor: eo,
  on: function(e, t) {
    var n = this._, o = Zl(e + "", n), i, r = -1, s = o.length;
    if (arguments.length < 2) {
      for (; ++r < s; )
        if ((i = (e = o[r]).type) && (i = Kl(n[i], e.name)))
          return i;
      return;
    }
    if (t != null && typeof t != "function")
      throw new Error("invalid callback: " + t);
    for (; ++r < s; )
      if (i = (e = o[r]).type)
        n[i] = lr(n[i], e.name, t);
      else if (t == null)
        for (i in n)
          n[i] = lr(n[i], e.name, null);
    return this;
  },
  copy: function() {
    var e = {}, t = this._;
    for (var n in t)
      e[n] = t[n].slice();
    return new eo(e);
  },
  call: function(e, t) {
    if ((i = arguments.length - 2) > 0)
      for (var n = new Array(i), o = 0, i, r; o < i; ++o)
        n[o] = arguments[o + 2];
    if (!this._.hasOwnProperty(e))
      throw new Error("unknown type: " + e);
    for (r = this._[e], o = 0, i = r.length; o < i; ++o)
      r[o].value.apply(t, n);
  },
  apply: function(e, t, n) {
    if (!this._.hasOwnProperty(e))
      throw new Error("unknown type: " + e);
    for (var o = this._[e], i = 0, r = o.length; i < r; ++i)
      o[i].value.apply(t, n);
  }
};
function Kl(e, t) {
  for (var n = 0, o = e.length, i; n < o; ++n)
    if ((i = e[n]).name === t)
      return i.value;
}
function lr(e, t, n) {
  for (var o = 0, i = e.length; o < i; ++o)
    if (e[o].name === t) {
      e[o] = ql, e = e.slice(0, o).concat(e.slice(o + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
var fi = "http://www.w3.org/1999/xhtml";
const ur = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: fi,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function To(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), ur.hasOwnProperty(t) ? { space: ur[t], local: e } : e;
}
function Wl(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === fi && t.documentElement.namespaceURI === fi ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function Ql(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function Es(e) {
  var t = To(e);
  return (t.local ? Ql : Wl)(t);
}
function Jl() {
}
function zi(e) {
  return e == null ? Jl : function() {
    return this.querySelector(e);
  };
}
function jl(e) {
  typeof e != "function" && (e = zi(e));
  for (var t = this._groups, n = t.length, o = new Array(n), i = 0; i < n; ++i)
    for (var r = t[i], s = r.length, a = o[i] = new Array(s), l, u, c = 0; c < s; ++c)
      (l = r[c]) && (u = e.call(l, l.__data__, c, r)) && ("__data__" in l && (u.__data__ = l.__data__), a[c] = u);
  return new Xe(o, this._parents);
}
function eu(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function tu() {
  return [];
}
function xs(e) {
  return e == null ? tu : function() {
    return this.querySelectorAll(e);
  };
}
function nu(e) {
  return function() {
    return eu(e.apply(this, arguments));
  };
}
function ou(e) {
  typeof e == "function" ? e = nu(e) : e = xs(e);
  for (var t = this._groups, n = t.length, o = [], i = [], r = 0; r < n; ++r)
    for (var s = t[r], a = s.length, l, u = 0; u < a; ++u)
      (l = s[u]) && (o.push(e.call(l, l.__data__, u, s)), i.push(l));
  return new Xe(o, i);
}
function Ss(e) {
  return function() {
    return this.matches(e);
  };
}
function Ns(e) {
  return function(t) {
    return t.matches(e);
  };
}
var iu = Array.prototype.find;
function ru(e) {
  return function() {
    return iu.call(this.children, e);
  };
}
function su() {
  return this.firstElementChild;
}
function au(e) {
  return this.select(e == null ? su : ru(typeof e == "function" ? e : Ns(e)));
}
var lu = Array.prototype.filter;
function uu() {
  return Array.from(this.children);
}
function cu(e) {
  return function() {
    return lu.call(this.children, e);
  };
}
function du(e) {
  return this.selectAll(e == null ? uu : cu(typeof e == "function" ? e : Ns(e)));
}
function fu(e) {
  typeof e != "function" && (e = Ss(e));
  for (var t = this._groups, n = t.length, o = new Array(n), i = 0; i < n; ++i)
    for (var r = t[i], s = r.length, a = o[i] = [], l, u = 0; u < s; ++u)
      (l = r[u]) && e.call(l, l.__data__, u, r) && a.push(l);
  return new Xe(o, this._parents);
}
function Cs(e) {
  return new Array(e.length);
}
function hu() {
  return new Xe(this._enter || this._groups.map(Cs), this._parents);
}
function co(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
co.prototype = {
  constructor: co,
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
function vu(e) {
  return function() {
    return e;
  };
}
function pu(e, t, n, o, i, r) {
  for (var s = 0, a, l = t.length, u = r.length; s < u; ++s)
    (a = t[s]) ? (a.__data__ = r[s], o[s] = a) : n[s] = new co(e, r[s]);
  for (; s < l; ++s)
    (a = t[s]) && (i[s] = a);
}
function gu(e, t, n, o, i, r, s) {
  var a, l, u = /* @__PURE__ */ new Map(), c = t.length, d = r.length, v = new Array(c), f;
  for (a = 0; a < c; ++a)
    (l = t[a]) && (v[a] = f = s.call(l, l.__data__, a, t) + "", u.has(f) ? i[a] = l : u.set(f, l));
  for (a = 0; a < d; ++a)
    f = s.call(e, r[a], a, r) + "", (l = u.get(f)) ? (o[a] = l, l.__data__ = r[a], u.delete(f)) : n[a] = new co(e, r[a]);
  for (a = 0; a < c; ++a)
    (l = t[a]) && u.get(v[a]) === l && (i[a] = l);
}
function mu(e) {
  return e.__data__;
}
function yu(e, t) {
  if (!arguments.length)
    return Array.from(this, mu);
  var n = t ? gu : pu, o = this._parents, i = this._groups;
  typeof e != "function" && (e = vu(e));
  for (var r = i.length, s = new Array(r), a = new Array(r), l = new Array(r), u = 0; u < r; ++u) {
    var c = o[u], d = i[u], v = d.length, f = _u(e.call(c, c && c.__data__, u, o)), m = f.length, y = a[u] = new Array(m), C = s[u] = new Array(m), E = l[u] = new Array(v);
    n(c, d, y, C, E, f, t);
    for (var O = 0, b = 0, x, B; O < m; ++O)
      if (x = y[O]) {
        for (O >= b && (b = O + 1); !(B = C[b]) && ++b < m; )
          ;
        x._next = B || null;
      }
  }
  return s = new Xe(s, o), s._enter = a, s._exit = l, s;
}
function _u(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function wu() {
  return new Xe(this._exit || this._groups.map(Cs), this._parents);
}
function bu(e, t, n) {
  var o = this.enter(), i = this, r = this.exit();
  return typeof e == "function" ? (o = e(o), o && (o = o.selection())) : o = o.append(e + ""), t != null && (i = t(i), i && (i = i.selection())), n == null ? r.remove() : n(r), o && i ? o.merge(i).order() : i;
}
function $u(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, o = t._groups, i = n.length, r = o.length, s = Math.min(i, r), a = new Array(i), l = 0; l < s; ++l)
    for (var u = n[l], c = o[l], d = u.length, v = a[l] = new Array(d), f, m = 0; m < d; ++m)
      (f = u[m] || c[m]) && (v[m] = f);
  for (; l < i; ++l)
    a[l] = n[l];
  return new Xe(a, this._parents);
}
function Eu() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var o = e[t], i = o.length - 1, r = o[i], s; --i >= 0; )
      (s = o[i]) && (r && s.compareDocumentPosition(r) ^ 4 && r.parentNode.insertBefore(s, r), r = s);
  return this;
}
function xu(e) {
  e || (e = Su);
  function t(d, v) {
    return d && v ? e(d.__data__, v.__data__) : !d - !v;
  }
  for (var n = this._groups, o = n.length, i = new Array(o), r = 0; r < o; ++r) {
    for (var s = n[r], a = s.length, l = i[r] = new Array(a), u, c = 0; c < a; ++c)
      (u = s[c]) && (l[c] = u);
    l.sort(t);
  }
  return new Xe(i, this._parents).order();
}
function Su(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function Nu() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function Cu() {
  return Array.from(this);
}
function ku() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var o = e[t], i = 0, r = o.length; i < r; ++i) {
      var s = o[i];
      if (s)
        return s;
    }
  return null;
}
function Mu() {
  let e = 0;
  for (const t of this)
    ++e;
  return e;
}
function Tu() {
  return !this.node();
}
function Iu(e) {
  for (var t = this._groups, n = 0, o = t.length; n < o; ++n)
    for (var i = t[n], r = 0, s = i.length, a; r < s; ++r)
      (a = i[r]) && e.call(a, a.__data__, r, i);
  return this;
}
function Du(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function Au(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function Pu(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function Ou(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function zu(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function Ru(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function Bu(e, t) {
  var n = To(e);
  if (arguments.length < 2) {
    var o = this.node();
    return n.local ? o.getAttributeNS(n.space, n.local) : o.getAttribute(n);
  }
  return this.each((t == null ? n.local ? Au : Du : typeof t == "function" ? n.local ? Ru : zu : n.local ? Ou : Pu)(n, t));
}
function ks(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function Lu(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function Vu(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function Hu(e, t, n) {
  return function() {
    var o = t.apply(this, arguments);
    o == null ? this.style.removeProperty(e) : this.style.setProperty(e, o, n);
  };
}
function Fu(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? Lu : typeof t == "function" ? Hu : Vu)(e, t, n ?? "")) : Kt(this.node(), e);
}
function Kt(e, t) {
  return e.style.getPropertyValue(t) || ks(e).getComputedStyle(e, null).getPropertyValue(t);
}
function Yu(e) {
  return function() {
    delete this[e];
  };
}
function Uu(e, t) {
  return function() {
    this[e] = t;
  };
}
function Xu(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function Gu(e, t) {
  return arguments.length > 1 ? this.each((t == null ? Yu : typeof t == "function" ? Xu : Uu)(e, t)) : this.node()[e];
}
function Ms(e) {
  return e.trim().split(/^|\s+/);
}
function Ri(e) {
  return e.classList || new Ts(e);
}
function Ts(e) {
  this._node = e, this._names = Ms(e.getAttribute("class") || "");
}
Ts.prototype = {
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
function Is(e, t) {
  for (var n = Ri(e), o = -1, i = t.length; ++o < i; )
    n.add(t[o]);
}
function Ds(e, t) {
  for (var n = Ri(e), o = -1, i = t.length; ++o < i; )
    n.remove(t[o]);
}
function qu(e) {
  return function() {
    Is(this, e);
  };
}
function Zu(e) {
  return function() {
    Ds(this, e);
  };
}
function Ku(e, t) {
  return function() {
    (t.apply(this, arguments) ? Is : Ds)(this, e);
  };
}
function Wu(e, t) {
  var n = Ms(e + "");
  if (arguments.length < 2) {
    for (var o = Ri(this.node()), i = -1, r = n.length; ++i < r; )
      if (!o.contains(n[i]))
        return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? Ku : t ? qu : Zu)(n, t));
}
function Qu() {
  this.textContent = "";
}
function Ju(e) {
  return function() {
    this.textContent = e;
  };
}
function ju(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function ec(e) {
  return arguments.length ? this.each(e == null ? Qu : (typeof e == "function" ? ju : Ju)(e)) : this.node().textContent;
}
function tc() {
  this.innerHTML = "";
}
function nc(e) {
  return function() {
    this.innerHTML = e;
  };
}
function oc(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function ic(e) {
  return arguments.length ? this.each(e == null ? tc : (typeof e == "function" ? oc : nc)(e)) : this.node().innerHTML;
}
function rc() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function sc() {
  return this.each(rc);
}
function ac() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function lc() {
  return this.each(ac);
}
function uc(e) {
  var t = typeof e == "function" ? e : Es(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function cc() {
  return null;
}
function dc(e, t) {
  var n = typeof e == "function" ? e : Es(e), o = t == null ? cc : typeof t == "function" ? t : zi(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), o.apply(this, arguments) || null);
  });
}
function fc() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function hc() {
  return this.each(fc);
}
function vc() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function pc() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function gc(e) {
  return this.select(e ? pc : vc);
}
function mc(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function yc(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function _c(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", o = t.indexOf(".");
    return o >= 0 && (n = t.slice(o + 1), t = t.slice(0, o)), { type: t, name: n };
  });
}
function wc(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, o = -1, i = t.length, r; n < i; ++n)
        r = t[n], (!e.type || r.type === e.type) && r.name === e.name ? this.removeEventListener(r.type, r.listener, r.options) : t[++o] = r;
      ++o ? t.length = o : delete this.__on;
    }
  };
}
function bc(e, t, n) {
  return function() {
    var o = this.__on, i, r = yc(t);
    if (o) {
      for (var s = 0, a = o.length; s < a; ++s)
        if ((i = o[s]).type === e.type && i.name === e.name) {
          this.removeEventListener(i.type, i.listener, i.options), this.addEventListener(i.type, i.listener = r, i.options = n), i.value = t;
          return;
        }
    }
    this.addEventListener(e.type, r, n), i = { type: e.type, name: e.name, value: t, listener: r, options: n }, o ? o.push(i) : this.__on = [i];
  };
}
function $c(e, t, n) {
  var o = _c(e + ""), i, r = o.length, s;
  if (arguments.length < 2) {
    var a = this.node().__on;
    if (a) {
      for (var l = 0, u = a.length, c; l < u; ++l)
        for (i = 0, c = a[l]; i < r; ++i)
          if ((s = o[i]).type === c.type && s.name === c.name)
            return c.value;
    }
    return;
  }
  for (a = t ? bc : wc, i = 0; i < r; ++i)
    this.each(a(o[i], t, n));
  return this;
}
function As(e, t, n) {
  var o = ks(e), i = o.CustomEvent;
  typeof i == "function" ? i = new i(t, n) : (i = o.document.createEvent("Event"), n ? (i.initEvent(t, n.bubbles, n.cancelable), i.detail = n.detail) : i.initEvent(t, !1, !1)), e.dispatchEvent(i);
}
function Ec(e, t) {
  return function() {
    return As(this, e, t);
  };
}
function xc(e, t) {
  return function() {
    return As(this, e, t.apply(this, arguments));
  };
}
function Sc(e, t) {
  return this.each((typeof t == "function" ? xc : Ec)(e, t));
}
function* Nc() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var o = e[t], i = 0, r = o.length, s; i < r; ++i)
      (s = o[i]) && (yield s);
}
var Ps = [null];
function Xe(e, t) {
  this._groups = e, this._parents = t;
}
function In() {
  return new Xe([[document.documentElement]], Ps);
}
function Cc() {
  return this;
}
Xe.prototype = In.prototype = {
  constructor: Xe,
  select: jl,
  selectAll: ou,
  selectChild: au,
  selectChildren: du,
  filter: fu,
  data: yu,
  enter: hu,
  exit: wu,
  join: bu,
  merge: $u,
  selection: Cc,
  order: Eu,
  sort: xu,
  call: Nu,
  nodes: Cu,
  node: ku,
  size: Mu,
  empty: Tu,
  each: Iu,
  attr: Bu,
  style: Fu,
  property: Gu,
  classed: Wu,
  text: ec,
  html: ic,
  raise: sc,
  lower: lc,
  append: uc,
  insert: dc,
  remove: hc,
  clone: gc,
  datum: mc,
  on: $c,
  dispatch: Sc,
  [Symbol.iterator]: Nc
};
function Ze(e) {
  return typeof e == "string" ? new Xe([[document.querySelector(e)]], [document.documentElement]) : new Xe([[e]], Ps);
}
function kc(e) {
  let t;
  for (; t = e.sourceEvent; )
    e = t;
  return e;
}
function je(e, t) {
  if (e = kc(e), t === void 0 && (t = e.currentTarget), t) {
    var n = t.ownerSVGElement || t;
    if (n.createSVGPoint) {
      var o = n.createSVGPoint();
      return o.x = e.clientX, o.y = e.clientY, o = o.matrixTransform(t.getScreenCTM().inverse()), [o.x, o.y];
    }
    if (t.getBoundingClientRect) {
      var i = t.getBoundingClientRect();
      return [e.clientX - i.left - t.clientLeft, e.clientY - i.top - t.clientTop];
    }
  }
  return [e.pageX, e.pageY];
}
const Mc = { passive: !1 }, _n = { capture: !0, passive: !1 };
function Ko(e) {
  e.stopImmediatePropagation();
}
function Xt(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function Os(e) {
  var t = e.document.documentElement, n = Ze(e).on("dragstart.drag", Xt, _n);
  "onselectstart" in t ? n.on("selectstart.drag", Xt, _n) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function zs(e, t) {
  var n = e.document.documentElement, o = Ze(e).on("dragstart.drag", null);
  t && (o.on("click.drag", Xt, _n), setTimeout(function() {
    o.on("click.drag", null);
  }, 0)), "onselectstart" in n ? o.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
const Bn = (e) => () => e;
function hi(e, {
  sourceEvent: t,
  subject: n,
  target: o,
  identifier: i,
  active: r,
  x: s,
  y: a,
  dx: l,
  dy: u,
  dispatch: c
}) {
  Object.defineProperties(this, {
    type: { value: e, enumerable: !0, configurable: !0 },
    sourceEvent: { value: t, enumerable: !0, configurable: !0 },
    subject: { value: n, enumerable: !0, configurable: !0 },
    target: { value: o, enumerable: !0, configurable: !0 },
    identifier: { value: i, enumerable: !0, configurable: !0 },
    active: { value: r, enumerable: !0, configurable: !0 },
    x: { value: s, enumerable: !0, configurable: !0 },
    y: { value: a, enumerable: !0, configurable: !0 },
    dx: { value: l, enumerable: !0, configurable: !0 },
    dy: { value: u, enumerable: !0, configurable: !0 },
    _: { value: c }
  });
}
hi.prototype.on = function() {
  var e = this._.on.apply(this._, arguments);
  return e === this._ ? this : e;
};
function Tc(e) {
  return !e.ctrlKey && !e.button;
}
function Ic() {
  return this.parentNode;
}
function Dc(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function Ac() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function Pc() {
  var e = Tc, t = Ic, n = Dc, o = Ac, i = {}, r = Mo("start", "drag", "end"), s = 0, a, l, u, c, d = 0;
  function v(x) {
    x.on("mousedown.drag", f).filter(o).on("touchstart.drag", C).on("touchmove.drag", E, Mc).on("touchend.drag touchcancel.drag", O).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function f(x, B) {
    if (!(c || !e.call(this, x, B))) {
      var U = b(this, t.call(this, x, B), x, B, "mouse");
      U && (Ze(x.view).on("mousemove.drag", m, _n).on("mouseup.drag", y, _n), Os(x.view), Ko(x), u = !1, a = x.clientX, l = x.clientY, U("start", x));
    }
  }
  function m(x) {
    if (Xt(x), !u) {
      var B = x.clientX - a, U = x.clientY - l;
      u = B * B + U * U > d;
    }
    i.mouse("drag", x);
  }
  function y(x) {
    Ze(x.view).on("mousemove.drag mouseup.drag", null), zs(x.view, u), Xt(x), i.mouse("end", x);
  }
  function C(x, B) {
    if (e.call(this, x, B)) {
      var U = x.changedTouches, F = t.call(this, x, B), X = U.length, ie, Y;
      for (ie = 0; ie < X; ++ie)
        (Y = b(this, F, x, B, U[ie].identifier, U[ie])) && (Ko(x), Y("start", x, U[ie]));
    }
  }
  function E(x) {
    var B = x.changedTouches, U = B.length, F, X;
    for (F = 0; F < U; ++F)
      (X = i[B[F].identifier]) && (Xt(x), X("drag", x, B[F]));
  }
  function O(x) {
    var B = x.changedTouches, U = B.length, F, X;
    for (c && clearTimeout(c), c = setTimeout(function() {
      c = null;
    }, 500), F = 0; F < U; ++F)
      (X = i[B[F].identifier]) && (Ko(x), X("end", x, B[F]));
  }
  function b(x, B, U, F, X, ie) {
    var Y = r.copy(), G = je(ie || U, B), I, oe, h;
    if ((h = n.call(x, new hi("beforestart", {
      sourceEvent: U,
      target: v,
      identifier: X,
      active: s,
      x: G[0],
      y: G[1],
      dx: 0,
      dy: 0,
      dispatch: Y
    }), F)) != null)
      return I = h.x - G[0] || 0, oe = h.y - G[1] || 0, function k(p, P, M) {
        var z = G, A;
        switch (p) {
          case "start":
            i[X] = k, A = s++;
            break;
          case "end":
            delete i[X], --s;
          case "drag":
            G = je(M || P, B), A = s;
            break;
        }
        Y.call(
          p,
          x,
          new hi(p, {
            sourceEvent: P,
            subject: h,
            target: v,
            identifier: X,
            active: A,
            x: G[0] + I,
            y: G[1] + oe,
            dx: G[0] - z[0],
            dy: G[1] - z[1],
            dispatch: Y
          }),
          F
        );
      };
  }
  return v.filter = function(x) {
    return arguments.length ? (e = typeof x == "function" ? x : Bn(!!x), v) : e;
  }, v.container = function(x) {
    return arguments.length ? (t = typeof x == "function" ? x : Bn(x), v) : t;
  }, v.subject = function(x) {
    return arguments.length ? (n = typeof x == "function" ? x : Bn(x), v) : n;
  }, v.touchable = function(x) {
    return arguments.length ? (o = typeof x == "function" ? x : Bn(!!x), v) : o;
  }, v.on = function() {
    var x = r.on.apply(r, arguments);
    return x === r ? v : x;
  }, v.clickDistance = function(x) {
    return arguments.length ? (d = (x = +x) * x, v) : Math.sqrt(d);
  }, v;
}
function Bi(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function Rs(e, t) {
  var n = Object.create(e.prototype);
  for (var o in t)
    n[o] = t[o];
  return n;
}
function Dn() {
}
var wn = 0.7, fo = 1 / wn, Gt = "\\s*([+-]?\\d+)\\s*", bn = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", ot = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", Oc = /^#([0-9a-f]{3,8})$/, zc = new RegExp(`^rgb\\(${Gt},${Gt},${Gt}\\)$`), Rc = new RegExp(`^rgb\\(${ot},${ot},${ot}\\)$`), Bc = new RegExp(`^rgba\\(${Gt},${Gt},${Gt},${bn}\\)$`), Lc = new RegExp(`^rgba\\(${ot},${ot},${ot},${bn}\\)$`), Vc = new RegExp(`^hsl\\(${bn},${ot},${ot}\\)$`), Hc = new RegExp(`^hsla\\(${bn},${ot},${ot},${bn}\\)$`), cr = {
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
Bi(Dn, Bt, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: dr,
  // Deprecated! Use color.formatHex.
  formatHex: dr,
  formatHex8: Fc,
  formatHsl: Yc,
  formatRgb: fr,
  toString: fr
});
function dr() {
  return this.rgb().formatHex();
}
function Fc() {
  return this.rgb().formatHex8();
}
function Yc() {
  return Bs(this).formatHsl();
}
function fr() {
  return this.rgb().formatRgb();
}
function Bt(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = Oc.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? hr(t) : n === 3 ? new He(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Ln(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Ln(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = zc.exec(e)) ? new He(t[1], t[2], t[3], 1) : (t = Rc.exec(e)) ? new He(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = Bc.exec(e)) ? Ln(t[1], t[2], t[3], t[4]) : (t = Lc.exec(e)) ? Ln(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = Vc.exec(e)) ? gr(t[1], t[2] / 100, t[3] / 100, 1) : (t = Hc.exec(e)) ? gr(t[1], t[2] / 100, t[3] / 100, t[4]) : cr.hasOwnProperty(e) ? hr(cr[e]) : e === "transparent" ? new He(NaN, NaN, NaN, 0) : null;
}
function hr(e) {
  return new He(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Ln(e, t, n, o) {
  return o <= 0 && (e = t = n = NaN), new He(e, t, n, o);
}
function Uc(e) {
  return e instanceof Dn || (e = Bt(e)), e ? (e = e.rgb(), new He(e.r, e.g, e.b, e.opacity)) : new He();
}
function vi(e, t, n, o) {
  return arguments.length === 1 ? Uc(e) : new He(e, t, n, o ?? 1);
}
function He(e, t, n, o) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +o;
}
Bi(He, vi, Rs(Dn, {
  brighter(e) {
    return e = e == null ? fo : Math.pow(fo, e), new He(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? wn : Math.pow(wn, e), new He(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new He(Pt(this.r), Pt(this.g), Pt(this.b), ho(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: vr,
  // Deprecated! Use color.formatHex.
  formatHex: vr,
  formatHex8: Xc,
  formatRgb: pr,
  toString: pr
}));
function vr() {
  return `#${Dt(this.r)}${Dt(this.g)}${Dt(this.b)}`;
}
function Xc() {
  return `#${Dt(this.r)}${Dt(this.g)}${Dt(this.b)}${Dt((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function pr() {
  const e = ho(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${Pt(this.r)}, ${Pt(this.g)}, ${Pt(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function ho(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function Pt(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function Dt(e) {
  return e = Pt(e), (e < 16 ? "0" : "") + e.toString(16);
}
function gr(e, t, n, o) {
  return o <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new Ke(e, t, n, o);
}
function Bs(e) {
  if (e instanceof Ke)
    return new Ke(e.h, e.s, e.l, e.opacity);
  if (e instanceof Dn || (e = Bt(e)), !e)
    return new Ke();
  if (e instanceof Ke)
    return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, o = e.b / 255, i = Math.min(t, n, o), r = Math.max(t, n, o), s = NaN, a = r - i, l = (r + i) / 2;
  return a ? (t === r ? s = (n - o) / a + (n < o) * 6 : n === r ? s = (o - t) / a + 2 : s = (t - n) / a + 4, a /= l < 0.5 ? r + i : 2 - r - i, s *= 60) : a = l > 0 && l < 1 ? 0 : s, new Ke(s, a, l, e.opacity);
}
function Gc(e, t, n, o) {
  return arguments.length === 1 ? Bs(e) : new Ke(e, t, n, o ?? 1);
}
function Ke(e, t, n, o) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +o;
}
Bi(Ke, Gc, Rs(Dn, {
  brighter(e) {
    return e = e == null ? fo : Math.pow(fo, e), new Ke(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? wn : Math.pow(wn, e), new Ke(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, o = n + (n < 0.5 ? n : 1 - n) * t, i = 2 * n - o;
    return new He(
      Wo(e >= 240 ? e - 240 : e + 120, i, o),
      Wo(e, i, o),
      Wo(e < 120 ? e + 240 : e - 120, i, o),
      this.opacity
    );
  },
  clamp() {
    return new Ke(mr(this.h), Vn(this.s), Vn(this.l), ho(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = ho(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${mr(this.h)}, ${Vn(this.s) * 100}%, ${Vn(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function mr(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function Vn(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Wo(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const Li = (e) => () => e;
function qc(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function Zc(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(o) {
    return Math.pow(e + o * t, n);
  };
}
function Kc(e) {
  return (e = +e) == 1 ? Ls : function(t, n) {
    return n - t ? Zc(t, n, e) : Li(isNaN(t) ? n : t);
  };
}
function Ls(e, t) {
  var n = t - e;
  return n ? qc(e, n) : Li(isNaN(e) ? t : e);
}
const vo = (function e(t) {
  var n = Kc(t);
  function o(i, r) {
    var s = n((i = vi(i)).r, (r = vi(r)).r), a = n(i.g, r.g), l = n(i.b, r.b), u = Ls(i.opacity, r.opacity);
    return function(c) {
      return i.r = s(c), i.g = a(c), i.b = l(c), i.opacity = u(c), i + "";
    };
  }
  return o.gamma = e, o;
})(1);
function Wc(e, t) {
  t || (t = []);
  var n = e ? Math.min(t.length, e.length) : 0, o = t.slice(), i;
  return function(r) {
    for (i = 0; i < n; ++i)
      o[i] = e[i] * (1 - r) + t[i] * r;
    return o;
  };
}
function Qc(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function Jc(e, t) {
  var n = t ? t.length : 0, o = e ? Math.min(n, e.length) : 0, i = new Array(o), r = new Array(n), s;
  for (s = 0; s < o; ++s)
    i[s] = pn(e[s], t[s]);
  for (; s < n; ++s)
    r[s] = t[s];
  return function(a) {
    for (s = 0; s < o; ++s)
      r[s] = i[s](a);
    return r;
  };
}
function jc(e, t) {
  var n = /* @__PURE__ */ new Date();
  return e = +e, t = +t, function(o) {
    return n.setTime(e * (1 - o) + t * o), n;
  };
}
function et(e, t) {
  return e = +e, t = +t, function(n) {
    return e * (1 - n) + t * n;
  };
}
function ed(e, t) {
  var n = {}, o = {}, i;
  (e === null || typeof e != "object") && (e = {}), (t === null || typeof t != "object") && (t = {});
  for (i in t)
    i in e ? n[i] = pn(e[i], t[i]) : o[i] = t[i];
  return function(r) {
    for (i in n)
      o[i] = n[i](r);
    return o;
  };
}
var pi = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Qo = new RegExp(pi.source, "g");
function td(e) {
  return function() {
    return e;
  };
}
function nd(e) {
  return function(t) {
    return e(t) + "";
  };
}
function Vs(e, t) {
  var n = pi.lastIndex = Qo.lastIndex = 0, o, i, r, s = -1, a = [], l = [];
  for (e = e + "", t = t + ""; (o = pi.exec(e)) && (i = Qo.exec(t)); )
    (r = i.index) > n && (r = t.slice(n, r), a[s] ? a[s] += r : a[++s] = r), (o = o[0]) === (i = i[0]) ? a[s] ? a[s] += i : a[++s] = i : (a[++s] = null, l.push({ i: s, x: et(o, i) })), n = Qo.lastIndex;
  return n < t.length && (r = t.slice(n), a[s] ? a[s] += r : a[++s] = r), a.length < 2 ? l[0] ? nd(l[0].x) : td(t) : (t = l.length, function(u) {
    for (var c = 0, d; c < t; ++c)
      a[(d = l[c]).i] = d.x(u);
    return a.join("");
  });
}
function pn(e, t) {
  var n = typeof t, o;
  return t == null || n === "boolean" ? Li(t) : (n === "number" ? et : n === "string" ? (o = Bt(t)) ? (t = o, vo) : Vs : t instanceof Bt ? vo : t instanceof Date ? jc : Qc(t) ? Wc : Array.isArray(t) ? Jc : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? ed : et)(e, t);
}
var yr = 180 / Math.PI, gi = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function Hs(e, t, n, o, i, r) {
  var s, a, l;
  return (s = Math.sqrt(e * e + t * t)) && (e /= s, t /= s), (l = e * n + t * o) && (n -= e * l, o -= t * l), (a = Math.sqrt(n * n + o * o)) && (n /= a, o /= a, l /= a), e * o < t * n && (e = -e, t = -t, l = -l, s = -s), {
    translateX: i,
    translateY: r,
    rotate: Math.atan2(t, e) * yr,
    skewX: Math.atan(l) * yr,
    scaleX: s,
    scaleY: a
  };
}
var Hn;
function od(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? gi : Hs(t.a, t.b, t.c, t.d, t.e, t.f);
}
function id(e) {
  return e == null || (Hn || (Hn = document.createElementNS("http://www.w3.org/2000/svg", "g")), Hn.setAttribute("transform", e), !(e = Hn.transform.baseVal.consolidate())) ? gi : (e = e.matrix, Hs(e.a, e.b, e.c, e.d, e.e, e.f));
}
function Fs(e, t, n, o) {
  function i(u) {
    return u.length ? u.pop() + " " : "";
  }
  function r(u, c, d, v, f, m) {
    if (u !== d || c !== v) {
      var y = f.push("translate(", null, t, null, n);
      m.push({ i: y - 4, x: et(u, d) }, { i: y - 2, x: et(c, v) });
    } else (d || v) && f.push("translate(" + d + t + v + n);
  }
  function s(u, c, d, v) {
    u !== c ? (u - c > 180 ? c += 360 : c - u > 180 && (u += 360), v.push({ i: d.push(i(d) + "rotate(", null, o) - 2, x: et(u, c) })) : c && d.push(i(d) + "rotate(" + c + o);
  }
  function a(u, c, d, v) {
    u !== c ? v.push({ i: d.push(i(d) + "skewX(", null, o) - 2, x: et(u, c) }) : c && d.push(i(d) + "skewX(" + c + o);
  }
  function l(u, c, d, v, f, m) {
    if (u !== d || c !== v) {
      var y = f.push(i(f) + "scale(", null, ",", null, ")");
      m.push({ i: y - 4, x: et(u, d) }, { i: y - 2, x: et(c, v) });
    } else (d !== 1 || v !== 1) && f.push(i(f) + "scale(" + d + "," + v + ")");
  }
  return function(u, c) {
    var d = [], v = [];
    return u = e(u), c = e(c), r(u.translateX, u.translateY, c.translateX, c.translateY, d, v), s(u.rotate, c.rotate, d, v), a(u.skewX, c.skewX, d, v), l(u.scaleX, u.scaleY, c.scaleX, c.scaleY, d, v), u = c = null, function(f) {
      for (var m = -1, y = v.length, C; ++m < y; )
        d[(C = v[m]).i] = C.x(f);
      return d.join("");
    };
  };
}
var rd = Fs(od, "px, ", "px)", "deg)"), sd = Fs(id, ", ", ")", ")"), ad = 1e-12;
function _r(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function ld(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function ud(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
const to = (function e(t, n, o) {
  function i(r, s) {
    var a = r[0], l = r[1], u = r[2], c = s[0], d = s[1], v = s[2], f = c - a, m = d - l, y = f * f + m * m, C, E;
    if (y < ad)
      E = Math.log(v / u) / t, C = function(F) {
        return [
          a + F * f,
          l + F * m,
          u * Math.exp(t * F * E)
        ];
      };
    else {
      var O = Math.sqrt(y), b = (v * v - u * u + o * y) / (2 * u * n * O), x = (v * v - u * u - o * y) / (2 * v * n * O), B = Math.log(Math.sqrt(b * b + 1) - b), U = Math.log(Math.sqrt(x * x + 1) - x);
      E = (U - B) / t, C = function(F) {
        var X = F * E, ie = _r(B), Y = u / (n * O) * (ie * ud(t * X + B) - ld(B));
        return [
          a + Y * f,
          l + Y * m,
          u * ie / _r(t * X + B)
        ];
      };
    }
    return C.duration = E * 1e3 * t / Math.SQRT2, C;
  }
  return i.rho = function(r) {
    var s = Math.max(1e-3, +r), a = s * s, l = a * a;
    return e(s, a, l);
  }, i;
})(Math.SQRT2, 2, 4);
var Wt = 0, un = 0, rn = 0, Ys = 1e3, po, cn, go = 0, Lt = 0, Io = 0, $n = typeof performance == "object" && performance.now ? performance : Date, Us = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function Vi() {
  return Lt || (Us(cd), Lt = $n.now() + Io);
}
function cd() {
  Lt = 0;
}
function mo() {
  this._call = this._time = this._next = null;
}
mo.prototype = Xs.prototype = {
  constructor: mo,
  restart: function(e, t, n) {
    if (typeof e != "function")
      throw new TypeError("callback is not a function");
    n = (n == null ? Vi() : +n) + (t == null ? 0 : +t), !this._next && cn !== this && (cn ? cn._next = this : po = this, cn = this), this._call = e, this._time = n, mi();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, mi());
  }
};
function Xs(e, t, n) {
  var o = new mo();
  return o.restart(e, t, n), o;
}
function dd() {
  Vi(), ++Wt;
  for (var e = po, t; e; )
    (t = Lt - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --Wt;
}
function wr() {
  Lt = (go = $n.now()) + Io, Wt = un = 0;
  try {
    dd();
  } finally {
    Wt = 0, hd(), Lt = 0;
  }
}
function fd() {
  var e = $n.now(), t = e - go;
  t > Ys && (Io -= t, go = e);
}
function hd() {
  for (var e, t = po, n, o = 1 / 0; t; )
    t._call ? (o > t._time && (o = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : po = n);
  cn = e, mi(o);
}
function mi(e) {
  if (!Wt) {
    un && (un = clearTimeout(un));
    var t = e - Lt;
    t > 24 ? (e < 1 / 0 && (un = setTimeout(wr, e - $n.now() - Io)), rn && (rn = clearInterval(rn))) : (rn || (go = $n.now(), rn = setInterval(fd, Ys)), Wt = 1, Us(wr));
  }
}
function br(e, t, n) {
  var o = new mo();
  return t = t == null ? 0 : +t, o.restart((i) => {
    o.stop(), e(i + t);
  }, t, n), o;
}
var vd = Mo("start", "end", "cancel", "interrupt"), pd = [], Gs = 0, $r = 1, yi = 2, no = 3, Er = 4, _i = 5, oo = 6;
function Do(e, t, n, o, i, r) {
  var s = e.__transition;
  if (!s)
    e.__transition = {};
  else if (n in s)
    return;
  gd(e, n, {
    name: t,
    index: o,
    // For context during callback.
    group: i,
    // For context during callback.
    on: vd,
    tween: pd,
    time: r.time,
    delay: r.delay,
    duration: r.duration,
    ease: r.ease,
    timer: null,
    state: Gs
  });
}
function Hi(e, t) {
  var n = Qe(e, t);
  if (n.state > Gs)
    throw new Error("too late; already scheduled");
  return n;
}
function st(e, t) {
  var n = Qe(e, t);
  if (n.state > no)
    throw new Error("too late; already running");
  return n;
}
function Qe(e, t) {
  var n = e.__transition;
  if (!n || !(n = n[t]))
    throw new Error("transition not found");
  return n;
}
function gd(e, t, n) {
  var o = e.__transition, i;
  o[t] = n, n.timer = Xs(r, 0, n.time);
  function r(u) {
    n.state = $r, n.timer.restart(s, n.delay, n.time), n.delay <= u && s(u - n.delay);
  }
  function s(u) {
    var c, d, v, f;
    if (n.state !== $r)
      return l();
    for (c in o)
      if (f = o[c], f.name === n.name) {
        if (f.state === no)
          return br(s);
        f.state === Er ? (f.state = oo, f.timer.stop(), f.on.call("interrupt", e, e.__data__, f.index, f.group), delete o[c]) : +c < t && (f.state = oo, f.timer.stop(), f.on.call("cancel", e, e.__data__, f.index, f.group), delete o[c]);
      }
    if (br(function() {
      n.state === no && (n.state = Er, n.timer.restart(a, n.delay, n.time), a(u));
    }), n.state = yi, n.on.call("start", e, e.__data__, n.index, n.group), n.state === yi) {
      for (n.state = no, i = new Array(v = n.tween.length), c = 0, d = -1; c < v; ++c)
        (f = n.tween[c].value.call(e, e.__data__, n.index, n.group)) && (i[++d] = f);
      i.length = d + 1;
    }
  }
  function a(u) {
    for (var c = u < n.duration ? n.ease.call(null, u / n.duration) : (n.timer.restart(l), n.state = _i, 1), d = -1, v = i.length; ++d < v; )
      i[d].call(e, c);
    n.state === _i && (n.on.call("end", e, e.__data__, n.index, n.group), l());
  }
  function l() {
    n.state = oo, n.timer.stop(), delete o[t];
    for (var u in o)
      return;
    delete e.__transition;
  }
}
function io(e, t) {
  var n = e.__transition, o, i, r = !0, s;
  if (n) {
    t = t == null ? null : t + "";
    for (s in n) {
      if ((o = n[s]).name !== t) {
        r = !1;
        continue;
      }
      i = o.state > yi && o.state < _i, o.state = oo, o.timer.stop(), o.on.call(i ? "interrupt" : "cancel", e, e.__data__, o.index, o.group), delete n[s];
    }
    r && delete e.__transition;
  }
}
function md(e) {
  return this.each(function() {
    io(this, e);
  });
}
function yd(e, t) {
  var n, o;
  return function() {
    var i = st(this, e), r = i.tween;
    if (r !== n) {
      o = n = r;
      for (var s = 0, a = o.length; s < a; ++s)
        if (o[s].name === t) {
          o = o.slice(), o.splice(s, 1);
          break;
        }
    }
    i.tween = o;
  };
}
function _d(e, t, n) {
  var o, i;
  if (typeof n != "function")
    throw new Error();
  return function() {
    var r = st(this, e), s = r.tween;
    if (s !== o) {
      i = (o = s).slice();
      for (var a = { name: t, value: n }, l = 0, u = i.length; l < u; ++l)
        if (i[l].name === t) {
          i[l] = a;
          break;
        }
      l === u && i.push(a);
    }
    r.tween = i;
  };
}
function wd(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var o = Qe(this.node(), n).tween, i = 0, r = o.length, s; i < r; ++i)
      if ((s = o[i]).name === e)
        return s.value;
    return null;
  }
  return this.each((t == null ? yd : _d)(n, e, t));
}
function Fi(e, t, n) {
  var o = e._id;
  return e.each(function() {
    var i = st(this, o);
    (i.value || (i.value = {}))[t] = n.apply(this, arguments);
  }), function(i) {
    return Qe(i, o).value[t];
  };
}
function qs(e, t) {
  var n;
  return (typeof t == "number" ? et : t instanceof Bt ? vo : (n = Bt(t)) ? (t = n, vo) : Vs)(e, t);
}
function bd(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function $d(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function Ed(e, t, n) {
  var o, i = n + "", r;
  return function() {
    var s = this.getAttribute(e);
    return s === i ? null : s === o ? r : r = t(o = s, n);
  };
}
function xd(e, t, n) {
  var o, i = n + "", r;
  return function() {
    var s = this.getAttributeNS(e.space, e.local);
    return s === i ? null : s === o ? r : r = t(o = s, n);
  };
}
function Sd(e, t, n) {
  var o, i, r;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttribute(e) : (s = this.getAttribute(e), l = a + "", s === l ? null : s === o && l === i ? r : (i = l, r = t(o = s, a)));
  };
}
function Nd(e, t, n) {
  var o, i, r;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttributeNS(e.space, e.local) : (s = this.getAttributeNS(e.space, e.local), l = a + "", s === l ? null : s === o && l === i ? r : (i = l, r = t(o = s, a)));
  };
}
function Cd(e, t) {
  var n = To(e), o = n === "transform" ? sd : qs;
  return this.attrTween(e, typeof t == "function" ? (n.local ? Nd : Sd)(n, o, Fi(this, "attr." + e, t)) : t == null ? (n.local ? $d : bd)(n) : (n.local ? xd : Ed)(n, o, t));
}
function kd(e, t) {
  return function(n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function Md(e, t) {
  return function(n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function Td(e, t) {
  var n, o;
  function i() {
    var r = t.apply(this, arguments);
    return r !== o && (n = (o = r) && Md(e, r)), n;
  }
  return i._value = t, i;
}
function Id(e, t) {
  var n, o;
  function i() {
    var r = t.apply(this, arguments);
    return r !== o && (n = (o = r) && kd(e, r)), n;
  }
  return i._value = t, i;
}
function Dd(e, t) {
  var n = "attr." + e;
  if (arguments.length < 2)
    return (n = this.tween(n)) && n._value;
  if (t == null)
    return this.tween(n, null);
  if (typeof t != "function")
    throw new Error();
  var o = To(e);
  return this.tween(n, (o.local ? Td : Id)(o, t));
}
function Ad(e, t) {
  return function() {
    Hi(this, e).delay = +t.apply(this, arguments);
  };
}
function Pd(e, t) {
  return t = +t, function() {
    Hi(this, e).delay = t;
  };
}
function Od(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? Ad : Pd)(t, e)) : Qe(this.node(), t).delay;
}
function zd(e, t) {
  return function() {
    st(this, e).duration = +t.apply(this, arguments);
  };
}
function Rd(e, t) {
  return t = +t, function() {
    st(this, e).duration = t;
  };
}
function Bd(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? zd : Rd)(t, e)) : Qe(this.node(), t).duration;
}
function Ld(e, t) {
  if (typeof t != "function")
    throw new Error();
  return function() {
    st(this, e).ease = t;
  };
}
function Vd(e) {
  var t = this._id;
  return arguments.length ? this.each(Ld(t, e)) : Qe(this.node(), t).ease;
}
function Hd(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    if (typeof n != "function")
      throw new Error();
    st(this, e).ease = n;
  };
}
function Fd(e) {
  if (typeof e != "function")
    throw new Error();
  return this.each(Hd(this._id, e));
}
function Yd(e) {
  typeof e != "function" && (e = Ss(e));
  for (var t = this._groups, n = t.length, o = new Array(n), i = 0; i < n; ++i)
    for (var r = t[i], s = r.length, a = o[i] = [], l, u = 0; u < s; ++u)
      (l = r[u]) && e.call(l, l.__data__, u, r) && a.push(l);
  return new vt(o, this._parents, this._name, this._id);
}
function Ud(e) {
  if (e._id !== this._id)
    throw new Error();
  for (var t = this._groups, n = e._groups, o = t.length, i = n.length, r = Math.min(o, i), s = new Array(o), a = 0; a < r; ++a)
    for (var l = t[a], u = n[a], c = l.length, d = s[a] = new Array(c), v, f = 0; f < c; ++f)
      (v = l[f] || u[f]) && (d[f] = v);
  for (; a < o; ++a)
    s[a] = t[a];
  return new vt(s, this._parents, this._name, this._id);
}
function Xd(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var n = t.indexOf(".");
    return n >= 0 && (t = t.slice(0, n)), !t || t === "start";
  });
}
function Gd(e, t, n) {
  var o, i, r = Xd(t) ? Hi : st;
  return function() {
    var s = r(this, e), a = s.on;
    a !== o && (i = (o = a).copy()).on(t, n), s.on = i;
  };
}
function qd(e, t) {
  var n = this._id;
  return arguments.length < 2 ? Qe(this.node(), n).on.on(e) : this.each(Gd(n, e, t));
}
function Zd(e) {
  return function() {
    var t = this.parentNode;
    for (var n in this.__transition)
      if (+n !== e)
        return;
    t && t.removeChild(this);
  };
}
function Kd() {
  return this.on("end.remove", Zd(this._id));
}
function Wd(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = zi(e));
  for (var o = this._groups, i = o.length, r = new Array(i), s = 0; s < i; ++s)
    for (var a = o[s], l = a.length, u = r[s] = new Array(l), c, d, v = 0; v < l; ++v)
      (c = a[v]) && (d = e.call(c, c.__data__, v, a)) && ("__data__" in c && (d.__data__ = c.__data__), u[v] = d, Do(u[v], t, n, v, u, Qe(c, n)));
  return new vt(r, this._parents, t, n);
}
function Qd(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = xs(e));
  for (var o = this._groups, i = o.length, r = [], s = [], a = 0; a < i; ++a)
    for (var l = o[a], u = l.length, c, d = 0; d < u; ++d)
      if (c = l[d]) {
        for (var v = e.call(c, c.__data__, d, l), f, m = Qe(c, n), y = 0, C = v.length; y < C; ++y)
          (f = v[y]) && Do(f, t, n, y, v, m);
        r.push(v), s.push(c);
      }
  return new vt(r, s, t, n);
}
var Jd = In.prototype.constructor;
function jd() {
  return new Jd(this._groups, this._parents);
}
function ef(e, t) {
  var n, o, i;
  return function() {
    var r = Kt(this, e), s = (this.style.removeProperty(e), Kt(this, e));
    return r === s ? null : r === n && s === o ? i : i = t(n = r, o = s);
  };
}
function Zs(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function tf(e, t, n) {
  var o, i = n + "", r;
  return function() {
    var s = Kt(this, e);
    return s === i ? null : s === o ? r : r = t(o = s, n);
  };
}
function nf(e, t, n) {
  var o, i, r;
  return function() {
    var s = Kt(this, e), a = n(this), l = a + "";
    return a == null && (l = a = (this.style.removeProperty(e), Kt(this, e))), s === l ? null : s === o && l === i ? r : (i = l, r = t(o = s, a));
  };
}
function of(e, t) {
  var n, o, i, r = "style." + t, s = "end." + r, a;
  return function() {
    var l = st(this, e), u = l.on, c = l.value[r] == null ? a || (a = Zs(t)) : void 0;
    (u !== n || i !== c) && (o = (n = u).copy()).on(s, i = c), l.on = o;
  };
}
function rf(e, t, n) {
  var o = (e += "") == "transform" ? rd : qs;
  return t == null ? this.styleTween(e, ef(e, o)).on("end.style." + e, Zs(e)) : typeof t == "function" ? this.styleTween(e, nf(e, o, Fi(this, "style." + e, t))).each(of(this._id, e)) : this.styleTween(e, tf(e, o, t), n).on("end.style." + e, null);
}
function sf(e, t, n) {
  return function(o) {
    this.style.setProperty(e, t.call(this, o), n);
  };
}
function af(e, t, n) {
  var o, i;
  function r() {
    var s = t.apply(this, arguments);
    return s !== i && (o = (i = s) && sf(e, s, n)), o;
  }
  return r._value = t, r;
}
function lf(e, t, n) {
  var o = "style." + (e += "");
  if (arguments.length < 2)
    return (o = this.tween(o)) && o._value;
  if (t == null)
    return this.tween(o, null);
  if (typeof t != "function")
    throw new Error();
  return this.tween(o, af(e, t, n ?? ""));
}
function uf(e) {
  return function() {
    this.textContent = e;
  };
}
function cf(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function df(e) {
  return this.tween("text", typeof e == "function" ? cf(Fi(this, "text", e)) : uf(e == null ? "" : e + ""));
}
function ff(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function hf(e) {
  var t, n;
  function o() {
    var i = e.apply(this, arguments);
    return i !== n && (t = (n = i) && ff(i)), t;
  }
  return o._value = e, o;
}
function vf(e) {
  var t = "text";
  if (arguments.length < 1)
    return (t = this.tween(t)) && t._value;
  if (e == null)
    return this.tween(t, null);
  if (typeof e != "function")
    throw new Error();
  return this.tween(t, hf(e));
}
function pf() {
  for (var e = this._name, t = this._id, n = Ks(), o = this._groups, i = o.length, r = 0; r < i; ++r)
    for (var s = o[r], a = s.length, l, u = 0; u < a; ++u)
      if (l = s[u]) {
        var c = Qe(l, t);
        Do(l, e, n, u, s, {
          time: c.time + c.delay + c.duration,
          delay: 0,
          duration: c.duration,
          ease: c.ease
        });
      }
  return new vt(o, this._parents, e, n);
}
function gf() {
  var e, t, n = this, o = n._id, i = n.size();
  return new Promise(function(r, s) {
    var a = { value: s }, l = { value: function() {
      --i === 0 && r();
    } };
    n.each(function() {
      var u = st(this, o), c = u.on;
      c !== e && (t = (e = c).copy(), t._.cancel.push(a), t._.interrupt.push(a), t._.end.push(l)), u.on = t;
    }), i === 0 && r();
  });
}
var mf = 0;
function vt(e, t, n, o) {
  this._groups = e, this._parents = t, this._name = n, this._id = o;
}
function Ks() {
  return ++mf;
}
var lt = In.prototype;
vt.prototype = {
  constructor: vt,
  select: Wd,
  selectAll: Qd,
  selectChild: lt.selectChild,
  selectChildren: lt.selectChildren,
  filter: Yd,
  merge: Ud,
  selection: jd,
  transition: pf,
  call: lt.call,
  nodes: lt.nodes,
  node: lt.node,
  size: lt.size,
  empty: lt.empty,
  each: lt.each,
  on: qd,
  attr: Cd,
  attrTween: Dd,
  style: rf,
  styleTween: lf,
  text: df,
  textTween: vf,
  remove: Kd,
  tween: wd,
  delay: Od,
  duration: Bd,
  ease: Vd,
  easeVarying: Fd,
  end: gf,
  [Symbol.iterator]: lt[Symbol.iterator]
};
function yf(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var _f = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: yf
};
function wf(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return n;
}
function bf(e) {
  var t, n;
  e instanceof vt ? (t = e._id, e = e._name) : (t = Ks(), (n = _f).time = Vi(), e = e == null ? null : e + "");
  for (var o = this._groups, i = o.length, r = 0; r < i; ++r)
    for (var s = o[r], a = s.length, l, u = 0; u < a; ++u)
      (l = s[u]) && Do(l, e, t, u, s, n || wf(l, t));
  return new vt(o, this._parents, e, t);
}
In.prototype.interrupt = md;
In.prototype.transition = bf;
const Fn = (e) => () => e;
function $f(e, {
  sourceEvent: t,
  target: n,
  transform: o,
  dispatch: i
}) {
  Object.defineProperties(this, {
    type: { value: e, enumerable: !0, configurable: !0 },
    sourceEvent: { value: t, enumerable: !0, configurable: !0 },
    target: { value: n, enumerable: !0, configurable: !0 },
    transform: { value: o, enumerable: !0, configurable: !0 },
    _: { value: i }
  });
}
function dt(e, t, n) {
  this.k = e, this.x = t, this.y = n;
}
dt.prototype = {
  constructor: dt,
  scale: function(e) {
    return e === 1 ? this : new dt(this.k * e, this.x, this.y);
  },
  translate: function(e, t) {
    return e === 0 & t === 0 ? this : new dt(this.k, this.x + this.k * e, this.y + this.k * t);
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
var Qt = new dt(1, 0, 0);
dt.prototype;
function Jo(e) {
  e.stopImmediatePropagation();
}
function sn(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function Ef(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function xf() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function xr() {
  return this.__zoom || Qt;
}
function Sf(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function Nf() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function Cf(e, t, n) {
  var o = e.invertX(t[0][0]) - n[0][0], i = e.invertX(t[1][0]) - n[1][0], r = e.invertY(t[0][1]) - n[0][1], s = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    i > o ? (o + i) / 2 : Math.min(0, o) || Math.max(0, i),
    s > r ? (r + s) / 2 : Math.min(0, r) || Math.max(0, s)
  );
}
function kf() {
  var e = Ef, t = xf, n = Cf, o = Sf, i = Nf, r = [0, 1 / 0], s = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], a = 250, l = to, u = Mo("start", "zoom", "end"), c, d, v, f = 500, m = 150, y = 0, C = 10;
  function E(h) {
    h.property("__zoom", xr).on("wheel.zoom", X, { passive: !1 }).on("mousedown.zoom", ie).on("dblclick.zoom", Y).filter(i).on("touchstart.zoom", G).on("touchmove.zoom", I).on("touchend.zoom touchcancel.zoom", oe).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  E.transform = function(h, k, p, P) {
    var M = h.selection ? h.selection() : h;
    M.property("__zoom", xr), h !== M ? B(h, k, p, P) : M.interrupt().each(function() {
      U(this, arguments).event(P).start().zoom(null, typeof k == "function" ? k.apply(this, arguments) : k).end();
    });
  }, E.scaleBy = function(h, k, p, P) {
    E.scaleTo(h, function() {
      var M = this.__zoom.k, z = typeof k == "function" ? k.apply(this, arguments) : k;
      return M * z;
    }, p, P);
  }, E.scaleTo = function(h, k, p, P) {
    E.transform(h, function() {
      var M = t.apply(this, arguments), z = this.__zoom, A = p == null ? x(M) : typeof p == "function" ? p.apply(this, arguments) : p, R = z.invert(A), Z = typeof k == "function" ? k.apply(this, arguments) : k;
      return n(b(O(z, Z), A, R), M, s);
    }, p, P);
  }, E.translateBy = function(h, k, p, P) {
    E.transform(h, function() {
      return n(this.__zoom.translate(
        typeof k == "function" ? k.apply(this, arguments) : k,
        typeof p == "function" ? p.apply(this, arguments) : p
      ), t.apply(this, arguments), s);
    }, null, P);
  }, E.translateTo = function(h, k, p, P, M) {
    E.transform(h, function() {
      var z = t.apply(this, arguments), A = this.__zoom, R = P == null ? x(z) : typeof P == "function" ? P.apply(this, arguments) : P;
      return n(Qt.translate(R[0], R[1]).scale(A.k).translate(
        typeof k == "function" ? -k.apply(this, arguments) : -k,
        typeof p == "function" ? -p.apply(this, arguments) : -p
      ), z, s);
    }, P, M);
  };
  function O(h, k) {
    return k = Math.max(r[0], Math.min(r[1], k)), k === h.k ? h : new dt(k, h.x, h.y);
  }
  function b(h, k, p) {
    var P = k[0] - p[0] * h.k, M = k[1] - p[1] * h.k;
    return P === h.x && M === h.y ? h : new dt(h.k, P, M);
  }
  function x(h) {
    return [(+h[0][0] + +h[1][0]) / 2, (+h[0][1] + +h[1][1]) / 2];
  }
  function B(h, k, p, P) {
    h.on("start.zoom", function() {
      U(this, arguments).event(P).start();
    }).on("interrupt.zoom end.zoom", function() {
      U(this, arguments).event(P).end();
    }).tween("zoom", function() {
      var M = this, z = arguments, A = U(M, z).event(P), R = t.apply(M, z), Z = p == null ? x(R) : typeof p == "function" ? p.apply(M, z) : p, te = Math.max(R[1][0] - R[0][0], R[1][1] - R[0][1]), re = M.__zoom, q = typeof k == "function" ? k.apply(M, z) : k, W = l(re.invert(Z).concat(te / re.k), q.invert(Z).concat(te / q.k));
      return function(J) {
        if (J === 1)
          J = q;
        else {
          var fe = W(J), ye = te / fe[2];
          J = new dt(ye, Z[0] - fe[0] * ye, Z[1] - fe[1] * ye);
        }
        A.zoom(null, J);
      };
    });
  }
  function U(h, k, p) {
    return !p && h.__zooming || new F(h, k);
  }
  function F(h, k) {
    this.that = h, this.args = k, this.active = 0, this.sourceEvent = null, this.extent = t.apply(h, k), this.taps = 0;
  }
  F.prototype = {
    event: function(h) {
      return h && (this.sourceEvent = h), this;
    },
    start: function() {
      return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
    },
    zoom: function(h, k) {
      return this.mouse && h !== "mouse" && (this.mouse[1] = k.invert(this.mouse[0])), this.touch0 && h !== "touch" && (this.touch0[1] = k.invert(this.touch0[0])), this.touch1 && h !== "touch" && (this.touch1[1] = k.invert(this.touch1[0])), this.that.__zoom = k, this.emit("zoom"), this;
    },
    end: function() {
      return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
    },
    emit: function(h) {
      var k = Ze(this.that).datum();
      u.call(
        h,
        this.that,
        new $f(h, {
          sourceEvent: this.sourceEvent,
          target: E,
          transform: this.that.__zoom,
          dispatch: u
        }),
        k
      );
    }
  };
  function X(h, ...k) {
    if (!e.apply(this, arguments))
      return;
    var p = U(this, k).event(h), P = this.__zoom, M = Math.max(r[0], Math.min(r[1], P.k * Math.pow(2, o.apply(this, arguments)))), z = je(h);
    if (p.wheel)
      (p.mouse[0][0] !== z[0] || p.mouse[0][1] !== z[1]) && (p.mouse[1] = P.invert(p.mouse[0] = z)), clearTimeout(p.wheel);
    else {
      if (P.k === M)
        return;
      p.mouse = [z, P.invert(z)], io(this), p.start();
    }
    sn(h), p.wheel = setTimeout(A, m), p.zoom("mouse", n(b(O(P, M), p.mouse[0], p.mouse[1]), p.extent, s));
    function A() {
      p.wheel = null, p.end();
    }
  }
  function ie(h, ...k) {
    if (v || !e.apply(this, arguments))
      return;
    var p = h.currentTarget, P = U(this, k, !0).event(h), M = Ze(h.view).on("mousemove.zoom", Z, !0).on("mouseup.zoom", te, !0), z = je(h, p), A = h.clientX, R = h.clientY;
    Os(h.view), Jo(h), P.mouse = [z, this.__zoom.invert(z)], io(this), P.start();
    function Z(re) {
      if (sn(re), !P.moved) {
        var q = re.clientX - A, W = re.clientY - R;
        P.moved = q * q + W * W > y;
      }
      P.event(re).zoom("mouse", n(b(P.that.__zoom, P.mouse[0] = je(re, p), P.mouse[1]), P.extent, s));
    }
    function te(re) {
      M.on("mousemove.zoom mouseup.zoom", null), zs(re.view, P.moved), sn(re), P.event(re).end();
    }
  }
  function Y(h, ...k) {
    if (e.apply(this, arguments)) {
      var p = this.__zoom, P = je(h.changedTouches ? h.changedTouches[0] : h, this), M = p.invert(P), z = p.k * (h.shiftKey ? 0.5 : 2), A = n(b(O(p, z), P, M), t.apply(this, k), s);
      sn(h), a > 0 ? Ze(this).transition().duration(a).call(B, A, P, h) : Ze(this).call(E.transform, A, P, h);
    }
  }
  function G(h, ...k) {
    if (e.apply(this, arguments)) {
      var p = h.touches, P = p.length, M = U(this, k, h.changedTouches.length === P).event(h), z, A, R, Z;
      for (Jo(h), A = 0; A < P; ++A)
        R = p[A], Z = je(R, this), Z = [Z, this.__zoom.invert(Z), R.identifier], M.touch0 ? !M.touch1 && M.touch0[2] !== Z[2] && (M.touch1 = Z, M.taps = 0) : (M.touch0 = Z, z = !0, M.taps = 1 + !!c);
      c && (c = clearTimeout(c)), z && (M.taps < 2 && (d = Z[0], c = setTimeout(function() {
        c = null;
      }, f)), io(this), M.start());
    }
  }
  function I(h, ...k) {
    if (this.__zooming) {
      var p = U(this, k).event(h), P = h.changedTouches, M = P.length, z, A, R, Z;
      for (sn(h), z = 0; z < M; ++z)
        A = P[z], R = je(A, this), p.touch0 && p.touch0[2] === A.identifier ? p.touch0[0] = R : p.touch1 && p.touch1[2] === A.identifier && (p.touch1[0] = R);
      if (A = p.that.__zoom, p.touch1) {
        var te = p.touch0[0], re = p.touch0[1], q = p.touch1[0], W = p.touch1[1], J = (J = q[0] - te[0]) * J + (J = q[1] - te[1]) * J, fe = (fe = W[0] - re[0]) * fe + (fe = W[1] - re[1]) * fe;
        A = O(A, Math.sqrt(J / fe)), R = [(te[0] + q[0]) / 2, (te[1] + q[1]) / 2], Z = [(re[0] + W[0]) / 2, (re[1] + W[1]) / 2];
      } else if (p.touch0)
        R = p.touch0[0], Z = p.touch0[1];
      else
        return;
      p.zoom("touch", n(b(A, R, Z), p.extent, s));
    }
  }
  function oe(h, ...k) {
    if (this.__zooming) {
      var p = U(this, k).event(h), P = h.changedTouches, M = P.length, z, A;
      for (Jo(h), v && clearTimeout(v), v = setTimeout(function() {
        v = null;
      }, f), z = 0; z < M; ++z)
        A = P[z], p.touch0 && p.touch0[2] === A.identifier ? delete p.touch0 : p.touch1 && p.touch1[2] === A.identifier && delete p.touch1;
      if (p.touch1 && !p.touch0 && (p.touch0 = p.touch1, delete p.touch1), p.touch0)
        p.touch0[1] = this.__zoom.invert(p.touch0[0]);
      else if (p.end(), p.taps === 2 && (A = je(A, this), Math.hypot(d[0] - A[0], d[1] - A[1]) < C)) {
        var R = Ze(this).on("dblclick.zoom");
        R && R.apply(this, arguments);
      }
    }
  }
  return E.wheelDelta = function(h) {
    return arguments.length ? (o = typeof h == "function" ? h : Fn(+h), E) : o;
  }, E.filter = function(h) {
    return arguments.length ? (e = typeof h == "function" ? h : Fn(!!h), E) : e;
  }, E.touchable = function(h) {
    return arguments.length ? (i = typeof h == "function" ? h : Fn(!!h), E) : i;
  }, E.extent = function(h) {
    return arguments.length ? (t = typeof h == "function" ? h : Fn([[+h[0][0], +h[0][1]], [+h[1][0], +h[1][1]]]), E) : t;
  }, E.scaleExtent = function(h) {
    return arguments.length ? (r[0] = +h[0], r[1] = +h[1], E) : [r[0], r[1]];
  }, E.translateExtent = function(h) {
    return arguments.length ? (s[0][0] = +h[0][0], s[1][0] = +h[1][0], s[0][1] = +h[0][1], s[1][1] = +h[1][1], E) : [[s[0][0], s[0][1]], [s[1][0], s[1][1]]];
  }, E.constrain = function(h) {
    return arguments.length ? (n = h, E) : n;
  }, E.duration = function(h) {
    return arguments.length ? (a = +h, E) : a;
  }, E.interpolate = function(h) {
    return arguments.length ? (l = h, E) : l;
  }, E.on = function() {
    var h = u.on.apply(u, arguments);
    return h === u ? E : h;
  }, E.clickDistance = function(h) {
    return arguments.length ? (y = (h = +h) * h, E) : Math.sqrt(y);
  }, E.tapDistance = function(h) {
    return arguments.length ? (C = +h, E) : C;
  }, E;
}
var ae = /* @__PURE__ */ ((e) => (e.Left = "left", e.Top = "top", e.Right = "right", e.Bottom = "bottom", e))(ae || {}), Yi = /* @__PURE__ */ ((e) => (e.Partial = "partial", e.Full = "full", e))(Yi || {}), kt = /* @__PURE__ */ ((e) => (e.Bezier = "default", e.SimpleBezier = "simple-bezier", e.Straight = "straight", e.Step = "step", e.SmoothStep = "smoothstep", e))(kt || {}), Et = /* @__PURE__ */ ((e) => (e.Strict = "strict", e.Loose = "loose", e))(Et || {}), yo = /* @__PURE__ */ ((e) => (e.Arrow = "arrow", e.ArrowClosed = "arrowclosed", e))(yo || {}), gn = /* @__PURE__ */ ((e) => (e.Free = "free", e.Vertical = "vertical", e.Horizontal = "horizontal", e))(gn || {}), Ws = /* @__PURE__ */ ((e) => (e.TopLeft = "top-left", e.TopCenter = "top-center", e.TopRight = "top-right", e.BottomLeft = "bottom-left", e.BottomCenter = "bottom-center", e.BottomRight = "bottom-right", e))(Ws || {});
const Mf = ["INPUT", "SELECT", "TEXTAREA"], Tf = typeof document < "u" ? document : null;
function wi(e) {
  var t, n;
  const o = ((n = (t = e.composedPath) == null ? void 0 : t.call(e)) == null ? void 0 : n[0]) || e.target, i = typeof o?.hasAttribute == "function" ? o.hasAttribute("contenteditable") : !1, r = typeof o?.closest == "function" ? o.closest(".nokey") : null;
  return Mf.includes(o?.nodeName) || i || !!r;
}
function If(e) {
  return e.ctrlKey || e.metaKey || e.shiftKey || e.altKey;
}
function Sr(e, t, n, o) {
  const i = t.replace("+", `
`).replace(`

`, `
+`).split(`
`).map((s) => s.trim().toLowerCase());
  if (i.length === 1)
    return e.toLowerCase() === t.toLowerCase();
  o || n.add(e.toLowerCase());
  const r = i.every(
    (s, a) => n.has(s) && Array.from(n.values())[a] === i[a]
  );
  return o && n.delete(e.toLowerCase()), r;
}
function Df(e, t) {
  return (n) => {
    if (!n.code && !n.key)
      return !1;
    const o = Af(n.code, e);
    return Array.isArray(e) ? e.some((i) => Sr(n[o], i, t, n.type === "keyup")) : Sr(n[o], e, t, n.type === "keyup");
  };
}
function Af(e, t) {
  return t.includes(e) ? "code" : "key";
}
function mn(e, t) {
  const n = ue(() => we(t?.target) ?? Tf), o = $t(we(e) === !0);
  let i = !1;
  const r = /* @__PURE__ */ new Set();
  let s = l(we(e));
  Ce(
    () => we(e),
    (u, c) => {
      typeof c == "boolean" && typeof u != "boolean" && a(), s = l(u);
    },
    {
      immediate: !0
    }
  ), $s(["blur", "contextmenu"], a), ar(
    (...u) => s(...u),
    (u) => {
      var c, d;
      const v = we(t?.actInsideInputWithModifier) ?? !0, f = we(t?.preventDefault) ?? !1;
      if (i = If(u), (!i || i && !v) && wi(u))
        return;
      const y = ((d = (c = u.composedPath) == null ? void 0 : c.call(u)) == null ? void 0 : d[0]) || u.target, C = y?.nodeName === "BUTTON" || y?.nodeName === "A";
      !f && (i || !C) && u.preventDefault(), o.value = !0;
    },
    { eventName: "keydown", target: n }
  ), ar(
    (...u) => s(...u),
    (u) => {
      const c = we(t?.actInsideInputWithModifier) ?? !0;
      if (o.value) {
        if ((!i || i && !c) && wi(u))
          return;
        i = !1, o.value = !1;
      }
    },
    { eventName: "keyup", target: n }
  );
  function a() {
    i = !1, r.clear(), o.value = we(e) === !0;
  }
  function l(u) {
    return u === null ? (a(), () => !1) : typeof u == "boolean" ? (a(), o.value = u, () => !1) : Array.isArray(u) || typeof u == "string" ? Df(u, r) : u;
  }
  return o;
}
const Qs = "vue-flow__node-desc", Js = "vue-flow__edge-desc", Pf = "vue-flow__aria-live", js = ["Enter", " ", "Escape"], qt = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 }
};
function _o(e) {
  return {
    ...e.computedPosition || { x: 0, y: 0 },
    width: e.dimensions.width || 0,
    height: e.dimensions.height || 0
  };
}
function wo(e, t) {
  const n = Math.max(0, Math.min(e.x + e.width, t.x + t.width) - Math.max(e.x, t.x)), o = Math.max(0, Math.min(e.y + e.height, t.y + t.height) - Math.max(e.y, t.y));
  return Math.ceil(n * o);
}
function Ao(e) {
  return {
    width: e.offsetWidth,
    height: e.offsetHeight
  };
}
function Vt(e, t = 0, n = 1) {
  return Math.min(Math.max(e, t), n);
}
function ea(e, t) {
  return {
    x: Vt(e.x, t[0][0], t[1][0]),
    y: Vt(e.y, t[0][1], t[1][1])
  };
}
function Nr(e) {
  const t = e.getRootNode();
  return "elementFromPoint" in t ? t : window.document;
}
function xt(e) {
  return e && typeof e == "object" && "id" in e && "source" in e && "target" in e;
}
function Ot(e) {
  return e && typeof e == "object" && "id" in e && "position" in e && !xt(e);
}
function dn(e) {
  return Ot(e) && "computedPosition" in e;
}
function Yn(e) {
  return !Number.isNaN(e) && Number.isFinite(e);
}
function Of(e) {
  return Yn(e.width) && Yn(e.height) && Yn(e.x) && Yn(e.y);
}
function zf(e, t, n) {
  const o = {
    id: e.id.toString(),
    type: e.type ?? "default",
    dimensions: vn({
      width: 0,
      height: 0
    }),
    computedPosition: vn({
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
    data: De(e.data) ? e.data : {},
    events: vn(De(e.events) ? e.events : {})
  };
  return Object.assign(t ?? o, e, { id: e.id.toString(), parentNode: n });
}
function ta(e, t, n) {
  var o, i;
  const r = {
    id: e.id.toString(),
    type: e.type ?? t?.type ?? "default",
    source: e.source.toString(),
    target: e.target.toString(),
    sourceHandle: (o = e.sourceHandle) == null ? void 0 : o.toString(),
    targetHandle: (i = e.targetHandle) == null ? void 0 : i.toString(),
    updatable: e.updatable ?? n?.updatable,
    selectable: e.selectable ?? n?.selectable,
    focusable: e.focusable ?? n?.focusable,
    data: De(e.data) ? e.data : {},
    events: vn(De(e.events) ? e.events : {}),
    label: e.label ?? "",
    interactionWidth: e.interactionWidth ?? n?.interactionWidth,
    ...n ?? {}
  };
  return Object.assign(t ?? r, e, { id: e.id.toString() });
}
function na(e, t, n, o) {
  const i = typeof e == "string" ? e : e.id, r = /* @__PURE__ */ new Set(), s = o === "source" ? "target" : "source";
  for (const a of n)
    a[s] === i && r.add(a[o]);
  return t.filter((a) => r.has(a.id));
}
function Rf(...e) {
  if (e.length === 3) {
    const [r, s, a] = e;
    return na(r, s, a, "target");
  }
  const [t, n] = e, o = typeof t == "string" ? t : t.id;
  return n.filter((r) => xt(r) && r.source === o).map((r) => n.find((s) => Ot(s) && s.id === r.target));
}
function Bf(...e) {
  if (e.length === 3) {
    const [r, s, a] = e;
    return na(r, s, a, "source");
  }
  const [t, n] = e, o = typeof t == "string" ? t : t.id;
  return n.filter((r) => xt(r) && r.target === o).map((r) => n.find((s) => Ot(s) && s.id === r.source));
}
function oa({ source: e, sourceHandle: t, target: n, targetHandle: o }) {
  return `vueflow__edge-${e}${t ?? ""}-${n}${o ?? ""}`;
}
function Lf(e, t) {
  return t.some(
    (n) => xt(n) && n.source === e.source && n.target === e.target && (n.sourceHandle === e.sourceHandle || !n.sourceHandle && !e.sourceHandle) && (n.targetHandle === e.targetHandle || !n.targetHandle && !e.targetHandle)
  );
}
function En({ x: e, y: t }, { x: n, y: o, zoom: i }) {
  return {
    x: e * i + n,
    y: t * i + o
  };
}
function xn({ x: e, y: t }, { x: n, y: o, zoom: i }, r = !1, s = [1, 1]) {
  const a = {
    x: (e - n) / i,
    y: (t - o) / i
  };
  return r ? Po(a, s) : a;
}
function ia(e, t) {
  return {
    x: Math.min(e.x, t.x),
    y: Math.min(e.y, t.y),
    x2: Math.max(e.x2, t.x2),
    y2: Math.max(e.y2, t.y2)
  };
}
function bo({ x: e, y: t, width: n, height: o }) {
  return {
    x: e,
    y: t,
    x2: e + n,
    y2: t + o
  };
}
function ra({ x: e, y: t, x2: n, y2: o }) {
  return {
    x: e,
    y: t,
    width: n - e,
    height: o - t
  };
}
function Vf(e, t) {
  return ra(ia(bo(e), bo(t)));
}
function Ui(e) {
  let t = {
    x: Number.POSITIVE_INFINITY,
    y: Number.POSITIVE_INFINITY,
    x2: Number.NEGATIVE_INFINITY,
    y2: Number.NEGATIVE_INFINITY
  };
  for (let n = 0; n < e.length; n++) {
    const o = e[n];
    t = ia(
      t,
      bo({
        ...o.computedPosition,
        ...o.dimensions
      })
    );
  }
  return ra(t);
}
function sa(e, t, n = { x: 0, y: 0, zoom: 1 }, o = !1, i = !1) {
  const r = {
    ...xn(t, n),
    width: t.width / n.zoom,
    height: t.height / n.zoom
  }, s = [];
  for (const a of e) {
    const { dimensions: l, selectable: u = !0, hidden: c = !1 } = a, d = l.width ?? a.width ?? null, v = l.height ?? a.height ?? null;
    if (i && !u || c)
      continue;
    const f = wo(r, _o(a)), m = d === null || v === null, y = o && f > 0, C = (d ?? 0) * (v ?? 0);
    (m || y || f >= C || a.dragging) && s.push(a);
  }
  return s;
}
function Mt(e, t) {
  const n = /* @__PURE__ */ new Set();
  if (typeof e == "string")
    n.add(e);
  else if (e.length >= 1)
    for (const o of e)
      n.add(o.id);
  return t.filter((o) => n.has(o.source) || n.has(o.target));
}
function Ut(e, t) {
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
  return An(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`), 0;
}
function Hf(e, t, n) {
  if (typeof e == "string" || typeof e == "number") {
    const o = Ut(e, n), i = Ut(e, t);
    return {
      top: o,
      right: i,
      bottom: o,
      left: i,
      x: i * 2,
      y: o * 2
    };
  }
  if (typeof e == "object") {
    const o = Ut(e.top ?? e.y ?? 0, n), i = Ut(e.bottom ?? e.y ?? 0, n), r = Ut(e.left ?? e.x ?? 0, t), s = Ut(e.right ?? e.x ?? 0, t);
    return { top: o, right: s, bottom: i, left: r, x: r + s, y: o + i };
  }
  return { top: 0, right: 0, bottom: 0, left: 0, x: 0, y: 0 };
}
function Ff(e, t, n, o, i, r) {
  const { x: s, y: a } = En(e, { x: t, y: n, zoom: o }), { x: l, y: u } = En(
    { x: e.x + e.width, y: e.y + e.height },
    {
      x: t,
      y: n,
      zoom: o
    }
  ), c = i - l, d = r - u;
  return {
    left: Math.floor(s),
    top: Math.floor(a),
    right: Math.floor(c),
    bottom: Math.floor(d)
  };
}
function Cr(e, t, n, o, i, r = 0.1) {
  const s = Hf(r, t, n), a = (t - s.x) / e.width, l = (n - s.y) / e.height, u = Math.min(a, l), c = Vt(u, o, i), d = e.x + e.width / 2, v = e.y + e.height / 2, f = t / 2 - d * c, m = n / 2 - v * c, y = Ff(e, f, m, c, t, n), C = {
    left: Math.min(y.left - s.left, 0),
    top: Math.min(y.top - s.top, 0),
    right: Math.min(y.right - s.right, 0),
    bottom: Math.min(y.bottom - s.bottom, 0)
  };
  return {
    x: f - C.left + C.right,
    y: m - C.top + C.bottom,
    zoom: c
  };
}
function Yf(e, t) {
  return {
    x: t.x + e.x,
    y: t.y + e.y,
    z: (e.z > t.z ? e.z : t.z) + 1
  };
}
function aa(e, t) {
  if (!e.parentNode)
    return !1;
  const n = t.get(e.parentNode);
  return n ? n.selected ? !0 : aa(n, t) : !1;
}
function Sn(e, t) {
  return typeof e > "u" ? "" : typeof e == "string" ? e : `${t ? `${t}__` : ""}${Object.keys(e).sort().map((o) => `${o}=${e[o]}`).join("&")}`;
}
function bi(e) {
  const t = e.ctrlKey && Nn() ? 10 : 1;
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * t;
}
function kr(e, t, n) {
  return e < t ? Vt(Math.abs(e - t), 1, t) / t : e > n ? -Vt(Math.abs(e - n), 1, t) / t : 0;
}
function la(e, t, n = 15, o = 40) {
  const i = kr(e.x, o, t.width - o) * n, r = kr(e.y, o, t.height - o) * n;
  return [i, r];
}
function jo(e, t) {
  if (t) {
    const n = e.position.x + e.dimensions.width - t.dimensions.width, o = e.position.y + e.dimensions.height - t.dimensions.height;
    if (n > 0 || o > 0 || e.position.x < 0 || e.position.y < 0) {
      let i = {};
      if (typeof t.style == "function" ? i = { ...t.style(t) } : t.style && (i = { ...t.style }), i.width = i.width ?? `${t.dimensions.width}px`, i.height = i.height ?? `${t.dimensions.height}px`, n > 0)
        if (typeof i.width == "string") {
          const r = Number(i.width.replace("px", ""));
          i.width = `${r + n}px`;
        } else
          i.width += n;
      if (o > 0)
        if (typeof i.height == "string") {
          const r = Number(i.height.replace("px", ""));
          i.height = `${r + o}px`;
        } else
          i.height += o;
      if (e.position.x < 0) {
        const r = Math.abs(e.position.x);
        if (t.position.x = t.position.x - r, typeof i.width == "string") {
          const s = Number(i.width.replace("px", ""));
          i.width = `${s + r}px`;
        } else
          i.width += r;
        e.position.x = 0;
      }
      if (e.position.y < 0) {
        const r = Math.abs(e.position.y);
        if (t.position.y = t.position.y - r, typeof i.height == "string") {
          const s = Number(i.height.replace("px", ""));
          i.height = `${s + r}px`;
        } else
          i.height += r;
        e.position.y = 0;
      }
      t.dimensions.width = Number(i.width.toString().replace("px", "")), t.dimensions.height = Number(i.height.toString().replace("px", "")), typeof t.style == "function" ? t.style = (r) => {
        const s = t.style;
        return {
          ...s(r),
          ...i
        };
      } : t.style = {
        ...t.style,
        ...i
      };
    }
  }
}
function Mr(e, t) {
  var n, o;
  const i = e.filter((s) => s.type === "add" || s.type === "remove");
  for (const s of i)
    if (s.type === "add")
      t.findIndex((l) => l.id === s.item.id) === -1 && t.push(s.item);
    else if (s.type === "remove") {
      const a = t.findIndex((l) => l.id === s.id);
      a !== -1 && t.splice(a, 1);
    }
  const r = t.map((s) => s.id);
  for (const s of t)
    for (const a of e)
      if (a.id === s.id)
        switch (a.type) {
          case "select":
            s.selected = a.selected;
            break;
          case "position":
            if (dn(s) && (typeof a.position < "u" && (s.position = a.position), typeof a.dragging < "u" && (s.dragging = a.dragging), s.expandParent && s.parentNode)) {
              const l = t[r.indexOf(s.parentNode)];
              l && dn(l) && jo(s, l);
            }
            break;
          case "dimensions":
            if (dn(s) && (typeof a.dimensions < "u" && (s.dimensions = a.dimensions), typeof a.updateStyle < "u" && a.updateStyle && (s.style = {
              ...s.style || {},
              width: `${(n = a.dimensions) == null ? void 0 : n.width}px`,
              height: `${(o = a.dimensions) == null ? void 0 : o.height}px`
            }), typeof a.resizing < "u" && (s.resizing = a.resizing), s.expandParent && s.parentNode)) {
              const l = t[r.indexOf(s.parentNode)];
              l && dn(l) && (!!l.dimensions.width && !!l.dimensions.height ? jo(s, l) : Ue(() => {
                jo(s, l);
              }));
            }
            break;
        }
  return t;
}
function mt(e, t) {
  return {
    id: e,
    type: "select",
    selected: t
  };
}
function Tr(e) {
  return {
    item: e,
    type: "add"
  };
}
function Ir(e) {
  return {
    id: e,
    type: "remove"
  };
}
function Dr(e, t, n, o, i) {
  return {
    id: e,
    source: t,
    target: n,
    sourceHandle: o || null,
    targetHandle: i || null,
    type: "remove"
  };
}
function _t(e, t = /* @__PURE__ */ new Set(), n = !1) {
  const o = [];
  for (const [i, r] of e) {
    const s = t.has(i);
    !(r.selected === void 0 && !s) && r.selected !== s && (n && (r.selected = s), o.push(mt(r.id, s)));
  }
  return o;
}
const Ar = () => {
};
function ne(e) {
  const t = /* @__PURE__ */ new Set();
  let n = Ar, o = () => !1;
  const i = () => t.size > 0 || o(), r = (v) => {
    n = v;
  }, s = () => {
    n = Ar;
  }, a = (v) => {
    o = v;
  }, l = () => {
    o = () => !1;
  }, u = (v) => {
    t.delete(v);
  };
  return {
    on: (v) => {
      t.add(v);
      const f = () => u(v);
      return yn(f), { off: f };
    },
    off: u,
    trigger: (v) => {
      const f = [n];
      return i() ? f.push(...t) : e && f.push(e), Promise.allSettled(f.map((m) => m(v)));
    },
    hasListeners: i,
    listeners: t,
    setEmitter: r,
    removeEmitter: s,
    setHasEmitListeners: a,
    removeHasEmitListeners: l
  };
}
function Pr(e, t, n) {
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
function Uf(e, t, n, o) {
  var i, r;
  const s = /* @__PURE__ */ new Map();
  for (const [a, l] of e)
    (l.selected || l.id === o) && (!l.parentNode || !aa(l, e)) && (l.draggable || t && typeof l.draggable > "u") && e.get(a) && s.set(a, {
      id: l.id,
      position: l.position || { x: 0, y: 0 },
      distance: {
        x: n.x - ((i = l.computedPosition) == null ? void 0 : i.x) || 0,
        y: n.y - ((r = l.computedPosition) == null ? void 0 : r.y) || 0
      },
      from: { x: l.computedPosition.x, y: l.computedPosition.y },
      extent: l.extent,
      parentNode: l.parentNode,
      dimensions: { ...l.dimensions },
      expandParent: l.expandParent
    });
  return Array.from(s.values());
}
function ei({
  id: e,
  dragItems: t,
  findNode: n
}) {
  const o = [];
  for (const i of t) {
    const r = n(i.id);
    r && o.push(r);
  }
  return [e ? o.find((i) => i.id === e) : o[0], o];
}
function ua(e) {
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
function Xf(e, t, n) {
  const [o, i, r, s] = typeof e != "string" ? ua(e.padding) : [0, 0, 0, 0];
  return n && typeof n.computedPosition.x < "u" && typeof n.computedPosition.y < "u" && typeof n.dimensions.width < "u" && typeof n.dimensions.height < "u" ? [
    [n.computedPosition.x + s, n.computedPosition.y + o],
    [
      n.computedPosition.x + n.dimensions.width - i,
      n.computedPosition.y + n.dimensions.height - r
    ]
  ] : !1;
}
function Gf(e, t, n, o) {
  let i = e.extent || n;
  if ((i === "parent" || !Array.isArray(i) && i?.range === "parent") && !e.expandParent)
    if (e.parentNode && o && e.dimensions.width && e.dimensions.height) {
      const r = Xf(i, e, o);
      r && (i = r);
    } else
      t(new ze(Pe.NODE_EXTENT_INVALID, e.id)), i = n;
  else if (Array.isArray(i)) {
    const r = o?.computedPosition.x || 0, s = o?.computedPosition.y || 0;
    i = [
      [i[0][0] + r, i[0][1] + s],
      [i[1][0] + r, i[1][1] + s]
    ];
  } else if (i !== "parent" && i?.range && Array.isArray(i.range)) {
    const [r, s, a, l] = ua(i.padding), u = o?.computedPosition.x || 0, c = o?.computedPosition.y || 0;
    i = [
      [i.range[0][0] + u + l, i.range[0][1] + c + r],
      [i.range[1][0] + u - s, i.range[1][1] + c - a]
    ];
  }
  return i === "parent" ? [
    [Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY],
    [Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY]
  ] : i;
}
function qf({ width: e, height: t }, n) {
  return [n[0], [n[1][0] - (e || 0), n[1][1] - (t || 0)]];
}
function Xi(e, t, n, o, i) {
  const r = qf(e.dimensions, Gf(e, n, o, i)), s = ea(t, r);
  return {
    position: {
      x: s.x - (i?.computedPosition.x || 0),
      y: s.y - (i?.computedPosition.y || 0)
    },
    computedPosition: s
  };
}
function Jt(e, t, n = ae.Left, o = !1) {
  const i = (t?.x ?? 0) + e.computedPosition.x, r = (t?.y ?? 0) + e.computedPosition.y, { width: s, height: a } = t ?? Qf(e);
  if (o)
    return { x: i + s / 2, y: r + a / 2 };
  switch (t?.position ?? n) {
    case ae.Top:
      return { x: i + s / 2, y: r };
    case ae.Right:
      return { x: i + s, y: r + a / 2 };
    case ae.Bottom:
      return { x: i + s / 2, y: r + a };
    case ae.Left:
      return { x: i, y: r + a / 2 };
  }
}
function Or(e, t) {
  return e && (t ? e.find((n) => n.id === t) : e[0]) || null;
}
function Zf({
  sourcePos: e,
  targetPos: t,
  sourceWidth: n,
  sourceHeight: o,
  targetWidth: i,
  targetHeight: r,
  width: s,
  height: a,
  viewport: l
}) {
  const u = {
    x: Math.min(e.x, t.x),
    y: Math.min(e.y, t.y),
    x2: Math.max(e.x + n, t.x + i),
    y2: Math.max(e.y + o, t.y + r)
  };
  u.x === u.x2 && (u.x2 += 1), u.y === u.y2 && (u.y2 += 1);
  const c = bo({
    x: (0 - l.x) / l.zoom,
    y: (0 - l.y) / l.zoom,
    width: s / l.zoom,
    height: a / l.zoom
  }), d = Math.max(0, Math.min(c.x2, u.x2) - Math.max(c.x, u.x)), v = Math.max(0, Math.min(c.y2, u.y2) - Math.max(c.y, u.y));
  return Math.ceil(d * v) > 0;
}
function Kf(e, t, n = !1) {
  const o = typeof e.zIndex == "number";
  let i = o ? e.zIndex : 0;
  const r = t(e.source), s = t(e.target);
  return !r || !s ? 0 : (n && (i = o ? e.zIndex : Math.max(r.computedPosition.z || 0, s.computedPosition.z || 0)), i);
}
var Pe = /* @__PURE__ */ ((e) => (e.MISSING_STYLES = "MISSING_STYLES", e.MISSING_VIEWPORT_DIMENSIONS = "MISSING_VIEWPORT_DIMENSIONS", e.NODE_INVALID = "NODE_INVALID", e.NODE_NOT_FOUND = "NODE_NOT_FOUND", e.NODE_MISSING_PARENT = "NODE_MISSING_PARENT", e.NODE_TYPE_MISSING = "NODE_TYPE_MISSING", e.NODE_EXTENT_INVALID = "NODE_EXTENT_INVALID", e.EDGE_INVALID = "EDGE_INVALID", e.EDGE_NOT_FOUND = "EDGE_NOT_FOUND", e.EDGE_SOURCE_MISSING = "EDGE_SOURCE_MISSING", e.EDGE_TARGET_MISSING = "EDGE_TARGET_MISSING", e.EDGE_TYPE_MISSING = "EDGE_TYPE_MISSING", e.EDGE_SOURCE_TARGET_SAME = "EDGE_SOURCE_TARGET_SAME", e.EDGE_SOURCE_TARGET_MISSING = "EDGE_SOURCE_TARGET_MISSING", e.EDGE_ORPHANED = "EDGE_ORPHANED", e.USEVUEFLOW_OPTIONS = "USEVUEFLOW_OPTIONS", e))(Pe || {});
const zr = {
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
class ze extends Error {
  constructor(t, ...n) {
    var o;
    super((o = zr[t]) == null ? void 0 : o.call(zr, ...n)), this.name = "VueFlowError", this.code = t, this.args = n;
  }
}
function Gi(e) {
  return "clientX" in e;
}
function Wf(e) {
  return "sourceEvent" in e;
}
function tt(e, t) {
  const n = Gi(e);
  let o, i;
  return n ? (o = e.clientX, i = e.clientY) : "touches" in e && e.touches.length > 0 ? (o = e.touches[0].clientX, i = e.touches[0].clientY) : "changedTouches" in e && e.changedTouches.length > 0 ? (o = e.changedTouches[0].clientX, i = e.changedTouches[0].clientY) : (o = 0, i = 0), {
    x: o - (t?.left ?? 0),
    y: i - (t?.top ?? 0)
  };
}
const Nn = () => {
  var e;
  return typeof navigator < "u" && ((e = navigator?.userAgent) == null ? void 0 : e.indexOf("Mac")) >= 0;
};
function Qf(e) {
  var t, n;
  return {
    width: ((t = e.dimensions) == null ? void 0 : t.width) ?? e.width ?? 0,
    height: ((n = e.dimensions) == null ? void 0 : n.height) ?? e.height ?? 0
  };
}
function Po(e, t = [1, 1]) {
  return {
    x: t[0] * Math.round(e.x / t[0]),
    y: t[1] * Math.round(e.y / t[1])
  };
}
const Jf = () => !0;
function ti(e) {
  e?.classList.remove("valid", "connecting", "vue-flow__handle-valid", "vue-flow__handle-connecting");
}
function jf(e, t, n) {
  const o = [], i = {
    x: e.x - n,
    y: e.y - n,
    width: n * 2,
    height: n * 2
  };
  for (const r of t.values())
    wo(i, _o(r)) > 0 && o.push(r);
  return o;
}
const eh = 250;
function th(e, t, n, o) {
  var i, r;
  let s = [], a = Number.POSITIVE_INFINITY;
  const l = jf(e, n, t + eh);
  for (const u of l) {
    const c = [...((i = u.handleBounds) == null ? void 0 : i.source) ?? [], ...((r = u.handleBounds) == null ? void 0 : r.target) ?? []];
    for (const d of c) {
      if (o.nodeId === d.nodeId && o.type === d.type && o.id === d.id)
        continue;
      const { x: v, y: f } = Jt(u, d, d.position, !0), m = Math.sqrt((v - e.x) ** 2 + (f - e.y) ** 2);
      m > t || (m < a ? (s = [{ ...d, x: v, y: f }], a = m) : m === a && s.push({ ...d, x: v, y: f }));
    }
  }
  if (!s.length)
    return null;
  if (s.length > 1) {
    const u = o.type === "source" ? "target" : "source";
    return s.find((c) => c.type === u) ?? s[0];
  }
  return s[0];
}
function Rr(e, {
  handle: t,
  connectionMode: n,
  fromNodeId: o,
  fromHandleId: i,
  fromType: r,
  doc: s,
  lib: a,
  flowId: l,
  isValidConnection: u = Jf
}, c, d, v, f) {
  const m = r === "target", y = t ? s.querySelector(`.${a}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`) : null, { x: C, y: E } = tt(e), O = s.elementFromPoint(C, E), b = O?.classList.contains(`${a}-flow__handle`) ? O : y, x = {
    handleDomNode: b,
    isValid: !1,
    connection: null,
    toHandle: null
  };
  if (b) {
    const B = ca(void 0, b), U = b.getAttribute("data-nodeid"), F = b.getAttribute("data-handleid"), X = b.classList.contains("connectable"), ie = b.classList.contains("connectableend");
    if (!U || !B)
      return x;
    const Y = {
      source: m ? U : o,
      sourceHandle: m ? F : i,
      target: m ? o : U,
      targetHandle: m ? i : F
    };
    x.connection = Y;
    const I = X && ie && (n === Et.Strict ? m && B === "source" || !m && B === "target" : U !== o || F !== i);
    x.isValid = I && u(Y, {
      nodes: d,
      edges: c,
      sourceNode: v(Y.source),
      targetNode: v(Y.target)
    }), x.toHandle = da(U, B, F, f, n, !0);
  }
  return x;
}
function ca(e, t) {
  return e || (t?.classList.contains("target") ? "target" : t?.classList.contains("source") ? "source" : null);
}
function nh(e, t) {
  let n = null;
  return t ? n = "valid" : e && !t && (n = "invalid"), n;
}
function oh(e, t) {
  let n = null;
  return t ? n = !0 : e && !t && (n = !1), n;
}
function da(e, t, n, o, i, r = !1) {
  var s, a, l;
  const u = o.get(e);
  if (!u)
    return null;
  const c = i === Et.Strict ? (s = u.handleBounds) == null ? void 0 : s[t] : [...((a = u.handleBounds) == null ? void 0 : a.source) ?? [], ...((l = u.handleBounds) == null ? void 0 : l.target) ?? []], d = (n ? c?.find((v) => v.id === n) : c?.[0]) ?? null;
  return d && r ? { ...d, ...Jt(u, d, d.position, !0) } : d;
}
const $i = {
  [ae.Left]: ae.Right,
  [ae.Right]: ae.Left,
  [ae.Top]: ae.Bottom,
  [ae.Bottom]: ae.Top
}, ih = ["production", "prod"];
function An(e, ...t) {
  fa() && console.warn(`[Vue Flow]: ${e}`, ...t);
}
function fa() {
  return !ih.includes("production");
}
function Br(e, t, n, o, i) {
  const r = t.querySelectorAll(`.vue-flow__handle.${e}`);
  return r?.length ? Array.from(r).map((s) => {
    const a = s.getBoundingClientRect();
    return {
      id: s.getAttribute("data-handleid"),
      type: e,
      nodeId: i,
      position: s.getAttribute("data-handlepos"),
      x: (a.left - n.left) / o,
      y: (a.top - n.top) / o,
      ...Ao(s)
    };
  }) : null;
}
function Ei(e, t, n, o, i, r = !1, s) {
  i.value = !1, e.selected ? (r || e.selected && t) && (o([e]), Ue(() => {
    s.blur();
  })) : n([e]);
}
function De(e) {
  return typeof V(e) < "u";
}
function rh(e, t, n, o) {
  if (!e || !e.source || !e.target)
    return n(new ze(Pe.EDGE_INVALID, e?.id ?? "[ID UNKNOWN]")), !1;
  let i;
  return xt(e) ? i = e : i = {
    ...e,
    id: oa(e)
  }, i = ta(i, void 0, o), Lf(i, t) ? !1 : i;
}
function sh(e, t, n, o, i) {
  if (!t.source || !t.target)
    return i(new ze(Pe.EDGE_INVALID, e.id)), !1;
  if (!n)
    return i(new ze(Pe.EDGE_NOT_FOUND, e.id)), !1;
  const { id: r, ...s } = e;
  return {
    ...s,
    id: o ? oa(t) : r,
    source: t.source,
    target: t.target,
    sourceHandle: t.sourceHandle,
    targetHandle: t.targetHandle
  };
}
function Lr(e, t, n) {
  const o = {}, i = [];
  for (let r = 0; r < e.length; ++r) {
    const s = e[r];
    if (!Ot(s)) {
      n(
        new ze(Pe.NODE_INVALID, s?.id) || `[ID UNKNOWN|INDEX ${r}]`
      );
      continue;
    }
    const a = zf(s, t(s.id), s.parentNode);
    s.parentNode && (o[s.parentNode] = !0), i[r] = a;
  }
  for (const r of i) {
    const s = t(r.parentNode) || i.find((a) => a.id === r.parentNode);
    r.parentNode && !s && n(new ze(Pe.NODE_MISSING_PARENT, r.id, r.parentNode)), (r.parentNode || o[r.id]) && (o[r.id] && (r.isParent = !0), s && (s.isParent = !0));
  }
  return i;
}
function Vr(e, t, n, o, i, r) {
  let s = i;
  const a = o.get(s) || /* @__PURE__ */ new Map();
  o.set(s, a.set(n, t)), s = `${i}-${e}`;
  const l = o.get(s) || /* @__PURE__ */ new Map();
  if (o.set(s, l.set(n, t)), r) {
    s = `${i}-${e}-${r}`;
    const u = o.get(s) || /* @__PURE__ */ new Map();
    o.set(s, u.set(n, t));
  }
}
function ni(e, t, n) {
  e.clear();
  for (const o of n) {
    const { source: i, target: r, sourceHandle: s = null, targetHandle: a = null } = o, l = { edgeId: o.id, source: i, target: r, sourceHandle: s, targetHandle: a }, u = `${i}-${s}--${r}-${a}`, c = `${r}-${a}--${i}-${s}`;
    Vr("source", l, c, e, i, s), Vr("target", l, u, e, r, a);
  }
}
function Hr(e, t) {
  if (e.size !== t.size)
    return !1;
  for (const n of e)
    if (!t.has(n))
      return !1;
  return !0;
}
function oi(e, t, n, o, i, r, s, a) {
  const l = [];
  for (const u of e) {
    const c = xt(u) ? u : rh(u, a, i, r);
    if (!c)
      continue;
    const d = n(c.source), v = n(c.target);
    if (!d || !v) {
      i(new ze(Pe.EDGE_SOURCE_TARGET_MISSING, c.id, c.source, c.target));
      continue;
    }
    if (!d) {
      i(new ze(Pe.EDGE_SOURCE_MISSING, c.id, c.source));
      continue;
    }
    if (!v) {
      i(new ze(Pe.EDGE_TARGET_MISSING, c.id, c.target));
      continue;
    }
    if (t && !t(c, {
      edges: a,
      nodes: s,
      sourceNode: d,
      targetNode: v
    })) {
      i(new ze(Pe.EDGE_INVALID, c.id));
      continue;
    }
    const f = o(c.id);
    l.push({
      ...ta(c, f, r),
      sourceNode: d,
      targetNode: v
    });
  }
  return l;
}
const Fr = Symbol("vueFlow"), ha = Symbol("nodeId"), va = Symbol("nodeRef"), ah = Symbol("edgeId"), lh = Symbol("edgeRef"), Oo = Symbol("slots");
function pa(e) {
  const {
    vueFlowRef: t,
    snapToGrid: n,
    snapGrid: o,
    noDragClassName: i,
    nodeLookup: r,
    nodeExtent: s,
    nodeDragThreshold: a,
    viewport: l,
    autoPanOnNodeDrag: u,
    autoPanSpeed: c,
    nodesDraggable: d,
    panBy: v,
    findNode: f,
    multiSelectionActive: m,
    nodesSelectionActive: y,
    selectNodesOnDrag: C,
    removeSelectedElements: E,
    addSelectedNodes: O,
    updateNodePositions: b,
    emits: x
  } = ke(), { onStart: B, onDrag: U, onStop: F, onClick: X, el: ie, disabled: Y, id: G, selectable: I, dragHandle: oe } = e, h = $t(!1);
  let k = [], p, P = null, M = { x: void 0, y: void 0 }, z = { x: 0, y: 0 }, A = null, R = !1, Z = !1, te = 0, re = !1;
  const q = dh(), W = ({ x: ce, y: he }) => {
    M = { x: ce, y: he };
    let w = !1;
    if (k = k.map((g) => {
      const S = { x: ce - g.distance.x, y: he - g.distance.y }, { computedPosition: D } = Xi(
        g,
        n.value ? Po(S, o.value) : S,
        x.error,
        s.value,
        g.parentNode ? f(g.parentNode) : void 0
      );
      return w = w || g.position.x !== D.x || g.position.y !== D.y, g.position = D, g;
    }), Z = Z || w, !!w && (b(k, !0, !0), h.value = !0, A)) {
      const [g, S] = ei({
        id: G,
        dragItems: k,
        findNode: f
      });
      U({ event: A, node: g, nodes: S });
    }
  }, J = () => {
    if (!P)
      return;
    const [ce, he] = la(z, P, c.value);
    if (ce !== 0 || he !== 0) {
      const w = {
        x: (M.x ?? 0) - ce / l.value.zoom,
        y: (M.y ?? 0) - he / l.value.zoom
      };
      v({ x: ce, y: he }) && W(w);
    }
    te = requestAnimationFrame(J);
  }, fe = (ce, he) => {
    R = !0;
    const w = f(G);
    !C.value && !m.value && w && (w.selected || E()), w && we(I) && C.value && Ei(
      w,
      m.value,
      O,
      E,
      y,
      !1,
      he
    );
    const g = q(ce.sourceEvent);
    if (M = g, k = Uf(r.value, d.value, g, G), k.length) {
      const [S, D] = ei({
        id: G,
        dragItems: k,
        findNode: f
      });
      B({ event: ce.sourceEvent, node: S, nodes: D });
    }
  }, ye = (ce, he) => {
    var w;
    ce.sourceEvent.type === "touchmove" && ce.sourceEvent.touches.length > 1 || (Z = !1, a.value === 0 && fe(ce, he), M = q(ce.sourceEvent), P = ((w = t.value) == null ? void 0 : w.getBoundingClientRect()) || null, z = tt(ce.sourceEvent, P));
  }, ve = (ce, he) => {
    const w = q(ce.sourceEvent);
    if (!re && R && u.value && (re = !0, J()), !R) {
      const g = w.xSnapped - (M.x ?? 0), S = w.ySnapped - (M.y ?? 0);
      Math.sqrt(g * g + S * S) > a.value && fe(ce, he);
    }
    (M.x !== w.xSnapped || M.y !== w.ySnapped) && k.length && R && (A = ce.sourceEvent, z = tt(ce.sourceEvent, P), W(w));
  }, be = (ce) => {
    let he = !1;
    if (!R && !h.value && !m.value) {
      const w = ce.sourceEvent, g = q(w), S = g.xSnapped - (M.x ?? 0), D = g.ySnapped - (M.y ?? 0), T = Math.sqrt(S * S + D * D);
      T !== 0 && T <= a.value && (X?.(w), he = !0);
    }
    if (k.length && !he) {
      Z && (b(k, !1, !1), Z = !1);
      const [w, g] = ei({
        id: G,
        dragItems: k,
        findNode: f
      });
      F({ event: ce.sourceEvent, node: w, nodes: g });
    }
    k = [], h.value = !1, re = !1, R = !1, M = { x: void 0, y: void 0 }, cancelAnimationFrame(te);
  };
  return Ce([() => we(Y), ie], ([ce, he], w, g) => {
    if (he) {
      const S = Ze(he);
      ce || (p = Pc().on("start", (D) => ye(D, he)).on("drag", (D) => ve(D, he)).on("end", (D) => be(D)).filter((D) => {
        const T = D.target, Q = we(oe);
        return !D.button && (!i.value || !Pr(T, `.${i.value}`, he) && (!Q || Pr(T, Q, he)));
      }), S.call(p)), g(() => {
        S.on(".drag", null), p && (p.on("start", null), p.on("drag", null), p.on("end", null));
      });
    }
  }), h;
}
function uh() {
  return {
    doubleClick: ne(),
    click: ne(),
    mouseEnter: ne(),
    mouseMove: ne(),
    mouseLeave: ne(),
    contextMenu: ne(),
    updateStart: ne(),
    update: ne(),
    updateEnd: ne()
  };
}
function ch(e, t) {
  const n = uh();
  return n.doubleClick.on((o) => {
    var i, r;
    t.edgeDoubleClick(o), (r = (i = e.events) == null ? void 0 : i.doubleClick) == null || r.call(i, o);
  }), n.click.on((o) => {
    var i, r;
    t.edgeClick(o), (r = (i = e.events) == null ? void 0 : i.click) == null || r.call(i, o);
  }), n.mouseEnter.on((o) => {
    var i, r;
    t.edgeMouseEnter(o), (r = (i = e.events) == null ? void 0 : i.mouseEnter) == null || r.call(i, o);
  }), n.mouseMove.on((o) => {
    var i, r;
    t.edgeMouseMove(o), (r = (i = e.events) == null ? void 0 : i.mouseMove) == null || r.call(i, o);
  }), n.mouseLeave.on((o) => {
    var i, r;
    t.edgeMouseLeave(o), (r = (i = e.events) == null ? void 0 : i.mouseLeave) == null || r.call(i, o);
  }), n.contextMenu.on((o) => {
    var i, r;
    t.edgeContextMenu(o), (r = (i = e.events) == null ? void 0 : i.contextMenu) == null || r.call(i, o);
  }), n.updateStart.on((o) => {
    var i, r;
    t.edgeUpdateStart(o), (r = (i = e.events) == null ? void 0 : i.updateStart) == null || r.call(i, o);
  }), n.update.on((o) => {
    var i, r;
    t.edgeUpdate(o), (r = (i = e.events) == null ? void 0 : i.update) == null || r.call(i, o);
  }), n.updateEnd.on((o) => {
    var i, r;
    t.edgeUpdateEnd(o), (r = (i = e.events) == null ? void 0 : i.updateEnd) == null || r.call(i, o);
  }), Object.entries(n).reduce(
    (o, [i, r]) => (o.emit[i] = r.trigger, o.on[i] = r.on, o),
    { emit: {}, on: {} }
  );
}
function dh() {
  const { viewport: e, snapGrid: t, snapToGrid: n, vueFlowRef: o } = ke();
  return (i) => {
    var r;
    const s = ((r = o.value) == null ? void 0 : r.getBoundingClientRect()) ?? { left: 0, top: 0 }, a = Wf(i) ? i.sourceEvent : i, { x: l, y: u } = tt(a, s), c = xn({ x: l, y: u }, e.value), { x: d, y: v } = n.value ? Po(c, t.value) : c;
    return {
      xSnapped: d,
      ySnapped: v,
      ...c
    };
  };
}
function Un() {
  return !0;
}
function ga({
  handleId: e,
  nodeId: t,
  type: n,
  isValidConnection: o,
  edgeUpdaterType: i,
  onEdgeUpdate: r,
  onEdgeUpdateEnd: s
}) {
  const {
    id: a,
    vueFlowRef: l,
    connectionMode: u,
    connectionRadius: c,
    connectOnClick: d,
    connectionClickStartHandle: v,
    nodesConnectable: f,
    autoPanOnConnect: m,
    autoPanSpeed: y,
    findNode: C,
    panBy: E,
    startConnection: O,
    updateConnection: b,
    endConnection: x,
    emits: B,
    viewport: U,
    edges: F,
    nodes: X,
    isValidConnection: ie,
    nodeLookup: Y
  } = ke();
  let G = null, I = !1, oe = null;
  function h(p) {
    var P;
    const M = we(n) === "target", z = Gi(p), A = Nr(p.target), R = p.currentTarget;
    if (R && (z && p.button === 0 || !z)) {
      let Z = function(se) {
        w = tt(se, be), W = th(
          xn(w, U.value, !1, [1, 1]),
          c.value,
          Y.value,
          D
        ), g || (S(), g = !0);
        const de = Rr(
          se,
          {
            handle: W,
            connectionMode: u.value,
            fromNodeId: we(t),
            fromHandleId: we(e),
            fromType: M ? "target" : "source",
            isValidConnection: q,
            doc: A,
            lib: "vue",
            flowId: a,
            nodeLookup: Y.value
          },
          F.value,
          X.value,
          C,
          Y.value
        );
        oe = de.handleDomNode, G = de.connection, I = oh(!!W, de.isValid);
        const _e = {
          // from stays the same
          ...le,
          isValid: I,
          to: de.toHandle && I ? En({ x: de.toHandle.x, y: de.toHandle.y }, U.value) : w,
          toHandle: de.toHandle,
          toPosition: I && de.toHandle ? de.toHandle.position : $i[D.position],
          toNode: de.toHandle ? Y.value.get(de.toHandle.nodeId) : null
        };
        if (I && W && le?.toHandle && _e.toHandle && le.toHandle.type === _e.toHandle.type && le.toHandle.nodeId === _e.toHandle.nodeId && le.toHandle.id === _e.toHandle.id && le.to.x === _e.to.x && le.to.y === _e.to.y)
          return;
        const $e = W ?? de.toHandle;
        if (b(
          $e && I ? En(
            {
              x: $e.x,
              y: $e.y
            },
            U.value
          ) : w,
          $e,
          nh(!!$e, I)
        ), le = _e, !W && !I && !oe)
          return ti(he);
        G && G.source !== G.target && oe && (ti(he), he = oe, oe.classList.add("connecting", "vue-flow__handle-connecting"), oe.classList.toggle("valid", !!I), oe.classList.toggle("vue-flow__handle-valid", !!I));
      }, te = function(se) {
        "touches" in se && se.touches.length > 0 || ((W || oe) && G && I && (r ? r(se, G) : B.connect(G)), B.connectEnd(se), i && s?.(se), ti(he), cancelAnimationFrame(J), x(se), g = !1, I = !1, G = null, oe = null, A.removeEventListener("mousemove", Z), A.removeEventListener("mouseup", te), A.removeEventListener("touchmove", Z), A.removeEventListener("touchend", te));
      };
      const re = C(we(t));
      let q = we(o) || ie.value || Un;
      !q && re && (q = (M ? re.isValidSourcePos : re.isValidTargetPos) || Un);
      let W, J = 0;
      const { x: fe, y: ye } = tt(p), ve = ca(we(i), R), be = (P = l.value) == null ? void 0 : P.getBoundingClientRect();
      if (!be || !ve)
        return;
      const ce = da(we(t), ve, we(e), Y.value, u.value);
      if (!ce)
        return;
      let he, w = tt(p, be), g = !1;
      const S = () => {
        if (!m.value)
          return;
        const [se, de] = la(w, be, y.value);
        E({ x: se, y: de }), J = requestAnimationFrame(S);
      }, D = {
        ...ce,
        nodeId: we(t),
        type: ve,
        position: ce.position
      }, T = Y.value.get(we(t)), j = {
        inProgress: !0,
        isValid: null,
        from: Jt(T, D, ae.Left, !0),
        fromHandle: D,
        fromPosition: D.position,
        fromNode: T,
        to: w,
        toHandle: null,
        toPosition: $i[D.position],
        toNode: null
      };
      O(
        {
          nodeId: we(t),
          id: we(e),
          type: ve,
          position: R?.getAttribute("data-handlepos") || ae.Top,
          ...w
        },
        {
          x: fe - be.left,
          y: ye - be.top
        }
      ), B.connectStart({ event: p, nodeId: we(t), handleId: we(e), handleType: ve });
      let le = j;
      A.addEventListener("mousemove", Z), A.addEventListener("mouseup", te), A.addEventListener("touchmove", Z), A.addEventListener("touchend", te);
    }
  }
  function k(p) {
    var P, M;
    if (!d.value)
      return;
    const z = we(n) === "target";
    if (!v.value) {
      B.clickConnectStart({ event: p, nodeId: we(t), handleId: we(e) }), O(
        {
          nodeId: we(t),
          type: we(n),
          id: we(e),
          position: ae.Top,
          ...tt(p)
        },
        void 0,
        !0
      );
      return;
    }
    let A = we(o) || ie.value || Un;
    const R = C(we(t));
    if (!A && R && (A = (z ? R.isValidSourcePos : R.isValidTargetPos) || Un), R && (typeof R.connectable > "u" ? f.value : R.connectable) === !1)
      return;
    const Z = Nr(p.target), te = Rr(
      p,
      {
        handle: {
          nodeId: we(t),
          id: we(e),
          type: we(n),
          position: ae.Top,
          ...tt(p)
        },
        connectionMode: u.value,
        fromNodeId: v.value.nodeId,
        fromHandleId: v.value.id ?? null,
        fromType: v.value.type,
        isValidConnection: A,
        doc: Z,
        lib: "vue",
        flowId: a,
        nodeLookup: Y.value
      },
      F.value,
      X.value,
      C,
      Y.value
    ), re = ((P = te.connection) == null ? void 0 : P.source) === ((M = te.connection) == null ? void 0 : M.target);
    te.isValid && te.connection && !re && B.connect(te.connection), B.clickConnectEnd(p), x(p, !0);
  }
  return {
    handlePointerDown: h,
    handleClick: k
  };
}
function fh() {
  return Ft(ha, "");
}
function ma(e) {
  const t = e ?? fh() ?? "", n = Ft(va, Ee(null)), { findNode: o, edges: i, emits: r } = ke(), s = o(t);
  return s || r.error(new ze(Pe.NODE_NOT_FOUND, t)), {
    id: t,
    nodeEl: n,
    node: s,
    parentNode: ue(() => o(s.parentNode)),
    connectedEdges: ue(() => Mt([s], i.value))
  };
}
function hh() {
  return {
    doubleClick: ne(),
    click: ne(),
    mouseEnter: ne(),
    mouseMove: ne(),
    mouseLeave: ne(),
    contextMenu: ne(),
    dragStart: ne(),
    drag: ne(),
    dragStop: ne()
  };
}
function vh(e, t) {
  const n = hh();
  return n.doubleClick.on((o) => {
    var i, r;
    t.nodeDoubleClick(o), (r = (i = e.events) == null ? void 0 : i.doubleClick) == null || r.call(i, o);
  }), n.click.on((o) => {
    var i, r;
    t.nodeClick(o), (r = (i = e.events) == null ? void 0 : i.click) == null || r.call(i, o);
  }), n.mouseEnter.on((o) => {
    var i, r;
    t.nodeMouseEnter(o), (r = (i = e.events) == null ? void 0 : i.mouseEnter) == null || r.call(i, o);
  }), n.mouseMove.on((o) => {
    var i, r;
    t.nodeMouseMove(o), (r = (i = e.events) == null ? void 0 : i.mouseMove) == null || r.call(i, o);
  }), n.mouseLeave.on((o) => {
    var i, r;
    t.nodeMouseLeave(o), (r = (i = e.events) == null ? void 0 : i.mouseLeave) == null || r.call(i, o);
  }), n.contextMenu.on((o) => {
    var i, r;
    t.nodeContextMenu(o), (r = (i = e.events) == null ? void 0 : i.contextMenu) == null || r.call(i, o);
  }), n.dragStart.on((o) => {
    var i, r;
    t.nodeDragStart(o), (r = (i = e.events) == null ? void 0 : i.dragStart) == null || r.call(i, o);
  }), n.drag.on((o) => {
    var i, r;
    t.nodeDrag(o), (r = (i = e.events) == null ? void 0 : i.drag) == null || r.call(i, o);
  }), n.dragStop.on((o) => {
    var i, r;
    t.nodeDragStop(o), (r = (i = e.events) == null ? void 0 : i.dragStop) == null || r.call(i, o);
  }), Object.entries(n).reduce(
    (o, [i, r]) => (o.emit[i] = r.trigger, o.on[i] = r.on, o),
    { emit: {}, on: {} }
  );
}
function ya() {
  const { getSelectedNodes: e, nodeExtent: t, updateNodePositions: n, findNode: o, snapGrid: i, snapToGrid: r, nodesDraggable: s, emits: a } = ke();
  return (l, u = !1) => {
    const c = r.value ? i.value[0] : 5, d = r.value ? i.value[1] : 5, v = u ? 4 : 1, f = l.x * c * v, m = l.y * d * v, y = [];
    for (const C of e.value)
      if (C.draggable || s && typeof C.draggable > "u") {
        const E = { x: C.computedPosition.x + f, y: C.computedPosition.y + m }, { position: O } = Xi(
          C,
          E,
          a.error,
          t.value,
          C.parentNode ? o(C.parentNode) : void 0
        );
        y.push({
          id: C.id,
          position: O,
          from: C.position,
          distance: { x: l.x, y: l.y },
          dimensions: C.dimensions
        });
      }
    n(y, !0, !1);
  };
}
const Xn = 0.1, ph = (e) => ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
function gt() {
  return An("Viewport not initialized yet."), Promise.resolve(!1);
}
const gh = {
  zoomIn: gt,
  zoomOut: gt,
  zoomTo: gt,
  fitView: gt,
  setCenter: gt,
  fitBounds: gt,
  project: (e) => e,
  screenToFlowCoordinate: (e) => e,
  flowToScreenCoordinate: (e) => e,
  setViewport: gt,
  setTransform: gt,
  getViewport: () => ({ x: 0, y: 0, zoom: 1 }),
  getTransform: () => ({ x: 0, y: 0, zoom: 1 }),
  viewportInitialized: !1
};
function mh(e) {
  function t(o, i) {
    return new Promise((r) => {
      e.d3Selection && e.d3Zoom ? e.d3Zoom.interpolate(i?.interpolate === "linear" ? pn : to).scaleBy(
        ii(e.d3Selection, i?.duration, i?.ease, () => {
          r(!0);
        }),
        o
      ) : r(!1);
    });
  }
  function n(o, i, r, s) {
    return new Promise((a) => {
      var l;
      const { x: u, y: c } = ea({ x: -o, y: -i }, e.translateExtent), d = Qt.translate(-u, -c).scale(r);
      e.d3Selection && e.d3Zoom ? (l = e.d3Zoom) == null || l.interpolate(s?.interpolate === "linear" ? pn : to).transform(
        ii(e.d3Selection, s?.duration, s?.ease, () => {
          a(!0);
        }),
        d
      ) : a(!1);
    });
  }
  return ue(() => e.d3Zoom && e.d3Selection && e.dimensions.width && e.dimensions.height ? {
    viewportInitialized: !0,
    // todo: allow passing scale as option
    zoomIn: (i) => t(1.2, i),
    zoomOut: (i) => t(1 / 1.2, i),
    zoomTo: (i, r) => new Promise((s) => {
      e.d3Selection && e.d3Zoom ? e.d3Zoom.interpolate(r?.interpolate === "linear" ? pn : to).scaleTo(
        ii(e.d3Selection, r?.duration, r?.ease, () => {
          s(!0);
        }),
        i
      ) : s(!1);
    }),
    setViewport: (i, r) => n(i.x, i.y, i.zoom, r),
    setTransform: (i, r) => n(i.x, i.y, i.zoom, r),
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
    fitView: (i = {
      padding: Xn,
      includeHiddenNodes: !1,
      duration: 0
    }) => {
      var r, s;
      const a = [];
      for (const v of e.nodes)
        v.dimensions.width && v.dimensions.height && (i?.includeHiddenNodes || !v.hidden) && (!((r = i.nodes) != null && r.length) || (s = i.nodes) != null && s.length && i.nodes.includes(v.id)) && a.push(v);
      if (!a.length)
        return Promise.resolve(!1);
      const l = Ui(a), { x: u, y: c, zoom: d } = Cr(
        l,
        e.dimensions.width,
        e.dimensions.height,
        i.minZoom ?? e.minZoom,
        i.maxZoom ?? e.maxZoom,
        i.padding ?? Xn
      );
      return n(u, c, d, i);
    },
    setCenter: (i, r, s) => {
      const a = typeof s?.zoom < "u" ? s.zoom : e.maxZoom, l = e.dimensions.width / 2 - i * a, u = e.dimensions.height / 2 - r * a;
      return n(l, u, a, s);
    },
    fitBounds: (i, r = { padding: Xn }) => {
      const { x: s, y: a, zoom: l } = Cr(
        i,
        e.dimensions.width,
        e.dimensions.height,
        e.minZoom,
        e.maxZoom,
        r.padding ?? Xn
      );
      return n(s, a, l, r);
    },
    project: (i) => xn(i, e.viewport, e.snapToGrid, e.snapGrid),
    screenToFlowCoordinate: (i) => {
      if (e.vueFlowRef) {
        const { x: r, y: s } = e.vueFlowRef.getBoundingClientRect(), a = {
          x: i.x - r,
          y: i.y - s
        };
        return xn(a, e.viewport, e.snapToGrid, e.snapGrid);
      }
      return { x: 0, y: 0 };
    },
    flowToScreenCoordinate: (i) => {
      if (e.vueFlowRef) {
        const { x: r, y: s } = e.vueFlowRef.getBoundingClientRect(), a = {
          x: i.x + r,
          y: i.y + s
        };
        return En(a, e.viewport);
      }
      return { x: 0, y: 0 };
    }
  } : gh);
}
function ii(e, t = 0, n = ph, o = () => {
}) {
  const i = typeof t == "number" && t > 0;
  return i || o(), i ? e.transition().duration(t).ease(n).on("end", o) : e;
}
function yh(e, t, n) {
  const o = gs(!0);
  return o.run(() => {
    const i = () => {
      o.run(() => {
        let y, C, E = !!(n.nodes.value.length || n.edges.value.length);
        y = Yt([e.modelValue, () => {
          var O, b;
          return (b = (O = e.modelValue) == null ? void 0 : O.value) == null ? void 0 : b.length;
        }], ([O]) => {
          O && Array.isArray(O) && (C?.pause(), n.setElements(O), !C && !E && O.length ? E = !0 : C?.resume());
        }), C = Yt(
          [n.nodes, n.edges, () => n.edges.value.length, () => n.nodes.value.length],
          ([O, b]) => {
            var x;
            (x = e.modelValue) != null && x.value && Array.isArray(e.modelValue.value) && (y?.pause(), e.modelValue.value = [...O, ...b], Ue(() => {
              y?.resume();
            }));
          },
          { immediate: E }
        ), Jn(() => {
          y?.stop(), C?.stop();
        });
      });
    }, r = () => {
      o.run(() => {
        let y, C, E = !!n.nodes.value.length;
        y = Yt([e.nodes, () => {
          var O, b;
          return (b = (O = e.nodes) == null ? void 0 : O.value) == null ? void 0 : b.length;
        }], ([O]) => {
          O && Array.isArray(O) && (C?.pause(), n.setNodes(O), !C && !E && O.length ? E = !0 : C?.resume());
        }), C = Yt(
          [n.nodes, () => n.nodes.value.length],
          ([O]) => {
            var b;
            (b = e.nodes) != null && b.value && Array.isArray(e.nodes.value) && (y?.pause(), e.nodes.value = [...O], Ue(() => {
              y?.resume();
            }));
          },
          { immediate: E }
        ), Jn(() => {
          y?.stop(), C?.stop();
        });
      });
    }, s = () => {
      o.run(() => {
        let y, C, E = !!n.edges.value.length;
        y = Yt([e.edges, () => {
          var O, b;
          return (b = (O = e.edges) == null ? void 0 : O.value) == null ? void 0 : b.length;
        }], ([O]) => {
          O && Array.isArray(O) && (C?.pause(), n.setEdges(O), !C && !E && O.length ? E = !0 : C?.resume());
        }), C = Yt(
          [n.edges, () => n.edges.value.length],
          ([O]) => {
            var b;
            (b = e.edges) != null && b.value && Array.isArray(e.edges.value) && (y?.pause(), e.edges.value = [...O], Ue(() => {
              y?.resume();
            }));
          },
          { immediate: E }
        ), Jn(() => {
          y?.stop(), C?.stop();
        });
      });
    }, a = () => {
      o.run(() => {
        Ce(
          () => t.maxZoom,
          () => {
            t.maxZoom && De(t.maxZoom) && n.setMaxZoom(t.maxZoom);
          },
          {
            immediate: !0
          }
        );
      });
    }, l = () => {
      o.run(() => {
        Ce(
          () => t.minZoom,
          () => {
            t.minZoom && De(t.minZoom) && n.setMinZoom(t.minZoom);
          },
          { immediate: !0 }
        );
      });
    }, u = () => {
      o.run(() => {
        Ce(
          () => t.translateExtent,
          () => {
            t.translateExtent && De(t.translateExtent) && n.setTranslateExtent(t.translateExtent);
          },
          {
            immediate: !0
          }
        );
      });
    }, c = () => {
      o.run(() => {
        Ce(
          () => t.nodeExtent,
          () => {
            t.nodeExtent && De(t.nodeExtent) && n.setNodeExtent(t.nodeExtent);
          },
          {
            immediate: !0
          }
        );
      });
    }, d = () => {
      o.run(() => {
        Ce(
          () => t.applyDefault,
          () => {
            De(t.applyDefault) && (n.applyDefault.value = t.applyDefault);
          },
          {
            immediate: !0
          }
        );
      });
    }, v = () => {
      o.run(() => {
        const y = async (C) => {
          let E = C;
          typeof t.autoConnect == "function" && (E = await t.autoConnect(C)), E !== !1 && n.addEdges([E]);
        };
        Ce(
          () => t.autoConnect,
          () => {
            De(t.autoConnect) && (n.autoConnect.value = t.autoConnect);
          },
          { immediate: !0 }
        ), Ce(
          n.autoConnect,
          (C, E, O) => {
            C ? n.onConnect(y) : n.hooks.value.connect.off(y), O(() => {
              n.hooks.value.connect.off(y);
            });
          },
          { immediate: !0 }
        );
      });
    }, f = () => {
      const y = [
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
      for (const C of Object.keys(t)) {
        const E = C;
        if (!y.includes(E)) {
          const O = xe(() => t[E]), b = n[E];
          Pi(b) && o.run(() => {
            Ce(
              O,
              (x) => {
                De(x) && (b.value = x);
              },
              { immediate: !0 }
            );
          });
        }
      }
    };
    (() => {
      i(), r(), s(), l(), a(), u(), c(), d(), v(), f();
    })();
  }), () => o.stop();
}
function _h() {
  return {
    edgesChange: ne(),
    nodesChange: ne(),
    nodeDoubleClick: ne(),
    nodeClick: ne(),
    nodeMouseEnter: ne(),
    nodeMouseMove: ne(),
    nodeMouseLeave: ne(),
    nodeContextMenu: ne(),
    nodeDragStart: ne(),
    nodeDrag: ne(),
    nodeDragStop: ne(),
    nodesInitialized: ne(),
    miniMapNodeClick: ne(),
    miniMapNodeDoubleClick: ne(),
    miniMapNodeMouseEnter: ne(),
    miniMapNodeMouseMove: ne(),
    miniMapNodeMouseLeave: ne(),
    connect: ne(),
    connectStart: ne(),
    connectEnd: ne(),
    clickConnectStart: ne(),
    clickConnectEnd: ne(),
    paneReady: ne(),
    init: ne(),
    move: ne(),
    moveStart: ne(),
    moveEnd: ne(),
    selectionDragStart: ne(),
    selectionDrag: ne(),
    selectionDragStop: ne(),
    selectionContextMenu: ne(),
    selectionStart: ne(),
    selectionEnd: ne(),
    viewportChangeStart: ne(),
    viewportChange: ne(),
    viewportChangeEnd: ne(),
    paneScroll: ne(),
    paneClick: ne(),
    paneContextMenu: ne(),
    paneMouseEnter: ne(),
    paneMouseMove: ne(),
    paneMouseLeave: ne(),
    edgeContextMenu: ne(),
    edgeMouseEnter: ne(),
    edgeMouseMove: ne(),
    edgeMouseLeave: ne(),
    edgeDoubleClick: ne(),
    edgeClick: ne(),
    edgeUpdateStart: ne(),
    edgeUpdate: ne(),
    edgeUpdateEnd: ne(),
    updateNodeInternals: ne(),
    error: ne((e) => An(e.message))
  };
}
function wh(e, t) {
  const n = nn();
  Nl(() => {
    for (const [i, r] of Object.entries(t.value)) {
      const s = (a) => {
        e(i, a);
      };
      r.setEmitter(s), yn(r.removeEmitter), r.setHasEmitListeners(() => o(i)), yn(r.removeHasEmitListeners);
    }
  });
  function o(i) {
    var r;
    const s = bh(i);
    return !!((r = n?.vnode.props) == null ? void 0 : r[s]);
  }
}
function bh(e) {
  const [t, ...n] = e.split(":");
  return `on${t.replace(/(?:^|-)(\w)/g, (i, r) => r.toUpperCase())}${n.length ? `:${n.join(":")}` : ""}`;
}
function _a() {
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
    selectionMode: Yi.Full,
    paneDragging: !1,
    preventScrolling: !0,
    zoomOnScroll: !0,
    zoomOnPinch: !0,
    zoomOnDoubleClick: !0,
    panOnScroll: !1,
    panOnScrollSpeed: 0.5,
    panOnScrollMode: gn.Free,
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
      type: kt.Bezier,
      style: {}
    },
    connectionMode: Et.Loose,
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
    multiSelectionKeyCode: Nn() ? "Meta" : "Control",
    zoomActivationKeyCode: Nn() ? "Meta" : "Control",
    deleteKeyCode: "Backspace",
    panActivationKeyCode: "Space",
    hooks: _h(),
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
const $h = [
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
function Eh(e, t, n) {
  const o = mh(e), i = (w) => {
    const g = w ?? [];
    e.hooks.updateNodeInternals.trigger(g);
  }, r = (w) => Bf(w, e.nodes, e.edges), s = (w) => Rf(w, e.nodes, e.edges), a = (w) => Mt(w, e.edges), l = ({ id: w, type: g, nodeId: S }) => {
    var D;
    const T = w ? `-${g}-${w}` : `-${g}`;
    return Array.from(((D = e.connectionLookup.get(`${S}${T}`)) == null ? void 0 : D.values()) ?? []);
  }, u = (w) => {
    if (w)
      return t.value.get(w);
  }, c = (w) => {
    if (w)
      return n.value.get(w);
  }, d = (w, g, S) => {
    var D, T;
    const Q = [];
    for (const j of w) {
      const le = {
        id: j.id,
        type: "position",
        dragging: S,
        from: j.from
      };
      if (g && (le.position = j.position, j.parentNode)) {
        const se = u(j.parentNode);
        le.position = {
          x: le.position.x - (((D = se?.computedPosition) == null ? void 0 : D.x) ?? 0),
          y: le.position.y - (((T = se?.computedPosition) == null ? void 0 : T.y) ?? 0)
        };
      }
      Q.push(le);
    }
    Q?.length && e.hooks.nodesChange.trigger(Q);
  }, v = (w) => {
    if (!e.vueFlowRef)
      return;
    const g = e.vueFlowRef.querySelector(".vue-flow__transformationpane");
    if (!g)
      return;
    const S = window.getComputedStyle(g), { m22: D } = new window.DOMMatrixReadOnly(S.transform), T = [];
    for (const Q of w) {
      const j = Q, le = u(j.id);
      if (le) {
        const se = Ao(j.nodeElement);
        if (!!(se.width && se.height && (le.dimensions.width !== se.width || le.dimensions.height !== se.height || j.forceUpdate))) {
          const _e = j.nodeElement.getBoundingClientRect();
          le.dimensions = se, le.handleBounds.source = Br("source", j.nodeElement, _e, D, le.id), le.handleBounds.target = Br("target", j.nodeElement, _e, D, le.id), T.push({
            id: le.id,
            type: "dimensions",
            dimensions: se
          });
        }
      }
    }
    !e.fitViewOnInitDone && e.fitViewOnInit && o.value.fitView().then(() => {
      e.fitViewOnInitDone = !0;
    }), T.length && e.hooks.nodesChange.trigger(T);
  }, f = (w, g) => {
    const S = /* @__PURE__ */ new Set(), D = /* @__PURE__ */ new Set();
    for (const j of w)
      Ot(j) ? S.add(j.id) : xt(j) && D.add(j.id);
    const T = _t(t.value, S, !0), Q = _t(n.value, D);
    if (e.multiSelectionActive) {
      for (const j of S)
        T.push(mt(j, g));
      for (const j of D)
        Q.push(mt(j, g));
    }
    T.length && e.hooks.nodesChange.trigger(T), Q.length && e.hooks.edgesChange.trigger(Q);
  }, m = (w) => {
    if (e.multiSelectionActive) {
      const g = w.map((S) => mt(S.id, !0));
      e.hooks.nodesChange.trigger(g);
      return;
    }
    e.hooks.nodesChange.trigger(_t(t.value, new Set(w.map((g) => g.id)), !0)), e.hooks.edgesChange.trigger(_t(n.value));
  }, y = (w) => {
    if (e.multiSelectionActive) {
      const g = w.map((S) => mt(S.id, !0));
      e.hooks.edgesChange.trigger(g);
      return;
    }
    e.hooks.edgesChange.trigger(_t(n.value, new Set(w.map((g) => g.id)))), e.hooks.nodesChange.trigger(_t(t.value, /* @__PURE__ */ new Set(), !0));
  }, C = (w) => {
    f(w, !0);
  }, E = (w) => {
    const S = (w || e.nodes).map((D) => (D.selected = !1, mt(D.id, !1)));
    e.hooks.nodesChange.trigger(S);
  }, O = (w) => {
    const S = (w || e.edges).map((D) => (D.selected = !1, mt(D.id, !1)));
    e.hooks.edgesChange.trigger(S);
  }, b = (w) => {
    if (!w || !w.length)
      return f([], !1);
    const g = w.reduce(
      (S, D) => {
        const T = mt(D.id, !1);
        return Ot(D) ? S.nodes.push(T) : S.edges.push(T), S;
      },
      { nodes: [], edges: [] }
    );
    g.nodes.length && e.hooks.nodesChange.trigger(g.nodes), g.edges.length && e.hooks.edgesChange.trigger(g.edges);
  }, x = (w) => {
    var g;
    (g = e.d3Zoom) == null || g.scaleExtent([w, e.maxZoom]), e.minZoom = w;
  }, B = (w) => {
    var g;
    (g = e.d3Zoom) == null || g.scaleExtent([e.minZoom, w]), e.maxZoom = w;
  }, U = (w) => {
    var g;
    (g = e.d3Zoom) == null || g.translateExtent(w), e.translateExtent = w;
  }, F = (w) => {
    e.nodeExtent = w, i();
  }, X = (w) => {
    var g;
    (g = e.d3Zoom) == null || g.clickDistance(w);
  }, ie = (w) => {
    e.nodesDraggable = w, e.nodesConnectable = w, e.elementsSelectable = w;
  }, Y = (w) => {
    const g = w instanceof Function ? w(e.nodes) : w;
    !e.initialized && !g.length || (e.nodes = Lr(g, u, e.hooks.error.trigger));
  }, G = (w) => {
    const g = w instanceof Function ? w(e.edges) : w;
    if (!e.initialized && !g.length)
      return;
    const S = oi(
      g,
      e.isValidConnection,
      u,
      c,
      e.hooks.error.trigger,
      e.defaultEdgeOptions,
      e.nodes,
      e.edges
    );
    ni(e.connectionLookup, n.value, S), e.edges = S;
  }, I = (w) => {
    const g = w instanceof Function ? w([...e.nodes, ...e.edges]) : w;
    !e.initialized && !g.length || (Y(g.filter(Ot)), G(g.filter(xt)));
  }, oe = (w) => {
    let g = w instanceof Function ? w(e.nodes) : w;
    g = Array.isArray(g) ? g : [g];
    const S = Lr(g, u, e.hooks.error.trigger), D = [];
    for (const T of S)
      D.push(Tr(T));
    D.length && e.hooks.nodesChange.trigger(D);
  }, h = (w) => {
    let g = w instanceof Function ? w(e.edges) : w;
    g = Array.isArray(g) ? g : [g];
    const S = oi(
      g,
      e.isValidConnection,
      u,
      c,
      e.hooks.error.trigger,
      e.defaultEdgeOptions,
      e.nodes,
      e.edges
    ), D = [];
    for (const T of S)
      D.push(Tr(T));
    D.length && e.hooks.edgesChange.trigger(D);
  }, k = (w, g = !0, S = !1) => {
    const D = w instanceof Function ? w(e.nodes) : w, T = Array.isArray(D) ? D : [D], Q = [], j = [];
    function le(de) {
      const _e = a(de);
      for (const $e of _e)
        (!De($e.deletable) || $e.deletable) && j.push(Dr($e.id, $e.source, $e.target, $e.sourceHandle, $e.targetHandle));
    }
    function se(de) {
      const _e = [];
      for (const $e of e.nodes)
        $e.parentNode === de && _e.push($e);
      if (_e.length) {
        for (const $e of _e)
          Q.push(Ir($e.id));
        g && le(_e);
        for (const $e of _e)
          se($e.id);
      }
    }
    for (const de of T) {
      const _e = typeof de == "string" ? u(de) : de;
      _e && (De(_e.deletable) && !_e.deletable || (Q.push(Ir(_e.id)), g && le([_e]), S && se(_e.id)));
    }
    j.length && e.hooks.edgesChange.trigger(j), Q.length && e.hooks.nodesChange.trigger(Q);
  }, p = (w) => {
    const g = w instanceof Function ? w(e.edges) : w, S = Array.isArray(g) ? g : [g], D = [];
    for (const T of S) {
      const Q = typeof T == "string" ? c(T) : T;
      Q && (De(Q.deletable) && !Q.deletable || D.push(
        Dr(
          typeof T == "string" ? T : T.id,
          Q.source,
          Q.target,
          Q.sourceHandle,
          Q.targetHandle
        )
      ));
    }
    e.hooks.edgesChange.trigger(D);
  }, P = (w, g, S = !0) => {
    const D = c(w.id);
    if (!D)
      return !1;
    const T = e.edges.indexOf(D), Q = sh(w, g, D, S, e.hooks.error.trigger);
    if (Q) {
      const [j] = oi(
        [Q],
        e.isValidConnection,
        u,
        c,
        e.hooks.error.trigger,
        e.defaultEdgeOptions,
        e.nodes,
        e.edges
      );
      return e.edges = e.edges.map((le, se) => se === T ? j : le), ni(e.connectionLookup, n.value, [j]), j;
    }
    return !1;
  }, M = (w, g, S = { replace: !1 }) => {
    const D = c(w);
    if (!D)
      return;
    const T = typeof g == "function" ? g(D) : g;
    D.data = S.replace ? T : { ...D.data, ...T };
  }, z = (w) => Mr(w, e.nodes), A = (w) => {
    const g = Mr(w, e.edges);
    return ni(e.connectionLookup, n.value, g), g;
  }, R = (w, g, S = { replace: !1 }) => {
    const D = u(w);
    if (!D)
      return;
    const T = typeof g == "function" ? g(D) : g;
    S.replace ? e.nodes.splice(e.nodes.indexOf(D), 1, T) : Object.assign(D, T);
  }, Z = (w, g, S = { replace: !1 }) => {
    const D = u(w);
    if (!D)
      return;
    const T = typeof g == "function" ? g(D) : g;
    D.data = S.replace ? T : { ...D.data, ...T };
  }, te = (w, g, S = !1) => {
    S ? e.connectionClickStartHandle = w : e.connectionStartHandle = w, e.connectionEndHandle = null, e.connectionStatus = null, g && (e.connectionPosition = g);
  }, re = (w, g = null, S = null) => {
    e.connectionStartHandle && (e.connectionPosition = w, e.connectionEndHandle = g, e.connectionStatus = S);
  }, q = (w, g) => {
    e.connectionPosition = { x: Number.NaN, y: Number.NaN }, e.connectionEndHandle = null, e.connectionStatus = null, g ? e.connectionClickStartHandle = null : e.connectionStartHandle = null;
  }, W = (w) => {
    const g = Of(w), S = g ? null : dn(w) ? w : u(w.id);
    return !g && !S ? [null, null, g] : [g ? w : _o(S), S, g];
  }, J = (w, g = !0, S = e.nodes) => {
    const [D, T, Q] = W(w);
    if (!D)
      return [];
    const j = [];
    for (const le of S || e.nodes) {
      if (!Q && (le.id === T.id || !le.computedPosition))
        continue;
      const se = _o(le), de = wo(se, D);
      (g && de > 0 || de >= se.width * se.height || de >= Number(D.width) * Number(D.height)) && j.push(le);
    }
    return j;
  }, fe = (w, g, S = !0) => {
    const [D] = W(w);
    if (!D)
      return !1;
    const T = wo(D, g);
    return S && T > 0 || T >= Number(D.width) * Number(D.height);
  }, ye = (w) => {
    const { viewport: g, dimensions: S, d3Zoom: D, d3Selection: T, translateExtent: Q } = e;
    if (!D || !T || !w.x && !w.y)
      return !1;
    const j = Qt.translate(g.x + w.x, g.y + w.y).scale(g.zoom), le = [
      [0, 0],
      [S.width, S.height]
    ], se = D.constrain()(j, le, Q), de = e.viewport.x !== se.x || e.viewport.y !== se.y || e.viewport.zoom !== se.k;
    return D.transform(T, se), de;
  }, ve = (w) => {
    const g = w instanceof Function ? w(e) : w, S = [
      "d3Zoom",
      "d3Selection",
      "d3ZoomHandler",
      "viewportRef",
      "vueFlowRef",
      "dimensions",
      "hooks"
    ];
    De(g.defaultEdgeOptions) && (e.defaultEdgeOptions = g.defaultEdgeOptions);
    const D = g.modelValue || g.nodes || g.edges ? [] : void 0;
    D && (g.modelValue && D.push(...g.modelValue), g.nodes && D.push(...g.nodes), g.edges && D.push(...g.edges), I(D));
    const T = () => {
      De(g.maxZoom) && B(g.maxZoom), De(g.minZoom) && x(g.minZoom), De(g.translateExtent) && U(g.translateExtent);
    };
    for (const Q of Object.keys(g)) {
      const j = Q, le = g[j];
      ![...$h, ...S].includes(j) && De(le) && (e[j] = le);
    }
    di(() => e.d3Zoom).not.toBeNull().then(T), e.initialized || (e.initialized = !0);
  };
  return {
    updateNodePositions: d,
    updateNodeDimensions: v,
    setElements: I,
    setNodes: Y,
    setEdges: G,
    addNodes: oe,
    addEdges: h,
    removeNodes: k,
    removeEdges: p,
    findNode: u,
    findEdge: c,
    updateEdge: P,
    updateEdgeData: M,
    updateNode: R,
    updateNodeData: Z,
    applyEdgeChanges: A,
    applyNodeChanges: z,
    addSelectedElements: C,
    addSelectedNodes: m,
    addSelectedEdges: y,
    setMinZoom: x,
    setMaxZoom: B,
    setTranslateExtent: U,
    setNodeExtent: F,
    setPaneClickDistance: X,
    removeSelectedElements: b,
    removeSelectedNodes: E,
    removeSelectedEdges: O,
    startConnection: te,
    updateConnection: re,
    endConnection: q,
    setInteractive: ie,
    setState: ve,
    getIntersectingNodes: J,
    getIncomers: r,
    getOutgoers: s,
    getConnectedEdges: a,
    getHandleConnections: l,
    isNodeIntersecting: fe,
    panBy: ye,
    fitView: (w) => o.value.fitView(w),
    zoomIn: (w) => o.value.zoomIn(w),
    zoomOut: (w) => o.value.zoomOut(w),
    zoomTo: (w, g) => o.value.zoomTo(w, g),
    setViewport: (w, g) => o.value.setViewport(w, g),
    setTransform: (w, g) => o.value.setTransform(w, g),
    getViewport: () => o.value.getViewport(),
    getTransform: () => o.value.getTransform(),
    setCenter: (w, g, S) => o.value.setCenter(w, g, S),
    fitBounds: (w, g) => o.value.fitBounds(w, g),
    project: (w) => o.value.project(w),
    screenToFlowCoordinate: (w) => o.value.screenToFlowCoordinate(w),
    flowToScreenCoordinate: (w) => o.value.flowToScreenCoordinate(w),
    toObject: () => {
      const w = [], g = [];
      for (const S of e.nodes) {
        const {
          computedPosition: D,
          handleBounds: T,
          selected: Q,
          dimensions: j,
          isParent: le,
          resizing: se,
          dragging: de,
          events: _e,
          ...$e
        } = S;
        w.push($e);
      }
      for (const S of e.edges) {
        const { selected: D, sourceNode: T, targetNode: Q, events: j, ...le } = S;
        g.push(le);
      }
      return JSON.parse(
        JSON.stringify({
          nodes: w,
          edges: g,
          position: [e.viewport.x, e.viewport.y],
          zoom: e.viewport.zoom,
          viewport: e.viewport
        })
      );
    },
    fromObject: (w) => new Promise((g) => {
      const { nodes: S, edges: D, position: T, zoom: Q, viewport: j } = w;
      S && Y(S), D && G(D);
      const [le, se] = j?.x && j?.y ? [j.x, j.y] : T ?? [null, null];
      if (le && se) {
        const de = j?.zoom || Q || e.viewport.zoom;
        return di(() => o.value.viewportInitialized).toBe(!0).then(() => {
          o.value.setViewport({
            x: le,
            y: se,
            zoom: de
          }).then(() => {
            g(!0);
          });
        });
      } else
        g(!0);
    }),
    updateNodeInternals: i,
    viewportHelper: o,
    $reset: () => {
      const w = _a();
      if (e.edges = [], e.nodes = [], e.d3Zoom && e.d3Selection) {
        const g = Qt.translate(w.defaultViewport.x ?? 0, w.defaultViewport.y ?? 0).scale(Vt(w.defaultViewport.zoom ?? 1, w.minZoom, w.maxZoom)), S = e.viewportRef.getBoundingClientRect(), D = [
          [0, 0],
          [S.width, S.height]
        ], T = e.d3Zoom.constrain()(g, D, w.translateExtent);
        e.d3Zoom.transform(e.d3Selection, T);
      }
      ve(w);
    },
    $destroy: () => {
    }
  };
}
const xh = ["data-id", "data-handleid", "data-nodeid", "data-handlepos"], Sh = {
  name: "Handle",
  compatConfig: { MODE: 3 }
}, jt = /* @__PURE__ */ Ne({
  ...Sh,
  props: {
    id: { default: null },
    type: {},
    position: { default: () => ae.Top },
    isValidConnection: { type: Function },
    connectable: { type: [Boolean, Number, String, Function], default: void 0 },
    connectableStart: { type: Boolean, default: !0 },
    connectableEnd: { type: Boolean, default: !0 }
  },
  setup(e, { expose: t }) {
    const n = xl(e, ["position", "connectable", "connectableStart", "connectableEnd", "id"]), o = xe(() => n.type ?? "source"), i = xe(() => n.isValidConnection ?? null), {
      id: r,
      connectionStartHandle: s,
      connectionClickStartHandle: a,
      connectionEndHandle: l,
      vueFlowRef: u,
      nodesConnectable: c,
      noDragClassName: d,
      noPanClassName: v
    } = ke(), { id: f, node: m, nodeEl: y, connectedEdges: C } = ma(), E = Ee(), O = xe(() => typeof e.connectableStart < "u" ? e.connectableStart : !0), b = xe(() => typeof e.connectableEnd < "u" ? e.connectableEnd : !0), x = xe(
      () => {
        var G, I, oe, h, k, p;
        return ((G = s.value) == null ? void 0 : G.nodeId) === f && ((I = s.value) == null ? void 0 : I.id) === e.id && ((oe = s.value) == null ? void 0 : oe.type) === o.value || ((h = l.value) == null ? void 0 : h.nodeId) === f && ((k = l.value) == null ? void 0 : k.id) === e.id && ((p = l.value) == null ? void 0 : p.type) === o.value;
      }
    ), B = xe(
      () => {
        var G, I, oe;
        return ((G = a.value) == null ? void 0 : G.nodeId) === f && ((I = a.value) == null ? void 0 : I.id) === e.id && ((oe = a.value) == null ? void 0 : oe.type) === o.value;
      }
    ), { handlePointerDown: U, handleClick: F } = ga({
      nodeId: f,
      handleId: e.id,
      isValidConnection: i,
      type: o
    }), X = ue(() => typeof e.connectable == "string" && e.connectable === "single" ? !C.value.some((G) => {
      const I = G[`${o.value}Handle`];
      return G[o.value] !== f ? !1 : I ? I === e.id : !0;
    }) : typeof e.connectable == "number" ? C.value.filter((G) => {
      const I = G[`${o.value}Handle`];
      return G[o.value] !== f ? !1 : I ? I === e.id : !0;
    }).length < e.connectable : typeof e.connectable == "function" ? e.connectable(m, C.value) : De(e.connectable) ? e.connectable : c.value);
    rt(() => {
      var G;
      if (!m.dimensions.width || !m.dimensions.height)
        return;
      const I = (G = m.handleBounds[o.value]) == null ? void 0 : G.find((z) => z.id === e.id);
      if (!u.value || I)
        return;
      const oe = u.value.querySelector(".vue-flow__transformationpane");
      if (!y.value || !E.value || !oe || !e.id)
        return;
      const h = y.value.getBoundingClientRect(), k = E.value.getBoundingClientRect(), p = window.getComputedStyle(oe), { m22: P } = new window.DOMMatrixReadOnly(p.transform), M = {
        id: e.id,
        position: e.position,
        x: (k.left - h.left) / P,
        y: (k.top - h.top) / P,
        type: o.value,
        nodeId: f,
        ...Ao(E.value)
      };
      m.handleBounds[o.value] = [...m.handleBounds[o.value] ?? [], M];
    });
    function ie(G) {
      const I = Gi(G);
      X.value && O.value && (I && G.button === 0 || !I) && U(G);
    }
    function Y(G) {
      !f || !a.value && !O.value || X.value && F(G);
    }
    return t({
      handleClick: F,
      handlePointerDown: U,
      onClick: Y,
      onPointerDown: ie
    }), (G, I) => (H(), ee("div", {
      ref_key: "handle",
      ref: E,
      "data-id": `${V(r)}-${V(f)}-${e.id}-${o.value}`,
      "data-handleid": e.id,
      "data-nodeid": V(f),
      "data-handlepos": G.position,
      class: Le(["vue-flow__handle", [
        `vue-flow__handle-${G.position}`,
        `vue-flow__handle-${e.id}`,
        V(d),
        V(v),
        o.value,
        {
          connectable: X.value,
          connecting: B.value,
          connectablestart: O.value,
          connectableend: b.value,
          connectionindicator: X.value && (O.value && !x.value || b.value && x.value)
        }
      ]]),
      onMousedown: ie,
      onTouchstartPassive: ie,
      onClick: Y
    }, [
      Te(G.$slots, "default", { id: G.id })
    ], 42, xh));
  }
}), zo = function({
  sourcePosition: e = ae.Bottom,
  targetPosition: t = ae.Top,
  label: n,
  connectable: o = !0,
  isValidTargetPos: i,
  isValidSourcePos: r,
  data: s
}) {
  const a = s.label ?? n;
  return [
    Se(jt, { type: "target", position: t, connectable: o, isValidConnection: i }),
    typeof a != "string" && a ? Se(a) : Se(Ae, [a]),
    Se(jt, { type: "source", position: e, connectable: o, isValidConnection: r })
  ];
};
zo.props = ["sourcePosition", "targetPosition", "label", "isValidTargetPos", "isValidSourcePos", "connectable", "data"];
zo.inheritAttrs = !1;
zo.compatConfig = { MODE: 3 };
const Nh = zo, Ro = function({
  targetPosition: e = ae.Top,
  label: t,
  connectable: n = !0,
  isValidTargetPos: o,
  data: i
}) {
  const r = i.label ?? t;
  return [
    Se(jt, { type: "target", position: e, connectable: n, isValidConnection: o }),
    typeof r != "string" && r ? Se(r) : Se(Ae, [r])
  ];
};
Ro.props = ["targetPosition", "label", "isValidTargetPos", "connectable", "data"];
Ro.inheritAttrs = !1;
Ro.compatConfig = { MODE: 3 };
const Ch = Ro, Bo = function({
  sourcePosition: e = ae.Bottom,
  label: t,
  connectable: n = !0,
  isValidSourcePos: o,
  data: i
}) {
  const r = i.label ?? t;
  return [
    typeof r != "string" && r ? Se(r) : Se(Ae, [r]),
    Se(jt, { type: "source", position: e, connectable: n, isValidConnection: o })
  ];
};
Bo.props = ["sourcePosition", "label", "isValidSourcePos", "connectable", "data"];
Bo.inheritAttrs = !1;
Bo.compatConfig = { MODE: 3 };
const kh = Bo, Mh = ["transform"], Th = ["width", "height", "x", "y", "rx", "ry"], Ih = ["y"], Dh = {
  name: "EdgeText",
  compatConfig: { MODE: 3 }
}, Ah = /* @__PURE__ */ Ne({
  ...Dh,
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
    const t = Ee({ x: 0, y: 0, width: 0, height: 0 }), n = Ee(null), o = ue(() => `translate(${e.x - t.value.width / 2} ${e.y - t.value.height / 2})`);
    rt(i), Ce([() => e.x, () => e.y, n, () => e.label], i);
    function i() {
      if (!n.value)
        return;
      const r = n.value.getBBox();
      (r.width !== t.value.width || r.height !== t.value.height) && (t.value = r);
    }
    return (r, s) => (H(), ee("g", {
      transform: o.value,
      class: "vue-flow__edge-textwrapper"
    }, [
      r.labelShowBg ? (H(), ee("rect", {
        key: 0,
        class: "vue-flow__edge-textbg",
        width: `${t.value.width + 2 * r.labelBgPadding[0]}px`,
        height: `${t.value.height + 2 * r.labelBgPadding[1]}px`,
        x: -r.labelBgPadding[0],
        y: -r.labelBgPadding[1],
        style: Be(r.labelBgStyle),
        rx: r.labelBgBorderRadius,
        ry: r.labelBgBorderRadius
      }, null, 12, Th)) : ge("", !0),
      K("text", uo(r.$attrs, {
        ref_key: "el",
        ref: n,
        class: "vue-flow__edge-text",
        y: t.value.height / 2,
        dy: "0.3em",
        style: r.labelStyle
      }), [
        Te(r.$slots, "default", {}, () => [
          typeof r.label != "string" ? (H(), Ie(Ct(r.label), { key: 0 })) : (H(), ee(Ae, { key: 1 }, [
            jn(Me(r.label), 1)
          ], 64))
        ])
      ], 16, Ih)
    ], 8, Mh));
  }
}), Ph = ["id", "d", "marker-end", "marker-start"], Oh = ["d", "stroke-width"], zh = {
  name: "BaseEdge",
  inheritAttrs: !1,
  compatConfig: { MODE: 3 }
}, Lo = /* @__PURE__ */ Ne({
  ...zh,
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
    const n = Ee(null), o = Ee(null), i = Ee(null), r = Oi();
    return t({
      pathEl: n,
      interactionEl: o,
      labelEl: i
    }), (s, a) => (H(), ee(Ae, null, [
      K("path", uo(V(r), {
        id: s.id,
        ref_key: "pathEl",
        ref: n,
        d: s.path,
        class: "vue-flow__edge-path",
        "marker-end": s.markerEnd,
        "marker-start": s.markerStart
      }), null, 16, Ph),
      s.interactionWidth ? (H(), ee("path", {
        key: 0,
        ref_key: "interactionEl",
        ref: o,
        fill: "none",
        d: s.path,
        "stroke-width": s.interactionWidth,
        "stroke-opacity": 0,
        class: "vue-flow__edge-interaction"
      }, null, 8, Oh)) : ge("", !0),
      s.label && s.labelX && s.labelY ? (H(), Ie(Ah, {
        key: 1,
        ref_key: "labelEl",
        ref: i,
        x: s.labelX,
        y: s.labelY,
        label: s.label,
        "label-show-bg": s.labelShowBg,
        "label-bg-style": s.labelBgStyle,
        "label-bg-padding": s.labelBgPadding,
        "label-bg-border-radius": s.labelBgBorderRadius,
        "label-style": s.labelStyle
      }, null, 8, ["x", "y", "label", "label-show-bg", "label-bg-style", "label-bg-padding", "label-bg-border-radius", "label-style"])) : ge("", !0)
    ], 64));
  }
});
function wa({
  sourceX: e,
  sourceY: t,
  targetX: n,
  targetY: o
}) {
  const i = Math.abs(n - e) / 2, r = n < e ? n + i : n - i, s = Math.abs(o - t) / 2, a = o < t ? o + s : o - s;
  return [r, a, i, s];
}
function ba({
  sourceX: e,
  sourceY: t,
  targetX: n,
  targetY: o,
  sourceControlX: i,
  sourceControlY: r,
  targetControlX: s,
  targetControlY: a
}) {
  const l = e * 0.125 + i * 0.375 + s * 0.375 + n * 0.125, u = t * 0.125 + r * 0.375 + a * 0.375 + o * 0.125, c = Math.abs(l - e), d = Math.abs(u - t);
  return [l, u, c, d];
}
function Gn(e, t) {
  return e >= 0 ? 0.5 * e : t * 25 * Math.sqrt(-e);
}
function Yr({ pos: e, x1: t, y1: n, x2: o, y2: i, c: r }) {
  let s, a;
  switch (e) {
    case ae.Left:
      s = t - Gn(t - o, r), a = n;
      break;
    case ae.Right:
      s = t + Gn(o - t, r), a = n;
      break;
    case ae.Top:
      s = t, a = n - Gn(n - i, r);
      break;
    case ae.Bottom:
      s = t, a = n + Gn(i - n, r);
      break;
  }
  return [s, a];
}
function $a(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: o = ae.Bottom,
    targetX: i,
    targetY: r,
    targetPosition: s = ae.Top,
    curvature: a = 0.25
  } = e, [l, u] = Yr({
    pos: o,
    x1: t,
    y1: n,
    x2: i,
    y2: r,
    c: a
  }), [c, d] = Yr({
    pos: s,
    x1: i,
    y1: r,
    x2: t,
    y2: n,
    c: a
  }), [v, f, m, y] = ba({
    sourceX: t,
    sourceY: n,
    targetX: i,
    targetY: r,
    sourceControlX: l,
    sourceControlY: u,
    targetControlX: c,
    targetControlY: d
  });
  return [
    `M${t},${n} C${l},${u} ${c},${d} ${i},${r}`,
    v,
    f,
    m,
    y
  ];
}
function Ur({ pos: e, x1: t, y1: n, x2: o, y2: i }) {
  let r, s;
  switch (e) {
    case ae.Left:
    case ae.Right:
      r = 0.5 * (t + o), s = n;
      break;
    case ae.Top:
    case ae.Bottom:
      r = t, s = 0.5 * (n + i);
      break;
  }
  return [r, s];
}
function Ea(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: o = ae.Bottom,
    targetX: i,
    targetY: r,
    targetPosition: s = ae.Top
  } = e, [a, l] = Ur({
    pos: o,
    x1: t,
    y1: n,
    x2: i,
    y2: r
  }), [u, c] = Ur({
    pos: s,
    x1: i,
    y1: r,
    x2: t,
    y2: n
  }), [d, v, f, m] = ba({
    sourceX: t,
    sourceY: n,
    targetX: i,
    targetY: r,
    sourceControlX: a,
    sourceControlY: l,
    targetControlX: u,
    targetControlY: c
  });
  return [
    `M${t},${n} C${a},${l} ${u},${c} ${i},${r}`,
    d,
    v,
    f,
    m
  ];
}
const Xr = {
  [ae.Left]: { x: -1, y: 0 },
  [ae.Right]: { x: 1, y: 0 },
  [ae.Top]: { x: 0, y: -1 },
  [ae.Bottom]: { x: 0, y: 1 }
};
function Rh({
  source: e,
  sourcePosition: t = ae.Bottom,
  target: n
}) {
  return t === ae.Left || t === ae.Right ? e.x < n.x ? { x: 1, y: 0 } : { x: -1, y: 0 } : e.y < n.y ? { x: 0, y: 1 } : { x: 0, y: -1 };
}
function Gr(e, t) {
  return Math.sqrt((t.x - e.x) ** 2 + (t.y - e.y) ** 2);
}
function Bh({
  source: e,
  sourcePosition: t = ae.Bottom,
  target: n,
  targetPosition: o = ae.Top,
  center: i,
  offset: r
}) {
  const s = Xr[t], a = Xr[o], l = { x: e.x + s.x * r, y: e.y + s.y * r }, u = { x: n.x + a.x * r, y: n.y + a.y * r }, c = Rh({
    source: l,
    sourcePosition: t,
    target: u
  }), d = c.x !== 0 ? "x" : "y", v = c[d];
  let f, m, y;
  const C = { x: 0, y: 0 }, E = { x: 0, y: 0 }, [O, b, x, B] = wa({
    sourceX: e.x,
    sourceY: e.y,
    targetX: n.x,
    targetY: n.y
  });
  if (s[d] * a[d] === -1) {
    m = i.x ?? O, y = i.y ?? b;
    const F = [
      { x: m, y: l.y },
      { x: m, y: u.y }
    ], X = [
      { x: l.x, y },
      { x: u.x, y }
    ];
    s[d] === v ? f = d === "x" ? F : X : f = d === "x" ? X : F;
  } else {
    const F = [{ x: l.x, y: u.y }], X = [{ x: u.x, y: l.y }];
    if (d === "x" ? f = s.x === v ? X : F : f = s.y === v ? F : X, t === o) {
      const oe = Math.abs(e[d] - n[d]);
      if (oe <= r) {
        const h = Math.min(r - 1, r - oe);
        s[d] === v ? C[d] = (l[d] > e[d] ? -1 : 1) * h : E[d] = (u[d] > n[d] ? -1 : 1) * h;
      }
    }
    if (t !== o) {
      const oe = d === "x" ? "y" : "x", h = s[d] === a[oe], k = l[oe] > u[oe], p = l[oe] < u[oe];
      (s[d] === 1 && (!h && k || h && p) || s[d] !== 1 && (!h && p || h && k)) && (f = d === "x" ? F : X);
    }
    const ie = { x: l.x + C.x, y: l.y + C.y }, Y = { x: u.x + E.x, y: u.y + E.y }, G = Math.max(Math.abs(ie.x - f[0].x), Math.abs(Y.x - f[0].x)), I = Math.max(Math.abs(ie.y - f[0].y), Math.abs(Y.y - f[0].y));
    G >= I ? (m = (ie.x + Y.x) / 2, y = f[0].y) : (m = f[0].x, y = (ie.y + Y.y) / 2);
  }
  return [[
    e,
    { x: l.x + C.x, y: l.y + C.y },
    ...f,
    { x: u.x + E.x, y: u.y + E.y },
    n
  ], m, y, x, B];
}
function Lh(e, t, n, o) {
  const i = Math.min(Gr(e, t) / 2, Gr(t, n) / 2, o), { x: r, y: s } = t;
  if (e.x === r && r === n.x || e.y === s && s === n.y)
    return `L${r} ${s}`;
  if (e.y === s) {
    const u = e.x < n.x ? -1 : 1, c = e.y < n.y ? 1 : -1;
    return `L ${r + i * u},${s}Q ${r},${s} ${r},${s + i * c}`;
  }
  const a = e.x < n.x ? 1 : -1, l = e.y < n.y ? -1 : 1;
  return `L ${r},${s + i * l}Q ${r},${s} ${r + i * a},${s}`;
}
function xi(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: o = ae.Bottom,
    targetX: i,
    targetY: r,
    targetPosition: s = ae.Top,
    borderRadius: a = 5,
    centerX: l,
    centerY: u,
    offset: c = 20
  } = e, [d, v, f, m, y] = Bh({
    source: { x: t, y: n },
    sourcePosition: o,
    target: { x: i, y: r },
    targetPosition: s,
    center: { x: l, y: u },
    offset: c
  });
  return [d.reduce((E, O, b) => {
    let x;
    return b > 0 && b < d.length - 1 ? x = Lh(d[b - 1], O, d[b + 1], a) : x = `${b === 0 ? "M" : "L"}${O.x} ${O.y}`, E += x, E;
  }, ""), v, f, m, y];
}
function Vh(e) {
  const { sourceX: t, sourceY: n, targetX: o, targetY: i } = e, [r, s, a, l] = wa({
    sourceX: t,
    sourceY: n,
    targetX: o,
    targetY: i
  });
  return [`M ${t},${n}L ${o},${i}`, r, s, a, l];
}
const Hh = Ne({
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
      const [n, o, i] = Vh(e);
      return Se(Lo, {
        path: n,
        labelX: o,
        labelY: i,
        ...t,
        ...e
      });
    };
  }
}), Fh = Hh, Yh = Ne({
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
      const [n, o, i] = xi({
        ...e,
        sourcePosition: e.sourcePosition ?? ae.Bottom,
        targetPosition: e.targetPosition ?? ae.Top
      });
      return Se(Lo, {
        path: n,
        labelX: o,
        labelY: i,
        ...t,
        ...e
      });
    };
  }
}), xa = Yh, Uh = Ne({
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
    return () => Se(xa, { ...e, ...t, borderRadius: 0 });
  }
}), Xh = Uh, Gh = Ne({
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
      const [n, o, i] = $a({
        ...e,
        sourcePosition: e.sourcePosition ?? ae.Bottom,
        targetPosition: e.targetPosition ?? ae.Top
      });
      return Se(Lo, {
        path: n,
        labelX: o,
        labelY: i,
        ...t,
        ...e
      });
    };
  }
}), qh = Gh, Zh = Ne({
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
      const [n, o, i] = Ea({
        ...e,
        sourcePosition: e.sourcePosition ?? ae.Bottom,
        targetPosition: e.targetPosition ?? ae.Top
      });
      return Se(Lo, {
        path: n,
        labelX: o,
        labelY: i,
        ...t,
        ...e
      });
    };
  }
}), Kh = Zh, Wh = {
  input: kh,
  default: Nh,
  output: Ch
}, Qh = {
  default: qh,
  straight: Fh,
  step: Xh,
  smoothstep: xa,
  simplebezier: Kh
};
function Jh(e, t, n) {
  const o = ue(() => (y) => t.value.get(y)), i = ue(() => (y) => n.value.get(y)), r = ue(() => {
    const y = {
      ...Qh,
      ...e.edgeTypes
    }, C = Object.keys(y);
    for (const E of e.edges)
      E.type && !C.includes(E.type) && (y[E.type] = E.type);
    return y;
  }), s = ue(() => {
    const y = {
      ...Wh,
      ...e.nodeTypes
    }, C = Object.keys(y);
    for (const E of e.nodes)
      E.type && !C.includes(E.type) && (y[E.type] = E.type);
    return y;
  }), a = ue(() => e.onlyRenderVisibleElements ? sa(
    e.nodes,
    {
      x: 0,
      y: 0,
      width: e.dimensions.width,
      height: e.dimensions.height
    },
    e.viewport,
    !0
  ) : e.nodes), l = ue(() => {
    if (e.onlyRenderVisibleElements) {
      const y = [];
      for (const C of e.edges) {
        const E = t.value.get(C.source), O = t.value.get(C.target);
        Zf({
          sourcePos: E.computedPosition || { x: 0, y: 0 },
          targetPos: O.computedPosition || { x: 0, y: 0 },
          sourceWidth: E.dimensions.width,
          sourceHeight: E.dimensions.height,
          targetWidth: O.dimensions.width,
          targetHeight: O.dimensions.height,
          width: e.dimensions.width,
          height: e.dimensions.height,
          viewport: e.viewport
        }) && y.push(C);
      }
      return y;
    }
    return e.edges;
  }), u = ue(() => [...a.value, ...l.value]), c = ue(() => {
    const y = [];
    for (const C of e.nodes)
      C.selected && y.push(C);
    return y;
  }), d = ue(() => {
    const y = [];
    for (const C of e.edges)
      C.selected && y.push(C);
    return y;
  }), v = ue(() => [
    ...c.value,
    ...d.value
  ]), f = ue(() => {
    const y = [];
    for (const C of e.nodes)
      C.dimensions.width && C.dimensions.height && C.handleBounds !== void 0 && y.push(C);
    return y;
  }), m = ue(
    () => a.value.length > 0 && f.value.length === a.value.length
  );
  return {
    getNode: o,
    getEdge: i,
    getElements: u,
    getEdgeTypes: r,
    getNodeTypes: s,
    getEdges: l,
    getNodes: a,
    getSelectedElements: v,
    getSelectedNodes: c,
    getSelectedEdges: d,
    getNodesInitialized: f,
    areNodesInitialized: m
  };
}
class Tt {
  constructor() {
    this.currentId = 0, this.flows = /* @__PURE__ */ new Map();
  }
  static getInstance() {
    var t;
    const n = (t = nn()) == null ? void 0 : t.appContext.app, o = n?.config.globalProperties.$vueFlowStorage ?? Tt.instance;
    return Tt.instance = o ?? new Tt(), n && (n.config.globalProperties.$vueFlowStorage = Tt.instance), Tt.instance;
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
    const o = _a(), i = ys(o), r = {};
    for (const [v, f] of Object.entries(i.hooks)) {
      const m = `on${v.charAt(0).toUpperCase() + v.slice(1)}`;
      r[m] = f.on;
    }
    const s = {};
    for (const [v, f] of Object.entries(i.hooks))
      s[v] = f.trigger;
    const a = ue(() => {
      const v = /* @__PURE__ */ new Map();
      for (const f of i.nodes)
        v.set(f.id, f);
      return v;
    }), l = ue(() => {
      const v = /* @__PURE__ */ new Map();
      for (const f of i.edges)
        v.set(f.id, f);
      return v;
    }), u = Jh(i, a, l), c = Eh(i, a, l);
    c.setState({ ...i, ...n });
    const d = {
      ...r,
      ...u,
      ...c,
      ...Yl(i),
      nodeLookup: a,
      edgeLookup: l,
      emits: s,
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
function ke(e) {
  const t = Tt.getInstance(), n = ps(), o = typeof e == "object", i = o ? e : { id: e }, r = i.id, s = r ?? n?.vueFlowId;
  let a;
  if (n) {
    const l = Ft(Fr, null);
    typeof l < "u" && l !== null && (!s || l.id === s) && (a = l);
  }
  if (a || s && (a = t.get(s)), !a || s && a.id !== s) {
    const l = r ?? t.getId(), u = t.create(l, i);
    a = u, (n ?? gs(!0)).run(() => {
      Ce(
        u.applyDefault,
        (d, v, f) => {
          const m = (C) => {
            u.applyNodeChanges(C);
          }, y = (C) => {
            u.applyEdgeChanges(C);
          };
          d ? (u.onNodesChange(m), u.onEdgesChange(y)) : (u.hooks.value.nodesChange.off(m), u.hooks.value.edgesChange.off(y)), f(() => {
            u.hooks.value.nodesChange.off(m), u.hooks.value.edgesChange.off(y);
          });
        },
        { immediate: !0 }
      ), yn(() => {
        if (a) {
          const d = t.get(a.id);
          d ? d.$destroy() : An(`No store instance found for id ${a.id} in storage.`);
        }
      });
    });
  } else
    o && a.setState(i);
  if (n && (Rt(Fr, a), n.vueFlowId = a.id), o) {
    const l = nn();
    l?.type.name !== "VueFlow" && a.emits.error(new ze(Pe.USEVUEFLOW_OPTIONS));
  }
  return a;
}
function jh(e) {
  const { emits: t, dimensions: n } = ke();
  let o;
  rt(() => {
    const i = () => {
      var r, s;
      if (!e.value || !(((s = (r = e.value).checkVisibility) == null ? void 0 : s.call(r)) ?? !0))
        return;
      const a = Ao(e.value);
      (a.width === 0 || a.height === 0) && t.error(new ze(Pe.MISSING_VIEWPORT_DIMENSIONS)), n.value = { width: a.width || 500, height: a.height || 500 };
    };
    i(), window.addEventListener("resize", i), e.value && (o = new ResizeObserver(() => i()), o.observe(e.value)), ko(() => {
      window.removeEventListener("resize", i), o && e.value && o.unobserve(e.value);
    });
  });
}
const ev = {
  name: "UserSelection",
  compatConfig: { MODE: 3 }
}, tv = /* @__PURE__ */ Ne({
  ...ev,
  props: {
    userSelectionRect: {}
  },
  setup(e) {
    return (t, n) => (H(), ee("div", {
      class: "vue-flow__selection vue-flow__container",
      style: Be({
        width: `${t.userSelectionRect.width}px`,
        height: `${t.userSelectionRect.height}px`,
        transform: `translate(${t.userSelectionRect.x}px, ${t.userSelectionRect.y}px)`
      })
    }, null, 4));
  }
}), nv = ["tabIndex"], ov = {
  name: "NodesSelection",
  compatConfig: { MODE: 3 }
}, iv = /* @__PURE__ */ Ne({
  ...ov,
  setup(e) {
    const { emits: t, viewport: n, getSelectedNodes: o, noPanClassName: i, disableKeyboardA11y: r, userSelectionActive: s } = ke(), a = ya(), l = Ee(null), u = pa({
      el: l,
      onStart(m) {
        t.selectionDragStart(m), t.nodeDragStart(m);
      },
      onDrag(m) {
        t.selectionDrag(m), t.nodeDrag(m);
      },
      onStop(m) {
        t.selectionDragStop(m), t.nodeDragStop(m);
      }
    });
    rt(() => {
      var m;
      r.value || (m = l.value) == null || m.focus({ preventScroll: !0 });
    });
    const c = ue(() => Ui(o.value)), d = ue(() => ({
      width: `${c.value.width}px`,
      height: `${c.value.height}px`,
      top: `${c.value.y}px`,
      left: `${c.value.x}px`
    }));
    function v(m) {
      t.selectionContextMenu({ event: m, nodes: o.value });
    }
    function f(m) {
      r.value || qt[m.key] && (m.preventDefault(), a(
        {
          x: qt[m.key].x,
          y: qt[m.key].y
        },
        m.shiftKey
      ));
    }
    return (m, y) => !V(s) && c.value.width && c.value.height ? (H(), ee("div", {
      key: 0,
      class: Le(["vue-flow__nodesselection vue-flow__container", V(i)]),
      style: Be({ transform: `translate(${V(n).x}px,${V(n).y}px) scale(${V(n).zoom})` })
    }, [
      K("div", {
        ref_key: "el",
        ref: l,
        class: Le([{ dragging: V(u) }, "vue-flow__nodesselection-rect"]),
        style: Be(d.value),
        tabIndex: V(r) ? void 0 : -1,
        onContextmenu: v,
        onKeydown: f
      }, null, 46, nv)
    ], 6)) : ge("", !0);
  }
});
function rv(e, t) {
  return {
    x: e.clientX - t.left,
    y: e.clientY - t.top
  };
}
const sv = {
  name: "Pane",
  compatConfig: { MODE: 3 }
}, av = /* @__PURE__ */ Ne({
  ...sv,
  props: {
    isSelecting: { type: Boolean },
    selectionKeyPressed: { type: Boolean }
  },
  setup(e) {
    const {
      vueFlowRef: t,
      nodes: n,
      viewport: o,
      emits: i,
      userSelectionActive: r,
      removeSelectedElements: s,
      userSelectionRect: a,
      elementsSelectable: l,
      nodesSelectionActive: u,
      getSelectedEdges: c,
      getSelectedNodes: d,
      removeNodes: v,
      removeEdges: f,
      selectionMode: m,
      deleteKeyCode: y,
      multiSelectionKeyCode: C,
      multiSelectionActive: E,
      edgeLookup: O,
      nodeLookup: b,
      connectionLookup: x,
      defaultEdgeOptions: B,
      connectionStartHandle: U,
      panOnDrag: F
    } = ke(), X = $t(null), ie = $t(/* @__PURE__ */ new Set()), Y = $t(/* @__PURE__ */ new Set()), G = $t(null), I = xe(() => l.value && (e.isSelecting || r.value)), oe = xe(() => U.value !== null);
    let h = !1, k = !1;
    const p = mn(y, { actInsideInputWithModifier: !1 }), P = mn(C);
    Ce(p, (q) => {
      q && (v(d.value), f(c.value), u.value = !1);
    }), Ce(P, (q) => {
      E.value = q;
    });
    function M(q, W) {
      return (J) => {
        J.target === W && q?.(J);
      };
    }
    function z(q) {
      if (h || oe.value) {
        h = !1;
        return;
      }
      i.paneClick(q), s(), u.value = !1;
    }
    function A(q) {
      var W;
      if (Array.isArray(F.value) && ((W = F.value) != null && W.includes(2))) {
        q.preventDefault();
        return;
      }
      i.paneContextMenu(q);
    }
    function R(q) {
      i.paneScroll(q);
    }
    function Z(q) {
      var W, J, fe;
      if (G.value = ((W = t.value) == null ? void 0 : W.getBoundingClientRect()) ?? null, !l.value || !e.isSelecting || q.button !== 0 || q.target !== X.value || !G.value)
        return;
      (fe = (J = q.target) == null ? void 0 : J.setPointerCapture) == null || fe.call(J, q.pointerId);
      const { x: ye, y: ve } = rv(q, G.value);
      k = !0, h = !1, s(), a.value = {
        width: 0,
        height: 0,
        startX: ye,
        startY: ve,
        x: ye,
        y: ve
      }, i.selectionStart(q);
    }
    function te(q) {
      var W;
      if (!G.value || !a.value)
        return;
      h = !0;
      const { x: J, y: fe } = tt(q, G.value), { startX: ye = 0, startY: ve = 0 } = a.value, be = {
        startX: ye,
        startY: ve,
        x: J < ye ? J : ye,
        y: fe < ve ? fe : ve,
        width: Math.abs(J - ye),
        height: Math.abs(fe - ve)
      }, ce = ie.value, he = Y.value;
      ie.value = new Set(
        sa(n.value, be, o.value, m.value === Yi.Partial, !0).map(
          (g) => g.id
        )
      ), Y.value = /* @__PURE__ */ new Set();
      const w = ((W = B.value) == null ? void 0 : W.selectable) ?? !0;
      for (const g of ie.value) {
        const S = x.value.get(g);
        if (S)
          for (const { edgeId: D } of S.values()) {
            const T = O.value.get(D);
            T && (T.selectable ?? w) && Y.value.add(D);
          }
      }
      if (!Hr(ce, ie.value)) {
        const g = _t(b.value, ie.value, !0);
        i.nodesChange(g);
      }
      if (!Hr(he, Y.value)) {
        const g = _t(O.value, Y.value);
        i.edgesChange(g);
      }
      a.value = be, r.value = !0, u.value = !1;
    }
    function re(q) {
      var W;
      q.button !== 0 || !k || ((W = q.target) == null || W.releasePointerCapture(q.pointerId), !r.value && a.value && q.target === X.value && z(q), r.value = !1, a.value = null, u.value = ie.value.size > 0, i.selectionEnd(q), e.selectionKeyPressed && (h = !1), k = !1);
    }
    return (q, W) => (H(), ee("div", {
      ref_key: "container",
      ref: X,
      class: Le(["vue-flow__pane vue-flow__container", { selection: q.isSelecting }]),
      onClick: W[0] || (W[0] = (J) => I.value ? void 0 : M(z, X.value)(J)),
      onContextmenu: W[1] || (W[1] = (J) => M(A, X.value)(J)),
      onWheelPassive: W[2] || (W[2] = (J) => M(R, X.value)(J)),
      onPointerenter: W[3] || (W[3] = (J) => I.value ? void 0 : V(i).paneMouseEnter(J)),
      onPointerdown: W[4] || (W[4] = (J) => I.value ? Z(J) : V(i).paneMouseMove(J)),
      onPointermove: W[5] || (W[5] = (J) => I.value ? te(J) : V(i).paneMouseMove(J)),
      onPointerup: W[6] || (W[6] = (J) => I.value ? re(J) : void 0),
      onPointerleave: W[7] || (W[7] = (J) => V(i).paneMouseLeave(J))
    }, [
      Te(q.$slots, "default"),
      V(r) && V(a) ? (H(), Ie(tv, {
        key: 0,
        "user-selection-rect": V(a)
      }, null, 8, ["user-selection-rect"])) : ge("", !0),
      V(u) && V(d).length ? (H(), Ie(iv, { key: 1 })) : ge("", !0)
    ], 34));
  }
}), lv = {
  name: "Transform",
  compatConfig: { MODE: 3 }
}, uv = /* @__PURE__ */ Ne({
  ...lv,
  setup(e) {
    const { viewport: t, fitViewOnInit: n, fitViewOnInitDone: o } = ke(), i = ue(() => n.value ? !o.value : !1), r = ue(() => `translate(${t.value.x}px,${t.value.y}px) scale(${t.value.zoom})`);
    return (s, a) => (H(), ee("div", {
      class: "vue-flow__transformationpane vue-flow__container",
      style: Be({ transform: r.value, opacity: i.value ? 0 : void 0 })
    }, [
      Te(s.$slots, "default")
    ], 4));
  }
}), cv = {
  name: "Viewport",
  compatConfig: { MODE: 3 }
}, dv = /* @__PURE__ */ Ne({
  ...cv,
  setup(e) {
    const {
      minZoom: t,
      maxZoom: n,
      defaultViewport: o,
      translateExtent: i,
      zoomActivationKeyCode: r,
      selectionKeyCode: s,
      panActivationKeyCode: a,
      panOnScroll: l,
      panOnScrollMode: u,
      panOnScrollSpeed: c,
      panOnDrag: d,
      zoomOnDoubleClick: v,
      zoomOnPinch: f,
      zoomOnScroll: m,
      preventScrolling: y,
      noWheelClassName: C,
      noPanClassName: E,
      emits: O,
      connectionStartHandle: b,
      userSelectionActive: x,
      paneDragging: B,
      d3Zoom: U,
      d3Selection: F,
      d3ZoomHandler: X,
      viewport: ie,
      viewportRef: Y,
      paneClickDistance: G
    } = ke();
    jh(Y);
    const I = $t(!1), oe = $t(!1);
    let h = null, k = !1, p = 0, P = {
      x: 0,
      y: 0,
      zoom: 0
    };
    const M = mn(a), z = mn(s), A = mn(r), R = xe(
      () => (!z.value || z.value && s.value === !0) && (M.value || d.value)
    ), Z = xe(() => M.value || l.value), te = xe(() => s.value === !0 && R.value !== !0), re = xe(
      () => z.value && s.value !== !0 || x.value || te.value
    ), q = xe(() => b.value !== null);
    rt(() => {
      if (!Y.value) {
        An("Viewport element is missing");
        return;
      }
      const ve = Y.value, be = ve.getBoundingClientRect(), ce = kf().clickDistance(G.value).scaleExtent([t.value, n.value]).translateExtent(i.value), he = Ze(ve).call(ce), w = he.on("wheel.zoom"), g = Qt.translate(o.value.x ?? 0, o.value.y ?? 0).scale(Vt(o.value.zoom ?? 1, t.value, n.value)), S = [
        [0, 0],
        [be.width, be.height]
      ], D = ce.constrain()(g, S, i.value);
      ce.transform(he, D), ce.wheelDelta(bi), U.value = ce, F.value = he, X.value = w, ie.value = { x: D.x, y: D.y, zoom: D.k }, ce.on("start", (T) => {
        var Q;
        if (!T.sourceEvent)
          return null;
        p = T.sourceEvent.button, I.value = !0;
        const j = fe(T.transform);
        ((Q = T.sourceEvent) == null ? void 0 : Q.type) === "mousedown" && (B.value = !0), P = j, O.viewportChangeStart(j), O.moveStart({ event: T, flowTransform: j });
      }), ce.on("end", (T) => {
        if (!T.sourceEvent)
          return null;
        if (I.value = !1, B.value = !1, W(R.value, p ?? 0) && !k && O.paneContextMenu(T.sourceEvent), k = !1, J(P, T.transform)) {
          const Q = fe(T.transform);
          P = Q, O.viewportChangeEnd(Q), O.moveEnd({ event: T, flowTransform: Q });
        }
      }), ce.filter((T) => {
        var Q;
        const j = A.value || m.value, le = f.value && T.ctrlKey, se = T.button, de = T.type === "wheel";
        if (se === 1 && T.type === "mousedown" && (ye(T, "vue-flow__node") || ye(T, "vue-flow__edge")))
          return !0;
        if (!R.value && !j && !Z.value && !v.value && !f.value || x.value || q.value && !de || !v.value && T.type === "dblclick" || ye(T, C.value) && de || ye(T, E.value) && (!de || Z.value && de && !A.value) || !f.value && T.ctrlKey && de || !j && !Z.value && !le && de)
          return !1;
        if (!f && T.type === "touchstart" && ((Q = T.touches) == null ? void 0 : Q.length) > 1)
          return T.preventDefault(), !1;
        if (!R.value && (T.type === "mousedown" || T.type === "touchstart") || te.value && Array.isArray(d.value) && d.value.includes(0) && se === 0 || Array.isArray(d.value) && !d.value.includes(se) && (T.type === "mousedown" || T.type === "touchstart"))
          return !1;
        const _e = Array.isArray(d.value) && d.value.includes(se) || s.value === !0 && Array.isArray(d.value) && !d.value.includes(0) || !se || se <= 1;
        return (!T.ctrlKey || M.value || de) && _e;
      }), Ce(
        [x, R],
        () => {
          x.value && !I.value ? ce.on("zoom", null) : x.value || ce.on("zoom", (T) => {
            ie.value = { x: T.transform.x, y: T.transform.y, zoom: T.transform.k };
            const Q = fe(T.transform);
            k = W(R.value, p ?? 0), O.viewportChange(Q), O.move({ event: T, flowTransform: Q });
          });
        },
        { immediate: !0 }
      ), Ce(
        [x, Z, u, A, f, y, C],
        () => {
          Z.value && !A.value && !x.value ? he.on(
            "wheel.zoom",
            (T) => {
              if (ye(T, C.value))
                return !1;
              const Q = A.value || m.value, j = f.value && T.ctrlKey;
              if (!(!y.value || Z.value || Q || j))
                return !1;
              T.preventDefault(), T.stopImmediatePropagation();
              const se = he.property("__zoom").k || 1, de = Nn();
              if (!M.value && T.ctrlKey && f.value && de) {
                const on = je(T), St = bi(T), zn = se * 2 ** St;
                ce.scaleTo(he, zn, on, T);
                return;
              }
              const _e = T.deltaMode === 1 ? 20 : 1;
              let $e = u.value === gn.Vertical ? 0 : T.deltaX * _e, qe = u.value === gn.Horizontal ? 0 : T.deltaY * _e;
              !de && T.shiftKey && u.value !== gn.Vertical && !$e && qe && ($e = qe, qe = 0), ce.translateBy(
                he,
                -($e / se) * c.value,
                -(qe / se) * c.value
              );
              const Ve = fe(he.property("__zoom"));
              h && clearTimeout(h), oe.value ? (O.move({ event: T, flowTransform: Ve }), O.viewportChange(Ve), h = setTimeout(() => {
                O.moveEnd({ event: T, flowTransform: Ve }), O.viewportChangeEnd(Ve), oe.value = !1;
              }, 150)) : (oe.value = !0, O.moveStart({ event: T, flowTransform: Ve }), O.viewportChangeStart(Ve));
            },
            { passive: !1 }
          ) : typeof w < "u" && he.on(
            "wheel.zoom",
            function(T, Q) {
              const j = !y.value && T.type === "wheel" && !T.ctrlKey, le = A.value || m.value, se = f.value && T.ctrlKey;
              if (!le && !l.value && !se && T.type === "wheel" || j || ye(T, C.value))
                return null;
              T.preventDefault(), w.call(this, T, Q);
            },
            { passive: !1 }
          );
        },
        { immediate: !0 }
      );
    });
    function W(ve, be) {
      return be === 2 && Array.isArray(ve) && ve.includes(2);
    }
    function J(ve, be) {
      return ve.x !== be.x && !Number.isNaN(be.x) || ve.y !== be.y && !Number.isNaN(be.y) || ve.zoom !== be.k && !Number.isNaN(be.k);
    }
    function fe(ve) {
      return {
        x: ve.x,
        y: ve.y,
        zoom: ve.k
      };
    }
    function ye(ve, be) {
      return ve.target.closest(`.${be}`);
    }
    return (ve, be) => (H(), ee("div", {
      ref_key: "viewportRef",
      ref: Y,
      class: "vue-flow__viewport vue-flow__container"
    }, [
      Oe(av, {
        "is-selecting": re.value,
        "selection-key-pressed": V(z),
        class: Le({
          connecting: q.value,
          dragging: V(B),
          draggable: V(d) === !0 || Array.isArray(V(d)) && V(d).includes(0)
        })
      }, {
        default: Ye(() => [
          Oe(uv, null, {
            default: Ye(() => [
              Te(ve.$slots, "default")
            ]),
            _: 3
          })
        ]),
        _: 3
      }, 8, ["is-selecting", "selection-key-pressed", "class"])
    ], 512));
  }
}), fv = ["id"], hv = ["id"], vv = ["id"], pv = {
  name: "A11yDescriptions",
  compatConfig: { MODE: 3 }
}, gv = /* @__PURE__ */ Ne({
  ...pv,
  setup(e) {
    const { id: t, disableKeyboardA11y: n, ariaLiveMessage: o } = ke();
    return (i, r) => (H(), ee(Ae, null, [
      K("div", {
        id: `${V(Qs)}-${V(t)}`,
        style: { display: "none" }
      }, " Press enter or space to select a node. " + Me(V(n) ? "" : "You can then use the arrow keys to move the node around.") + " You can then use the arrow keys to move the node around, press delete to remove it and press escape to cancel. ", 9, fv),
      K("div", {
        id: `${V(Js)}-${V(t)}`,
        style: { display: "none" }
      }, " Press enter or space to select an edge. You can then press delete to remove it or press escape to cancel. ", 8, hv),
      V(n) ? ge("", !0) : (H(), ee("div", {
        key: 0,
        id: `${V(Pf)}-${V(t)}`,
        "aria-live": "assertive",
        "aria-atomic": "true",
        style: { position: "absolute", width: "1px", height: "1px", margin: "-1px", border: "0", padding: "0", overflow: "hidden", clip: "rect(0px, 0px, 0px, 0px)", "clip-path": "inset(100%)" }
      }, Me(V(o)), 9, vv))
    ], 64));
  }
});
function mv() {
  const e = ke();
  Ce(
    () => e.viewportHelper.value.viewportInitialized,
    (t) => {
      t && setTimeout(() => {
        e.emits.init(e), e.emits.paneReady(e);
      }, 1);
    }
  );
}
function yv(e, t, n) {
  return n === ae.Left ? e - t : n === ae.Right ? e + t : e;
}
function _v(e, t, n) {
  return n === ae.Top ? e - t : n === ae.Bottom ? e + t : e;
}
const qi = function({
  radius: e = 10,
  centerX: t = 0,
  centerY: n = 0,
  position: o = ae.Top,
  type: i
}) {
  return Se("circle", {
    class: `vue-flow__edgeupdater vue-flow__edgeupdater-${i}`,
    cx: yv(t, e, o),
    cy: _v(n, e, o),
    r: e,
    stroke: "transparent",
    fill: "transparent"
  });
};
qi.props = ["radius", "centerX", "centerY", "position", "type"];
qi.compatConfig = { MODE: 3 };
const qr = qi, wv = Ne({
  name: "Edge",
  compatConfig: { MODE: 3 },
  props: ["id"],
  setup(e) {
    const {
      id: t,
      addSelectedEdges: n,
      connectionMode: o,
      edgeUpdaterRadius: i,
      emits: r,
      nodesSelectionActive: s,
      noPanClassName: a,
      getEdgeTypes: l,
      removeSelectedEdges: u,
      findEdge: c,
      findNode: d,
      isValidConnection: v,
      multiSelectionActive: f,
      disableKeyboardA11y: m,
      elementsSelectable: y,
      edgesUpdatable: C,
      edgesFocusable: E,
      hooks: O
    } = ke(), b = ue(() => c(e.id)), { emit: x, on: B } = ch(b.value, r), U = Ft(Oo), F = nn(), X = Ee(!1), ie = Ee(!1), Y = Ee(""), G = Ee(null), I = Ee("source"), oe = Ee(null), h = xe(
      () => typeof b.value.selectable > "u" ? y.value : b.value.selectable
    ), k = xe(() => typeof b.value.updatable > "u" ? C.value : b.value.updatable), p = xe(() => typeof b.value.focusable > "u" ? E.value : b.value.focusable);
    Rt(ah, e.id), Rt(lh, oe);
    const P = ue(() => b.value.class instanceof Function ? b.value.class(b.value) : b.value.class), M = ue(() => b.value.style instanceof Function ? b.value.style(b.value) : b.value.style), z = ue(() => {
      const g = b.value.type || "default", S = U?.[`edge-${g}`];
      if (S)
        return S;
      let D = b.value.template ?? l.value[g];
      if (typeof D == "string" && F) {
        const T = Object.keys(F.appContext.components);
        T && T.includes(g) && (D = _s(g, !1));
      }
      return D && typeof D != "string" ? D : (r.error(new ze(Pe.EDGE_TYPE_MISSING, D)), !1);
    }), { handlePointerDown: A } = ga({
      nodeId: Y,
      handleId: G,
      type: I,
      isValidConnection: v,
      edgeUpdaterType: I,
      onEdgeUpdate: te,
      onEdgeUpdateEnd: re
    });
    return () => {
      const g = d(b.value.source), S = d(b.value.target), D = "pathOptions" in b.value ? b.value.pathOptions : {};
      if (!g && !S)
        return r.error(new ze(Pe.EDGE_SOURCE_TARGET_MISSING, b.value.id, b.value.source, b.value.target)), null;
      if (!g)
        return r.error(new ze(Pe.EDGE_SOURCE_MISSING, b.value.id, b.value.source)), null;
      if (!S)
        return r.error(new ze(Pe.EDGE_TARGET_MISSING, b.value.id, b.value.target)), null;
      if (!b.value || b.value.hidden || g.hidden || S.hidden)
        return null;
      let T;
      o.value === Et.Strict ? T = g.handleBounds.source : T = [...g.handleBounds.source || [], ...g.handleBounds.target || []];
      const Q = Or(T, b.value.sourceHandle);
      let j;
      o.value === Et.Strict ? j = S.handleBounds.target : j = [...S.handleBounds.target || [], ...S.handleBounds.source || []];
      const le = Or(j, b.value.targetHandle), se = Q?.position || ae.Bottom, de = le?.position || ae.Top, { x: _e, y: $e } = Jt(g, Q, se), { x: qe, y: Ve } = Jt(S, le, de);
      return b.value.sourceX = _e, b.value.sourceY = $e, b.value.targetX = qe, b.value.targetY = Ve, Se(
        "g",
        {
          ref: oe,
          key: e.id,
          "data-id": e.id,
          class: [
            "vue-flow__edge",
            `vue-flow__edge-${z.value === !1 ? "default" : b.value.type || "default"}`,
            a.value,
            P.value,
            {
              updating: X.value,
              selected: b.value.selected,
              animated: b.value.animated,
              inactive: !h.value && !O.value.edgeClick.hasListeners()
            }
          ],
          tabIndex: p.value ? 0 : void 0,
          "aria-label": b.value.ariaLabel === null ? void 0 : b.value.ariaLabel ?? `Edge from ${b.value.source} to ${b.value.target}`,
          "aria-describedby": p.value ? `${Js}-${t}` : void 0,
          "aria-roledescription": "edge",
          role: p.value ? "group" : "img",
          ...b.value.domAttributes,
          onClick: W,
          onContextmenu: J,
          onDblclick: fe,
          onMouseenter: ye,
          onMousemove: ve,
          onMouseleave: be,
          onKeyDown: p.value ? w : void 0
        },
        [
          ie.value ? null : Se(z.value === !1 ? l.value.default : z.value, {
            id: e.id,
            sourceNode: g,
            targetNode: S,
            source: b.value.source,
            target: b.value.target,
            type: b.value.type,
            updatable: k.value,
            selected: b.value.selected,
            animated: b.value.animated,
            label: b.value.label,
            labelStyle: b.value.labelStyle,
            labelShowBg: b.value.labelShowBg,
            labelBgStyle: b.value.labelBgStyle,
            labelBgPadding: b.value.labelBgPadding,
            labelBgBorderRadius: b.value.labelBgBorderRadius,
            data: b.value.data,
            events: { ...b.value.events, ...B },
            style: M.value,
            markerStart: `url('#${Sn(b.value.markerStart, t)}')`,
            markerEnd: `url('#${Sn(b.value.markerEnd, t)}')`,
            sourcePosition: se,
            targetPosition: de,
            sourceX: _e,
            sourceY: $e,
            targetX: qe,
            targetY: Ve,
            sourceHandleId: b.value.sourceHandle,
            targetHandleId: b.value.targetHandle,
            interactionWidth: b.value.interactionWidth,
            ...D
          }),
          [
            k.value === "source" || k.value === !0 ? [
              Se(
                "g",
                {
                  onMousedown: ce,
                  onMouseenter: R,
                  onMouseout: Z
                },
                Se(qr, {
                  position: se,
                  centerX: _e,
                  centerY: $e,
                  radius: i.value,
                  type: "source",
                  "data-type": "source"
                })
              )
            ] : null,
            k.value === "target" || k.value === !0 ? [
              Se(
                "g",
                {
                  onMousedown: he,
                  onMouseenter: R,
                  onMouseout: Z
                },
                Se(qr, {
                  position: de,
                  centerX: qe,
                  centerY: Ve,
                  radius: i.value,
                  type: "target",
                  "data-type": "target"
                })
              )
            ] : null
          ]
        ]
      );
    };
    function R() {
      X.value = !0;
    }
    function Z() {
      X.value = !1;
    }
    function te(g, S) {
      x.update({ event: g, edge: b.value, connection: S });
    }
    function re(g) {
      x.updateEnd({ event: g, edge: b.value }), ie.value = !1;
    }
    function q(g, S) {
      g.button === 0 && (ie.value = !0, Y.value = S ? b.value.target : b.value.source, G.value = (S ? b.value.targetHandle : b.value.sourceHandle) ?? null, I.value = S ? "target" : "source", x.updateStart({ event: g, edge: b.value }), A(g));
    }
    function W(g) {
      var S;
      const D = { event: g, edge: b.value };
      h.value && (s.value = !1, b.value.selected && f.value ? (u([b.value]), (S = oe.value) == null || S.blur()) : n([b.value])), x.click(D);
    }
    function J(g) {
      x.contextMenu({ event: g, edge: b.value });
    }
    function fe(g) {
      x.doubleClick({ event: g, edge: b.value });
    }
    function ye(g) {
      x.mouseEnter({ event: g, edge: b.value });
    }
    function ve(g) {
      x.mouseMove({ event: g, edge: b.value });
    }
    function be(g) {
      x.mouseLeave({ event: g, edge: b.value });
    }
    function ce(g) {
      q(g, !0);
    }
    function he(g) {
      q(g, !1);
    }
    function w(g) {
      var S;
      !m.value && js.includes(g.key) && h.value && (g.key === "Escape" ? ((S = oe.value) == null || S.blur(), u([c(e.id)])) : n([c(e.id)]));
    }
  }
}), bv = wv, $v = Ne({
  name: "ConnectionLine",
  compatConfig: { MODE: 3 },
  setup() {
    var e;
    const {
      id: t,
      connectionMode: n,
      connectionStartHandle: o,
      connectionEndHandle: i,
      connectionPosition: r,
      connectionLineType: s,
      connectionLineStyle: a,
      connectionLineOptions: l,
      connectionStatus: u,
      viewport: c,
      findNode: d
    } = ke(), v = (e = Ft(Oo)) == null ? void 0 : e["connection-line"], f = ue(() => {
      var O;
      return d((O = o.value) == null ? void 0 : O.nodeId);
    }), m = ue(() => {
      var O;
      return d((O = i.value) == null ? void 0 : O.nodeId) ?? null;
    }), y = ue(() => ({
      x: (r.value.x - c.value.x) / c.value.zoom,
      y: (r.value.y - c.value.y) / c.value.zoom
    })), C = ue(
      () => l.value.markerStart ? `url(#${Sn(l.value.markerStart, t)})` : ""
    ), E = ue(
      () => l.value.markerEnd ? `url(#${Sn(l.value.markerEnd, t)})` : ""
    );
    return () => {
      var O, b, x;
      if (!f.value || !o.value)
        return null;
      const B = o.value.id, U = o.value.type, F = f.value.handleBounds;
      let X = F?.[U] ?? [];
      if (n.value === Et.Loose) {
        const M = F?.[U === "source" ? "target" : "source"] ?? [];
        X = [...X, ...M];
      }
      if (!X)
        return null;
      const ie = (B ? X.find((M) => M.id === B) : X[0]) ?? null, Y = ie?.position ?? ae.Top, { x: G, y: I } = Jt(f.value, ie, Y);
      let oe = null;
      m.value && (n.value === Et.Strict ? oe = ((O = m.value.handleBounds[U === "source" ? "target" : "source"]) == null ? void 0 : O.find(
        (M) => {
          var z;
          return M.id === ((z = i.value) == null ? void 0 : z.id);
        }
      )) || null : oe = ((b = [...m.value.handleBounds.source ?? [], ...m.value.handleBounds.target ?? []]) == null ? void 0 : b.find(
        (M) => {
          var z;
          return M.id === ((z = i.value) == null ? void 0 : z.id);
        }
      )) || null);
      const h = ((x = i.value) == null ? void 0 : x.position) ?? (Y ? $i[Y] : null);
      if (!Y || !h)
        return null;
      const k = s.value ?? l.value.type ?? kt.Bezier;
      let p = "";
      const P = {
        sourceX: G,
        sourceY: I,
        sourcePosition: Y,
        targetX: y.value.x,
        targetY: y.value.y,
        targetPosition: h
      };
      return k === kt.Bezier ? [p] = $a(P) : k === kt.Step ? [p] = xi({
        ...P,
        borderRadius: 0
      }) : k === kt.SmoothStep ? [p] = xi(P) : k === kt.SimpleBezier ? [p] = Ea(P) : p = `M${G},${I} ${y.value.x},${y.value.y}`, Se(
        "svg",
        { class: "vue-flow__edges vue-flow__connectionline vue-flow__container" },
        Se(
          "g",
          { class: "vue-flow__connection" },
          v ? Se(v, {
            sourceX: G,
            sourceY: I,
            sourcePosition: Y,
            targetX: y.value.x,
            targetY: y.value.y,
            targetPosition: h,
            sourceNode: f.value,
            sourceHandle: ie,
            targetNode: m.value,
            targetHandle: oe,
            markerEnd: E.value,
            markerStart: C.value,
            connectionStatus: u.value
          }) : Se("path", {
            d: p,
            class: [l.value.class, u.value, "vue-flow__connection-path"],
            style: {
              ...a.value,
              ...l.value.style
            },
            "marker-end": E.value,
            "marker-start": C.value
          })
        )
      );
    };
  }
}), Ev = $v, xv = ["id", "markerWidth", "markerHeight", "markerUnits", "orient"], Sv = {
  name: "MarkerType",
  compatConfig: { MODE: 3 }
}, Nv = /* @__PURE__ */ Ne({
  ...Sv,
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
    return (t, n) => (H(), ee("marker", {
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
      t.type === V(yo).ArrowClosed ? (H(), ee("polyline", {
        key: 0,
        style: Be({
          stroke: t.color,
          fill: t.color,
          strokeWidth: t.strokeWidth
        }),
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        points: "-5,-4 0,0 -5,4 -5,-4"
      }, null, 4)) : ge("", !0),
      t.type === V(yo).Arrow ? (H(), ee("polyline", {
        key: 1,
        style: Be({
          stroke: t.color,
          strokeWidth: t.strokeWidth
        }),
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        fill: "none",
        points: "-5,-4 0,0 -5,4"
      }, null, 4)) : ge("", !0)
    ], 8, xv));
  }
}), Cv = {
  class: "vue-flow__marker vue-flow__container",
  "aria-hidden": "true"
}, kv = {
  name: "MarkerDefinitions",
  compatConfig: { MODE: 3 }
}, Mv = /* @__PURE__ */ Ne({
  ...kv,
  setup(e) {
    const { id: t, edges: n, connectionLineOptions: o, defaultMarkerColor: i } = ke(), r = ue(() => {
      const s = /* @__PURE__ */ new Set(), a = [], l = (u) => {
        if (u) {
          const c = Sn(u, t);
          s.has(c) || (typeof u == "object" ? a.push({ ...u, id: c, color: u.color || i.value }) : a.push({ id: c, color: i.value, type: u }), s.add(c));
        }
      };
      for (const u of [o.value.markerEnd, o.value.markerStart])
        l(u);
      for (const u of n.value)
        for (const c of [u.markerStart, u.markerEnd])
          l(c);
      return a.sort((u, c) => u.id.localeCompare(c.id));
    });
    return (s, a) => (H(), ee("svg", Cv, [
      K("defs", null, [
        (H(!0), ee(Ae, null, nt(r.value, (l) => (H(), Ie(Nv, {
          id: l.id,
          key: l.id,
          type: l.type,
          color: l.color,
          width: l.width,
          height: l.height,
          markerUnits: l.markerUnits,
          "stroke-width": l.strokeWidth,
          orient: l.orient
        }, null, 8, ["id", "type", "color", "width", "height", "markerUnits", "stroke-width", "orient"]))), 128))
      ])
    ]));
  }
}), Tv = {
  name: "Edges",
  compatConfig: { MODE: 3 }
}, Iv = /* @__PURE__ */ Ne({
  ...Tv,
  setup(e) {
    const { findNode: t, getEdges: n, elevateEdgesOnSelect: o } = ke();
    return (i, r) => (H(), ee(Ae, null, [
      Oe(Mv),
      (H(!0), ee(Ae, null, nt(V(n), (s) => (H(), ee("svg", {
        key: s.id,
        class: "vue-flow__edges vue-flow__container",
        style: Be({ zIndex: V(Kf)(s, V(t), V(o)) })
      }, [
        Oe(V(bv), {
          id: s.id
        }, null, 8, ["id"])
      ], 4))), 128)),
      Oe(V(Ev))
    ], 64));
  }
}), Dv = Ne({
  name: "Node",
  compatConfig: { MODE: 3 },
  props: ["id", "resizeObserver"],
  setup(e) {
    const {
      id: t,
      noPanClassName: n,
      selectNodesOnDrag: o,
      nodesSelectionActive: i,
      multiSelectionActive: r,
      emits: s,
      removeSelectedNodes: a,
      addSelectedNodes: l,
      updateNodeDimensions: u,
      onUpdateNodeInternals: c,
      getNodeTypes: d,
      nodeExtent: v,
      elevateNodesOnSelect: f,
      disableKeyboardA11y: m,
      ariaLiveMessage: y,
      snapToGrid: C,
      snapGrid: E,
      nodeDragThreshold: O,
      nodesDraggable: b,
      elementsSelectable: x,
      nodesConnectable: B,
      nodesFocusable: U,
      hooks: F
    } = ke(), X = Ee(null);
    Rt(va, X), Rt(ha, e.id);
    const ie = Ft(Oo), Y = nn(), G = ya(), { node: I, parentNode: oe } = ma(e.id), { emit: h, on: k } = vh(I, s), p = xe(() => typeof I.draggable > "u" ? b.value : I.draggable), P = xe(() => typeof I.selectable > "u" ? x.value : I.selectable), M = xe(() => typeof I.connectable > "u" ? B.value : I.connectable), z = xe(() => typeof I.focusable > "u" ? U.value : I.focusable), A = ue(
      () => P.value || p.value || F.value.nodeClick.hasListeners() || F.value.nodeDoubleClick.hasListeners() || F.value.nodeMouseEnter.hasListeners() || F.value.nodeMouseMove.hasListeners() || F.value.nodeMouseLeave.hasListeners()
    ), R = xe(() => !!I.dimensions.width && !!I.dimensions.height), Z = ue(() => {
      const S = I.type || "default", D = ie?.[`node-${S}`];
      if (D)
        return D;
      let T = I.template || d.value[S];
      if (typeof T == "string" && Y) {
        const Q = Object.keys(Y.appContext.components);
        Q && Q.includes(S) && (T = _s(S, !1));
      }
      return T && typeof T != "string" ? T : (s.error(new ze(Pe.NODE_TYPE_MISSING, T)), !1);
    }), te = pa({
      id: e.id,
      el: X,
      disabled: () => !p.value,
      selectable: P,
      dragHandle: () => I.dragHandle,
      onStart(S) {
        h.dragStart(S);
      },
      onDrag(S) {
        h.drag(S);
      },
      onStop(S) {
        h.dragStop(S);
      },
      onClick(S) {
        w(S);
      }
    }), re = ue(() => I.class instanceof Function ? I.class(I) : I.class), q = ue(() => {
      const S = (I.style instanceof Function ? I.style(I) : I.style) || {}, D = I.width instanceof Function ? I.width(I) : I.width, T = I.height instanceof Function ? I.height(I) : I.height;
      return !S.width && D && (S.width = typeof D == "string" ? D : `${D}px`), !S.height && T && (S.height = typeof T == "string" ? T : `${T}px`), S;
    }), W = xe(() => Number(I.zIndex ?? q.value.zIndex ?? 0));
    return c((S) => {
      (S.includes(e.id) || !S.length) && fe();
    }), rt(() => {
      Ce(
        () => I.hidden,
        (S = !1, D, T) => {
          !S && X.value && (e.resizeObserver.observe(X.value), T(() => {
            X.value && e.resizeObserver.unobserve(X.value);
          }));
        },
        { immediate: !0, flush: "post" }
      );
    }), Ce([() => I.type, () => I.sourcePosition, () => I.targetPosition], () => {
      Ue(() => {
        u([{ id: e.id, nodeElement: X.value, forceUpdate: !0 }]);
      });
    }), Ce(
      [
        () => I.position.x,
        () => I.position.y,
        () => {
          var S;
          return (S = oe.value) == null ? void 0 : S.computedPosition.x;
        },
        () => {
          var S;
          return (S = oe.value) == null ? void 0 : S.computedPosition.y;
        },
        () => {
          var S;
          return (S = oe.value) == null ? void 0 : S.computedPosition.z;
        },
        W,
        () => I.selected,
        () => I.dimensions.height,
        () => I.dimensions.width,
        () => {
          var S;
          return (S = oe.value) == null ? void 0 : S.dimensions.height;
        },
        () => {
          var S;
          return (S = oe.value) == null ? void 0 : S.dimensions.width;
        }
      ],
      ([S, D, T, Q, j, le]) => {
        const se = {
          x: S,
          y: D,
          z: le + (f.value && I.selected ? 1e3 : 0)
        };
        typeof T < "u" && typeof Q < "u" ? I.computedPosition = Yf({ x: T, y: Q, z: j }, se) : I.computedPosition = se;
      },
      { flush: "post", immediate: !0 }
    ), Ce([() => I.extent, v], ([S, D], [T, Q]) => {
      (S !== T || D !== Q) && J();
    }), I.extent === "parent" || typeof I.extent == "object" && "range" in I.extent && I.extent.range === "parent" ? di(() => R).toBe(!0).then(J) : J(), () => I.hidden ? null : Se(
      "div",
      {
        ref: X,
        "data-id": I.id,
        class: [
          "vue-flow__node",
          `vue-flow__node-${Z.value === !1 ? "default" : I.type || "default"}`,
          {
            [n.value]: p.value,
            dragging: te?.value,
            draggable: p.value,
            selected: I.selected,
            selectable: P.value,
            parent: I.isParent
          },
          re.value
        ],
        style: {
          visibility: R.value ? "visible" : "hidden",
          zIndex: I.computedPosition.z ?? W.value,
          transform: `translate(${I.computedPosition.x}px,${I.computedPosition.y}px)`,
          pointerEvents: A.value ? "all" : "none",
          ...q.value
        },
        tabIndex: z.value ? 0 : void 0,
        role: z.value ? "group" : void 0,
        "aria-describedby": m.value ? void 0 : `${Qs}-${t}`,
        "aria-label": I.ariaLabel,
        "aria-roledescription": "node",
        ...I.domAttributes,
        onMouseenter: ye,
        onMousemove: ve,
        onMouseleave: be,
        onContextmenu: ce,
        onClick: w,
        onDblclick: he,
        onKeydown: g
      },
      [
        Se(Z.value === !1 ? d.value.default : Z.value, {
          id: I.id,
          type: I.type,
          data: I.data,
          events: { ...I.events, ...k },
          selected: I.selected,
          resizing: I.resizing,
          dragging: te.value,
          connectable: M.value,
          position: I.computedPosition,
          dimensions: I.dimensions,
          isValidTargetPos: I.isValidTargetPos,
          isValidSourcePos: I.isValidSourcePos,
          parent: I.parentNode,
          parentNodeId: I.parentNode,
          zIndex: I.computedPosition.z ?? W.value,
          targetPosition: I.targetPosition,
          sourcePosition: I.sourcePosition,
          label: I.label,
          dragHandle: I.dragHandle,
          onUpdateNodeInternals: fe
        })
      ]
    );
    function J() {
      const S = I.computedPosition, { computedPosition: D, position: T } = Xi(
        I,
        C.value ? Po(S, E.value) : S,
        s.error,
        v.value,
        oe.value
      );
      (I.computedPosition.x !== D.x || I.computedPosition.y !== D.y) && (I.computedPosition = { ...I.computedPosition, ...D }), (I.position.x !== T.x || I.position.y !== T.y) && (I.position = T);
    }
    function fe() {
      X.value && u([{ id: e.id, nodeElement: X.value, forceUpdate: !0 }]);
    }
    function ye(S) {
      te?.value || h.mouseEnter({ event: S, node: I });
    }
    function ve(S) {
      te?.value || h.mouseMove({ event: S, node: I });
    }
    function be(S) {
      te?.value || h.mouseLeave({ event: S, node: I });
    }
    function ce(S) {
      return h.contextMenu({ event: S, node: I });
    }
    function he(S) {
      return h.doubleClick({ event: S, node: I });
    }
    function w(S) {
      P.value && (!o.value || !p.value || O.value > 0) && Ei(
        I,
        r.value,
        l,
        a,
        i,
        !1,
        X.value
      ), h.click({ event: S, node: I });
    }
    function g(S) {
      if (!(wi(S) || m.value))
        if (js.includes(S.key) && P.value) {
          const D = S.key === "Escape";
          Ei(
            I,
            r.value,
            l,
            a,
            i,
            D,
            X.value
          );
        } else p.value && I.selected && qt[S.key] && (S.preventDefault(), y.value = `Moved selected node ${S.key.replace("Arrow", "").toLowerCase()}. New position, x: ${~~I.position.x}, y: ${~~I.position.y}`, G(
          {
            x: qt[S.key].x,
            y: qt[S.key].y
          },
          S.shiftKey
        ));
    }
  }
}), Av = Dv;
function Pv(e = { includeHiddenNodes: !1 }) {
  const { nodes: t } = ke();
  return ue(() => {
    if (t.value.length === 0)
      return !1;
    for (const n of t.value)
      if ((e.includeHiddenNodes || !n.hidden) && (n?.handleBounds === void 0 || n.dimensions.width === 0 || n.dimensions.height === 0))
        return !1;
    return !0;
  });
}
const Ov = { class: "vue-flow__nodes vue-flow__container" }, zv = {
  name: "Nodes",
  compatConfig: { MODE: 3 }
}, Rv = /* @__PURE__ */ Ne({
  ...zv,
  setup(e) {
    const { getNodes: t, updateNodeDimensions: n, emits: o } = ke(), i = Pv(), r = Ee();
    return Ce(
      i,
      (s) => {
        s && Ue(() => {
          o.nodesInitialized(t.value);
        });
      },
      { immediate: !0 }
    ), rt(() => {
      r.value = new ResizeObserver((s) => {
        const a = s.map((l) => ({
          id: l.target.getAttribute("data-id"),
          nodeElement: l.target,
          forceUpdate: !0
        }));
        Ue(() => n(a));
      });
    }), ko(() => {
      var s;
      return (s = r.value) == null ? void 0 : s.disconnect();
    }), (s, a) => (H(), ee("div", Ov, [
      r.value ? (H(!0), ee(Ae, { key: 0 }, nt(V(t), (l, u, c, d) => {
        const v = [l.id];
        if (d && d.key === l.id && Cl(d, v))
          return d;
        const f = (H(), Ie(V(Av), {
          id: l.id,
          key: l.id,
          "resize-observer": r.value
        }, null, 8, ["id", "resize-observer"]));
        return f.memo = v, f;
      }, a, 0), 128)) : ge("", !0)
    ]));
  }
});
function Bv() {
  const { emits: e } = ke();
  rt(() => {
    if (fa()) {
      const t = document.querySelector(".vue-flow__pane");
      t && window.getComputedStyle(t).zIndex !== "1" && e.error(new ze(Pe.MISSING_STYLES));
    }
  });
}
const Lv = /* @__PURE__ */ K("div", { class: "vue-flow__edge-labels" }, null, -1), Vv = {
  name: "VueFlow",
  compatConfig: { MODE: 3 }
}, Hv = /* @__PURE__ */ Ne({
  ...Vv,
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
    const o = e, i = ms(), r = Zo(o, "modelValue", n), s = Zo(o, "nodes", n), a = Zo(o, "edges", n), l = ke(o), u = yh({ modelValue: r, nodes: s, edges: a }, o, l);
    return wh(n, l.hooks), mv(), Bv(), Rt(Oo, i), Sl(u), t(l), (c, d) => (H(), ee("div", {
      ref: V(l).vueFlowRef,
      class: "vue-flow"
    }, [
      Oe(dv, null, {
        default: Ye(() => [
          Oe(Iv),
          Lv,
          Oe(Rv),
          Te(c.$slots, "zoom-pane")
        ]),
        _: 3
      }),
      Te(c.$slots, "default"),
      Oe(gv)
    ], 512));
  }
}), Fv = {
  name: "Panel",
  compatConfig: { MODE: 3 }
}, Sa = /* @__PURE__ */ Ne({
  ...Fv,
  props: {
    position: {}
  },
  setup(e) {
    const t = e, { userSelectionActive: n } = ke(), o = ue(() => `${t.position}`.split("-"));
    return (i, r) => (H(), ee("div", {
      class: Le(["vue-flow__panel", o.value]),
      style: Be({ pointerEvents: V(n) ? "none" : "all" })
    }, [
      Te(i.$slots, "default")
    ], 6));
  }
});
var ft = /* @__PURE__ */ ((e) => (e.Lines = "lines", e.Dots = "dots", e))(ft || {});
const Na = function({ dimensions: e, size: t, color: n }) {
  return Se("path", {
    stroke: n,
    "stroke-width": t,
    d: `M${e[0] / 2} 0 V${e[1]} M0 ${e[1] / 2} H${e[0]}`
  });
}, Ca = function({ radius: e, color: t }) {
  return Se("circle", { cx: e, cy: e, r: e, fill: t });
};
ft.Lines + "", ft.Dots + "";
const Yv = {
  [ft.Dots]: "#81818a",
  [ft.Lines]: "#eee"
}, Uv = ["id", "x", "y", "width", "height", "patternTransform"], Xv = {
  key: 2,
  height: "100",
  width: "100"
}, Gv = ["fill"], qv = ["x", "y", "fill"], Zv = {
  name: "Background",
  compatConfig: { MODE: 3 }
}, Kv = /* @__PURE__ */ Ne({
  ...Zv,
  props: {
    id: {},
    variant: { default: () => ft.Dots },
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
    const { id: t, viewport: n } = ke(), o = ue(() => {
      const s = n.value.zoom, [a, l] = Array.isArray(e.gap) ? e.gap : [e.gap, e.gap], u = [a * s || 1, l * s || 1], c = e.size * s, [d, v] = Array.isArray(e.offset) ? e.offset : [e.offset, e.offset], f = [d * s || 1 + u[0] / 2, v * s || 1 + u[1] / 2];
      return {
        scaledGap: u,
        offset: f,
        size: c
      };
    }), i = xe(() => `pattern-${t}${e.id ? `-${e.id}` : ""}`), r = xe(() => e.color || e.patternColor || Yv[e.variant || ft.Dots]);
    return (s, a) => (H(), ee("svg", {
      class: "vue-flow__background vue-flow__container",
      style: Be({
        height: `${s.height > 100 ? 100 : s.height}%`,
        width: `${s.width > 100 ? 100 : s.width}%`
      })
    }, [
      Te(s.$slots, "pattern-container", { id: i.value }, () => [
        K("pattern", {
          id: i.value,
          x: V(n).x % o.value.scaledGap[0],
          y: V(n).y % o.value.scaledGap[1],
          width: o.value.scaledGap[0],
          height: o.value.scaledGap[1],
          patternTransform: `translate(-${o.value.offset[0]},-${o.value.offset[1]})`,
          patternUnits: "userSpaceOnUse"
        }, [
          Te(s.$slots, "pattern", {}, () => [
            s.variant === V(ft).Lines ? (H(), Ie(V(Na), {
              key: 0,
              size: s.lineWidth,
              color: r.value,
              dimensions: o.value.scaledGap
            }, null, 8, ["size", "color", "dimensions"])) : s.variant === V(ft).Dots ? (H(), Ie(V(Ca), {
              key: 1,
              color: r.value,
              radius: o.value.size / 2
            }, null, 8, ["color", "radius"])) : ge("", !0),
            s.bgColor ? (H(), ee("svg", Xv, [
              K("rect", {
                width: "100%",
                height: "100%",
                fill: s.bgColor
              }, null, 8, Gv)
            ])) : ge("", !0)
          ])
        ], 8, Uv)
      ]),
      K("rect", {
        x: s.x,
        y: s.y,
        width: "100%",
        height: "100%",
        fill: `url(#${i.value})`
      }, null, 8, qv),
      Te(s.$slots, "default", { id: i.value })
    ], 4));
  }
}), Wv = {
  name: "ControlButton",
  compatConfig: { MODE: 3 }
}, Qv = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [o, i] of t)
    n[o] = i;
  return n;
}, Jv = {
  type: "button",
  class: "vue-flow__controls-button"
};
function jv(e, t, n, o, i, r) {
  return H(), ee("button", Jv, [
    Te(e.$slots, "default")
  ]);
}
const qn = /* @__PURE__ */ Qv(Wv, [["render", jv]]), ep = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 32"
}, tp = /* @__PURE__ */ K("path", { d: "M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z" }, null, -1), np = [
  tp
];
function op(e, t) {
  return H(), ee("svg", ep, np);
}
const ip = { render: op }, rp = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 5"
}, sp = /* @__PURE__ */ K("path", { d: "M0 0h32v4.2H0z" }, null, -1), ap = [
  sp
];
function lp(e, t) {
  return H(), ee("svg", rp, ap);
}
const up = { render: lp }, cp = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 30"
}, dp = /* @__PURE__ */ K("path", { d: "M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0 0 27.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94a.919.919 0 0 1-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z" }, null, -1), fp = [
  dp
];
function hp(e, t) {
  return H(), ee("svg", cp, fp);
}
const vp = { render: hp }, pp = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 25 32"
}, gp = /* @__PURE__ */ K("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 0 0 0 13.714v15.238A3.056 3.056 0 0 0 3.048 32h18.285a3.056 3.056 0 0 0 3.048-3.048V13.714a3.056 3.056 0 0 0-3.048-3.047zM12.19 24.533a3.056 3.056 0 0 1-3.047-3.047 3.056 3.056 0 0 1 3.047-3.048 3.056 3.056 0 0 1 3.048 3.048 3.056 3.056 0 0 1-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z" }, null, -1), mp = [
  gp
];
function yp(e, t) {
  return H(), ee("svg", pp, mp);
}
const _p = { render: yp }, wp = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 25 32"
}, bp = /* @__PURE__ */ K("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 0 0 0 13.714v15.238A3.056 3.056 0 0 0 3.048 32h18.285a3.056 3.056 0 0 0 3.048-3.048V13.714a3.056 3.056 0 0 0-3.048-3.047zM12.19 24.533a3.056 3.056 0 0 1-3.047-3.047 3.056 3.056 0 0 1 3.047-3.048 3.056 3.056 0 0 1 3.048 3.048 3.056 3.056 0 0 1-3.048 3.047z" }, null, -1), $p = [
  bp
];
function Ep(e, t) {
  return H(), ee("svg", wp, $p);
}
const xp = { render: Ep }, Sp = {
  name: "Controls",
  compatConfig: { MODE: 3 }
}, Np = /* @__PURE__ */ Ne({
  ...Sp,
  props: {
    showZoom: { type: Boolean, default: !0 },
    showFitView: { type: Boolean, default: !0 },
    showInteractive: { type: Boolean, default: !0 },
    fitViewParams: {},
    position: { default: () => Ws.BottomLeft }
  },
  emits: ["zoomIn", "zoomOut", "fitView", "interactionChange"],
  setup(e, { emit: t }) {
    const {
      nodesDraggable: n,
      nodesConnectable: o,
      elementsSelectable: i,
      setInteractive: r,
      zoomIn: s,
      zoomOut: a,
      fitView: l,
      viewport: u,
      minZoom: c,
      maxZoom: d
    } = ke(), v = xe(() => n.value || o.value || i.value), f = xe(() => u.value.zoom <= c.value), m = xe(() => u.value.zoom >= d.value);
    function y() {
      s(), t("zoomIn");
    }
    function C() {
      a(), t("zoomOut");
    }
    function E() {
      l(e.fitViewParams), t("fitView");
    }
    function O() {
      r(!v.value), t("interactionChange", !v.value);
    }
    return (b, x) => (H(), Ie(V(Sa), {
      class: "vue-flow__controls",
      position: b.position
    }, {
      default: Ye(() => [
        Te(b.$slots, "top"),
        b.showZoom ? (H(), ee(Ae, { key: 0 }, [
          Te(b.$slots, "control-zoom-in", {}, () => [
            Oe(qn, {
              class: "vue-flow__controls-zoomin",
              disabled: m.value,
              onClick: y
            }, {
              default: Ye(() => [
                Te(b.$slots, "icon-zoom-in", {}, () => [
                  (H(), Ie(Ct(V(ip))))
                ])
              ]),
              _: 3
            }, 8, ["disabled"])
          ]),
          Te(b.$slots, "control-zoom-out", {}, () => [
            Oe(qn, {
              class: "vue-flow__controls-zoomout",
              disabled: f.value,
              onClick: C
            }, {
              default: Ye(() => [
                Te(b.$slots, "icon-zoom-out", {}, () => [
                  (H(), Ie(Ct(V(up))))
                ])
              ]),
              _: 3
            }, 8, ["disabled"])
          ])
        ], 64)) : ge("", !0),
        b.showFitView ? Te(b.$slots, "control-fit-view", { key: 1 }, () => [
          Oe(qn, {
            class: "vue-flow__controls-fitview",
            onClick: E
          }, {
            default: Ye(() => [
              Te(b.$slots, "icon-fit-view", {}, () => [
                (H(), Ie(Ct(V(vp))))
              ])
            ]),
            _: 3
          })
        ]) : ge("", !0),
        b.showInteractive ? Te(b.$slots, "control-interactive", { key: 2 }, () => [
          b.showInteractive ? (H(), Ie(qn, {
            key: 0,
            class: "vue-flow__controls-interactive",
            onClick: O
          }, {
            default: Ye(() => [
              v.value ? Te(b.$slots, "icon-unlock", { key: 0 }, () => [
                (H(), Ie(Ct(V(xp))))
              ]) : ge("", !0),
              v.value ? ge("", !0) : Te(b.$slots, "icon-lock", { key: 1 }, () => [
                (H(), Ie(Ct(V(_p))))
              ])
            ]),
            _: 3
          })) : ge("", !0)
        ]) : ge("", !0),
        Te(b.$slots, "default")
      ]),
      _: 3
    }, 8, ["position"]));
  }
});
var Cp = { value: () => {
} };
function Zi() {
  for (var e = 0, t = arguments.length, n = {}, o; e < t; ++e) {
    if (!(o = arguments[e] + "") || o in n || /[\s.]/.test(o)) throw new Error("illegal type: " + o);
    n[o] = [];
  }
  return new ro(n);
}
function ro(e) {
  this._ = e;
}
function kp(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var o = "", i = n.indexOf(".");
    if (i >= 0 && (o = n.slice(i + 1), n = n.slice(0, i)), n && !t.hasOwnProperty(n)) throw new Error("unknown type: " + n);
    return { type: n, name: o };
  });
}
ro.prototype = Zi.prototype = {
  constructor: ro,
  on: function(e, t) {
    var n = this._, o = kp(e + "", n), i, r = -1, s = o.length;
    if (arguments.length < 2) {
      for (; ++r < s; ) if ((i = (e = o[r]).type) && (i = Mp(n[i], e.name))) return i;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++r < s; )
      if (i = (e = o[r]).type) n[i] = Zr(n[i], e.name, t);
      else if (t == null) for (i in n) n[i] = Zr(n[i], e.name, null);
    return this;
  },
  copy: function() {
    var e = {}, t = this._;
    for (var n in t) e[n] = t[n].slice();
    return new ro(e);
  },
  call: function(e, t) {
    if ((i = arguments.length - 2) > 0) for (var n = new Array(i), o = 0, i, r; o < i; ++o) n[o] = arguments[o + 2];
    if (!this._.hasOwnProperty(e)) throw new Error("unknown type: " + e);
    for (r = this._[e], o = 0, i = r.length; o < i; ++o) r[o].value.apply(t, n);
  },
  apply: function(e, t, n) {
    if (!this._.hasOwnProperty(e)) throw new Error("unknown type: " + e);
    for (var o = this._[e], i = 0, r = o.length; i < r; ++i) o[i].value.apply(t, n);
  }
};
function Mp(e, t) {
  for (var n = 0, o = e.length, i; n < o; ++n)
    if ((i = e[n]).name === t)
      return i.value;
}
function Zr(e, t, n) {
  for (var o = 0, i = e.length; o < i; ++o)
    if (e[o].name === t) {
      e[o] = Cp, e = e.slice(0, o).concat(e.slice(o + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
var Si = "http://www.w3.org/1999/xhtml";
const Kr = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: Si,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function Vo(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), Kr.hasOwnProperty(t) ? { space: Kr[t], local: e } : e;
}
function Tp(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === Si && t.documentElement.namespaceURI === Si ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function Ip(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function ka(e) {
  var t = Vo(e);
  return (t.local ? Ip : Tp)(t);
}
function Dp() {
}
function Ki(e) {
  return e == null ? Dp : function() {
    return this.querySelector(e);
  };
}
function Ap(e) {
  typeof e != "function" && (e = Ki(e));
  for (var t = this._groups, n = t.length, o = new Array(n), i = 0; i < n; ++i)
    for (var r = t[i], s = r.length, a = o[i] = new Array(s), l, u, c = 0; c < s; ++c)
      (l = r[c]) && (u = e.call(l, l.__data__, c, r)) && ("__data__" in l && (u.__data__ = l.__data__), a[c] = u);
  return new Ge(o, this._parents);
}
function Pp(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function Op() {
  return [];
}
function Ma(e) {
  return e == null ? Op : function() {
    return this.querySelectorAll(e);
  };
}
function zp(e) {
  return function() {
    return Pp(e.apply(this, arguments));
  };
}
function Rp(e) {
  typeof e == "function" ? e = zp(e) : e = Ma(e);
  for (var t = this._groups, n = t.length, o = [], i = [], r = 0; r < n; ++r)
    for (var s = t[r], a = s.length, l, u = 0; u < a; ++u)
      (l = s[u]) && (o.push(e.call(l, l.__data__, u, s)), i.push(l));
  return new Ge(o, i);
}
function Ta(e) {
  return function() {
    return this.matches(e);
  };
}
function Ia(e) {
  return function(t) {
    return t.matches(e);
  };
}
var Bp = Array.prototype.find;
function Lp(e) {
  return function() {
    return Bp.call(this.children, e);
  };
}
function Vp() {
  return this.firstElementChild;
}
function Hp(e) {
  return this.select(e == null ? Vp : Lp(typeof e == "function" ? e : Ia(e)));
}
var Fp = Array.prototype.filter;
function Yp() {
  return Array.from(this.children);
}
function Up(e) {
  return function() {
    return Fp.call(this.children, e);
  };
}
function Xp(e) {
  return this.selectAll(e == null ? Yp : Up(typeof e == "function" ? e : Ia(e)));
}
function Gp(e) {
  typeof e != "function" && (e = Ta(e));
  for (var t = this._groups, n = t.length, o = new Array(n), i = 0; i < n; ++i)
    for (var r = t[i], s = r.length, a = o[i] = [], l, u = 0; u < s; ++u)
      (l = r[u]) && e.call(l, l.__data__, u, r) && a.push(l);
  return new Ge(o, this._parents);
}
function Da(e) {
  return new Array(e.length);
}
function qp() {
  return new Ge(this._enter || this._groups.map(Da), this._parents);
}
function $o(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
$o.prototype = {
  constructor: $o,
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
function Zp(e) {
  return function() {
    return e;
  };
}
function Kp(e, t, n, o, i, r) {
  for (var s = 0, a, l = t.length, u = r.length; s < u; ++s)
    (a = t[s]) ? (a.__data__ = r[s], o[s] = a) : n[s] = new $o(e, r[s]);
  for (; s < l; ++s)
    (a = t[s]) && (i[s] = a);
}
function Wp(e, t, n, o, i, r, s) {
  var a, l, u = /* @__PURE__ */ new Map(), c = t.length, d = r.length, v = new Array(c), f;
  for (a = 0; a < c; ++a)
    (l = t[a]) && (v[a] = f = s.call(l, l.__data__, a, t) + "", u.has(f) ? i[a] = l : u.set(f, l));
  for (a = 0; a < d; ++a)
    f = s.call(e, r[a], a, r) + "", (l = u.get(f)) ? (o[a] = l, l.__data__ = r[a], u.delete(f)) : n[a] = new $o(e, r[a]);
  for (a = 0; a < c; ++a)
    (l = t[a]) && u.get(v[a]) === l && (i[a] = l);
}
function Qp(e) {
  return e.__data__;
}
function Jp(e, t) {
  if (!arguments.length) return Array.from(this, Qp);
  var n = t ? Wp : Kp, o = this._parents, i = this._groups;
  typeof e != "function" && (e = Zp(e));
  for (var r = i.length, s = new Array(r), a = new Array(r), l = new Array(r), u = 0; u < r; ++u) {
    var c = o[u], d = i[u], v = d.length, f = jp(e.call(c, c && c.__data__, u, o)), m = f.length, y = a[u] = new Array(m), C = s[u] = new Array(m), E = l[u] = new Array(v);
    n(c, d, y, C, E, f, t);
    for (var O = 0, b = 0, x, B; O < m; ++O)
      if (x = y[O]) {
        for (O >= b && (b = O + 1); !(B = C[b]) && ++b < m; ) ;
        x._next = B || null;
      }
  }
  return s = new Ge(s, o), s._enter = a, s._exit = l, s;
}
function jp(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function eg() {
  return new Ge(this._exit || this._groups.map(Da), this._parents);
}
function tg(e, t, n) {
  var o = this.enter(), i = this, r = this.exit();
  return typeof e == "function" ? (o = e(o), o && (o = o.selection())) : o = o.append(e + ""), t != null && (i = t(i), i && (i = i.selection())), n == null ? r.remove() : n(r), o && i ? o.merge(i).order() : i;
}
function ng(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, o = t._groups, i = n.length, r = o.length, s = Math.min(i, r), a = new Array(i), l = 0; l < s; ++l)
    for (var u = n[l], c = o[l], d = u.length, v = a[l] = new Array(d), f, m = 0; m < d; ++m)
      (f = u[m] || c[m]) && (v[m] = f);
  for (; l < i; ++l)
    a[l] = n[l];
  return new Ge(a, this._parents);
}
function og() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var o = e[t], i = o.length - 1, r = o[i], s; --i >= 0; )
      (s = o[i]) && (r && s.compareDocumentPosition(r) ^ 4 && r.parentNode.insertBefore(s, r), r = s);
  return this;
}
function ig(e) {
  e || (e = rg);
  function t(d, v) {
    return d && v ? e(d.__data__, v.__data__) : !d - !v;
  }
  for (var n = this._groups, o = n.length, i = new Array(o), r = 0; r < o; ++r) {
    for (var s = n[r], a = s.length, l = i[r] = new Array(a), u, c = 0; c < a; ++c)
      (u = s[c]) && (l[c] = u);
    l.sort(t);
  }
  return new Ge(i, this._parents).order();
}
function rg(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function sg() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function ag() {
  return Array.from(this);
}
function lg() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var o = e[t], i = 0, r = o.length; i < r; ++i) {
      var s = o[i];
      if (s) return s;
    }
  return null;
}
function ug() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function cg() {
  return !this.node();
}
function dg(e) {
  for (var t = this._groups, n = 0, o = t.length; n < o; ++n)
    for (var i = t[n], r = 0, s = i.length, a; r < s; ++r)
      (a = i[r]) && e.call(a, a.__data__, r, i);
  return this;
}
function fg(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function hg(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function vg(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function pg(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function gg(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function mg(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function yg(e, t) {
  var n = Vo(e);
  if (arguments.length < 2) {
    var o = this.node();
    return n.local ? o.getAttributeNS(n.space, n.local) : o.getAttribute(n);
  }
  return this.each((t == null ? n.local ? hg : fg : typeof t == "function" ? n.local ? mg : gg : n.local ? pg : vg)(n, t));
}
function Aa(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function _g(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function wg(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function bg(e, t, n) {
  return function() {
    var o = t.apply(this, arguments);
    o == null ? this.style.removeProperty(e) : this.style.setProperty(e, o, n);
  };
}
function $g(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? _g : typeof t == "function" ? bg : wg)(e, t, n ?? "")) : en(this.node(), e);
}
function en(e, t) {
  return e.style.getPropertyValue(t) || Aa(e).getComputedStyle(e, null).getPropertyValue(t);
}
function Eg(e) {
  return function() {
    delete this[e];
  };
}
function xg(e, t) {
  return function() {
    this[e] = t;
  };
}
function Sg(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function Ng(e, t) {
  return arguments.length > 1 ? this.each((t == null ? Eg : typeof t == "function" ? Sg : xg)(e, t)) : this.node()[e];
}
function Pa(e) {
  return e.trim().split(/^|\s+/);
}
function Wi(e) {
  return e.classList || new Oa(e);
}
function Oa(e) {
  this._node = e, this._names = Pa(e.getAttribute("class") || "");
}
Oa.prototype = {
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
function za(e, t) {
  for (var n = Wi(e), o = -1, i = t.length; ++o < i; ) n.add(t[o]);
}
function Ra(e, t) {
  for (var n = Wi(e), o = -1, i = t.length; ++o < i; ) n.remove(t[o]);
}
function Cg(e) {
  return function() {
    za(this, e);
  };
}
function kg(e) {
  return function() {
    Ra(this, e);
  };
}
function Mg(e, t) {
  return function() {
    (t.apply(this, arguments) ? za : Ra)(this, e);
  };
}
function Tg(e, t) {
  var n = Pa(e + "");
  if (arguments.length < 2) {
    for (var o = Wi(this.node()), i = -1, r = n.length; ++i < r; ) if (!o.contains(n[i])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? Mg : t ? Cg : kg)(n, t));
}
function Ig() {
  this.textContent = "";
}
function Dg(e) {
  return function() {
    this.textContent = e;
  };
}
function Ag(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function Pg(e) {
  return arguments.length ? this.each(e == null ? Ig : (typeof e == "function" ? Ag : Dg)(e)) : this.node().textContent;
}
function Og() {
  this.innerHTML = "";
}
function zg(e) {
  return function() {
    this.innerHTML = e;
  };
}
function Rg(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function Bg(e) {
  return arguments.length ? this.each(e == null ? Og : (typeof e == "function" ? Rg : zg)(e)) : this.node().innerHTML;
}
function Lg() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function Vg() {
  return this.each(Lg);
}
function Hg() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function Fg() {
  return this.each(Hg);
}
function Yg(e) {
  var t = typeof e == "function" ? e : ka(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function Ug() {
  return null;
}
function Xg(e, t) {
  var n = typeof e == "function" ? e : ka(e), o = t == null ? Ug : typeof t == "function" ? t : Ki(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), o.apply(this, arguments) || null);
  });
}
function Gg() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function qg() {
  return this.each(Gg);
}
function Zg() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function Kg() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function Wg(e) {
  return this.select(e ? Kg : Zg);
}
function Qg(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function Jg(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function jg(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", o = t.indexOf(".");
    return o >= 0 && (n = t.slice(o + 1), t = t.slice(0, o)), { type: t, name: n };
  });
}
function em(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, o = -1, i = t.length, r; n < i; ++n)
        r = t[n], (!e.type || r.type === e.type) && r.name === e.name ? this.removeEventListener(r.type, r.listener, r.options) : t[++o] = r;
      ++o ? t.length = o : delete this.__on;
    }
  };
}
function tm(e, t, n) {
  return function() {
    var o = this.__on, i, r = Jg(t);
    if (o) {
      for (var s = 0, a = o.length; s < a; ++s)
        if ((i = o[s]).type === e.type && i.name === e.name) {
          this.removeEventListener(i.type, i.listener, i.options), this.addEventListener(i.type, i.listener = r, i.options = n), i.value = t;
          return;
        }
    }
    this.addEventListener(e.type, r, n), i = { type: e.type, name: e.name, value: t, listener: r, options: n }, o ? o.push(i) : this.__on = [i];
  };
}
function nm(e, t, n) {
  var o = jg(e + ""), i, r = o.length, s;
  if (arguments.length < 2) {
    var a = this.node().__on;
    if (a) {
      for (var l = 0, u = a.length, c; l < u; ++l)
        for (i = 0, c = a[l]; i < r; ++i)
          if ((s = o[i]).type === c.type && s.name === c.name)
            return c.value;
    }
    return;
  }
  for (a = t ? tm : em, i = 0; i < r; ++i) this.each(a(o[i], t, n));
  return this;
}
function Ba(e, t, n) {
  var o = Aa(e), i = o.CustomEvent;
  typeof i == "function" ? i = new i(t, n) : (i = o.document.createEvent("Event"), n ? (i.initEvent(t, n.bubbles, n.cancelable), i.detail = n.detail) : i.initEvent(t, !1, !1)), e.dispatchEvent(i);
}
function om(e, t) {
  return function() {
    return Ba(this, e, t);
  };
}
function im(e, t) {
  return function() {
    return Ba(this, e, t.apply(this, arguments));
  };
}
function rm(e, t) {
  return this.each((typeof t == "function" ? im : om)(e, t));
}
function* sm() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var o = e[t], i = 0, r = o.length, s; i < r; ++i)
      (s = o[i]) && (yield s);
}
var La = [null];
function Ge(e, t) {
  this._groups = e, this._parents = t;
}
function Pn() {
  return new Ge([[document.documentElement]], La);
}
function am() {
  return this;
}
Ge.prototype = Pn.prototype = {
  constructor: Ge,
  select: Ap,
  selectAll: Rp,
  selectChild: Hp,
  selectChildren: Xp,
  filter: Gp,
  data: Jp,
  enter: qp,
  exit: eg,
  join: tg,
  merge: ng,
  selection: am,
  order: og,
  sort: ig,
  call: sg,
  nodes: ag,
  node: lg,
  size: ug,
  empty: cg,
  each: dg,
  attr: yg,
  style: $g,
  property: Ng,
  classed: Tg,
  text: Pg,
  html: Bg,
  raise: Vg,
  lower: Fg,
  append: Yg,
  insert: Xg,
  remove: qg,
  clone: Wg,
  datum: Qg,
  on: nm,
  dispatch: rm,
  [Symbol.iterator]: sm
};
function bt(e) {
  return typeof e == "string" ? new Ge([[document.querySelector(e)]], [document.documentElement]) : new Ge([[e]], La);
}
function lm(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function yt(e, t) {
  if (e = lm(e), t === void 0 && (t = e.currentTarget), t) {
    var n = t.ownerSVGElement || t;
    if (n.createSVGPoint) {
      var o = n.createSVGPoint();
      return o.x = e.clientX, o.y = e.clientY, o = o.matrixTransform(t.getScreenCTM().inverse()), [o.x, o.y];
    }
    if (t.getBoundingClientRect) {
      var i = t.getBoundingClientRect();
      return [e.clientX - i.left - t.clientLeft, e.clientY - i.top - t.clientTop];
    }
  }
  return [e.pageX, e.pageY];
}
const Ni = { capture: !0, passive: !1 };
function Ci(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function um(e) {
  var t = e.document.documentElement, n = bt(e).on("dragstart.drag", Ci, Ni);
  "onselectstart" in t ? n.on("selectstart.drag", Ci, Ni) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function cm(e, t) {
  var n = e.document.documentElement, o = bt(e).on("dragstart.drag", null);
  t && (o.on("click.drag", Ci, Ni), setTimeout(function() {
    o.on("click.drag", null);
  }, 0)), "onselectstart" in n ? o.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
function Qi(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function Va(e, t) {
  var n = Object.create(e.prototype);
  for (var o in t) n[o] = t[o];
  return n;
}
function On() {
}
var Cn = 0.7, Eo = 1 / Cn, Zt = "\\s*([+-]?\\d+)\\s*", kn = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", it = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", dm = /^#([0-9a-f]{3,8})$/, fm = new RegExp(`^rgb\\(${Zt},${Zt},${Zt}\\)$`), hm = new RegExp(`^rgb\\(${it},${it},${it}\\)$`), vm = new RegExp(`^rgba\\(${Zt},${Zt},${Zt},${kn}\\)$`), pm = new RegExp(`^rgba\\(${it},${it},${it},${kn}\\)$`), gm = new RegExp(`^hsl\\(${kn},${it},${it}\\)$`), mm = new RegExp(`^hsla\\(${kn},${it},${it},${kn}\\)$`), Wr = {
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
Qi(On, Mn, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: Qr,
  // Deprecated! Use color.formatHex.
  formatHex: Qr,
  formatHex8: ym,
  formatHsl: _m,
  formatRgb: Jr,
  toString: Jr
});
function Qr() {
  return this.rgb().formatHex();
}
function ym() {
  return this.rgb().formatHex8();
}
function _m() {
  return Ha(this).formatHsl();
}
function Jr() {
  return this.rgb().formatRgb();
}
function Mn(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = dm.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? jr(t) : n === 3 ? new Fe(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Zn(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Zn(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = fm.exec(e)) ? new Fe(t[1], t[2], t[3], 1) : (t = hm.exec(e)) ? new Fe(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = vm.exec(e)) ? Zn(t[1], t[2], t[3], t[4]) : (t = pm.exec(e)) ? Zn(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = gm.exec(e)) ? ns(t[1], t[2] / 100, t[3] / 100, 1) : (t = mm.exec(e)) ? ns(t[1], t[2] / 100, t[3] / 100, t[4]) : Wr.hasOwnProperty(e) ? jr(Wr[e]) : e === "transparent" ? new Fe(NaN, NaN, NaN, 0) : null;
}
function jr(e) {
  return new Fe(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Zn(e, t, n, o) {
  return o <= 0 && (e = t = n = NaN), new Fe(e, t, n, o);
}
function wm(e) {
  return e instanceof On || (e = Mn(e)), e ? (e = e.rgb(), new Fe(e.r, e.g, e.b, e.opacity)) : new Fe();
}
function ki(e, t, n, o) {
  return arguments.length === 1 ? wm(e) : new Fe(e, t, n, o ?? 1);
}
function Fe(e, t, n, o) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +o;
}
Qi(Fe, ki, Va(On, {
  brighter(e) {
    return e = e == null ? Eo : Math.pow(Eo, e), new Fe(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Cn : Math.pow(Cn, e), new Fe(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new Fe(zt(this.r), zt(this.g), zt(this.b), xo(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: es,
  // Deprecated! Use color.formatHex.
  formatHex: es,
  formatHex8: bm,
  formatRgb: ts,
  toString: ts
}));
function es() {
  return `#${At(this.r)}${At(this.g)}${At(this.b)}`;
}
function bm() {
  return `#${At(this.r)}${At(this.g)}${At(this.b)}${At((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function ts() {
  const e = xo(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${zt(this.r)}, ${zt(this.g)}, ${zt(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function xo(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function zt(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function At(e) {
  return e = zt(e), (e < 16 ? "0" : "") + e.toString(16);
}
function ns(e, t, n, o) {
  return o <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new We(e, t, n, o);
}
function Ha(e) {
  if (e instanceof We) return new We(e.h, e.s, e.l, e.opacity);
  if (e instanceof On || (e = Mn(e)), !e) return new We();
  if (e instanceof We) return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, o = e.b / 255, i = Math.min(t, n, o), r = Math.max(t, n, o), s = NaN, a = r - i, l = (r + i) / 2;
  return a ? (t === r ? s = (n - o) / a + (n < o) * 6 : n === r ? s = (o - t) / a + 2 : s = (t - n) / a + 4, a /= l < 0.5 ? r + i : 2 - r - i, s *= 60) : a = l > 0 && l < 1 ? 0 : s, new We(s, a, l, e.opacity);
}
function $m(e, t, n, o) {
  return arguments.length === 1 ? Ha(e) : new We(e, t, n, o ?? 1);
}
function We(e, t, n, o) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +o;
}
Qi(We, $m, Va(On, {
  brighter(e) {
    return e = e == null ? Eo : Math.pow(Eo, e), new We(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Cn : Math.pow(Cn, e), new We(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, o = n + (n < 0.5 ? n : 1 - n) * t, i = 2 * n - o;
    return new Fe(
      ri(e >= 240 ? e - 240 : e + 120, i, o),
      ri(e, i, o),
      ri(e < 120 ? e + 240 : e - 120, i, o),
      this.opacity
    );
  },
  clamp() {
    return new We(os(this.h), Kn(this.s), Kn(this.l), xo(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = xo(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${os(this.h)}, ${Kn(this.s) * 100}%, ${Kn(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function os(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function Kn(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function ri(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const Fa = (e) => () => e;
function Em(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function xm(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(o) {
    return Math.pow(e + o * t, n);
  };
}
function Sm(e) {
  return (e = +e) == 1 ? Ya : function(t, n) {
    return n - t ? xm(t, n, e) : Fa(isNaN(t) ? n : t);
  };
}
function Ya(e, t) {
  var n = t - e;
  return n ? Em(e, n) : Fa(isNaN(e) ? t : e);
}
const is = (function e(t) {
  var n = Sm(t);
  function o(i, r) {
    var s = n((i = ki(i)).r, (r = ki(r)).r), a = n(i.g, r.g), l = n(i.b, r.b), u = Ya(i.opacity, r.opacity);
    return function(c) {
      return i.r = s(c), i.g = a(c), i.b = l(c), i.opacity = u(c), i + "";
    };
  }
  return o.gamma = e, o;
})(1);
function wt(e, t) {
  return e = +e, t = +t, function(n) {
    return e * (1 - n) + t * n;
  };
}
var Mi = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, si = new RegExp(Mi.source, "g");
function Nm(e) {
  return function() {
    return e;
  };
}
function Cm(e) {
  return function(t) {
    return e(t) + "";
  };
}
function km(e, t) {
  var n = Mi.lastIndex = si.lastIndex = 0, o, i, r, s = -1, a = [], l = [];
  for (e = e + "", t = t + ""; (o = Mi.exec(e)) && (i = si.exec(t)); )
    (r = i.index) > n && (r = t.slice(n, r), a[s] ? a[s] += r : a[++s] = r), (o = o[0]) === (i = i[0]) ? a[s] ? a[s] += i : a[++s] = i : (a[++s] = null, l.push({ i: s, x: wt(o, i) })), n = si.lastIndex;
  return n < t.length && (r = t.slice(n), a[s] ? a[s] += r : a[++s] = r), a.length < 2 ? l[0] ? Cm(l[0].x) : Nm(t) : (t = l.length, function(u) {
    for (var c = 0, d; c < t; ++c) a[(d = l[c]).i] = d.x(u);
    return a.join("");
  });
}
var rs = 180 / Math.PI, Ti = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function Ua(e, t, n, o, i, r) {
  var s, a, l;
  return (s = Math.sqrt(e * e + t * t)) && (e /= s, t /= s), (l = e * n + t * o) && (n -= e * l, o -= t * l), (a = Math.sqrt(n * n + o * o)) && (n /= a, o /= a, l /= a), e * o < t * n && (e = -e, t = -t, l = -l, s = -s), {
    translateX: i,
    translateY: r,
    rotate: Math.atan2(t, e) * rs,
    skewX: Math.atan(l) * rs,
    scaleX: s,
    scaleY: a
  };
}
var Wn;
function Mm(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? Ti : Ua(t.a, t.b, t.c, t.d, t.e, t.f);
}
function Tm(e) {
  return e == null || (Wn || (Wn = document.createElementNS("http://www.w3.org/2000/svg", "g")), Wn.setAttribute("transform", e), !(e = Wn.transform.baseVal.consolidate())) ? Ti : (e = e.matrix, Ua(e.a, e.b, e.c, e.d, e.e, e.f));
}
function Xa(e, t, n, o) {
  function i(u) {
    return u.length ? u.pop() + " " : "";
  }
  function r(u, c, d, v, f, m) {
    if (u !== d || c !== v) {
      var y = f.push("translate(", null, t, null, n);
      m.push({ i: y - 4, x: wt(u, d) }, { i: y - 2, x: wt(c, v) });
    } else (d || v) && f.push("translate(" + d + t + v + n);
  }
  function s(u, c, d, v) {
    u !== c ? (u - c > 180 ? c += 360 : c - u > 180 && (u += 360), v.push({ i: d.push(i(d) + "rotate(", null, o) - 2, x: wt(u, c) })) : c && d.push(i(d) + "rotate(" + c + o);
  }
  function a(u, c, d, v) {
    u !== c ? v.push({ i: d.push(i(d) + "skewX(", null, o) - 2, x: wt(u, c) }) : c && d.push(i(d) + "skewX(" + c + o);
  }
  function l(u, c, d, v, f, m) {
    if (u !== d || c !== v) {
      var y = f.push(i(f) + "scale(", null, ",", null, ")");
      m.push({ i: y - 4, x: wt(u, d) }, { i: y - 2, x: wt(c, v) });
    } else (d !== 1 || v !== 1) && f.push(i(f) + "scale(" + d + "," + v + ")");
  }
  return function(u, c) {
    var d = [], v = [];
    return u = e(u), c = e(c), r(u.translateX, u.translateY, c.translateX, c.translateY, d, v), s(u.rotate, c.rotate, d, v), a(u.skewX, c.skewX, d, v), l(u.scaleX, u.scaleY, c.scaleX, c.scaleY, d, v), u = c = null, function(f) {
      for (var m = -1, y = v.length, C; ++m < y; ) d[(C = v[m]).i] = C.x(f);
      return d.join("");
    };
  };
}
var Im = Xa(Mm, "px, ", "px)", "deg)"), Dm = Xa(Tm, ", ", ")", ")"), Am = 1e-12;
function ss(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function Pm(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function Om(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
const zm = (function e(t, n, o) {
  function i(r, s) {
    var a = r[0], l = r[1], u = r[2], c = s[0], d = s[1], v = s[2], f = c - a, m = d - l, y = f * f + m * m, C, E;
    if (y < Am)
      E = Math.log(v / u) / t, C = function(F) {
        return [
          a + F * f,
          l + F * m,
          u * Math.exp(t * F * E)
        ];
      };
    else {
      var O = Math.sqrt(y), b = (v * v - u * u + o * y) / (2 * u * n * O), x = (v * v - u * u - o * y) / (2 * v * n * O), B = Math.log(Math.sqrt(b * b + 1) - b), U = Math.log(Math.sqrt(x * x + 1) - x);
      E = (U - B) / t, C = function(F) {
        var X = F * E, ie = ss(B), Y = u / (n * O) * (ie * Om(t * X + B) - Pm(B));
        return [
          a + Y * f,
          l + Y * m,
          u * ie / ss(t * X + B)
        ];
      };
    }
    return C.duration = E * 1e3 * t / Math.SQRT2, C;
  }
  return i.rho = function(r) {
    var s = Math.max(1e-3, +r), a = s * s, l = a * a;
    return e(s, a, l);
  }, i;
})(Math.SQRT2, 2, 4);
var tn = 0, fn = 0, an = 0, Ga = 1e3, So, hn, No = 0, Ht = 0, Ho = 0, Tn = typeof performance == "object" && performance.now ? performance : Date, qa = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function Ji() {
  return Ht || (qa(Rm), Ht = Tn.now() + Ho);
}
function Rm() {
  Ht = 0;
}
function Co() {
  this._call = this._time = this._next = null;
}
Co.prototype = Za.prototype = {
  constructor: Co,
  restart: function(e, t, n) {
    if (typeof e != "function") throw new TypeError("callback is not a function");
    n = (n == null ? Ji() : +n) + (t == null ? 0 : +t), !this._next && hn !== this && (hn ? hn._next = this : So = this, hn = this), this._call = e, this._time = n, Ii();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, Ii());
  }
};
function Za(e, t, n) {
  var o = new Co();
  return o.restart(e, t, n), o;
}
function Bm() {
  Ji(), ++tn;
  for (var e = So, t; e; )
    (t = Ht - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --tn;
}
function as() {
  Ht = (No = Tn.now()) + Ho, tn = fn = 0;
  try {
    Bm();
  } finally {
    tn = 0, Vm(), Ht = 0;
  }
}
function Lm() {
  var e = Tn.now(), t = e - No;
  t > Ga && (Ho -= t, No = e);
}
function Vm() {
  for (var e, t = So, n, o = 1 / 0; t; )
    t._call ? (o > t._time && (o = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : So = n);
  hn = e, Ii(o);
}
function Ii(e) {
  if (!tn) {
    fn && (fn = clearTimeout(fn));
    var t = e - Ht;
    t > 24 ? (e < 1 / 0 && (fn = setTimeout(as, e - Tn.now() - Ho)), an && (an = clearInterval(an))) : (an || (No = Tn.now(), an = setInterval(Lm, Ga)), tn = 1, qa(as));
  }
}
function ls(e, t, n) {
  var o = new Co();
  return t = t == null ? 0 : +t, o.restart((i) => {
    o.stop(), e(i + t);
  }, t, n), o;
}
var Hm = Zi("start", "end", "cancel", "interrupt"), Fm = [], Ka = 0, us = 1, Di = 2, so = 3, cs = 4, Ai = 5, ao = 6;
function Fo(e, t, n, o, i, r) {
  var s = e.__transition;
  if (!s) e.__transition = {};
  else if (n in s) return;
  Ym(e, n, {
    name: t,
    index: o,
    // For context during callback.
    group: i,
    // For context during callback.
    on: Hm,
    tween: Fm,
    time: r.time,
    delay: r.delay,
    duration: r.duration,
    ease: r.ease,
    timer: null,
    state: Ka
  });
}
function ji(e, t) {
  var n = Je(e, t);
  if (n.state > Ka) throw new Error("too late; already scheduled");
  return n;
}
function at(e, t) {
  var n = Je(e, t);
  if (n.state > so) throw new Error("too late; already running");
  return n;
}
function Je(e, t) {
  var n = e.__transition;
  if (!n || !(n = n[t])) throw new Error("transition not found");
  return n;
}
function Ym(e, t, n) {
  var o = e.__transition, i;
  o[t] = n, n.timer = Za(r, 0, n.time);
  function r(u) {
    n.state = us, n.timer.restart(s, n.delay, n.time), n.delay <= u && s(u - n.delay);
  }
  function s(u) {
    var c, d, v, f;
    if (n.state !== us) return l();
    for (c in o)
      if (f = o[c], f.name === n.name) {
        if (f.state === so) return ls(s);
        f.state === cs ? (f.state = ao, f.timer.stop(), f.on.call("interrupt", e, e.__data__, f.index, f.group), delete o[c]) : +c < t && (f.state = ao, f.timer.stop(), f.on.call("cancel", e, e.__data__, f.index, f.group), delete o[c]);
      }
    if (ls(function() {
      n.state === so && (n.state = cs, n.timer.restart(a, n.delay, n.time), a(u));
    }), n.state = Di, n.on.call("start", e, e.__data__, n.index, n.group), n.state === Di) {
      for (n.state = so, i = new Array(v = n.tween.length), c = 0, d = -1; c < v; ++c)
        (f = n.tween[c].value.call(e, e.__data__, n.index, n.group)) && (i[++d] = f);
      i.length = d + 1;
    }
  }
  function a(u) {
    for (var c = u < n.duration ? n.ease.call(null, u / n.duration) : (n.timer.restart(l), n.state = Ai, 1), d = -1, v = i.length; ++d < v; )
      i[d].call(e, c);
    n.state === Ai && (n.on.call("end", e, e.__data__, n.index, n.group), l());
  }
  function l() {
    n.state = ao, n.timer.stop(), delete o[t];
    for (var u in o) return;
    delete e.__transition;
  }
}
function lo(e, t) {
  var n = e.__transition, o, i, r = !0, s;
  if (n) {
    t = t == null ? null : t + "";
    for (s in n) {
      if ((o = n[s]).name !== t) {
        r = !1;
        continue;
      }
      i = o.state > Di && o.state < Ai, o.state = ao, o.timer.stop(), o.on.call(i ? "interrupt" : "cancel", e, e.__data__, o.index, o.group), delete n[s];
    }
    r && delete e.__transition;
  }
}
function Um(e) {
  return this.each(function() {
    lo(this, e);
  });
}
function Xm(e, t) {
  var n, o;
  return function() {
    var i = at(this, e), r = i.tween;
    if (r !== n) {
      o = n = r;
      for (var s = 0, a = o.length; s < a; ++s)
        if (o[s].name === t) {
          o = o.slice(), o.splice(s, 1);
          break;
        }
    }
    i.tween = o;
  };
}
function Gm(e, t, n) {
  var o, i;
  if (typeof n != "function") throw new Error();
  return function() {
    var r = at(this, e), s = r.tween;
    if (s !== o) {
      i = (o = s).slice();
      for (var a = { name: t, value: n }, l = 0, u = i.length; l < u; ++l)
        if (i[l].name === t) {
          i[l] = a;
          break;
        }
      l === u && i.push(a);
    }
    r.tween = i;
  };
}
function qm(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var o = Je(this.node(), n).tween, i = 0, r = o.length, s; i < r; ++i)
      if ((s = o[i]).name === e)
        return s.value;
    return null;
  }
  return this.each((t == null ? Xm : Gm)(n, e, t));
}
function er(e, t, n) {
  var o = e._id;
  return e.each(function() {
    var i = at(this, o);
    (i.value || (i.value = {}))[t] = n.apply(this, arguments);
  }), function(i) {
    return Je(i, o).value[t];
  };
}
function Wa(e, t) {
  var n;
  return (typeof t == "number" ? wt : t instanceof Mn ? is : (n = Mn(t)) ? (t = n, is) : km)(e, t);
}
function Zm(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function Km(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function Wm(e, t, n) {
  var o, i = n + "", r;
  return function() {
    var s = this.getAttribute(e);
    return s === i ? null : s === o ? r : r = t(o = s, n);
  };
}
function Qm(e, t, n) {
  var o, i = n + "", r;
  return function() {
    var s = this.getAttributeNS(e.space, e.local);
    return s === i ? null : s === o ? r : r = t(o = s, n);
  };
}
function Jm(e, t, n) {
  var o, i, r;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttribute(e) : (s = this.getAttribute(e), l = a + "", s === l ? null : s === o && l === i ? r : (i = l, r = t(o = s, a)));
  };
}
function jm(e, t, n) {
  var o, i, r;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttributeNS(e.space, e.local) : (s = this.getAttributeNS(e.space, e.local), l = a + "", s === l ? null : s === o && l === i ? r : (i = l, r = t(o = s, a)));
  };
}
function ey(e, t) {
  var n = Vo(e), o = n === "transform" ? Dm : Wa;
  return this.attrTween(e, typeof t == "function" ? (n.local ? jm : Jm)(n, o, er(this, "attr." + e, t)) : t == null ? (n.local ? Km : Zm)(n) : (n.local ? Qm : Wm)(n, o, t));
}
function ty(e, t) {
  return function(n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function ny(e, t) {
  return function(n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function oy(e, t) {
  var n, o;
  function i() {
    var r = t.apply(this, arguments);
    return r !== o && (n = (o = r) && ny(e, r)), n;
  }
  return i._value = t, i;
}
function iy(e, t) {
  var n, o;
  function i() {
    var r = t.apply(this, arguments);
    return r !== o && (n = (o = r) && ty(e, r)), n;
  }
  return i._value = t, i;
}
function ry(e, t) {
  var n = "attr." + e;
  if (arguments.length < 2) return (n = this.tween(n)) && n._value;
  if (t == null) return this.tween(n, null);
  if (typeof t != "function") throw new Error();
  var o = Vo(e);
  return this.tween(n, (o.local ? oy : iy)(o, t));
}
function sy(e, t) {
  return function() {
    ji(this, e).delay = +t.apply(this, arguments);
  };
}
function ay(e, t) {
  return t = +t, function() {
    ji(this, e).delay = t;
  };
}
function ly(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? sy : ay)(t, e)) : Je(this.node(), t).delay;
}
function uy(e, t) {
  return function() {
    at(this, e).duration = +t.apply(this, arguments);
  };
}
function cy(e, t) {
  return t = +t, function() {
    at(this, e).duration = t;
  };
}
function dy(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? uy : cy)(t, e)) : Je(this.node(), t).duration;
}
function fy(e, t) {
  if (typeof t != "function") throw new Error();
  return function() {
    at(this, e).ease = t;
  };
}
function hy(e) {
  var t = this._id;
  return arguments.length ? this.each(fy(t, e)) : Je(this.node(), t).ease;
}
function vy(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    if (typeof n != "function") throw new Error();
    at(this, e).ease = n;
  };
}
function py(e) {
  if (typeof e != "function") throw new Error();
  return this.each(vy(this._id, e));
}
function gy(e) {
  typeof e != "function" && (e = Ta(e));
  for (var t = this._groups, n = t.length, o = new Array(n), i = 0; i < n; ++i)
    for (var r = t[i], s = r.length, a = o[i] = [], l, u = 0; u < s; ++u)
      (l = r[u]) && e.call(l, l.__data__, u, r) && a.push(l);
  return new pt(o, this._parents, this._name, this._id);
}
function my(e) {
  if (e._id !== this._id) throw new Error();
  for (var t = this._groups, n = e._groups, o = t.length, i = n.length, r = Math.min(o, i), s = new Array(o), a = 0; a < r; ++a)
    for (var l = t[a], u = n[a], c = l.length, d = s[a] = new Array(c), v, f = 0; f < c; ++f)
      (v = l[f] || u[f]) && (d[f] = v);
  for (; a < o; ++a)
    s[a] = t[a];
  return new pt(s, this._parents, this._name, this._id);
}
function yy(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var n = t.indexOf(".");
    return n >= 0 && (t = t.slice(0, n)), !t || t === "start";
  });
}
function _y(e, t, n) {
  var o, i, r = yy(t) ? ji : at;
  return function() {
    var s = r(this, e), a = s.on;
    a !== o && (i = (o = a).copy()).on(t, n), s.on = i;
  };
}
function wy(e, t) {
  var n = this._id;
  return arguments.length < 2 ? Je(this.node(), n).on.on(e) : this.each(_y(n, e, t));
}
function by(e) {
  return function() {
    var t = this.parentNode;
    for (var n in this.__transition) if (+n !== e) return;
    t && t.removeChild(this);
  };
}
function $y() {
  return this.on("end.remove", by(this._id));
}
function Ey(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Ki(e));
  for (var o = this._groups, i = o.length, r = new Array(i), s = 0; s < i; ++s)
    for (var a = o[s], l = a.length, u = r[s] = new Array(l), c, d, v = 0; v < l; ++v)
      (c = a[v]) && (d = e.call(c, c.__data__, v, a)) && ("__data__" in c && (d.__data__ = c.__data__), u[v] = d, Fo(u[v], t, n, v, u, Je(c, n)));
  return new pt(r, this._parents, t, n);
}
function xy(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Ma(e));
  for (var o = this._groups, i = o.length, r = [], s = [], a = 0; a < i; ++a)
    for (var l = o[a], u = l.length, c, d = 0; d < u; ++d)
      if (c = l[d]) {
        for (var v = e.call(c, c.__data__, d, l), f, m = Je(c, n), y = 0, C = v.length; y < C; ++y)
          (f = v[y]) && Fo(f, t, n, y, v, m);
        r.push(v), s.push(c);
      }
  return new pt(r, s, t, n);
}
var Sy = Pn.prototype.constructor;
function Ny() {
  return new Sy(this._groups, this._parents);
}
function Cy(e, t) {
  var n, o, i;
  return function() {
    var r = en(this, e), s = (this.style.removeProperty(e), en(this, e));
    return r === s ? null : r === n && s === o ? i : i = t(n = r, o = s);
  };
}
function Qa(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function ky(e, t, n) {
  var o, i = n + "", r;
  return function() {
    var s = en(this, e);
    return s === i ? null : s === o ? r : r = t(o = s, n);
  };
}
function My(e, t, n) {
  var o, i, r;
  return function() {
    var s = en(this, e), a = n(this), l = a + "";
    return a == null && (l = a = (this.style.removeProperty(e), en(this, e))), s === l ? null : s === o && l === i ? r : (i = l, r = t(o = s, a));
  };
}
function Ty(e, t) {
  var n, o, i, r = "style." + t, s = "end." + r, a;
  return function() {
    var l = at(this, e), u = l.on, c = l.value[r] == null ? a || (a = Qa(t)) : void 0;
    (u !== n || i !== c) && (o = (n = u).copy()).on(s, i = c), l.on = o;
  };
}
function Iy(e, t, n) {
  var o = (e += "") == "transform" ? Im : Wa;
  return t == null ? this.styleTween(e, Cy(e, o)).on("end.style." + e, Qa(e)) : typeof t == "function" ? this.styleTween(e, My(e, o, er(this, "style." + e, t))).each(Ty(this._id, e)) : this.styleTween(e, ky(e, o, t), n).on("end.style." + e, null);
}
function Dy(e, t, n) {
  return function(o) {
    this.style.setProperty(e, t.call(this, o), n);
  };
}
function Ay(e, t, n) {
  var o, i;
  function r() {
    var s = t.apply(this, arguments);
    return s !== i && (o = (i = s) && Dy(e, s, n)), o;
  }
  return r._value = t, r;
}
function Py(e, t, n) {
  var o = "style." + (e += "");
  if (arguments.length < 2) return (o = this.tween(o)) && o._value;
  if (t == null) return this.tween(o, null);
  if (typeof t != "function") throw new Error();
  return this.tween(o, Ay(e, t, n ?? ""));
}
function Oy(e) {
  return function() {
    this.textContent = e;
  };
}
function zy(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function Ry(e) {
  return this.tween("text", typeof e == "function" ? zy(er(this, "text", e)) : Oy(e == null ? "" : e + ""));
}
function By(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function Ly(e) {
  var t, n;
  function o() {
    var i = e.apply(this, arguments);
    return i !== n && (t = (n = i) && By(i)), t;
  }
  return o._value = e, o;
}
function Vy(e) {
  var t = "text";
  if (arguments.length < 1) return (t = this.tween(t)) && t._value;
  if (e == null) return this.tween(t, null);
  if (typeof e != "function") throw new Error();
  return this.tween(t, Ly(e));
}
function Hy() {
  for (var e = this._name, t = this._id, n = Ja(), o = this._groups, i = o.length, r = 0; r < i; ++r)
    for (var s = o[r], a = s.length, l, u = 0; u < a; ++u)
      if (l = s[u]) {
        var c = Je(l, t);
        Fo(l, e, n, u, s, {
          time: c.time + c.delay + c.duration,
          delay: 0,
          duration: c.duration,
          ease: c.ease
        });
      }
  return new pt(o, this._parents, e, n);
}
function Fy() {
  var e, t, n = this, o = n._id, i = n.size();
  return new Promise(function(r, s) {
    var a = { value: s }, l = { value: function() {
      --i === 0 && r();
    } };
    n.each(function() {
      var u = at(this, o), c = u.on;
      c !== e && (t = (e = c).copy(), t._.cancel.push(a), t._.interrupt.push(a), t._.end.push(l)), u.on = t;
    }), i === 0 && r();
  });
}
var Yy = 0;
function pt(e, t, n, o) {
  this._groups = e, this._parents = t, this._name = n, this._id = o;
}
function Ja() {
  return ++Yy;
}
var ut = Pn.prototype;
pt.prototype = {
  constructor: pt,
  select: Ey,
  selectAll: xy,
  selectChild: ut.selectChild,
  selectChildren: ut.selectChildren,
  filter: gy,
  merge: my,
  selection: Ny,
  transition: Hy,
  call: ut.call,
  nodes: ut.nodes,
  node: ut.node,
  size: ut.size,
  empty: ut.empty,
  each: ut.each,
  on: wy,
  attr: ey,
  attrTween: ry,
  style: Iy,
  styleTween: Py,
  text: Ry,
  textTween: Vy,
  remove: $y,
  tween: qm,
  delay: ly,
  duration: dy,
  ease: hy,
  easeVarying: py,
  end: Fy,
  [Symbol.iterator]: ut[Symbol.iterator]
};
function Uy(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var Xy = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: Uy
};
function Gy(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return n;
}
function qy(e) {
  var t, n;
  e instanceof pt ? (t = e._id, e = e._name) : (t = Ja(), (n = Xy).time = Ji(), e = e == null ? null : e + "");
  for (var o = this._groups, i = o.length, r = 0; r < i; ++r)
    for (var s = o[r], a = s.length, l, u = 0; u < a; ++u)
      (l = s[u]) && Fo(l, e, t, u, s, n || Gy(l, t));
  return new pt(o, this._parents, e, t);
}
Pn.prototype.interrupt = Um;
Pn.prototype.transition = qy;
const Qn = (e) => () => e;
function Zy(e, {
  sourceEvent: t,
  target: n,
  transform: o,
  dispatch: i
}) {
  Object.defineProperties(this, {
    type: { value: e, enumerable: !0, configurable: !0 },
    sourceEvent: { value: t, enumerable: !0, configurable: !0 },
    target: { value: n, enumerable: !0, configurable: !0 },
    transform: { value: o, enumerable: !0, configurable: !0 },
    _: { value: i }
  });
}
function ht(e, t, n) {
  this.k = e, this.x = t, this.y = n;
}
ht.prototype = {
  constructor: ht,
  scale: function(e) {
    return e === 1 ? this : new ht(this.k * e, this.x, this.y);
  },
  translate: function(e, t) {
    return e === 0 & t === 0 ? this : new ht(this.k, this.x + this.k * e, this.y + this.k * t);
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
var tr = new ht(1, 0, 0);
ht.prototype;
function ai(e) {
  e.stopImmediatePropagation();
}
function ln(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function Ky(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function Wy() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function ds() {
  return this.__zoom || tr;
}
function Qy(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function Jy() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function jy(e, t, n) {
  var o = e.invertX(t[0][0]) - n[0][0], i = e.invertX(t[1][0]) - n[1][0], r = e.invertY(t[0][1]) - n[0][1], s = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    i > o ? (o + i) / 2 : Math.min(0, o) || Math.max(0, i),
    s > r ? (r + s) / 2 : Math.min(0, r) || Math.max(0, s)
  );
}
function e0() {
  var e = Ky, t = Wy, n = jy, o = Qy, i = Jy, r = [0, 1 / 0], s = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], a = 250, l = zm, u = Zi("start", "zoom", "end"), c, d, v, f = 500, m = 150, y = 0, C = 10;
  function E(h) {
    h.property("__zoom", ds).on("wheel.zoom", X, { passive: !1 }).on("mousedown.zoom", ie).on("dblclick.zoom", Y).filter(i).on("touchstart.zoom", G).on("touchmove.zoom", I).on("touchend.zoom touchcancel.zoom", oe).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  E.transform = function(h, k, p, P) {
    var M = h.selection ? h.selection() : h;
    M.property("__zoom", ds), h !== M ? B(h, k, p, P) : M.interrupt().each(function() {
      U(this, arguments).event(P).start().zoom(null, typeof k == "function" ? k.apply(this, arguments) : k).end();
    });
  }, E.scaleBy = function(h, k, p, P) {
    E.scaleTo(h, function() {
      var M = this.__zoom.k, z = typeof k == "function" ? k.apply(this, arguments) : k;
      return M * z;
    }, p, P);
  }, E.scaleTo = function(h, k, p, P) {
    E.transform(h, function() {
      var M = t.apply(this, arguments), z = this.__zoom, A = p == null ? x(M) : typeof p == "function" ? p.apply(this, arguments) : p, R = z.invert(A), Z = typeof k == "function" ? k.apply(this, arguments) : k;
      return n(b(O(z, Z), A, R), M, s);
    }, p, P);
  }, E.translateBy = function(h, k, p, P) {
    E.transform(h, function() {
      return n(this.__zoom.translate(
        typeof k == "function" ? k.apply(this, arguments) : k,
        typeof p == "function" ? p.apply(this, arguments) : p
      ), t.apply(this, arguments), s);
    }, null, P);
  }, E.translateTo = function(h, k, p, P, M) {
    E.transform(h, function() {
      var z = t.apply(this, arguments), A = this.__zoom, R = P == null ? x(z) : typeof P == "function" ? P.apply(this, arguments) : P;
      return n(tr.translate(R[0], R[1]).scale(A.k).translate(
        typeof k == "function" ? -k.apply(this, arguments) : -k,
        typeof p == "function" ? -p.apply(this, arguments) : -p
      ), z, s);
    }, P, M);
  };
  function O(h, k) {
    return k = Math.max(r[0], Math.min(r[1], k)), k === h.k ? h : new ht(k, h.x, h.y);
  }
  function b(h, k, p) {
    var P = k[0] - p[0] * h.k, M = k[1] - p[1] * h.k;
    return P === h.x && M === h.y ? h : new ht(h.k, P, M);
  }
  function x(h) {
    return [(+h[0][0] + +h[1][0]) / 2, (+h[0][1] + +h[1][1]) / 2];
  }
  function B(h, k, p, P) {
    h.on("start.zoom", function() {
      U(this, arguments).event(P).start();
    }).on("interrupt.zoom end.zoom", function() {
      U(this, arguments).event(P).end();
    }).tween("zoom", function() {
      var M = this, z = arguments, A = U(M, z).event(P), R = t.apply(M, z), Z = p == null ? x(R) : typeof p == "function" ? p.apply(M, z) : p, te = Math.max(R[1][0] - R[0][0], R[1][1] - R[0][1]), re = M.__zoom, q = typeof k == "function" ? k.apply(M, z) : k, W = l(re.invert(Z).concat(te / re.k), q.invert(Z).concat(te / q.k));
      return function(J) {
        if (J === 1) J = q;
        else {
          var fe = W(J), ye = te / fe[2];
          J = new ht(ye, Z[0] - fe[0] * ye, Z[1] - fe[1] * ye);
        }
        A.zoom(null, J);
      };
    });
  }
  function U(h, k, p) {
    return !p && h.__zooming || new F(h, k);
  }
  function F(h, k) {
    this.that = h, this.args = k, this.active = 0, this.sourceEvent = null, this.extent = t.apply(h, k), this.taps = 0;
  }
  F.prototype = {
    event: function(h) {
      return h && (this.sourceEvent = h), this;
    },
    start: function() {
      return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
    },
    zoom: function(h, k) {
      return this.mouse && h !== "mouse" && (this.mouse[1] = k.invert(this.mouse[0])), this.touch0 && h !== "touch" && (this.touch0[1] = k.invert(this.touch0[0])), this.touch1 && h !== "touch" && (this.touch1[1] = k.invert(this.touch1[0])), this.that.__zoom = k, this.emit("zoom"), this;
    },
    end: function() {
      return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
    },
    emit: function(h) {
      var k = bt(this.that).datum();
      u.call(
        h,
        this.that,
        new Zy(h, {
          sourceEvent: this.sourceEvent,
          target: E,
          transform: this.that.__zoom,
          dispatch: u
        }),
        k
      );
    }
  };
  function X(h, ...k) {
    if (!e.apply(this, arguments)) return;
    var p = U(this, k).event(h), P = this.__zoom, M = Math.max(r[0], Math.min(r[1], P.k * Math.pow(2, o.apply(this, arguments)))), z = yt(h);
    if (p.wheel)
      (p.mouse[0][0] !== z[0] || p.mouse[0][1] !== z[1]) && (p.mouse[1] = P.invert(p.mouse[0] = z)), clearTimeout(p.wheel);
    else {
      if (P.k === M) return;
      p.mouse = [z, P.invert(z)], lo(this), p.start();
    }
    ln(h), p.wheel = setTimeout(A, m), p.zoom("mouse", n(b(O(P, M), p.mouse[0], p.mouse[1]), p.extent, s));
    function A() {
      p.wheel = null, p.end();
    }
  }
  function ie(h, ...k) {
    if (v || !e.apply(this, arguments)) return;
    var p = h.currentTarget, P = U(this, k, !0).event(h), M = bt(h.view).on("mousemove.zoom", Z, !0).on("mouseup.zoom", te, !0), z = yt(h, p), A = h.clientX, R = h.clientY;
    um(h.view), ai(h), P.mouse = [z, this.__zoom.invert(z)], lo(this), P.start();
    function Z(re) {
      if (ln(re), !P.moved) {
        var q = re.clientX - A, W = re.clientY - R;
        P.moved = q * q + W * W > y;
      }
      P.event(re).zoom("mouse", n(b(P.that.__zoom, P.mouse[0] = yt(re, p), P.mouse[1]), P.extent, s));
    }
    function te(re) {
      M.on("mousemove.zoom mouseup.zoom", null), cm(re.view, P.moved), ln(re), P.event(re).end();
    }
  }
  function Y(h, ...k) {
    if (e.apply(this, arguments)) {
      var p = this.__zoom, P = yt(h.changedTouches ? h.changedTouches[0] : h, this), M = p.invert(P), z = p.k * (h.shiftKey ? 0.5 : 2), A = n(b(O(p, z), P, M), t.apply(this, k), s);
      ln(h), a > 0 ? bt(this).transition().duration(a).call(B, A, P, h) : bt(this).call(E.transform, A, P, h);
    }
  }
  function G(h, ...k) {
    if (e.apply(this, arguments)) {
      var p = h.touches, P = p.length, M = U(this, k, h.changedTouches.length === P).event(h), z, A, R, Z;
      for (ai(h), A = 0; A < P; ++A)
        R = p[A], Z = yt(R, this), Z = [Z, this.__zoom.invert(Z), R.identifier], M.touch0 ? !M.touch1 && M.touch0[2] !== Z[2] && (M.touch1 = Z, M.taps = 0) : (M.touch0 = Z, z = !0, M.taps = 1 + !!c);
      c && (c = clearTimeout(c)), z && (M.taps < 2 && (d = Z[0], c = setTimeout(function() {
        c = null;
      }, f)), lo(this), M.start());
    }
  }
  function I(h, ...k) {
    if (this.__zooming) {
      var p = U(this, k).event(h), P = h.changedTouches, M = P.length, z, A, R, Z;
      for (ln(h), z = 0; z < M; ++z)
        A = P[z], R = yt(A, this), p.touch0 && p.touch0[2] === A.identifier ? p.touch0[0] = R : p.touch1 && p.touch1[2] === A.identifier && (p.touch1[0] = R);
      if (A = p.that.__zoom, p.touch1) {
        var te = p.touch0[0], re = p.touch0[1], q = p.touch1[0], W = p.touch1[1], J = (J = q[0] - te[0]) * J + (J = q[1] - te[1]) * J, fe = (fe = W[0] - re[0]) * fe + (fe = W[1] - re[1]) * fe;
        A = O(A, Math.sqrt(J / fe)), R = [(te[0] + q[0]) / 2, (te[1] + q[1]) / 2], Z = [(re[0] + W[0]) / 2, (re[1] + W[1]) / 2];
      } else if (p.touch0) R = p.touch0[0], Z = p.touch0[1];
      else return;
      p.zoom("touch", n(b(A, R, Z), p.extent, s));
    }
  }
  function oe(h, ...k) {
    if (this.__zooming) {
      var p = U(this, k).event(h), P = h.changedTouches, M = P.length, z, A;
      for (ai(h), v && clearTimeout(v), v = setTimeout(function() {
        v = null;
      }, f), z = 0; z < M; ++z)
        A = P[z], p.touch0 && p.touch0[2] === A.identifier ? delete p.touch0 : p.touch1 && p.touch1[2] === A.identifier && delete p.touch1;
      if (p.touch1 && !p.touch0 && (p.touch0 = p.touch1, delete p.touch1), p.touch0) p.touch0[1] = this.__zoom.invert(p.touch0[0]);
      else if (p.end(), p.taps === 2 && (A = yt(A, this), Math.hypot(d[0] - A[0], d[1] - A[1]) < C)) {
        var R = bt(this).on("dblclick.zoom");
        R && R.apply(this, arguments);
      }
    }
  }
  return E.wheelDelta = function(h) {
    return arguments.length ? (o = typeof h == "function" ? h : Qn(+h), E) : o;
  }, E.filter = function(h) {
    return arguments.length ? (e = typeof h == "function" ? h : Qn(!!h), E) : e;
  }, E.touchable = function(h) {
    return arguments.length ? (i = typeof h == "function" ? h : Qn(!!h), E) : i;
  }, E.extent = function(h) {
    return arguments.length ? (t = typeof h == "function" ? h : Qn([[+h[0][0], +h[0][1]], [+h[1][0], +h[1][1]]]), E) : t;
  }, E.scaleExtent = function(h) {
    return arguments.length ? (r[0] = +h[0], r[1] = +h[1], E) : [r[0], r[1]];
  }, E.translateExtent = function(h) {
    return arguments.length ? (s[0][0] = +h[0][0], s[1][0] = +h[1][0], s[0][1] = +h[0][1], s[1][1] = +h[1][1], E) : [[s[0][0], s[0][1]], [s[1][0], s[1][1]]];
  }, E.constrain = function(h) {
    return arguments.length ? (n = h, E) : n;
  }, E.duration = function(h) {
    return arguments.length ? (a = +h, E) : a;
  }, E.interpolate = function(h) {
    return arguments.length ? (l = h, E) : l;
  }, E.on = function() {
    var h = u.on.apply(u, arguments);
    return h === u ? E : h;
  }, E.clickDistance = function(h) {
    return arguments.length ? (y = (h = +h) * h, E) : Math.sqrt(y);
  }, E.tapDistance = function(h) {
    return arguments.length ? (C = +h, E) : C;
  }, E;
}
const ja = Symbol("MiniMapSlots"), t0 = ["id", "x", "y", "rx", "ry", "width", "height", "fill", "stroke", "stroke-width", "shape-rendering"], n0 = {
  name: "MiniMapNode",
  compatConfig: { MODE: 3 },
  inheritAttrs: !1
}, o0 = /* @__PURE__ */ Ne({
  ...n0,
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
    const n = e, o = Ft(ja), i = Oi(), r = xe(() => i.style ?? {});
    function s(d) {
      t("click", d);
    }
    function a(d) {
      t("dblclick", d);
    }
    function l(d) {
      t("mouseenter", d);
    }
    function u(d) {
      t("mousemove", d);
    }
    function c(d) {
      t("mouseleave", d);
    }
    return (d, v) => !d.hidden && d.dimensions.width !== 0 && d.dimensions.height !== 0 ? (H(), ee(Ae, { key: 0 }, [
      V(o)[`node-${n.type}`] ? (H(), Ie(Ct(V(o)[`node-${n.type}`]), Dl(uo({ key: 0 }, { ...n, ...d.$attrs })), null, 16)) : (H(), ee("rect", uo({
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
        fill: d.color || r.value.background || r.value.backgroundColor,
        stroke: d.strokeColor,
        "stroke-width": d.strokeWidth,
        "shape-rendering": d.shapeRendering,
        onClick: s,
        onDblclick: a,
        onMouseenter: l,
        onMousemove: u,
        onMouseleave: c
      }), null, 16, t0))
    ], 64)) : ge("", !0);
  }
}), i0 = ["width", "height", "viewBox", "aria-labelledby"], r0 = ["id"], s0 = ["d", "fill", "stroke", "stroke-width"], a0 = {
  name: "MiniMap",
  compatConfig: { MODE: 3 }
}, l0 = /* @__PURE__ */ Ne({
  ...a0,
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
    const n = ms(), o = Oi(), i = 200, r = 150, { id: s, edges: a, viewport: l, translateExtent: u, dimensions: c, emits: d, d3Selection: v, d3Zoom: f, getNodesInitialized: m } = ke(), y = Ee();
    Rt(ja, n);
    const C = xe(() => {
      var M;
      return e.width ?? ((M = o.style) == null ? void 0 : M.width) ?? i;
    }), E = xe(() => {
      var M;
      return e.height ?? ((M = o.style) == null ? void 0 : M.height) ?? r;
    }), O = typeof window > "u" || window.chrome ? "crispEdges" : "geometricPrecision", b = ue(() => typeof e.nodeColor == "string" ? () => e.nodeColor : e.nodeColor), x = ue(
      () => typeof e.nodeStrokeColor == "string" ? () => e.nodeStrokeColor : e.nodeStrokeColor
    ), B = ue(
      () => typeof e.nodeClassName == "string" ? () => e.nodeClassName : typeof e.nodeClassName == "function" ? e.nodeClassName : () => ""
    ), U = ue(() => Ui(m.value.filter((M) => !M.hidden))), F = ue(() => ({
      x: -l.value.x / l.value.zoom,
      y: -l.value.y / l.value.zoom,
      width: c.value.width / l.value.zoom,
      height: c.value.height / l.value.zoom
    })), X = ue(
      () => m.value && m.value.length ? Vf(U.value, F.value) : F.value
    ), ie = ue(() => {
      const M = X.value.width / C.value, z = X.value.height / E.value;
      return Math.max(M, z);
    }), Y = ue(() => {
      const M = ie.value * C.value, z = ie.value * E.value, A = e.offsetScale * ie.value;
      return {
        offset: A,
        x: X.value.x - (M - X.value.width) / 2 - A,
        y: X.value.y - (z - X.value.height) / 2 - A,
        width: M + A * 2,
        height: z + A * 2
      };
    }), G = ue(() => !Y.value.x || !Y.value.y ? "" : `
    M${Y.value.x - Y.value.offset},${Y.value.y - Y.value.offset}
    h${Y.value.width + Y.value.offset * 2}
    v${Y.value.height + Y.value.offset * 2}
    h${-Y.value.width - Y.value.offset * 2}z
    M${F.value.x + e.maskBorderRadius},${F.value.y}
    h${F.value.width - 2 * e.maskBorderRadius}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 ${e.maskBorderRadius},${e.maskBorderRadius}
    v${F.value.height - 2 * e.maskBorderRadius}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 -${e.maskBorderRadius},${e.maskBorderRadius}
    h${-(F.value.width - 2 * e.maskBorderRadius)}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 -${e.maskBorderRadius},-${e.maskBorderRadius}
    v${-(F.value.height - 2 * e.maskBorderRadius)}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 ${e.maskBorderRadius},-${e.maskBorderRadius}z`);
    Il(
      (M) => {
        if (y.value) {
          const z = bt(y.value), A = (te) => {
            if (te.sourceEvent.type !== "wheel" || !v.value || !f.value)
              return;
            const re = te.sourceEvent.ctrlKey && Nn() ? 10 : 1, q = -te.sourceEvent.deltaY * (te.sourceEvent.deltaMode === 1 ? 0.05 : te.sourceEvent.deltaMode ? 1 : 2e-3) * e.zoomStep, W = l.value.zoom * 2 ** (q * re);
            f.value.scaleTo(v.value, W);
          }, R = (te) => {
            if (te.sourceEvent.type !== "mousemove" || !v.value || !f.value)
              return;
            const re = ie.value * Math.max(1, l.value.zoom) * (e.inversePan ? -1 : 1), q = {
              x: l.value.x - te.sourceEvent.movementX * re,
              y: l.value.y - te.sourceEvent.movementY * re
            }, W = [
              [0, 0],
              [c.value.width, c.value.height]
            ], J = tr.translate(q.x, q.y).scale(l.value.zoom), fe = f.value.constrain()(J, W, u.value);
            f.value.transform(v.value, fe);
          }, Z = e0().wheelDelta((te) => bi(te) * (e.zoomStep / 10)).on("zoom", e.pannable ? R : () => {
          }).on("zoom.wheel", e.zoomable ? A : () => {
          });
          z.call(Z), M(() => {
            z.on("zoom", null);
          });
        }
      },
      { flush: "post" }
    );
    function I(M) {
      const [z, A] = yt(M);
      t("click", { event: M, position: { x: z, y: A } });
    }
    function oe(M, z) {
      const A = { event: M, node: z, connectedEdges: Mt([z], a.value) };
      d.miniMapNodeClick(A), t("nodeClick", A);
    }
    function h(M, z) {
      const A = { event: M, node: z, connectedEdges: Mt([z], a.value) };
      d.miniMapNodeDoubleClick(A), t("nodeDblclick", A);
    }
    function k(M, z) {
      const A = { event: M, node: z, connectedEdges: Mt([z], a.value) };
      d.miniMapNodeMouseEnter(A), t("nodeMouseenter", A);
    }
    function p(M, z) {
      const A = { event: M, node: z, connectedEdges: Mt([z], a.value) };
      d.miniMapNodeMouseMove(A), t("nodeMousemove", A);
    }
    function P(M, z) {
      const A = { event: M, node: z, connectedEdges: Mt([z], a.value) };
      d.miniMapNodeMouseLeave(A), t("nodeMouseleave", A);
    }
    return (M, z) => (H(), Ie(V(Sa), {
      position: M.position,
      class: Le(["vue-flow__minimap", { pannable: M.pannable, zoomable: M.zoomable }])
    }, {
      default: Ye(() => [
        (H(), ee("svg", {
          ref_key: "el",
          ref: y,
          width: C.value,
          height: E.value,
          viewBox: [Y.value.x, Y.value.y, Y.value.width, Y.value.height].join(" "),
          role: "img",
          "aria-labelledby": `vue-flow__minimap-${V(s)}`,
          onClick: I
        }, [
          M.ariaLabel ? (H(), ee("title", {
            key: 0,
            id: `vue-flow__minimap-${V(s)}`
          }, Me(M.ariaLabel), 9, r0)) : ge("", !0),
          (H(!0), ee(Ae, null, nt(V(m), (A) => (H(), Ie(o0, {
            id: A.id,
            key: A.id,
            f: "",
            position: A.computedPosition,
            dimensions: A.dimensions,
            selected: A.selected,
            dragging: A.dragging,
            style: Be(A.style),
            class: Le(B.value(A)),
            color: b.value(A),
            "border-radius": M.nodeBorderRadius,
            "stroke-color": x.value(A),
            "stroke-width": M.nodeStrokeWidth,
            "shape-rendering": V(O),
            type: A.type,
            hidden: A.hidden,
            onClick: (R) => oe(R, A),
            onDblclick: (R) => h(R, A),
            onMouseenter: (R) => k(R, A),
            onMousemove: (R) => p(R, A),
            onMouseleave: (R) => P(R, A)
          }, null, 8, ["id", "position", "dimensions", "selected", "dragging", "style", "class", "color", "border-radius", "stroke-color", "stroke-width", "shape-rendering", "type", "hidden", "onClick", "onDblclick", "onMouseenter", "onMousemove", "onMouseleave"]))), 128)),
          K("path", {
            class: "vue-flow__minimap-mask",
            d: G.value,
            fill: M.maskColor,
            stroke: M.maskStrokeColor,
            "stroke-width": M.maskStrokeWidth,
            "fill-rule": "evenodd"
          }, null, 8, s0)
        ], 8, i0))
      ]),
      _: 1
    }, 8, ["position", "class"]));
  }
}), u0 = { class: "schema-node__header" }, c0 = ["title"], d0 = { class: "schema-node__header-count" }, f0 = { class: "schema-node__columns" }, h0 = ["title"], v0 = {
  key: 0,
  class: "schema-node__badge schema-node__badge--pk"
}, p0 = {
  key: 1,
  class: "schema-node__badge schema-node__badge--uq"
}, g0 = {
  key: 2,
  class: "schema-node__badge schema-node__badge--nn"
}, m0 = { class: "schema-node__col-type" }, y0 = {
  key: 0,
  class: "schema-node__empty"
}, _0 = /* @__PURE__ */ Ne({
  __name: "SchemaNode",
  props: {
    id: {},
    type: {},
    selected: { type: Boolean },
    connectable: { type: [Boolean, Number, String, Function] },
    position: {},
    dimensions: {},
    label: {},
    isValidTargetPos: { type: Function },
    isValidSourcePos: { type: Function },
    parent: {},
    parentNodeId: {},
    dragging: { type: Boolean },
    resizing: { type: Boolean },
    zIndex: {},
    targetPosition: {},
    sourcePosition: {},
    dragHandle: {},
    data: {},
    events: {}
  },
  setup(e) {
    const t = {
      TEXT: "text",
      INTEGER: "int",
      BIGINT: "bigint",
      BOOLEAN: "bool",
      NUMERIC: "num",
      TIMESTAMP: "ts",
      UUID: "uuid",
      JSONB: "json"
    }, n = (s) => s.primary_key === !0 || s.primary_key === 1, o = (s) => s.unique_col === !0 || s.unique_col === 1, i = (s) => !(s.nullable === !0 || s.nullable === 1) && !n(s), r = (s) => t[s || ""] || (s || "").toLowerCase();
    return (s, a) => (H(), ee("div", {
      class: Le(["schema-node", { "schema-node--selected": e.selected }])
    }, [
      K("div", u0, [
        K("span", {
          class: "schema-node__header-name",
          title: e.data.label
        }, Me(e.data.label), 9, c0),
        K("span", d0, Me(e.data.columnCount), 1)
      ]),
      K("div", f0, [
        (H(!0), ee(Ae, null, nt(e.data.columns, (l) => (H(), ee("div", {
          key: l.id,
          class: "schema-node__col"
        }, [
          Oe(V(jt), {
            type: "target",
            position: V(ae).Left,
            id: "target-" + l.id,
            class: "schema-node__handle schema-node__handle--target",
            style: { top: "auto" }
          }, null, 8, ["position", "id"]),
          K("span", {
            class: "schema-node__col-name",
            title: l.name
          }, Me(l.name), 9, h0),
          n(l) ? (H(), ee("span", v0, "PK")) : ge("", !0),
          o(l) ? (H(), ee("span", p0, "UQ")) : ge("", !0),
          i(l) ? (H(), ee("span", g0, "NN")) : ge("", !0),
          K("span", m0, Me(r(l.col_type)), 1),
          Oe(V(jt), {
            type: "source",
            position: V(ae).Right,
            id: "source-" + l.id,
            class: "schema-node__handle schema-node__handle--source",
            style: { top: "auto" }
          }, null, 8, ["position", "id"])
        ]))), 128)),
        e.data.columns.length ? ge("", !0) : (H(), ee("div", y0, "No columns"))
      ])
    ], 2));
  }
}), w0 = ["onClick"], b0 = /* @__PURE__ */ Ne({
  __name: "ContextMenu",
  props: {
    x: {},
    y: {},
    items: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = e, o = Ee(null), i = Ee(null), r = Ee({ left: "0px", top: "0px", visibility: "hidden" });
    function s() {
      const u = o.value?.getBoundingClientRect(), c = i.value?.getBoundingClientRect();
      if (!u || !c) return;
      const d = Math.max(0, Math.min(n.x - u.left, u.width - c.width)), v = Math.max(0, Math.min(n.y - u.top, u.height - c.height));
      r.value = { left: `${d}px`, top: `${v}px`, visibility: "visible" };
    }
    Ce(() => [n.x, n.y], () => {
      Ue(s);
    }), rt(() => {
      Ue(s), window.addEventListener("resize", s);
    }), ko(() => window.removeEventListener("resize", s));
    const a = t;
    function l(u) {
      u.action(), a("close");
    }
    return (u, c) => (H(), ee("div", {
      ref_key: "layer",
      ref: o,
      class: "de-ctx-overlay",
      onClick: c[2] || (c[2] = (d) => a("close")),
      onContextmenu: c[3] || (c[3] = It((d) => a("close"), ["prevent"]))
    }, [
      K("div", {
        ref_key: "panel",
        ref: i,
        class: "de-ctx",
        style: Be(r.value),
        onClick: c[0] || (c[0] = It(() => {
        }, ["stop"])),
        onContextmenu: c[1] || (c[1] = It(() => {
        }, ["prevent", "stop"]))
      }, [
        (H(!0), ee(Ae, null, nt(e.items, (d, v) => (H(), ee("button", {
          key: v,
          class: Le(["de-ctx-item", { "de-ctx-danger": d.danger }]),
          onClick: (f) => l(d)
        }, Me(d.label), 11, w0))), 128))
      ], 36)
    ], 544));
  }
});
function $0() {
  const e = ys({}), t = /* @__PURE__ */ new Map();
  let n = 0;
  function o(f, m) {
    let y = t.get(f);
    return y || (y = { focused: !1, dirty: !1, pending: [], lastProp: m }, t.set(f, y), f in e || (e[f] = m)), y;
  }
  function i(f, m) {
    !m.focused && !m.dirty && m.pending.length === 0 && (t.delete(f), delete e[f]);
  }
  function r(f, m) {
    return f in e ? e[f] : m;
  }
  function s(f, m) {
    const y = o(f, m);
    y.focused = !0;
  }
  function a(f, m, y) {
    const C = o(f, m);
    e[f] = y, C.dirty = !0;
  }
  function l(f, m, y, C = {}) {
    const E = o(f, m), O = E.pending.length ? E.pending[E.pending.length - 1].value : m;
    if (E.dirty = !1, !C.allowEmpty && !y)
      return e[f] = O, i(f, E), null;
    if (e[f] = y, y === O)
      return i(f, E), null;
    const b = { id: ++n, key: f, value: y };
    return E.pending.push({ id: b.id, value: y }), b;
  }
  function u(f, m) {
    const y = t.get(f);
    y && (y.focused = !1, y.lastProp = m, i(f, y));
  }
  function c(f) {
    for (const [m, y] of [...t.entries()]) {
      if (!f.has(m)) {
        t.delete(m), delete e[m];
        continue;
      }
      const C = f.get(m);
      if (C !== y.lastProp) {
        y.lastProp = C;
        const E = y.pending.findIndex((O) => O.value === C);
        E >= 0 && y.pending.splice(0, E + 1), !y.dirty && y.pending.length === 0 && (e[m] = C);
      }
      i(m, y);
    }
  }
  function d(f) {
    const m = t.get(f.key);
    if (!m) return;
    const y = m.pending.findIndex((C) => C.id === f.id);
    y >= 0 && m.pending.splice(y, 1), !m.dirty && m.pending.length === 0 && (e[f.key] = m.lastProp), i(f.key, m);
  }
  function v(f) {
    const m = t.get(f.key);
    if (!m) return;
    const y = m.pending.findIndex((C) => C.id === f.id);
    y >= 0 && m.pending.splice(y, 1), m.dirty || (e[f.key] = m.pending.length ? m.pending[m.pending.length - 1].value : m.lastProp), i(f.key, m);
  }
  return { valueOf: r, onFocus: s, onInput: a, commit: l, onBlur: u, reconcile: c, acknowledge: d, reject: v };
}
const li = (e, t) => `${e} ${t}${e === 1 ? "" : "s"}`;
function E0(e, t, n) {
  return [li(e, "table"), li(t, "column"), li(n, "relation")].join(" · ");
}
const pe = {
  TABLE_ADDED: "chestor.db_schema.events:table.added",
  TABLE_UPDATED: "chestor.db_schema.events:table.updated",
  TABLE_REMOVED: "chestor.db_schema.events:table.removed",
  COLUMN_ADDED: "chestor.db_schema.events:column.added",
  COLUMN_UPDATED: "chestor.db_schema.events:column.updated",
  COLUMN_REMOVED: "chestor.db_schema.events:column.removed",
  RELATION_ADDED: "chestor.db_schema.events:relation.added",
  RELATION_UPDATED: "chestor.db_schema.events:relation.updated",
  RELATION_REMOVED: "chestor.db_schema.events:relation.removed",
  LAYOUT_POSITION_SET: "chestor.db_schema.events:layout.position-set"
};
function ui(e, t) {
  return e.tables.find((n) => n.id === t);
}
function fs(e, t) {
  for (const n of e.tables) {
    const o = (n.columns || []).find((i) => i.id === t);
    if (o) return o;
  }
}
function hs(e) {
  return { type: pe.COLUMN_ADDED, body: { id: e.id, table_id: e.table_id, name: e.name, col_type: e.col_type, primary_key: e.primary_key, nullable: e.nullable, unique_col: e.unique_col } };
}
function vs(e) {
  return { type: pe.RELATION_ADDED, body: { id: e.id, from_table_id: e.from_table_id, to_table_id: e.to_table_id, from_column_id: e.from_column_id, to_column_id: e.to_column_id, relation_type: e.relation_type, name: e.name } };
}
function x0(e, t) {
  const n = e.body;
  switch (e.type) {
    case pe.TABLE_ADDED:
      return [{ type: pe.TABLE_REMOVED, body: { id: n.id } }];
    case pe.TABLE_REMOVED: {
      const o = ui(t, n.id);
      if (!o) return [];
      const i = [{ type: pe.TABLE_ADDED, body: { id: o.id, name: o.name, description: o.description } }];
      o.layout && typeof o.layout.x == "number" && i.push({ type: pe.LAYOUT_POSITION_SET, body: { table_id: o.id, x: o.layout.x, y: o.layout.y } });
      for (const r of o.columns || []) i.push(hs(r));
      for (const r of t.relations)
        (r.from_table_id === o.id || r.to_table_id === o.id) && i.push(vs(r));
      return i;
    }
    case pe.TABLE_UPDATED: {
      const o = ui(t, n.id);
      if (!o) return [];
      const i = { id: o.id };
      return "name" in n && (i.name = o.name), "description" in n && (i.description = o.description ?? ""), [{ type: pe.TABLE_UPDATED, body: i }];
    }
    case pe.COLUMN_ADDED:
      return [{ type: pe.COLUMN_REMOVED, body: { id: n.id } }];
    case pe.COLUMN_REMOVED: {
      const o = fs(t, n.id);
      return o ? [hs(o)] : [];
    }
    case pe.COLUMN_UPDATED: {
      const o = fs(t, n.id);
      if (!o) return [];
      const i = { id: o.id };
      for (const r of ["name", "col_type", "primary_key", "nullable", "unique_col"])
        r in n && (i[r] = o[r]);
      return [{ type: pe.COLUMN_UPDATED, body: i }];
    }
    case pe.RELATION_ADDED:
      return [{ type: pe.RELATION_REMOVED, body: { id: n.id } }];
    case pe.RELATION_REMOVED: {
      const o = t.relations.find((i) => i.id === n.id);
      return o ? [vs(o)] : [];
    }
    case pe.RELATION_UPDATED: {
      const o = t.relations.find((r) => r.id === n.id);
      if (!o) return [];
      const i = { id: o.id };
      return "relation_type" in n && (i.relation_type = o.relation_type), "name" in n && (i.name = o.name ?? ""), [{ type: pe.RELATION_UPDATED, body: i }];
    }
    case pe.LAYOUT_POSITION_SET: {
      const o = ui(t, n.table_id);
      return !o?.layout || typeof o.layout.x != "number" ? [] : [{ type: pe.LAYOUT_POSITION_SET, body: { table_id: o.id, x: o.layout.x, y: o.layout.y } }];
    }
    default:
      return null;
  }
}
function S0(e, t) {
  const n = [];
  for (const o of [...e].reverse()) {
    const i = x0(o, t);
    if (i === null) return null;
    n.push(...i);
  }
  return n;
}
const N0 = { one_to_many: "1:N", many_to_one: "N:1", one_to_one: "1:1", many_to_many: "N:N" }, C0 = { one_to_many: "<", many_to_one: ">", one_to_one: "-", many_to_many: "<>" };
function el(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) for (const o of n.columns || []) t.set(o.id, o);
  return t;
}
function k0(e, t) {
  const n = new Map(e.map((r) => [r.id, r])), o = el(e), i = ["-- Schema export", ""];
  for (const r of e) {
    const s = (r.columns || []).map((a) => {
      const l = [`  ${a.name} ${a.col_type || "TEXT"}`];
      return a.primary_key ? l.push("PRIMARY KEY") : a.nullable === !1 && l.push("NOT NULL"), a.unique_col && !a.primary_key && l.push("UNIQUE"), l.join(" ");
    });
    if (!s.length) {
      i.push(`-- ${r.name}: no columns yet`, "");
      continue;
    }
    i.push(`CREATE TABLE ${r.name} (`, s.join(`,
`), ");", "");
  }
  for (const r of t) {
    const s = n.get(r.from_table_id), a = n.get(r.to_table_id);
    if (!s || !a) continue;
    const l = r.from_column_id ? o.get(r.from_column_id) : void 0, u = r.to_column_id ? o.get(r.to_column_id) : void 0;
    if (l && u) {
      const c = r.name || `fk_${s.name}_${l.name}`;
      i.push(`ALTER TABLE ${s.name} ADD CONSTRAINT ${c} FOREIGN KEY (${l.name}) REFERENCES ${a.name} (${u.name});`);
    } else
      i.push(`-- FK ${s.name} -> ${a.name} (${N0[r.relation_type] || r.relation_type})`);
  }
  return i.join(`
`);
}
function Nt(e) {
  return /^[A-Za-z_][A-Za-z0-9_]*$/.test(e) ? e : `"${e.replace(/"/g, "")}"`;
}
function M0(e, t) {
  const n = new Map(e.map((r) => [r.id, r])), o = el(e), i = [];
  for (const r of e) {
    i.push(`Table ${Nt(r.name)} {`);
    for (const s of r.columns || []) {
      const a = [];
      s.primary_key && a.push("pk"), s.unique_col && !s.primary_key && a.push("unique"), s.nullable === !1 && !s.primary_key && a.push("not null");
      const l = a.length ? ` [${a.join(", ")}]` : "";
      i.push(`  ${Nt(s.name)} ${(s.col_type || "TEXT").toLowerCase()}${l}`);
    }
    r.description && i.push(`  Note: '${r.description.replace(/'/g, "\\'")}'`), i.push("}", "");
  }
  for (const r of t) {
    const s = n.get(r.from_table_id), a = n.get(r.to_table_id);
    if (!s || !a) continue;
    const l = r.from_column_id ? o.get(r.from_column_id) : void 0, u = r.to_column_id ? o.get(r.to_column_id) : void 0, c = C0[r.relation_type] || ">";
    if (l && u) {
      const d = r.name ? `${Nt(r.name)}: ` : "";
      i.push(`Ref ${d}${Nt(s.name)}.${Nt(l.name)} ${c} ${Nt(a.name)}.${Nt(u.name)}`);
    } else
      i.push(`// Ref ${s.name} ${c} ${a.name} (column ends not set)`);
  }
  return i.join(`
`);
}
const T0 = {
  key: 0,
  class: "de-error"
}, I0 = ["disabled"], D0 = {
  key: 1,
  class: "de-toolbar"
}, A0 = { class: "de-muted de-sm" }, P0 = { class: "de-flow-wrap" }, O0 = {
  key: 0,
  class: "de-empty",
  role: "status"
}, z0 = {
  key: 1,
  class: "de-empty"
}, R0 = {
  key: 3,
  class: "de-panel"
}, B0 = { class: "de-panel-head" }, L0 = { class: "de-panel-name" }, V0 = {
  key: 0,
  class: "de-read-description"
}, H0 = { class: "de-panel-label" }, F0 = { class: "de-muted" }, Y0 = { class: "de-read-columns" }, U0 = { key: 0 }, X0 = { key: 1 }, G0 = { key: 2 }, q0 = {
  key: 4,
  class: "de-panel"
}, Z0 = { class: "de-panel-head" }, K0 = ["value"], W0 = ["value"], Q0 = { class: "de-panel-label" }, J0 = { class: "de-muted de-sm" }, j0 = { class: "de-panel-cols" }, e1 = ["onClick"], t1 = ["value", "onFocus", "onInput", "onChange", "onKeydown", "onBlur"], n1 = ["value", "onChange"], o1 = ["value"], i1 = ["onClick"], r1 = ["onClick"], s1 = ["onClick"], a1 = {
  key: 0,
  class: "de-muted de-sm"
}, l1 = { class: "de-panel-foot" }, u1 = {
  key: 5,
  class: "de-panel de-rel-panel"
}, c1 = { class: "de-panel-head" }, d1 = { class: "de-rel-ends" }, f1 = { class: "de-rel-end" }, h1 = { class: "de-rel-tbl" }, v1 = {
  key: 0,
  class: "de-rel-col"
}, p1 = { class: "de-rel-end" }, g1 = { class: "de-rel-tbl" }, m1 = {
  key: 0,
  class: "de-rel-col"
}, y1 = { class: "de-rel-section" }, _1 = { class: "de-rel-types" }, w1 = ["onClick"], b1 = { class: "de-rel-section" }, $1 = ["value"], E1 = { class: "de-panel-foot" }, x1 = "chestor.db_schema:state", S1 = /* @__PURE__ */ Ne({
  __name: "DbSchema",
  setup(e) {
    const t = Al(), n = ue(() => t.value?.entryId || ""), o = ue(() => (t.value?.mode || "preview") === "full"), i = ue(() => o.value && !t.value?.readOnly), r = Ee([]), s = Ee([]), a = Ee([]), l = Ee([]), u = Ee(""), c = Ee(!0), d = Ee(""), v = Ee(null), f = Ee(null), m = ["TEXT", "INTEGER", "BIGINT", "BOOLEAN", "NUMERIC", "TIMESTAMP", "UUID", "JSONB"], y = [
      { value: "one_to_one", label: "1:1" },
      { value: "one_to_many", label: "1:N" },
      { value: "many_to_one", label: "N:1" },
      { value: "many_to_many", label: "N:N" }
    ], C = { one_to_many: "1:N", many_to_one: "N:1", one_to_one: "1:1", many_to_many: "N:N" }, E = {
      one_to_one: "var(--de-rel-one-to-one)",
      one_to_many: "var(--de-accent)",
      many_to_one: "var(--de-rel-many-to-one)",
      many_to_many: "var(--de-rel-many-to-many)"
    };
    function O(_, N) {
      const $ = _, L = $?.response?.data?.error;
      return typeof L == "string" && L ? L : typeof $?.message == "string" && $.message && !/request failed|status code/i.test($.message) ? $.message : N;
    }
    const b = () => `/api/v1/workspace/db-schema/${encodeURIComponent(n.value)}`, x = () => r.value.find((_) => _.id === v.value) || null, B = () => s.value.find((_) => _.id === f.value) || null, U = (_) => r.value.find((N) => N.id === _)?.name || "?", F = (_) => {
      for (const N of r.value) {
        const $ = (N.columns || []).find((L) => L.id === _);
        if ($) return $.name;
      }
      return null;
    }, X = () => r.value.reduce((_, N) => _ + (N.columns || []).length, 0), ie = `dbflow-${n.value || "x"}-${t.value?.mode || "preview"}`, { fitView: Y, screenToFlowCoordinate: G, onNodesInitialized: I } = ke(ie), oe = Ee(null);
    function h(_, N) {
      _.preventDefault?.(), oe.value = { x: _.clientX, y: _.clientY, items: N };
    }
    function k() {
      oe.value = null;
    }
    const p = /* @__PURE__ */ new Map();
    let P = !1;
    function M(_, N) {
      const $ = p.get(_.id);
      return $ && Date.now() - $.ts < 5e3 ? { x: $.x, y: $.y } : _.layout && typeof _.layout.x == "number" ? { x: _.layout.x, y: _.layout.y } : { x: 60 + N % 4 * 320, y: 60 + Math.floor(N / 4) * 300 };
    }
    const z = { schemaTable: vn(_0) };
    function A() {
      const _ = r.value.map((L, me) => ({
        id: L.id,
        type: "schemaTable",
        position: M(L, me),
        data: { label: L.name, tableId: L.id, columns: L.columns || [], columnCount: (L.columns || []).length }
      }));
      a.value = _;
      const N = new Set(r.value.map((L) => L.id)), $ = s.value.filter((L) => N.has(L.from_table_id) && N.has(L.to_table_id)).map((L) => {
        const me = E[L.relation_type] || "var(--de-accent)";
        return {
          id: L.id,
          source: L.from_table_id,
          target: L.to_table_id,
          sourceHandle: L.from_column_id ? "source-" + L.from_column_id : void 0,
          targetHandle: L.to_column_id ? "target-" + L.to_column_id : void 0,
          type: "smoothstep",
          class: "rel-edge",
          label: L.name || C[L.relation_type] || L.relation_type,
          data: { relation_type: L.relation_type },
          style: { stroke: me, strokeWidth: 1.8 },
          markerEnd: { type: yo.ArrowClosed, width: 14, height: 11, color: me }
        };
      });
      l.value = $;
    }
    const R = $0();
    let Z, te = 0, re = 0, q = Promise.resolve();
    function W(_, N) {
      const $ = /* @__PURE__ */ new Map();
      for (const L of _) {
        $.set(`table-name:${L.id}`, L.name), $.set(`table-desc:${L.id}`, L.description || "");
        for (const me of L.columns || [])
          $.set(`col-name:${me.id}`, me.name), $.set(`col-type:${me.id}`, me.col_type || "");
      }
      for (const L of N)
        $.set(`rel-name:${L.id}`, L.name || "");
      return $;
    }
    function J(_, N = !1) {
      const $ = typeof _?.seq == "number" ? _.seq : void 0;
      if (N && typeof $ == "number" && typeof Z == "number" && $ < Z)
        return !1;
      typeof $ == "number" && (Z = typeof Z == "number" ? Math.max(Z, $) : $);
      const L = _?.tables ?? [], me = _?.relations ?? [];
      return r.value = L, s.value = me, _?.thread_id && (u.value = _.thread_id), v.value && !L.some((Re) => Re.id === v.value) && (v.value = null), f.value && !me.some((Re) => Re.id === f.value) && (f.value = null), R.reconcile(W(L, me)), A(), !0;
    }
    async function fe(_ = !1) {
      const N = _ ? 0 : ++re;
      _ || (c.value = !0);
      const $ = ++te;
      try {
        const { data: L } = await rr.get(b());
        if (!L.success) throw new Error(L.error || "Couldn’t load the schema.");
        if ($ !== te) return;
        J(L.schema, _), d.value = "";
      } catch (L) {
        if ($ !== te) return;
        d.value = O(L, "Couldn’t load the schema.");
      } finally {
        !_ && N === re && (c.value = !1);
      }
    }
    const ye = [], ve = [];
    function be() {
      return JSON.parse(JSON.stringify({ tables: r.value, relations: s.value }));
    }
    function ce(_) {
      const N = q.then(_);
      return q = N.then(
        () => {
        },
        ($) => {
          d.value = O($, "Couldn’t save the schema.");
        }
      ), N;
    }
    async function he(_, N = !0, $) {
      if (!i.value || !_.length)
        return $ && R.reject($), !1;
      d.value = "";
      const L = N ? S0(_, be()) : null;
      try {
        const { data: me } = await rr.post(`${b()}/apply`, { commands: _ });
        return me.success ? (te += 1, J(me.schema), $ && R.acknowledge($), N && L && (ye.push({ undo: L, redo: _ }), ye.length > 100 && ye.shift(), ve.length = 0), d.value = "", !0) : ($ && R.reject($), d.value = me.error || "apply failed", !1);
      } catch (me) {
        return $ && R.reject($), d.value = O(me, "Couldn’t save the schema."), !1;
      }
    }
    function w(_, N = !0, $) {
      return !i.value || !_.length ? ($ && R.reject($), Promise.resolve(!1)) : ce(() => he(_, N, $));
    }
    function g() {
      return i.value ? ce(async () => {
        const _ = ye[ye.length - 1];
        !_ || !await he(_.undo, !1) || (ye.pop(), ve.push(_));
      }) : Promise.resolve();
    }
    function S() {
      return i.value ? ce(async () => {
        const _ = ve[ve.length - 1];
        !_ || !await he(_.redo, !1) || (ve.pop(), ye.push(_));
      }) : Promise.resolve();
    }
    const D = (_, N, $) => w([{ type: _, body: N }], !0, $), T = () => crypto?.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random());
    async function Q() {
      try {
        await Y({ padding: 0.2, maxZoom: 1 });
      } catch (_) {
        d.value = O(_, "Couldn’t fit the schema. Try Fit again.");
      }
    }
    function j(_, N) {
      if (!N.includes(_)) return _;
      let $ = 2;
      for (; N.includes(`${_}_${$}`); ) $++;
      return `${_}_${$}`;
    }
    function le() {
      Ue(() => {
        const N = (document.activeElement?.getRootNode?.() ?? document).querySelector?.(".de-panel-name") ?? document.querySelector(".de-panel-name");
        N?.focus(), N?.select();
      });
    }
    function se(_) {
      return typeof _ == "object" && _ !== null && !(typeof Event < "u" && _ instanceof Event) && Number.isFinite(_.x) && Number.isFinite(_.y);
    }
    function de(_) {
      const N = T(), $ = j("new_table", r.value.map((me) => me.name)), L = [
        { type: pe.TABLE_ADDED, body: { id: N, name: $ } },
        { type: pe.COLUMN_ADDED, body: { id: T(), table_id: N, name: "id", col_type: "UUID", primary_key: !0 } }
      ];
      return se(_) && L.push({ type: pe.LAYOUT_POSITION_SET, body: { table_id: N, x: Math.round(_.x), y: Math.round(_.y) } }), w(L).then(() => {
        f.value = null, v.value = N, le();
      }), N;
    }
    function _e(_) {
      const N = T(), $ = j(_.name, r.value.map((Re) => Re.name)), L = [{ type: pe.TABLE_ADDED, body: { id: N, name: $, description: _.description } }];
      for (const Re of _.columns || [])
        L.push({ type: pe.COLUMN_ADDED, body: { id: T(), table_id: N, name: Re.name, col_type: Re.col_type, primary_key: Re.primary_key, nullable: Re.nullable, unique_col: Re.unique_col } });
      const me = _.layout && typeof _.layout.x == "number" ? { x: _.layout.x + 40, y: _.layout.y + 40 } : void 0;
      me && L.push({ type: pe.LAYOUT_POSITION_SET, body: { table_id: N, x: Math.round(me.x), y: Math.round(me.y) } }), w(L).then(() => {
        f.value = null, v.value = N;
      });
    }
    function $e(_, N) {
      const $ = R.commit(`table-name:${_.id}`, _.name, N, { allowEmpty: !1 });
      $ && D(pe.TABLE_UPDATED, { id: _.id, name: $.value }, $);
    }
    function qe(_, N) {
      const $ = R.commit(`table-desc:${_.id}`, _.description || "", N, { allowEmpty: !0 });
      $ && D(pe.TABLE_UPDATED, { id: _.id, description: $.value }, $);
    }
    function Ve(_) {
      D(pe.TABLE_REMOVED, { id: _.id }), v.value === _.id && (v.value = null);
    }
    function on(_) {
      const N = j("column", (_.columns || []).map(($) => $.name));
      D(pe.COLUMN_ADDED, { id: T(), table_id: _.id, name: N, col_type: "TEXT" });
    }
    function St(_, N, $) {
      D(pe.COLUMN_UPDATED, { id: _.id, ...N }, $);
    }
    function zn(_, N) {
      const $ = R.commit(`col-name:${_.id}`, _.name, N, { allowEmpty: !1 });
      $ && St(_, { name: $.value }, $);
    }
    function tl(_, N) {
      const $ = R.commit(`col-type:${_.id}`, _.col_type || "", N, { allowEmpty: !1 });
      $ && St(_, { col_type: $.value }, $);
    }
    function nl(_) {
      D(pe.COLUMN_REMOVED, { id: _.id });
    }
    function ol(_, N) {
      N !== _.relation_type && D(pe.RELATION_UPDATED, { id: _.id, relation_type: N });
    }
    function nr(_, N) {
      const $ = R.commit(`rel-name:${_.id}`, _.name || "", N, { allowEmpty: !0 });
      $ && D(pe.RELATION_UPDATED, { id: _.id, name: $.value }, $);
    }
    function Yo(_) {
      D(pe.RELATION_REMOVED, { id: _.id }), f.value === _.id && (f.value = null);
    }
    I(() => {
      !P && a.value.length && (P = !0, Q());
    });
    function il({ nodes: _ }) {
      const N = [];
      for (const $ of _ || []) {
        const L = Math.round($.position.x), me = Math.round($.position.y);
        p.set($.id, { x: L, y: me, ts: Date.now() }), N.push({ type: pe.LAYOUT_POSITION_SET, body: { table_id: $.id, x: L, y: me } });
      }
      N.length && w(N);
    }
    let Uo = null, Xo = !1;
    function rl(_) {
      Xo = !1, Uo = _?.nodeId && _?.handleType === "source" ? { table: _.nodeId, column: (_.handleId || "").replace("source-", "") || void 0 } : null;
    }
    function sl(_) {
      if (Xo = !0, !i.value || !_.source || !_.target) return;
      const N = (_.sourceHandle || "").replace("source-", "") || void 0, $ = (_.targetHandle || "").replace("target-", "") || void 0;
      s.value.some((me) => me.from_table_id === _.source && me.to_table_id === _.target && (me.from_column_id || void 0) === N && (me.to_column_id || void 0) === $) || D(pe.RELATION_ADDED, {
        id: T(),
        from_table_id: _.source,
        to_table_id: _.target,
        from_column_id: N,
        to_column_id: $,
        relation_type: "one_to_many"
      });
    }
    function al(_) {
      const N = Uo;
      if (Uo = null, Xo || !N || !i.value || !(_ instanceof MouseEvent)) return;
      const $ = _.target;
      if (!$ || !$.classList.contains("vue-flow__pane")) return;
      const L = G({ x: _.clientX, y: _.clientY }), me = T(), Re = T(), $l = j("new_table", r.value.map((El) => El.name));
      w([
        { type: pe.TABLE_ADDED, body: { id: me, name: $l } },
        { type: pe.COLUMN_ADDED, body: { id: Re, table_id: me, name: "id", col_type: "UUID", primary_key: !0 } },
        { type: pe.LAYOUT_POSITION_SET, body: { table_id: me, x: Math.round(L.x), y: Math.round(L.y) } },
        { type: pe.RELATION_ADDED, body: { id: T(), from_table_id: N.table, to_table_id: me, from_column_id: N.column, to_column_id: Re, relation_type: "one_to_many" } }
      ]).then(() => {
        f.value = null, v.value = me, le();
      });
    }
    function or(_) {
      const N = /* @__PURE__ */ new Set(), $ = /* @__PURE__ */ new Set();
      if (_) {
        N.add(_);
        for (const L of s.value)
          (L.from_table_id === _ || L.to_table_id === _) && ($.add(L.id), N.add(L.from_table_id), N.add(L.to_table_id));
      }
      for (const L of a.value) L.class = _ && !N.has(L.id) ? "de-dim" : "";
      for (const L of l.value) L.class = _ ? $.has(L.id) ? "rel-edge de-edge-hot" : "rel-edge de-dim" : "rel-edge";
    }
    function ll({ node: _ }) {
      _?.id && or(_.id);
    }
    function ul() {
      or(null);
    }
    function cl({ node: _ }) {
      o.value && (f.value = null, v.value = _.id);
    }
    function dl({ edge: _ }) {
      o.value && _?.id && (v.value = null, f.value = _.id);
    }
    function fl() {
      v.value = null, f.value = null, k();
    }
    function hl({ event: _, node: N }) {
      if (!i.value) return;
      const $ = r.value.find((L) => L.id === N.id);
      $ && h(_, [
        { label: "Edit table", action: () => {
          f.value = null, v.value = $.id;
        } },
        { label: "Add column", action: () => on($) },
        { label: "Duplicate table", action: () => _e($) },
        { label: "Delete table", danger: !0, action: () => Ve($) }
      ]);
    }
    function vl({ event: _, edge: N }) {
      if (!i.value) return;
      const $ = s.value.find((L) => L.id === N.id);
      $ && h(_, [
        { label: "Edit relation", action: () => {
          v.value = null, f.value = $.id;
        } },
        { label: "Delete relation", danger: !0, action: () => Yo($) }
      ]);
    }
    function pl(_) {
      if (!i.value) return;
      const N = _?.event || _;
      N.preventDefault?.(), h(N, [{ label: "Add table here", action: () => gl(N) }]);
    }
    function gl(_) {
      let N;
      try {
        const $ = G({ x: _.clientX, y: _.clientY });
        N = { x: $.x, y: $.y };
      } catch ($) {
        d.value = O($, "Couldn’t place this table. Try again.");
        return;
      }
      de(N);
    }
    function ml() {
      const _ = r.value.map((N, $) => ({ type: pe.LAYOUT_POSITION_SET, body: { table_id: N.id, x: 60 + $ % 4 * 340, y: 60 + Math.floor($ / 4) * 320 } }));
      p.clear(), _.length && w(_).then(() => Ue(Q));
    }
    function ir(_, N, $) {
      const L = new Blob([_], { type: $ }), me = URL.createObjectURL(L), Re = document.createElement("a");
      Re.href = me, Re.download = N, Re.click(), setTimeout(() => URL.revokeObjectURL(me), 1e3);
    }
    function yl(_) {
      h(_, [
        { label: "SQL (.sql)", action: () => ir(k0(r.value, s.value), "schema.sql", "text/sql") },
        { label: "DBML (.dbml)", action: () => ir(M0(r.value, s.value), "schema.dbml", "text/plain") }
      ]);
    }
    const _l = Ee(null);
    function wl(_) {
      const N = _;
      return !!N && (N.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(N.tagName || ""));
    }
    function bl(_) {
      if (!i.value) return;
      if (wl(_.composedPath()[0] ?? _.target)) {
        _.key === "Escape" && _.composedPath()[0]?.blur?.();
        return;
      }
      const N = _.ctrlKey || _.metaKey;
      if (N && (_.key === "z" || _.key === "Z"))
        _.preventDefault(), _.shiftKey ? S() : g();
      else if (N && (_.key === "y" || _.key === "Y"))
        _.preventDefault(), S();
      else if (N && (_.key === "d" || _.key === "D")) {
        _.preventDefault();
        const $ = x();
        $ && _e($);
      } else if (N && _.key === "Enter")
        if (_.preventDefault(), _.shiftKey) de();
        else {
          const $ = x();
          $ && on($);
        }
      else if (_.key === "Delete" || _.key === "Backspace") {
        _.preventDefault();
        const $ = B(), L = x();
        $ ? Yo($) : L && Ve(L);
      } else _.key === "Escape" ? oe.value ? k() : (v.value = null, f.value = null) : _.shiftKey && (_.key === "1" || _.key === "!") && (_.preventDefault(), Q());
    }
    let Go = [];
    return rt(async () => {
      await fe();
      const _ = u.value;
      if (_)
        for (const N of [`kickside.thread.${_}.projection.${x1}`, `kickside.thread.${_}`])
          try {
            Go.push(Pl(N, () => {
              fe(!0);
            }));
          } catch {
            d.value = "Live updates are unavailable. Reload to read the latest schema.";
          }
    }), ko(() => {
      const _ = [];
      for (const N of Go)
        try {
          N();
        } catch ($) {
          _.push($);
        }
      if (Go = [], _.length) throw new AggregateError(_, "Couldn’t close live updates.");
    }), (_, N) => (H(), ee("div", {
      ref_key: "rootEl",
      ref: _l,
      class: Le(["de", o.value ? "de--full" : "de--preview"]),
      tabindex: "0",
      onKeydown: bl
    }, [
      d.value ? (H(), ee("div", T0, [
        K("span", null, Me(d.value), 1),
        K("button", {
          class: "de-btn",
          disabled: c.value,
          "aria-label": "Retry schema loading",
          onClick: N[0] || (N[0] = ($) => fe())
        }, "Retry", 8, I0),
        K("button", {
          class: "de-x de-x-sm",
          type: "button",
          "aria-label": "Dismiss error",
          title: "Dismiss",
          onClick: N[1] || (N[1] = ($) => d.value = "")
        }, "×")
      ])) : ge("", !0),
      o.value ? (H(), ee("div", D0, [
        i.value ? (H(), ee("button", {
          key: 0,
          class: "de-btn",
          onClick: N[2] || (N[2] = () => de())
        }, "+ Table")) : ge("", !0),
        K("button", {
          class: "de-btn de-ghost",
          title: "Fit to view",
          onClick: Q
        }, "Fit"),
        i.value ? (H(), ee("button", {
          key: 1,
          class: "de-btn de-ghost",
          title: "Auto layout",
          onClick: ml
        }, "Arrange")) : ge("", !0),
        K("button", {
          class: "de-btn de-ghost",
          title: "Export schema",
          onClick: N[3] || (N[3] = ($) => yl($))
        }, "Export"),
        N[27] || (N[27] = K("span", { class: "de-spacer" }, null, -1)),
        K("span", A0, Me(V(E0)(r.value.length, X(), s.value.length)) + " · live", 1)
      ])) : ge("", !0),
      K("div", P0, [
        Oe(V(Hv), {
          id: ie,
          nodes: a.value,
          "onUpdate:nodes": N[4] || (N[4] = ($) => a.value = $),
          edges: l.value,
          "onUpdate:edges": N[5] || (N[5] = ($) => l.value = $),
          "node-types": z,
          class: "de-flow schema-canvas",
          "nodes-draggable": i.value,
          "nodes-connectable": i.value,
          "elements-selectable": o.value,
          "connection-line-style": { stroke: "var(--de-accent)", strokeWidth: 2, strokeDasharray: "5 4" },
          "connection-radius": 40,
          "min-zoom": 0.15,
          "max-zoom": 2,
          "default-viewport": { x: 0, y: 0, zoom: 1 },
          onNodeDragStop: il,
          onNodeClick: cl,
          onEdgeClick: dl,
          onPaneClick: fl,
          onConnectStart: rl,
          onConnect: sl,
          onConnectEnd: al,
          onNodeContextMenu: hl,
          onEdgeContextMenu: vl,
          onPaneContextMenu: pl,
          onNodeMouseEnter: ll,
          onNodeMouseLeave: ul
        }, {
          default: Ye(() => [
            Oe(V(Kv), {
              pattern: "dots",
              gap: 20,
              size: 1,
              "pattern-color": "color-mix(in srgb, var(--p-text-color) 22%, transparent)"
            }),
            o.value ? (H(), Ie(V(Np), {
              key: 0,
              position: "bottom-left",
              "show-interactive": !1
            }, {
              "icon-zoom-in": Ye(() => [
                Oe(V(qo), {
                  icon: "tabler:plus",
                  "aria-hidden": "true"
                }),
                N[28] || (N[28] = K("span", { class: "schema-sr" }, "Zoom in", -1))
              ]),
              "icon-zoom-out": Ye(() => [
                Oe(V(qo), {
                  icon: "tabler:minus",
                  "aria-hidden": "true"
                }),
                N[29] || (N[29] = K("span", { class: "schema-sr" }, "Zoom out", -1))
              ]),
              "icon-fit-view": Ye(() => [
                Oe(V(qo), {
                  icon: "tabler:maximize",
                  "aria-hidden": "true"
                }),
                N[30] || (N[30] = K("span", { class: "schema-sr" }, "Fit view", -1))
              ]),
              _: 1
            })) : ge("", !0),
            o.value ? (H(), Ie(V(l0), {
              key: 1,
              position: "bottom-right",
              pannable: !0,
              zoomable: !0
            })) : ge("", !0)
          ]),
          _: 1
        }, 8, ["nodes", "edges", "nodes-draggable", "nodes-connectable", "elements-selectable"]),
        c.value ? (H(), ee("div", O0, "Loading schema…")) : ge("", !0),
        !r.value.length && !c.value && !d.value ? (H(), ee("div", z0, Me(i.value ? "No tables — add one to start designing." : "No tables in this schema."), 1)) : ge("", !0),
        oe.value ? (H(), Ie(b0, {
          key: 2,
          x: oe.value.x,
          y: oe.value.y,
          items: oe.value.items,
          onClose: k
        }, null, 8, ["x", "y", "items"])) : ge("", !0),
        o.value && !i.value && x() ? (H(), ee("aside", R0, [
          K("div", B0, [
            K("h3", L0, Me(x().name), 1),
            K("button", {
              class: "de-x",
              "aria-label": "Close table inspector",
              onClick: N[6] || (N[6] = ($) => v.value = null)
            }, "×")
          ]),
          x().description ? (H(), ee("p", V0, Me(x().description), 1)) : ge("", !0),
          K("div", H0, [
            N[31] || (N[31] = jn("Columns ", -1)),
            K("span", F0, Me(x().columns.length), 1)
          ]),
          K("dl", Y0, [
            (H(!0), ee(Ae, null, nt(x().columns, ($) => (H(), ee(Ae, {
              key: $.id
            }, [
              K("dt", null, Me($.name), 1),
              K("dd", null, [
                jn(Me($.col_type), 1),
                $.primary_key ? (H(), ee("span", U0, " · Primary key")) : ge("", !0),
                $.unique_col ? (H(), ee("span", X0, " · Unique")) : ge("", !0),
                $.nullable === !1 ? (H(), ee("span", G0, " · Required")) : ge("", !0)
              ])
            ], 64))), 128))
          ]),
          N[32] || (N[32] = K("p", { class: "de-read-description de-muted" }, "Read only", -1))
        ])) : ge("", !0),
        i.value && x() ? (H(), ee("aside", q0, [
          K("div", Z0, [
            N[33] || (N[33] = K("span", { class: "de-panel-kind" }, "TABLE", -1)),
            K("input", {
              class: "de-panel-name",
              value: V(R).valueOf(`table-name:${x().id}`, x().name),
              onFocus: N[7] || (N[7] = ($) => V(R).onFocus(`table-name:${x().id}`, x().name)),
              onInput: N[8] || (N[8] = ($) => V(R).onInput(`table-name:${x().id}`, x().name, $.target.value)),
              onChange: N[9] || (N[9] = ($) => $e(x(), $.target.value)),
              onKeydown: N[10] || (N[10] = Rn(It(($) => $e(x(), $.target.value), ["prevent"]), ["enter"])),
              onBlur: N[11] || (N[11] = ($) => V(R).onBlur(`table-name:${x().id}`, x().name))
            }, null, 40, K0),
            K("button", {
              class: "de-x",
              type: "button",
              "aria-label": "Close table editor",
              title: "Close",
              onClick: N[12] || (N[12] = ($) => v.value = null)
            }, "×")
          ]),
          K("input", {
            class: "de-panel-desc",
            value: V(R).valueOf(`table-desc:${x().id}`, x().description || ""),
            placeholder: "Add a description…",
            onFocus: N[13] || (N[13] = ($) => V(R).onFocus(`table-desc:${x().id}`, x().description || "")),
            onInput: N[14] || (N[14] = ($) => V(R).onInput(`table-desc:${x().id}`, x().description || "", $.target.value)),
            onChange: N[15] || (N[15] = ($) => qe(x(), $.target.value)),
            onKeydown: N[16] || (N[16] = Rn(It(($) => qe(x(), $.target.value), ["prevent"]), ["enter"])),
            onBlur: N[17] || (N[17] = ($) => V(R).onBlur(`table-desc:${x().id}`, x().description || ""))
          }, null, 40, W0),
          K("div", Q0, [
            N[34] || (N[34] = jn("Columns ", -1)),
            K("span", J0, Me(x().columns.length), 1)
          ]),
          K("div", j0, [
            (H(!0), ee(Ae, null, nt(x().columns, ($) => (H(), ee("div", {
              key: $.id,
              class: "de-panel-col"
            }, [
              K("button", {
                class: Le(["de-flag de-pk", { on: $.primary_key }]),
                title: "Primary key",
                onClick: (L) => St($, { primary_key: !$.primary_key })
              }, "PK", 10, e1),
              K("input", {
                class: "de-col-name",
                value: V(R).valueOf(`col-name:${$.id}`, $.name),
                onFocus: (L) => V(R).onFocus(`col-name:${$.id}`, $.name),
                onInput: (L) => V(R).onInput(`col-name:${$.id}`, $.name, L.target.value),
                onChange: (L) => zn($, L.target.value),
                onKeydown: Rn(It((L) => zn($, L.target.value), ["prevent"]), ["enter"]),
                onBlur: (L) => V(R).onBlur(`col-name:${$.id}`, $.name)
              }, null, 40, t1),
              K("select", {
                class: "de-col-type",
                value: V(R).valueOf(`col-type:${$.id}`, $.col_type || ""),
                onChange: (L) => tl($, L.target.value)
              }, [
                (H(), ee(Ae, null, nt(m, (L) => K("option", {
                  key: L,
                  value: L
                }, Me(L), 9, o1)), 64))
              ], 40, n1),
              K("button", {
                class: Le(["de-flag de-uq", { on: $.unique_col }]),
                title: "Unique",
                onClick: (L) => St($, { unique_col: !$.unique_col })
              }, "UQ", 10, i1),
              K("button", {
                class: Le(["de-flag de-nn", { on: $.nullable === !1 }]),
                title: "Not null",
                onClick: (L) => St($, { nullable: $.nullable !== !1 })
              }, "NN", 10, r1),
              K("button", {
                class: "de-x de-x-sm",
                type: "button",
                "aria-label": "Remove column",
                title: "Remove column",
                onClick: (L) => nl($)
              }, "×", 8, s1)
            ]))), 128)),
            x().columns.length ? ge("", !0) : (H(), ee("p", a1, "No columns yet."))
          ]),
          K("div", l1, [
            K("button", {
              class: "de-btn",
              onClick: N[18] || (N[18] = ($) => on(x()))
            }, "+ Column"),
            K("button", {
              class: "de-btn de-danger",
              onClick: N[19] || (N[19] = ($) => Ve(x()))
            }, "Delete table")
          ])
        ])) : ge("", !0),
        i.value && B() ? (H(), ee("aside", u1, [
          K("div", c1, [
            K("span", {
              class: "de-panel-kind",
              style: Be({ color: E[B().relation_type] })
            }, "RELATION", 4),
            K("span", {
              class: "de-rel-badge",
              style: Be({ background: "color-mix(in srgb, " + E[B().relation_type] + " 18%, transparent)", color: E[B().relation_type] })
            }, Me(C[B().relation_type] || B().relation_type), 5),
            N[35] || (N[35] = K("span", { class: "de-spacer" }, null, -1)),
            K("button", {
              class: "de-x",
              type: "button",
              "aria-label": "Close relation editor",
              title: "Close",
              onClick: N[20] || (N[20] = ($) => f.value = null)
            }, "×")
          ]),
          K("div", d1, [
            K("div", f1, [
              K("span", h1, Me(U(B().from_table_id)), 1),
              F(B().from_column_id) ? (H(), ee("span", v1, Me(F(B().from_column_id)), 1)) : ge("", !0)
            ]),
            K("span", {
              class: "de-rel-arrow",
              style: Be({ color: E[B().relation_type] })
            }, "→", 4),
            K("div", p1, [
              K("span", g1, Me(U(B().to_table_id)), 1),
              F(B().to_column_id) ? (H(), ee("span", m1, Me(F(B().to_column_id)), 1)) : ge("", !0)
            ])
          ]),
          K("div", y1, [
            N[36] || (N[36] = K("label", { class: "de-panel-label" }, "Type", -1)),
            K("div", _1, [
              (H(), ee(Ae, null, nt(y, ($) => K("button", {
                key: $.value,
                class: Le(["de-rel-type", { on: B().relation_type === $.value }]),
                style: Be(B().relation_type === $.value ? { borderColor: E[$.value], color: E[$.value] } : {}),
                onClick: (L) => ol(B(), $.value)
              }, Me($.label), 15, w1)), 64))
            ])
          ]),
          K("div", b1, [
            N[37] || (N[37] = K("label", { class: "de-panel-label" }, "Name", -1)),
            K("input", {
              class: "de-col-name",
              value: V(R).valueOf(`rel-name:${B().id}`, B().name || ""),
              placeholder: "fk_name (optional)",
              onFocus: N[21] || (N[21] = ($) => V(R).onFocus(`rel-name:${B().id}`, B().name || "")),
              onInput: N[22] || (N[22] = ($) => V(R).onInput(`rel-name:${B().id}`, B().name || "", $.target.value)),
              onChange: N[23] || (N[23] = ($) => nr(B(), $.target.value)),
              onKeydown: N[24] || (N[24] = Rn(It(($) => nr(B(), $.target.value), ["prevent"]), ["enter"])),
              onBlur: N[25] || (N[25] = ($) => V(R).onBlur(`rel-name:${B().id}`, B().name || ""))
            }, null, 40, $1)
          ]),
          K("div", E1, [
            K("button", {
              class: "de-btn de-danger",
              onClick: N[26] || (N[26] = ($) => Yo(B()))
            }, "Delete relation")
          ])
        ])) : ge("", !0)
      ])
    ], 34));
  }
}), T1 = {
  rootComponent: S1
};
export {
  T1 as mountConfig
};
//# sourceMappingURL=lazy-mount-BqwafG47.js.map
