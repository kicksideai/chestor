import { getCurrentScope as ps, inject as Ht, effectScope as gs, watch as ke, provide as zt, getCurrentInstance as tn, defineComponent as Ne, createPropsRestProxy as $l, toRef as xe, ref as Ee, computed as ue, onMounted as rt, openBlock as H, createElementBlock as ee, normalizeClass as Ve, unref as V, renderSlot as Te, useSlots as ms, onUnmounted as El, createVNode as Oe, withCtx as Ye, reactive as ys, onScopeDispose as Wn, nextTick as Ue, onBeforeMount as xl, shallowRef as $t, createElementVNode as K, Fragment as Ae, renderList as nt, normalizeStyle as Le, onBeforeUnmount as No, isMemoSame as Sl, createBlock as De, createCommentVNode as pe, toDisplayString as Me, isRef as Pi, toRefs as Nl, customRef as kl, toValue as we, resolveComponent as _s, h as Se, useAttrs as Oi, mergeProps as ao, resolveDynamicComponent as Nt, createTextVNode as Qn, markRaw as fn, readonly as Cl, watchEffect as Ml, normalizeProps as Tl, withModifiers as Tt, withKeys as On } from "vue";
import { u as Dl } from "./wc-runtime-soyJW63L.js";
import { on as Il, api as rr } from "@wippy-fe/proxy";
import { Icon as qo } from "@iconify/vue";
function gn(e) {
  return ps() ? (Wn(e), !0) : !1;
}
function ct(e) {
  return typeof e == "function" ? e() : V(e);
}
const Al = typeof window < "u" && typeof document < "u", Pl = (e) => typeof e < "u", Ol = Object.prototype.toString, zl = (e) => Ol.call(e) === "[object Object]", Rl = () => {
};
function Bl(e, t) {
  function n(...o) {
    return new Promise((i, r) => {
      Promise.resolve(e(() => t.apply(this, o), { fn: t, thisArg: this, args: o })).then(i).catch(r);
    });
  }
  return n;
}
const ws = (e) => e();
function Ll(e = ws) {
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
  return { isActive: Cl(t), pause: n, resume: o, eventFilter: i };
}
function sr(e, t = !1, n = "Timeout") {
  return new Promise((o, i) => {
    setTimeout(t ? () => i(n) : o, e);
  });
}
function Vl(e, t, n = {}) {
  const {
    eventFilter: o = ws,
    ...i
  } = n;
  return ke(
    e,
    Bl(
      o,
      t
    ),
    i
  );
}
function Ft(e, t, n = {}) {
  const {
    eventFilter: o,
    ...i
  } = n, { eventFilter: r, pause: s, resume: a, isActive: l } = Ll(o);
  return { stop: Vl(
    e,
    t,
    {
      ...i,
      eventFilter: r
    }
  ), pause: s, resume: a, isActive: l };
}
function Hl(e, t = {}) {
  if (!Pi(e))
    return Nl(e);
  const n = Array.isArray(e.value) ? Array.from({ length: e.value.length }) : {};
  for (const o in e.value)
    n[o] = kl(() => ({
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
  function n(d, { flush: f = "sync", deep: v = !1, timeout: m, throwOnTimeout: E } = {}) {
    let k = null;
    const O = [new Promise((y) => {
      k = ke(
        e,
        (S) => {
          d(S) !== t && (k?.(), y(S));
        },
        {
          flush: f,
          deep: v,
          immediate: !0
        }
      );
    })];
    return m != null && O.push(
      sr(m, E).then(() => ct(e)).finally(() => k?.())
    ), Promise.race(O);
  }
  function o(d, f) {
    if (!Pi(d))
      return n((S) => S === d, f);
    const { flush: v = "sync", deep: m = !1, timeout: E, throwOnTimeout: k } = f ?? {};
    let x = null;
    const y = [new Promise((S) => {
      x = ke(
        [e, d],
        ([L, U]) => {
          t !== (L === U) && (x?.(), S(L));
        },
        {
          flush: v,
          deep: m,
          immediate: !0
        }
      );
    })];
    return E != null && y.push(
      sr(E, k).then(() => ct(e)).finally(() => (x?.(), ct(e)))
    ), Promise.race(y);
  }
  function i(d) {
    return n((f) => !!f, d);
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
  function l(d, f) {
    return n((v) => {
      const m = Array.from(v);
      return m.includes(d) || m.includes(ct(d));
    }, f);
  }
  function u(d) {
    return c(1, d);
  }
  function c(d = 1, f) {
    let v = -1;
    return n(() => (v += 1, v >= d), f);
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
function Fl(e) {
  var t;
  const n = ct(e);
  return (t = n?.$el) != null ? t : n;
}
const bs = Al ? window : void 0;
function $s(...e) {
  let t, n, o, i;
  if (typeof e[0] == "string" || Array.isArray(e[0]) ? ([n, o, i] = e, t = bs) : [t, n, o, i] = e, !t)
    return Rl;
  Array.isArray(n) || (n = [n]), Array.isArray(o) || (o = [o]);
  const r = [], s = () => {
    r.forEach((c) => c()), r.length = 0;
  }, a = (c, d, f, v) => (c.addEventListener(d, f, v), () => c.removeEventListener(d, f, v)), l = ke(
    () => [Fl(t), ct(i)],
    ([c, d]) => {
      if (s(), !c)
        return;
      const f = zl(d) ? { ...d } : d;
      r.push(
        ...n.flatMap((v) => o.map((m) => a(c, v, m, f)))
      );
    },
    { immediate: !0, flush: "post" }
  ), u = () => {
    l(), s();
  };
  return gn(u), u;
}
function Yl(e) {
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
  } = o, l = Yl(t);
  return $s(i, r, (c) => {
    c.repeat && ct(a) || l(c) && n(c);
  }, s);
}
function Ul(e) {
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
    shouldEmit: f
  } = o, v = tn(), m = n || v?.emit || ((i = v?.$emit) == null ? void 0 : i.bind(v)) || ((s = (r = v?.proxy) == null ? void 0 : r.$emit) == null ? void 0 : s.bind(v?.proxy));
  let E = u;
  t || (t = "modelValue"), E = E || `update:${t.toString()}`;
  const k = (y) => a ? typeof a == "function" ? a(y) : Ul(y) : y, x = () => Pl(e[t]) ? k(e[t]) : d, O = (y) => {
    f ? f(y) && m(E, y) : m(E, y);
  };
  if (l) {
    const y = x(), S = Ee(y);
    let L = !1;
    return ke(
      () => e[t],
      (U) => {
        L || (L = !0, S.value = k(U), Ue(() => L = !1));
      }
    ), ke(
      S,
      (U) => {
        !L && (U !== e[t] || c) && O(U);
      },
      { deep: c }
    ), S;
  } else
    return ue({
      get() {
        return x();
      },
      set(y) {
        O(y);
      }
    });
}
var Xl = { value: () => {
} };
function ko() {
  for (var e = 0, t = arguments.length, n = {}, o; e < t; ++e) {
    if (!(o = arguments[e] + "") || o in n || /[\s.]/.test(o))
      throw new Error("illegal type: " + o);
    n[o] = [];
  }
  return new Jn(n);
}
function Jn(e) {
  this._ = e;
}
function Gl(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var o = "", i = n.indexOf(".");
    if (i >= 0 && (o = n.slice(i + 1), n = n.slice(0, i)), n && !t.hasOwnProperty(n))
      throw new Error("unknown type: " + n);
    return { type: n, name: o };
  });
}
Jn.prototype = ko.prototype = {
  constructor: Jn,
  on: function(e, t) {
    var n = this._, o = Gl(e + "", n), i, r = -1, s = o.length;
    if (arguments.length < 2) {
      for (; ++r < s; )
        if ((i = (e = o[r]).type) && (i = ql(n[i], e.name)))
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
    return new Jn(e);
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
function ql(e, t) {
  for (var n = 0, o = e.length, i; n < o; ++n)
    if ((i = e[n]).name === t)
      return i.value;
}
function lr(e, t, n) {
  for (var o = 0, i = e.length; o < i; ++o)
    if (e[o].name === t) {
      e[o] = Xl, e = e.slice(0, o).concat(e.slice(o + 1));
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
function Co(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), ur.hasOwnProperty(t) ? { space: ur[t], local: e } : e;
}
function Zl(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === fi && t.documentElement.namespaceURI === fi ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function Kl(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function Es(e) {
  var t = Co(e);
  return (t.local ? Kl : Zl)(t);
}
function Wl() {
}
function zi(e) {
  return e == null ? Wl : function() {
    return this.querySelector(e);
  };
}
function Ql(e) {
  typeof e != "function" && (e = zi(e));
  for (var t = this._groups, n = t.length, o = new Array(n), i = 0; i < n; ++i)
    for (var r = t[i], s = r.length, a = o[i] = new Array(s), l, u, c = 0; c < s; ++c)
      (l = r[c]) && (u = e.call(l, l.__data__, c, r)) && ("__data__" in l && (u.__data__ = l.__data__), a[c] = u);
  return new Xe(o, this._parents);
}
function Jl(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function jl() {
  return [];
}
function xs(e) {
  return e == null ? jl : function() {
    return this.querySelectorAll(e);
  };
}
function eu(e) {
  return function() {
    return Jl(e.apply(this, arguments));
  };
}
function tu(e) {
  typeof e == "function" ? e = eu(e) : e = xs(e);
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
var nu = Array.prototype.find;
function ou(e) {
  return function() {
    return nu.call(this.children, e);
  };
}
function iu() {
  return this.firstElementChild;
}
function ru(e) {
  return this.select(e == null ? iu : ou(typeof e == "function" ? e : Ns(e)));
}
var su = Array.prototype.filter;
function au() {
  return Array.from(this.children);
}
function lu(e) {
  return function() {
    return su.call(this.children, e);
  };
}
function uu(e) {
  return this.selectAll(e == null ? au : lu(typeof e == "function" ? e : Ns(e)));
}
function cu(e) {
  typeof e != "function" && (e = Ss(e));
  for (var t = this._groups, n = t.length, o = new Array(n), i = 0; i < n; ++i)
    for (var r = t[i], s = r.length, a = o[i] = [], l, u = 0; u < s; ++u)
      (l = r[u]) && e.call(l, l.__data__, u, r) && a.push(l);
  return new Xe(o, this._parents);
}
function ks(e) {
  return new Array(e.length);
}
function du() {
  return new Xe(this._enter || this._groups.map(ks), this._parents);
}
function lo(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
lo.prototype = {
  constructor: lo,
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
function fu(e) {
  return function() {
    return e;
  };
}
function hu(e, t, n, o, i, r) {
  for (var s = 0, a, l = t.length, u = r.length; s < u; ++s)
    (a = t[s]) ? (a.__data__ = r[s], o[s] = a) : n[s] = new lo(e, r[s]);
  for (; s < l; ++s)
    (a = t[s]) && (i[s] = a);
}
function vu(e, t, n, o, i, r, s) {
  var a, l, u = /* @__PURE__ */ new Map(), c = t.length, d = r.length, f = new Array(c), v;
  for (a = 0; a < c; ++a)
    (l = t[a]) && (f[a] = v = s.call(l, l.__data__, a, t) + "", u.has(v) ? i[a] = l : u.set(v, l));
  for (a = 0; a < d; ++a)
    v = s.call(e, r[a], a, r) + "", (l = u.get(v)) ? (o[a] = l, l.__data__ = r[a], u.delete(v)) : n[a] = new lo(e, r[a]);
  for (a = 0; a < c; ++a)
    (l = t[a]) && u.get(f[a]) === l && (i[a] = l);
}
function pu(e) {
  return e.__data__;
}
function gu(e, t) {
  if (!arguments.length)
    return Array.from(this, pu);
  var n = t ? vu : hu, o = this._parents, i = this._groups;
  typeof e != "function" && (e = fu(e));
  for (var r = i.length, s = new Array(r), a = new Array(r), l = new Array(r), u = 0; u < r; ++u) {
    var c = o[u], d = i[u], f = d.length, v = mu(e.call(c, c && c.__data__, u, o)), m = v.length, E = a[u] = new Array(m), k = s[u] = new Array(m), x = l[u] = new Array(f);
    n(c, d, E, k, x, v, t);
    for (var O = 0, y = 0, S, L; O < m; ++O)
      if (S = E[O]) {
        for (O >= y && (y = O + 1); !(L = k[y]) && ++y < m; )
          ;
        S._next = L || null;
      }
  }
  return s = new Xe(s, o), s._enter = a, s._exit = l, s;
}
function mu(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function yu() {
  return new Xe(this._exit || this._groups.map(ks), this._parents);
}
function _u(e, t, n) {
  var o = this.enter(), i = this, r = this.exit();
  return typeof e == "function" ? (o = e(o), o && (o = o.selection())) : o = o.append(e + ""), t != null && (i = t(i), i && (i = i.selection())), n == null ? r.remove() : n(r), o && i ? o.merge(i).order() : i;
}
function wu(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, o = t._groups, i = n.length, r = o.length, s = Math.min(i, r), a = new Array(i), l = 0; l < s; ++l)
    for (var u = n[l], c = o[l], d = u.length, f = a[l] = new Array(d), v, m = 0; m < d; ++m)
      (v = u[m] || c[m]) && (f[m] = v);
  for (; l < i; ++l)
    a[l] = n[l];
  return new Xe(a, this._parents);
}
function bu() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var o = e[t], i = o.length - 1, r = o[i], s; --i >= 0; )
      (s = o[i]) && (r && s.compareDocumentPosition(r) ^ 4 && r.parentNode.insertBefore(s, r), r = s);
  return this;
}
function $u(e) {
  e || (e = Eu);
  function t(d, f) {
    return d && f ? e(d.__data__, f.__data__) : !d - !f;
  }
  for (var n = this._groups, o = n.length, i = new Array(o), r = 0; r < o; ++r) {
    for (var s = n[r], a = s.length, l = i[r] = new Array(a), u, c = 0; c < a; ++c)
      (u = s[c]) && (l[c] = u);
    l.sort(t);
  }
  return new Xe(i, this._parents).order();
}
function Eu(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function xu() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function Su() {
  return Array.from(this);
}
function Nu() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var o = e[t], i = 0, r = o.length; i < r; ++i) {
      var s = o[i];
      if (s)
        return s;
    }
  return null;
}
function ku() {
  let e = 0;
  for (const t of this)
    ++e;
  return e;
}
function Cu() {
  return !this.node();
}
function Mu(e) {
  for (var t = this._groups, n = 0, o = t.length; n < o; ++n)
    for (var i = t[n], r = 0, s = i.length, a; r < s; ++r)
      (a = i[r]) && e.call(a, a.__data__, r, i);
  return this;
}
function Tu(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function Du(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function Iu(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function Au(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function Pu(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function Ou(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function zu(e, t) {
  var n = Co(e);
  if (arguments.length < 2) {
    var o = this.node();
    return n.local ? o.getAttributeNS(n.space, n.local) : o.getAttribute(n);
  }
  return this.each((t == null ? n.local ? Du : Tu : typeof t == "function" ? n.local ? Ou : Pu : n.local ? Au : Iu)(n, t));
}
function Cs(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function Ru(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function Bu(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function Lu(e, t, n) {
  return function() {
    var o = t.apply(this, arguments);
    o == null ? this.style.removeProperty(e) : this.style.setProperty(e, o, n);
  };
}
function Vu(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? Ru : typeof t == "function" ? Lu : Bu)(e, t, n ?? "")) : Zt(this.node(), e);
}
function Zt(e, t) {
  return e.style.getPropertyValue(t) || Cs(e).getComputedStyle(e, null).getPropertyValue(t);
}
function Hu(e) {
  return function() {
    delete this[e];
  };
}
function Fu(e, t) {
  return function() {
    this[e] = t;
  };
}
function Yu(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function Uu(e, t) {
  return arguments.length > 1 ? this.each((t == null ? Hu : typeof t == "function" ? Yu : Fu)(e, t)) : this.node()[e];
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
function Ds(e, t) {
  for (var n = Ri(e), o = -1, i = t.length; ++o < i; )
    n.add(t[o]);
}
function Is(e, t) {
  for (var n = Ri(e), o = -1, i = t.length; ++o < i; )
    n.remove(t[o]);
}
function Xu(e) {
  return function() {
    Ds(this, e);
  };
}
function Gu(e) {
  return function() {
    Is(this, e);
  };
}
function qu(e, t) {
  return function() {
    (t.apply(this, arguments) ? Ds : Is)(this, e);
  };
}
function Zu(e, t) {
  var n = Ms(e + "");
  if (arguments.length < 2) {
    for (var o = Ri(this.node()), i = -1, r = n.length; ++i < r; )
      if (!o.contains(n[i]))
        return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? qu : t ? Xu : Gu)(n, t));
}
function Ku() {
  this.textContent = "";
}
function Wu(e) {
  return function() {
    this.textContent = e;
  };
}
function Qu(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function Ju(e) {
  return arguments.length ? this.each(e == null ? Ku : (typeof e == "function" ? Qu : Wu)(e)) : this.node().textContent;
}
function ju() {
  this.innerHTML = "";
}
function ec(e) {
  return function() {
    this.innerHTML = e;
  };
}
function tc(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function nc(e) {
  return arguments.length ? this.each(e == null ? ju : (typeof e == "function" ? tc : ec)(e)) : this.node().innerHTML;
}
function oc() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function ic() {
  return this.each(oc);
}
function rc() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function sc() {
  return this.each(rc);
}
function ac(e) {
  var t = typeof e == "function" ? e : Es(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function lc() {
  return null;
}
function uc(e, t) {
  var n = typeof e == "function" ? e : Es(e), o = t == null ? lc : typeof t == "function" ? t : zi(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), o.apply(this, arguments) || null);
  });
}
function cc() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function dc() {
  return this.each(cc);
}
function fc() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function hc() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function vc(e) {
  return this.select(e ? hc : fc);
}
function pc(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function gc(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function mc(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", o = t.indexOf(".");
    return o >= 0 && (n = t.slice(o + 1), t = t.slice(0, o)), { type: t, name: n };
  });
}
function yc(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, o = -1, i = t.length, r; n < i; ++n)
        r = t[n], (!e.type || r.type === e.type) && r.name === e.name ? this.removeEventListener(r.type, r.listener, r.options) : t[++o] = r;
      ++o ? t.length = o : delete this.__on;
    }
  };
}
function _c(e, t, n) {
  return function() {
    var o = this.__on, i, r = gc(t);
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
function wc(e, t, n) {
  var o = mc(e + ""), i, r = o.length, s;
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
  for (a = t ? _c : yc, i = 0; i < r; ++i)
    this.each(a(o[i], t, n));
  return this;
}
function As(e, t, n) {
  var o = Cs(e), i = o.CustomEvent;
  typeof i == "function" ? i = new i(t, n) : (i = o.document.createEvent("Event"), n ? (i.initEvent(t, n.bubbles, n.cancelable), i.detail = n.detail) : i.initEvent(t, !1, !1)), e.dispatchEvent(i);
}
function bc(e, t) {
  return function() {
    return As(this, e, t);
  };
}
function $c(e, t) {
  return function() {
    return As(this, e, t.apply(this, arguments));
  };
}
function Ec(e, t) {
  return this.each((typeof t == "function" ? $c : bc)(e, t));
}
function* xc() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var o = e[t], i = 0, r = o.length, s; i < r; ++i)
      (s = o[i]) && (yield s);
}
var Ps = [null];
function Xe(e, t) {
  this._groups = e, this._parents = t;
}
function Mn() {
  return new Xe([[document.documentElement]], Ps);
}
function Sc() {
  return this;
}
Xe.prototype = Mn.prototype = {
  constructor: Xe,
  select: Ql,
  selectAll: tu,
  selectChild: ru,
  selectChildren: uu,
  filter: cu,
  data: gu,
  enter: du,
  exit: yu,
  join: _u,
  merge: wu,
  selection: Sc,
  order: bu,
  sort: $u,
  call: xu,
  nodes: Su,
  node: Nu,
  size: ku,
  empty: Cu,
  each: Mu,
  attr: zu,
  style: Vu,
  property: Uu,
  classed: Zu,
  text: Ju,
  html: nc,
  raise: ic,
  lower: sc,
  append: ac,
  insert: uc,
  remove: dc,
  clone: vc,
  datum: pc,
  on: wc,
  dispatch: Ec,
  [Symbol.iterator]: xc
};
function Ze(e) {
  return typeof e == "string" ? new Xe([[document.querySelector(e)]], [document.documentElement]) : new Xe([[e]], Ps);
}
function Nc(e) {
  let t;
  for (; t = e.sourceEvent; )
    e = t;
  return e;
}
function je(e, t) {
  if (e = Nc(e), t === void 0 && (t = e.currentTarget), t) {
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
const kc = { passive: !1 }, mn = { capture: !0, passive: !1 };
function Ko(e) {
  e.stopImmediatePropagation();
}
function Ut(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function Os(e) {
  var t = e.document.documentElement, n = Ze(e).on("dragstart.drag", Ut, mn);
  "onselectstart" in t ? n.on("selectstart.drag", Ut, mn) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function zs(e, t) {
  var n = e.document.documentElement, o = Ze(e).on("dragstart.drag", null);
  t && (o.on("click.drag", Ut, mn), setTimeout(function() {
    o.on("click.drag", null);
  }, 0)), "onselectstart" in n ? o.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
const zn = (e) => () => e;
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
function Cc(e) {
  return !e.ctrlKey && !e.button;
}
function Mc() {
  return this.parentNode;
}
function Tc(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function Dc() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function Ic() {
  var e = Cc, t = Mc, n = Tc, o = Dc, i = {}, r = ko("start", "drag", "end"), s = 0, a, l, u, c, d = 0;
  function f(S) {
    S.on("mousedown.drag", v).filter(o).on("touchstart.drag", k).on("touchmove.drag", x, kc).on("touchend.drag touchcancel.drag", O).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function v(S, L) {
    if (!(c || !e.call(this, S, L))) {
      var U = y(this, t.call(this, S, L), S, L, "mouse");
      U && (Ze(S.view).on("mousemove.drag", m, mn).on("mouseup.drag", E, mn), Os(S.view), Ko(S), u = !1, a = S.clientX, l = S.clientY, U("start", S));
    }
  }
  function m(S) {
    if (Ut(S), !u) {
      var L = S.clientX - a, U = S.clientY - l;
      u = L * L + U * U > d;
    }
    i.mouse("drag", S);
  }
  function E(S) {
    Ze(S.view).on("mousemove.drag mouseup.drag", null), zs(S.view, u), Ut(S), i.mouse("end", S);
  }
  function k(S, L) {
    if (e.call(this, S, L)) {
      var U = S.changedTouches, F = t.call(this, S, L), X = U.length, ie, Y;
      for (ie = 0; ie < X; ++ie)
        (Y = y(this, F, S, L, U[ie].identifier, U[ie])) && (Ko(S), Y("start", S, U[ie]));
    }
  }
  function x(S) {
    var L = S.changedTouches, U = L.length, F, X;
    for (F = 0; F < U; ++F)
      (X = i[L[F].identifier]) && (Ut(S), X("drag", S, L[F]));
  }
  function O(S) {
    var L = S.changedTouches, U = L.length, F, X;
    for (c && clearTimeout(c), c = setTimeout(function() {
      c = null;
    }, 500), F = 0; F < U; ++F)
      (X = i[L[F].identifier]) && (Ko(S), X("end", S, L[F]));
  }
  function y(S, L, U, F, X, ie) {
    var Y = r.copy(), G = je(ie || U, L), T, oe, h;
    if ((h = n.call(S, new hi("beforestart", {
      sourceEvent: U,
      target: f,
      identifier: X,
      active: s,
      x: G[0],
      y: G[1],
      dx: 0,
      dy: 0,
      dispatch: Y
    }), F)) != null)
      return T = h.x - G[0] || 0, oe = h.y - G[1] || 0, function C(p, P, M) {
        var z = G, A;
        switch (p) {
          case "start":
            i[X] = C, A = s++;
            break;
          case "end":
            delete i[X], --s;
          case "drag":
            G = je(M || P, L), A = s;
            break;
        }
        Y.call(
          p,
          S,
          new hi(p, {
            sourceEvent: P,
            subject: h,
            target: f,
            identifier: X,
            active: A,
            x: G[0] + T,
            y: G[1] + oe,
            dx: G[0] - z[0],
            dy: G[1] - z[1],
            dispatch: Y
          }),
          F
        );
      };
  }
  return f.filter = function(S) {
    return arguments.length ? (e = typeof S == "function" ? S : zn(!!S), f) : e;
  }, f.container = function(S) {
    return arguments.length ? (t = typeof S == "function" ? S : zn(S), f) : t;
  }, f.subject = function(S) {
    return arguments.length ? (n = typeof S == "function" ? S : zn(S), f) : n;
  }, f.touchable = function(S) {
    return arguments.length ? (o = typeof S == "function" ? S : zn(!!S), f) : o;
  }, f.on = function() {
    var S = r.on.apply(r, arguments);
    return S === r ? f : S;
  }, f.clickDistance = function(S) {
    return arguments.length ? (d = (S = +S) * S, f) : Math.sqrt(d);
  }, f;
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
function Tn() {
}
var yn = 0.7, uo = 1 / yn, Xt = "\\s*([+-]?\\d+)\\s*", _n = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", ot = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", Ac = /^#([0-9a-f]{3,8})$/, Pc = new RegExp(`^rgb\\(${Xt},${Xt},${Xt}\\)$`), Oc = new RegExp(`^rgb\\(${ot},${ot},${ot}\\)$`), zc = new RegExp(`^rgba\\(${Xt},${Xt},${Xt},${_n}\\)$`), Rc = new RegExp(`^rgba\\(${ot},${ot},${ot},${_n}\\)$`), Bc = new RegExp(`^hsl\\(${_n},${ot},${ot}\\)$`), Lc = new RegExp(`^hsla\\(${_n},${ot},${ot},${_n}\\)$`), cr = {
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
Bi(Tn, Rt, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: dr,
  // Deprecated! Use color.formatHex.
  formatHex: dr,
  formatHex8: Vc,
  formatHsl: Hc,
  formatRgb: fr,
  toString: fr
});
function dr() {
  return this.rgb().formatHex();
}
function Vc() {
  return this.rgb().formatHex8();
}
function Hc() {
  return Bs(this).formatHsl();
}
function fr() {
  return this.rgb().formatRgb();
}
function Rt(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = Ac.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? hr(t) : n === 3 ? new He(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Rn(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Rn(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = Pc.exec(e)) ? new He(t[1], t[2], t[3], 1) : (t = Oc.exec(e)) ? new He(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = zc.exec(e)) ? Rn(t[1], t[2], t[3], t[4]) : (t = Rc.exec(e)) ? Rn(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = Bc.exec(e)) ? gr(t[1], t[2] / 100, t[3] / 100, 1) : (t = Lc.exec(e)) ? gr(t[1], t[2] / 100, t[3] / 100, t[4]) : cr.hasOwnProperty(e) ? hr(cr[e]) : e === "transparent" ? new He(NaN, NaN, NaN, 0) : null;
}
function hr(e) {
  return new He(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Rn(e, t, n, o) {
  return o <= 0 && (e = t = n = NaN), new He(e, t, n, o);
}
function Fc(e) {
  return e instanceof Tn || (e = Rt(e)), e ? (e = e.rgb(), new He(e.r, e.g, e.b, e.opacity)) : new He();
}
function vi(e, t, n, o) {
  return arguments.length === 1 ? Fc(e) : new He(e, t, n, o ?? 1);
}
function He(e, t, n, o) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +o;
}
Bi(He, vi, Rs(Tn, {
  brighter(e) {
    return e = e == null ? uo : Math.pow(uo, e), new He(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? yn : Math.pow(yn, e), new He(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new He(At(this.r), At(this.g), At(this.b), co(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: vr,
  // Deprecated! Use color.formatHex.
  formatHex: vr,
  formatHex8: Yc,
  formatRgb: pr,
  toString: pr
}));
function vr() {
  return `#${Dt(this.r)}${Dt(this.g)}${Dt(this.b)}`;
}
function Yc() {
  return `#${Dt(this.r)}${Dt(this.g)}${Dt(this.b)}${Dt((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function pr() {
  const e = co(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${At(this.r)}, ${At(this.g)}, ${At(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function co(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function At(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function Dt(e) {
  return e = At(e), (e < 16 ? "0" : "") + e.toString(16);
}
function gr(e, t, n, o) {
  return o <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new Ke(e, t, n, o);
}
function Bs(e) {
  if (e instanceof Ke)
    return new Ke(e.h, e.s, e.l, e.opacity);
  if (e instanceof Tn || (e = Rt(e)), !e)
    return new Ke();
  if (e instanceof Ke)
    return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, o = e.b / 255, i = Math.min(t, n, o), r = Math.max(t, n, o), s = NaN, a = r - i, l = (r + i) / 2;
  return a ? (t === r ? s = (n - o) / a + (n < o) * 6 : n === r ? s = (o - t) / a + 2 : s = (t - n) / a + 4, a /= l < 0.5 ? r + i : 2 - r - i, s *= 60) : a = l > 0 && l < 1 ? 0 : s, new Ke(s, a, l, e.opacity);
}
function Uc(e, t, n, o) {
  return arguments.length === 1 ? Bs(e) : new Ke(e, t, n, o ?? 1);
}
function Ke(e, t, n, o) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +o;
}
Bi(Ke, Uc, Rs(Tn, {
  brighter(e) {
    return e = e == null ? uo : Math.pow(uo, e), new Ke(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? yn : Math.pow(yn, e), new Ke(this.h, this.s, this.l * e, this.opacity);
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
    return new Ke(mr(this.h), Bn(this.s), Bn(this.l), co(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = co(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${mr(this.h)}, ${Bn(this.s) * 100}%, ${Bn(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function mr(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function Bn(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Wo(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const Li = (e) => () => e;
function Xc(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function Gc(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(o) {
    return Math.pow(e + o * t, n);
  };
}
function qc(e) {
  return (e = +e) == 1 ? Ls : function(t, n) {
    return n - t ? Gc(t, n, e) : Li(isNaN(t) ? n : t);
  };
}
function Ls(e, t) {
  var n = t - e;
  return n ? Xc(e, n) : Li(isNaN(e) ? t : e);
}
const fo = (function e(t) {
  var n = qc(t);
  function o(i, r) {
    var s = n((i = vi(i)).r, (r = vi(r)).r), a = n(i.g, r.g), l = n(i.b, r.b), u = Ls(i.opacity, r.opacity);
    return function(c) {
      return i.r = s(c), i.g = a(c), i.b = l(c), i.opacity = u(c), i + "";
    };
  }
  return o.gamma = e, o;
})(1);
function Zc(e, t) {
  t || (t = []);
  var n = e ? Math.min(t.length, e.length) : 0, o = t.slice(), i;
  return function(r) {
    for (i = 0; i < n; ++i)
      o[i] = e[i] * (1 - r) + t[i] * r;
    return o;
  };
}
function Kc(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function Wc(e, t) {
  var n = t ? t.length : 0, o = e ? Math.min(n, e.length) : 0, i = new Array(o), r = new Array(n), s;
  for (s = 0; s < o; ++s)
    i[s] = hn(e[s], t[s]);
  for (; s < n; ++s)
    r[s] = t[s];
  return function(a) {
    for (s = 0; s < o; ++s)
      r[s] = i[s](a);
    return r;
  };
}
function Qc(e, t) {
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
function Jc(e, t) {
  var n = {}, o = {}, i;
  (e === null || typeof e != "object") && (e = {}), (t === null || typeof t != "object") && (t = {});
  for (i in t)
    i in e ? n[i] = hn(e[i], t[i]) : o[i] = t[i];
  return function(r) {
    for (i in n)
      o[i] = n[i](r);
    return o;
  };
}
var pi = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Qo = new RegExp(pi.source, "g");
function jc(e) {
  return function() {
    return e;
  };
}
function ed(e) {
  return function(t) {
    return e(t) + "";
  };
}
function Vs(e, t) {
  var n = pi.lastIndex = Qo.lastIndex = 0, o, i, r, s = -1, a = [], l = [];
  for (e = e + "", t = t + ""; (o = pi.exec(e)) && (i = Qo.exec(t)); )
    (r = i.index) > n && (r = t.slice(n, r), a[s] ? a[s] += r : a[++s] = r), (o = o[0]) === (i = i[0]) ? a[s] ? a[s] += i : a[++s] = i : (a[++s] = null, l.push({ i: s, x: et(o, i) })), n = Qo.lastIndex;
  return n < t.length && (r = t.slice(n), a[s] ? a[s] += r : a[++s] = r), a.length < 2 ? l[0] ? ed(l[0].x) : jc(t) : (t = l.length, function(u) {
    for (var c = 0, d; c < t; ++c)
      a[(d = l[c]).i] = d.x(u);
    return a.join("");
  });
}
function hn(e, t) {
  var n = typeof t, o;
  return t == null || n === "boolean" ? Li(t) : (n === "number" ? et : n === "string" ? (o = Rt(t)) ? (t = o, fo) : Vs : t instanceof Rt ? fo : t instanceof Date ? Qc : Kc(t) ? Zc : Array.isArray(t) ? Wc : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? Jc : et)(e, t);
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
var Ln;
function td(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? gi : Hs(t.a, t.b, t.c, t.d, t.e, t.f);
}
function nd(e) {
  return e == null || (Ln || (Ln = document.createElementNS("http://www.w3.org/2000/svg", "g")), Ln.setAttribute("transform", e), !(e = Ln.transform.baseVal.consolidate())) ? gi : (e = e.matrix, Hs(e.a, e.b, e.c, e.d, e.e, e.f));
}
function Fs(e, t, n, o) {
  function i(u) {
    return u.length ? u.pop() + " " : "";
  }
  function r(u, c, d, f, v, m) {
    if (u !== d || c !== f) {
      var E = v.push("translate(", null, t, null, n);
      m.push({ i: E - 4, x: et(u, d) }, { i: E - 2, x: et(c, f) });
    } else (d || f) && v.push("translate(" + d + t + f + n);
  }
  function s(u, c, d, f) {
    u !== c ? (u - c > 180 ? c += 360 : c - u > 180 && (u += 360), f.push({ i: d.push(i(d) + "rotate(", null, o) - 2, x: et(u, c) })) : c && d.push(i(d) + "rotate(" + c + o);
  }
  function a(u, c, d, f) {
    u !== c ? f.push({ i: d.push(i(d) + "skewX(", null, o) - 2, x: et(u, c) }) : c && d.push(i(d) + "skewX(" + c + o);
  }
  function l(u, c, d, f, v, m) {
    if (u !== d || c !== f) {
      var E = v.push(i(v) + "scale(", null, ",", null, ")");
      m.push({ i: E - 4, x: et(u, d) }, { i: E - 2, x: et(c, f) });
    } else (d !== 1 || f !== 1) && v.push(i(v) + "scale(" + d + "," + f + ")");
  }
  return function(u, c) {
    var d = [], f = [];
    return u = e(u), c = e(c), r(u.translateX, u.translateY, c.translateX, c.translateY, d, f), s(u.rotate, c.rotate, d, f), a(u.skewX, c.skewX, d, f), l(u.scaleX, u.scaleY, c.scaleX, c.scaleY, d, f), u = c = null, function(v) {
      for (var m = -1, E = f.length, k; ++m < E; )
        d[(k = f[m]).i] = k.x(v);
      return d.join("");
    };
  };
}
var od = Fs(td, "px, ", "px)", "deg)"), id = Fs(nd, ", ", ")", ")"), rd = 1e-12;
function _r(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function sd(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function ad(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
const jn = (function e(t, n, o) {
  function i(r, s) {
    var a = r[0], l = r[1], u = r[2], c = s[0], d = s[1], f = s[2], v = c - a, m = d - l, E = v * v + m * m, k, x;
    if (E < rd)
      x = Math.log(f / u) / t, k = function(F) {
        return [
          a + F * v,
          l + F * m,
          u * Math.exp(t * F * x)
        ];
      };
    else {
      var O = Math.sqrt(E), y = (f * f - u * u + o * E) / (2 * u * n * O), S = (f * f - u * u - o * E) / (2 * f * n * O), L = Math.log(Math.sqrt(y * y + 1) - y), U = Math.log(Math.sqrt(S * S + 1) - S);
      x = (U - L) / t, k = function(F) {
        var X = F * x, ie = _r(L), Y = u / (n * O) * (ie * ad(t * X + L) - sd(L));
        return [
          a + Y * v,
          l + Y * m,
          u * ie / _r(t * X + L)
        ];
      };
    }
    return k.duration = x * 1e3 * t / Math.SQRT2, k;
  }
  return i.rho = function(r) {
    var s = Math.max(1e-3, +r), a = s * s, l = a * a;
    return e(s, a, l);
  }, i;
})(Math.SQRT2, 2, 4);
var Kt = 0, an = 0, nn = 0, Ys = 1e3, ho, ln, vo = 0, Bt = 0, Mo = 0, wn = typeof performance == "object" && performance.now ? performance : Date, Us = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function Vi() {
  return Bt || (Us(ld), Bt = wn.now() + Mo);
}
function ld() {
  Bt = 0;
}
function po() {
  this._call = this._time = this._next = null;
}
po.prototype = Xs.prototype = {
  constructor: po,
  restart: function(e, t, n) {
    if (typeof e != "function")
      throw new TypeError("callback is not a function");
    n = (n == null ? Vi() : +n) + (t == null ? 0 : +t), !this._next && ln !== this && (ln ? ln._next = this : ho = this, ln = this), this._call = e, this._time = n, mi();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, mi());
  }
};
function Xs(e, t, n) {
  var o = new po();
  return o.restart(e, t, n), o;
}
function ud() {
  Vi(), ++Kt;
  for (var e = ho, t; e; )
    (t = Bt - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --Kt;
}
function wr() {
  Bt = (vo = wn.now()) + Mo, Kt = an = 0;
  try {
    ud();
  } finally {
    Kt = 0, dd(), Bt = 0;
  }
}
function cd() {
  var e = wn.now(), t = e - vo;
  t > Ys && (Mo -= t, vo = e);
}
function dd() {
  for (var e, t = ho, n, o = 1 / 0; t; )
    t._call ? (o > t._time && (o = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : ho = n);
  ln = e, mi(o);
}
function mi(e) {
  if (!Kt) {
    an && (an = clearTimeout(an));
    var t = e - Bt;
    t > 24 ? (e < 1 / 0 && (an = setTimeout(wr, e - wn.now() - Mo)), nn && (nn = clearInterval(nn))) : (nn || (vo = wn.now(), nn = setInterval(cd, Ys)), Kt = 1, Us(wr));
  }
}
function br(e, t, n) {
  var o = new po();
  return t = t == null ? 0 : +t, o.restart((i) => {
    o.stop(), e(i + t);
  }, t, n), o;
}
var fd = ko("start", "end", "cancel", "interrupt"), hd = [], Gs = 0, $r = 1, yi = 2, eo = 3, Er = 4, _i = 5, to = 6;
function To(e, t, n, o, i, r) {
  var s = e.__transition;
  if (!s)
    e.__transition = {};
  else if (n in s)
    return;
  vd(e, n, {
    name: t,
    index: o,
    // For context during callback.
    group: i,
    // For context during callback.
    on: fd,
    tween: hd,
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
  if (n.state > eo)
    throw new Error("too late; already running");
  return n;
}
function Qe(e, t) {
  var n = e.__transition;
  if (!n || !(n = n[t]))
    throw new Error("transition not found");
  return n;
}
function vd(e, t, n) {
  var o = e.__transition, i;
  o[t] = n, n.timer = Xs(r, 0, n.time);
  function r(u) {
    n.state = $r, n.timer.restart(s, n.delay, n.time), n.delay <= u && s(u - n.delay);
  }
  function s(u) {
    var c, d, f, v;
    if (n.state !== $r)
      return l();
    for (c in o)
      if (v = o[c], v.name === n.name) {
        if (v.state === eo)
          return br(s);
        v.state === Er ? (v.state = to, v.timer.stop(), v.on.call("interrupt", e, e.__data__, v.index, v.group), delete o[c]) : +c < t && (v.state = to, v.timer.stop(), v.on.call("cancel", e, e.__data__, v.index, v.group), delete o[c]);
      }
    if (br(function() {
      n.state === eo && (n.state = Er, n.timer.restart(a, n.delay, n.time), a(u));
    }), n.state = yi, n.on.call("start", e, e.__data__, n.index, n.group), n.state === yi) {
      for (n.state = eo, i = new Array(f = n.tween.length), c = 0, d = -1; c < f; ++c)
        (v = n.tween[c].value.call(e, e.__data__, n.index, n.group)) && (i[++d] = v);
      i.length = d + 1;
    }
  }
  function a(u) {
    for (var c = u < n.duration ? n.ease.call(null, u / n.duration) : (n.timer.restart(l), n.state = _i, 1), d = -1, f = i.length; ++d < f; )
      i[d].call(e, c);
    n.state === _i && (n.on.call("end", e, e.__data__, n.index, n.group), l());
  }
  function l() {
    n.state = to, n.timer.stop(), delete o[t];
    for (var u in o)
      return;
    delete e.__transition;
  }
}
function no(e, t) {
  var n = e.__transition, o, i, r = !0, s;
  if (n) {
    t = t == null ? null : t + "";
    for (s in n) {
      if ((o = n[s]).name !== t) {
        r = !1;
        continue;
      }
      i = o.state > yi && o.state < _i, o.state = to, o.timer.stop(), o.on.call(i ? "interrupt" : "cancel", e, e.__data__, o.index, o.group), delete n[s];
    }
    r && delete e.__transition;
  }
}
function pd(e) {
  return this.each(function() {
    no(this, e);
  });
}
function gd(e, t) {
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
function md(e, t, n) {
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
function yd(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var o = Qe(this.node(), n).tween, i = 0, r = o.length, s; i < r; ++i)
      if ((s = o[i]).name === e)
        return s.value;
    return null;
  }
  return this.each((t == null ? gd : md)(n, e, t));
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
  return (typeof t == "number" ? et : t instanceof Rt ? fo : (n = Rt(t)) ? (t = n, fo) : Vs)(e, t);
}
function _d(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function wd(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function bd(e, t, n) {
  var o, i = n + "", r;
  return function() {
    var s = this.getAttribute(e);
    return s === i ? null : s === o ? r : r = t(o = s, n);
  };
}
function $d(e, t, n) {
  var o, i = n + "", r;
  return function() {
    var s = this.getAttributeNS(e.space, e.local);
    return s === i ? null : s === o ? r : r = t(o = s, n);
  };
}
function Ed(e, t, n) {
  var o, i, r;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttribute(e) : (s = this.getAttribute(e), l = a + "", s === l ? null : s === o && l === i ? r : (i = l, r = t(o = s, a)));
  };
}
function xd(e, t, n) {
  var o, i, r;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttributeNS(e.space, e.local) : (s = this.getAttributeNS(e.space, e.local), l = a + "", s === l ? null : s === o && l === i ? r : (i = l, r = t(o = s, a)));
  };
}
function Sd(e, t) {
  var n = Co(e), o = n === "transform" ? id : qs;
  return this.attrTween(e, typeof t == "function" ? (n.local ? xd : Ed)(n, o, Fi(this, "attr." + e, t)) : t == null ? (n.local ? wd : _d)(n) : (n.local ? $d : bd)(n, o, t));
}
function Nd(e, t) {
  return function(n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function kd(e, t) {
  return function(n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function Cd(e, t) {
  var n, o;
  function i() {
    var r = t.apply(this, arguments);
    return r !== o && (n = (o = r) && kd(e, r)), n;
  }
  return i._value = t, i;
}
function Md(e, t) {
  var n, o;
  function i() {
    var r = t.apply(this, arguments);
    return r !== o && (n = (o = r) && Nd(e, r)), n;
  }
  return i._value = t, i;
}
function Td(e, t) {
  var n = "attr." + e;
  if (arguments.length < 2)
    return (n = this.tween(n)) && n._value;
  if (t == null)
    return this.tween(n, null);
  if (typeof t != "function")
    throw new Error();
  var o = Co(e);
  return this.tween(n, (o.local ? Cd : Md)(o, t));
}
function Dd(e, t) {
  return function() {
    Hi(this, e).delay = +t.apply(this, arguments);
  };
}
function Id(e, t) {
  return t = +t, function() {
    Hi(this, e).delay = t;
  };
}
function Ad(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? Dd : Id)(t, e)) : Qe(this.node(), t).delay;
}
function Pd(e, t) {
  return function() {
    st(this, e).duration = +t.apply(this, arguments);
  };
}
function Od(e, t) {
  return t = +t, function() {
    st(this, e).duration = t;
  };
}
function zd(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? Pd : Od)(t, e)) : Qe(this.node(), t).duration;
}
function Rd(e, t) {
  if (typeof t != "function")
    throw new Error();
  return function() {
    st(this, e).ease = t;
  };
}
function Bd(e) {
  var t = this._id;
  return arguments.length ? this.each(Rd(t, e)) : Qe(this.node(), t).ease;
}
function Ld(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    if (typeof n != "function")
      throw new Error();
    st(this, e).ease = n;
  };
}
function Vd(e) {
  if (typeof e != "function")
    throw new Error();
  return this.each(Ld(this._id, e));
}
function Hd(e) {
  typeof e != "function" && (e = Ss(e));
  for (var t = this._groups, n = t.length, o = new Array(n), i = 0; i < n; ++i)
    for (var r = t[i], s = r.length, a = o[i] = [], l, u = 0; u < s; ++u)
      (l = r[u]) && e.call(l, l.__data__, u, r) && a.push(l);
  return new vt(o, this._parents, this._name, this._id);
}
function Fd(e) {
  if (e._id !== this._id)
    throw new Error();
  for (var t = this._groups, n = e._groups, o = t.length, i = n.length, r = Math.min(o, i), s = new Array(o), a = 0; a < r; ++a)
    for (var l = t[a], u = n[a], c = l.length, d = s[a] = new Array(c), f, v = 0; v < c; ++v)
      (f = l[v] || u[v]) && (d[v] = f);
  for (; a < o; ++a)
    s[a] = t[a];
  return new vt(s, this._parents, this._name, this._id);
}
function Yd(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var n = t.indexOf(".");
    return n >= 0 && (t = t.slice(0, n)), !t || t === "start";
  });
}
function Ud(e, t, n) {
  var o, i, r = Yd(t) ? Hi : st;
  return function() {
    var s = r(this, e), a = s.on;
    a !== o && (i = (o = a).copy()).on(t, n), s.on = i;
  };
}
function Xd(e, t) {
  var n = this._id;
  return arguments.length < 2 ? Qe(this.node(), n).on.on(e) : this.each(Ud(n, e, t));
}
function Gd(e) {
  return function() {
    var t = this.parentNode;
    for (var n in this.__transition)
      if (+n !== e)
        return;
    t && t.removeChild(this);
  };
}
function qd() {
  return this.on("end.remove", Gd(this._id));
}
function Zd(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = zi(e));
  for (var o = this._groups, i = o.length, r = new Array(i), s = 0; s < i; ++s)
    for (var a = o[s], l = a.length, u = r[s] = new Array(l), c, d, f = 0; f < l; ++f)
      (c = a[f]) && (d = e.call(c, c.__data__, f, a)) && ("__data__" in c && (d.__data__ = c.__data__), u[f] = d, To(u[f], t, n, f, u, Qe(c, n)));
  return new vt(r, this._parents, t, n);
}
function Kd(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = xs(e));
  for (var o = this._groups, i = o.length, r = [], s = [], a = 0; a < i; ++a)
    for (var l = o[a], u = l.length, c, d = 0; d < u; ++d)
      if (c = l[d]) {
        for (var f = e.call(c, c.__data__, d, l), v, m = Qe(c, n), E = 0, k = f.length; E < k; ++E)
          (v = f[E]) && To(v, t, n, E, f, m);
        r.push(f), s.push(c);
      }
  return new vt(r, s, t, n);
}
var Wd = Mn.prototype.constructor;
function Qd() {
  return new Wd(this._groups, this._parents);
}
function Jd(e, t) {
  var n, o, i;
  return function() {
    var r = Zt(this, e), s = (this.style.removeProperty(e), Zt(this, e));
    return r === s ? null : r === n && s === o ? i : i = t(n = r, o = s);
  };
}
function Zs(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function jd(e, t, n) {
  var o, i = n + "", r;
  return function() {
    var s = Zt(this, e);
    return s === i ? null : s === o ? r : r = t(o = s, n);
  };
}
function ef(e, t, n) {
  var o, i, r;
  return function() {
    var s = Zt(this, e), a = n(this), l = a + "";
    return a == null && (l = a = (this.style.removeProperty(e), Zt(this, e))), s === l ? null : s === o && l === i ? r : (i = l, r = t(o = s, a));
  };
}
function tf(e, t) {
  var n, o, i, r = "style." + t, s = "end." + r, a;
  return function() {
    var l = st(this, e), u = l.on, c = l.value[r] == null ? a || (a = Zs(t)) : void 0;
    (u !== n || i !== c) && (o = (n = u).copy()).on(s, i = c), l.on = o;
  };
}
function nf(e, t, n) {
  var o = (e += "") == "transform" ? od : qs;
  return t == null ? this.styleTween(e, Jd(e, o)).on("end.style." + e, Zs(e)) : typeof t == "function" ? this.styleTween(e, ef(e, o, Fi(this, "style." + e, t))).each(tf(this._id, e)) : this.styleTween(e, jd(e, o, t), n).on("end.style." + e, null);
}
function of(e, t, n) {
  return function(o) {
    this.style.setProperty(e, t.call(this, o), n);
  };
}
function rf(e, t, n) {
  var o, i;
  function r() {
    var s = t.apply(this, arguments);
    return s !== i && (o = (i = s) && of(e, s, n)), o;
  }
  return r._value = t, r;
}
function sf(e, t, n) {
  var o = "style." + (e += "");
  if (arguments.length < 2)
    return (o = this.tween(o)) && o._value;
  if (t == null)
    return this.tween(o, null);
  if (typeof t != "function")
    throw new Error();
  return this.tween(o, rf(e, t, n ?? ""));
}
function af(e) {
  return function() {
    this.textContent = e;
  };
}
function lf(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function uf(e) {
  return this.tween("text", typeof e == "function" ? lf(Fi(this, "text", e)) : af(e == null ? "" : e + ""));
}
function cf(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function df(e) {
  var t, n;
  function o() {
    var i = e.apply(this, arguments);
    return i !== n && (t = (n = i) && cf(i)), t;
  }
  return o._value = e, o;
}
function ff(e) {
  var t = "text";
  if (arguments.length < 1)
    return (t = this.tween(t)) && t._value;
  if (e == null)
    return this.tween(t, null);
  if (typeof e != "function")
    throw new Error();
  return this.tween(t, df(e));
}
function hf() {
  for (var e = this._name, t = this._id, n = Ks(), o = this._groups, i = o.length, r = 0; r < i; ++r)
    for (var s = o[r], a = s.length, l, u = 0; u < a; ++u)
      if (l = s[u]) {
        var c = Qe(l, t);
        To(l, e, n, u, s, {
          time: c.time + c.delay + c.duration,
          delay: 0,
          duration: c.duration,
          ease: c.ease
        });
      }
  return new vt(o, this._parents, e, n);
}
function vf() {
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
var pf = 0;
function vt(e, t, n, o) {
  this._groups = e, this._parents = t, this._name = n, this._id = o;
}
function Ks() {
  return ++pf;
}
var lt = Mn.prototype;
vt.prototype = {
  constructor: vt,
  select: Zd,
  selectAll: Kd,
  selectChild: lt.selectChild,
  selectChildren: lt.selectChildren,
  filter: Hd,
  merge: Fd,
  selection: Qd,
  transition: hf,
  call: lt.call,
  nodes: lt.nodes,
  node: lt.node,
  size: lt.size,
  empty: lt.empty,
  each: lt.each,
  on: Xd,
  attr: Sd,
  attrTween: Td,
  style: nf,
  styleTween: sf,
  text: uf,
  textTween: ff,
  remove: qd,
  tween: yd,
  delay: Ad,
  duration: zd,
  ease: Bd,
  easeVarying: Vd,
  end: vf,
  [Symbol.iterator]: lt[Symbol.iterator]
};
function gf(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var mf = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: gf
};
function yf(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return n;
}
function _f(e) {
  var t, n;
  e instanceof vt ? (t = e._id, e = e._name) : (t = Ks(), (n = mf).time = Vi(), e = e == null ? null : e + "");
  for (var o = this._groups, i = o.length, r = 0; r < i; ++r)
    for (var s = o[r], a = s.length, l, u = 0; u < a; ++u)
      (l = s[u]) && To(l, e, t, u, s, n || yf(l, t));
  return new vt(o, this._parents, e, t);
}
Mn.prototype.interrupt = pd;
Mn.prototype.transition = _f;
const Vn = (e) => () => e;
function wf(e, {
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
var Wt = new dt(1, 0, 0);
dt.prototype;
function Jo(e) {
  e.stopImmediatePropagation();
}
function on(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function bf(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function $f() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function xr() {
  return this.__zoom || Wt;
}
function Ef(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function xf() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function Sf(e, t, n) {
  var o = e.invertX(t[0][0]) - n[0][0], i = e.invertX(t[1][0]) - n[1][0], r = e.invertY(t[0][1]) - n[0][1], s = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    i > o ? (o + i) / 2 : Math.min(0, o) || Math.max(0, i),
    s > r ? (r + s) / 2 : Math.min(0, r) || Math.max(0, s)
  );
}
function Nf() {
  var e = bf, t = $f, n = Sf, o = Ef, i = xf, r = [0, 1 / 0], s = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], a = 250, l = jn, u = ko("start", "zoom", "end"), c, d, f, v = 500, m = 150, E = 0, k = 10;
  function x(h) {
    h.property("__zoom", xr).on("wheel.zoom", X, { passive: !1 }).on("mousedown.zoom", ie).on("dblclick.zoom", Y).filter(i).on("touchstart.zoom", G).on("touchmove.zoom", T).on("touchend.zoom touchcancel.zoom", oe).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  x.transform = function(h, C, p, P) {
    var M = h.selection ? h.selection() : h;
    M.property("__zoom", xr), h !== M ? L(h, C, p, P) : M.interrupt().each(function() {
      U(this, arguments).event(P).start().zoom(null, typeof C == "function" ? C.apply(this, arguments) : C).end();
    });
  }, x.scaleBy = function(h, C, p, P) {
    x.scaleTo(h, function() {
      var M = this.__zoom.k, z = typeof C == "function" ? C.apply(this, arguments) : C;
      return M * z;
    }, p, P);
  }, x.scaleTo = function(h, C, p, P) {
    x.transform(h, function() {
      var M = t.apply(this, arguments), z = this.__zoom, A = p == null ? S(M) : typeof p == "function" ? p.apply(this, arguments) : p, R = z.invert(A), Z = typeof C == "function" ? C.apply(this, arguments) : C;
      return n(y(O(z, Z), A, R), M, s);
    }, p, P);
  }, x.translateBy = function(h, C, p, P) {
    x.transform(h, function() {
      return n(this.__zoom.translate(
        typeof C == "function" ? C.apply(this, arguments) : C,
        typeof p == "function" ? p.apply(this, arguments) : p
      ), t.apply(this, arguments), s);
    }, null, P);
  }, x.translateTo = function(h, C, p, P, M) {
    x.transform(h, function() {
      var z = t.apply(this, arguments), A = this.__zoom, R = P == null ? S(z) : typeof P == "function" ? P.apply(this, arguments) : P;
      return n(Wt.translate(R[0], R[1]).scale(A.k).translate(
        typeof C == "function" ? -C.apply(this, arguments) : -C,
        typeof p == "function" ? -p.apply(this, arguments) : -p
      ), z, s);
    }, P, M);
  };
  function O(h, C) {
    return C = Math.max(r[0], Math.min(r[1], C)), C === h.k ? h : new dt(C, h.x, h.y);
  }
  function y(h, C, p) {
    var P = C[0] - p[0] * h.k, M = C[1] - p[1] * h.k;
    return P === h.x && M === h.y ? h : new dt(h.k, P, M);
  }
  function S(h) {
    return [(+h[0][0] + +h[1][0]) / 2, (+h[0][1] + +h[1][1]) / 2];
  }
  function L(h, C, p, P) {
    h.on("start.zoom", function() {
      U(this, arguments).event(P).start();
    }).on("interrupt.zoom end.zoom", function() {
      U(this, arguments).event(P).end();
    }).tween("zoom", function() {
      var M = this, z = arguments, A = U(M, z).event(P), R = t.apply(M, z), Z = p == null ? S(R) : typeof p == "function" ? p.apply(M, z) : p, j = Math.max(R[1][0] - R[0][0], R[1][1] - R[0][1]), se = M.__zoom, q = typeof C == "function" ? C.apply(M, z) : C, W = l(se.invert(Z).concat(j / se.k), q.invert(Z).concat(j / q.k));
      return function(J) {
        if (J === 1)
          J = q;
        else {
          var ce = W(J), _e = j / ce[2];
          J = new dt(_e, Z[0] - ce[0] * _e, Z[1] - ce[1] * _e);
        }
        A.zoom(null, J);
      };
    });
  }
  function U(h, C, p) {
    return !p && h.__zooming || new F(h, C);
  }
  function F(h, C) {
    this.that = h, this.args = C, this.active = 0, this.sourceEvent = null, this.extent = t.apply(h, C), this.taps = 0;
  }
  F.prototype = {
    event: function(h) {
      return h && (this.sourceEvent = h), this;
    },
    start: function() {
      return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
    },
    zoom: function(h, C) {
      return this.mouse && h !== "mouse" && (this.mouse[1] = C.invert(this.mouse[0])), this.touch0 && h !== "touch" && (this.touch0[1] = C.invert(this.touch0[0])), this.touch1 && h !== "touch" && (this.touch1[1] = C.invert(this.touch1[0])), this.that.__zoom = C, this.emit("zoom"), this;
    },
    end: function() {
      return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
    },
    emit: function(h) {
      var C = Ze(this.that).datum();
      u.call(
        h,
        this.that,
        new wf(h, {
          sourceEvent: this.sourceEvent,
          target: x,
          transform: this.that.__zoom,
          dispatch: u
        }),
        C
      );
    }
  };
  function X(h, ...C) {
    if (!e.apply(this, arguments))
      return;
    var p = U(this, C).event(h), P = this.__zoom, M = Math.max(r[0], Math.min(r[1], P.k * Math.pow(2, o.apply(this, arguments)))), z = je(h);
    if (p.wheel)
      (p.mouse[0][0] !== z[0] || p.mouse[0][1] !== z[1]) && (p.mouse[1] = P.invert(p.mouse[0] = z)), clearTimeout(p.wheel);
    else {
      if (P.k === M)
        return;
      p.mouse = [z, P.invert(z)], no(this), p.start();
    }
    on(h), p.wheel = setTimeout(A, m), p.zoom("mouse", n(y(O(P, M), p.mouse[0], p.mouse[1]), p.extent, s));
    function A() {
      p.wheel = null, p.end();
    }
  }
  function ie(h, ...C) {
    if (f || !e.apply(this, arguments))
      return;
    var p = h.currentTarget, P = U(this, C, !0).event(h), M = Ze(h.view).on("mousemove.zoom", Z, !0).on("mouseup.zoom", j, !0), z = je(h, p), A = h.clientX, R = h.clientY;
    Os(h.view), Jo(h), P.mouse = [z, this.__zoom.invert(z)], no(this), P.start();
    function Z(se) {
      if (on(se), !P.moved) {
        var q = se.clientX - A, W = se.clientY - R;
        P.moved = q * q + W * W > E;
      }
      P.event(se).zoom("mouse", n(y(P.that.__zoom, P.mouse[0] = je(se, p), P.mouse[1]), P.extent, s));
    }
    function j(se) {
      M.on("mousemove.zoom mouseup.zoom", null), zs(se.view, P.moved), on(se), P.event(se).end();
    }
  }
  function Y(h, ...C) {
    if (e.apply(this, arguments)) {
      var p = this.__zoom, P = je(h.changedTouches ? h.changedTouches[0] : h, this), M = p.invert(P), z = p.k * (h.shiftKey ? 0.5 : 2), A = n(y(O(p, z), P, M), t.apply(this, C), s);
      on(h), a > 0 ? Ze(this).transition().duration(a).call(L, A, P, h) : Ze(this).call(x.transform, A, P, h);
    }
  }
  function G(h, ...C) {
    if (e.apply(this, arguments)) {
      var p = h.touches, P = p.length, M = U(this, C, h.changedTouches.length === P).event(h), z, A, R, Z;
      for (Jo(h), A = 0; A < P; ++A)
        R = p[A], Z = je(R, this), Z = [Z, this.__zoom.invert(Z), R.identifier], M.touch0 ? !M.touch1 && M.touch0[2] !== Z[2] && (M.touch1 = Z, M.taps = 0) : (M.touch0 = Z, z = !0, M.taps = 1 + !!c);
      c && (c = clearTimeout(c)), z && (M.taps < 2 && (d = Z[0], c = setTimeout(function() {
        c = null;
      }, v)), no(this), M.start());
    }
  }
  function T(h, ...C) {
    if (this.__zooming) {
      var p = U(this, C).event(h), P = h.changedTouches, M = P.length, z, A, R, Z;
      for (on(h), z = 0; z < M; ++z)
        A = P[z], R = je(A, this), p.touch0 && p.touch0[2] === A.identifier ? p.touch0[0] = R : p.touch1 && p.touch1[2] === A.identifier && (p.touch1[0] = R);
      if (A = p.that.__zoom, p.touch1) {
        var j = p.touch0[0], se = p.touch0[1], q = p.touch1[0], W = p.touch1[1], J = (J = q[0] - j[0]) * J + (J = q[1] - j[1]) * J, ce = (ce = W[0] - se[0]) * ce + (ce = W[1] - se[1]) * ce;
        A = O(A, Math.sqrt(J / ce)), R = [(j[0] + q[0]) / 2, (j[1] + q[1]) / 2], Z = [(se[0] + W[0]) / 2, (se[1] + W[1]) / 2];
      } else if (p.touch0)
        R = p.touch0[0], Z = p.touch0[1];
      else
        return;
      p.zoom("touch", n(y(A, R, Z), p.extent, s));
    }
  }
  function oe(h, ...C) {
    if (this.__zooming) {
      var p = U(this, C).event(h), P = h.changedTouches, M = P.length, z, A;
      for (Jo(h), f && clearTimeout(f), f = setTimeout(function() {
        f = null;
      }, v), z = 0; z < M; ++z)
        A = P[z], p.touch0 && p.touch0[2] === A.identifier ? delete p.touch0 : p.touch1 && p.touch1[2] === A.identifier && delete p.touch1;
      if (p.touch1 && !p.touch0 && (p.touch0 = p.touch1, delete p.touch1), p.touch0)
        p.touch0[1] = this.__zoom.invert(p.touch0[0]);
      else if (p.end(), p.taps === 2 && (A = je(A, this), Math.hypot(d[0] - A[0], d[1] - A[1]) < k)) {
        var R = Ze(this).on("dblclick.zoom");
        R && R.apply(this, arguments);
      }
    }
  }
  return x.wheelDelta = function(h) {
    return arguments.length ? (o = typeof h == "function" ? h : Vn(+h), x) : o;
  }, x.filter = function(h) {
    return arguments.length ? (e = typeof h == "function" ? h : Vn(!!h), x) : e;
  }, x.touchable = function(h) {
    return arguments.length ? (i = typeof h == "function" ? h : Vn(!!h), x) : i;
  }, x.extent = function(h) {
    return arguments.length ? (t = typeof h == "function" ? h : Vn([[+h[0][0], +h[0][1]], [+h[1][0], +h[1][1]]]), x) : t;
  }, x.scaleExtent = function(h) {
    return arguments.length ? (r[0] = +h[0], r[1] = +h[1], x) : [r[0], r[1]];
  }, x.translateExtent = function(h) {
    return arguments.length ? (s[0][0] = +h[0][0], s[1][0] = +h[1][0], s[0][1] = +h[0][1], s[1][1] = +h[1][1], x) : [[s[0][0], s[0][1]], [s[1][0], s[1][1]]];
  }, x.constrain = function(h) {
    return arguments.length ? (n = h, x) : n;
  }, x.duration = function(h) {
    return arguments.length ? (a = +h, x) : a;
  }, x.interpolate = function(h) {
    return arguments.length ? (l = h, x) : l;
  }, x.on = function() {
    var h = u.on.apply(u, arguments);
    return h === u ? x : h;
  }, x.clickDistance = function(h) {
    return arguments.length ? (E = (h = +h) * h, x) : Math.sqrt(E);
  }, x.tapDistance = function(h) {
    return arguments.length ? (k = +h, x) : k;
  }, x;
}
var ae = /* @__PURE__ */ ((e) => (e.Left = "left", e.Top = "top", e.Right = "right", e.Bottom = "bottom", e))(ae || {}), Yi = /* @__PURE__ */ ((e) => (e.Partial = "partial", e.Full = "full", e))(Yi || {}), kt = /* @__PURE__ */ ((e) => (e.Bezier = "default", e.SimpleBezier = "simple-bezier", e.Straight = "straight", e.Step = "step", e.SmoothStep = "smoothstep", e))(kt || {}), Et = /* @__PURE__ */ ((e) => (e.Strict = "strict", e.Loose = "loose", e))(Et || {}), go = /* @__PURE__ */ ((e) => (e.Arrow = "arrow", e.ArrowClosed = "arrowclosed", e))(go || {}), vn = /* @__PURE__ */ ((e) => (e.Free = "free", e.Vertical = "vertical", e.Horizontal = "horizontal", e))(vn || {}), Ws = /* @__PURE__ */ ((e) => (e.TopLeft = "top-left", e.TopCenter = "top-center", e.TopRight = "top-right", e.BottomLeft = "bottom-left", e.BottomCenter = "bottom-center", e.BottomRight = "bottom-right", e))(Ws || {});
const kf = ["INPUT", "SELECT", "TEXTAREA"], Cf = typeof document < "u" ? document : null;
function wi(e) {
  var t, n;
  const o = ((n = (t = e.composedPath) == null ? void 0 : t.call(e)) == null ? void 0 : n[0]) || e.target, i = typeof o?.hasAttribute == "function" ? o.hasAttribute("contenteditable") : !1, r = typeof o?.closest == "function" ? o.closest(".nokey") : null;
  return kf.includes(o?.nodeName) || i || !!r;
}
function Mf(e) {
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
function Tf(e, t) {
  return (n) => {
    if (!n.code && !n.key)
      return !1;
    const o = Df(n.code, e);
    return Array.isArray(e) ? e.some((i) => Sr(n[o], i, t, n.type === "keyup")) : Sr(n[o], e, t, n.type === "keyup");
  };
}
function Df(e, t) {
  return t.includes(e) ? "code" : "key";
}
function pn(e, t) {
  const n = ue(() => we(t?.target) ?? Cf), o = $t(we(e) === !0);
  let i = !1;
  const r = /* @__PURE__ */ new Set();
  let s = l(we(e));
  ke(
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
      const f = we(t?.actInsideInputWithModifier) ?? !0, v = we(t?.preventDefault) ?? !1;
      if (i = Mf(u), (!i || i && !f) && wi(u))
        return;
      const E = ((d = (c = u.composedPath) == null ? void 0 : c.call(u)) == null ? void 0 : d[0]) || u.target, k = E?.nodeName === "BUTTON" || E?.nodeName === "A";
      !v && (i || !k) && u.preventDefault(), o.value = !0;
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
    return u === null ? (a(), () => !1) : typeof u == "boolean" ? (a(), o.value = u, () => !1) : Array.isArray(u) || typeof u == "string" ? Tf(u, r) : u;
  }
  return o;
}
const Qs = "vue-flow__node-desc", Js = "vue-flow__edge-desc", If = "vue-flow__aria-live", js = ["Enter", " ", "Escape"], Gt = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 }
};
function mo(e) {
  return {
    ...e.computedPosition || { x: 0, y: 0 },
    width: e.dimensions.width || 0,
    height: e.dimensions.height || 0
  };
}
function yo(e, t) {
  const n = Math.max(0, Math.min(e.x + e.width, t.x + t.width) - Math.max(e.x, t.x)), o = Math.max(0, Math.min(e.y + e.height, t.y + t.height) - Math.max(e.y, t.y));
  return Math.ceil(n * o);
}
function Do(e) {
  return {
    width: e.offsetWidth,
    height: e.offsetHeight
  };
}
function Lt(e, t = 0, n = 1) {
  return Math.min(Math.max(e, t), n);
}
function ea(e, t) {
  return {
    x: Lt(e.x, t[0][0], t[1][0]),
    y: Lt(e.y, t[0][1], t[1][1])
  };
}
function Nr(e) {
  const t = e.getRootNode();
  return "elementFromPoint" in t ? t : window.document;
}
function xt(e) {
  return e && typeof e == "object" && "id" in e && "source" in e && "target" in e;
}
function Pt(e) {
  return e && typeof e == "object" && "id" in e && "position" in e && !xt(e);
}
function un(e) {
  return Pt(e) && "computedPosition" in e;
}
function Hn(e) {
  return !Number.isNaN(e) && Number.isFinite(e);
}
function Af(e) {
  return Hn(e.width) && Hn(e.height) && Hn(e.x) && Hn(e.y);
}
function Pf(e, t, n) {
  const o = {
    id: e.id.toString(),
    type: e.type ?? "default",
    dimensions: fn({
      width: 0,
      height: 0
    }),
    computedPosition: fn({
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
    data: Ie(e.data) ? e.data : {},
    events: fn(Ie(e.events) ? e.events : {})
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
    data: Ie(e.data) ? e.data : {},
    events: fn(Ie(e.events) ? e.events : {}),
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
function Of(...e) {
  if (e.length === 3) {
    const [r, s, a] = e;
    return na(r, s, a, "target");
  }
  const [t, n] = e, o = typeof t == "string" ? t : t.id;
  return n.filter((r) => xt(r) && r.source === o).map((r) => n.find((s) => Pt(s) && s.id === r.target));
}
function zf(...e) {
  if (e.length === 3) {
    const [r, s, a] = e;
    return na(r, s, a, "source");
  }
  const [t, n] = e, o = typeof t == "string" ? t : t.id;
  return n.filter((r) => xt(r) && r.target === o).map((r) => n.find((s) => Pt(s) && s.id === r.source));
}
function oa({ source: e, sourceHandle: t, target: n, targetHandle: o }) {
  return `vueflow__edge-${e}${t ?? ""}-${n}${o ?? ""}`;
}
function Rf(e, t) {
  return t.some(
    (n) => xt(n) && n.source === e.source && n.target === e.target && (n.sourceHandle === e.sourceHandle || !n.sourceHandle && !e.sourceHandle) && (n.targetHandle === e.targetHandle || !n.targetHandle && !e.targetHandle)
  );
}
function bn({ x: e, y: t }, { x: n, y: o, zoom: i }) {
  return {
    x: e * i + n,
    y: t * i + o
  };
}
function $n({ x: e, y: t }, { x: n, y: o, zoom: i }, r = !1, s = [1, 1]) {
  const a = {
    x: (e - n) / i,
    y: (t - o) / i
  };
  return r ? Io(a, s) : a;
}
function ia(e, t) {
  return {
    x: Math.min(e.x, t.x),
    y: Math.min(e.y, t.y),
    x2: Math.max(e.x2, t.x2),
    y2: Math.max(e.y2, t.y2)
  };
}
function _o({ x: e, y: t, width: n, height: o }) {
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
function Bf(e, t) {
  return ra(ia(_o(e), _o(t)));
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
      _o({
        ...o.computedPosition,
        ...o.dimensions
      })
    );
  }
  return ra(t);
}
function sa(e, t, n = { x: 0, y: 0, zoom: 1 }, o = !1, i = !1) {
  const r = {
    ...$n(t, n),
    width: t.width / n.zoom,
    height: t.height / n.zoom
  }, s = [];
  for (const a of e) {
    const { dimensions: l, selectable: u = !0, hidden: c = !1 } = a, d = l.width ?? a.width ?? null, f = l.height ?? a.height ?? null;
    if (i && !u || c)
      continue;
    const v = yo(r, mo(a)), m = d === null || f === null, E = o && v > 0, k = (d ?? 0) * (f ?? 0);
    (m || E || v >= k || a.dragging) && s.push(a);
  }
  return s;
}
function Ct(e, t) {
  const n = /* @__PURE__ */ new Set();
  if (typeof e == "string")
    n.add(e);
  else if (e.length >= 1)
    for (const o of e)
      n.add(o.id);
  return t.filter((o) => n.has(o.source) || n.has(o.target));
}
function Yt(e, t) {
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
  return Dn(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`), 0;
}
function Lf(e, t, n) {
  if (typeof e == "string" || typeof e == "number") {
    const o = Yt(e, n), i = Yt(e, t);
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
    const o = Yt(e.top ?? e.y ?? 0, n), i = Yt(e.bottom ?? e.y ?? 0, n), r = Yt(e.left ?? e.x ?? 0, t), s = Yt(e.right ?? e.x ?? 0, t);
    return { top: o, right: s, bottom: i, left: r, x: r + s, y: o + i };
  }
  return { top: 0, right: 0, bottom: 0, left: 0, x: 0, y: 0 };
}
function Vf(e, t, n, o, i, r) {
  const { x: s, y: a } = bn(e, { x: t, y: n, zoom: o }), { x: l, y: u } = bn(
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
function kr(e, t, n, o, i, r = 0.1) {
  const s = Lf(r, t, n), a = (t - s.x) / e.width, l = (n - s.y) / e.height, u = Math.min(a, l), c = Lt(u, o, i), d = e.x + e.width / 2, f = e.y + e.height / 2, v = t / 2 - d * c, m = n / 2 - f * c, E = Vf(e, v, m, c, t, n), k = {
    left: Math.min(E.left - s.left, 0),
    top: Math.min(E.top - s.top, 0),
    right: Math.min(E.right - s.right, 0),
    bottom: Math.min(E.bottom - s.bottom, 0)
  };
  return {
    x: v - k.left + k.right,
    y: m - k.top + k.bottom,
    zoom: c
  };
}
function Hf(e, t) {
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
function En(e, t) {
  return typeof e > "u" ? "" : typeof e == "string" ? e : `${t ? `${t}__` : ""}${Object.keys(e).sort().map((o) => `${o}=${e[o]}`).join("&")}`;
}
function bi(e) {
  const t = e.ctrlKey && xn() ? 10 : 1;
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * t;
}
function Cr(e, t, n) {
  return e < t ? Lt(Math.abs(e - t), 1, t) / t : e > n ? -Lt(Math.abs(e - n), 1, t) / t : 0;
}
function la(e, t, n = 15, o = 40) {
  const i = Cr(e.x, o, t.width - o) * n, r = Cr(e.y, o, t.height - o) * n;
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
            if (un(s) && (typeof a.position < "u" && (s.position = a.position), typeof a.dragging < "u" && (s.dragging = a.dragging), s.expandParent && s.parentNode)) {
              const l = t[r.indexOf(s.parentNode)];
              l && un(l) && jo(s, l);
            }
            break;
          case "dimensions":
            if (un(s) && (typeof a.dimensions < "u" && (s.dimensions = a.dimensions), typeof a.updateStyle < "u" && a.updateStyle && (s.style = {
              ...s.style || {},
              width: `${(n = a.dimensions) == null ? void 0 : n.width}px`,
              height: `${(o = a.dimensions) == null ? void 0 : o.height}px`
            }), typeof a.resizing < "u" && (s.resizing = a.resizing), s.expandParent && s.parentNode)) {
              const l = t[r.indexOf(s.parentNode)];
              l && un(l) && (!!l.dimensions.width && !!l.dimensions.height ? jo(s, l) : Ue(() => {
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
function Dr(e) {
  return {
    id: e,
    type: "remove"
  };
}
function Ir(e, t, n, o, i) {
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
  const i = () => t.size > 0 || o(), r = (f) => {
    n = f;
  }, s = () => {
    n = Ar;
  }, a = (f) => {
    o = f;
  }, l = () => {
    o = () => !1;
  }, u = (f) => {
    t.delete(f);
  };
  return {
    on: (f) => {
      t.add(f);
      const v = () => u(f);
      return gn(v), { off: v };
    },
    off: u,
    trigger: (f) => {
      const v = [n];
      return i() ? v.push(...t) : e && v.push(e), Promise.allSettled(v.map((m) => m(f)));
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
function Ff(e, t, n, o) {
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
function Yf(e, t, n) {
  const [o, i, r, s] = typeof e != "string" ? ua(e.padding) : [0, 0, 0, 0];
  return n && typeof n.computedPosition.x < "u" && typeof n.computedPosition.y < "u" && typeof n.dimensions.width < "u" && typeof n.dimensions.height < "u" ? [
    [n.computedPosition.x + s, n.computedPosition.y + o],
    [
      n.computedPosition.x + n.dimensions.width - i,
      n.computedPosition.y + n.dimensions.height - r
    ]
  ] : !1;
}
function Uf(e, t, n, o) {
  let i = e.extent || n;
  if ((i === "parent" || !Array.isArray(i) && i?.range === "parent") && !e.expandParent)
    if (e.parentNode && o && e.dimensions.width && e.dimensions.height) {
      const r = Yf(i, e, o);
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
function Xf({ width: e, height: t }, n) {
  return [n[0], [n[1][0] - (e || 0), n[1][1] - (t || 0)]];
}
function Xi(e, t, n, o, i) {
  const r = Xf(e.dimensions, Uf(e, n, o, i)), s = ea(t, r);
  return {
    position: {
      x: s.x - (i?.computedPosition.x || 0),
      y: s.y - (i?.computedPosition.y || 0)
    },
    computedPosition: s
  };
}
function Qt(e, t, n = ae.Left, o = !1) {
  const i = (t?.x ?? 0) + e.computedPosition.x, r = (t?.y ?? 0) + e.computedPosition.y, { width: s, height: a } = t ?? Kf(e);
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
function Gf({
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
  const c = _o({
    x: (0 - l.x) / l.zoom,
    y: (0 - l.y) / l.zoom,
    width: s / l.zoom,
    height: a / l.zoom
  }), d = Math.max(0, Math.min(c.x2, u.x2) - Math.max(c.x, u.x)), f = Math.max(0, Math.min(c.y2, u.y2) - Math.max(c.y, u.y));
  return Math.ceil(d * f) > 0;
}
function qf(e, t, n = !1) {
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
function Zf(e) {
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
const xn = () => {
  var e;
  return typeof navigator < "u" && ((e = navigator?.userAgent) == null ? void 0 : e.indexOf("Mac")) >= 0;
};
function Kf(e) {
  var t, n;
  return {
    width: ((t = e.dimensions) == null ? void 0 : t.width) ?? e.width ?? 0,
    height: ((n = e.dimensions) == null ? void 0 : n.height) ?? e.height ?? 0
  };
}
function Io(e, t = [1, 1]) {
  return {
    x: t[0] * Math.round(e.x / t[0]),
    y: t[1] * Math.round(e.y / t[1])
  };
}
const Wf = () => !0;
function ti(e) {
  e?.classList.remove("valid", "connecting", "vue-flow__handle-valid", "vue-flow__handle-connecting");
}
function Qf(e, t, n) {
  const o = [], i = {
    x: e.x - n,
    y: e.y - n,
    width: n * 2,
    height: n * 2
  };
  for (const r of t.values())
    yo(i, mo(r)) > 0 && o.push(r);
  return o;
}
const Jf = 250;
function jf(e, t, n, o) {
  var i, r;
  let s = [], a = Number.POSITIVE_INFINITY;
  const l = Qf(e, n, t + Jf);
  for (const u of l) {
    const c = [...((i = u.handleBounds) == null ? void 0 : i.source) ?? [], ...((r = u.handleBounds) == null ? void 0 : r.target) ?? []];
    for (const d of c) {
      if (o.nodeId === d.nodeId && o.type === d.type && o.id === d.id)
        continue;
      const { x: f, y: v } = Qt(u, d, d.position, !0), m = Math.sqrt((f - e.x) ** 2 + (v - e.y) ** 2);
      m > t || (m < a ? (s = [{ ...d, x: f, y: v }], a = m) : m === a && s.push({ ...d, x: f, y: v }));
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
  isValidConnection: u = Wf
}, c, d, f, v) {
  const m = r === "target", E = t ? s.querySelector(`.${a}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`) : null, { x: k, y: x } = tt(e), O = s.elementFromPoint(k, x), y = O?.classList.contains(`${a}-flow__handle`) ? O : E, S = {
    handleDomNode: y,
    isValid: !1,
    connection: null,
    toHandle: null
  };
  if (y) {
    const L = ca(void 0, y), U = y.getAttribute("data-nodeid"), F = y.getAttribute("data-handleid"), X = y.classList.contains("connectable"), ie = y.classList.contains("connectableend");
    if (!U || !L)
      return S;
    const Y = {
      source: m ? U : o,
      sourceHandle: m ? F : i,
      target: m ? o : U,
      targetHandle: m ? i : F
    };
    S.connection = Y;
    const T = X && ie && (n === Et.Strict ? m && L === "source" || !m && L === "target" : U !== o || F !== i);
    S.isValid = T && u(Y, {
      nodes: d,
      edges: c,
      sourceNode: f(Y.source),
      targetNode: f(Y.target)
    }), S.toHandle = da(U, L, F, v, n, !0);
  }
  return S;
}
function ca(e, t) {
  return e || (t?.classList.contains("target") ? "target" : t?.classList.contains("source") ? "source" : null);
}
function eh(e, t) {
  let n = null;
  return t ? n = "valid" : e && !t && (n = "invalid"), n;
}
function th(e, t) {
  let n = null;
  return t ? n = !0 : e && !t && (n = !1), n;
}
function da(e, t, n, o, i, r = !1) {
  var s, a, l;
  const u = o.get(e);
  if (!u)
    return null;
  const c = i === Et.Strict ? (s = u.handleBounds) == null ? void 0 : s[t] : [...((a = u.handleBounds) == null ? void 0 : a.source) ?? [], ...((l = u.handleBounds) == null ? void 0 : l.target) ?? []], d = (n ? c?.find((f) => f.id === n) : c?.[0]) ?? null;
  return d && r ? { ...d, ...Qt(u, d, d.position, !0) } : d;
}
const $i = {
  [ae.Left]: ae.Right,
  [ae.Right]: ae.Left,
  [ae.Top]: ae.Bottom,
  [ae.Bottom]: ae.Top
}, nh = ["production", "prod"];
function Dn(e, ...t) {
  fa() && console.warn(`[Vue Flow]: ${e}`, ...t);
}
function fa() {
  return !nh.includes("production");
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
      ...Do(s)
    };
  }) : null;
}
function Ei(e, t, n, o, i, r = !1, s) {
  i.value = !1, e.selected ? (r || e.selected && t) && (o([e]), Ue(() => {
    s.blur();
  })) : n([e]);
}
function Ie(e) {
  return typeof V(e) < "u";
}
function oh(e, t, n, o) {
  if (!e || !e.source || !e.target)
    return n(new ze(Pe.EDGE_INVALID, e?.id ?? "[ID UNKNOWN]")), !1;
  let i;
  return xt(e) ? i = e : i = {
    ...e,
    id: oa(e)
  }, i = ta(i, void 0, o), Rf(i, t) ? !1 : i;
}
function ih(e, t, n, o, i) {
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
    if (!Pt(s)) {
      n(
        new ze(Pe.NODE_INVALID, s?.id) || `[ID UNKNOWN|INDEX ${r}]`
      );
      continue;
    }
    const a = Pf(s, t(s.id), s.parentNode);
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
    const c = xt(u) ? u : oh(u, a, i, r);
    if (!c)
      continue;
    const d = n(c.source), f = n(c.target);
    if (!d || !f) {
      i(new ze(Pe.EDGE_SOURCE_TARGET_MISSING, c.id, c.source, c.target));
      continue;
    }
    if (!d) {
      i(new ze(Pe.EDGE_SOURCE_MISSING, c.id, c.source));
      continue;
    }
    if (!f) {
      i(new ze(Pe.EDGE_TARGET_MISSING, c.id, c.target));
      continue;
    }
    if (t && !t(c, {
      edges: a,
      nodes: s,
      sourceNode: d,
      targetNode: f
    })) {
      i(new ze(Pe.EDGE_INVALID, c.id));
      continue;
    }
    const v = o(c.id);
    l.push({
      ...ta(c, v, r),
      sourceNode: d,
      targetNode: f
    });
  }
  return l;
}
const Fr = Symbol("vueFlow"), ha = Symbol("nodeId"), va = Symbol("nodeRef"), rh = Symbol("edgeId"), sh = Symbol("edgeRef"), Ao = Symbol("slots");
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
    panBy: f,
    findNode: v,
    multiSelectionActive: m,
    nodesSelectionActive: E,
    selectNodesOnDrag: k,
    removeSelectedElements: x,
    addSelectedNodes: O,
    updateNodePositions: y,
    emits: S
  } = Ce(), { onStart: L, onDrag: U, onStop: F, onClick: X, el: ie, disabled: Y, id: G, selectable: T, dragHandle: oe } = e, h = $t(!1);
  let C = [], p, P = null, M = { x: void 0, y: void 0 }, z = { x: 0, y: 0 }, A = null, R = !1, Z = !1, j = 0, se = !1;
  const q = uh(), W = ({ x: de, y: fe }) => {
    M = { x: de, y: fe };
    let _ = !1;
    if (C = C.map((g) => {
      const $ = { x: de - g.distance.x, y: fe - g.distance.y }, { computedPosition: I } = Xi(
        g,
        n.value ? Io($, o.value) : $,
        S.error,
        s.value,
        g.parentNode ? v(g.parentNode) : void 0
      );
      return _ = _ || g.position.x !== I.x || g.position.y !== I.y, g.position = I, g;
    }), Z = Z || _, !!_ && (y(C, !0, !0), h.value = !0, A)) {
      const [g, $] = ei({
        id: G,
        dragItems: C,
        findNode: v
      });
      U({ event: A, node: g, nodes: $ });
    }
  }, J = () => {
    if (!P)
      return;
    const [de, fe] = la(z, P, c.value);
    if (de !== 0 || fe !== 0) {
      const _ = {
        x: (M.x ?? 0) - de / l.value.zoom,
        y: (M.y ?? 0) - fe / l.value.zoom
      };
      f({ x: de, y: fe }) && W(_);
    }
    j = requestAnimationFrame(J);
  }, ce = (de, fe) => {
    R = !0;
    const _ = v(G);
    !k.value && !m.value && _ && (_.selected || x()), _ && we(T) && k.value && Ei(
      _,
      m.value,
      O,
      x,
      E,
      !1,
      fe
    );
    const g = q(de.sourceEvent);
    if (M = g, C = Ff(r.value, d.value, g, G), C.length) {
      const [$, I] = ei({
        id: G,
        dragItems: C,
        findNode: v
      });
      L({ event: de.sourceEvent, node: $, nodes: I });
    }
  }, _e = (de, fe) => {
    var _;
    de.sourceEvent.type === "touchmove" && de.sourceEvent.touches.length > 1 || (Z = !1, a.value === 0 && ce(de, fe), M = q(de.sourceEvent), P = ((_ = t.value) == null ? void 0 : _.getBoundingClientRect()) || null, z = tt(de.sourceEvent, P));
  }, ge = (de, fe) => {
    const _ = q(de.sourceEvent);
    if (!se && R && u.value && (se = !0, J()), !R) {
      const g = _.xSnapped - (M.x ?? 0), $ = _.ySnapped - (M.y ?? 0);
      Math.sqrt(g * g + $ * $) > a.value && ce(de, fe);
    }
    (M.x !== _.xSnapped || M.y !== _.ySnapped) && C.length && R && (A = de.sourceEvent, z = tt(de.sourceEvent, P), W(_));
  }, be = (de) => {
    let fe = !1;
    if (!R && !h.value && !m.value) {
      const _ = de.sourceEvent, g = q(_), $ = g.xSnapped - (M.x ?? 0), I = g.ySnapped - (M.y ?? 0), D = Math.sqrt($ * $ + I * I);
      D !== 0 && D <= a.value && (X?.(_), fe = !0);
    }
    if (C.length && !fe) {
      Z && (y(C, !1, !1), Z = !1);
      const [_, g] = ei({
        id: G,
        dragItems: C,
        findNode: v
      });
      F({ event: de.sourceEvent, node: _, nodes: g });
    }
    C = [], h.value = !1, se = !1, R = !1, M = { x: void 0, y: void 0 }, cancelAnimationFrame(j);
  };
  return ke([() => we(Y), ie], ([de, fe], _, g) => {
    if (fe) {
      const $ = Ze(fe);
      de || (p = Ic().on("start", (I) => _e(I, fe)).on("drag", (I) => ge(I, fe)).on("end", (I) => be(I)).filter((I) => {
        const D = I.target, Q = we(oe);
        return !I.button && (!i.value || !Pr(D, `.${i.value}`, fe) && (!Q || Pr(D, Q, fe)));
      }), $.call(p)), g(() => {
        $.on(".drag", null), p && (p.on("start", null), p.on("drag", null), p.on("end", null));
      });
    }
  }), h;
}
function ah() {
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
function lh(e, t) {
  const n = ah();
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
function uh() {
  const { viewport: e, snapGrid: t, snapToGrid: n, vueFlowRef: o } = Ce();
  return (i) => {
    var r;
    const s = ((r = o.value) == null ? void 0 : r.getBoundingClientRect()) ?? { left: 0, top: 0 }, a = Zf(i) ? i.sourceEvent : i, { x: l, y: u } = tt(a, s), c = $n({ x: l, y: u }, e.value), { x: d, y: f } = n.value ? Io(c, t.value) : c;
    return {
      xSnapped: d,
      ySnapped: f,
      ...c
    };
  };
}
function Fn() {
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
    connectionClickStartHandle: f,
    nodesConnectable: v,
    autoPanOnConnect: m,
    autoPanSpeed: E,
    findNode: k,
    panBy: x,
    startConnection: O,
    updateConnection: y,
    endConnection: S,
    emits: L,
    viewport: U,
    edges: F,
    nodes: X,
    isValidConnection: ie,
    nodeLookup: Y
  } = Ce();
  let G = null, T = !1, oe = null;
  function h(p) {
    var P;
    const M = we(n) === "target", z = Gi(p), A = Nr(p.target), R = p.currentTarget;
    if (R && (z && p.button === 0 || !z)) {
      let Z = function(re) {
        _ = tt(re, be), W = jf(
          $n(_, U.value, !1, [1, 1]),
          c.value,
          Y.value,
          I
        ), g || ($(), g = !0);
        const he = Rr(
          re,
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
          k,
          Y.value
        );
        oe = he.handleDomNode, G = he.connection, T = th(!!W, he.isValid);
        const ye = {
          // from stays the same
          ...le,
          isValid: T,
          to: he.toHandle && T ? bn({ x: he.toHandle.x, y: he.toHandle.y }, U.value) : _,
          toHandle: he.toHandle,
          toPosition: T && he.toHandle ? he.toHandle.position : $i[I.position],
          toNode: he.toHandle ? Y.value.get(he.toHandle.nodeId) : null
        };
        if (T && W && le?.toHandle && ye.toHandle && le.toHandle.type === ye.toHandle.type && le.toHandle.nodeId === ye.toHandle.nodeId && le.toHandle.id === ye.toHandle.id && le.to.x === ye.to.x && le.to.y === ye.to.y)
          return;
        const $e = W ?? he.toHandle;
        if (y(
          $e && T ? bn(
            {
              x: $e.x,
              y: $e.y
            },
            U.value
          ) : _,
          $e,
          eh(!!$e, T)
        ), le = ye, !W && !T && !oe)
          return ti(fe);
        G && G.source !== G.target && oe && (ti(fe), fe = oe, oe.classList.add("connecting", "vue-flow__handle-connecting"), oe.classList.toggle("valid", !!T), oe.classList.toggle("vue-flow__handle-valid", !!T));
      }, j = function(re) {
        "touches" in re && re.touches.length > 0 || ((W || oe) && G && T && (r ? r(re, G) : L.connect(G)), L.connectEnd(re), i && s?.(re), ti(fe), cancelAnimationFrame(J), S(re), g = !1, T = !1, G = null, oe = null, A.removeEventListener("mousemove", Z), A.removeEventListener("mouseup", j), A.removeEventListener("touchmove", Z), A.removeEventListener("touchend", j));
      };
      const se = k(we(t));
      let q = we(o) || ie.value || Fn;
      !q && se && (q = (M ? se.isValidSourcePos : se.isValidTargetPos) || Fn);
      let W, J = 0;
      const { x: ce, y: _e } = tt(p), ge = ca(we(i), R), be = (P = l.value) == null ? void 0 : P.getBoundingClientRect();
      if (!be || !ge)
        return;
      const de = da(we(t), ge, we(e), Y.value, u.value);
      if (!de)
        return;
      let fe, _ = tt(p, be), g = !1;
      const $ = () => {
        if (!m.value)
          return;
        const [re, he] = la(_, be, E.value);
        x({ x: re, y: he }), J = requestAnimationFrame($);
      }, I = {
        ...de,
        nodeId: we(t),
        type: ge,
        position: de.position
      }, D = Y.value.get(we(t)), te = {
        inProgress: !0,
        isValid: null,
        from: Qt(D, I, ae.Left, !0),
        fromHandle: I,
        fromPosition: I.position,
        fromNode: D,
        to: _,
        toHandle: null,
        toPosition: $i[I.position],
        toNode: null
      };
      O(
        {
          nodeId: we(t),
          id: we(e),
          type: ge,
          position: R?.getAttribute("data-handlepos") || ae.Top,
          ..._
        },
        {
          x: ce - be.left,
          y: _e - be.top
        }
      ), L.connectStart({ event: p, nodeId: we(t), handleId: we(e), handleType: ge });
      let le = te;
      A.addEventListener("mousemove", Z), A.addEventListener("mouseup", j), A.addEventListener("touchmove", Z), A.addEventListener("touchend", j);
    }
  }
  function C(p) {
    var P, M;
    if (!d.value)
      return;
    const z = we(n) === "target";
    if (!f.value) {
      L.clickConnectStart({ event: p, nodeId: we(t), handleId: we(e) }), O(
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
    let A = we(o) || ie.value || Fn;
    const R = k(we(t));
    if (!A && R && (A = (z ? R.isValidSourcePos : R.isValidTargetPos) || Fn), R && (typeof R.connectable > "u" ? v.value : R.connectable) === !1)
      return;
    const Z = Nr(p.target), j = Rr(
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
        fromNodeId: f.value.nodeId,
        fromHandleId: f.value.id ?? null,
        fromType: f.value.type,
        isValidConnection: A,
        doc: Z,
        lib: "vue",
        flowId: a,
        nodeLookup: Y.value
      },
      F.value,
      X.value,
      k,
      Y.value
    ), se = ((P = j.connection) == null ? void 0 : P.source) === ((M = j.connection) == null ? void 0 : M.target);
    j.isValid && j.connection && !se && L.connect(j.connection), L.clickConnectEnd(p), S(p, !0);
  }
  return {
    handlePointerDown: h,
    handleClick: C
  };
}
function ch() {
  return Ht(ha, "");
}
function ma(e) {
  const t = e ?? ch() ?? "", n = Ht(va, Ee(null)), { findNode: o, edges: i, emits: r } = Ce(), s = o(t);
  return s || r.error(new ze(Pe.NODE_NOT_FOUND, t)), {
    id: t,
    nodeEl: n,
    node: s,
    parentNode: ue(() => o(s.parentNode)),
    connectedEdges: ue(() => Ct([s], i.value))
  };
}
function dh() {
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
function fh(e, t) {
  const n = dh();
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
  const { getSelectedNodes: e, nodeExtent: t, updateNodePositions: n, findNode: o, snapGrid: i, snapToGrid: r, nodesDraggable: s, emits: a } = Ce();
  return (l, u = !1) => {
    const c = r.value ? i.value[0] : 5, d = r.value ? i.value[1] : 5, f = u ? 4 : 1, v = l.x * c * f, m = l.y * d * f, E = [];
    for (const k of e.value)
      if (k.draggable || s && typeof k.draggable > "u") {
        const x = { x: k.computedPosition.x + v, y: k.computedPosition.y + m }, { position: O } = Xi(
          k,
          x,
          a.error,
          t.value,
          k.parentNode ? o(k.parentNode) : void 0
        );
        E.push({
          id: k.id,
          position: O,
          from: k.position,
          distance: { x: l.x, y: l.y },
          dimensions: k.dimensions
        });
      }
    n(E, !0, !1);
  };
}
const Yn = 0.1, hh = (e) => ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
function gt() {
  return Dn("Viewport not initialized yet."), Promise.resolve(!1);
}
const vh = {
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
function ph(e) {
  function t(o, i) {
    return new Promise((r) => {
      e.d3Selection && e.d3Zoom ? e.d3Zoom.interpolate(i?.interpolate === "linear" ? hn : jn).scaleBy(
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
      const { x: u, y: c } = ea({ x: -o, y: -i }, e.translateExtent), d = Wt.translate(-u, -c).scale(r);
      e.d3Selection && e.d3Zoom ? (l = e.d3Zoom) == null || l.interpolate(s?.interpolate === "linear" ? hn : jn).transform(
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
      e.d3Selection && e.d3Zoom ? e.d3Zoom.interpolate(r?.interpolate === "linear" ? hn : jn).scaleTo(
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
      padding: Yn,
      includeHiddenNodes: !1,
      duration: 0
    }) => {
      var r, s;
      const a = [];
      for (const f of e.nodes)
        f.dimensions.width && f.dimensions.height && (i?.includeHiddenNodes || !f.hidden) && (!((r = i.nodes) != null && r.length) || (s = i.nodes) != null && s.length && i.nodes.includes(f.id)) && a.push(f);
      if (!a.length)
        return Promise.resolve(!1);
      const l = Ui(a), { x: u, y: c, zoom: d } = kr(
        l,
        e.dimensions.width,
        e.dimensions.height,
        i.minZoom ?? e.minZoom,
        i.maxZoom ?? e.maxZoom,
        i.padding ?? Yn
      );
      return n(u, c, d, i);
    },
    setCenter: (i, r, s) => {
      const a = typeof s?.zoom < "u" ? s.zoom : e.maxZoom, l = e.dimensions.width / 2 - i * a, u = e.dimensions.height / 2 - r * a;
      return n(l, u, a, s);
    },
    fitBounds: (i, r = { padding: Yn }) => {
      const { x: s, y: a, zoom: l } = kr(
        i,
        e.dimensions.width,
        e.dimensions.height,
        e.minZoom,
        e.maxZoom,
        r.padding ?? Yn
      );
      return n(s, a, l, r);
    },
    project: (i) => $n(i, e.viewport, e.snapToGrid, e.snapGrid),
    screenToFlowCoordinate: (i) => {
      if (e.vueFlowRef) {
        const { x: r, y: s } = e.vueFlowRef.getBoundingClientRect(), a = {
          x: i.x - r,
          y: i.y - s
        };
        return $n(a, e.viewport, e.snapToGrid, e.snapGrid);
      }
      return { x: 0, y: 0 };
    },
    flowToScreenCoordinate: (i) => {
      if (e.vueFlowRef) {
        const { x: r, y: s } = e.vueFlowRef.getBoundingClientRect(), a = {
          x: i.x + r,
          y: i.y + s
        };
        return bn(a, e.viewport);
      }
      return { x: 0, y: 0 };
    }
  } : vh);
}
function ii(e, t = 0, n = hh, o = () => {
}) {
  const i = typeof t == "number" && t > 0;
  return i || o(), i ? e.transition().duration(t).ease(n).on("end", o) : e;
}
function gh(e, t, n) {
  const o = gs(!0);
  return o.run(() => {
    const i = () => {
      o.run(() => {
        let E, k, x = !!(n.nodes.value.length || n.edges.value.length);
        E = Ft([e.modelValue, () => {
          var O, y;
          return (y = (O = e.modelValue) == null ? void 0 : O.value) == null ? void 0 : y.length;
        }], ([O]) => {
          O && Array.isArray(O) && (k?.pause(), n.setElements(O), !k && !x && O.length ? x = !0 : k?.resume());
        }), k = Ft(
          [n.nodes, n.edges, () => n.edges.value.length, () => n.nodes.value.length],
          ([O, y]) => {
            var S;
            (S = e.modelValue) != null && S.value && Array.isArray(e.modelValue.value) && (E?.pause(), e.modelValue.value = [...O, ...y], Ue(() => {
              E?.resume();
            }));
          },
          { immediate: x }
        ), Wn(() => {
          E?.stop(), k?.stop();
        });
      });
    }, r = () => {
      o.run(() => {
        let E, k, x = !!n.nodes.value.length;
        E = Ft([e.nodes, () => {
          var O, y;
          return (y = (O = e.nodes) == null ? void 0 : O.value) == null ? void 0 : y.length;
        }], ([O]) => {
          O && Array.isArray(O) && (k?.pause(), n.setNodes(O), !k && !x && O.length ? x = !0 : k?.resume());
        }), k = Ft(
          [n.nodes, () => n.nodes.value.length],
          ([O]) => {
            var y;
            (y = e.nodes) != null && y.value && Array.isArray(e.nodes.value) && (E?.pause(), e.nodes.value = [...O], Ue(() => {
              E?.resume();
            }));
          },
          { immediate: x }
        ), Wn(() => {
          E?.stop(), k?.stop();
        });
      });
    }, s = () => {
      o.run(() => {
        let E, k, x = !!n.edges.value.length;
        E = Ft([e.edges, () => {
          var O, y;
          return (y = (O = e.edges) == null ? void 0 : O.value) == null ? void 0 : y.length;
        }], ([O]) => {
          O && Array.isArray(O) && (k?.pause(), n.setEdges(O), !k && !x && O.length ? x = !0 : k?.resume());
        }), k = Ft(
          [n.edges, () => n.edges.value.length],
          ([O]) => {
            var y;
            (y = e.edges) != null && y.value && Array.isArray(e.edges.value) && (E?.pause(), e.edges.value = [...O], Ue(() => {
              E?.resume();
            }));
          },
          { immediate: x }
        ), Wn(() => {
          E?.stop(), k?.stop();
        });
      });
    }, a = () => {
      o.run(() => {
        ke(
          () => t.maxZoom,
          () => {
            t.maxZoom && Ie(t.maxZoom) && n.setMaxZoom(t.maxZoom);
          },
          {
            immediate: !0
          }
        );
      });
    }, l = () => {
      o.run(() => {
        ke(
          () => t.minZoom,
          () => {
            t.minZoom && Ie(t.minZoom) && n.setMinZoom(t.minZoom);
          },
          { immediate: !0 }
        );
      });
    }, u = () => {
      o.run(() => {
        ke(
          () => t.translateExtent,
          () => {
            t.translateExtent && Ie(t.translateExtent) && n.setTranslateExtent(t.translateExtent);
          },
          {
            immediate: !0
          }
        );
      });
    }, c = () => {
      o.run(() => {
        ke(
          () => t.nodeExtent,
          () => {
            t.nodeExtent && Ie(t.nodeExtent) && n.setNodeExtent(t.nodeExtent);
          },
          {
            immediate: !0
          }
        );
      });
    }, d = () => {
      o.run(() => {
        ke(
          () => t.applyDefault,
          () => {
            Ie(t.applyDefault) && (n.applyDefault.value = t.applyDefault);
          },
          {
            immediate: !0
          }
        );
      });
    }, f = () => {
      o.run(() => {
        const E = async (k) => {
          let x = k;
          typeof t.autoConnect == "function" && (x = await t.autoConnect(k)), x !== !1 && n.addEdges([x]);
        };
        ke(
          () => t.autoConnect,
          () => {
            Ie(t.autoConnect) && (n.autoConnect.value = t.autoConnect);
          },
          { immediate: !0 }
        ), ke(
          n.autoConnect,
          (k, x, O) => {
            k ? n.onConnect(E) : n.hooks.value.connect.off(E), O(() => {
              n.hooks.value.connect.off(E);
            });
          },
          { immediate: !0 }
        );
      });
    }, v = () => {
      const E = [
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
      for (const k of Object.keys(t)) {
        const x = k;
        if (!E.includes(x)) {
          const O = xe(() => t[x]), y = n[x];
          Pi(y) && o.run(() => {
            ke(
              O,
              (S) => {
                Ie(S) && (y.value = S);
              },
              { immediate: !0 }
            );
          });
        }
      }
    };
    (() => {
      i(), r(), s(), l(), a(), u(), c(), d(), f(), v();
    })();
  }), () => o.stop();
}
function mh() {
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
    error: ne((e) => Dn(e.message))
  };
}
function yh(e, t) {
  const n = tn();
  xl(() => {
    for (const [i, r] of Object.entries(t.value)) {
      const s = (a) => {
        e(i, a);
      };
      r.setEmitter(s), gn(r.removeEmitter), r.setHasEmitListeners(() => o(i)), gn(r.removeHasEmitListeners);
    }
  });
  function o(i) {
    var r;
    const s = _h(i);
    return !!((r = n?.vnode.props) == null ? void 0 : r[s]);
  }
}
function _h(e) {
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
    panOnScrollMode: vn.Free,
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
    multiSelectionKeyCode: xn() ? "Meta" : "Control",
    zoomActivationKeyCode: xn() ? "Meta" : "Control",
    deleteKeyCode: "Backspace",
    panActivationKeyCode: "Space",
    hooks: mh(),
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
const wh = [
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
function bh(e, t, n) {
  const o = ph(e), i = (_) => {
    const g = _ ?? [];
    e.hooks.updateNodeInternals.trigger(g);
  }, r = (_) => zf(_, e.nodes, e.edges), s = (_) => Of(_, e.nodes, e.edges), a = (_) => Ct(_, e.edges), l = ({ id: _, type: g, nodeId: $ }) => {
    var I;
    const D = _ ? `-${g}-${_}` : `-${g}`;
    return Array.from(((I = e.connectionLookup.get(`${$}${D}`)) == null ? void 0 : I.values()) ?? []);
  }, u = (_) => {
    if (_)
      return t.value.get(_);
  }, c = (_) => {
    if (_)
      return n.value.get(_);
  }, d = (_, g, $) => {
    var I, D;
    const Q = [];
    for (const te of _) {
      const le = {
        id: te.id,
        type: "position",
        dragging: $,
        from: te.from
      };
      if (g && (le.position = te.position, te.parentNode)) {
        const re = u(te.parentNode);
        le.position = {
          x: le.position.x - (((I = re?.computedPosition) == null ? void 0 : I.x) ?? 0),
          y: le.position.y - (((D = re?.computedPosition) == null ? void 0 : D.y) ?? 0)
        };
      }
      Q.push(le);
    }
    Q?.length && e.hooks.nodesChange.trigger(Q);
  }, f = (_) => {
    if (!e.vueFlowRef)
      return;
    const g = e.vueFlowRef.querySelector(".vue-flow__transformationpane");
    if (!g)
      return;
    const $ = window.getComputedStyle(g), { m22: I } = new window.DOMMatrixReadOnly($.transform), D = [];
    for (const Q of _) {
      const te = Q, le = u(te.id);
      if (le) {
        const re = Do(te.nodeElement);
        if (!!(re.width && re.height && (le.dimensions.width !== re.width || le.dimensions.height !== re.height || te.forceUpdate))) {
          const ye = te.nodeElement.getBoundingClientRect();
          le.dimensions = re, le.handleBounds.source = Br("source", te.nodeElement, ye, I, le.id), le.handleBounds.target = Br("target", te.nodeElement, ye, I, le.id), D.push({
            id: le.id,
            type: "dimensions",
            dimensions: re
          });
        }
      }
    }
    !e.fitViewOnInitDone && e.fitViewOnInit && o.value.fitView().then(() => {
      e.fitViewOnInitDone = !0;
    }), D.length && e.hooks.nodesChange.trigger(D);
  }, v = (_, g) => {
    const $ = /* @__PURE__ */ new Set(), I = /* @__PURE__ */ new Set();
    for (const te of _)
      Pt(te) ? $.add(te.id) : xt(te) && I.add(te.id);
    const D = _t(t.value, $, !0), Q = _t(n.value, I);
    if (e.multiSelectionActive) {
      for (const te of $)
        D.push(mt(te, g));
      for (const te of I)
        Q.push(mt(te, g));
    }
    D.length && e.hooks.nodesChange.trigger(D), Q.length && e.hooks.edgesChange.trigger(Q);
  }, m = (_) => {
    if (e.multiSelectionActive) {
      const g = _.map(($) => mt($.id, !0));
      e.hooks.nodesChange.trigger(g);
      return;
    }
    e.hooks.nodesChange.trigger(_t(t.value, new Set(_.map((g) => g.id)), !0)), e.hooks.edgesChange.trigger(_t(n.value));
  }, E = (_) => {
    if (e.multiSelectionActive) {
      const g = _.map(($) => mt($.id, !0));
      e.hooks.edgesChange.trigger(g);
      return;
    }
    e.hooks.edgesChange.trigger(_t(n.value, new Set(_.map((g) => g.id)))), e.hooks.nodesChange.trigger(_t(t.value, /* @__PURE__ */ new Set(), !0));
  }, k = (_) => {
    v(_, !0);
  }, x = (_) => {
    const $ = (_ || e.nodes).map((I) => (I.selected = !1, mt(I.id, !1)));
    e.hooks.nodesChange.trigger($);
  }, O = (_) => {
    const $ = (_ || e.edges).map((I) => (I.selected = !1, mt(I.id, !1)));
    e.hooks.edgesChange.trigger($);
  }, y = (_) => {
    if (!_ || !_.length)
      return v([], !1);
    const g = _.reduce(
      ($, I) => {
        const D = mt(I.id, !1);
        return Pt(I) ? $.nodes.push(D) : $.edges.push(D), $;
      },
      { nodes: [], edges: [] }
    );
    g.nodes.length && e.hooks.nodesChange.trigger(g.nodes), g.edges.length && e.hooks.edgesChange.trigger(g.edges);
  }, S = (_) => {
    var g;
    (g = e.d3Zoom) == null || g.scaleExtent([_, e.maxZoom]), e.minZoom = _;
  }, L = (_) => {
    var g;
    (g = e.d3Zoom) == null || g.scaleExtent([e.minZoom, _]), e.maxZoom = _;
  }, U = (_) => {
    var g;
    (g = e.d3Zoom) == null || g.translateExtent(_), e.translateExtent = _;
  }, F = (_) => {
    e.nodeExtent = _, i();
  }, X = (_) => {
    var g;
    (g = e.d3Zoom) == null || g.clickDistance(_);
  }, ie = (_) => {
    e.nodesDraggable = _, e.nodesConnectable = _, e.elementsSelectable = _;
  }, Y = (_) => {
    const g = _ instanceof Function ? _(e.nodes) : _;
    !e.initialized && !g.length || (e.nodes = Lr(g, u, e.hooks.error.trigger));
  }, G = (_) => {
    const g = _ instanceof Function ? _(e.edges) : _;
    if (!e.initialized && !g.length)
      return;
    const $ = oi(
      g,
      e.isValidConnection,
      u,
      c,
      e.hooks.error.trigger,
      e.defaultEdgeOptions,
      e.nodes,
      e.edges
    );
    ni(e.connectionLookup, n.value, $), e.edges = $;
  }, T = (_) => {
    const g = _ instanceof Function ? _([...e.nodes, ...e.edges]) : _;
    !e.initialized && !g.length || (Y(g.filter(Pt)), G(g.filter(xt)));
  }, oe = (_) => {
    let g = _ instanceof Function ? _(e.nodes) : _;
    g = Array.isArray(g) ? g : [g];
    const $ = Lr(g, u, e.hooks.error.trigger), I = [];
    for (const D of $)
      I.push(Tr(D));
    I.length && e.hooks.nodesChange.trigger(I);
  }, h = (_) => {
    let g = _ instanceof Function ? _(e.edges) : _;
    g = Array.isArray(g) ? g : [g];
    const $ = oi(
      g,
      e.isValidConnection,
      u,
      c,
      e.hooks.error.trigger,
      e.defaultEdgeOptions,
      e.nodes,
      e.edges
    ), I = [];
    for (const D of $)
      I.push(Tr(D));
    I.length && e.hooks.edgesChange.trigger(I);
  }, C = (_, g = !0, $ = !1) => {
    const I = _ instanceof Function ? _(e.nodes) : _, D = Array.isArray(I) ? I : [I], Q = [], te = [];
    function le(he) {
      const ye = a(he);
      for (const $e of ye)
        (!Ie($e.deletable) || $e.deletable) && te.push(Ir($e.id, $e.source, $e.target, $e.sourceHandle, $e.targetHandle));
    }
    function re(he) {
      const ye = [];
      for (const $e of e.nodes)
        $e.parentNode === he && ye.push($e);
      if (ye.length) {
        for (const $e of ye)
          Q.push(Dr($e.id));
        g && le(ye);
        for (const $e of ye)
          re($e.id);
      }
    }
    for (const he of D) {
      const ye = typeof he == "string" ? u(he) : he;
      ye && (Ie(ye.deletable) && !ye.deletable || (Q.push(Dr(ye.id)), g && le([ye]), $ && re(ye.id)));
    }
    te.length && e.hooks.edgesChange.trigger(te), Q.length && e.hooks.nodesChange.trigger(Q);
  }, p = (_) => {
    const g = _ instanceof Function ? _(e.edges) : _, $ = Array.isArray(g) ? g : [g], I = [];
    for (const D of $) {
      const Q = typeof D == "string" ? c(D) : D;
      Q && (Ie(Q.deletable) && !Q.deletable || I.push(
        Ir(
          typeof D == "string" ? D : D.id,
          Q.source,
          Q.target,
          Q.sourceHandle,
          Q.targetHandle
        )
      ));
    }
    e.hooks.edgesChange.trigger(I);
  }, P = (_, g, $ = !0) => {
    const I = c(_.id);
    if (!I)
      return !1;
    const D = e.edges.indexOf(I), Q = ih(_, g, I, $, e.hooks.error.trigger);
    if (Q) {
      const [te] = oi(
        [Q],
        e.isValidConnection,
        u,
        c,
        e.hooks.error.trigger,
        e.defaultEdgeOptions,
        e.nodes,
        e.edges
      );
      return e.edges = e.edges.map((le, re) => re === D ? te : le), ni(e.connectionLookup, n.value, [te]), te;
    }
    return !1;
  }, M = (_, g, $ = { replace: !1 }) => {
    const I = c(_);
    if (!I)
      return;
    const D = typeof g == "function" ? g(I) : g;
    I.data = $.replace ? D : { ...I.data, ...D };
  }, z = (_) => Mr(_, e.nodes), A = (_) => {
    const g = Mr(_, e.edges);
    return ni(e.connectionLookup, n.value, g), g;
  }, R = (_, g, $ = { replace: !1 }) => {
    const I = u(_);
    if (!I)
      return;
    const D = typeof g == "function" ? g(I) : g;
    $.replace ? e.nodes.splice(e.nodes.indexOf(I), 1, D) : Object.assign(I, D);
  }, Z = (_, g, $ = { replace: !1 }) => {
    const I = u(_);
    if (!I)
      return;
    const D = typeof g == "function" ? g(I) : g;
    I.data = $.replace ? D : { ...I.data, ...D };
  }, j = (_, g, $ = !1) => {
    $ ? e.connectionClickStartHandle = _ : e.connectionStartHandle = _, e.connectionEndHandle = null, e.connectionStatus = null, g && (e.connectionPosition = g);
  }, se = (_, g = null, $ = null) => {
    e.connectionStartHandle && (e.connectionPosition = _, e.connectionEndHandle = g, e.connectionStatus = $);
  }, q = (_, g) => {
    e.connectionPosition = { x: Number.NaN, y: Number.NaN }, e.connectionEndHandle = null, e.connectionStatus = null, g ? e.connectionClickStartHandle = null : e.connectionStartHandle = null;
  }, W = (_) => {
    const g = Af(_), $ = g ? null : un(_) ? _ : u(_.id);
    return !g && !$ ? [null, null, g] : [g ? _ : mo($), $, g];
  }, J = (_, g = !0, $ = e.nodes) => {
    const [I, D, Q] = W(_);
    if (!I)
      return [];
    const te = [];
    for (const le of $ || e.nodes) {
      if (!Q && (le.id === D.id || !le.computedPosition))
        continue;
      const re = mo(le), he = yo(re, I);
      (g && he > 0 || he >= re.width * re.height || he >= Number(I.width) * Number(I.height)) && te.push(le);
    }
    return te;
  }, ce = (_, g, $ = !0) => {
    const [I] = W(_);
    if (!I)
      return !1;
    const D = yo(I, g);
    return $ && D > 0 || D >= Number(I.width) * Number(I.height);
  }, _e = (_) => {
    const { viewport: g, dimensions: $, d3Zoom: I, d3Selection: D, translateExtent: Q } = e;
    if (!I || !D || !_.x && !_.y)
      return !1;
    const te = Wt.translate(g.x + _.x, g.y + _.y).scale(g.zoom), le = [
      [0, 0],
      [$.width, $.height]
    ], re = I.constrain()(te, le, Q), he = e.viewport.x !== re.x || e.viewport.y !== re.y || e.viewport.zoom !== re.k;
    return I.transform(D, re), he;
  }, ge = (_) => {
    const g = _ instanceof Function ? _(e) : _, $ = [
      "d3Zoom",
      "d3Selection",
      "d3ZoomHandler",
      "viewportRef",
      "vueFlowRef",
      "dimensions",
      "hooks"
    ];
    Ie(g.defaultEdgeOptions) && (e.defaultEdgeOptions = g.defaultEdgeOptions);
    const I = g.modelValue || g.nodes || g.edges ? [] : void 0;
    I && (g.modelValue && I.push(...g.modelValue), g.nodes && I.push(...g.nodes), g.edges && I.push(...g.edges), T(I));
    const D = () => {
      Ie(g.maxZoom) && L(g.maxZoom), Ie(g.minZoom) && S(g.minZoom), Ie(g.translateExtent) && U(g.translateExtent);
    };
    for (const Q of Object.keys(g)) {
      const te = Q, le = g[te];
      ![...wh, ...$].includes(te) && Ie(le) && (e[te] = le);
    }
    di(() => e.d3Zoom).not.toBeNull().then(D), e.initialized || (e.initialized = !0);
  };
  return {
    updateNodePositions: d,
    updateNodeDimensions: f,
    setElements: T,
    setNodes: Y,
    setEdges: G,
    addNodes: oe,
    addEdges: h,
    removeNodes: C,
    removeEdges: p,
    findNode: u,
    findEdge: c,
    updateEdge: P,
    updateEdgeData: M,
    updateNode: R,
    updateNodeData: Z,
    applyEdgeChanges: A,
    applyNodeChanges: z,
    addSelectedElements: k,
    addSelectedNodes: m,
    addSelectedEdges: E,
    setMinZoom: S,
    setMaxZoom: L,
    setTranslateExtent: U,
    setNodeExtent: F,
    setPaneClickDistance: X,
    removeSelectedElements: y,
    removeSelectedNodes: x,
    removeSelectedEdges: O,
    startConnection: j,
    updateConnection: se,
    endConnection: q,
    setInteractive: ie,
    setState: ge,
    getIntersectingNodes: J,
    getIncomers: r,
    getOutgoers: s,
    getConnectedEdges: a,
    getHandleConnections: l,
    isNodeIntersecting: ce,
    panBy: _e,
    fitView: (_) => o.value.fitView(_),
    zoomIn: (_) => o.value.zoomIn(_),
    zoomOut: (_) => o.value.zoomOut(_),
    zoomTo: (_, g) => o.value.zoomTo(_, g),
    setViewport: (_, g) => o.value.setViewport(_, g),
    setTransform: (_, g) => o.value.setTransform(_, g),
    getViewport: () => o.value.getViewport(),
    getTransform: () => o.value.getTransform(),
    setCenter: (_, g, $) => o.value.setCenter(_, g, $),
    fitBounds: (_, g) => o.value.fitBounds(_, g),
    project: (_) => o.value.project(_),
    screenToFlowCoordinate: (_) => o.value.screenToFlowCoordinate(_),
    flowToScreenCoordinate: (_) => o.value.flowToScreenCoordinate(_),
    toObject: () => {
      const _ = [], g = [];
      for (const $ of e.nodes) {
        const {
          computedPosition: I,
          handleBounds: D,
          selected: Q,
          dimensions: te,
          isParent: le,
          resizing: re,
          dragging: he,
          events: ye,
          ...$e
        } = $;
        _.push($e);
      }
      for (const $ of e.edges) {
        const { selected: I, sourceNode: D, targetNode: Q, events: te, ...le } = $;
        g.push(le);
      }
      return JSON.parse(
        JSON.stringify({
          nodes: _,
          edges: g,
          position: [e.viewport.x, e.viewport.y],
          zoom: e.viewport.zoom,
          viewport: e.viewport
        })
      );
    },
    fromObject: (_) => new Promise((g) => {
      const { nodes: $, edges: I, position: D, zoom: Q, viewport: te } = _;
      $ && Y($), I && G(I);
      const [le, re] = te?.x && te?.y ? [te.x, te.y] : D ?? [null, null];
      if (le && re) {
        const he = te?.zoom || Q || e.viewport.zoom;
        return di(() => o.value.viewportInitialized).toBe(!0).then(() => {
          o.value.setViewport({
            x: le,
            y: re,
            zoom: he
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
      const _ = _a();
      if (e.edges = [], e.nodes = [], e.d3Zoom && e.d3Selection) {
        const g = Wt.translate(_.defaultViewport.x ?? 0, _.defaultViewport.y ?? 0).scale(Lt(_.defaultViewport.zoom ?? 1, _.minZoom, _.maxZoom)), $ = e.viewportRef.getBoundingClientRect(), I = [
          [0, 0],
          [$.width, $.height]
        ], D = e.d3Zoom.constrain()(g, I, _.translateExtent);
        e.d3Zoom.transform(e.d3Selection, D);
      }
      ge(_);
    },
    $destroy: () => {
    }
  };
}
const $h = ["data-id", "data-handleid", "data-nodeid", "data-handlepos"], Eh = {
  name: "Handle",
  compatConfig: { MODE: 3 }
}, Jt = /* @__PURE__ */ Ne({
  ...Eh,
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
    const n = $l(e, ["position", "connectable", "connectableStart", "connectableEnd", "id"]), o = xe(() => n.type ?? "source"), i = xe(() => n.isValidConnection ?? null), {
      id: r,
      connectionStartHandle: s,
      connectionClickStartHandle: a,
      connectionEndHandle: l,
      vueFlowRef: u,
      nodesConnectable: c,
      noDragClassName: d,
      noPanClassName: f
    } = Ce(), { id: v, node: m, nodeEl: E, connectedEdges: k } = ma(), x = Ee(), O = xe(() => typeof e.connectableStart < "u" ? e.connectableStart : !0), y = xe(() => typeof e.connectableEnd < "u" ? e.connectableEnd : !0), S = xe(
      () => {
        var G, T, oe, h, C, p;
        return ((G = s.value) == null ? void 0 : G.nodeId) === v && ((T = s.value) == null ? void 0 : T.id) === e.id && ((oe = s.value) == null ? void 0 : oe.type) === o.value || ((h = l.value) == null ? void 0 : h.nodeId) === v && ((C = l.value) == null ? void 0 : C.id) === e.id && ((p = l.value) == null ? void 0 : p.type) === o.value;
      }
    ), L = xe(
      () => {
        var G, T, oe;
        return ((G = a.value) == null ? void 0 : G.nodeId) === v && ((T = a.value) == null ? void 0 : T.id) === e.id && ((oe = a.value) == null ? void 0 : oe.type) === o.value;
      }
    ), { handlePointerDown: U, handleClick: F } = ga({
      nodeId: v,
      handleId: e.id,
      isValidConnection: i,
      type: o
    }), X = ue(() => typeof e.connectable == "string" && e.connectable === "single" ? !k.value.some((G) => {
      const T = G[`${o.value}Handle`];
      return G[o.value] !== v ? !1 : T ? T === e.id : !0;
    }) : typeof e.connectable == "number" ? k.value.filter((G) => {
      const T = G[`${o.value}Handle`];
      return G[o.value] !== v ? !1 : T ? T === e.id : !0;
    }).length < e.connectable : typeof e.connectable == "function" ? e.connectable(m, k.value) : Ie(e.connectable) ? e.connectable : c.value);
    rt(() => {
      var G;
      if (!m.dimensions.width || !m.dimensions.height)
        return;
      const T = (G = m.handleBounds[o.value]) == null ? void 0 : G.find((z) => z.id === e.id);
      if (!u.value || T)
        return;
      const oe = u.value.querySelector(".vue-flow__transformationpane");
      if (!E.value || !x.value || !oe || !e.id)
        return;
      const h = E.value.getBoundingClientRect(), C = x.value.getBoundingClientRect(), p = window.getComputedStyle(oe), { m22: P } = new window.DOMMatrixReadOnly(p.transform), M = {
        id: e.id,
        position: e.position,
        x: (C.left - h.left) / P,
        y: (C.top - h.top) / P,
        type: o.value,
        nodeId: v,
        ...Do(x.value)
      };
      m.handleBounds[o.value] = [...m.handleBounds[o.value] ?? [], M];
    });
    function ie(G) {
      const T = Gi(G);
      X.value && O.value && (T && G.button === 0 || !T) && U(G);
    }
    function Y(G) {
      !v || !a.value && !O.value || X.value && F(G);
    }
    return t({
      handleClick: F,
      handlePointerDown: U,
      onClick: Y,
      onPointerDown: ie
    }), (G, T) => (H(), ee("div", {
      ref_key: "handle",
      ref: x,
      "data-id": `${V(r)}-${V(v)}-${e.id}-${o.value}`,
      "data-handleid": e.id,
      "data-nodeid": V(v),
      "data-handlepos": G.position,
      class: Ve(["vue-flow__handle", [
        `vue-flow__handle-${G.position}`,
        `vue-flow__handle-${e.id}`,
        V(d),
        V(f),
        o.value,
        {
          connectable: X.value,
          connecting: L.value,
          connectablestart: O.value,
          connectableend: y.value,
          connectionindicator: X.value && (O.value && !S.value || y.value && S.value)
        }
      ]]),
      onMousedown: ie,
      onTouchstartPassive: ie,
      onClick: Y
    }, [
      Te(G.$slots, "default", { id: G.id })
    ], 42, $h));
  }
}), Po = function({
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
    Se(Jt, { type: "target", position: t, connectable: o, isValidConnection: i }),
    typeof a != "string" && a ? Se(a) : Se(Ae, [a]),
    Se(Jt, { type: "source", position: e, connectable: o, isValidConnection: r })
  ];
};
Po.props = ["sourcePosition", "targetPosition", "label", "isValidTargetPos", "isValidSourcePos", "connectable", "data"];
Po.inheritAttrs = !1;
Po.compatConfig = { MODE: 3 };
const xh = Po, Oo = function({
  targetPosition: e = ae.Top,
  label: t,
  connectable: n = !0,
  isValidTargetPos: o,
  data: i
}) {
  const r = i.label ?? t;
  return [
    Se(Jt, { type: "target", position: e, connectable: n, isValidConnection: o }),
    typeof r != "string" && r ? Se(r) : Se(Ae, [r])
  ];
};
Oo.props = ["targetPosition", "label", "isValidTargetPos", "connectable", "data"];
Oo.inheritAttrs = !1;
Oo.compatConfig = { MODE: 3 };
const Sh = Oo, zo = function({
  sourcePosition: e = ae.Bottom,
  label: t,
  connectable: n = !0,
  isValidSourcePos: o,
  data: i
}) {
  const r = i.label ?? t;
  return [
    typeof r != "string" && r ? Se(r) : Se(Ae, [r]),
    Se(Jt, { type: "source", position: e, connectable: n, isValidConnection: o })
  ];
};
zo.props = ["sourcePosition", "label", "isValidSourcePos", "connectable", "data"];
zo.inheritAttrs = !1;
zo.compatConfig = { MODE: 3 };
const Nh = zo, kh = ["transform"], Ch = ["width", "height", "x", "y", "rx", "ry"], Mh = ["y"], Th = {
  name: "EdgeText",
  compatConfig: { MODE: 3 }
}, Dh = /* @__PURE__ */ Ne({
  ...Th,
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
    rt(i), ke([() => e.x, () => e.y, n, () => e.label], i);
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
        style: Le(r.labelBgStyle),
        rx: r.labelBgBorderRadius,
        ry: r.labelBgBorderRadius
      }, null, 12, Ch)) : pe("", !0),
      K("text", ao(r.$attrs, {
        ref_key: "el",
        ref: n,
        class: "vue-flow__edge-text",
        y: t.value.height / 2,
        dy: "0.3em",
        style: r.labelStyle
      }), [
        Te(r.$slots, "default", {}, () => [
          typeof r.label != "string" ? (H(), De(Nt(r.label), { key: 0 })) : (H(), ee(Ae, { key: 1 }, [
            Qn(Me(r.label), 1)
          ], 64))
        ])
      ], 16, Mh)
    ], 8, kh));
  }
}), Ih = ["id", "d", "marker-end", "marker-start"], Ah = ["d", "stroke-width"], Ph = {
  name: "BaseEdge",
  inheritAttrs: !1,
  compatConfig: { MODE: 3 }
}, Ro = /* @__PURE__ */ Ne({
  ...Ph,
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
      K("path", ao(V(r), {
        id: s.id,
        ref_key: "pathEl",
        ref: n,
        d: s.path,
        class: "vue-flow__edge-path",
        "marker-end": s.markerEnd,
        "marker-start": s.markerStart
      }), null, 16, Ih),
      s.interactionWidth ? (H(), ee("path", {
        key: 0,
        ref_key: "interactionEl",
        ref: o,
        fill: "none",
        d: s.path,
        "stroke-width": s.interactionWidth,
        "stroke-opacity": 0,
        class: "vue-flow__edge-interaction"
      }, null, 8, Ah)) : pe("", !0),
      s.label && s.labelX && s.labelY ? (H(), De(Dh, {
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
      }, null, 8, ["x", "y", "label", "label-show-bg", "label-bg-style", "label-bg-padding", "label-bg-border-radius", "label-style"])) : pe("", !0)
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
function Un(e, t) {
  return e >= 0 ? 0.5 * e : t * 25 * Math.sqrt(-e);
}
function Yr({ pos: e, x1: t, y1: n, x2: o, y2: i, c: r }) {
  let s, a;
  switch (e) {
    case ae.Left:
      s = t - Un(t - o, r), a = n;
      break;
    case ae.Right:
      s = t + Un(o - t, r), a = n;
      break;
    case ae.Top:
      s = t, a = n - Un(n - i, r);
      break;
    case ae.Bottom:
      s = t, a = n + Un(i - n, r);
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
  }), [f, v, m, E] = ba({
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
    f,
    v,
    m,
    E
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
  }), [d, f, v, m] = ba({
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
    f,
    v,
    m
  ];
}
const Xr = {
  [ae.Left]: { x: -1, y: 0 },
  [ae.Right]: { x: 1, y: 0 },
  [ae.Top]: { x: 0, y: -1 },
  [ae.Bottom]: { x: 0, y: 1 }
};
function Oh({
  source: e,
  sourcePosition: t = ae.Bottom,
  target: n
}) {
  return t === ae.Left || t === ae.Right ? e.x < n.x ? { x: 1, y: 0 } : { x: -1, y: 0 } : e.y < n.y ? { x: 0, y: 1 } : { x: 0, y: -1 };
}
function Gr(e, t) {
  return Math.sqrt((t.x - e.x) ** 2 + (t.y - e.y) ** 2);
}
function zh({
  source: e,
  sourcePosition: t = ae.Bottom,
  target: n,
  targetPosition: o = ae.Top,
  center: i,
  offset: r
}) {
  const s = Xr[t], a = Xr[o], l = { x: e.x + s.x * r, y: e.y + s.y * r }, u = { x: n.x + a.x * r, y: n.y + a.y * r }, c = Oh({
    source: l,
    sourcePosition: t,
    target: u
  }), d = c.x !== 0 ? "x" : "y", f = c[d];
  let v, m, E;
  const k = { x: 0, y: 0 }, x = { x: 0, y: 0 }, [O, y, S, L] = wa({
    sourceX: e.x,
    sourceY: e.y,
    targetX: n.x,
    targetY: n.y
  });
  if (s[d] * a[d] === -1) {
    m = i.x ?? O, E = i.y ?? y;
    const F = [
      { x: m, y: l.y },
      { x: m, y: u.y }
    ], X = [
      { x: l.x, y: E },
      { x: u.x, y: E }
    ];
    s[d] === f ? v = d === "x" ? F : X : v = d === "x" ? X : F;
  } else {
    const F = [{ x: l.x, y: u.y }], X = [{ x: u.x, y: l.y }];
    if (d === "x" ? v = s.x === f ? X : F : v = s.y === f ? F : X, t === o) {
      const oe = Math.abs(e[d] - n[d]);
      if (oe <= r) {
        const h = Math.min(r - 1, r - oe);
        s[d] === f ? k[d] = (l[d] > e[d] ? -1 : 1) * h : x[d] = (u[d] > n[d] ? -1 : 1) * h;
      }
    }
    if (t !== o) {
      const oe = d === "x" ? "y" : "x", h = s[d] === a[oe], C = l[oe] > u[oe], p = l[oe] < u[oe];
      (s[d] === 1 && (!h && C || h && p) || s[d] !== 1 && (!h && p || h && C)) && (v = d === "x" ? F : X);
    }
    const ie = { x: l.x + k.x, y: l.y + k.y }, Y = { x: u.x + x.x, y: u.y + x.y }, G = Math.max(Math.abs(ie.x - v[0].x), Math.abs(Y.x - v[0].x)), T = Math.max(Math.abs(ie.y - v[0].y), Math.abs(Y.y - v[0].y));
    G >= T ? (m = (ie.x + Y.x) / 2, E = v[0].y) : (m = v[0].x, E = (ie.y + Y.y) / 2);
  }
  return [[
    e,
    { x: l.x + k.x, y: l.y + k.y },
    ...v,
    { x: u.x + x.x, y: u.y + x.y },
    n
  ], m, E, S, L];
}
function Rh(e, t, n, o) {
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
  } = e, [d, f, v, m, E] = zh({
    source: { x: t, y: n },
    sourcePosition: o,
    target: { x: i, y: r },
    targetPosition: s,
    center: { x: l, y: u },
    offset: c
  });
  return [d.reduce((x, O, y) => {
    let S;
    return y > 0 && y < d.length - 1 ? S = Rh(d[y - 1], O, d[y + 1], a) : S = `${y === 0 ? "M" : "L"}${O.x} ${O.y}`, x += S, x;
  }, ""), f, v, m, E];
}
function Bh(e) {
  const { sourceX: t, sourceY: n, targetX: o, targetY: i } = e, [r, s, a, l] = wa({
    sourceX: t,
    sourceY: n,
    targetX: o,
    targetY: i
  });
  return [`M ${t},${n}L ${o},${i}`, r, s, a, l];
}
const Lh = Ne({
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
      const [n, o, i] = Bh(e);
      return Se(Ro, {
        path: n,
        labelX: o,
        labelY: i,
        ...t,
        ...e
      });
    };
  }
}), Vh = Lh, Hh = Ne({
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
      return Se(Ro, {
        path: n,
        labelX: o,
        labelY: i,
        ...t,
        ...e
      });
    };
  }
}), xa = Hh, Fh = Ne({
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
}), Yh = Fh, Uh = Ne({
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
      return Se(Ro, {
        path: n,
        labelX: o,
        labelY: i,
        ...t,
        ...e
      });
    };
  }
}), Xh = Uh, Gh = Ne({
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
      return Se(Ro, {
        path: n,
        labelX: o,
        labelY: i,
        ...t,
        ...e
      });
    };
  }
}), qh = Gh, Zh = {
  input: Nh,
  default: xh,
  output: Sh
}, Kh = {
  default: Xh,
  straight: Vh,
  step: Yh,
  smoothstep: xa,
  simplebezier: qh
};
function Wh(e, t, n) {
  const o = ue(() => (E) => t.value.get(E)), i = ue(() => (E) => n.value.get(E)), r = ue(() => {
    const E = {
      ...Kh,
      ...e.edgeTypes
    }, k = Object.keys(E);
    for (const x of e.edges)
      x.type && !k.includes(x.type) && (E[x.type] = x.type);
    return E;
  }), s = ue(() => {
    const E = {
      ...Zh,
      ...e.nodeTypes
    }, k = Object.keys(E);
    for (const x of e.nodes)
      x.type && !k.includes(x.type) && (E[x.type] = x.type);
    return E;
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
      const E = [];
      for (const k of e.edges) {
        const x = t.value.get(k.source), O = t.value.get(k.target);
        Gf({
          sourcePos: x.computedPosition || { x: 0, y: 0 },
          targetPos: O.computedPosition || { x: 0, y: 0 },
          sourceWidth: x.dimensions.width,
          sourceHeight: x.dimensions.height,
          targetWidth: O.dimensions.width,
          targetHeight: O.dimensions.height,
          width: e.dimensions.width,
          height: e.dimensions.height,
          viewport: e.viewport
        }) && E.push(k);
      }
      return E;
    }
    return e.edges;
  }), u = ue(() => [...a.value, ...l.value]), c = ue(() => {
    const E = [];
    for (const k of e.nodes)
      k.selected && E.push(k);
    return E;
  }), d = ue(() => {
    const E = [];
    for (const k of e.edges)
      k.selected && E.push(k);
    return E;
  }), f = ue(() => [
    ...c.value,
    ...d.value
  ]), v = ue(() => {
    const E = [];
    for (const k of e.nodes)
      k.dimensions.width && k.dimensions.height && k.handleBounds !== void 0 && E.push(k);
    return E;
  }), m = ue(
    () => a.value.length > 0 && v.value.length === a.value.length
  );
  return {
    getNode: o,
    getEdge: i,
    getElements: u,
    getEdgeTypes: r,
    getNodeTypes: s,
    getEdges: l,
    getNodes: a,
    getSelectedElements: f,
    getSelectedNodes: c,
    getSelectedEdges: d,
    getNodesInitialized: v,
    areNodesInitialized: m
  };
}
class Mt {
  constructor() {
    this.currentId = 0, this.flows = /* @__PURE__ */ new Map();
  }
  static getInstance() {
    var t;
    const n = (t = tn()) == null ? void 0 : t.appContext.app, o = n?.config.globalProperties.$vueFlowStorage ?? Mt.instance;
    return Mt.instance = o ?? new Mt(), n && (n.config.globalProperties.$vueFlowStorage = Mt.instance), Mt.instance;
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
    for (const [f, v] of Object.entries(i.hooks)) {
      const m = `on${f.charAt(0).toUpperCase() + f.slice(1)}`;
      r[m] = v.on;
    }
    const s = {};
    for (const [f, v] of Object.entries(i.hooks))
      s[f] = v.trigger;
    const a = ue(() => {
      const f = /* @__PURE__ */ new Map();
      for (const v of i.nodes)
        f.set(v.id, v);
      return f;
    }), l = ue(() => {
      const f = /* @__PURE__ */ new Map();
      for (const v of i.edges)
        f.set(v.id, v);
      return f;
    }), u = Wh(i, a, l), c = bh(i, a, l);
    c.setState({ ...i, ...n });
    const d = {
      ...r,
      ...u,
      ...c,
      ...Hl(i),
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
function Ce(e) {
  const t = Mt.getInstance(), n = ps(), o = typeof e == "object", i = o ? e : { id: e }, r = i.id, s = r ?? n?.vueFlowId;
  let a;
  if (n) {
    const l = Ht(Fr, null);
    typeof l < "u" && l !== null && (!s || l.id === s) && (a = l);
  }
  if (a || s && (a = t.get(s)), !a || s && a.id !== s) {
    const l = r ?? t.getId(), u = t.create(l, i);
    a = u, (n ?? gs(!0)).run(() => {
      ke(
        u.applyDefault,
        (d, f, v) => {
          const m = (k) => {
            u.applyNodeChanges(k);
          }, E = (k) => {
            u.applyEdgeChanges(k);
          };
          d ? (u.onNodesChange(m), u.onEdgesChange(E)) : (u.hooks.value.nodesChange.off(m), u.hooks.value.edgesChange.off(E)), v(() => {
            u.hooks.value.nodesChange.off(m), u.hooks.value.edgesChange.off(E);
          });
        },
        { immediate: !0 }
      ), gn(() => {
        if (a) {
          const d = t.get(a.id);
          d ? d.$destroy() : Dn(`No store instance found for id ${a.id} in storage.`);
        }
      });
    });
  } else
    o && a.setState(i);
  if (n && (zt(Fr, a), n.vueFlowId = a.id), o) {
    const l = tn();
    l?.type.name !== "VueFlow" && a.emits.error(new ze(Pe.USEVUEFLOW_OPTIONS));
  }
  return a;
}
function Qh(e) {
  const { emits: t, dimensions: n } = Ce();
  let o;
  rt(() => {
    const i = () => {
      var r, s;
      if (!e.value || !(((s = (r = e.value).checkVisibility) == null ? void 0 : s.call(r)) ?? !0))
        return;
      const a = Do(e.value);
      (a.width === 0 || a.height === 0) && t.error(new ze(Pe.MISSING_VIEWPORT_DIMENSIONS)), n.value = { width: a.width || 500, height: a.height || 500 };
    };
    i(), window.addEventListener("resize", i), e.value && (o = new ResizeObserver(() => i()), o.observe(e.value)), No(() => {
      window.removeEventListener("resize", i), o && e.value && o.unobserve(e.value);
    });
  });
}
const Jh = {
  name: "UserSelection",
  compatConfig: { MODE: 3 }
}, jh = /* @__PURE__ */ Ne({
  ...Jh,
  props: {
    userSelectionRect: {}
  },
  setup(e) {
    return (t, n) => (H(), ee("div", {
      class: "vue-flow__selection vue-flow__container",
      style: Le({
        width: `${t.userSelectionRect.width}px`,
        height: `${t.userSelectionRect.height}px`,
        transform: `translate(${t.userSelectionRect.x}px, ${t.userSelectionRect.y}px)`
      })
    }, null, 4));
  }
}), ev = ["tabIndex"], tv = {
  name: "NodesSelection",
  compatConfig: { MODE: 3 }
}, nv = /* @__PURE__ */ Ne({
  ...tv,
  setup(e) {
    const { emits: t, viewport: n, getSelectedNodes: o, noPanClassName: i, disableKeyboardA11y: r, userSelectionActive: s } = Ce(), a = ya(), l = Ee(null), u = pa({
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
    function f(m) {
      t.selectionContextMenu({ event: m, nodes: o.value });
    }
    function v(m) {
      r.value || Gt[m.key] && (m.preventDefault(), a(
        {
          x: Gt[m.key].x,
          y: Gt[m.key].y
        },
        m.shiftKey
      ));
    }
    return (m, E) => !V(s) && c.value.width && c.value.height ? (H(), ee("div", {
      key: 0,
      class: Ve(["vue-flow__nodesselection vue-flow__container", V(i)]),
      style: Le({ transform: `translate(${V(n).x}px,${V(n).y}px) scale(${V(n).zoom})` })
    }, [
      K("div", {
        ref_key: "el",
        ref: l,
        class: Ve([{ dragging: V(u) }, "vue-flow__nodesselection-rect"]),
        style: Le(d.value),
        tabIndex: V(r) ? void 0 : -1,
        onContextmenu: f,
        onKeydown: v
      }, null, 46, ev)
    ], 6)) : pe("", !0);
  }
});
function ov(e, t) {
  return {
    x: e.clientX - t.left,
    y: e.clientY - t.top
  };
}
const iv = {
  name: "Pane",
  compatConfig: { MODE: 3 }
}, rv = /* @__PURE__ */ Ne({
  ...iv,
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
      removeNodes: f,
      removeEdges: v,
      selectionMode: m,
      deleteKeyCode: E,
      multiSelectionKeyCode: k,
      multiSelectionActive: x,
      edgeLookup: O,
      nodeLookup: y,
      connectionLookup: S,
      defaultEdgeOptions: L,
      connectionStartHandle: U,
      panOnDrag: F
    } = Ce(), X = $t(null), ie = $t(/* @__PURE__ */ new Set()), Y = $t(/* @__PURE__ */ new Set()), G = $t(null), T = xe(() => l.value && (e.isSelecting || r.value)), oe = xe(() => U.value !== null);
    let h = !1, C = !1;
    const p = pn(E, { actInsideInputWithModifier: !1 }), P = pn(k);
    ke(p, (q) => {
      q && (f(d.value), v(c.value), u.value = !1);
    }), ke(P, (q) => {
      x.value = q;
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
      var W, J, ce;
      if (G.value = ((W = t.value) == null ? void 0 : W.getBoundingClientRect()) ?? null, !l.value || !e.isSelecting || q.button !== 0 || q.target !== X.value || !G.value)
        return;
      (ce = (J = q.target) == null ? void 0 : J.setPointerCapture) == null || ce.call(J, q.pointerId);
      const { x: _e, y: ge } = ov(q, G.value);
      C = !0, h = !1, s(), a.value = {
        width: 0,
        height: 0,
        startX: _e,
        startY: ge,
        x: _e,
        y: ge
      }, i.selectionStart(q);
    }
    function j(q) {
      var W;
      if (!G.value || !a.value)
        return;
      h = !0;
      const { x: J, y: ce } = tt(q, G.value), { startX: _e = 0, startY: ge = 0 } = a.value, be = {
        startX: _e,
        startY: ge,
        x: J < _e ? J : _e,
        y: ce < ge ? ce : ge,
        width: Math.abs(J - _e),
        height: Math.abs(ce - ge)
      }, de = ie.value, fe = Y.value;
      ie.value = new Set(
        sa(n.value, be, o.value, m.value === Yi.Partial, !0).map(
          (g) => g.id
        )
      ), Y.value = /* @__PURE__ */ new Set();
      const _ = ((W = L.value) == null ? void 0 : W.selectable) ?? !0;
      for (const g of ie.value) {
        const $ = S.value.get(g);
        if ($)
          for (const { edgeId: I } of $.values()) {
            const D = O.value.get(I);
            D && (D.selectable ?? _) && Y.value.add(I);
          }
      }
      if (!Hr(de, ie.value)) {
        const g = _t(y.value, ie.value, !0);
        i.nodesChange(g);
      }
      if (!Hr(fe, Y.value)) {
        const g = _t(O.value, Y.value);
        i.edgesChange(g);
      }
      a.value = be, r.value = !0, u.value = !1;
    }
    function se(q) {
      var W;
      q.button !== 0 || !C || ((W = q.target) == null || W.releasePointerCapture(q.pointerId), !r.value && a.value && q.target === X.value && z(q), r.value = !1, a.value = null, u.value = ie.value.size > 0, i.selectionEnd(q), e.selectionKeyPressed && (h = !1), C = !1);
    }
    return (q, W) => (H(), ee("div", {
      ref_key: "container",
      ref: X,
      class: Ve(["vue-flow__pane vue-flow__container", { selection: q.isSelecting }]),
      onClick: W[0] || (W[0] = (J) => T.value ? void 0 : M(z, X.value)(J)),
      onContextmenu: W[1] || (W[1] = (J) => M(A, X.value)(J)),
      onWheelPassive: W[2] || (W[2] = (J) => M(R, X.value)(J)),
      onPointerenter: W[3] || (W[3] = (J) => T.value ? void 0 : V(i).paneMouseEnter(J)),
      onPointerdown: W[4] || (W[4] = (J) => T.value ? Z(J) : V(i).paneMouseMove(J)),
      onPointermove: W[5] || (W[5] = (J) => T.value ? j(J) : V(i).paneMouseMove(J)),
      onPointerup: W[6] || (W[6] = (J) => T.value ? se(J) : void 0),
      onPointerleave: W[7] || (W[7] = (J) => V(i).paneMouseLeave(J))
    }, [
      Te(q.$slots, "default"),
      V(r) && V(a) ? (H(), De(jh, {
        key: 0,
        "user-selection-rect": V(a)
      }, null, 8, ["user-selection-rect"])) : pe("", !0),
      V(u) && V(d).length ? (H(), De(nv, { key: 1 })) : pe("", !0)
    ], 34));
  }
}), sv = {
  name: "Transform",
  compatConfig: { MODE: 3 }
}, av = /* @__PURE__ */ Ne({
  ...sv,
  setup(e) {
    const { viewport: t, fitViewOnInit: n, fitViewOnInitDone: o } = Ce(), i = ue(() => n.value ? !o.value : !1), r = ue(() => `translate(${t.value.x}px,${t.value.y}px) scale(${t.value.zoom})`);
    return (s, a) => (H(), ee("div", {
      class: "vue-flow__transformationpane vue-flow__container",
      style: Le({ transform: r.value, opacity: i.value ? 0 : void 0 })
    }, [
      Te(s.$slots, "default")
    ], 4));
  }
}), lv = {
  name: "Viewport",
  compatConfig: { MODE: 3 }
}, uv = /* @__PURE__ */ Ne({
  ...lv,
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
      zoomOnDoubleClick: f,
      zoomOnPinch: v,
      zoomOnScroll: m,
      preventScrolling: E,
      noWheelClassName: k,
      noPanClassName: x,
      emits: O,
      connectionStartHandle: y,
      userSelectionActive: S,
      paneDragging: L,
      d3Zoom: U,
      d3Selection: F,
      d3ZoomHandler: X,
      viewport: ie,
      viewportRef: Y,
      paneClickDistance: G
    } = Ce();
    Qh(Y);
    const T = $t(!1), oe = $t(!1);
    let h = null, C = !1, p = 0, P = {
      x: 0,
      y: 0,
      zoom: 0
    };
    const M = pn(a), z = pn(s), A = pn(r), R = xe(
      () => (!z.value || z.value && s.value === !0) && (M.value || d.value)
    ), Z = xe(() => M.value || l.value), j = xe(() => s.value === !0 && R.value !== !0), se = xe(
      () => z.value && s.value !== !0 || S.value || j.value
    ), q = xe(() => y.value !== null);
    rt(() => {
      if (!Y.value) {
        Dn("Viewport element is missing");
        return;
      }
      const ge = Y.value, be = ge.getBoundingClientRect(), de = Nf().clickDistance(G.value).scaleExtent([t.value, n.value]).translateExtent(i.value), fe = Ze(ge).call(de), _ = fe.on("wheel.zoom"), g = Wt.translate(o.value.x ?? 0, o.value.y ?? 0).scale(Lt(o.value.zoom ?? 1, t.value, n.value)), $ = [
        [0, 0],
        [be.width, be.height]
      ], I = de.constrain()(g, $, i.value);
      de.transform(fe, I), de.wheelDelta(bi), U.value = de, F.value = fe, X.value = _, ie.value = { x: I.x, y: I.y, zoom: I.k }, de.on("start", (D) => {
        var Q;
        if (!D.sourceEvent)
          return null;
        p = D.sourceEvent.button, T.value = !0;
        const te = ce(D.transform);
        ((Q = D.sourceEvent) == null ? void 0 : Q.type) === "mousedown" && (L.value = !0), P = te, O.viewportChangeStart(te), O.moveStart({ event: D, flowTransform: te });
      }), de.on("end", (D) => {
        if (!D.sourceEvent)
          return null;
        if (T.value = !1, L.value = !1, W(R.value, p ?? 0) && !C && O.paneContextMenu(D.sourceEvent), C = !1, J(P, D.transform)) {
          const Q = ce(D.transform);
          P = Q, O.viewportChangeEnd(Q), O.moveEnd({ event: D, flowTransform: Q });
        }
      }), de.filter((D) => {
        var Q;
        const te = A.value || m.value, le = v.value && D.ctrlKey, re = D.button, he = D.type === "wheel";
        if (re === 1 && D.type === "mousedown" && (_e(D, "vue-flow__node") || _e(D, "vue-flow__edge")))
          return !0;
        if (!R.value && !te && !Z.value && !f.value && !v.value || S.value || q.value && !he || !f.value && D.type === "dblclick" || _e(D, k.value) && he || _e(D, x.value) && (!he || Z.value && he && !A.value) || !v.value && D.ctrlKey && he || !te && !Z.value && !le && he)
          return !1;
        if (!v && D.type === "touchstart" && ((Q = D.touches) == null ? void 0 : Q.length) > 1)
          return D.preventDefault(), !1;
        if (!R.value && (D.type === "mousedown" || D.type === "touchstart") || j.value && Array.isArray(d.value) && d.value.includes(0) && re === 0 || Array.isArray(d.value) && !d.value.includes(re) && (D.type === "mousedown" || D.type === "touchstart"))
          return !1;
        const ye = Array.isArray(d.value) && d.value.includes(re) || s.value === !0 && Array.isArray(d.value) && !d.value.includes(0) || !re || re <= 1;
        return (!D.ctrlKey || M.value || he) && ye;
      }), ke(
        [S, R],
        () => {
          S.value && !T.value ? de.on("zoom", null) : S.value || de.on("zoom", (D) => {
            ie.value = { x: D.transform.x, y: D.transform.y, zoom: D.transform.k };
            const Q = ce(D.transform);
            C = W(R.value, p ?? 0), O.viewportChange(Q), O.move({ event: D, flowTransform: Q });
          });
        },
        { immediate: !0 }
      ), ke(
        [S, Z, u, A, v, E, k],
        () => {
          Z.value && !A.value && !S.value ? fe.on(
            "wheel.zoom",
            (D) => {
              if (_e(D, k.value))
                return !1;
              const Q = A.value || m.value, te = v.value && D.ctrlKey;
              if (!(!E.value || Z.value || Q || te))
                return !1;
              D.preventDefault(), D.stopImmediatePropagation();
              const re = fe.property("__zoom").k || 1, he = xn();
              if (!M.value && D.ctrlKey && v.value && he) {
                const Pn = je(D), Ho = bi(D), Fo = re * 2 ** Ho;
                de.scaleTo(fe, Fo, Pn, D);
                return;
              }
              const ye = D.deltaMode === 1 ? 20 : 1;
              let $e = u.value === vn.Vertical ? 0 : D.deltaX * ye, qe = u.value === vn.Horizontal ? 0 : D.deltaY * ye;
              !he && D.shiftKey && u.value !== vn.Vertical && !$e && qe && ($e = qe, qe = 0), de.translateBy(
                fe,
                -($e / re) * c.value,
                -(qe / re) * c.value
              );
              const Be = ce(fe.property("__zoom"));
              h && clearTimeout(h), oe.value ? (O.move({ event: D, flowTransform: Be }), O.viewportChange(Be), h = setTimeout(() => {
                O.moveEnd({ event: D, flowTransform: Be }), O.viewportChangeEnd(Be), oe.value = !1;
              }, 150)) : (oe.value = !0, O.moveStart({ event: D, flowTransform: Be }), O.viewportChangeStart(Be));
            },
            { passive: !1 }
          ) : typeof _ < "u" && fe.on(
            "wheel.zoom",
            function(D, Q) {
              const te = !E.value && D.type === "wheel" && !D.ctrlKey, le = A.value || m.value, re = v.value && D.ctrlKey;
              if (!le && !l.value && !re && D.type === "wheel" || te || _e(D, k.value))
                return null;
              D.preventDefault(), _.call(this, D, Q);
            },
            { passive: !1 }
          );
        },
        { immediate: !0 }
      );
    });
    function W(ge, be) {
      return be === 2 && Array.isArray(ge) && ge.includes(2);
    }
    function J(ge, be) {
      return ge.x !== be.x && !Number.isNaN(be.x) || ge.y !== be.y && !Number.isNaN(be.y) || ge.zoom !== be.k && !Number.isNaN(be.k);
    }
    function ce(ge) {
      return {
        x: ge.x,
        y: ge.y,
        zoom: ge.k
      };
    }
    function _e(ge, be) {
      return ge.target.closest(`.${be}`);
    }
    return (ge, be) => (H(), ee("div", {
      ref_key: "viewportRef",
      ref: Y,
      class: "vue-flow__viewport vue-flow__container"
    }, [
      Oe(rv, {
        "is-selecting": se.value,
        "selection-key-pressed": V(z),
        class: Ve({
          connecting: q.value,
          dragging: V(L),
          draggable: V(d) === !0 || Array.isArray(V(d)) && V(d).includes(0)
        })
      }, {
        default: Ye(() => [
          Oe(av, null, {
            default: Ye(() => [
              Te(ge.$slots, "default")
            ]),
            _: 3
          })
        ]),
        _: 3
      }, 8, ["is-selecting", "selection-key-pressed", "class"])
    ], 512));
  }
}), cv = ["id"], dv = ["id"], fv = ["id"], hv = {
  name: "A11yDescriptions",
  compatConfig: { MODE: 3 }
}, vv = /* @__PURE__ */ Ne({
  ...hv,
  setup(e) {
    const { id: t, disableKeyboardA11y: n, ariaLiveMessage: o } = Ce();
    return (i, r) => (H(), ee(Ae, null, [
      K("div", {
        id: `${V(Qs)}-${V(t)}`,
        style: { display: "none" }
      }, " Press enter or space to select a node. " + Me(V(n) ? "" : "You can then use the arrow keys to move the node around.") + " You can then use the arrow keys to move the node around, press delete to remove it and press escape to cancel. ", 9, cv),
      K("div", {
        id: `${V(Js)}-${V(t)}`,
        style: { display: "none" }
      }, " Press enter or space to select an edge. You can then press delete to remove it or press escape to cancel. ", 8, dv),
      V(n) ? pe("", !0) : (H(), ee("div", {
        key: 0,
        id: `${V(If)}-${V(t)}`,
        "aria-live": "assertive",
        "aria-atomic": "true",
        style: { position: "absolute", width: "1px", height: "1px", margin: "-1px", border: "0", padding: "0", overflow: "hidden", clip: "rect(0px, 0px, 0px, 0px)", "clip-path": "inset(100%)" }
      }, Me(V(o)), 9, fv))
    ], 64));
  }
});
function pv() {
  const e = Ce();
  ke(
    () => e.viewportHelper.value.viewportInitialized,
    (t) => {
      t && setTimeout(() => {
        e.emits.init(e), e.emits.paneReady(e);
      }, 1);
    }
  );
}
function gv(e, t, n) {
  return n === ae.Left ? e - t : n === ae.Right ? e + t : e;
}
function mv(e, t, n) {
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
    cx: gv(t, e, o),
    cy: mv(n, e, o),
    r: e,
    stroke: "transparent",
    fill: "transparent"
  });
};
qi.props = ["radius", "centerX", "centerY", "position", "type"];
qi.compatConfig = { MODE: 3 };
const qr = qi, yv = Ne({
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
      isValidConnection: f,
      multiSelectionActive: v,
      disableKeyboardA11y: m,
      elementsSelectable: E,
      edgesUpdatable: k,
      edgesFocusable: x,
      hooks: O
    } = Ce(), y = ue(() => c(e.id)), { emit: S, on: L } = lh(y.value, r), U = Ht(Ao), F = tn(), X = Ee(!1), ie = Ee(!1), Y = Ee(""), G = Ee(null), T = Ee("source"), oe = Ee(null), h = xe(
      () => typeof y.value.selectable > "u" ? E.value : y.value.selectable
    ), C = xe(() => typeof y.value.updatable > "u" ? k.value : y.value.updatable), p = xe(() => typeof y.value.focusable > "u" ? x.value : y.value.focusable);
    zt(rh, e.id), zt(sh, oe);
    const P = ue(() => y.value.class instanceof Function ? y.value.class(y.value) : y.value.class), M = ue(() => y.value.style instanceof Function ? y.value.style(y.value) : y.value.style), z = ue(() => {
      const g = y.value.type || "default", $ = U?.[`edge-${g}`];
      if ($)
        return $;
      let I = y.value.template ?? l.value[g];
      if (typeof I == "string" && F) {
        const D = Object.keys(F.appContext.components);
        D && D.includes(g) && (I = _s(g, !1));
      }
      return I && typeof I != "string" ? I : (r.error(new ze(Pe.EDGE_TYPE_MISSING, I)), !1);
    }), { handlePointerDown: A } = ga({
      nodeId: Y,
      handleId: G,
      type: T,
      isValidConnection: f,
      edgeUpdaterType: T,
      onEdgeUpdate: j,
      onEdgeUpdateEnd: se
    });
    return () => {
      const g = d(y.value.source), $ = d(y.value.target), I = "pathOptions" in y.value ? y.value.pathOptions : {};
      if (!g && !$)
        return r.error(new ze(Pe.EDGE_SOURCE_TARGET_MISSING, y.value.id, y.value.source, y.value.target)), null;
      if (!g)
        return r.error(new ze(Pe.EDGE_SOURCE_MISSING, y.value.id, y.value.source)), null;
      if (!$)
        return r.error(new ze(Pe.EDGE_TARGET_MISSING, y.value.id, y.value.target)), null;
      if (!y.value || y.value.hidden || g.hidden || $.hidden)
        return null;
      let D;
      o.value === Et.Strict ? D = g.handleBounds.source : D = [...g.handleBounds.source || [], ...g.handleBounds.target || []];
      const Q = Or(D, y.value.sourceHandle);
      let te;
      o.value === Et.Strict ? te = $.handleBounds.target : te = [...$.handleBounds.target || [], ...$.handleBounds.source || []];
      const le = Or(te, y.value.targetHandle), re = Q?.position || ae.Bottom, he = le?.position || ae.Top, { x: ye, y: $e } = Qt(g, Q, re), { x: qe, y: Be } = Qt($, le, he);
      return y.value.sourceX = ye, y.value.sourceY = $e, y.value.targetX = qe, y.value.targetY = Be, Se(
        "g",
        {
          ref: oe,
          key: e.id,
          "data-id": e.id,
          class: [
            "vue-flow__edge",
            `vue-flow__edge-${z.value === !1 ? "default" : y.value.type || "default"}`,
            a.value,
            P.value,
            {
              updating: X.value,
              selected: y.value.selected,
              animated: y.value.animated,
              inactive: !h.value && !O.value.edgeClick.hasListeners()
            }
          ],
          tabIndex: p.value ? 0 : void 0,
          "aria-label": y.value.ariaLabel === null ? void 0 : y.value.ariaLabel ?? `Edge from ${y.value.source} to ${y.value.target}`,
          "aria-describedby": p.value ? `${Js}-${t}` : void 0,
          "aria-roledescription": "edge",
          role: p.value ? "group" : "img",
          ...y.value.domAttributes,
          onClick: W,
          onContextmenu: J,
          onDblclick: ce,
          onMouseenter: _e,
          onMousemove: ge,
          onMouseleave: be,
          onKeyDown: p.value ? _ : void 0
        },
        [
          ie.value ? null : Se(z.value === !1 ? l.value.default : z.value, {
            id: e.id,
            sourceNode: g,
            targetNode: $,
            source: y.value.source,
            target: y.value.target,
            type: y.value.type,
            updatable: C.value,
            selected: y.value.selected,
            animated: y.value.animated,
            label: y.value.label,
            labelStyle: y.value.labelStyle,
            labelShowBg: y.value.labelShowBg,
            labelBgStyle: y.value.labelBgStyle,
            labelBgPadding: y.value.labelBgPadding,
            labelBgBorderRadius: y.value.labelBgBorderRadius,
            data: y.value.data,
            events: { ...y.value.events, ...L },
            style: M.value,
            markerStart: `url('#${En(y.value.markerStart, t)}')`,
            markerEnd: `url('#${En(y.value.markerEnd, t)}')`,
            sourcePosition: re,
            targetPosition: he,
            sourceX: ye,
            sourceY: $e,
            targetX: qe,
            targetY: Be,
            sourceHandleId: y.value.sourceHandle,
            targetHandleId: y.value.targetHandle,
            interactionWidth: y.value.interactionWidth,
            ...I
          }),
          [
            C.value === "source" || C.value === !0 ? [
              Se(
                "g",
                {
                  onMousedown: de,
                  onMouseenter: R,
                  onMouseout: Z
                },
                Se(qr, {
                  position: re,
                  centerX: ye,
                  centerY: $e,
                  radius: i.value,
                  type: "source",
                  "data-type": "source"
                })
              )
            ] : null,
            C.value === "target" || C.value === !0 ? [
              Se(
                "g",
                {
                  onMousedown: fe,
                  onMouseenter: R,
                  onMouseout: Z
                },
                Se(qr, {
                  position: he,
                  centerX: qe,
                  centerY: Be,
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
    function j(g, $) {
      S.update({ event: g, edge: y.value, connection: $ });
    }
    function se(g) {
      S.updateEnd({ event: g, edge: y.value }), ie.value = !1;
    }
    function q(g, $) {
      g.button === 0 && (ie.value = !0, Y.value = $ ? y.value.target : y.value.source, G.value = ($ ? y.value.targetHandle : y.value.sourceHandle) ?? null, T.value = $ ? "target" : "source", S.updateStart({ event: g, edge: y.value }), A(g));
    }
    function W(g) {
      var $;
      const I = { event: g, edge: y.value };
      h.value && (s.value = !1, y.value.selected && v.value ? (u([y.value]), ($ = oe.value) == null || $.blur()) : n([y.value])), S.click(I);
    }
    function J(g) {
      S.contextMenu({ event: g, edge: y.value });
    }
    function ce(g) {
      S.doubleClick({ event: g, edge: y.value });
    }
    function _e(g) {
      S.mouseEnter({ event: g, edge: y.value });
    }
    function ge(g) {
      S.mouseMove({ event: g, edge: y.value });
    }
    function be(g) {
      S.mouseLeave({ event: g, edge: y.value });
    }
    function de(g) {
      q(g, !0);
    }
    function fe(g) {
      q(g, !1);
    }
    function _(g) {
      var $;
      !m.value && js.includes(g.key) && h.value && (g.key === "Escape" ? (($ = oe.value) == null || $.blur(), u([c(e.id)])) : n([c(e.id)]));
    }
  }
}), _v = yv, wv = Ne({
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
    } = Ce(), f = (e = Ht(Ao)) == null ? void 0 : e["connection-line"], v = ue(() => {
      var O;
      return d((O = o.value) == null ? void 0 : O.nodeId);
    }), m = ue(() => {
      var O;
      return d((O = i.value) == null ? void 0 : O.nodeId) ?? null;
    }), E = ue(() => ({
      x: (r.value.x - c.value.x) / c.value.zoom,
      y: (r.value.y - c.value.y) / c.value.zoom
    })), k = ue(
      () => l.value.markerStart ? `url(#${En(l.value.markerStart, t)})` : ""
    ), x = ue(
      () => l.value.markerEnd ? `url(#${En(l.value.markerEnd, t)})` : ""
    );
    return () => {
      var O, y, S;
      if (!v.value || !o.value)
        return null;
      const L = o.value.id, U = o.value.type, F = v.value.handleBounds;
      let X = F?.[U] ?? [];
      if (n.value === Et.Loose) {
        const M = F?.[U === "source" ? "target" : "source"] ?? [];
        X = [...X, ...M];
      }
      if (!X)
        return null;
      const ie = (L ? X.find((M) => M.id === L) : X[0]) ?? null, Y = ie?.position ?? ae.Top, { x: G, y: T } = Qt(v.value, ie, Y);
      let oe = null;
      m.value && (n.value === Et.Strict ? oe = ((O = m.value.handleBounds[U === "source" ? "target" : "source"]) == null ? void 0 : O.find(
        (M) => {
          var z;
          return M.id === ((z = i.value) == null ? void 0 : z.id);
        }
      )) || null : oe = ((y = [...m.value.handleBounds.source ?? [], ...m.value.handleBounds.target ?? []]) == null ? void 0 : y.find(
        (M) => {
          var z;
          return M.id === ((z = i.value) == null ? void 0 : z.id);
        }
      )) || null);
      const h = ((S = i.value) == null ? void 0 : S.position) ?? (Y ? $i[Y] : null);
      if (!Y || !h)
        return null;
      const C = s.value ?? l.value.type ?? kt.Bezier;
      let p = "";
      const P = {
        sourceX: G,
        sourceY: T,
        sourcePosition: Y,
        targetX: E.value.x,
        targetY: E.value.y,
        targetPosition: h
      };
      return C === kt.Bezier ? [p] = $a(P) : C === kt.Step ? [p] = xi({
        ...P,
        borderRadius: 0
      }) : C === kt.SmoothStep ? [p] = xi(P) : C === kt.SimpleBezier ? [p] = Ea(P) : p = `M${G},${T} ${E.value.x},${E.value.y}`, Se(
        "svg",
        { class: "vue-flow__edges vue-flow__connectionline vue-flow__container" },
        Se(
          "g",
          { class: "vue-flow__connection" },
          f ? Se(f, {
            sourceX: G,
            sourceY: T,
            sourcePosition: Y,
            targetX: E.value.x,
            targetY: E.value.y,
            targetPosition: h,
            sourceNode: v.value,
            sourceHandle: ie,
            targetNode: m.value,
            targetHandle: oe,
            markerEnd: x.value,
            markerStart: k.value,
            connectionStatus: u.value
          }) : Se("path", {
            d: p,
            class: [l.value.class, u.value, "vue-flow__connection-path"],
            style: {
              ...a.value,
              ...l.value.style
            },
            "marker-end": x.value,
            "marker-start": k.value
          })
        )
      );
    };
  }
}), bv = wv, $v = ["id", "markerWidth", "markerHeight", "markerUnits", "orient"], Ev = {
  name: "MarkerType",
  compatConfig: { MODE: 3 }
}, xv = /* @__PURE__ */ Ne({
  ...Ev,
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
      t.type === V(go).ArrowClosed ? (H(), ee("polyline", {
        key: 0,
        style: Le({
          stroke: t.color,
          fill: t.color,
          strokeWidth: t.strokeWidth
        }),
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        points: "-5,-4 0,0 -5,4 -5,-4"
      }, null, 4)) : pe("", !0),
      t.type === V(go).Arrow ? (H(), ee("polyline", {
        key: 1,
        style: Le({
          stroke: t.color,
          strokeWidth: t.strokeWidth
        }),
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        fill: "none",
        points: "-5,-4 0,0 -5,4"
      }, null, 4)) : pe("", !0)
    ], 8, $v));
  }
}), Sv = {
  class: "vue-flow__marker vue-flow__container",
  "aria-hidden": "true"
}, Nv = {
  name: "MarkerDefinitions",
  compatConfig: { MODE: 3 }
}, kv = /* @__PURE__ */ Ne({
  ...Nv,
  setup(e) {
    const { id: t, edges: n, connectionLineOptions: o, defaultMarkerColor: i } = Ce(), r = ue(() => {
      const s = /* @__PURE__ */ new Set(), a = [], l = (u) => {
        if (u) {
          const c = En(u, t);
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
    return (s, a) => (H(), ee("svg", Sv, [
      K("defs", null, [
        (H(!0), ee(Ae, null, nt(r.value, (l) => (H(), De(xv, {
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
}), Cv = {
  name: "Edges",
  compatConfig: { MODE: 3 }
}, Mv = /* @__PURE__ */ Ne({
  ...Cv,
  setup(e) {
    const { findNode: t, getEdges: n, elevateEdgesOnSelect: o } = Ce();
    return (i, r) => (H(), ee(Ae, null, [
      Oe(kv),
      (H(!0), ee(Ae, null, nt(V(n), (s) => (H(), ee("svg", {
        key: s.id,
        class: "vue-flow__edges vue-flow__container",
        style: Le({ zIndex: V(qf)(s, V(t), V(o)) })
      }, [
        Oe(V(_v), {
          id: s.id
        }, null, 8, ["id"])
      ], 4))), 128)),
      Oe(V(bv))
    ], 64));
  }
}), Tv = Ne({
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
      nodeExtent: f,
      elevateNodesOnSelect: v,
      disableKeyboardA11y: m,
      ariaLiveMessage: E,
      snapToGrid: k,
      snapGrid: x,
      nodeDragThreshold: O,
      nodesDraggable: y,
      elementsSelectable: S,
      nodesConnectable: L,
      nodesFocusable: U,
      hooks: F
    } = Ce(), X = Ee(null);
    zt(va, X), zt(ha, e.id);
    const ie = Ht(Ao), Y = tn(), G = ya(), { node: T, parentNode: oe } = ma(e.id), { emit: h, on: C } = fh(T, s), p = xe(() => typeof T.draggable > "u" ? y.value : T.draggable), P = xe(() => typeof T.selectable > "u" ? S.value : T.selectable), M = xe(() => typeof T.connectable > "u" ? L.value : T.connectable), z = xe(() => typeof T.focusable > "u" ? U.value : T.focusable), A = ue(
      () => P.value || p.value || F.value.nodeClick.hasListeners() || F.value.nodeDoubleClick.hasListeners() || F.value.nodeMouseEnter.hasListeners() || F.value.nodeMouseMove.hasListeners() || F.value.nodeMouseLeave.hasListeners()
    ), R = xe(() => !!T.dimensions.width && !!T.dimensions.height), Z = ue(() => {
      const $ = T.type || "default", I = ie?.[`node-${$}`];
      if (I)
        return I;
      let D = T.template || d.value[$];
      if (typeof D == "string" && Y) {
        const Q = Object.keys(Y.appContext.components);
        Q && Q.includes($) && (D = _s($, !1));
      }
      return D && typeof D != "string" ? D : (s.error(new ze(Pe.NODE_TYPE_MISSING, D)), !1);
    }), j = pa({
      id: e.id,
      el: X,
      disabled: () => !p.value,
      selectable: P,
      dragHandle: () => T.dragHandle,
      onStart($) {
        h.dragStart($);
      },
      onDrag($) {
        h.drag($);
      },
      onStop($) {
        h.dragStop($);
      },
      onClick($) {
        _($);
      }
    }), se = ue(() => T.class instanceof Function ? T.class(T) : T.class), q = ue(() => {
      const $ = (T.style instanceof Function ? T.style(T) : T.style) || {}, I = T.width instanceof Function ? T.width(T) : T.width, D = T.height instanceof Function ? T.height(T) : T.height;
      return !$.width && I && ($.width = typeof I == "string" ? I : `${I}px`), !$.height && D && ($.height = typeof D == "string" ? D : `${D}px`), $;
    }), W = xe(() => Number(T.zIndex ?? q.value.zIndex ?? 0));
    return c(($) => {
      ($.includes(e.id) || !$.length) && ce();
    }), rt(() => {
      ke(
        () => T.hidden,
        ($ = !1, I, D) => {
          !$ && X.value && (e.resizeObserver.observe(X.value), D(() => {
            X.value && e.resizeObserver.unobserve(X.value);
          }));
        },
        { immediate: !0, flush: "post" }
      );
    }), ke([() => T.type, () => T.sourcePosition, () => T.targetPosition], () => {
      Ue(() => {
        u([{ id: e.id, nodeElement: X.value, forceUpdate: !0 }]);
      });
    }), ke(
      [
        () => T.position.x,
        () => T.position.y,
        () => {
          var $;
          return ($ = oe.value) == null ? void 0 : $.computedPosition.x;
        },
        () => {
          var $;
          return ($ = oe.value) == null ? void 0 : $.computedPosition.y;
        },
        () => {
          var $;
          return ($ = oe.value) == null ? void 0 : $.computedPosition.z;
        },
        W,
        () => T.selected,
        () => T.dimensions.height,
        () => T.dimensions.width,
        () => {
          var $;
          return ($ = oe.value) == null ? void 0 : $.dimensions.height;
        },
        () => {
          var $;
          return ($ = oe.value) == null ? void 0 : $.dimensions.width;
        }
      ],
      ([$, I, D, Q, te, le]) => {
        const re = {
          x: $,
          y: I,
          z: le + (v.value && T.selected ? 1e3 : 0)
        };
        typeof D < "u" && typeof Q < "u" ? T.computedPosition = Hf({ x: D, y: Q, z: te }, re) : T.computedPosition = re;
      },
      { flush: "post", immediate: !0 }
    ), ke([() => T.extent, f], ([$, I], [D, Q]) => {
      ($ !== D || I !== Q) && J();
    }), T.extent === "parent" || typeof T.extent == "object" && "range" in T.extent && T.extent.range === "parent" ? di(() => R).toBe(!0).then(J) : J(), () => T.hidden ? null : Se(
      "div",
      {
        ref: X,
        "data-id": T.id,
        class: [
          "vue-flow__node",
          `vue-flow__node-${Z.value === !1 ? "default" : T.type || "default"}`,
          {
            [n.value]: p.value,
            dragging: j?.value,
            draggable: p.value,
            selected: T.selected,
            selectable: P.value,
            parent: T.isParent
          },
          se.value
        ],
        style: {
          visibility: R.value ? "visible" : "hidden",
          zIndex: T.computedPosition.z ?? W.value,
          transform: `translate(${T.computedPosition.x}px,${T.computedPosition.y}px)`,
          pointerEvents: A.value ? "all" : "none",
          ...q.value
        },
        tabIndex: z.value ? 0 : void 0,
        role: z.value ? "group" : void 0,
        "aria-describedby": m.value ? void 0 : `${Qs}-${t}`,
        "aria-label": T.ariaLabel,
        "aria-roledescription": "node",
        ...T.domAttributes,
        onMouseenter: _e,
        onMousemove: ge,
        onMouseleave: be,
        onContextmenu: de,
        onClick: _,
        onDblclick: fe,
        onKeydown: g
      },
      [
        Se(Z.value === !1 ? d.value.default : Z.value, {
          id: T.id,
          type: T.type,
          data: T.data,
          events: { ...T.events, ...C },
          selected: T.selected,
          resizing: T.resizing,
          dragging: j.value,
          connectable: M.value,
          position: T.computedPosition,
          dimensions: T.dimensions,
          isValidTargetPos: T.isValidTargetPos,
          isValidSourcePos: T.isValidSourcePos,
          parent: T.parentNode,
          parentNodeId: T.parentNode,
          zIndex: T.computedPosition.z ?? W.value,
          targetPosition: T.targetPosition,
          sourcePosition: T.sourcePosition,
          label: T.label,
          dragHandle: T.dragHandle,
          onUpdateNodeInternals: ce
        })
      ]
    );
    function J() {
      const $ = T.computedPosition, { computedPosition: I, position: D } = Xi(
        T,
        k.value ? Io($, x.value) : $,
        s.error,
        f.value,
        oe.value
      );
      (T.computedPosition.x !== I.x || T.computedPosition.y !== I.y) && (T.computedPosition = { ...T.computedPosition, ...I }), (T.position.x !== D.x || T.position.y !== D.y) && (T.position = D);
    }
    function ce() {
      X.value && u([{ id: e.id, nodeElement: X.value, forceUpdate: !0 }]);
    }
    function _e($) {
      j?.value || h.mouseEnter({ event: $, node: T });
    }
    function ge($) {
      j?.value || h.mouseMove({ event: $, node: T });
    }
    function be($) {
      j?.value || h.mouseLeave({ event: $, node: T });
    }
    function de($) {
      return h.contextMenu({ event: $, node: T });
    }
    function fe($) {
      return h.doubleClick({ event: $, node: T });
    }
    function _($) {
      P.value && (!o.value || !p.value || O.value > 0) && Ei(
        T,
        r.value,
        l,
        a,
        i,
        !1,
        X.value
      ), h.click({ event: $, node: T });
    }
    function g($) {
      if (!(wi($) || m.value))
        if (js.includes($.key) && P.value) {
          const I = $.key === "Escape";
          Ei(
            T,
            r.value,
            l,
            a,
            i,
            I,
            X.value
          );
        } else p.value && T.selected && Gt[$.key] && ($.preventDefault(), E.value = `Moved selected node ${$.key.replace("Arrow", "").toLowerCase()}. New position, x: ${~~T.position.x}, y: ${~~T.position.y}`, G(
          {
            x: Gt[$.key].x,
            y: Gt[$.key].y
          },
          $.shiftKey
        ));
    }
  }
}), Dv = Tv;
function Iv(e = { includeHiddenNodes: !1 }) {
  const { nodes: t } = Ce();
  return ue(() => {
    if (t.value.length === 0)
      return !1;
    for (const n of t.value)
      if ((e.includeHiddenNodes || !n.hidden) && (n?.handleBounds === void 0 || n.dimensions.width === 0 || n.dimensions.height === 0))
        return !1;
    return !0;
  });
}
const Av = { class: "vue-flow__nodes vue-flow__container" }, Pv = {
  name: "Nodes",
  compatConfig: { MODE: 3 }
}, Ov = /* @__PURE__ */ Ne({
  ...Pv,
  setup(e) {
    const { getNodes: t, updateNodeDimensions: n, emits: o } = Ce(), i = Iv(), r = Ee();
    return ke(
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
    }), No(() => {
      var s;
      return (s = r.value) == null ? void 0 : s.disconnect();
    }), (s, a) => (H(), ee("div", Av, [
      r.value ? (H(!0), ee(Ae, { key: 0 }, nt(V(t), (l, u, c, d) => {
        const f = [l.id];
        if (d && d.key === l.id && Sl(d, f))
          return d;
        const v = (H(), De(V(Dv), {
          id: l.id,
          key: l.id,
          "resize-observer": r.value
        }, null, 8, ["id", "resize-observer"]));
        return v.memo = f, v;
      }, a, 0), 128)) : pe("", !0)
    ]));
  }
});
function zv() {
  const { emits: e } = Ce();
  rt(() => {
    if (fa()) {
      const t = document.querySelector(".vue-flow__pane");
      t && window.getComputedStyle(t).zIndex !== "1" && e.error(new ze(Pe.MISSING_STYLES));
    }
  });
}
const Rv = /* @__PURE__ */ K("div", { class: "vue-flow__edge-labels" }, null, -1), Bv = {
  name: "VueFlow",
  compatConfig: { MODE: 3 }
}, Lv = /* @__PURE__ */ Ne({
  ...Bv,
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
    const o = e, i = ms(), r = Zo(o, "modelValue", n), s = Zo(o, "nodes", n), a = Zo(o, "edges", n), l = Ce(o), u = gh({ modelValue: r, nodes: s, edges: a }, o, l);
    return yh(n, l.hooks), pv(), zv(), zt(Ao, i), El(u), t(l), (c, d) => (H(), ee("div", {
      ref: V(l).vueFlowRef,
      class: "vue-flow"
    }, [
      Oe(uv, null, {
        default: Ye(() => [
          Oe(Mv),
          Rv,
          Oe(Ov),
          Te(c.$slots, "zoom-pane")
        ]),
        _: 3
      }),
      Te(c.$slots, "default"),
      Oe(vv)
    ], 512));
  }
}), Vv = {
  name: "Panel",
  compatConfig: { MODE: 3 }
}, Sa = /* @__PURE__ */ Ne({
  ...Vv,
  props: {
    position: {}
  },
  setup(e) {
    const t = e, { userSelectionActive: n } = Ce(), o = ue(() => `${t.position}`.split("-"));
    return (i, r) => (H(), ee("div", {
      class: Ve(["vue-flow__panel", o.value]),
      style: Le({ pointerEvents: V(n) ? "none" : "all" })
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
}, ka = function({ radius: e, color: t }) {
  return Se("circle", { cx: e, cy: e, r: e, fill: t });
};
ft.Lines + "", ft.Dots + "";
const Hv = {
  [ft.Dots]: "#81818a",
  [ft.Lines]: "#eee"
}, Fv = ["id", "x", "y", "width", "height", "patternTransform"], Yv = {
  key: 2,
  height: "100",
  width: "100"
}, Uv = ["fill"], Xv = ["x", "y", "fill"], Gv = {
  name: "Background",
  compatConfig: { MODE: 3 }
}, qv = /* @__PURE__ */ Ne({
  ...Gv,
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
    const { id: t, viewport: n } = Ce(), o = ue(() => {
      const s = n.value.zoom, [a, l] = Array.isArray(e.gap) ? e.gap : [e.gap, e.gap], u = [a * s || 1, l * s || 1], c = e.size * s, [d, f] = Array.isArray(e.offset) ? e.offset : [e.offset, e.offset], v = [d * s || 1 + u[0] / 2, f * s || 1 + u[1] / 2];
      return {
        scaledGap: u,
        offset: v,
        size: c
      };
    }), i = xe(() => `pattern-${t}${e.id ? `-${e.id}` : ""}`), r = xe(() => e.color || e.patternColor || Hv[e.variant || ft.Dots]);
    return (s, a) => (H(), ee("svg", {
      class: "vue-flow__background vue-flow__container",
      style: Le({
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
            s.variant === V(ft).Lines ? (H(), De(V(Na), {
              key: 0,
              size: s.lineWidth,
              color: r.value,
              dimensions: o.value.scaledGap
            }, null, 8, ["size", "color", "dimensions"])) : s.variant === V(ft).Dots ? (H(), De(V(ka), {
              key: 1,
              color: r.value,
              radius: o.value.size / 2
            }, null, 8, ["color", "radius"])) : pe("", !0),
            s.bgColor ? (H(), ee("svg", Yv, [
              K("rect", {
                width: "100%",
                height: "100%",
                fill: s.bgColor
              }, null, 8, Uv)
            ])) : pe("", !0)
          ])
        ], 8, Fv)
      ]),
      K("rect", {
        x: s.x,
        y: s.y,
        width: "100%",
        height: "100%",
        fill: `url(#${i.value})`
      }, null, 8, Xv),
      Te(s.$slots, "default", { id: i.value })
    ], 4));
  }
}), Zv = {
  name: "ControlButton",
  compatConfig: { MODE: 3 }
}, Kv = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [o, i] of t)
    n[o] = i;
  return n;
}, Wv = {
  type: "button",
  class: "vue-flow__controls-button"
};
function Qv(e, t, n, o, i, r) {
  return H(), ee("button", Wv, [
    Te(e.$slots, "default")
  ]);
}
const Xn = /* @__PURE__ */ Kv(Zv, [["render", Qv]]), Jv = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 32"
}, jv = /* @__PURE__ */ K("path", { d: "M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z" }, null, -1), ep = [
  jv
];
function tp(e, t) {
  return H(), ee("svg", Jv, ep);
}
const np = { render: tp }, op = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 5"
}, ip = /* @__PURE__ */ K("path", { d: "M0 0h32v4.2H0z" }, null, -1), rp = [
  ip
];
function sp(e, t) {
  return H(), ee("svg", op, rp);
}
const ap = { render: sp }, lp = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 30"
}, up = /* @__PURE__ */ K("path", { d: "M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0 0 27.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94a.919.919 0 0 1-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z" }, null, -1), cp = [
  up
];
function dp(e, t) {
  return H(), ee("svg", lp, cp);
}
const fp = { render: dp }, hp = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 25 32"
}, vp = /* @__PURE__ */ K("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 0 0 0 13.714v15.238A3.056 3.056 0 0 0 3.048 32h18.285a3.056 3.056 0 0 0 3.048-3.048V13.714a3.056 3.056 0 0 0-3.048-3.047zM12.19 24.533a3.056 3.056 0 0 1-3.047-3.047 3.056 3.056 0 0 1 3.047-3.048 3.056 3.056 0 0 1 3.048 3.048 3.056 3.056 0 0 1-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z" }, null, -1), pp = [
  vp
];
function gp(e, t) {
  return H(), ee("svg", hp, pp);
}
const mp = { render: gp }, yp = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 25 32"
}, _p = /* @__PURE__ */ K("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 0 0 0 13.714v15.238A3.056 3.056 0 0 0 3.048 32h18.285a3.056 3.056 0 0 0 3.048-3.048V13.714a3.056 3.056 0 0 0-3.048-3.047zM12.19 24.533a3.056 3.056 0 0 1-3.047-3.047 3.056 3.056 0 0 1 3.047-3.048 3.056 3.056 0 0 1 3.048 3.048 3.056 3.056 0 0 1-3.048 3.047z" }, null, -1), wp = [
  _p
];
function bp(e, t) {
  return H(), ee("svg", yp, wp);
}
const $p = { render: bp }, Ep = {
  name: "Controls",
  compatConfig: { MODE: 3 }
}, xp = /* @__PURE__ */ Ne({
  ...Ep,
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
    } = Ce(), f = xe(() => n.value || o.value || i.value), v = xe(() => u.value.zoom <= c.value), m = xe(() => u.value.zoom >= d.value);
    function E() {
      s(), t("zoomIn");
    }
    function k() {
      a(), t("zoomOut");
    }
    function x() {
      l(e.fitViewParams), t("fitView");
    }
    function O() {
      r(!f.value), t("interactionChange", !f.value);
    }
    return (y, S) => (H(), De(V(Sa), {
      class: "vue-flow__controls",
      position: y.position
    }, {
      default: Ye(() => [
        Te(y.$slots, "top"),
        y.showZoom ? (H(), ee(Ae, { key: 0 }, [
          Te(y.$slots, "control-zoom-in", {}, () => [
            Oe(Xn, {
              class: "vue-flow__controls-zoomin",
              disabled: m.value,
              onClick: E
            }, {
              default: Ye(() => [
                Te(y.$slots, "icon-zoom-in", {}, () => [
                  (H(), De(Nt(V(np))))
                ])
              ]),
              _: 3
            }, 8, ["disabled"])
          ]),
          Te(y.$slots, "control-zoom-out", {}, () => [
            Oe(Xn, {
              class: "vue-flow__controls-zoomout",
              disabled: v.value,
              onClick: k
            }, {
              default: Ye(() => [
                Te(y.$slots, "icon-zoom-out", {}, () => [
                  (H(), De(Nt(V(ap))))
                ])
              ]),
              _: 3
            }, 8, ["disabled"])
          ])
        ], 64)) : pe("", !0),
        y.showFitView ? Te(y.$slots, "control-fit-view", { key: 1 }, () => [
          Oe(Xn, {
            class: "vue-flow__controls-fitview",
            onClick: x
          }, {
            default: Ye(() => [
              Te(y.$slots, "icon-fit-view", {}, () => [
                (H(), De(Nt(V(fp))))
              ])
            ]),
            _: 3
          })
        ]) : pe("", !0),
        y.showInteractive ? Te(y.$slots, "control-interactive", { key: 2 }, () => [
          y.showInteractive ? (H(), De(Xn, {
            key: 0,
            class: "vue-flow__controls-interactive",
            onClick: O
          }, {
            default: Ye(() => [
              f.value ? Te(y.$slots, "icon-unlock", { key: 0 }, () => [
                (H(), De(Nt(V($p))))
              ]) : pe("", !0),
              f.value ? pe("", !0) : Te(y.$slots, "icon-lock", { key: 1 }, () => [
                (H(), De(Nt(V(mp))))
              ])
            ]),
            _: 3
          })) : pe("", !0)
        ]) : pe("", !0),
        Te(y.$slots, "default")
      ]),
      _: 3
    }, 8, ["position"]));
  }
});
var Sp = { value: () => {
} };
function Zi() {
  for (var e = 0, t = arguments.length, n = {}, o; e < t; ++e) {
    if (!(o = arguments[e] + "") || o in n || /[\s.]/.test(o)) throw new Error("illegal type: " + o);
    n[o] = [];
  }
  return new oo(n);
}
function oo(e) {
  this._ = e;
}
function Np(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var o = "", i = n.indexOf(".");
    if (i >= 0 && (o = n.slice(i + 1), n = n.slice(0, i)), n && !t.hasOwnProperty(n)) throw new Error("unknown type: " + n);
    return { type: n, name: o };
  });
}
oo.prototype = Zi.prototype = {
  constructor: oo,
  on: function(e, t) {
    var n = this._, o = Np(e + "", n), i, r = -1, s = o.length;
    if (arguments.length < 2) {
      for (; ++r < s; ) if ((i = (e = o[r]).type) && (i = kp(n[i], e.name))) return i;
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
    return new oo(e);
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
function kp(e, t) {
  for (var n = 0, o = e.length, i; n < o; ++n)
    if ((i = e[n]).name === t)
      return i.value;
}
function Zr(e, t, n) {
  for (var o = 0, i = e.length; o < i; ++o)
    if (e[o].name === t) {
      e[o] = Sp, e = e.slice(0, o).concat(e.slice(o + 1));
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
function Bo(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), Kr.hasOwnProperty(t) ? { space: Kr[t], local: e } : e;
}
function Cp(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === Si && t.documentElement.namespaceURI === Si ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function Mp(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function Ca(e) {
  var t = Bo(e);
  return (t.local ? Mp : Cp)(t);
}
function Tp() {
}
function Ki(e) {
  return e == null ? Tp : function() {
    return this.querySelector(e);
  };
}
function Dp(e) {
  typeof e != "function" && (e = Ki(e));
  for (var t = this._groups, n = t.length, o = new Array(n), i = 0; i < n; ++i)
    for (var r = t[i], s = r.length, a = o[i] = new Array(s), l, u, c = 0; c < s; ++c)
      (l = r[c]) && (u = e.call(l, l.__data__, c, r)) && ("__data__" in l && (u.__data__ = l.__data__), a[c] = u);
  return new Ge(o, this._parents);
}
function Ip(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function Ap() {
  return [];
}
function Ma(e) {
  return e == null ? Ap : function() {
    return this.querySelectorAll(e);
  };
}
function Pp(e) {
  return function() {
    return Ip(e.apply(this, arguments));
  };
}
function Op(e) {
  typeof e == "function" ? e = Pp(e) : e = Ma(e);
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
function Da(e) {
  return function(t) {
    return t.matches(e);
  };
}
var zp = Array.prototype.find;
function Rp(e) {
  return function() {
    return zp.call(this.children, e);
  };
}
function Bp() {
  return this.firstElementChild;
}
function Lp(e) {
  return this.select(e == null ? Bp : Rp(typeof e == "function" ? e : Da(e)));
}
var Vp = Array.prototype.filter;
function Hp() {
  return Array.from(this.children);
}
function Fp(e) {
  return function() {
    return Vp.call(this.children, e);
  };
}
function Yp(e) {
  return this.selectAll(e == null ? Hp : Fp(typeof e == "function" ? e : Da(e)));
}
function Up(e) {
  typeof e != "function" && (e = Ta(e));
  for (var t = this._groups, n = t.length, o = new Array(n), i = 0; i < n; ++i)
    for (var r = t[i], s = r.length, a = o[i] = [], l, u = 0; u < s; ++u)
      (l = r[u]) && e.call(l, l.__data__, u, r) && a.push(l);
  return new Ge(o, this._parents);
}
function Ia(e) {
  return new Array(e.length);
}
function Xp() {
  return new Ge(this._enter || this._groups.map(Ia), this._parents);
}
function wo(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
wo.prototype = {
  constructor: wo,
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
function Gp(e) {
  return function() {
    return e;
  };
}
function qp(e, t, n, o, i, r) {
  for (var s = 0, a, l = t.length, u = r.length; s < u; ++s)
    (a = t[s]) ? (a.__data__ = r[s], o[s] = a) : n[s] = new wo(e, r[s]);
  for (; s < l; ++s)
    (a = t[s]) && (i[s] = a);
}
function Zp(e, t, n, o, i, r, s) {
  var a, l, u = /* @__PURE__ */ new Map(), c = t.length, d = r.length, f = new Array(c), v;
  for (a = 0; a < c; ++a)
    (l = t[a]) && (f[a] = v = s.call(l, l.__data__, a, t) + "", u.has(v) ? i[a] = l : u.set(v, l));
  for (a = 0; a < d; ++a)
    v = s.call(e, r[a], a, r) + "", (l = u.get(v)) ? (o[a] = l, l.__data__ = r[a], u.delete(v)) : n[a] = new wo(e, r[a]);
  for (a = 0; a < c; ++a)
    (l = t[a]) && u.get(f[a]) === l && (i[a] = l);
}
function Kp(e) {
  return e.__data__;
}
function Wp(e, t) {
  if (!arguments.length) return Array.from(this, Kp);
  var n = t ? Zp : qp, o = this._parents, i = this._groups;
  typeof e != "function" && (e = Gp(e));
  for (var r = i.length, s = new Array(r), a = new Array(r), l = new Array(r), u = 0; u < r; ++u) {
    var c = o[u], d = i[u], f = d.length, v = Qp(e.call(c, c && c.__data__, u, o)), m = v.length, E = a[u] = new Array(m), k = s[u] = new Array(m), x = l[u] = new Array(f);
    n(c, d, E, k, x, v, t);
    for (var O = 0, y = 0, S, L; O < m; ++O)
      if (S = E[O]) {
        for (O >= y && (y = O + 1); !(L = k[y]) && ++y < m; ) ;
        S._next = L || null;
      }
  }
  return s = new Ge(s, o), s._enter = a, s._exit = l, s;
}
function Qp(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function Jp() {
  return new Ge(this._exit || this._groups.map(Ia), this._parents);
}
function jp(e, t, n) {
  var o = this.enter(), i = this, r = this.exit();
  return typeof e == "function" ? (o = e(o), o && (o = o.selection())) : o = o.append(e + ""), t != null && (i = t(i), i && (i = i.selection())), n == null ? r.remove() : n(r), o && i ? o.merge(i).order() : i;
}
function eg(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, o = t._groups, i = n.length, r = o.length, s = Math.min(i, r), a = new Array(i), l = 0; l < s; ++l)
    for (var u = n[l], c = o[l], d = u.length, f = a[l] = new Array(d), v, m = 0; m < d; ++m)
      (v = u[m] || c[m]) && (f[m] = v);
  for (; l < i; ++l)
    a[l] = n[l];
  return new Ge(a, this._parents);
}
function tg() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var o = e[t], i = o.length - 1, r = o[i], s; --i >= 0; )
      (s = o[i]) && (r && s.compareDocumentPosition(r) ^ 4 && r.parentNode.insertBefore(s, r), r = s);
  return this;
}
function ng(e) {
  e || (e = og);
  function t(d, f) {
    return d && f ? e(d.__data__, f.__data__) : !d - !f;
  }
  for (var n = this._groups, o = n.length, i = new Array(o), r = 0; r < o; ++r) {
    for (var s = n[r], a = s.length, l = i[r] = new Array(a), u, c = 0; c < a; ++c)
      (u = s[c]) && (l[c] = u);
    l.sort(t);
  }
  return new Ge(i, this._parents).order();
}
function og(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function ig() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function rg() {
  return Array.from(this);
}
function sg() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var o = e[t], i = 0, r = o.length; i < r; ++i) {
      var s = o[i];
      if (s) return s;
    }
  return null;
}
function ag() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function lg() {
  return !this.node();
}
function ug(e) {
  for (var t = this._groups, n = 0, o = t.length; n < o; ++n)
    for (var i = t[n], r = 0, s = i.length, a; r < s; ++r)
      (a = i[r]) && e.call(a, a.__data__, r, i);
  return this;
}
function cg(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function dg(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function fg(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function hg(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function vg(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function pg(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function gg(e, t) {
  var n = Bo(e);
  if (arguments.length < 2) {
    var o = this.node();
    return n.local ? o.getAttributeNS(n.space, n.local) : o.getAttribute(n);
  }
  return this.each((t == null ? n.local ? dg : cg : typeof t == "function" ? n.local ? pg : vg : n.local ? hg : fg)(n, t));
}
function Aa(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function mg(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function yg(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function _g(e, t, n) {
  return function() {
    var o = t.apply(this, arguments);
    o == null ? this.style.removeProperty(e) : this.style.setProperty(e, o, n);
  };
}
function wg(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? mg : typeof t == "function" ? _g : yg)(e, t, n ?? "")) : jt(this.node(), e);
}
function jt(e, t) {
  return e.style.getPropertyValue(t) || Aa(e).getComputedStyle(e, null).getPropertyValue(t);
}
function bg(e) {
  return function() {
    delete this[e];
  };
}
function $g(e, t) {
  return function() {
    this[e] = t;
  };
}
function Eg(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function xg(e, t) {
  return arguments.length > 1 ? this.each((t == null ? bg : typeof t == "function" ? Eg : $g)(e, t)) : this.node()[e];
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
function Sg(e) {
  return function() {
    za(this, e);
  };
}
function Ng(e) {
  return function() {
    Ra(this, e);
  };
}
function kg(e, t) {
  return function() {
    (t.apply(this, arguments) ? za : Ra)(this, e);
  };
}
function Cg(e, t) {
  var n = Pa(e + "");
  if (arguments.length < 2) {
    for (var o = Wi(this.node()), i = -1, r = n.length; ++i < r; ) if (!o.contains(n[i])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? kg : t ? Sg : Ng)(n, t));
}
function Mg() {
  this.textContent = "";
}
function Tg(e) {
  return function() {
    this.textContent = e;
  };
}
function Dg(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function Ig(e) {
  return arguments.length ? this.each(e == null ? Mg : (typeof e == "function" ? Dg : Tg)(e)) : this.node().textContent;
}
function Ag() {
  this.innerHTML = "";
}
function Pg(e) {
  return function() {
    this.innerHTML = e;
  };
}
function Og(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function zg(e) {
  return arguments.length ? this.each(e == null ? Ag : (typeof e == "function" ? Og : Pg)(e)) : this.node().innerHTML;
}
function Rg() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function Bg() {
  return this.each(Rg);
}
function Lg() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function Vg() {
  return this.each(Lg);
}
function Hg(e) {
  var t = typeof e == "function" ? e : Ca(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function Fg() {
  return null;
}
function Yg(e, t) {
  var n = typeof e == "function" ? e : Ca(e), o = t == null ? Fg : typeof t == "function" ? t : Ki(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), o.apply(this, arguments) || null);
  });
}
function Ug() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function Xg() {
  return this.each(Ug);
}
function Gg() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function qg() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function Zg(e) {
  return this.select(e ? qg : Gg);
}
function Kg(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function Wg(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function Qg(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", o = t.indexOf(".");
    return o >= 0 && (n = t.slice(o + 1), t = t.slice(0, o)), { type: t, name: n };
  });
}
function Jg(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, o = -1, i = t.length, r; n < i; ++n)
        r = t[n], (!e.type || r.type === e.type) && r.name === e.name ? this.removeEventListener(r.type, r.listener, r.options) : t[++o] = r;
      ++o ? t.length = o : delete this.__on;
    }
  };
}
function jg(e, t, n) {
  return function() {
    var o = this.__on, i, r = Wg(t);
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
function em(e, t, n) {
  var o = Qg(e + ""), i, r = o.length, s;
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
  for (a = t ? jg : Jg, i = 0; i < r; ++i) this.each(a(o[i], t, n));
  return this;
}
function Ba(e, t, n) {
  var o = Aa(e), i = o.CustomEvent;
  typeof i == "function" ? i = new i(t, n) : (i = o.document.createEvent("Event"), n ? (i.initEvent(t, n.bubbles, n.cancelable), i.detail = n.detail) : i.initEvent(t, !1, !1)), e.dispatchEvent(i);
}
function tm(e, t) {
  return function() {
    return Ba(this, e, t);
  };
}
function nm(e, t) {
  return function() {
    return Ba(this, e, t.apply(this, arguments));
  };
}
function om(e, t) {
  return this.each((typeof t == "function" ? nm : tm)(e, t));
}
function* im() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var o = e[t], i = 0, r = o.length, s; i < r; ++i)
      (s = o[i]) && (yield s);
}
var La = [null];
function Ge(e, t) {
  this._groups = e, this._parents = t;
}
function In() {
  return new Ge([[document.documentElement]], La);
}
function rm() {
  return this;
}
Ge.prototype = In.prototype = {
  constructor: Ge,
  select: Dp,
  selectAll: Op,
  selectChild: Lp,
  selectChildren: Yp,
  filter: Up,
  data: Wp,
  enter: Xp,
  exit: Jp,
  join: jp,
  merge: eg,
  selection: rm,
  order: tg,
  sort: ng,
  call: ig,
  nodes: rg,
  node: sg,
  size: ag,
  empty: lg,
  each: ug,
  attr: gg,
  style: wg,
  property: xg,
  classed: Cg,
  text: Ig,
  html: zg,
  raise: Bg,
  lower: Vg,
  append: Hg,
  insert: Yg,
  remove: Xg,
  clone: Zg,
  datum: Kg,
  on: em,
  dispatch: om,
  [Symbol.iterator]: im
};
function bt(e) {
  return typeof e == "string" ? new Ge([[document.querySelector(e)]], [document.documentElement]) : new Ge([[e]], La);
}
function sm(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function yt(e, t) {
  if (e = sm(e), t === void 0 && (t = e.currentTarget), t) {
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
function ki(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function am(e) {
  var t = e.document.documentElement, n = bt(e).on("dragstart.drag", ki, Ni);
  "onselectstart" in t ? n.on("selectstart.drag", ki, Ni) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function lm(e, t) {
  var n = e.document.documentElement, o = bt(e).on("dragstart.drag", null);
  t && (o.on("click.drag", ki, Ni), setTimeout(function() {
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
function An() {
}
var Sn = 0.7, bo = 1 / Sn, qt = "\\s*([+-]?\\d+)\\s*", Nn = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", it = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", um = /^#([0-9a-f]{3,8})$/, cm = new RegExp(`^rgb\\(${qt},${qt},${qt}\\)$`), dm = new RegExp(`^rgb\\(${it},${it},${it}\\)$`), fm = new RegExp(`^rgba\\(${qt},${qt},${qt},${Nn}\\)$`), hm = new RegExp(`^rgba\\(${it},${it},${it},${Nn}\\)$`), vm = new RegExp(`^hsl\\(${Nn},${it},${it}\\)$`), pm = new RegExp(`^hsla\\(${Nn},${it},${it},${Nn}\\)$`), Wr = {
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
Qi(An, kn, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: Qr,
  // Deprecated! Use color.formatHex.
  formatHex: Qr,
  formatHex8: gm,
  formatHsl: mm,
  formatRgb: Jr,
  toString: Jr
});
function Qr() {
  return this.rgb().formatHex();
}
function gm() {
  return this.rgb().formatHex8();
}
function mm() {
  return Ha(this).formatHsl();
}
function Jr() {
  return this.rgb().formatRgb();
}
function kn(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = um.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? jr(t) : n === 3 ? new Fe(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Gn(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Gn(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = cm.exec(e)) ? new Fe(t[1], t[2], t[3], 1) : (t = dm.exec(e)) ? new Fe(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = fm.exec(e)) ? Gn(t[1], t[2], t[3], t[4]) : (t = hm.exec(e)) ? Gn(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = vm.exec(e)) ? ns(t[1], t[2] / 100, t[3] / 100, 1) : (t = pm.exec(e)) ? ns(t[1], t[2] / 100, t[3] / 100, t[4]) : Wr.hasOwnProperty(e) ? jr(Wr[e]) : e === "transparent" ? new Fe(NaN, NaN, NaN, 0) : null;
}
function jr(e) {
  return new Fe(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Gn(e, t, n, o) {
  return o <= 0 && (e = t = n = NaN), new Fe(e, t, n, o);
}
function ym(e) {
  return e instanceof An || (e = kn(e)), e ? (e = e.rgb(), new Fe(e.r, e.g, e.b, e.opacity)) : new Fe();
}
function Ci(e, t, n, o) {
  return arguments.length === 1 ? ym(e) : new Fe(e, t, n, o ?? 1);
}
function Fe(e, t, n, o) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +o;
}
Qi(Fe, Ci, Va(An, {
  brighter(e) {
    return e = e == null ? bo : Math.pow(bo, e), new Fe(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Sn : Math.pow(Sn, e), new Fe(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new Fe(Ot(this.r), Ot(this.g), Ot(this.b), $o(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: es,
  // Deprecated! Use color.formatHex.
  formatHex: es,
  formatHex8: _m,
  formatRgb: ts,
  toString: ts
}));
function es() {
  return `#${It(this.r)}${It(this.g)}${It(this.b)}`;
}
function _m() {
  return `#${It(this.r)}${It(this.g)}${It(this.b)}${It((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function ts() {
  const e = $o(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${Ot(this.r)}, ${Ot(this.g)}, ${Ot(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function $o(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function Ot(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function It(e) {
  return e = Ot(e), (e < 16 ? "0" : "") + e.toString(16);
}
function ns(e, t, n, o) {
  return o <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new We(e, t, n, o);
}
function Ha(e) {
  if (e instanceof We) return new We(e.h, e.s, e.l, e.opacity);
  if (e instanceof An || (e = kn(e)), !e) return new We();
  if (e instanceof We) return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, o = e.b / 255, i = Math.min(t, n, o), r = Math.max(t, n, o), s = NaN, a = r - i, l = (r + i) / 2;
  return a ? (t === r ? s = (n - o) / a + (n < o) * 6 : n === r ? s = (o - t) / a + 2 : s = (t - n) / a + 4, a /= l < 0.5 ? r + i : 2 - r - i, s *= 60) : a = l > 0 && l < 1 ? 0 : s, new We(s, a, l, e.opacity);
}
function wm(e, t, n, o) {
  return arguments.length === 1 ? Ha(e) : new We(e, t, n, o ?? 1);
}
function We(e, t, n, o) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +o;
}
Qi(We, wm, Va(An, {
  brighter(e) {
    return e = e == null ? bo : Math.pow(bo, e), new We(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Sn : Math.pow(Sn, e), new We(this.h, this.s, this.l * e, this.opacity);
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
    return new We(os(this.h), qn(this.s), qn(this.l), $o(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = $o(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${os(this.h)}, ${qn(this.s) * 100}%, ${qn(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function os(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function qn(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function ri(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const Fa = (e) => () => e;
function bm(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function $m(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(o) {
    return Math.pow(e + o * t, n);
  };
}
function Em(e) {
  return (e = +e) == 1 ? Ya : function(t, n) {
    return n - t ? $m(t, n, e) : Fa(isNaN(t) ? n : t);
  };
}
function Ya(e, t) {
  var n = t - e;
  return n ? bm(e, n) : Fa(isNaN(e) ? t : e);
}
const is = (function e(t) {
  var n = Em(t);
  function o(i, r) {
    var s = n((i = Ci(i)).r, (r = Ci(r)).r), a = n(i.g, r.g), l = n(i.b, r.b), u = Ya(i.opacity, r.opacity);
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
function xm(e) {
  return function() {
    return e;
  };
}
function Sm(e) {
  return function(t) {
    return e(t) + "";
  };
}
function Nm(e, t) {
  var n = Mi.lastIndex = si.lastIndex = 0, o, i, r, s = -1, a = [], l = [];
  for (e = e + "", t = t + ""; (o = Mi.exec(e)) && (i = si.exec(t)); )
    (r = i.index) > n && (r = t.slice(n, r), a[s] ? a[s] += r : a[++s] = r), (o = o[0]) === (i = i[0]) ? a[s] ? a[s] += i : a[++s] = i : (a[++s] = null, l.push({ i: s, x: wt(o, i) })), n = si.lastIndex;
  return n < t.length && (r = t.slice(n), a[s] ? a[s] += r : a[++s] = r), a.length < 2 ? l[0] ? Sm(l[0].x) : xm(t) : (t = l.length, function(u) {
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
var Zn;
function km(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? Ti : Ua(t.a, t.b, t.c, t.d, t.e, t.f);
}
function Cm(e) {
  return e == null || (Zn || (Zn = document.createElementNS("http://www.w3.org/2000/svg", "g")), Zn.setAttribute("transform", e), !(e = Zn.transform.baseVal.consolidate())) ? Ti : (e = e.matrix, Ua(e.a, e.b, e.c, e.d, e.e, e.f));
}
function Xa(e, t, n, o) {
  function i(u) {
    return u.length ? u.pop() + " " : "";
  }
  function r(u, c, d, f, v, m) {
    if (u !== d || c !== f) {
      var E = v.push("translate(", null, t, null, n);
      m.push({ i: E - 4, x: wt(u, d) }, { i: E - 2, x: wt(c, f) });
    } else (d || f) && v.push("translate(" + d + t + f + n);
  }
  function s(u, c, d, f) {
    u !== c ? (u - c > 180 ? c += 360 : c - u > 180 && (u += 360), f.push({ i: d.push(i(d) + "rotate(", null, o) - 2, x: wt(u, c) })) : c && d.push(i(d) + "rotate(" + c + o);
  }
  function a(u, c, d, f) {
    u !== c ? f.push({ i: d.push(i(d) + "skewX(", null, o) - 2, x: wt(u, c) }) : c && d.push(i(d) + "skewX(" + c + o);
  }
  function l(u, c, d, f, v, m) {
    if (u !== d || c !== f) {
      var E = v.push(i(v) + "scale(", null, ",", null, ")");
      m.push({ i: E - 4, x: wt(u, d) }, { i: E - 2, x: wt(c, f) });
    } else (d !== 1 || f !== 1) && v.push(i(v) + "scale(" + d + "," + f + ")");
  }
  return function(u, c) {
    var d = [], f = [];
    return u = e(u), c = e(c), r(u.translateX, u.translateY, c.translateX, c.translateY, d, f), s(u.rotate, c.rotate, d, f), a(u.skewX, c.skewX, d, f), l(u.scaleX, u.scaleY, c.scaleX, c.scaleY, d, f), u = c = null, function(v) {
      for (var m = -1, E = f.length, k; ++m < E; ) d[(k = f[m]).i] = k.x(v);
      return d.join("");
    };
  };
}
var Mm = Xa(km, "px, ", "px)", "deg)"), Tm = Xa(Cm, ", ", ")", ")"), Dm = 1e-12;
function ss(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function Im(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function Am(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
const Pm = (function e(t, n, o) {
  function i(r, s) {
    var a = r[0], l = r[1], u = r[2], c = s[0], d = s[1], f = s[2], v = c - a, m = d - l, E = v * v + m * m, k, x;
    if (E < Dm)
      x = Math.log(f / u) / t, k = function(F) {
        return [
          a + F * v,
          l + F * m,
          u * Math.exp(t * F * x)
        ];
      };
    else {
      var O = Math.sqrt(E), y = (f * f - u * u + o * E) / (2 * u * n * O), S = (f * f - u * u - o * E) / (2 * f * n * O), L = Math.log(Math.sqrt(y * y + 1) - y), U = Math.log(Math.sqrt(S * S + 1) - S);
      x = (U - L) / t, k = function(F) {
        var X = F * x, ie = ss(L), Y = u / (n * O) * (ie * Am(t * X + L) - Im(L));
        return [
          a + Y * v,
          l + Y * m,
          u * ie / ss(t * X + L)
        ];
      };
    }
    return k.duration = x * 1e3 * t / Math.SQRT2, k;
  }
  return i.rho = function(r) {
    var s = Math.max(1e-3, +r), a = s * s, l = a * a;
    return e(s, a, l);
  }, i;
})(Math.SQRT2, 2, 4);
var en = 0, cn = 0, rn = 0, Ga = 1e3, Eo, dn, xo = 0, Vt = 0, Lo = 0, Cn = typeof performance == "object" && performance.now ? performance : Date, qa = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function Ji() {
  return Vt || (qa(Om), Vt = Cn.now() + Lo);
}
function Om() {
  Vt = 0;
}
function So() {
  this._call = this._time = this._next = null;
}
So.prototype = Za.prototype = {
  constructor: So,
  restart: function(e, t, n) {
    if (typeof e != "function") throw new TypeError("callback is not a function");
    n = (n == null ? Ji() : +n) + (t == null ? 0 : +t), !this._next && dn !== this && (dn ? dn._next = this : Eo = this, dn = this), this._call = e, this._time = n, Di();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, Di());
  }
};
function Za(e, t, n) {
  var o = new So();
  return o.restart(e, t, n), o;
}
function zm() {
  Ji(), ++en;
  for (var e = Eo, t; e; )
    (t = Vt - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --en;
}
function as() {
  Vt = (xo = Cn.now()) + Lo, en = cn = 0;
  try {
    zm();
  } finally {
    en = 0, Bm(), Vt = 0;
  }
}
function Rm() {
  var e = Cn.now(), t = e - xo;
  t > Ga && (Lo -= t, xo = e);
}
function Bm() {
  for (var e, t = Eo, n, o = 1 / 0; t; )
    t._call ? (o > t._time && (o = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : Eo = n);
  dn = e, Di(o);
}
function Di(e) {
  if (!en) {
    cn && (cn = clearTimeout(cn));
    var t = e - Vt;
    t > 24 ? (e < 1 / 0 && (cn = setTimeout(as, e - Cn.now() - Lo)), rn && (rn = clearInterval(rn))) : (rn || (xo = Cn.now(), rn = setInterval(Rm, Ga)), en = 1, qa(as));
  }
}
function ls(e, t, n) {
  var o = new So();
  return t = t == null ? 0 : +t, o.restart((i) => {
    o.stop(), e(i + t);
  }, t, n), o;
}
var Lm = Zi("start", "end", "cancel", "interrupt"), Vm = [], Ka = 0, us = 1, Ii = 2, io = 3, cs = 4, Ai = 5, ro = 6;
function Vo(e, t, n, o, i, r) {
  var s = e.__transition;
  if (!s) e.__transition = {};
  else if (n in s) return;
  Hm(e, n, {
    name: t,
    index: o,
    // For context during callback.
    group: i,
    // For context during callback.
    on: Lm,
    tween: Vm,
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
  if (n.state > io) throw new Error("too late; already running");
  return n;
}
function Je(e, t) {
  var n = e.__transition;
  if (!n || !(n = n[t])) throw new Error("transition not found");
  return n;
}
function Hm(e, t, n) {
  var o = e.__transition, i;
  o[t] = n, n.timer = Za(r, 0, n.time);
  function r(u) {
    n.state = us, n.timer.restart(s, n.delay, n.time), n.delay <= u && s(u - n.delay);
  }
  function s(u) {
    var c, d, f, v;
    if (n.state !== us) return l();
    for (c in o)
      if (v = o[c], v.name === n.name) {
        if (v.state === io) return ls(s);
        v.state === cs ? (v.state = ro, v.timer.stop(), v.on.call("interrupt", e, e.__data__, v.index, v.group), delete o[c]) : +c < t && (v.state = ro, v.timer.stop(), v.on.call("cancel", e, e.__data__, v.index, v.group), delete o[c]);
      }
    if (ls(function() {
      n.state === io && (n.state = cs, n.timer.restart(a, n.delay, n.time), a(u));
    }), n.state = Ii, n.on.call("start", e, e.__data__, n.index, n.group), n.state === Ii) {
      for (n.state = io, i = new Array(f = n.tween.length), c = 0, d = -1; c < f; ++c)
        (v = n.tween[c].value.call(e, e.__data__, n.index, n.group)) && (i[++d] = v);
      i.length = d + 1;
    }
  }
  function a(u) {
    for (var c = u < n.duration ? n.ease.call(null, u / n.duration) : (n.timer.restart(l), n.state = Ai, 1), d = -1, f = i.length; ++d < f; )
      i[d].call(e, c);
    n.state === Ai && (n.on.call("end", e, e.__data__, n.index, n.group), l());
  }
  function l() {
    n.state = ro, n.timer.stop(), delete o[t];
    for (var u in o) return;
    delete e.__transition;
  }
}
function so(e, t) {
  var n = e.__transition, o, i, r = !0, s;
  if (n) {
    t = t == null ? null : t + "";
    for (s in n) {
      if ((o = n[s]).name !== t) {
        r = !1;
        continue;
      }
      i = o.state > Ii && o.state < Ai, o.state = ro, o.timer.stop(), o.on.call(i ? "interrupt" : "cancel", e, e.__data__, o.index, o.group), delete n[s];
    }
    r && delete e.__transition;
  }
}
function Fm(e) {
  return this.each(function() {
    so(this, e);
  });
}
function Ym(e, t) {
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
function Um(e, t, n) {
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
function Xm(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var o = Je(this.node(), n).tween, i = 0, r = o.length, s; i < r; ++i)
      if ((s = o[i]).name === e)
        return s.value;
    return null;
  }
  return this.each((t == null ? Ym : Um)(n, e, t));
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
  return (typeof t == "number" ? wt : t instanceof kn ? is : (n = kn(t)) ? (t = n, is) : Nm)(e, t);
}
function Gm(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function qm(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function Zm(e, t, n) {
  var o, i = n + "", r;
  return function() {
    var s = this.getAttribute(e);
    return s === i ? null : s === o ? r : r = t(o = s, n);
  };
}
function Km(e, t, n) {
  var o, i = n + "", r;
  return function() {
    var s = this.getAttributeNS(e.space, e.local);
    return s === i ? null : s === o ? r : r = t(o = s, n);
  };
}
function Wm(e, t, n) {
  var o, i, r;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttribute(e) : (s = this.getAttribute(e), l = a + "", s === l ? null : s === o && l === i ? r : (i = l, r = t(o = s, a)));
  };
}
function Qm(e, t, n) {
  var o, i, r;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttributeNS(e.space, e.local) : (s = this.getAttributeNS(e.space, e.local), l = a + "", s === l ? null : s === o && l === i ? r : (i = l, r = t(o = s, a)));
  };
}
function Jm(e, t) {
  var n = Bo(e), o = n === "transform" ? Tm : Wa;
  return this.attrTween(e, typeof t == "function" ? (n.local ? Qm : Wm)(n, o, er(this, "attr." + e, t)) : t == null ? (n.local ? qm : Gm)(n) : (n.local ? Km : Zm)(n, o, t));
}
function jm(e, t) {
  return function(n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function ey(e, t) {
  return function(n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function ty(e, t) {
  var n, o;
  function i() {
    var r = t.apply(this, arguments);
    return r !== o && (n = (o = r) && ey(e, r)), n;
  }
  return i._value = t, i;
}
function ny(e, t) {
  var n, o;
  function i() {
    var r = t.apply(this, arguments);
    return r !== o && (n = (o = r) && jm(e, r)), n;
  }
  return i._value = t, i;
}
function oy(e, t) {
  var n = "attr." + e;
  if (arguments.length < 2) return (n = this.tween(n)) && n._value;
  if (t == null) return this.tween(n, null);
  if (typeof t != "function") throw new Error();
  var o = Bo(e);
  return this.tween(n, (o.local ? ty : ny)(o, t));
}
function iy(e, t) {
  return function() {
    ji(this, e).delay = +t.apply(this, arguments);
  };
}
function ry(e, t) {
  return t = +t, function() {
    ji(this, e).delay = t;
  };
}
function sy(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? iy : ry)(t, e)) : Je(this.node(), t).delay;
}
function ay(e, t) {
  return function() {
    at(this, e).duration = +t.apply(this, arguments);
  };
}
function ly(e, t) {
  return t = +t, function() {
    at(this, e).duration = t;
  };
}
function uy(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? ay : ly)(t, e)) : Je(this.node(), t).duration;
}
function cy(e, t) {
  if (typeof t != "function") throw new Error();
  return function() {
    at(this, e).ease = t;
  };
}
function dy(e) {
  var t = this._id;
  return arguments.length ? this.each(cy(t, e)) : Je(this.node(), t).ease;
}
function fy(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    if (typeof n != "function") throw new Error();
    at(this, e).ease = n;
  };
}
function hy(e) {
  if (typeof e != "function") throw new Error();
  return this.each(fy(this._id, e));
}
function vy(e) {
  typeof e != "function" && (e = Ta(e));
  for (var t = this._groups, n = t.length, o = new Array(n), i = 0; i < n; ++i)
    for (var r = t[i], s = r.length, a = o[i] = [], l, u = 0; u < s; ++u)
      (l = r[u]) && e.call(l, l.__data__, u, r) && a.push(l);
  return new pt(o, this._parents, this._name, this._id);
}
function py(e) {
  if (e._id !== this._id) throw new Error();
  for (var t = this._groups, n = e._groups, o = t.length, i = n.length, r = Math.min(o, i), s = new Array(o), a = 0; a < r; ++a)
    for (var l = t[a], u = n[a], c = l.length, d = s[a] = new Array(c), f, v = 0; v < c; ++v)
      (f = l[v] || u[v]) && (d[v] = f);
  for (; a < o; ++a)
    s[a] = t[a];
  return new pt(s, this._parents, this._name, this._id);
}
function gy(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var n = t.indexOf(".");
    return n >= 0 && (t = t.slice(0, n)), !t || t === "start";
  });
}
function my(e, t, n) {
  var o, i, r = gy(t) ? ji : at;
  return function() {
    var s = r(this, e), a = s.on;
    a !== o && (i = (o = a).copy()).on(t, n), s.on = i;
  };
}
function yy(e, t) {
  var n = this._id;
  return arguments.length < 2 ? Je(this.node(), n).on.on(e) : this.each(my(n, e, t));
}
function _y(e) {
  return function() {
    var t = this.parentNode;
    for (var n in this.__transition) if (+n !== e) return;
    t && t.removeChild(this);
  };
}
function wy() {
  return this.on("end.remove", _y(this._id));
}
function by(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Ki(e));
  for (var o = this._groups, i = o.length, r = new Array(i), s = 0; s < i; ++s)
    for (var a = o[s], l = a.length, u = r[s] = new Array(l), c, d, f = 0; f < l; ++f)
      (c = a[f]) && (d = e.call(c, c.__data__, f, a)) && ("__data__" in c && (d.__data__ = c.__data__), u[f] = d, Vo(u[f], t, n, f, u, Je(c, n)));
  return new pt(r, this._parents, t, n);
}
function $y(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Ma(e));
  for (var o = this._groups, i = o.length, r = [], s = [], a = 0; a < i; ++a)
    for (var l = o[a], u = l.length, c, d = 0; d < u; ++d)
      if (c = l[d]) {
        for (var f = e.call(c, c.__data__, d, l), v, m = Je(c, n), E = 0, k = f.length; E < k; ++E)
          (v = f[E]) && Vo(v, t, n, E, f, m);
        r.push(f), s.push(c);
      }
  return new pt(r, s, t, n);
}
var Ey = In.prototype.constructor;
function xy() {
  return new Ey(this._groups, this._parents);
}
function Sy(e, t) {
  var n, o, i;
  return function() {
    var r = jt(this, e), s = (this.style.removeProperty(e), jt(this, e));
    return r === s ? null : r === n && s === o ? i : i = t(n = r, o = s);
  };
}
function Qa(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function Ny(e, t, n) {
  var o, i = n + "", r;
  return function() {
    var s = jt(this, e);
    return s === i ? null : s === o ? r : r = t(o = s, n);
  };
}
function ky(e, t, n) {
  var o, i, r;
  return function() {
    var s = jt(this, e), a = n(this), l = a + "";
    return a == null && (l = a = (this.style.removeProperty(e), jt(this, e))), s === l ? null : s === o && l === i ? r : (i = l, r = t(o = s, a));
  };
}
function Cy(e, t) {
  var n, o, i, r = "style." + t, s = "end." + r, a;
  return function() {
    var l = at(this, e), u = l.on, c = l.value[r] == null ? a || (a = Qa(t)) : void 0;
    (u !== n || i !== c) && (o = (n = u).copy()).on(s, i = c), l.on = o;
  };
}
function My(e, t, n) {
  var o = (e += "") == "transform" ? Mm : Wa;
  return t == null ? this.styleTween(e, Sy(e, o)).on("end.style." + e, Qa(e)) : typeof t == "function" ? this.styleTween(e, ky(e, o, er(this, "style." + e, t))).each(Cy(this._id, e)) : this.styleTween(e, Ny(e, o, t), n).on("end.style." + e, null);
}
function Ty(e, t, n) {
  return function(o) {
    this.style.setProperty(e, t.call(this, o), n);
  };
}
function Dy(e, t, n) {
  var o, i;
  function r() {
    var s = t.apply(this, arguments);
    return s !== i && (o = (i = s) && Ty(e, s, n)), o;
  }
  return r._value = t, r;
}
function Iy(e, t, n) {
  var o = "style." + (e += "");
  if (arguments.length < 2) return (o = this.tween(o)) && o._value;
  if (t == null) return this.tween(o, null);
  if (typeof t != "function") throw new Error();
  return this.tween(o, Dy(e, t, n ?? ""));
}
function Ay(e) {
  return function() {
    this.textContent = e;
  };
}
function Py(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function Oy(e) {
  return this.tween("text", typeof e == "function" ? Py(er(this, "text", e)) : Ay(e == null ? "" : e + ""));
}
function zy(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function Ry(e) {
  var t, n;
  function o() {
    var i = e.apply(this, arguments);
    return i !== n && (t = (n = i) && zy(i)), t;
  }
  return o._value = e, o;
}
function By(e) {
  var t = "text";
  if (arguments.length < 1) return (t = this.tween(t)) && t._value;
  if (e == null) return this.tween(t, null);
  if (typeof e != "function") throw new Error();
  return this.tween(t, Ry(e));
}
function Ly() {
  for (var e = this._name, t = this._id, n = Ja(), o = this._groups, i = o.length, r = 0; r < i; ++r)
    for (var s = o[r], a = s.length, l, u = 0; u < a; ++u)
      if (l = s[u]) {
        var c = Je(l, t);
        Vo(l, e, n, u, s, {
          time: c.time + c.delay + c.duration,
          delay: 0,
          duration: c.duration,
          ease: c.ease
        });
      }
  return new pt(o, this._parents, e, n);
}
function Vy() {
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
var Hy = 0;
function pt(e, t, n, o) {
  this._groups = e, this._parents = t, this._name = n, this._id = o;
}
function Ja() {
  return ++Hy;
}
var ut = In.prototype;
pt.prototype = {
  constructor: pt,
  select: by,
  selectAll: $y,
  selectChild: ut.selectChild,
  selectChildren: ut.selectChildren,
  filter: vy,
  merge: py,
  selection: xy,
  transition: Ly,
  call: ut.call,
  nodes: ut.nodes,
  node: ut.node,
  size: ut.size,
  empty: ut.empty,
  each: ut.each,
  on: yy,
  attr: Jm,
  attrTween: oy,
  style: My,
  styleTween: Iy,
  text: Oy,
  textTween: By,
  remove: wy,
  tween: Xm,
  delay: sy,
  duration: uy,
  ease: dy,
  easeVarying: hy,
  end: Vy,
  [Symbol.iterator]: ut[Symbol.iterator]
};
function Fy(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var Yy = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: Fy
};
function Uy(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return n;
}
function Xy(e) {
  var t, n;
  e instanceof pt ? (t = e._id, e = e._name) : (t = Ja(), (n = Yy).time = Ji(), e = e == null ? null : e + "");
  for (var o = this._groups, i = o.length, r = 0; r < i; ++r)
    for (var s = o[r], a = s.length, l, u = 0; u < a; ++u)
      (l = s[u]) && Vo(l, e, t, u, s, n || Uy(l, t));
  return new pt(o, this._parents, e, t);
}
In.prototype.interrupt = Fm;
In.prototype.transition = Xy;
const Kn = (e) => () => e;
function Gy(e, {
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
function sn(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function qy(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function Zy() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function ds() {
  return this.__zoom || tr;
}
function Ky(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function Wy() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function Qy(e, t, n) {
  var o = e.invertX(t[0][0]) - n[0][0], i = e.invertX(t[1][0]) - n[1][0], r = e.invertY(t[0][1]) - n[0][1], s = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    i > o ? (o + i) / 2 : Math.min(0, o) || Math.max(0, i),
    s > r ? (r + s) / 2 : Math.min(0, r) || Math.max(0, s)
  );
}
function Jy() {
  var e = qy, t = Zy, n = Qy, o = Ky, i = Wy, r = [0, 1 / 0], s = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], a = 250, l = Pm, u = Zi("start", "zoom", "end"), c, d, f, v = 500, m = 150, E = 0, k = 10;
  function x(h) {
    h.property("__zoom", ds).on("wheel.zoom", X, { passive: !1 }).on("mousedown.zoom", ie).on("dblclick.zoom", Y).filter(i).on("touchstart.zoom", G).on("touchmove.zoom", T).on("touchend.zoom touchcancel.zoom", oe).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  x.transform = function(h, C, p, P) {
    var M = h.selection ? h.selection() : h;
    M.property("__zoom", ds), h !== M ? L(h, C, p, P) : M.interrupt().each(function() {
      U(this, arguments).event(P).start().zoom(null, typeof C == "function" ? C.apply(this, arguments) : C).end();
    });
  }, x.scaleBy = function(h, C, p, P) {
    x.scaleTo(h, function() {
      var M = this.__zoom.k, z = typeof C == "function" ? C.apply(this, arguments) : C;
      return M * z;
    }, p, P);
  }, x.scaleTo = function(h, C, p, P) {
    x.transform(h, function() {
      var M = t.apply(this, arguments), z = this.__zoom, A = p == null ? S(M) : typeof p == "function" ? p.apply(this, arguments) : p, R = z.invert(A), Z = typeof C == "function" ? C.apply(this, arguments) : C;
      return n(y(O(z, Z), A, R), M, s);
    }, p, P);
  }, x.translateBy = function(h, C, p, P) {
    x.transform(h, function() {
      return n(this.__zoom.translate(
        typeof C == "function" ? C.apply(this, arguments) : C,
        typeof p == "function" ? p.apply(this, arguments) : p
      ), t.apply(this, arguments), s);
    }, null, P);
  }, x.translateTo = function(h, C, p, P, M) {
    x.transform(h, function() {
      var z = t.apply(this, arguments), A = this.__zoom, R = P == null ? S(z) : typeof P == "function" ? P.apply(this, arguments) : P;
      return n(tr.translate(R[0], R[1]).scale(A.k).translate(
        typeof C == "function" ? -C.apply(this, arguments) : -C,
        typeof p == "function" ? -p.apply(this, arguments) : -p
      ), z, s);
    }, P, M);
  };
  function O(h, C) {
    return C = Math.max(r[0], Math.min(r[1], C)), C === h.k ? h : new ht(C, h.x, h.y);
  }
  function y(h, C, p) {
    var P = C[0] - p[0] * h.k, M = C[1] - p[1] * h.k;
    return P === h.x && M === h.y ? h : new ht(h.k, P, M);
  }
  function S(h) {
    return [(+h[0][0] + +h[1][0]) / 2, (+h[0][1] + +h[1][1]) / 2];
  }
  function L(h, C, p, P) {
    h.on("start.zoom", function() {
      U(this, arguments).event(P).start();
    }).on("interrupt.zoom end.zoom", function() {
      U(this, arguments).event(P).end();
    }).tween("zoom", function() {
      var M = this, z = arguments, A = U(M, z).event(P), R = t.apply(M, z), Z = p == null ? S(R) : typeof p == "function" ? p.apply(M, z) : p, j = Math.max(R[1][0] - R[0][0], R[1][1] - R[0][1]), se = M.__zoom, q = typeof C == "function" ? C.apply(M, z) : C, W = l(se.invert(Z).concat(j / se.k), q.invert(Z).concat(j / q.k));
      return function(J) {
        if (J === 1) J = q;
        else {
          var ce = W(J), _e = j / ce[2];
          J = new ht(_e, Z[0] - ce[0] * _e, Z[1] - ce[1] * _e);
        }
        A.zoom(null, J);
      };
    });
  }
  function U(h, C, p) {
    return !p && h.__zooming || new F(h, C);
  }
  function F(h, C) {
    this.that = h, this.args = C, this.active = 0, this.sourceEvent = null, this.extent = t.apply(h, C), this.taps = 0;
  }
  F.prototype = {
    event: function(h) {
      return h && (this.sourceEvent = h), this;
    },
    start: function() {
      return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
    },
    zoom: function(h, C) {
      return this.mouse && h !== "mouse" && (this.mouse[1] = C.invert(this.mouse[0])), this.touch0 && h !== "touch" && (this.touch0[1] = C.invert(this.touch0[0])), this.touch1 && h !== "touch" && (this.touch1[1] = C.invert(this.touch1[0])), this.that.__zoom = C, this.emit("zoom"), this;
    },
    end: function() {
      return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
    },
    emit: function(h) {
      var C = bt(this.that).datum();
      u.call(
        h,
        this.that,
        new Gy(h, {
          sourceEvent: this.sourceEvent,
          target: x,
          transform: this.that.__zoom,
          dispatch: u
        }),
        C
      );
    }
  };
  function X(h, ...C) {
    if (!e.apply(this, arguments)) return;
    var p = U(this, C).event(h), P = this.__zoom, M = Math.max(r[0], Math.min(r[1], P.k * Math.pow(2, o.apply(this, arguments)))), z = yt(h);
    if (p.wheel)
      (p.mouse[0][0] !== z[0] || p.mouse[0][1] !== z[1]) && (p.mouse[1] = P.invert(p.mouse[0] = z)), clearTimeout(p.wheel);
    else {
      if (P.k === M) return;
      p.mouse = [z, P.invert(z)], so(this), p.start();
    }
    sn(h), p.wheel = setTimeout(A, m), p.zoom("mouse", n(y(O(P, M), p.mouse[0], p.mouse[1]), p.extent, s));
    function A() {
      p.wheel = null, p.end();
    }
  }
  function ie(h, ...C) {
    if (f || !e.apply(this, arguments)) return;
    var p = h.currentTarget, P = U(this, C, !0).event(h), M = bt(h.view).on("mousemove.zoom", Z, !0).on("mouseup.zoom", j, !0), z = yt(h, p), A = h.clientX, R = h.clientY;
    am(h.view), ai(h), P.mouse = [z, this.__zoom.invert(z)], so(this), P.start();
    function Z(se) {
      if (sn(se), !P.moved) {
        var q = se.clientX - A, W = se.clientY - R;
        P.moved = q * q + W * W > E;
      }
      P.event(se).zoom("mouse", n(y(P.that.__zoom, P.mouse[0] = yt(se, p), P.mouse[1]), P.extent, s));
    }
    function j(se) {
      M.on("mousemove.zoom mouseup.zoom", null), lm(se.view, P.moved), sn(se), P.event(se).end();
    }
  }
  function Y(h, ...C) {
    if (e.apply(this, arguments)) {
      var p = this.__zoom, P = yt(h.changedTouches ? h.changedTouches[0] : h, this), M = p.invert(P), z = p.k * (h.shiftKey ? 0.5 : 2), A = n(y(O(p, z), P, M), t.apply(this, C), s);
      sn(h), a > 0 ? bt(this).transition().duration(a).call(L, A, P, h) : bt(this).call(x.transform, A, P, h);
    }
  }
  function G(h, ...C) {
    if (e.apply(this, arguments)) {
      var p = h.touches, P = p.length, M = U(this, C, h.changedTouches.length === P).event(h), z, A, R, Z;
      for (ai(h), A = 0; A < P; ++A)
        R = p[A], Z = yt(R, this), Z = [Z, this.__zoom.invert(Z), R.identifier], M.touch0 ? !M.touch1 && M.touch0[2] !== Z[2] && (M.touch1 = Z, M.taps = 0) : (M.touch0 = Z, z = !0, M.taps = 1 + !!c);
      c && (c = clearTimeout(c)), z && (M.taps < 2 && (d = Z[0], c = setTimeout(function() {
        c = null;
      }, v)), so(this), M.start());
    }
  }
  function T(h, ...C) {
    if (this.__zooming) {
      var p = U(this, C).event(h), P = h.changedTouches, M = P.length, z, A, R, Z;
      for (sn(h), z = 0; z < M; ++z)
        A = P[z], R = yt(A, this), p.touch0 && p.touch0[2] === A.identifier ? p.touch0[0] = R : p.touch1 && p.touch1[2] === A.identifier && (p.touch1[0] = R);
      if (A = p.that.__zoom, p.touch1) {
        var j = p.touch0[0], se = p.touch0[1], q = p.touch1[0], W = p.touch1[1], J = (J = q[0] - j[0]) * J + (J = q[1] - j[1]) * J, ce = (ce = W[0] - se[0]) * ce + (ce = W[1] - se[1]) * ce;
        A = O(A, Math.sqrt(J / ce)), R = [(j[0] + q[0]) / 2, (j[1] + q[1]) / 2], Z = [(se[0] + W[0]) / 2, (se[1] + W[1]) / 2];
      } else if (p.touch0) R = p.touch0[0], Z = p.touch0[1];
      else return;
      p.zoom("touch", n(y(A, R, Z), p.extent, s));
    }
  }
  function oe(h, ...C) {
    if (this.__zooming) {
      var p = U(this, C).event(h), P = h.changedTouches, M = P.length, z, A;
      for (ai(h), f && clearTimeout(f), f = setTimeout(function() {
        f = null;
      }, v), z = 0; z < M; ++z)
        A = P[z], p.touch0 && p.touch0[2] === A.identifier ? delete p.touch0 : p.touch1 && p.touch1[2] === A.identifier && delete p.touch1;
      if (p.touch1 && !p.touch0 && (p.touch0 = p.touch1, delete p.touch1), p.touch0) p.touch0[1] = this.__zoom.invert(p.touch0[0]);
      else if (p.end(), p.taps === 2 && (A = yt(A, this), Math.hypot(d[0] - A[0], d[1] - A[1]) < k)) {
        var R = bt(this).on("dblclick.zoom");
        R && R.apply(this, arguments);
      }
    }
  }
  return x.wheelDelta = function(h) {
    return arguments.length ? (o = typeof h == "function" ? h : Kn(+h), x) : o;
  }, x.filter = function(h) {
    return arguments.length ? (e = typeof h == "function" ? h : Kn(!!h), x) : e;
  }, x.touchable = function(h) {
    return arguments.length ? (i = typeof h == "function" ? h : Kn(!!h), x) : i;
  }, x.extent = function(h) {
    return arguments.length ? (t = typeof h == "function" ? h : Kn([[+h[0][0], +h[0][1]], [+h[1][0], +h[1][1]]]), x) : t;
  }, x.scaleExtent = function(h) {
    return arguments.length ? (r[0] = +h[0], r[1] = +h[1], x) : [r[0], r[1]];
  }, x.translateExtent = function(h) {
    return arguments.length ? (s[0][0] = +h[0][0], s[1][0] = +h[1][0], s[0][1] = +h[0][1], s[1][1] = +h[1][1], x) : [[s[0][0], s[0][1]], [s[1][0], s[1][1]]];
  }, x.constrain = function(h) {
    return arguments.length ? (n = h, x) : n;
  }, x.duration = function(h) {
    return arguments.length ? (a = +h, x) : a;
  }, x.interpolate = function(h) {
    return arguments.length ? (l = h, x) : l;
  }, x.on = function() {
    var h = u.on.apply(u, arguments);
    return h === u ? x : h;
  }, x.clickDistance = function(h) {
    return arguments.length ? (E = (h = +h) * h, x) : Math.sqrt(E);
  }, x.tapDistance = function(h) {
    return arguments.length ? (k = +h, x) : k;
  }, x;
}
const ja = Symbol("MiniMapSlots"), jy = ["id", "x", "y", "rx", "ry", "width", "height", "fill", "stroke", "stroke-width", "shape-rendering"], e0 = {
  name: "MiniMapNode",
  compatConfig: { MODE: 3 },
  inheritAttrs: !1
}, t0 = /* @__PURE__ */ Ne({
  ...e0,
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
    const n = e, o = Ht(ja), i = Oi(), r = xe(() => i.style ?? {});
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
    return (d, f) => !d.hidden && d.dimensions.width !== 0 && d.dimensions.height !== 0 ? (H(), ee(Ae, { key: 0 }, [
      V(o)[`node-${n.type}`] ? (H(), De(Nt(V(o)[`node-${n.type}`]), Tl(ao({ key: 0 }, { ...n, ...d.$attrs })), null, 16)) : (H(), ee("rect", ao({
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
      }), null, 16, jy))
    ], 64)) : pe("", !0);
  }
}), n0 = ["width", "height", "viewBox", "aria-labelledby"], o0 = ["id"], i0 = ["d", "fill", "stroke", "stroke-width"], r0 = {
  name: "MiniMap",
  compatConfig: { MODE: 3 }
}, s0 = /* @__PURE__ */ Ne({
  ...r0,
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
    const n = ms(), o = Oi(), i = 200, r = 150, { id: s, edges: a, viewport: l, translateExtent: u, dimensions: c, emits: d, d3Selection: f, d3Zoom: v, getNodesInitialized: m } = Ce(), E = Ee();
    zt(ja, n);
    const k = xe(() => {
      var M;
      return e.width ?? ((M = o.style) == null ? void 0 : M.width) ?? i;
    }), x = xe(() => {
      var M;
      return e.height ?? ((M = o.style) == null ? void 0 : M.height) ?? r;
    }), O = typeof window > "u" || window.chrome ? "crispEdges" : "geometricPrecision", y = ue(() => typeof e.nodeColor == "string" ? () => e.nodeColor : e.nodeColor), S = ue(
      () => typeof e.nodeStrokeColor == "string" ? () => e.nodeStrokeColor : e.nodeStrokeColor
    ), L = ue(
      () => typeof e.nodeClassName == "string" ? () => e.nodeClassName : typeof e.nodeClassName == "function" ? e.nodeClassName : () => ""
    ), U = ue(() => Ui(m.value.filter((M) => !M.hidden))), F = ue(() => ({
      x: -l.value.x / l.value.zoom,
      y: -l.value.y / l.value.zoom,
      width: c.value.width / l.value.zoom,
      height: c.value.height / l.value.zoom
    })), X = ue(
      () => m.value && m.value.length ? Bf(U.value, F.value) : F.value
    ), ie = ue(() => {
      const M = X.value.width / k.value, z = X.value.height / x.value;
      return Math.max(M, z);
    }), Y = ue(() => {
      const M = ie.value * k.value, z = ie.value * x.value, A = e.offsetScale * ie.value;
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
    Ml(
      (M) => {
        if (E.value) {
          const z = bt(E.value), A = (j) => {
            if (j.sourceEvent.type !== "wheel" || !f.value || !v.value)
              return;
            const se = j.sourceEvent.ctrlKey && xn() ? 10 : 1, q = -j.sourceEvent.deltaY * (j.sourceEvent.deltaMode === 1 ? 0.05 : j.sourceEvent.deltaMode ? 1 : 2e-3) * e.zoomStep, W = l.value.zoom * 2 ** (q * se);
            v.value.scaleTo(f.value, W);
          }, R = (j) => {
            if (j.sourceEvent.type !== "mousemove" || !f.value || !v.value)
              return;
            const se = ie.value * Math.max(1, l.value.zoom) * (e.inversePan ? -1 : 1), q = {
              x: l.value.x - j.sourceEvent.movementX * se,
              y: l.value.y - j.sourceEvent.movementY * se
            }, W = [
              [0, 0],
              [c.value.width, c.value.height]
            ], J = tr.translate(q.x, q.y).scale(l.value.zoom), ce = v.value.constrain()(J, W, u.value);
            v.value.transform(f.value, ce);
          }, Z = Jy().wheelDelta((j) => bi(j) * (e.zoomStep / 10)).on("zoom", e.pannable ? R : () => {
          }).on("zoom.wheel", e.zoomable ? A : () => {
          });
          z.call(Z), M(() => {
            z.on("zoom", null);
          });
        }
      },
      { flush: "post" }
    );
    function T(M) {
      const [z, A] = yt(M);
      t("click", { event: M, position: { x: z, y: A } });
    }
    function oe(M, z) {
      const A = { event: M, node: z, connectedEdges: Ct([z], a.value) };
      d.miniMapNodeClick(A), t("nodeClick", A);
    }
    function h(M, z) {
      const A = { event: M, node: z, connectedEdges: Ct([z], a.value) };
      d.miniMapNodeDoubleClick(A), t("nodeDblclick", A);
    }
    function C(M, z) {
      const A = { event: M, node: z, connectedEdges: Ct([z], a.value) };
      d.miniMapNodeMouseEnter(A), t("nodeMouseenter", A);
    }
    function p(M, z) {
      const A = { event: M, node: z, connectedEdges: Ct([z], a.value) };
      d.miniMapNodeMouseMove(A), t("nodeMousemove", A);
    }
    function P(M, z) {
      const A = { event: M, node: z, connectedEdges: Ct([z], a.value) };
      d.miniMapNodeMouseLeave(A), t("nodeMouseleave", A);
    }
    return (M, z) => (H(), De(V(Sa), {
      position: M.position,
      class: Ve(["vue-flow__minimap", { pannable: M.pannable, zoomable: M.zoomable }])
    }, {
      default: Ye(() => [
        (H(), ee("svg", {
          ref_key: "el",
          ref: E,
          width: k.value,
          height: x.value,
          viewBox: [Y.value.x, Y.value.y, Y.value.width, Y.value.height].join(" "),
          role: "img",
          "aria-labelledby": `vue-flow__minimap-${V(s)}`,
          onClick: T
        }, [
          M.ariaLabel ? (H(), ee("title", {
            key: 0,
            id: `vue-flow__minimap-${V(s)}`
          }, Me(M.ariaLabel), 9, o0)) : pe("", !0),
          (H(!0), ee(Ae, null, nt(V(m), (A) => (H(), De(t0, {
            id: A.id,
            key: A.id,
            f: "",
            position: A.computedPosition,
            dimensions: A.dimensions,
            selected: A.selected,
            dragging: A.dragging,
            style: Le(A.style),
            class: Ve(L.value(A)),
            color: y.value(A),
            "border-radius": M.nodeBorderRadius,
            "stroke-color": S.value(A),
            "stroke-width": M.nodeStrokeWidth,
            "shape-rendering": V(O),
            type: A.type,
            hidden: A.hidden,
            onClick: (R) => oe(R, A),
            onDblclick: (R) => h(R, A),
            onMouseenter: (R) => C(R, A),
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
          }, null, 8, i0)
        ], 8, n0))
      ]),
      _: 1
    }, 8, ["position", "class"]));
  }
}), a0 = { class: "schema-node__header" }, l0 = ["title"], u0 = { class: "schema-node__header-count" }, c0 = { class: "schema-node__columns" }, d0 = ["title"], f0 = {
  key: 0,
  class: "schema-node__badge schema-node__badge--pk"
}, h0 = {
  key: 1,
  class: "schema-node__badge schema-node__badge--uq"
}, v0 = {
  key: 2,
  class: "schema-node__badge schema-node__badge--nn"
}, p0 = { class: "schema-node__col-type" }, g0 = {
  key: 0,
  class: "schema-node__empty"
}, m0 = /* @__PURE__ */ Ne({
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
      class: Ve(["schema-node", { "schema-node--selected": e.selected }])
    }, [
      K("div", a0, [
        K("span", {
          class: "schema-node__header-name",
          title: e.data.label
        }, Me(e.data.label), 9, l0),
        K("span", u0, Me(e.data.columnCount), 1)
      ]),
      K("div", c0, [
        (H(!0), ee(Ae, null, nt(e.data.columns, (l) => (H(), ee("div", {
          key: l.id,
          class: "schema-node__col"
        }, [
          Oe(V(Jt), {
            type: "target",
            position: V(ae).Left,
            id: "target-" + l.id,
            class: "schema-node__handle schema-node__handle--target",
            style: { top: "auto" }
          }, null, 8, ["position", "id"]),
          K("span", {
            class: "schema-node__col-name",
            title: l.name
          }, Me(l.name), 9, d0),
          n(l) ? (H(), ee("span", f0, "PK")) : pe("", !0),
          o(l) ? (H(), ee("span", h0, "UQ")) : pe("", !0),
          i(l) ? (H(), ee("span", v0, "NN")) : pe("", !0),
          K("span", p0, Me(r(l.col_type)), 1),
          Oe(V(Jt), {
            type: "source",
            position: V(ae).Right,
            id: "source-" + l.id,
            class: "schema-node__handle schema-node__handle--source",
            style: { top: "auto" }
          }, null, 8, ["position", "id"])
        ]))), 128)),
        e.data.columns.length ? pe("", !0) : (H(), ee("div", g0, "No columns"))
      ])
    ], 2));
  }
}), y0 = ["onClick"], _0 = /* @__PURE__ */ Ne({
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
      const d = Math.max(0, Math.min(n.x - u.left, u.width - c.width)), f = Math.max(0, Math.min(n.y - u.top, u.height - c.height));
      r.value = { left: `${d}px`, top: `${f}px`, visibility: "visible" };
    }
    ke(() => [n.x, n.y], () => {
      Ue(s);
    }), rt(() => {
      Ue(s), window.addEventListener("resize", s);
    }), No(() => window.removeEventListener("resize", s));
    const a = t;
    function l(u) {
      u.action(), a("close");
    }
    return (u, c) => (H(), ee("div", {
      ref_key: "layer",
      ref: o,
      class: "de-ctx-overlay",
      onClick: c[2] || (c[2] = (d) => a("close")),
      onContextmenu: c[3] || (c[3] = Tt((d) => a("close"), ["prevent"]))
    }, [
      K("div", {
        ref_key: "panel",
        ref: i,
        class: "de-ctx",
        style: Le(r.value),
        onClick: c[0] || (c[0] = Tt(() => {
        }, ["stop"])),
        onContextmenu: c[1] || (c[1] = Tt(() => {
        }, ["prevent", "stop"]))
      }, [
        (H(!0), ee(Ae, null, nt(e.items, (d, f) => (H(), ee("button", {
          key: f,
          class: Ve(["de-ctx-item", { "de-ctx-danger": d.danger }]),
          onClick: (v) => l(d)
        }, Me(d.label), 11, y0))), 128))
      ], 36)
    ], 544));
  }
});
function w0() {
  const e = ys({}), t = /* @__PURE__ */ new Map();
  function n(f, v) {
    let m = t.get(f);
    return m || (m = { focused: !1, dirty: !1, pending: [], lastProp: v }, t.set(f, m), f in e || (e[f] = v)), m;
  }
  function o(f, v) {
    !v.focused && !v.dirty && v.pending.length === 0 && (t.delete(f), delete e[f]);
  }
  function i(f, v) {
    return f in e ? e[f] : v;
  }
  function r(f, v) {
    const m = n(f, v);
    m.focused = !0;
  }
  function s(f, v, m) {
    const E = n(f, v);
    e[f] = m, E.dirty = !0;
  }
  function a(f, v, m, E = {}) {
    const k = n(f, v), x = k.pending.length ? k.pending[k.pending.length - 1] : v;
    return k.dirty = !1, !E.allowEmpty && !m ? (e[f] = x, o(f, k), null) : (e[f] = m, m === x ? (o(f, k), null) : (k.pending.push(m), m));
  }
  function l(f, v) {
    const m = t.get(f);
    m && (m.focused = !1, m.lastProp = v, o(f, m));
  }
  function u(f) {
    for (const [v, m] of [...t.entries()]) {
      if (!f.has(v)) {
        t.delete(v), delete e[v];
        continue;
      }
      const E = f.get(v);
      if (E !== m.lastProp) {
        m.lastProp = E;
        const k = m.pending.indexOf(E);
        k >= 0 && m.pending.splice(0, k + 1);
      }
      o(v, m);
    }
  }
  function c(f, v) {
    const m = t.get(f);
    if (m) {
      if (v === void 0)
        m.pending = [];
      else {
        const E = m.pending.indexOf(v);
        E >= 0 && m.pending.splice(E, 1);
      }
      !m.dirty && m.pending.length === 0 && (e[f] = m.lastProp), o(f, m);
    }
  }
  function d() {
    for (const [f, v] of [...t.entries()])
      v.pending = [], v.dirty || (e[f] = v.lastProp), o(f, v);
  }
  return { valueOf: i, onFocus: r, onInput: s, commit: a, onBlur: l, reconcile: u, reject: c, clearPending: d };
}
const li = (e, t) => `${e} ${t}${e === 1 ? "" : "s"}`;
function b0(e, t, n) {
  return [li(e, "table"), li(t, "column"), li(n, "relation")].join(" · ");
}
const ve = {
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
  return { type: ve.COLUMN_ADDED, body: { id: e.id, table_id: e.table_id, name: e.name, col_type: e.col_type, primary_key: e.primary_key, nullable: e.nullable, unique_col: e.unique_col } };
}
function vs(e) {
  return { type: ve.RELATION_ADDED, body: { id: e.id, from_table_id: e.from_table_id, to_table_id: e.to_table_id, from_column_id: e.from_column_id, to_column_id: e.to_column_id, relation_type: e.relation_type, name: e.name } };
}
function $0(e, t) {
  const n = e.body;
  switch (e.type) {
    case ve.TABLE_ADDED:
      return [{ type: ve.TABLE_REMOVED, body: { id: n.id } }];
    case ve.TABLE_REMOVED: {
      const o = ui(t, n.id);
      if (!o) return [];
      const i = [{ type: ve.TABLE_ADDED, body: { id: o.id, name: o.name, description: o.description } }];
      o.layout && typeof o.layout.x == "number" && i.push({ type: ve.LAYOUT_POSITION_SET, body: { table_id: o.id, x: o.layout.x, y: o.layout.y } });
      for (const r of o.columns || []) i.push(hs(r));
      for (const r of t.relations)
        (r.from_table_id === o.id || r.to_table_id === o.id) && i.push(vs(r));
      return i;
    }
    case ve.TABLE_UPDATED: {
      const o = ui(t, n.id);
      if (!o) return [];
      const i = { id: o.id };
      return "name" in n && (i.name = o.name), "description" in n && (i.description = o.description ?? ""), [{ type: ve.TABLE_UPDATED, body: i }];
    }
    case ve.COLUMN_ADDED:
      return [{ type: ve.COLUMN_REMOVED, body: { id: n.id } }];
    case ve.COLUMN_REMOVED: {
      const o = fs(t, n.id);
      return o ? [hs(o)] : [];
    }
    case ve.COLUMN_UPDATED: {
      const o = fs(t, n.id);
      if (!o) return [];
      const i = { id: o.id };
      for (const r of ["name", "col_type", "primary_key", "nullable", "unique_col"])
        r in n && (i[r] = o[r]);
      return [{ type: ve.COLUMN_UPDATED, body: i }];
    }
    case ve.RELATION_ADDED:
      return [{ type: ve.RELATION_REMOVED, body: { id: n.id } }];
    case ve.RELATION_REMOVED: {
      const o = t.relations.find((i) => i.id === n.id);
      return o ? [vs(o)] : [];
    }
    case ve.RELATION_UPDATED: {
      const o = t.relations.find((r) => r.id === n.id);
      if (!o) return [];
      const i = { id: o.id };
      return "relation_type" in n && (i.relation_type = o.relation_type), "name" in n && (i.name = o.name ?? ""), [{ type: ve.RELATION_UPDATED, body: i }];
    }
    case ve.LAYOUT_POSITION_SET: {
      const o = ui(t, n.table_id);
      return !o?.layout || typeof o.layout.x != "number" ? [] : [{ type: ve.LAYOUT_POSITION_SET, body: { table_id: o.id, x: o.layout.x, y: o.layout.y } }];
    }
    default:
      return null;
  }
}
function E0(e, t) {
  const n = [];
  for (const o of [...e].reverse()) {
    const i = $0(o, t);
    if (i === null) return null;
    n.push(...i);
  }
  return n;
}
const x0 = { one_to_many: "1:N", many_to_one: "N:1", one_to_one: "1:1", many_to_many: "N:N" }, S0 = { one_to_many: "<", many_to_one: ">", one_to_one: "-", many_to_many: "<>" };
function el(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) for (const o of n.columns || []) t.set(o.id, o);
  return t;
}
function N0(e, t) {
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
      i.push(`-- FK ${s.name} -> ${a.name} (${x0[r.relation_type] || r.relation_type})`);
  }
  return i.join(`
`);
}
function St(e) {
  return /^[A-Za-z_][A-Za-z0-9_]*$/.test(e) ? e : `"${e.replace(/"/g, "")}"`;
}
function k0(e, t) {
  const n = new Map(e.map((r) => [r.id, r])), o = el(e), i = [];
  for (const r of e) {
    i.push(`Table ${St(r.name)} {`);
    for (const s of r.columns || []) {
      const a = [];
      s.primary_key && a.push("pk"), s.unique_col && !s.primary_key && a.push("unique"), s.nullable === !1 && !s.primary_key && a.push("not null");
      const l = a.length ? ` [${a.join(", ")}]` : "";
      i.push(`  ${St(s.name)} ${(s.col_type || "TEXT").toLowerCase()}${l}`);
    }
    r.description && i.push(`  Note: '${r.description.replace(/'/g, "\\'")}'`), i.push("}", "");
  }
  for (const r of t) {
    const s = n.get(r.from_table_id), a = n.get(r.to_table_id);
    if (!s || !a) continue;
    const l = r.from_column_id ? o.get(r.from_column_id) : void 0, u = r.to_column_id ? o.get(r.to_column_id) : void 0, c = S0[r.relation_type] || ">";
    if (l && u) {
      const d = r.name ? `${St(r.name)}: ` : "";
      i.push(`Ref ${d}${St(s.name)}.${St(l.name)} ${c} ${St(a.name)}.${St(u.name)}`);
    } else
      i.push(`// Ref ${s.name} ${c} ${a.name} (column ends not set)`);
  }
  return i.join(`
`);
}
const C0 = {
  key: 0,
  class: "de-error"
}, M0 = ["disabled"], T0 = {
  key: 1,
  class: "de-toolbar"
}, D0 = { class: "de-muted de-sm" }, I0 = { class: "de-flow-wrap" }, A0 = {
  key: 0,
  class: "de-empty",
  role: "status"
}, P0 = {
  key: 1,
  class: "de-empty"
}, O0 = {
  key: 3,
  class: "de-panel"
}, z0 = { class: "de-panel-head" }, R0 = { class: "de-panel-name" }, B0 = {
  key: 0,
  class: "de-read-description"
}, L0 = { class: "de-panel-label" }, V0 = { class: "de-muted" }, H0 = { class: "de-read-columns" }, F0 = { key: 0 }, Y0 = { key: 1 }, U0 = { key: 2 }, X0 = {
  key: 4,
  class: "de-panel"
}, G0 = { class: "de-panel-head" }, q0 = ["value"], Z0 = ["value"], K0 = { class: "de-panel-label" }, W0 = { class: "de-muted de-sm" }, Q0 = { class: "de-panel-cols" }, J0 = ["onClick"], j0 = ["value", "onFocus", "onInput", "onChange", "onKeydown", "onBlur"], e1 = ["value", "onChange"], t1 = ["value"], n1 = ["onClick"], o1 = ["onClick"], i1 = ["onClick"], r1 = {
  key: 0,
  class: "de-muted de-sm"
}, s1 = { class: "de-panel-foot" }, a1 = {
  key: 5,
  class: "de-panel de-rel-panel"
}, l1 = { class: "de-panel-head" }, u1 = { class: "de-rel-ends" }, c1 = { class: "de-rel-end" }, d1 = { class: "de-rel-tbl" }, f1 = {
  key: 0,
  class: "de-rel-col"
}, h1 = { class: "de-rel-end" }, v1 = { class: "de-rel-tbl" }, p1 = {
  key: 0,
  class: "de-rel-col"
}, g1 = { class: "de-rel-section" }, m1 = { class: "de-rel-types" }, y1 = ["onClick"], _1 = { class: "de-rel-section" }, w1 = ["value"], b1 = { class: "de-panel-foot" }, $1 = "chestor.db_schema:state", E1 = /* @__PURE__ */ Ne({
  __name: "DbSchema",
  setup(e) {
    const t = Dl(), n = ue(() => t.value?.entryId || ""), o = ue(() => (t.value?.mode || "preview") === "full"), i = ue(() => o.value && !t.value?.readOnly), r = Ee([]), s = Ee([]), a = Ee([]), l = Ee([]), u = Ee(""), c = Ee(!0), d = Ee(""), f = Ee(null), v = Ee(null), m = ["TEXT", "INTEGER", "BIGINT", "BOOLEAN", "NUMERIC", "TIMESTAMP", "UUID", "JSONB"], E = [
      { value: "one_to_one", label: "1:1" },
      { value: "one_to_many", label: "1:N" },
      { value: "many_to_one", label: "N:1" },
      { value: "many_to_many", label: "N:N" }
    ], k = { one_to_many: "1:N", many_to_one: "N:1", one_to_one: "1:1", many_to_many: "N:N" }, x = {
      one_to_one: "var(--de-rel-one-to-one)",
      one_to_many: "var(--de-accent)",
      many_to_one: "var(--de-rel-many-to-one)",
      many_to_many: "var(--de-rel-many-to-many)"
    };
    function O(w, N) {
      const b = w, B = b?.response?.data?.error;
      return typeof B == "string" && B ? B : typeof b?.message == "string" && b.message && !/request failed|status code/i.test(b.message) ? b.message : N;
    }
    const y = () => `/api/v1/workspace/db-schema/${encodeURIComponent(n.value)}`, S = () => r.value.find((w) => w.id === f.value) || null, L = () => s.value.find((w) => w.id === v.value) || null, U = (w) => r.value.find((N) => N.id === w)?.name || "?", F = (w) => {
      for (const N of r.value) {
        const b = (N.columns || []).find((B) => B.id === w);
        if (b) return b.name;
      }
      return null;
    }, X = () => r.value.reduce((w, N) => w + (N.columns || []).length, 0), ie = `dbflow-${n.value || "x"}-${t.value?.mode || "preview"}`, { fitView: Y, screenToFlowCoordinate: G, onNodesInitialized: T } = Ce(ie), oe = Ee(null);
    function h(w, N) {
      w.preventDefault?.(), oe.value = { x: w.clientX, y: w.clientY, items: N };
    }
    function C() {
      oe.value = null;
    }
    const p = /* @__PURE__ */ new Map();
    let P = !1;
    function M(w, N) {
      const b = p.get(w.id);
      return b && Date.now() - b.ts < 5e3 ? { x: b.x, y: b.y } : w.layout && typeof w.layout.x == "number" ? { x: w.layout.x, y: w.layout.y } : { x: 60 + N % 4 * 320, y: 60 + Math.floor(N / 4) * 300 };
    }
    const z = { schemaTable: fn(m0) };
    function A() {
      const w = r.value.map((B, me) => ({
        id: B.id,
        type: "schemaTable",
        position: M(B, me),
        data: { label: B.name, tableId: B.id, columns: B.columns || [], columnCount: (B.columns || []).length }
      }));
      a.value = w;
      const N = new Set(r.value.map((B) => B.id)), b = s.value.filter((B) => N.has(B.from_table_id) && N.has(B.to_table_id)).map((B) => {
        const me = x[B.relation_type] || "var(--de-accent)";
        return {
          id: B.id,
          source: B.from_table_id,
          target: B.to_table_id,
          sourceHandle: B.from_column_id ? "source-" + B.from_column_id : void 0,
          targetHandle: B.to_column_id ? "target-" + B.to_column_id : void 0,
          type: "smoothstep",
          class: "rel-edge",
          label: B.name || k[B.relation_type] || B.relation_type,
          data: { relation_type: B.relation_type },
          style: { stroke: me, strokeWidth: 1.8 },
          markerEnd: { type: go.ArrowClosed, width: 14, height: 11, color: me }
        };
      });
      l.value = b;
    }
    const R = w0();
    let Z, j = 0, se = Promise.resolve();
    function q(w, N) {
      const b = /* @__PURE__ */ new Map();
      for (const B of w) {
        b.set(`table-name:${B.id}`, B.name), b.set(`table-desc:${B.id}`, B.description || "");
        for (const me of B.columns || [])
          b.set(`col-name:${me.id}`, me.name), b.set(`col-type:${me.id}`, me.col_type || "");
      }
      for (const B of N)
        b.set(`rel-name:${B.id}`, B.name || "");
      return b;
    }
    function W(w, N = !1) {
      const b = typeof w?.seq == "number" ? w.seq : void 0;
      if (N && typeof b == "number" && typeof Z == "number" && b < Z)
        return !1;
      typeof b == "number" && (Z = typeof Z == "number" ? Math.max(Z, b) : b);
      const B = w?.tables ?? [], me = w?.relations ?? [];
      return r.value = B, s.value = me, w?.thread_id && (u.value = w.thread_id), f.value && !B.some((Re) => Re.id === f.value) && (f.value = null), v.value && !me.some((Re) => Re.id === v.value) && (v.value = null), R.reconcile(q(B, me)), A(), !0;
    }
    async function J(w = !1) {
      w || (c.value = !0, R.clearPending());
      const N = ++j;
      try {
        const { data: b } = await rr.get(y());
        if (!b.success) throw new Error(b.error || "Couldn’t load the schema.");
        if (N !== j) return;
        W(b.schema, w), d.value = "";
      } catch (b) {
        if (N !== j) return;
        d.value = O(b, "Couldn’t load the schema.");
      } finally {
        !w && N === j && (c.value = !1);
      }
    }
    const ce = [], _e = [];
    function ge() {
      return JSON.parse(JSON.stringify({ tables: r.value, relations: s.value }));
    }
    function be(w) {
      const N = se.then(w);
      return se = N.then(
        () => {
        },
        (b) => {
          d.value = O(b, "Couldn’t save the schema.");
        }
      ), N;
    }
    async function de(w, N = !0, b) {
      if (!i.value || !w.length)
        return b && R.reject(b.key, b.value), !1;
      d.value = "";
      const B = N ? E0(w, ge()) : null;
      try {
        const { data: me } = await rr.post(`${y()}/apply`, { commands: w });
        return me.success ? (N && B && (ce.push({ undo: B, redo: w }), ce.length > 100 && ce.shift(), _e.length = 0), j += 1, W(me.schema), d.value = "", !0) : (b ? R.reject(b.key, b.value) : R.clearPending(), d.value = me.error || "apply failed", !1);
      } catch (me) {
        return b ? R.reject(b.key, b.value) : R.clearPending(), d.value = O(me, "Couldn’t save the schema."), !1;
      }
    }
    function fe(w, N = !0, b) {
      return !i.value || !w.length ? (b && R.reject(b.key, b.value), Promise.resolve(!1)) : be(() => de(w, N, b));
    }
    function _() {
      return i.value ? be(async () => {
        const w = ce[ce.length - 1];
        !w || !await de(w.undo, !1) || (ce.pop(), _e.push(w));
      }) : Promise.resolve();
    }
    function g() {
      return i.value ? be(async () => {
        const w = _e[_e.length - 1];
        !w || !await de(w.redo, !1) || (_e.pop(), ce.push(w));
      }) : Promise.resolve();
    }
    const $ = (w, N, b) => fe([{ type: w, body: N }], !0, b), I = () => crypto?.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random());
    async function D() {
      try {
        await Y({ padding: 0.2, maxZoom: 1 });
      } catch (w) {
        d.value = O(w, "Couldn’t fit the schema. Try Fit again.");
      }
    }
    function Q(w, N) {
      if (!N.includes(w)) return w;
      let b = 2;
      for (; N.includes(`${w}_${b}`); ) b++;
      return `${w}_${b}`;
    }
    function te() {
      Ue(() => {
        const N = (document.activeElement?.getRootNode?.() ?? document).querySelector?.(".de-panel-name") ?? document.querySelector(".de-panel-name");
        N?.focus(), N?.select();
      });
    }
    function le(w) {
      const N = I(), b = Q("new_table", r.value.map((me) => me.name)), B = [
        { type: ve.TABLE_ADDED, body: { id: N, name: b } },
        { type: ve.COLUMN_ADDED, body: { id: I(), table_id: N, name: "id", col_type: "UUID", primary_key: !0 } }
      ];
      return w && B.push({ type: ve.LAYOUT_POSITION_SET, body: { table_id: N, x: Math.round(w.x), y: Math.round(w.y) } }), fe(B).then(() => {
        v.value = null, f.value = N, te();
      }), N;
    }
    function re(w) {
      const N = I(), b = Q(w.name, r.value.map((Re) => Re.name)), B = [{ type: ve.TABLE_ADDED, body: { id: N, name: b, description: w.description } }];
      for (const Re of w.columns || [])
        B.push({ type: ve.COLUMN_ADDED, body: { id: I(), table_id: N, name: Re.name, col_type: Re.col_type, primary_key: Re.primary_key, nullable: Re.nullable, unique_col: Re.unique_col } });
      const me = w.layout && typeof w.layout.x == "number" ? { x: w.layout.x + 40, y: w.layout.y + 40 } : void 0;
      me && B.push({ type: ve.LAYOUT_POSITION_SET, body: { table_id: N, x: Math.round(me.x), y: Math.round(me.y) } }), fe(B).then(() => {
        v.value = null, f.value = N;
      });
    }
    function he(w, N) {
      const b = `table-name:${w.id}`, B = R.commit(b, w.name, N, { allowEmpty: !1 });
      B !== null && $(ve.TABLE_UPDATED, { id: w.id, name: B }, { key: b, value: B });
    }
    function ye(w, N) {
      const b = `table-desc:${w.id}`, B = R.commit(b, w.description || "", N, { allowEmpty: !0 });
      B !== null && $(ve.TABLE_UPDATED, { id: w.id, description: B }, { key: b, value: B });
    }
    function $e(w) {
      $(ve.TABLE_REMOVED, { id: w.id }), f.value === w.id && (f.value = null);
    }
    function qe(w) {
      const N = Q("column", (w.columns || []).map((b) => b.name));
      $(ve.COLUMN_ADDED, { id: I(), table_id: w.id, name: N, col_type: "TEXT" });
    }
    function Be(w, N, b) {
      $(ve.COLUMN_UPDATED, { id: w.id, ...N }, b);
    }
    function Pn(w, N) {
      const b = `col-name:${w.id}`, B = R.commit(b, w.name, N, { allowEmpty: !1 });
      B !== null && Be(w, { name: B }, { key: b, value: B });
    }
    function Ho(w, N) {
      const b = `col-type:${w.id}`, B = R.commit(b, w.col_type || "", N, { allowEmpty: !1 });
      B !== null && Be(w, { col_type: B }, { key: b, value: B });
    }
    function Fo(w) {
      $(ve.COLUMN_REMOVED, { id: w.id });
    }
    function tl(w, N) {
      N !== w.relation_type && $(ve.RELATION_UPDATED, { id: w.id, relation_type: N });
    }
    function nr(w, N) {
      const b = `rel-name:${w.id}`, B = R.commit(b, w.name || "", N, { allowEmpty: !0 });
      B !== null && $(ve.RELATION_UPDATED, { id: w.id, name: B }, { key: b, value: B });
    }
    function Yo(w) {
      $(ve.RELATION_REMOVED, { id: w.id }), v.value === w.id && (v.value = null);
    }
    T(() => {
      !P && a.value.length && (P = !0, D());
    });
    function nl({ nodes: w }) {
      const N = [];
      for (const b of w || []) {
        const B = Math.round(b.position.x), me = Math.round(b.position.y);
        p.set(b.id, { x: B, y: me, ts: Date.now() }), N.push({ type: ve.LAYOUT_POSITION_SET, body: { table_id: b.id, x: B, y: me } });
      }
      N.length && fe(N);
    }
    let Uo = null, Xo = !1;
    function ol(w) {
      Xo = !1, Uo = w?.nodeId && w?.handleType === "source" ? { table: w.nodeId, column: (w.handleId || "").replace("source-", "") || void 0 } : null;
    }
    function il(w) {
      if (Xo = !0, !i.value || !w.source || !w.target) return;
      const N = (w.sourceHandle || "").replace("source-", "") || void 0, b = (w.targetHandle || "").replace("target-", "") || void 0;
      s.value.some((me) => me.from_table_id === w.source && me.to_table_id === w.target && (me.from_column_id || void 0) === N && (me.to_column_id || void 0) === b) || $(ve.RELATION_ADDED, {
        id: I(),
        from_table_id: w.source,
        to_table_id: w.target,
        from_column_id: N,
        to_column_id: b,
        relation_type: "one_to_many"
      });
    }
    function rl(w) {
      const N = Uo;
      if (Uo = null, Xo || !N || !i.value || !(w instanceof MouseEvent)) return;
      const b = w.target;
      if (!b || !b.classList.contains("vue-flow__pane")) return;
      const B = G({ x: w.clientX, y: w.clientY }), me = I(), Re = I(), wl = Q("new_table", r.value.map((bl) => bl.name));
      fe([
        { type: ve.TABLE_ADDED, body: { id: me, name: wl } },
        { type: ve.COLUMN_ADDED, body: { id: Re, table_id: me, name: "id", col_type: "UUID", primary_key: !0 } },
        { type: ve.LAYOUT_POSITION_SET, body: { table_id: me, x: Math.round(B.x), y: Math.round(B.y) } },
        { type: ve.RELATION_ADDED, body: { id: I(), from_table_id: N.table, to_table_id: me, from_column_id: N.column, to_column_id: Re, relation_type: "one_to_many" } }
      ]).then(() => {
        v.value = null, f.value = me, te();
      });
    }
    function or(w) {
      const N = /* @__PURE__ */ new Set(), b = /* @__PURE__ */ new Set();
      if (w) {
        N.add(w);
        for (const B of s.value)
          (B.from_table_id === w || B.to_table_id === w) && (b.add(B.id), N.add(B.from_table_id), N.add(B.to_table_id));
      }
      for (const B of a.value) B.class = w && !N.has(B.id) ? "de-dim" : "";
      for (const B of l.value) B.class = w ? b.has(B.id) ? "rel-edge de-edge-hot" : "rel-edge de-dim" : "rel-edge";
    }
    function sl({ node: w }) {
      w?.id && or(w.id);
    }
    function al() {
      or(null);
    }
    function ll({ node: w }) {
      o.value && (v.value = null, f.value = w.id);
    }
    function ul({ edge: w }) {
      o.value && w?.id && (f.value = null, v.value = w.id);
    }
    function cl() {
      f.value = null, v.value = null, C();
    }
    function dl({ event: w, node: N }) {
      if (!i.value) return;
      const b = r.value.find((B) => B.id === N.id);
      b && h(w, [
        { label: "Edit table", action: () => {
          v.value = null, f.value = b.id;
        } },
        { label: "Add column", action: () => qe(b) },
        { label: "Duplicate table", action: () => re(b) },
        { label: "Delete table", danger: !0, action: () => $e(b) }
      ]);
    }
    function fl({ event: w, edge: N }) {
      if (!i.value) return;
      const b = s.value.find((B) => B.id === N.id);
      b && h(w, [
        { label: "Edit relation", action: () => {
          f.value = null, v.value = b.id;
        } },
        { label: "Delete relation", danger: !0, action: () => Yo(b) }
      ]);
    }
    function hl(w) {
      if (!i.value) return;
      const N = w?.event || w;
      N.preventDefault?.(), h(N, [{ label: "Add table here", action: () => vl(N) }]);
    }
    function vl(w) {
      let N;
      try {
        const b = G({ x: w.clientX, y: w.clientY });
        N = { x: b.x, y: b.y };
      } catch (b) {
        d.value = O(b, "Couldn’t place this table. Try again.");
        return;
      }
      le(N);
    }
    function pl() {
      const w = r.value.map((N, b) => ({ type: ve.LAYOUT_POSITION_SET, body: { table_id: N.id, x: 60 + b % 4 * 340, y: 60 + Math.floor(b / 4) * 320 } }));
      p.clear(), w.length && fe(w).then(() => Ue(D));
    }
    function ir(w, N, b) {
      const B = new Blob([w], { type: b }), me = URL.createObjectURL(B), Re = document.createElement("a");
      Re.href = me, Re.download = N, Re.click(), setTimeout(() => URL.revokeObjectURL(me), 1e3);
    }
    function gl(w) {
      h(w, [
        { label: "SQL (.sql)", action: () => ir(N0(r.value, s.value), "schema.sql", "text/sql") },
        { label: "DBML (.dbml)", action: () => ir(k0(r.value, s.value), "schema.dbml", "text/plain") }
      ]);
    }
    const ml = Ee(null);
    function yl(w) {
      const N = w;
      return !!N && (N.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(N.tagName || ""));
    }
    function _l(w) {
      if (!i.value) return;
      if (yl(w.composedPath()[0] ?? w.target)) {
        w.key === "Escape" && w.composedPath()[0]?.blur?.();
        return;
      }
      const N = w.ctrlKey || w.metaKey;
      if (N && (w.key === "z" || w.key === "Z"))
        w.preventDefault(), w.shiftKey ? g() : _();
      else if (N && (w.key === "y" || w.key === "Y"))
        w.preventDefault(), g();
      else if (N && (w.key === "d" || w.key === "D")) {
        w.preventDefault();
        const b = S();
        b && re(b);
      } else if (N && w.key === "Enter")
        if (w.preventDefault(), w.shiftKey) le();
        else {
          const b = S();
          b && qe(b);
        }
      else if (w.key === "Delete" || w.key === "Backspace") {
        w.preventDefault();
        const b = L(), B = S();
        b ? Yo(b) : B && $e(B);
      } else w.key === "Escape" ? oe.value ? C() : (f.value = null, v.value = null) : w.shiftKey && (w.key === "1" || w.key === "!") && (w.preventDefault(), D());
    }
    let Go = [];
    return rt(async () => {
      await J();
      const w = u.value;
      if (w)
        for (const N of [`kickside.thread.${w}.projection.${$1}`, `kickside.thread.${w}`])
          try {
            Go.push(Il(N, () => {
              J(!0);
            }));
          } catch {
            d.value = "Live updates are unavailable. Reload to read the latest schema.";
          }
    }), No(() => {
      const w = [];
      for (const N of Go)
        try {
          N();
        } catch (b) {
          w.push(b);
        }
      if (Go = [], w.length) throw new AggregateError(w, "Couldn’t close live updates.");
    }), (w, N) => (H(), ee("div", {
      ref_key: "rootEl",
      ref: ml,
      class: Ve(["de", o.value ? "de--full" : "de--preview"]),
      tabindex: "0",
      onKeydown: _l
    }, [
      d.value ? (H(), ee("div", C0, [
        K("span", null, Me(d.value), 1),
        K("button", {
          class: "de-btn",
          disabled: c.value,
          "aria-label": "Retry schema loading",
          onClick: N[0] || (N[0] = (b) => J())
        }, "Retry", 8, M0),
        K("button", {
          class: "de-x de-x-sm",
          type: "button",
          "aria-label": "Dismiss error",
          title: "Dismiss",
          onClick: N[1] || (N[1] = (b) => d.value = "")
        }, "×")
      ])) : pe("", !0),
      o.value ? (H(), ee("div", T0, [
        i.value ? (H(), ee("button", {
          key: 0,
          class: "de-btn",
          onClick: le
        }, "+ Table")) : pe("", !0),
        K("button", {
          class: "de-btn de-ghost",
          title: "Fit to view",
          onClick: D
        }, "Fit"),
        i.value ? (H(), ee("button", {
          key: 1,
          class: "de-btn de-ghost",
          title: "Auto layout",
          onClick: pl
        }, "Arrange")) : pe("", !0),
        K("button", {
          class: "de-btn de-ghost",
          title: "Export schema",
          onClick: N[2] || (N[2] = (b) => gl(b))
        }, "Export"),
        N[26] || (N[26] = K("span", { class: "de-spacer" }, null, -1)),
        K("span", D0, Me(V(b0)(r.value.length, X(), s.value.length)) + " · live", 1)
      ])) : pe("", !0),
      K("div", I0, [
        Oe(V(Lv), {
          id: ie,
          nodes: a.value,
          "onUpdate:nodes": N[3] || (N[3] = (b) => a.value = b),
          edges: l.value,
          "onUpdate:edges": N[4] || (N[4] = (b) => l.value = b),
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
          onNodeDragStop: nl,
          onNodeClick: ll,
          onEdgeClick: ul,
          onPaneClick: cl,
          onConnectStart: ol,
          onConnect: il,
          onConnectEnd: rl,
          onNodeContextMenu: dl,
          onEdgeContextMenu: fl,
          onPaneContextMenu: hl,
          onNodeMouseEnter: sl,
          onNodeMouseLeave: al
        }, {
          default: Ye(() => [
            Oe(V(qv), {
              pattern: "dots",
              gap: 20,
              size: 1,
              "pattern-color": "color-mix(in srgb, var(--p-text-color) 22%, transparent)"
            }),
            o.value ? (H(), De(V(xp), {
              key: 0,
              position: "bottom-left",
              "show-interactive": !1
            }, {
              "icon-zoom-in": Ye(() => [
                Oe(V(qo), {
                  icon: "tabler:plus",
                  "aria-hidden": "true"
                }),
                N[27] || (N[27] = K("span", { class: "schema-sr" }, "Zoom in", -1))
              ]),
              "icon-zoom-out": Ye(() => [
                Oe(V(qo), {
                  icon: "tabler:minus",
                  "aria-hidden": "true"
                }),
                N[28] || (N[28] = K("span", { class: "schema-sr" }, "Zoom out", -1))
              ]),
              "icon-fit-view": Ye(() => [
                Oe(V(qo), {
                  icon: "tabler:maximize",
                  "aria-hidden": "true"
                }),
                N[29] || (N[29] = K("span", { class: "schema-sr" }, "Fit view", -1))
              ]),
              _: 1
            })) : pe("", !0),
            o.value ? (H(), De(V(s0), {
              key: 1,
              position: "bottom-right",
              pannable: !0,
              zoomable: !0
            })) : pe("", !0)
          ]),
          _: 1
        }, 8, ["nodes", "edges", "nodes-draggable", "nodes-connectable", "elements-selectable"]),
        c.value ? (H(), ee("div", A0, "Loading schema…")) : pe("", !0),
        !r.value.length && !c.value && !d.value ? (H(), ee("div", P0, Me(i.value ? "No tables — add one to start designing." : "No tables in this schema."), 1)) : pe("", !0),
        oe.value ? (H(), De(_0, {
          key: 2,
          x: oe.value.x,
          y: oe.value.y,
          items: oe.value.items,
          onClose: C
        }, null, 8, ["x", "y", "items"])) : pe("", !0),
        o.value && !i.value && S() ? (H(), ee("aside", O0, [
          K("div", z0, [
            K("h3", R0, Me(S().name), 1),
            K("button", {
              class: "de-x",
              "aria-label": "Close table inspector",
              onClick: N[5] || (N[5] = (b) => f.value = null)
            }, "×")
          ]),
          S().description ? (H(), ee("p", B0, Me(S().description), 1)) : pe("", !0),
          K("div", L0, [
            N[30] || (N[30] = Qn("Columns ", -1)),
            K("span", V0, Me(S().columns.length), 1)
          ]),
          K("dl", H0, [
            (H(!0), ee(Ae, null, nt(S().columns, (b) => (H(), ee(Ae, {
              key: b.id
            }, [
              K("dt", null, Me(b.name), 1),
              K("dd", null, [
                Qn(Me(b.col_type), 1),
                b.primary_key ? (H(), ee("span", F0, " · Primary key")) : pe("", !0),
                b.unique_col ? (H(), ee("span", Y0, " · Unique")) : pe("", !0),
                b.nullable === !1 ? (H(), ee("span", U0, " · Required")) : pe("", !0)
              ])
            ], 64))), 128))
          ]),
          N[31] || (N[31] = K("p", { class: "de-read-description de-muted" }, "Read only", -1))
        ])) : pe("", !0),
        i.value && S() ? (H(), ee("aside", X0, [
          K("div", G0, [
            N[32] || (N[32] = K("span", { class: "de-panel-kind" }, "TABLE", -1)),
            K("input", {
              class: "de-panel-name",
              value: V(R).valueOf(`table-name:${S().id}`, S().name),
              onFocus: N[6] || (N[6] = (b) => V(R).onFocus(`table-name:${S().id}`, S().name)),
              onInput: N[7] || (N[7] = (b) => V(R).onInput(`table-name:${S().id}`, S().name, b.target.value)),
              onChange: N[8] || (N[8] = (b) => he(S(), b.target.value)),
              onKeydown: N[9] || (N[9] = On(Tt((b) => he(S(), b.target.value), ["prevent"]), ["enter"])),
              onBlur: N[10] || (N[10] = (b) => V(R).onBlur(`table-name:${S().id}`, S().name))
            }, null, 40, q0),
            K("button", {
              class: "de-x",
              type: "button",
              "aria-label": "Close table editor",
              title: "Close",
              onClick: N[11] || (N[11] = (b) => f.value = null)
            }, "×")
          ]),
          K("input", {
            class: "de-panel-desc",
            value: V(R).valueOf(`table-desc:${S().id}`, S().description || ""),
            placeholder: "Add a description…",
            onFocus: N[12] || (N[12] = (b) => V(R).onFocus(`table-desc:${S().id}`, S().description || "")),
            onInput: N[13] || (N[13] = (b) => V(R).onInput(`table-desc:${S().id}`, S().description || "", b.target.value)),
            onChange: N[14] || (N[14] = (b) => ye(S(), b.target.value)),
            onKeydown: N[15] || (N[15] = On(Tt((b) => ye(S(), b.target.value), ["prevent"]), ["enter"])),
            onBlur: N[16] || (N[16] = (b) => V(R).onBlur(`table-desc:${S().id}`, S().description || ""))
          }, null, 40, Z0),
          K("div", K0, [
            N[33] || (N[33] = Qn("Columns ", -1)),
            K("span", W0, Me(S().columns.length), 1)
          ]),
          K("div", Q0, [
            (H(!0), ee(Ae, null, nt(S().columns, (b) => (H(), ee("div", {
              key: b.id,
              class: "de-panel-col"
            }, [
              K("button", {
                class: Ve(["de-flag de-pk", { on: b.primary_key }]),
                title: "Primary key",
                onClick: (B) => Be(b, { primary_key: !b.primary_key })
              }, "PK", 10, J0),
              K("input", {
                class: "de-col-name",
                value: V(R).valueOf(`col-name:${b.id}`, b.name),
                onFocus: (B) => V(R).onFocus(`col-name:${b.id}`, b.name),
                onInput: (B) => V(R).onInput(`col-name:${b.id}`, b.name, B.target.value),
                onChange: (B) => Pn(b, B.target.value),
                onKeydown: On(Tt((B) => Pn(b, B.target.value), ["prevent"]), ["enter"]),
                onBlur: (B) => V(R).onBlur(`col-name:${b.id}`, b.name)
              }, null, 40, j0),
              K("select", {
                class: "de-col-type",
                value: V(R).valueOf(`col-type:${b.id}`, b.col_type || ""),
                onChange: (B) => Ho(b, B.target.value)
              }, [
                (H(), ee(Ae, null, nt(m, (B) => K("option", {
                  key: B,
                  value: B
                }, Me(B), 9, t1)), 64))
              ], 40, e1),
              K("button", {
                class: Ve(["de-flag de-uq", { on: b.unique_col }]),
                title: "Unique",
                onClick: (B) => Be(b, { unique_col: !b.unique_col })
              }, "UQ", 10, n1),
              K("button", {
                class: Ve(["de-flag de-nn", { on: b.nullable === !1 }]),
                title: "Not null",
                onClick: (B) => Be(b, { nullable: b.nullable !== !1 })
              }, "NN", 10, o1),
              K("button", {
                class: "de-x de-x-sm",
                type: "button",
                "aria-label": "Remove column",
                title: "Remove column",
                onClick: (B) => Fo(b)
              }, "×", 8, i1)
            ]))), 128)),
            S().columns.length ? pe("", !0) : (H(), ee("p", r1, "No columns yet."))
          ]),
          K("div", s1, [
            K("button", {
              class: "de-btn",
              onClick: N[17] || (N[17] = (b) => qe(S()))
            }, "+ Column"),
            K("button", {
              class: "de-btn de-danger",
              onClick: N[18] || (N[18] = (b) => $e(S()))
            }, "Delete table")
          ])
        ])) : pe("", !0),
        i.value && L() ? (H(), ee("aside", a1, [
          K("div", l1, [
            K("span", {
              class: "de-panel-kind",
              style: Le({ color: x[L().relation_type] })
            }, "RELATION", 4),
            K("span", {
              class: "de-rel-badge",
              style: Le({ background: "color-mix(in srgb, " + x[L().relation_type] + " 18%, transparent)", color: x[L().relation_type] })
            }, Me(k[L().relation_type] || L().relation_type), 5),
            N[34] || (N[34] = K("span", { class: "de-spacer" }, null, -1)),
            K("button", {
              class: "de-x",
              type: "button",
              "aria-label": "Close relation editor",
              title: "Close",
              onClick: N[19] || (N[19] = (b) => v.value = null)
            }, "×")
          ]),
          K("div", u1, [
            K("div", c1, [
              K("span", d1, Me(U(L().from_table_id)), 1),
              F(L().from_column_id) ? (H(), ee("span", f1, Me(F(L().from_column_id)), 1)) : pe("", !0)
            ]),
            K("span", {
              class: "de-rel-arrow",
              style: Le({ color: x[L().relation_type] })
            }, "→", 4),
            K("div", h1, [
              K("span", v1, Me(U(L().to_table_id)), 1),
              F(L().to_column_id) ? (H(), ee("span", p1, Me(F(L().to_column_id)), 1)) : pe("", !0)
            ])
          ]),
          K("div", g1, [
            N[35] || (N[35] = K("label", { class: "de-panel-label" }, "Type", -1)),
            K("div", m1, [
              (H(), ee(Ae, null, nt(E, (b) => K("button", {
                key: b.value,
                class: Ve(["de-rel-type", { on: L().relation_type === b.value }]),
                style: Le(L().relation_type === b.value ? { borderColor: x[b.value], color: x[b.value] } : {}),
                onClick: (B) => tl(L(), b.value)
              }, Me(b.label), 15, y1)), 64))
            ])
          ]),
          K("div", _1, [
            N[36] || (N[36] = K("label", { class: "de-panel-label" }, "Name", -1)),
            K("input", {
              class: "de-col-name",
              value: V(R).valueOf(`rel-name:${L().id}`, L().name || ""),
              placeholder: "fk_name (optional)",
              onFocus: N[20] || (N[20] = (b) => V(R).onFocus(`rel-name:${L().id}`, L().name || "")),
              onInput: N[21] || (N[21] = (b) => V(R).onInput(`rel-name:${L().id}`, L().name || "", b.target.value)),
              onChange: N[22] || (N[22] = (b) => nr(L(), b.target.value)),
              onKeydown: N[23] || (N[23] = On(Tt((b) => nr(L(), b.target.value), ["prevent"]), ["enter"])),
              onBlur: N[24] || (N[24] = (b) => V(R).onBlur(`rel-name:${L().id}`, L().name || ""))
            }, null, 40, w1)
          ]),
          K("div", b1, [
            K("button", {
              class: "de-btn de-danger",
              onClick: N[25] || (N[25] = (b) => Yo(L()))
            }, "Delete relation")
          ])
        ])) : pe("", !0)
      ])
    ], 34));
  }
}), C1 = {
  rootComponent: E1
};
export {
  C1 as mountConfig
};
//# sourceMappingURL=lazy-mount-CoarBQgl.js.map
