import { getCurrentScope as cs, inject as Vt, effectScope as ds, watch as Ne, provide as Ot, getCurrentInstance as en, defineComponent as Se, createPropsRestProxy as dl, toRef as Ee, ref as be, computed as ce, onMounted as rt, openBlock as L, createElementBlock as te, normalizeClass as Be, unref as q, renderSlot as Te, useSlots as fs, onUnmounted as fl, createVNode as Oe, withCtx as Ye, reactive as hl, onScopeDispose as Zn, nextTick as Ue, onBeforeMount as vl, shallowRef as $t, createElementVNode as Z, Fragment as Ae, renderList as nt, normalizeStyle as Re, onBeforeUnmount as Eo, isMemoSame as pl, createBlock as De, createCommentVNode as me, toDisplayString as Me, isRef as Ti, toRefs as gl, customRef as ml, toValue as we, resolveComponent as hs, h as xe, useAttrs as Di, mergeProps as io, resolveDynamicComponent as Nt, createTextVNode as qn, markRaw as dn, readonly as yl, watchEffect as _l, normalizeProps as wl, withModifiers as Fo } from "vue";
import { u as bl } from "./wc-runtime-soyJW63L.js";
import { on as $l, api as er } from "@wippy-fe/proxy";
import { Icon as Yo } from "@iconify/vue";
function pn(e) {
  return cs() ? (Zn(e), !0) : !1;
}
function ct(e) {
  return typeof e == "function" ? e() : q(e);
}
const El = typeof window < "u" && typeof document < "u", xl = (e) => typeof e < "u", Sl = Object.prototype.toString, Nl = (e) => Sl.call(e) === "[object Object]", Cl = () => {
};
function kl(e, t) {
  function n(...o) {
    return new Promise((i, r) => {
      Promise.resolve(e(() => t.apply(this, o), { fn: t, thisArg: this, args: o })).then(i).catch(r);
    });
  }
  return n;
}
const vs = (e) => e();
function Ml(e = vs) {
  const t = be(!0);
  function n() {
    t.value = !1;
  }
  function o() {
    t.value = !0;
  }
  const i = (...r) => {
    t.value && e(...r);
  };
  return { isActive: yl(t), pause: n, resume: o, eventFilter: i };
}
function tr(e, t = !1, n = "Timeout") {
  return new Promise((o, i) => {
    setTimeout(t ? () => i(n) : o, e);
  });
}
function Tl(e, t, n = {}) {
  const {
    eventFilter: o = vs,
    ...i
  } = n;
  return Ne(
    e,
    kl(
      o,
      t
    ),
    i
  );
}
function Ht(e, t, n = {}) {
  const {
    eventFilter: o,
    ...i
  } = n, { eventFilter: r, pause: s, resume: a, isActive: l } = Ml(o);
  return { stop: Tl(
    e,
    t,
    {
      ...i,
      eventFilter: r
    }
  ), pause: s, resume: a, isActive: l };
}
function Dl(e, t = {}) {
  if (!Ti(e))
    return gl(e);
  const n = Array.isArray(e.value) ? Array.from({ length: e.value.length }) : {};
  for (const o in e.value)
    n[o] = ml(() => ({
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
function si(e, t = !1) {
  function n(d, { flush: h = "sync", deep: v = !1, timeout: E, throwOnTimeout: b } = {}) {
    let S = null;
    const P = [new Promise((y) => {
      S = Ne(
        e,
        (x) => {
          d(x) !== t && (S?.(), y(x));
        },
        {
          flush: h,
          deep: v,
          immediate: !0
        }
      );
    })];
    return E != null && P.push(
      tr(E, b).then(() => ct(e)).finally(() => S?.())
    ), Promise.race(P);
  }
  function o(d, h) {
    if (!Ti(d))
      return n((x) => x === d, h);
    const { flush: v = "sync", deep: E = !1, timeout: b, throwOnTimeout: S } = h ?? {};
    let _ = null;
    const y = [new Promise((x) => {
      _ = Ne(
        [e, d],
        ([R, Y]) => {
          t !== (R === Y) && (_?.(), x(R));
        },
        {
          flush: v,
          deep: E,
          immediate: !0
        }
      );
    })];
    return b != null && y.push(
      tr(b, S).then(() => ct(e)).finally(() => (_?.(), ct(e)))
    ), Promise.race(y);
  }
  function i(d) {
    return n((h) => !!h, d);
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
  function l(d, h) {
    return n((v) => {
      const E = Array.from(v);
      return E.includes(d) || E.includes(ct(d));
    }, h);
  }
  function u(d) {
    return c(1, d);
  }
  function c(d = 1, h) {
    let v = -1;
    return n(() => (v += 1, v >= d), h);
  }
  return Array.isArray(ct(e)) ? {
    toMatch: n,
    toContains: l,
    changed: u,
    changedTimes: c,
    get not() {
      return si(e, !t);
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
      return si(e, !t);
    }
  };
}
function ai(e) {
  return si(e);
}
function Il(e) {
  var t;
  const n = ct(e);
  return (t = n?.$el) != null ? t : n;
}
const ps = El ? window : void 0;
function gs(...e) {
  let t, n, o, i;
  if (typeof e[0] == "string" || Array.isArray(e[0]) ? ([n, o, i] = e, t = ps) : [t, n, o, i] = e, !t)
    return Cl;
  Array.isArray(n) || (n = [n]), Array.isArray(o) || (o = [o]);
  const r = [], s = () => {
    r.forEach((c) => c()), r.length = 0;
  }, a = (c, d, h, v) => (c.addEventListener(d, h, v), () => c.removeEventListener(d, h, v)), l = Ne(
    () => [Il(t), ct(i)],
    ([c, d]) => {
      if (s(), !c)
        return;
      const h = Nl(d) ? { ...d } : d;
      r.push(
        ...n.flatMap((v) => o.map((E) => a(c, v, E, h)))
      );
    },
    { immediate: !0, flush: "post" }
  ), u = () => {
    l(), s();
  };
  return pn(u), u;
}
function Al(e) {
  return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function nr(...e) {
  let t, n, o = {};
  e.length === 3 ? (t = e[0], n = e[1], o = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], o = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
  const {
    target: i = ps,
    eventName: r = "keydown",
    passive: s = !1,
    dedupe: a = !1
  } = o, l = Al(t);
  return gs(i, r, (c) => {
    c.repeat && ct(a) || l(c) && n(c);
  }, s);
}
function Pl(e) {
  return JSON.parse(JSON.stringify(e));
}
function Uo(e, t, n, o = {}) {
  var i, r, s;
  const {
    clone: a = !1,
    passive: l = !1,
    eventName: u,
    deep: c = !1,
    defaultValue: d,
    shouldEmit: h
  } = o, v = en(), E = n || v?.emit || ((i = v?.$emit) == null ? void 0 : i.bind(v)) || ((s = (r = v?.proxy) == null ? void 0 : r.$emit) == null ? void 0 : s.bind(v?.proxy));
  let b = u;
  t || (t = "modelValue"), b = b || `update:${t.toString()}`;
  const S = (y) => a ? typeof a == "function" ? a(y) : Pl(y) : y, _ = () => xl(e[t]) ? S(e[t]) : d, P = (y) => {
    h ? h(y) && E(b, y) : E(b, y);
  };
  if (l) {
    const y = _(), x = be(y);
    let R = !1;
    return Ne(
      () => e[t],
      (Y) => {
        R || (R = !0, x.value = S(Y), Ue(() => R = !1));
      }
    ), Ne(
      x,
      (Y) => {
        !R && (Y !== e[t] || c) && P(Y);
      },
      { deep: c }
    ), x;
  } else
    return ce({
      get() {
        return _();
      },
      set(y) {
        P(y);
      }
    });
}
var Ol = { value: () => {
} };
function xo() {
  for (var e = 0, t = arguments.length, n = {}, o; e < t; ++e) {
    if (!(o = arguments[e] + "") || o in n || /[\s.]/.test(o))
      throw new Error("illegal type: " + o);
    n[o] = [];
  }
  return new Wn(n);
}
function Wn(e) {
  this._ = e;
}
function zl(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var o = "", i = n.indexOf(".");
    if (i >= 0 && (o = n.slice(i + 1), n = n.slice(0, i)), n && !t.hasOwnProperty(n))
      throw new Error("unknown type: " + n);
    return { type: n, name: o };
  });
}
Wn.prototype = xo.prototype = {
  constructor: Wn,
  on: function(e, t) {
    var n = this._, o = zl(e + "", n), i, r = -1, s = o.length;
    if (arguments.length < 2) {
      for (; ++r < s; )
        if ((i = (e = o[r]).type) && (i = Rl(n[i], e.name)))
          return i;
      return;
    }
    if (t != null && typeof t != "function")
      throw new Error("invalid callback: " + t);
    for (; ++r < s; )
      if (i = (e = o[r]).type)
        n[i] = or(n[i], e.name, t);
      else if (t == null)
        for (i in n)
          n[i] = or(n[i], e.name, null);
    return this;
  },
  copy: function() {
    var e = {}, t = this._;
    for (var n in t)
      e[n] = t[n].slice();
    return new Wn(e);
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
function Rl(e, t) {
  for (var n = 0, o = e.length, i; n < o; ++n)
    if ((i = e[n]).name === t)
      return i.value;
}
function or(e, t, n) {
  for (var o = 0, i = e.length; o < i; ++o)
    if (e[o].name === t) {
      e[o] = Ol, e = e.slice(0, o).concat(e.slice(o + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
var li = "http://www.w3.org/1999/xhtml";
const ir = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: li,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function So(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), ir.hasOwnProperty(t) ? { space: ir[t], local: e } : e;
}
function Bl(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === li && t.documentElement.namespaceURI === li ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function Ll(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function ms(e) {
  var t = So(e);
  return (t.local ? Ll : Bl)(t);
}
function Vl() {
}
function Ii(e) {
  return e == null ? Vl : function() {
    return this.querySelector(e);
  };
}
function Hl(e) {
  typeof e != "function" && (e = Ii(e));
  for (var t = this._groups, n = t.length, o = new Array(n), i = 0; i < n; ++i)
    for (var r = t[i], s = r.length, a = o[i] = new Array(s), l, u, c = 0; c < s; ++c)
      (l = r[c]) && (u = e.call(l, l.__data__, c, r)) && ("__data__" in l && (u.__data__ = l.__data__), a[c] = u);
  return new Xe(o, this._parents);
}
function Fl(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function Yl() {
  return [];
}
function ys(e) {
  return e == null ? Yl : function() {
    return this.querySelectorAll(e);
  };
}
function Ul(e) {
  return function() {
    return Fl(e.apply(this, arguments));
  };
}
function Xl(e) {
  typeof e == "function" ? e = Ul(e) : e = ys(e);
  for (var t = this._groups, n = t.length, o = [], i = [], r = 0; r < n; ++r)
    for (var s = t[r], a = s.length, l, u = 0; u < a; ++u)
      (l = s[u]) && (o.push(e.call(l, l.__data__, u, s)), i.push(l));
  return new Xe(o, i);
}
function _s(e) {
  return function() {
    return this.matches(e);
  };
}
function ws(e) {
  return function(t) {
    return t.matches(e);
  };
}
var Gl = Array.prototype.find;
function Zl(e) {
  return function() {
    return Gl.call(this.children, e);
  };
}
function ql() {
  return this.firstElementChild;
}
function Wl(e) {
  return this.select(e == null ? ql : Zl(typeof e == "function" ? e : ws(e)));
}
var Kl = Array.prototype.filter;
function Ql() {
  return Array.from(this.children);
}
function Jl(e) {
  return function() {
    return Kl.call(this.children, e);
  };
}
function jl(e) {
  return this.selectAll(e == null ? Ql : Jl(typeof e == "function" ? e : ws(e)));
}
function eu(e) {
  typeof e != "function" && (e = _s(e));
  for (var t = this._groups, n = t.length, o = new Array(n), i = 0; i < n; ++i)
    for (var r = t[i], s = r.length, a = o[i] = [], l, u = 0; u < s; ++u)
      (l = r[u]) && e.call(l, l.__data__, u, r) && a.push(l);
  return new Xe(o, this._parents);
}
function bs(e) {
  return new Array(e.length);
}
function tu() {
  return new Xe(this._enter || this._groups.map(bs), this._parents);
}
function ro(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
ro.prototype = {
  constructor: ro,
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
function nu(e) {
  return function() {
    return e;
  };
}
function ou(e, t, n, o, i, r) {
  for (var s = 0, a, l = t.length, u = r.length; s < u; ++s)
    (a = t[s]) ? (a.__data__ = r[s], o[s] = a) : n[s] = new ro(e, r[s]);
  for (; s < l; ++s)
    (a = t[s]) && (i[s] = a);
}
function iu(e, t, n, o, i, r, s) {
  var a, l, u = /* @__PURE__ */ new Map(), c = t.length, d = r.length, h = new Array(c), v;
  for (a = 0; a < c; ++a)
    (l = t[a]) && (h[a] = v = s.call(l, l.__data__, a, t) + "", u.has(v) ? i[a] = l : u.set(v, l));
  for (a = 0; a < d; ++a)
    v = s.call(e, r[a], a, r) + "", (l = u.get(v)) ? (o[a] = l, l.__data__ = r[a], u.delete(v)) : n[a] = new ro(e, r[a]);
  for (a = 0; a < c; ++a)
    (l = t[a]) && u.get(h[a]) === l && (i[a] = l);
}
function ru(e) {
  return e.__data__;
}
function su(e, t) {
  if (!arguments.length)
    return Array.from(this, ru);
  var n = t ? iu : ou, o = this._parents, i = this._groups;
  typeof e != "function" && (e = nu(e));
  for (var r = i.length, s = new Array(r), a = new Array(r), l = new Array(r), u = 0; u < r; ++u) {
    var c = o[u], d = i[u], h = d.length, v = au(e.call(c, c && c.__data__, u, o)), E = v.length, b = a[u] = new Array(E), S = s[u] = new Array(E), _ = l[u] = new Array(h);
    n(c, d, b, S, _, v, t);
    for (var P = 0, y = 0, x, R; P < E; ++P)
      if (x = b[P]) {
        for (P >= y && (y = P + 1); !(R = S[y]) && ++y < E; )
          ;
        x._next = R || null;
      }
  }
  return s = new Xe(s, o), s._enter = a, s._exit = l, s;
}
function au(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function lu() {
  return new Xe(this._exit || this._groups.map(bs), this._parents);
}
function uu(e, t, n) {
  var o = this.enter(), i = this, r = this.exit();
  return typeof e == "function" ? (o = e(o), o && (o = o.selection())) : o = o.append(e + ""), t != null && (i = t(i), i && (i = i.selection())), n == null ? r.remove() : n(r), o && i ? o.merge(i).order() : i;
}
function cu(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, o = t._groups, i = n.length, r = o.length, s = Math.min(i, r), a = new Array(i), l = 0; l < s; ++l)
    for (var u = n[l], c = o[l], d = u.length, h = a[l] = new Array(d), v, E = 0; E < d; ++E)
      (v = u[E] || c[E]) && (h[E] = v);
  for (; l < i; ++l)
    a[l] = n[l];
  return new Xe(a, this._parents);
}
function du() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var o = e[t], i = o.length - 1, r = o[i], s; --i >= 0; )
      (s = o[i]) && (r && s.compareDocumentPosition(r) ^ 4 && r.parentNode.insertBefore(s, r), r = s);
  return this;
}
function fu(e) {
  e || (e = hu);
  function t(d, h) {
    return d && h ? e(d.__data__, h.__data__) : !d - !h;
  }
  for (var n = this._groups, o = n.length, i = new Array(o), r = 0; r < o; ++r) {
    for (var s = n[r], a = s.length, l = i[r] = new Array(a), u, c = 0; c < a; ++c)
      (u = s[c]) && (l[c] = u);
    l.sort(t);
  }
  return new Xe(i, this._parents).order();
}
function hu(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function vu() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function pu() {
  return Array.from(this);
}
function gu() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var o = e[t], i = 0, r = o.length; i < r; ++i) {
      var s = o[i];
      if (s)
        return s;
    }
  return null;
}
function mu() {
  let e = 0;
  for (const t of this)
    ++e;
  return e;
}
function yu() {
  return !this.node();
}
function _u(e) {
  for (var t = this._groups, n = 0, o = t.length; n < o; ++n)
    for (var i = t[n], r = 0, s = i.length, a; r < s; ++r)
      (a = i[r]) && e.call(a, a.__data__, r, i);
  return this;
}
function wu(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function bu(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function $u(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function Eu(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function xu(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function Su(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function Nu(e, t) {
  var n = So(e);
  if (arguments.length < 2) {
    var o = this.node();
    return n.local ? o.getAttributeNS(n.space, n.local) : o.getAttribute(n);
  }
  return this.each((t == null ? n.local ? bu : wu : typeof t == "function" ? n.local ? Su : xu : n.local ? Eu : $u)(n, t));
}
function $s(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function Cu(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function ku(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function Mu(e, t, n) {
  return function() {
    var o = t.apply(this, arguments);
    o == null ? this.style.removeProperty(e) : this.style.setProperty(e, o, n);
  };
}
function Tu(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? Cu : typeof t == "function" ? Mu : ku)(e, t, n ?? "")) : Zt(this.node(), e);
}
function Zt(e, t) {
  return e.style.getPropertyValue(t) || $s(e).getComputedStyle(e, null).getPropertyValue(t);
}
function Du(e) {
  return function() {
    delete this[e];
  };
}
function Iu(e, t) {
  return function() {
    this[e] = t;
  };
}
function Au(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function Pu(e, t) {
  return arguments.length > 1 ? this.each((t == null ? Du : typeof t == "function" ? Au : Iu)(e, t)) : this.node()[e];
}
function Es(e) {
  return e.trim().split(/^|\s+/);
}
function Ai(e) {
  return e.classList || new xs(e);
}
function xs(e) {
  this._node = e, this._names = Es(e.getAttribute("class") || "");
}
xs.prototype = {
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
function Ss(e, t) {
  for (var n = Ai(e), o = -1, i = t.length; ++o < i; )
    n.add(t[o]);
}
function Ns(e, t) {
  for (var n = Ai(e), o = -1, i = t.length; ++o < i; )
    n.remove(t[o]);
}
function Ou(e) {
  return function() {
    Ss(this, e);
  };
}
function zu(e) {
  return function() {
    Ns(this, e);
  };
}
function Ru(e, t) {
  return function() {
    (t.apply(this, arguments) ? Ss : Ns)(this, e);
  };
}
function Bu(e, t) {
  var n = Es(e + "");
  if (arguments.length < 2) {
    for (var o = Ai(this.node()), i = -1, r = n.length; ++i < r; )
      if (!o.contains(n[i]))
        return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? Ru : t ? Ou : zu)(n, t));
}
function Lu() {
  this.textContent = "";
}
function Vu(e) {
  return function() {
    this.textContent = e;
  };
}
function Hu(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function Fu(e) {
  return arguments.length ? this.each(e == null ? Lu : (typeof e == "function" ? Hu : Vu)(e)) : this.node().textContent;
}
function Yu() {
  this.innerHTML = "";
}
function Uu(e) {
  return function() {
    this.innerHTML = e;
  };
}
function Xu(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function Gu(e) {
  return arguments.length ? this.each(e == null ? Yu : (typeof e == "function" ? Xu : Uu)(e)) : this.node().innerHTML;
}
function Zu() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function qu() {
  return this.each(Zu);
}
function Wu() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function Ku() {
  return this.each(Wu);
}
function Qu(e) {
  var t = typeof e == "function" ? e : ms(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function Ju() {
  return null;
}
function ju(e, t) {
  var n = typeof e == "function" ? e : ms(e), o = t == null ? Ju : typeof t == "function" ? t : Ii(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), o.apply(this, arguments) || null);
  });
}
function ec() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function tc() {
  return this.each(ec);
}
function nc() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function oc() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function ic(e) {
  return this.select(e ? oc : nc);
}
function rc(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function sc(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function ac(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", o = t.indexOf(".");
    return o >= 0 && (n = t.slice(o + 1), t = t.slice(0, o)), { type: t, name: n };
  });
}
function lc(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, o = -1, i = t.length, r; n < i; ++n)
        r = t[n], (!e.type || r.type === e.type) && r.name === e.name ? this.removeEventListener(r.type, r.listener, r.options) : t[++o] = r;
      ++o ? t.length = o : delete this.__on;
    }
  };
}
function uc(e, t, n) {
  return function() {
    var o = this.__on, i, r = sc(t);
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
function cc(e, t, n) {
  var o = ac(e + ""), i, r = o.length, s;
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
  for (a = t ? uc : lc, i = 0; i < r; ++i)
    this.each(a(o[i], t, n));
  return this;
}
function Cs(e, t, n) {
  var o = $s(e), i = o.CustomEvent;
  typeof i == "function" ? i = new i(t, n) : (i = o.document.createEvent("Event"), n ? (i.initEvent(t, n.bubbles, n.cancelable), i.detail = n.detail) : i.initEvent(t, !1, !1)), e.dispatchEvent(i);
}
function dc(e, t) {
  return function() {
    return Cs(this, e, t);
  };
}
function fc(e, t) {
  return function() {
    return Cs(this, e, t.apply(this, arguments));
  };
}
function hc(e, t) {
  return this.each((typeof t == "function" ? fc : dc)(e, t));
}
function* vc() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var o = e[t], i = 0, r = o.length, s; i < r; ++i)
      (s = o[i]) && (yield s);
}
var ks = [null];
function Xe(e, t) {
  this._groups = e, this._parents = t;
}
function kn() {
  return new Xe([[document.documentElement]], ks);
}
function pc() {
  return this;
}
Xe.prototype = kn.prototype = {
  constructor: Xe,
  select: Hl,
  selectAll: Xl,
  selectChild: Wl,
  selectChildren: jl,
  filter: eu,
  data: su,
  enter: tu,
  exit: lu,
  join: uu,
  merge: cu,
  selection: pc,
  order: du,
  sort: fu,
  call: vu,
  nodes: pu,
  node: gu,
  size: mu,
  empty: yu,
  each: _u,
  attr: Nu,
  style: Tu,
  property: Pu,
  classed: Bu,
  text: Fu,
  html: Gu,
  raise: qu,
  lower: Ku,
  append: Qu,
  insert: ju,
  remove: tc,
  clone: ic,
  datum: rc,
  on: cc,
  dispatch: hc,
  [Symbol.iterator]: vc
};
function qe(e) {
  return typeof e == "string" ? new Xe([[document.querySelector(e)]], [document.documentElement]) : new Xe([[e]], ks);
}
function gc(e) {
  let t;
  for (; t = e.sourceEvent; )
    e = t;
  return e;
}
function je(e, t) {
  if (e = gc(e), t === void 0 && (t = e.currentTarget), t) {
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
const mc = { passive: !1 }, gn = { capture: !0, passive: !1 };
function Xo(e) {
  e.stopImmediatePropagation();
}
function Yt(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function Ms(e) {
  var t = e.document.documentElement, n = qe(e).on("dragstart.drag", Yt, gn);
  "onselectstart" in t ? n.on("selectstart.drag", Yt, gn) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function Ts(e, t) {
  var n = e.document.documentElement, o = qe(e).on("dragstart.drag", null);
  t && (o.on("click.drag", Yt, gn), setTimeout(function() {
    o.on("click.drag", null);
  }, 0)), "onselectstart" in n ? o.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
const An = (e) => () => e;
function ui(e, {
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
ui.prototype.on = function() {
  var e = this._.on.apply(this._, arguments);
  return e === this._ ? this : e;
};
function yc(e) {
  return !e.ctrlKey && !e.button;
}
function _c() {
  return this.parentNode;
}
function wc(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function bc() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function $c() {
  var e = yc, t = _c, n = wc, o = bc, i = {}, r = xo("start", "drag", "end"), s = 0, a, l, u, c, d = 0;
  function h(x) {
    x.on("mousedown.drag", v).filter(o).on("touchstart.drag", S).on("touchmove.drag", _, mc).on("touchend.drag touchcancel.drag", P).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function v(x, R) {
    if (!(c || !e.call(this, x, R))) {
      var Y = y(this, t.call(this, x, R), x, R, "mouse");
      Y && (qe(x.view).on("mousemove.drag", E, gn).on("mouseup.drag", b, gn), Ms(x.view), Xo(x), u = !1, a = x.clientX, l = x.clientY, Y("start", x));
    }
  }
  function E(x) {
    if (Yt(x), !u) {
      var R = x.clientX - a, Y = x.clientY - l;
      u = R * R + Y * Y > d;
    }
    i.mouse("drag", x);
  }
  function b(x) {
    qe(x.view).on("mousemove.drag mouseup.drag", null), Ts(x.view, u), Yt(x), i.mouse("end", x);
  }
  function S(x, R) {
    if (e.call(this, x, R)) {
      var Y = x.changedTouches, V = t.call(this, x, R), U = Y.length, ie, H;
      for (ie = 0; ie < U; ++ie)
        (H = y(this, V, x, R, Y[ie].identifier, Y[ie])) && (Xo(x), H("start", x, Y[ie]));
    }
  }
  function _(x) {
    var R = x.changedTouches, Y = R.length, V, U;
    for (V = 0; V < Y; ++V)
      (U = i[R[V].identifier]) && (Yt(x), U("drag", x, R[V]));
  }
  function P(x) {
    var R = x.changedTouches, Y = R.length, V, U;
    for (c && clearTimeout(c), c = setTimeout(function() {
      c = null;
    }, 500), V = 0; V < Y; ++V)
      (U = i[R[V].identifier]) && (Xo(x), U("end", x, R[V]));
  }
  function y(x, R, Y, V, U, ie) {
    var H = r.copy(), X = je(ie || Y, R), k, oe, f;
    if ((f = n.call(x, new ui("beforestart", {
      sourceEvent: Y,
      target: h,
      identifier: U,
      active: s,
      x: X[0],
      y: X[1],
      dx: 0,
      dy: 0,
      dispatch: H
    }), V)) != null)
      return k = f.x - X[0] || 0, oe = f.y - X[1] || 0, function N(p, I, C) {
        var O = X, T;
        switch (p) {
          case "start":
            i[U] = N, T = s++;
            break;
          case "end":
            delete i[U], --s;
          case "drag":
            X = je(C || I, R), T = s;
            break;
        }
        H.call(
          p,
          x,
          new ui(p, {
            sourceEvent: I,
            subject: f,
            target: h,
            identifier: U,
            active: T,
            x: X[0] + k,
            y: X[1] + oe,
            dx: X[0] - O[0],
            dy: X[1] - O[1],
            dispatch: H
          }),
          V
        );
      };
  }
  return h.filter = function(x) {
    return arguments.length ? (e = typeof x == "function" ? x : An(!!x), h) : e;
  }, h.container = function(x) {
    return arguments.length ? (t = typeof x == "function" ? x : An(x), h) : t;
  }, h.subject = function(x) {
    return arguments.length ? (n = typeof x == "function" ? x : An(x), h) : n;
  }, h.touchable = function(x) {
    return arguments.length ? (o = typeof x == "function" ? x : An(!!x), h) : o;
  }, h.on = function() {
    var x = r.on.apply(r, arguments);
    return x === r ? h : x;
  }, h.clickDistance = function(x) {
    return arguments.length ? (d = (x = +x) * x, h) : Math.sqrt(d);
  }, h;
}
function Pi(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function Ds(e, t) {
  var n = Object.create(e.prototype);
  for (var o in t)
    n[o] = t[o];
  return n;
}
function Mn() {
}
var mn = 0.7, so = 1 / mn, Ut = "\\s*([+-]?\\d+)\\s*", yn = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", ot = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", Ec = /^#([0-9a-f]{3,8})$/, xc = new RegExp(`^rgb\\(${Ut},${Ut},${Ut}\\)$`), Sc = new RegExp(`^rgb\\(${ot},${ot},${ot}\\)$`), Nc = new RegExp(`^rgba\\(${Ut},${Ut},${Ut},${yn}\\)$`), Cc = new RegExp(`^rgba\\(${ot},${ot},${ot},${yn}\\)$`), kc = new RegExp(`^hsl\\(${yn},${ot},${ot}\\)$`), Mc = new RegExp(`^hsla\\(${yn},${ot},${ot},${yn}\\)$`), rr = {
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
Pi(Mn, zt, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: sr,
  // Deprecated! Use color.formatHex.
  formatHex: sr,
  formatHex8: Tc,
  formatHsl: Dc,
  formatRgb: ar,
  toString: ar
});
function sr() {
  return this.rgb().formatHex();
}
function Tc() {
  return this.rgb().formatHex8();
}
function Dc() {
  return Is(this).formatHsl();
}
function ar() {
  return this.rgb().formatRgb();
}
function zt(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = Ec.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? lr(t) : n === 3 ? new He(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Pn(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Pn(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = xc.exec(e)) ? new He(t[1], t[2], t[3], 1) : (t = Sc.exec(e)) ? new He(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = Nc.exec(e)) ? Pn(t[1], t[2], t[3], t[4]) : (t = Cc.exec(e)) ? Pn(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = kc.exec(e)) ? dr(t[1], t[2] / 100, t[3] / 100, 1) : (t = Mc.exec(e)) ? dr(t[1], t[2] / 100, t[3] / 100, t[4]) : rr.hasOwnProperty(e) ? lr(rr[e]) : e === "transparent" ? new He(NaN, NaN, NaN, 0) : null;
}
function lr(e) {
  return new He(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Pn(e, t, n, o) {
  return o <= 0 && (e = t = n = NaN), new He(e, t, n, o);
}
function Ic(e) {
  return e instanceof Mn || (e = zt(e)), e ? (e = e.rgb(), new He(e.r, e.g, e.b, e.opacity)) : new He();
}
function ci(e, t, n, o) {
  return arguments.length === 1 ? Ic(e) : new He(e, t, n, o ?? 1);
}
function He(e, t, n, o) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +o;
}
Pi(He, ci, Ds(Mn, {
  brighter(e) {
    return e = e == null ? so : Math.pow(so, e), new He(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? mn : Math.pow(mn, e), new He(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new He(It(this.r), It(this.g), It(this.b), ao(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: ur,
  // Deprecated! Use color.formatHex.
  formatHex: ur,
  formatHex8: Ac,
  formatRgb: cr,
  toString: cr
}));
function ur() {
  return `#${Tt(this.r)}${Tt(this.g)}${Tt(this.b)}`;
}
function Ac() {
  return `#${Tt(this.r)}${Tt(this.g)}${Tt(this.b)}${Tt((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function cr() {
  const e = ao(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${It(this.r)}, ${It(this.g)}, ${It(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function ao(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function It(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function Tt(e) {
  return e = It(e), (e < 16 ? "0" : "") + e.toString(16);
}
function dr(e, t, n, o) {
  return o <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new We(e, t, n, o);
}
function Is(e) {
  if (e instanceof We)
    return new We(e.h, e.s, e.l, e.opacity);
  if (e instanceof Mn || (e = zt(e)), !e)
    return new We();
  if (e instanceof We)
    return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, o = e.b / 255, i = Math.min(t, n, o), r = Math.max(t, n, o), s = NaN, a = r - i, l = (r + i) / 2;
  return a ? (t === r ? s = (n - o) / a + (n < o) * 6 : n === r ? s = (o - t) / a + 2 : s = (t - n) / a + 4, a /= l < 0.5 ? r + i : 2 - r - i, s *= 60) : a = l > 0 && l < 1 ? 0 : s, new We(s, a, l, e.opacity);
}
function Pc(e, t, n, o) {
  return arguments.length === 1 ? Is(e) : new We(e, t, n, o ?? 1);
}
function We(e, t, n, o) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +o;
}
Pi(We, Pc, Ds(Mn, {
  brighter(e) {
    return e = e == null ? so : Math.pow(so, e), new We(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? mn : Math.pow(mn, e), new We(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, o = n + (n < 0.5 ? n : 1 - n) * t, i = 2 * n - o;
    return new He(
      Go(e >= 240 ? e - 240 : e + 120, i, o),
      Go(e, i, o),
      Go(e < 120 ? e + 240 : e - 120, i, o),
      this.opacity
    );
  },
  clamp() {
    return new We(fr(this.h), On(this.s), On(this.l), ao(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = ao(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${fr(this.h)}, ${On(this.s) * 100}%, ${On(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function fr(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function On(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Go(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const Oi = (e) => () => e;
function Oc(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function zc(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(o) {
    return Math.pow(e + o * t, n);
  };
}
function Rc(e) {
  return (e = +e) == 1 ? As : function(t, n) {
    return n - t ? zc(t, n, e) : Oi(isNaN(t) ? n : t);
  };
}
function As(e, t) {
  var n = t - e;
  return n ? Oc(e, n) : Oi(isNaN(e) ? t : e);
}
const lo = (function e(t) {
  var n = Rc(t);
  function o(i, r) {
    var s = n((i = ci(i)).r, (r = ci(r)).r), a = n(i.g, r.g), l = n(i.b, r.b), u = As(i.opacity, r.opacity);
    return function(c) {
      return i.r = s(c), i.g = a(c), i.b = l(c), i.opacity = u(c), i + "";
    };
  }
  return o.gamma = e, o;
})(1);
function Bc(e, t) {
  t || (t = []);
  var n = e ? Math.min(t.length, e.length) : 0, o = t.slice(), i;
  return function(r) {
    for (i = 0; i < n; ++i)
      o[i] = e[i] * (1 - r) + t[i] * r;
    return o;
  };
}
function Lc(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function Vc(e, t) {
  var n = t ? t.length : 0, o = e ? Math.min(n, e.length) : 0, i = new Array(o), r = new Array(n), s;
  for (s = 0; s < o; ++s)
    i[s] = fn(e[s], t[s]);
  for (; s < n; ++s)
    r[s] = t[s];
  return function(a) {
    for (s = 0; s < o; ++s)
      r[s] = i[s](a);
    return r;
  };
}
function Hc(e, t) {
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
function Fc(e, t) {
  var n = {}, o = {}, i;
  (e === null || typeof e != "object") && (e = {}), (t === null || typeof t != "object") && (t = {});
  for (i in t)
    i in e ? n[i] = fn(e[i], t[i]) : o[i] = t[i];
  return function(r) {
    for (i in n)
      o[i] = n[i](r);
    return o;
  };
}
var di = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Zo = new RegExp(di.source, "g");
function Yc(e) {
  return function() {
    return e;
  };
}
function Uc(e) {
  return function(t) {
    return e(t) + "";
  };
}
function Ps(e, t) {
  var n = di.lastIndex = Zo.lastIndex = 0, o, i, r, s = -1, a = [], l = [];
  for (e = e + "", t = t + ""; (o = di.exec(e)) && (i = Zo.exec(t)); )
    (r = i.index) > n && (r = t.slice(n, r), a[s] ? a[s] += r : a[++s] = r), (o = o[0]) === (i = i[0]) ? a[s] ? a[s] += i : a[++s] = i : (a[++s] = null, l.push({ i: s, x: et(o, i) })), n = Zo.lastIndex;
  return n < t.length && (r = t.slice(n), a[s] ? a[s] += r : a[++s] = r), a.length < 2 ? l[0] ? Uc(l[0].x) : Yc(t) : (t = l.length, function(u) {
    for (var c = 0, d; c < t; ++c)
      a[(d = l[c]).i] = d.x(u);
    return a.join("");
  });
}
function fn(e, t) {
  var n = typeof t, o;
  return t == null || n === "boolean" ? Oi(t) : (n === "number" ? et : n === "string" ? (o = zt(t)) ? (t = o, lo) : Ps : t instanceof zt ? lo : t instanceof Date ? Hc : Lc(t) ? Bc : Array.isArray(t) ? Vc : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? Fc : et)(e, t);
}
var hr = 180 / Math.PI, fi = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function Os(e, t, n, o, i, r) {
  var s, a, l;
  return (s = Math.sqrt(e * e + t * t)) && (e /= s, t /= s), (l = e * n + t * o) && (n -= e * l, o -= t * l), (a = Math.sqrt(n * n + o * o)) && (n /= a, o /= a, l /= a), e * o < t * n && (e = -e, t = -t, l = -l, s = -s), {
    translateX: i,
    translateY: r,
    rotate: Math.atan2(t, e) * hr,
    skewX: Math.atan(l) * hr,
    scaleX: s,
    scaleY: a
  };
}
var zn;
function Xc(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? fi : Os(t.a, t.b, t.c, t.d, t.e, t.f);
}
function Gc(e) {
  return e == null || (zn || (zn = document.createElementNS("http://www.w3.org/2000/svg", "g")), zn.setAttribute("transform", e), !(e = zn.transform.baseVal.consolidate())) ? fi : (e = e.matrix, Os(e.a, e.b, e.c, e.d, e.e, e.f));
}
function zs(e, t, n, o) {
  function i(u) {
    return u.length ? u.pop() + " " : "";
  }
  function r(u, c, d, h, v, E) {
    if (u !== d || c !== h) {
      var b = v.push("translate(", null, t, null, n);
      E.push({ i: b - 4, x: et(u, d) }, { i: b - 2, x: et(c, h) });
    } else (d || h) && v.push("translate(" + d + t + h + n);
  }
  function s(u, c, d, h) {
    u !== c ? (u - c > 180 ? c += 360 : c - u > 180 && (u += 360), h.push({ i: d.push(i(d) + "rotate(", null, o) - 2, x: et(u, c) })) : c && d.push(i(d) + "rotate(" + c + o);
  }
  function a(u, c, d, h) {
    u !== c ? h.push({ i: d.push(i(d) + "skewX(", null, o) - 2, x: et(u, c) }) : c && d.push(i(d) + "skewX(" + c + o);
  }
  function l(u, c, d, h, v, E) {
    if (u !== d || c !== h) {
      var b = v.push(i(v) + "scale(", null, ",", null, ")");
      E.push({ i: b - 4, x: et(u, d) }, { i: b - 2, x: et(c, h) });
    } else (d !== 1 || h !== 1) && v.push(i(v) + "scale(" + d + "," + h + ")");
  }
  return function(u, c) {
    var d = [], h = [];
    return u = e(u), c = e(c), r(u.translateX, u.translateY, c.translateX, c.translateY, d, h), s(u.rotate, c.rotate, d, h), a(u.skewX, c.skewX, d, h), l(u.scaleX, u.scaleY, c.scaleX, c.scaleY, d, h), u = c = null, function(v) {
      for (var E = -1, b = h.length, S; ++E < b; )
        d[(S = h[E]).i] = S.x(v);
      return d.join("");
    };
  };
}
var Zc = zs(Xc, "px, ", "px)", "deg)"), qc = zs(Gc, ", ", ")", ")"), Wc = 1e-12;
function vr(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function Kc(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function Qc(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
const Kn = (function e(t, n, o) {
  function i(r, s) {
    var a = r[0], l = r[1], u = r[2], c = s[0], d = s[1], h = s[2], v = c - a, E = d - l, b = v * v + E * E, S, _;
    if (b < Wc)
      _ = Math.log(h / u) / t, S = function(V) {
        return [
          a + V * v,
          l + V * E,
          u * Math.exp(t * V * _)
        ];
      };
    else {
      var P = Math.sqrt(b), y = (h * h - u * u + o * b) / (2 * u * n * P), x = (h * h - u * u - o * b) / (2 * h * n * P), R = Math.log(Math.sqrt(y * y + 1) - y), Y = Math.log(Math.sqrt(x * x + 1) - x);
      _ = (Y - R) / t, S = function(V) {
        var U = V * _, ie = vr(R), H = u / (n * P) * (ie * Qc(t * U + R) - Kc(R));
        return [
          a + H * v,
          l + H * E,
          u * ie / vr(t * U + R)
        ];
      };
    }
    return S.duration = _ * 1e3 * t / Math.SQRT2, S;
  }
  return i.rho = function(r) {
    var s = Math.max(1e-3, +r), a = s * s, l = a * a;
    return e(s, a, l);
  }, i;
})(Math.SQRT2, 2, 4);
var qt = 0, sn = 0, tn = 0, Rs = 1e3, uo, an, co = 0, Rt = 0, No = 0, _n = typeof performance == "object" && performance.now ? performance : Date, Bs = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function zi() {
  return Rt || (Bs(Jc), Rt = _n.now() + No);
}
function Jc() {
  Rt = 0;
}
function fo() {
  this._call = this._time = this._next = null;
}
fo.prototype = Ls.prototype = {
  constructor: fo,
  restart: function(e, t, n) {
    if (typeof e != "function")
      throw new TypeError("callback is not a function");
    n = (n == null ? zi() : +n) + (t == null ? 0 : +t), !this._next && an !== this && (an ? an._next = this : uo = this, an = this), this._call = e, this._time = n, hi();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, hi());
  }
};
function Ls(e, t, n) {
  var o = new fo();
  return o.restart(e, t, n), o;
}
function jc() {
  zi(), ++qt;
  for (var e = uo, t; e; )
    (t = Rt - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --qt;
}
function pr() {
  Rt = (co = _n.now()) + No, qt = sn = 0;
  try {
    jc();
  } finally {
    qt = 0, td(), Rt = 0;
  }
}
function ed() {
  var e = _n.now(), t = e - co;
  t > Rs && (No -= t, co = e);
}
function td() {
  for (var e, t = uo, n, o = 1 / 0; t; )
    t._call ? (o > t._time && (o = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : uo = n);
  an = e, hi(o);
}
function hi(e) {
  if (!qt) {
    sn && (sn = clearTimeout(sn));
    var t = e - Rt;
    t > 24 ? (e < 1 / 0 && (sn = setTimeout(pr, e - _n.now() - No)), tn && (tn = clearInterval(tn))) : (tn || (co = _n.now(), tn = setInterval(ed, Rs)), qt = 1, Bs(pr));
  }
}
function gr(e, t, n) {
  var o = new fo();
  return t = t == null ? 0 : +t, o.restart((i) => {
    o.stop(), e(i + t);
  }, t, n), o;
}
var nd = xo("start", "end", "cancel", "interrupt"), od = [], Vs = 0, mr = 1, vi = 2, Qn = 3, yr = 4, pi = 5, Jn = 6;
function Co(e, t, n, o, i, r) {
  var s = e.__transition;
  if (!s)
    e.__transition = {};
  else if (n in s)
    return;
  id(e, n, {
    name: t,
    index: o,
    // For context during callback.
    group: i,
    // For context during callback.
    on: nd,
    tween: od,
    time: r.time,
    delay: r.delay,
    duration: r.duration,
    ease: r.ease,
    timer: null,
    state: Vs
  });
}
function Ri(e, t) {
  var n = Qe(e, t);
  if (n.state > Vs)
    throw new Error("too late; already scheduled");
  return n;
}
function st(e, t) {
  var n = Qe(e, t);
  if (n.state > Qn)
    throw new Error("too late; already running");
  return n;
}
function Qe(e, t) {
  var n = e.__transition;
  if (!n || !(n = n[t]))
    throw new Error("transition not found");
  return n;
}
function id(e, t, n) {
  var o = e.__transition, i;
  o[t] = n, n.timer = Ls(r, 0, n.time);
  function r(u) {
    n.state = mr, n.timer.restart(s, n.delay, n.time), n.delay <= u && s(u - n.delay);
  }
  function s(u) {
    var c, d, h, v;
    if (n.state !== mr)
      return l();
    for (c in o)
      if (v = o[c], v.name === n.name) {
        if (v.state === Qn)
          return gr(s);
        v.state === yr ? (v.state = Jn, v.timer.stop(), v.on.call("interrupt", e, e.__data__, v.index, v.group), delete o[c]) : +c < t && (v.state = Jn, v.timer.stop(), v.on.call("cancel", e, e.__data__, v.index, v.group), delete o[c]);
      }
    if (gr(function() {
      n.state === Qn && (n.state = yr, n.timer.restart(a, n.delay, n.time), a(u));
    }), n.state = vi, n.on.call("start", e, e.__data__, n.index, n.group), n.state === vi) {
      for (n.state = Qn, i = new Array(h = n.tween.length), c = 0, d = -1; c < h; ++c)
        (v = n.tween[c].value.call(e, e.__data__, n.index, n.group)) && (i[++d] = v);
      i.length = d + 1;
    }
  }
  function a(u) {
    for (var c = u < n.duration ? n.ease.call(null, u / n.duration) : (n.timer.restart(l), n.state = pi, 1), d = -1, h = i.length; ++d < h; )
      i[d].call(e, c);
    n.state === pi && (n.on.call("end", e, e.__data__, n.index, n.group), l());
  }
  function l() {
    n.state = Jn, n.timer.stop(), delete o[t];
    for (var u in o)
      return;
    delete e.__transition;
  }
}
function jn(e, t) {
  var n = e.__transition, o, i, r = !0, s;
  if (n) {
    t = t == null ? null : t + "";
    for (s in n) {
      if ((o = n[s]).name !== t) {
        r = !1;
        continue;
      }
      i = o.state > vi && o.state < pi, o.state = Jn, o.timer.stop(), o.on.call(i ? "interrupt" : "cancel", e, e.__data__, o.index, o.group), delete n[s];
    }
    r && delete e.__transition;
  }
}
function rd(e) {
  return this.each(function() {
    jn(this, e);
  });
}
function sd(e, t) {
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
function ad(e, t, n) {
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
function ld(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var o = Qe(this.node(), n).tween, i = 0, r = o.length, s; i < r; ++i)
      if ((s = o[i]).name === e)
        return s.value;
    return null;
  }
  return this.each((t == null ? sd : ad)(n, e, t));
}
function Bi(e, t, n) {
  var o = e._id;
  return e.each(function() {
    var i = st(this, o);
    (i.value || (i.value = {}))[t] = n.apply(this, arguments);
  }), function(i) {
    return Qe(i, o).value[t];
  };
}
function Hs(e, t) {
  var n;
  return (typeof t == "number" ? et : t instanceof zt ? lo : (n = zt(t)) ? (t = n, lo) : Ps)(e, t);
}
function ud(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function cd(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function dd(e, t, n) {
  var o, i = n + "", r;
  return function() {
    var s = this.getAttribute(e);
    return s === i ? null : s === o ? r : r = t(o = s, n);
  };
}
function fd(e, t, n) {
  var o, i = n + "", r;
  return function() {
    var s = this.getAttributeNS(e.space, e.local);
    return s === i ? null : s === o ? r : r = t(o = s, n);
  };
}
function hd(e, t, n) {
  var o, i, r;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttribute(e) : (s = this.getAttribute(e), l = a + "", s === l ? null : s === o && l === i ? r : (i = l, r = t(o = s, a)));
  };
}
function vd(e, t, n) {
  var o, i, r;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttributeNS(e.space, e.local) : (s = this.getAttributeNS(e.space, e.local), l = a + "", s === l ? null : s === o && l === i ? r : (i = l, r = t(o = s, a)));
  };
}
function pd(e, t) {
  var n = So(e), o = n === "transform" ? qc : Hs;
  return this.attrTween(e, typeof t == "function" ? (n.local ? vd : hd)(n, o, Bi(this, "attr." + e, t)) : t == null ? (n.local ? cd : ud)(n) : (n.local ? fd : dd)(n, o, t));
}
function gd(e, t) {
  return function(n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function md(e, t) {
  return function(n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function yd(e, t) {
  var n, o;
  function i() {
    var r = t.apply(this, arguments);
    return r !== o && (n = (o = r) && md(e, r)), n;
  }
  return i._value = t, i;
}
function _d(e, t) {
  var n, o;
  function i() {
    var r = t.apply(this, arguments);
    return r !== o && (n = (o = r) && gd(e, r)), n;
  }
  return i._value = t, i;
}
function wd(e, t) {
  var n = "attr." + e;
  if (arguments.length < 2)
    return (n = this.tween(n)) && n._value;
  if (t == null)
    return this.tween(n, null);
  if (typeof t != "function")
    throw new Error();
  var o = So(e);
  return this.tween(n, (o.local ? yd : _d)(o, t));
}
function bd(e, t) {
  return function() {
    Ri(this, e).delay = +t.apply(this, arguments);
  };
}
function $d(e, t) {
  return t = +t, function() {
    Ri(this, e).delay = t;
  };
}
function Ed(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? bd : $d)(t, e)) : Qe(this.node(), t).delay;
}
function xd(e, t) {
  return function() {
    st(this, e).duration = +t.apply(this, arguments);
  };
}
function Sd(e, t) {
  return t = +t, function() {
    st(this, e).duration = t;
  };
}
function Nd(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? xd : Sd)(t, e)) : Qe(this.node(), t).duration;
}
function Cd(e, t) {
  if (typeof t != "function")
    throw new Error();
  return function() {
    st(this, e).ease = t;
  };
}
function kd(e) {
  var t = this._id;
  return arguments.length ? this.each(Cd(t, e)) : Qe(this.node(), t).ease;
}
function Md(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    if (typeof n != "function")
      throw new Error();
    st(this, e).ease = n;
  };
}
function Td(e) {
  if (typeof e != "function")
    throw new Error();
  return this.each(Md(this._id, e));
}
function Dd(e) {
  typeof e != "function" && (e = _s(e));
  for (var t = this._groups, n = t.length, o = new Array(n), i = 0; i < n; ++i)
    for (var r = t[i], s = r.length, a = o[i] = [], l, u = 0; u < s; ++u)
      (l = r[u]) && e.call(l, l.__data__, u, r) && a.push(l);
  return new vt(o, this._parents, this._name, this._id);
}
function Id(e) {
  if (e._id !== this._id)
    throw new Error();
  for (var t = this._groups, n = e._groups, o = t.length, i = n.length, r = Math.min(o, i), s = new Array(o), a = 0; a < r; ++a)
    for (var l = t[a], u = n[a], c = l.length, d = s[a] = new Array(c), h, v = 0; v < c; ++v)
      (h = l[v] || u[v]) && (d[v] = h);
  for (; a < o; ++a)
    s[a] = t[a];
  return new vt(s, this._parents, this._name, this._id);
}
function Ad(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var n = t.indexOf(".");
    return n >= 0 && (t = t.slice(0, n)), !t || t === "start";
  });
}
function Pd(e, t, n) {
  var o, i, r = Ad(t) ? Ri : st;
  return function() {
    var s = r(this, e), a = s.on;
    a !== o && (i = (o = a).copy()).on(t, n), s.on = i;
  };
}
function Od(e, t) {
  var n = this._id;
  return arguments.length < 2 ? Qe(this.node(), n).on.on(e) : this.each(Pd(n, e, t));
}
function zd(e) {
  return function() {
    var t = this.parentNode;
    for (var n in this.__transition)
      if (+n !== e)
        return;
    t && t.removeChild(this);
  };
}
function Rd() {
  return this.on("end.remove", zd(this._id));
}
function Bd(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Ii(e));
  for (var o = this._groups, i = o.length, r = new Array(i), s = 0; s < i; ++s)
    for (var a = o[s], l = a.length, u = r[s] = new Array(l), c, d, h = 0; h < l; ++h)
      (c = a[h]) && (d = e.call(c, c.__data__, h, a)) && ("__data__" in c && (d.__data__ = c.__data__), u[h] = d, Co(u[h], t, n, h, u, Qe(c, n)));
  return new vt(r, this._parents, t, n);
}
function Ld(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = ys(e));
  for (var o = this._groups, i = o.length, r = [], s = [], a = 0; a < i; ++a)
    for (var l = o[a], u = l.length, c, d = 0; d < u; ++d)
      if (c = l[d]) {
        for (var h = e.call(c, c.__data__, d, l), v, E = Qe(c, n), b = 0, S = h.length; b < S; ++b)
          (v = h[b]) && Co(v, t, n, b, h, E);
        r.push(h), s.push(c);
      }
  return new vt(r, s, t, n);
}
var Vd = kn.prototype.constructor;
function Hd() {
  return new Vd(this._groups, this._parents);
}
function Fd(e, t) {
  var n, o, i;
  return function() {
    var r = Zt(this, e), s = (this.style.removeProperty(e), Zt(this, e));
    return r === s ? null : r === n && s === o ? i : i = t(n = r, o = s);
  };
}
function Fs(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function Yd(e, t, n) {
  var o, i = n + "", r;
  return function() {
    var s = Zt(this, e);
    return s === i ? null : s === o ? r : r = t(o = s, n);
  };
}
function Ud(e, t, n) {
  var o, i, r;
  return function() {
    var s = Zt(this, e), a = n(this), l = a + "";
    return a == null && (l = a = (this.style.removeProperty(e), Zt(this, e))), s === l ? null : s === o && l === i ? r : (i = l, r = t(o = s, a));
  };
}
function Xd(e, t) {
  var n, o, i, r = "style." + t, s = "end." + r, a;
  return function() {
    var l = st(this, e), u = l.on, c = l.value[r] == null ? a || (a = Fs(t)) : void 0;
    (u !== n || i !== c) && (o = (n = u).copy()).on(s, i = c), l.on = o;
  };
}
function Gd(e, t, n) {
  var o = (e += "") == "transform" ? Zc : Hs;
  return t == null ? this.styleTween(e, Fd(e, o)).on("end.style." + e, Fs(e)) : typeof t == "function" ? this.styleTween(e, Ud(e, o, Bi(this, "style." + e, t))).each(Xd(this._id, e)) : this.styleTween(e, Yd(e, o, t), n).on("end.style." + e, null);
}
function Zd(e, t, n) {
  return function(o) {
    this.style.setProperty(e, t.call(this, o), n);
  };
}
function qd(e, t, n) {
  var o, i;
  function r() {
    var s = t.apply(this, arguments);
    return s !== i && (o = (i = s) && Zd(e, s, n)), o;
  }
  return r._value = t, r;
}
function Wd(e, t, n) {
  var o = "style." + (e += "");
  if (arguments.length < 2)
    return (o = this.tween(o)) && o._value;
  if (t == null)
    return this.tween(o, null);
  if (typeof t != "function")
    throw new Error();
  return this.tween(o, qd(e, t, n ?? ""));
}
function Kd(e) {
  return function() {
    this.textContent = e;
  };
}
function Qd(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function Jd(e) {
  return this.tween("text", typeof e == "function" ? Qd(Bi(this, "text", e)) : Kd(e == null ? "" : e + ""));
}
function jd(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function ef(e) {
  var t, n;
  function o() {
    var i = e.apply(this, arguments);
    return i !== n && (t = (n = i) && jd(i)), t;
  }
  return o._value = e, o;
}
function tf(e) {
  var t = "text";
  if (arguments.length < 1)
    return (t = this.tween(t)) && t._value;
  if (e == null)
    return this.tween(t, null);
  if (typeof e != "function")
    throw new Error();
  return this.tween(t, ef(e));
}
function nf() {
  for (var e = this._name, t = this._id, n = Ys(), o = this._groups, i = o.length, r = 0; r < i; ++r)
    for (var s = o[r], a = s.length, l, u = 0; u < a; ++u)
      if (l = s[u]) {
        var c = Qe(l, t);
        Co(l, e, n, u, s, {
          time: c.time + c.delay + c.duration,
          delay: 0,
          duration: c.duration,
          ease: c.ease
        });
      }
  return new vt(o, this._parents, e, n);
}
function of() {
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
var rf = 0;
function vt(e, t, n, o) {
  this._groups = e, this._parents = t, this._name = n, this._id = o;
}
function Ys() {
  return ++rf;
}
var lt = kn.prototype;
vt.prototype = {
  constructor: vt,
  select: Bd,
  selectAll: Ld,
  selectChild: lt.selectChild,
  selectChildren: lt.selectChildren,
  filter: Dd,
  merge: Id,
  selection: Hd,
  transition: nf,
  call: lt.call,
  nodes: lt.nodes,
  node: lt.node,
  size: lt.size,
  empty: lt.empty,
  each: lt.each,
  on: Od,
  attr: pd,
  attrTween: wd,
  style: Gd,
  styleTween: Wd,
  text: Jd,
  textTween: tf,
  remove: Rd,
  tween: ld,
  delay: Ed,
  duration: Nd,
  ease: kd,
  easeVarying: Td,
  end: of,
  [Symbol.iterator]: lt[Symbol.iterator]
};
function sf(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var af = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: sf
};
function lf(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return n;
}
function uf(e) {
  var t, n;
  e instanceof vt ? (t = e._id, e = e._name) : (t = Ys(), (n = af).time = zi(), e = e == null ? null : e + "");
  for (var o = this._groups, i = o.length, r = 0; r < i; ++r)
    for (var s = o[r], a = s.length, l, u = 0; u < a; ++u)
      (l = s[u]) && Co(l, e, t, u, s, n || lf(l, t));
  return new vt(o, this._parents, e, t);
}
kn.prototype.interrupt = rd;
kn.prototype.transition = uf;
const Rn = (e) => () => e;
function cf(e, {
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
function qo(e) {
  e.stopImmediatePropagation();
}
function nn(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function df(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function ff() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function _r() {
  return this.__zoom || Wt;
}
function hf(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function vf() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function pf(e, t, n) {
  var o = e.invertX(t[0][0]) - n[0][0], i = e.invertX(t[1][0]) - n[1][0], r = e.invertY(t[0][1]) - n[0][1], s = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    i > o ? (o + i) / 2 : Math.min(0, o) || Math.max(0, i),
    s > r ? (r + s) / 2 : Math.min(0, r) || Math.max(0, s)
  );
}
function gf() {
  var e = df, t = ff, n = pf, o = hf, i = vf, r = [0, 1 / 0], s = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], a = 250, l = Kn, u = xo("start", "zoom", "end"), c, d, h, v = 500, E = 150, b = 0, S = 10;
  function _(f) {
    f.property("__zoom", _r).on("wheel.zoom", U, { passive: !1 }).on("mousedown.zoom", ie).on("dblclick.zoom", H).filter(i).on("touchstart.zoom", X).on("touchmove.zoom", k).on("touchend.zoom touchcancel.zoom", oe).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  _.transform = function(f, N, p, I) {
    var C = f.selection ? f.selection() : f;
    C.property("__zoom", _r), f !== C ? R(f, N, p, I) : C.interrupt().each(function() {
      Y(this, arguments).event(I).start().zoom(null, typeof N == "function" ? N.apply(this, arguments) : N).end();
    });
  }, _.scaleBy = function(f, N, p, I) {
    _.scaleTo(f, function() {
      var C = this.__zoom.k, O = typeof N == "function" ? N.apply(this, arguments) : N;
      return C * O;
    }, p, I);
  }, _.scaleTo = function(f, N, p, I) {
    _.transform(f, function() {
      var C = t.apply(this, arguments), O = this.__zoom, T = p == null ? x(C) : typeof p == "function" ? p.apply(this, arguments) : p, B = O.invert(T), W = typeof N == "function" ? N.apply(this, arguments) : N;
      return n(y(P(O, W), T, B), C, s);
    }, p, I);
  }, _.translateBy = function(f, N, p, I) {
    _.transform(f, function() {
      return n(this.__zoom.translate(
        typeof N == "function" ? N.apply(this, arguments) : N,
        typeof p == "function" ? p.apply(this, arguments) : p
      ), t.apply(this, arguments), s);
    }, null, I);
  }, _.translateTo = function(f, N, p, I, C) {
    _.transform(f, function() {
      var O = t.apply(this, arguments), T = this.__zoom, B = I == null ? x(O) : typeof I == "function" ? I.apply(this, arguments) : I;
      return n(Wt.translate(B[0], B[1]).scale(T.k).translate(
        typeof N == "function" ? -N.apply(this, arguments) : -N,
        typeof p == "function" ? -p.apply(this, arguments) : -p
      ), O, s);
    }, I, C);
  };
  function P(f, N) {
    return N = Math.max(r[0], Math.min(r[1], N)), N === f.k ? f : new dt(N, f.x, f.y);
  }
  function y(f, N, p) {
    var I = N[0] - p[0] * f.k, C = N[1] - p[1] * f.k;
    return I === f.x && C === f.y ? f : new dt(f.k, I, C);
  }
  function x(f) {
    return [(+f[0][0] + +f[1][0]) / 2, (+f[0][1] + +f[1][1]) / 2];
  }
  function R(f, N, p, I) {
    f.on("start.zoom", function() {
      Y(this, arguments).event(I).start();
    }).on("interrupt.zoom end.zoom", function() {
      Y(this, arguments).event(I).end();
    }).tween("zoom", function() {
      var C = this, O = arguments, T = Y(C, O).event(I), B = t.apply(C, O), W = p == null ? x(B) : typeof p == "function" ? p.apply(C, O) : p, j = Math.max(B[1][0] - B[0][0], B[1][1] - B[0][1]), re = C.__zoom, G = typeof N == "function" ? N.apply(C, O) : N, F = l(re.invert(W).concat(j / re.k), G.invert(W).concat(j / G.k));
      return function(ee) {
        if (ee === 1)
          ee = G;
        else {
          var he = F(ee), pe = j / he[2];
          ee = new dt(pe, W[0] - he[0] * pe, W[1] - he[1] * pe);
        }
        T.zoom(null, ee);
      };
    });
  }
  function Y(f, N, p) {
    return !p && f.__zooming || new V(f, N);
  }
  function V(f, N) {
    this.that = f, this.args = N, this.active = 0, this.sourceEvent = null, this.extent = t.apply(f, N), this.taps = 0;
  }
  V.prototype = {
    event: function(f) {
      return f && (this.sourceEvent = f), this;
    },
    start: function() {
      return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
    },
    zoom: function(f, N) {
      return this.mouse && f !== "mouse" && (this.mouse[1] = N.invert(this.mouse[0])), this.touch0 && f !== "touch" && (this.touch0[1] = N.invert(this.touch0[0])), this.touch1 && f !== "touch" && (this.touch1[1] = N.invert(this.touch1[0])), this.that.__zoom = N, this.emit("zoom"), this;
    },
    end: function() {
      return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
    },
    emit: function(f) {
      var N = qe(this.that).datum();
      u.call(
        f,
        this.that,
        new cf(f, {
          sourceEvent: this.sourceEvent,
          target: _,
          transform: this.that.__zoom,
          dispatch: u
        }),
        N
      );
    }
  };
  function U(f, ...N) {
    if (!e.apply(this, arguments))
      return;
    var p = Y(this, N).event(f), I = this.__zoom, C = Math.max(r[0], Math.min(r[1], I.k * Math.pow(2, o.apply(this, arguments)))), O = je(f);
    if (p.wheel)
      (p.mouse[0][0] !== O[0] || p.mouse[0][1] !== O[1]) && (p.mouse[1] = I.invert(p.mouse[0] = O)), clearTimeout(p.wheel);
    else {
      if (I.k === C)
        return;
      p.mouse = [O, I.invert(O)], jn(this), p.start();
    }
    nn(f), p.wheel = setTimeout(T, E), p.zoom("mouse", n(y(P(I, C), p.mouse[0], p.mouse[1]), p.extent, s));
    function T() {
      p.wheel = null, p.end();
    }
  }
  function ie(f, ...N) {
    if (h || !e.apply(this, arguments))
      return;
    var p = f.currentTarget, I = Y(this, N, !0).event(f), C = qe(f.view).on("mousemove.zoom", W, !0).on("mouseup.zoom", j, !0), O = je(f, p), T = f.clientX, B = f.clientY;
    Ms(f.view), qo(f), I.mouse = [O, this.__zoom.invert(O)], jn(this), I.start();
    function W(re) {
      if (nn(re), !I.moved) {
        var G = re.clientX - T, F = re.clientY - B;
        I.moved = G * G + F * F > b;
      }
      I.event(re).zoom("mouse", n(y(I.that.__zoom, I.mouse[0] = je(re, p), I.mouse[1]), I.extent, s));
    }
    function j(re) {
      C.on("mousemove.zoom mouseup.zoom", null), Ts(re.view, I.moved), nn(re), I.event(re).end();
    }
  }
  function H(f, ...N) {
    if (e.apply(this, arguments)) {
      var p = this.__zoom, I = je(f.changedTouches ? f.changedTouches[0] : f, this), C = p.invert(I), O = p.k * (f.shiftKey ? 0.5 : 2), T = n(y(P(p, O), I, C), t.apply(this, N), s);
      nn(f), a > 0 ? qe(this).transition().duration(a).call(R, T, I, f) : qe(this).call(_.transform, T, I, f);
    }
  }
  function X(f, ...N) {
    if (e.apply(this, arguments)) {
      var p = f.touches, I = p.length, C = Y(this, N, f.changedTouches.length === I).event(f), O, T, B, W;
      for (qo(f), T = 0; T < I; ++T)
        B = p[T], W = je(B, this), W = [W, this.__zoom.invert(W), B.identifier], C.touch0 ? !C.touch1 && C.touch0[2] !== W[2] && (C.touch1 = W, C.taps = 0) : (C.touch0 = W, O = !0, C.taps = 1 + !!c);
      c && (c = clearTimeout(c)), O && (C.taps < 2 && (d = W[0], c = setTimeout(function() {
        c = null;
      }, v)), jn(this), C.start());
    }
  }
  function k(f, ...N) {
    if (this.__zooming) {
      var p = Y(this, N).event(f), I = f.changedTouches, C = I.length, O, T, B, W;
      for (nn(f), O = 0; O < C; ++O)
        T = I[O], B = je(T, this), p.touch0 && p.touch0[2] === T.identifier ? p.touch0[0] = B : p.touch1 && p.touch1[2] === T.identifier && (p.touch1[0] = B);
      if (T = p.that.__zoom, p.touch1) {
        var j = p.touch0[0], re = p.touch0[1], G = p.touch1[0], F = p.touch1[1], ee = (ee = G[0] - j[0]) * ee + (ee = G[1] - j[1]) * ee, he = (he = F[0] - re[0]) * he + (he = F[1] - re[1]) * he;
        T = P(T, Math.sqrt(ee / he)), B = [(j[0] + G[0]) / 2, (j[1] + G[1]) / 2], W = [(re[0] + F[0]) / 2, (re[1] + F[1]) / 2];
      } else if (p.touch0)
        B = p.touch0[0], W = p.touch0[1];
      else
        return;
      p.zoom("touch", n(y(T, B, W), p.extent, s));
    }
  }
  function oe(f, ...N) {
    if (this.__zooming) {
      var p = Y(this, N).event(f), I = f.changedTouches, C = I.length, O, T;
      for (qo(f), h && clearTimeout(h), h = setTimeout(function() {
        h = null;
      }, v), O = 0; O < C; ++O)
        T = I[O], p.touch0 && p.touch0[2] === T.identifier ? delete p.touch0 : p.touch1 && p.touch1[2] === T.identifier && delete p.touch1;
      if (p.touch1 && !p.touch0 && (p.touch0 = p.touch1, delete p.touch1), p.touch0)
        p.touch0[1] = this.__zoom.invert(p.touch0[0]);
      else if (p.end(), p.taps === 2 && (T = je(T, this), Math.hypot(d[0] - T[0], d[1] - T[1]) < S)) {
        var B = qe(this).on("dblclick.zoom");
        B && B.apply(this, arguments);
      }
    }
  }
  return _.wheelDelta = function(f) {
    return arguments.length ? (o = typeof f == "function" ? f : Rn(+f), _) : o;
  }, _.filter = function(f) {
    return arguments.length ? (e = typeof f == "function" ? f : Rn(!!f), _) : e;
  }, _.touchable = function(f) {
    return arguments.length ? (i = typeof f == "function" ? f : Rn(!!f), _) : i;
  }, _.extent = function(f) {
    return arguments.length ? (t = typeof f == "function" ? f : Rn([[+f[0][0], +f[0][1]], [+f[1][0], +f[1][1]]]), _) : t;
  }, _.scaleExtent = function(f) {
    return arguments.length ? (r[0] = +f[0], r[1] = +f[1], _) : [r[0], r[1]];
  }, _.translateExtent = function(f) {
    return arguments.length ? (s[0][0] = +f[0][0], s[1][0] = +f[1][0], s[0][1] = +f[0][1], s[1][1] = +f[1][1], _) : [[s[0][0], s[0][1]], [s[1][0], s[1][1]]];
  }, _.constrain = function(f) {
    return arguments.length ? (n = f, _) : n;
  }, _.duration = function(f) {
    return arguments.length ? (a = +f, _) : a;
  }, _.interpolate = function(f) {
    return arguments.length ? (l = f, _) : l;
  }, _.on = function() {
    var f = u.on.apply(u, arguments);
    return f === u ? _ : f;
  }, _.clickDistance = function(f) {
    return arguments.length ? (b = (f = +f) * f, _) : Math.sqrt(b);
  }, _.tapDistance = function(f) {
    return arguments.length ? (S = +f, _) : S;
  }, _;
}
var ae = /* @__PURE__ */ ((e) => (e.Left = "left", e.Top = "top", e.Right = "right", e.Bottom = "bottom", e))(ae || {}), Li = /* @__PURE__ */ ((e) => (e.Partial = "partial", e.Full = "full", e))(Li || {}), Ct = /* @__PURE__ */ ((e) => (e.Bezier = "default", e.SimpleBezier = "simple-bezier", e.Straight = "straight", e.Step = "step", e.SmoothStep = "smoothstep", e))(Ct || {}), Et = /* @__PURE__ */ ((e) => (e.Strict = "strict", e.Loose = "loose", e))(Et || {}), ho = /* @__PURE__ */ ((e) => (e.Arrow = "arrow", e.ArrowClosed = "arrowclosed", e))(ho || {}), hn = /* @__PURE__ */ ((e) => (e.Free = "free", e.Vertical = "vertical", e.Horizontal = "horizontal", e))(hn || {}), Us = /* @__PURE__ */ ((e) => (e.TopLeft = "top-left", e.TopCenter = "top-center", e.TopRight = "top-right", e.BottomLeft = "bottom-left", e.BottomCenter = "bottom-center", e.BottomRight = "bottom-right", e))(Us || {});
const mf = ["INPUT", "SELECT", "TEXTAREA"], yf = typeof document < "u" ? document : null;
function gi(e) {
  var t, n;
  const o = ((n = (t = e.composedPath) == null ? void 0 : t.call(e)) == null ? void 0 : n[0]) || e.target, i = typeof o?.hasAttribute == "function" ? o.hasAttribute("contenteditable") : !1, r = typeof o?.closest == "function" ? o.closest(".nokey") : null;
  return mf.includes(o?.nodeName) || i || !!r;
}
function _f(e) {
  return e.ctrlKey || e.metaKey || e.shiftKey || e.altKey;
}
function wr(e, t, n, o) {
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
function wf(e, t) {
  return (n) => {
    if (!n.code && !n.key)
      return !1;
    const o = bf(n.code, e);
    return Array.isArray(e) ? e.some((i) => wr(n[o], i, t, n.type === "keyup")) : wr(n[o], e, t, n.type === "keyup");
  };
}
function bf(e, t) {
  return t.includes(e) ? "code" : "key";
}
function vn(e, t) {
  const n = ce(() => we(t?.target) ?? yf), o = $t(we(e) === !0);
  let i = !1;
  const r = /* @__PURE__ */ new Set();
  let s = l(we(e));
  Ne(
    () => we(e),
    (u, c) => {
      typeof c == "boolean" && typeof u != "boolean" && a(), s = l(u);
    },
    {
      immediate: !0
    }
  ), gs(["blur", "contextmenu"], a), nr(
    (...u) => s(...u),
    (u) => {
      var c, d;
      const h = we(t?.actInsideInputWithModifier) ?? !0, v = we(t?.preventDefault) ?? !1;
      if (i = _f(u), (!i || i && !h) && gi(u))
        return;
      const b = ((d = (c = u.composedPath) == null ? void 0 : c.call(u)) == null ? void 0 : d[0]) || u.target, S = b?.nodeName === "BUTTON" || b?.nodeName === "A";
      !v && (i || !S) && u.preventDefault(), o.value = !0;
    },
    { eventName: "keydown", target: n }
  ), nr(
    (...u) => s(...u),
    (u) => {
      const c = we(t?.actInsideInputWithModifier) ?? !0;
      if (o.value) {
        if ((!i || i && !c) && gi(u))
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
    return u === null ? (a(), () => !1) : typeof u == "boolean" ? (a(), o.value = u, () => !1) : Array.isArray(u) || typeof u == "string" ? wf(u, r) : u;
  }
  return o;
}
const Xs = "vue-flow__node-desc", Gs = "vue-flow__edge-desc", $f = "vue-flow__aria-live", Zs = ["Enter", " ", "Escape"], Xt = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 }
};
function vo(e) {
  return {
    ...e.computedPosition || { x: 0, y: 0 },
    width: e.dimensions.width || 0,
    height: e.dimensions.height || 0
  };
}
function po(e, t) {
  const n = Math.max(0, Math.min(e.x + e.width, t.x + t.width) - Math.max(e.x, t.x)), o = Math.max(0, Math.min(e.y + e.height, t.y + t.height) - Math.max(e.y, t.y));
  return Math.ceil(n * o);
}
function ko(e) {
  return {
    width: e.offsetWidth,
    height: e.offsetHeight
  };
}
function Bt(e, t = 0, n = 1) {
  return Math.min(Math.max(e, t), n);
}
function qs(e, t) {
  return {
    x: Bt(e.x, t[0][0], t[1][0]),
    y: Bt(e.y, t[0][1], t[1][1])
  };
}
function br(e) {
  const t = e.getRootNode();
  return "elementFromPoint" in t ? t : window.document;
}
function xt(e) {
  return e && typeof e == "object" && "id" in e && "source" in e && "target" in e;
}
function At(e) {
  return e && typeof e == "object" && "id" in e && "position" in e && !xt(e);
}
function ln(e) {
  return At(e) && "computedPosition" in e;
}
function Bn(e) {
  return !Number.isNaN(e) && Number.isFinite(e);
}
function Ef(e) {
  return Bn(e.width) && Bn(e.height) && Bn(e.x) && Bn(e.y);
}
function xf(e, t, n) {
  const o = {
    id: e.id.toString(),
    type: e.type ?? "default",
    dimensions: dn({
      width: 0,
      height: 0
    }),
    computedPosition: dn({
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
    events: dn(Ie(e.events) ? e.events : {})
  };
  return Object.assign(t ?? o, e, { id: e.id.toString(), parentNode: n });
}
function Ws(e, t, n) {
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
    events: dn(Ie(e.events) ? e.events : {}),
    label: e.label ?? "",
    interactionWidth: e.interactionWidth ?? n?.interactionWidth,
    ...n ?? {}
  };
  return Object.assign(t ?? r, e, { id: e.id.toString() });
}
function Ks(e, t, n, o) {
  const i = typeof e == "string" ? e : e.id, r = /* @__PURE__ */ new Set(), s = o === "source" ? "target" : "source";
  for (const a of n)
    a[s] === i && r.add(a[o]);
  return t.filter((a) => r.has(a.id));
}
function Sf(...e) {
  if (e.length === 3) {
    const [r, s, a] = e;
    return Ks(r, s, a, "target");
  }
  const [t, n] = e, o = typeof t == "string" ? t : t.id;
  return n.filter((r) => xt(r) && r.source === o).map((r) => n.find((s) => At(s) && s.id === r.target));
}
function Nf(...e) {
  if (e.length === 3) {
    const [r, s, a] = e;
    return Ks(r, s, a, "source");
  }
  const [t, n] = e, o = typeof t == "string" ? t : t.id;
  return n.filter((r) => xt(r) && r.target === o).map((r) => n.find((s) => At(s) && s.id === r.source));
}
function Qs({ source: e, sourceHandle: t, target: n, targetHandle: o }) {
  return `vueflow__edge-${e}${t ?? ""}-${n}${o ?? ""}`;
}
function Cf(e, t) {
  return t.some(
    (n) => xt(n) && n.source === e.source && n.target === e.target && (n.sourceHandle === e.sourceHandle || !n.sourceHandle && !e.sourceHandle) && (n.targetHandle === e.targetHandle || !n.targetHandle && !e.targetHandle)
  );
}
function wn({ x: e, y: t }, { x: n, y: o, zoom: i }) {
  return {
    x: e * i + n,
    y: t * i + o
  };
}
function bn({ x: e, y: t }, { x: n, y: o, zoom: i }, r = !1, s = [1, 1]) {
  const a = {
    x: (e - n) / i,
    y: (t - o) / i
  };
  return r ? Mo(a, s) : a;
}
function Js(e, t) {
  return {
    x: Math.min(e.x, t.x),
    y: Math.min(e.y, t.y),
    x2: Math.max(e.x2, t.x2),
    y2: Math.max(e.y2, t.y2)
  };
}
function go({ x: e, y: t, width: n, height: o }) {
  return {
    x: e,
    y: t,
    x2: e + n,
    y2: t + o
  };
}
function js({ x: e, y: t, x2: n, y2: o }) {
  return {
    x: e,
    y: t,
    width: n - e,
    height: o - t
  };
}
function kf(e, t) {
  return js(Js(go(e), go(t)));
}
function Vi(e) {
  let t = {
    x: Number.POSITIVE_INFINITY,
    y: Number.POSITIVE_INFINITY,
    x2: Number.NEGATIVE_INFINITY,
    y2: Number.NEGATIVE_INFINITY
  };
  for (let n = 0; n < e.length; n++) {
    const o = e[n];
    t = Js(
      t,
      go({
        ...o.computedPosition,
        ...o.dimensions
      })
    );
  }
  return js(t);
}
function ea(e, t, n = { x: 0, y: 0, zoom: 1 }, o = !1, i = !1) {
  const r = {
    ...bn(t, n),
    width: t.width / n.zoom,
    height: t.height / n.zoom
  }, s = [];
  for (const a of e) {
    const { dimensions: l, selectable: u = !0, hidden: c = !1 } = a, d = l.width ?? a.width ?? null, h = l.height ?? a.height ?? null;
    if (i && !u || c)
      continue;
    const v = po(r, vo(a)), E = d === null || h === null, b = o && v > 0, S = (d ?? 0) * (h ?? 0);
    (E || b || v >= S || a.dragging) && s.push(a);
  }
  return s;
}
function kt(e, t) {
  const n = /* @__PURE__ */ new Set();
  if (typeof e == "string")
    n.add(e);
  else if (e.length >= 1)
    for (const o of e)
      n.add(o.id);
  return t.filter((o) => n.has(o.source) || n.has(o.target));
}
function Ft(e, t) {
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
  return Tn(`The padding value "${e}" is invalid. Please provide a number or a string with a valid unit (px or %).`), 0;
}
function Mf(e, t, n) {
  if (typeof e == "string" || typeof e == "number") {
    const o = Ft(e, n), i = Ft(e, t);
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
    const o = Ft(e.top ?? e.y ?? 0, n), i = Ft(e.bottom ?? e.y ?? 0, n), r = Ft(e.left ?? e.x ?? 0, t), s = Ft(e.right ?? e.x ?? 0, t);
    return { top: o, right: s, bottom: i, left: r, x: r + s, y: o + i };
  }
  return { top: 0, right: 0, bottom: 0, left: 0, x: 0, y: 0 };
}
function Tf(e, t, n, o, i, r) {
  const { x: s, y: a } = wn(e, { x: t, y: n, zoom: o }), { x: l, y: u } = wn(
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
function $r(e, t, n, o, i, r = 0.1) {
  const s = Mf(r, t, n), a = (t - s.x) / e.width, l = (n - s.y) / e.height, u = Math.min(a, l), c = Bt(u, o, i), d = e.x + e.width / 2, h = e.y + e.height / 2, v = t / 2 - d * c, E = n / 2 - h * c, b = Tf(e, v, E, c, t, n), S = {
    left: Math.min(b.left - s.left, 0),
    top: Math.min(b.top - s.top, 0),
    right: Math.min(b.right - s.right, 0),
    bottom: Math.min(b.bottom - s.bottom, 0)
  };
  return {
    x: v - S.left + S.right,
    y: E - S.top + S.bottom,
    zoom: c
  };
}
function Df(e, t) {
  return {
    x: t.x + e.x,
    y: t.y + e.y,
    z: (e.z > t.z ? e.z : t.z) + 1
  };
}
function ta(e, t) {
  if (!e.parentNode)
    return !1;
  const n = t.get(e.parentNode);
  return n ? n.selected ? !0 : ta(n, t) : !1;
}
function $n(e, t) {
  return typeof e > "u" ? "" : typeof e == "string" ? e : `${t ? `${t}__` : ""}${Object.keys(e).sort().map((o) => `${o}=${e[o]}`).join("&")}`;
}
function mi(e) {
  const t = e.ctrlKey && En() ? 10 : 1;
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * t;
}
function Er(e, t, n) {
  return e < t ? Bt(Math.abs(e - t), 1, t) / t : e > n ? -Bt(Math.abs(e - n), 1, t) / t : 0;
}
function na(e, t, n = 15, o = 40) {
  const i = Er(e.x, o, t.width - o) * n, r = Er(e.y, o, t.height - o) * n;
  return [i, r];
}
function Wo(e, t) {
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
function xr(e, t) {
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
            if (ln(s) && (typeof a.position < "u" && (s.position = a.position), typeof a.dragging < "u" && (s.dragging = a.dragging), s.expandParent && s.parentNode)) {
              const l = t[r.indexOf(s.parentNode)];
              l && ln(l) && Wo(s, l);
            }
            break;
          case "dimensions":
            if (ln(s) && (typeof a.dimensions < "u" && (s.dimensions = a.dimensions), typeof a.updateStyle < "u" && a.updateStyle && (s.style = {
              ...s.style || {},
              width: `${(n = a.dimensions) == null ? void 0 : n.width}px`,
              height: `${(o = a.dimensions) == null ? void 0 : o.height}px`
            }), typeof a.resizing < "u" && (s.resizing = a.resizing), s.expandParent && s.parentNode)) {
              const l = t[r.indexOf(s.parentNode)];
              l && ln(l) && (!!l.dimensions.width && !!l.dimensions.height ? Wo(s, l) : Ue(() => {
                Wo(s, l);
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
function Sr(e) {
  return {
    item: e,
    type: "add"
  };
}
function Nr(e) {
  return {
    id: e,
    type: "remove"
  };
}
function Cr(e, t, n, o, i) {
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
const kr = () => {
};
function ne(e) {
  const t = /* @__PURE__ */ new Set();
  let n = kr, o = () => !1;
  const i = () => t.size > 0 || o(), r = (h) => {
    n = h;
  }, s = () => {
    n = kr;
  }, a = (h) => {
    o = h;
  }, l = () => {
    o = () => !1;
  }, u = (h) => {
    t.delete(h);
  };
  return {
    on: (h) => {
      t.add(h);
      const v = () => u(h);
      return pn(v), { off: v };
    },
    off: u,
    trigger: (h) => {
      const v = [n];
      return i() ? v.push(...t) : e && v.push(e), Promise.allSettled(v.map((E) => E(h)));
    },
    hasListeners: i,
    listeners: t,
    setEmitter: r,
    removeEmitter: s,
    setHasEmitListeners: a,
    removeHasEmitListeners: l
  };
}
function Mr(e, t, n) {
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
function If(e, t, n, o) {
  var i, r;
  const s = /* @__PURE__ */ new Map();
  for (const [a, l] of e)
    (l.selected || l.id === o) && (!l.parentNode || !ta(l, e)) && (l.draggable || t && typeof l.draggable > "u") && e.get(a) && s.set(a, {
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
function Ko({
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
function oa(e) {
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
function Af(e, t, n) {
  const [o, i, r, s] = typeof e != "string" ? oa(e.padding) : [0, 0, 0, 0];
  return n && typeof n.computedPosition.x < "u" && typeof n.computedPosition.y < "u" && typeof n.dimensions.width < "u" && typeof n.dimensions.height < "u" ? [
    [n.computedPosition.x + s, n.computedPosition.y + o],
    [
      n.computedPosition.x + n.dimensions.width - i,
      n.computedPosition.y + n.dimensions.height - r
    ]
  ] : !1;
}
function Pf(e, t, n, o) {
  let i = e.extent || n;
  if ((i === "parent" || !Array.isArray(i) && i?.range === "parent") && !e.expandParent)
    if (e.parentNode && o && e.dimensions.width && e.dimensions.height) {
      const r = Af(i, e, o);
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
    const [r, s, a, l] = oa(i.padding), u = o?.computedPosition.x || 0, c = o?.computedPosition.y || 0;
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
function Of({ width: e, height: t }, n) {
  return [n[0], [n[1][0] - (e || 0), n[1][1] - (t || 0)]];
}
function Hi(e, t, n, o, i) {
  const r = Of(e.dimensions, Pf(e, n, o, i)), s = qs(t, r);
  return {
    position: {
      x: s.x - (i?.computedPosition.x || 0),
      y: s.y - (i?.computedPosition.y || 0)
    },
    computedPosition: s
  };
}
function Kt(e, t, n = ae.Left, o = !1) {
  const i = (t?.x ?? 0) + e.computedPosition.x, r = (t?.y ?? 0) + e.computedPosition.y, { width: s, height: a } = t ?? Lf(e);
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
function Tr(e, t) {
  return e && (t ? e.find((n) => n.id === t) : e[0]) || null;
}
function zf({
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
  const c = go({
    x: (0 - l.x) / l.zoom,
    y: (0 - l.y) / l.zoom,
    width: s / l.zoom,
    height: a / l.zoom
  }), d = Math.max(0, Math.min(c.x2, u.x2) - Math.max(c.x, u.x)), h = Math.max(0, Math.min(c.y2, u.y2) - Math.max(c.y, u.y));
  return Math.ceil(d * h) > 0;
}
function Rf(e, t, n = !1) {
  const o = typeof e.zIndex == "number";
  let i = o ? e.zIndex : 0;
  const r = t(e.source), s = t(e.target);
  return !r || !s ? 0 : (n && (i = o ? e.zIndex : Math.max(r.computedPosition.z || 0, s.computedPosition.z || 0)), i);
}
var Pe = /* @__PURE__ */ ((e) => (e.MISSING_STYLES = "MISSING_STYLES", e.MISSING_VIEWPORT_DIMENSIONS = "MISSING_VIEWPORT_DIMENSIONS", e.NODE_INVALID = "NODE_INVALID", e.NODE_NOT_FOUND = "NODE_NOT_FOUND", e.NODE_MISSING_PARENT = "NODE_MISSING_PARENT", e.NODE_TYPE_MISSING = "NODE_TYPE_MISSING", e.NODE_EXTENT_INVALID = "NODE_EXTENT_INVALID", e.EDGE_INVALID = "EDGE_INVALID", e.EDGE_NOT_FOUND = "EDGE_NOT_FOUND", e.EDGE_SOURCE_MISSING = "EDGE_SOURCE_MISSING", e.EDGE_TARGET_MISSING = "EDGE_TARGET_MISSING", e.EDGE_TYPE_MISSING = "EDGE_TYPE_MISSING", e.EDGE_SOURCE_TARGET_SAME = "EDGE_SOURCE_TARGET_SAME", e.EDGE_SOURCE_TARGET_MISSING = "EDGE_SOURCE_TARGET_MISSING", e.EDGE_ORPHANED = "EDGE_ORPHANED", e.USEVUEFLOW_OPTIONS = "USEVUEFLOW_OPTIONS", e))(Pe || {});
const Dr = {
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
    super((o = Dr[t]) == null ? void 0 : o.call(Dr, ...n)), this.name = "VueFlowError", this.code = t, this.args = n;
  }
}
function Fi(e) {
  return "clientX" in e;
}
function Bf(e) {
  return "sourceEvent" in e;
}
function tt(e, t) {
  const n = Fi(e);
  let o, i;
  return n ? (o = e.clientX, i = e.clientY) : "touches" in e && e.touches.length > 0 ? (o = e.touches[0].clientX, i = e.touches[0].clientY) : "changedTouches" in e && e.changedTouches.length > 0 ? (o = e.changedTouches[0].clientX, i = e.changedTouches[0].clientY) : (o = 0, i = 0), {
    x: o - (t?.left ?? 0),
    y: i - (t?.top ?? 0)
  };
}
const En = () => {
  var e;
  return typeof navigator < "u" && ((e = navigator?.userAgent) == null ? void 0 : e.indexOf("Mac")) >= 0;
};
function Lf(e) {
  var t, n;
  return {
    width: ((t = e.dimensions) == null ? void 0 : t.width) ?? e.width ?? 0,
    height: ((n = e.dimensions) == null ? void 0 : n.height) ?? e.height ?? 0
  };
}
function Mo(e, t = [1, 1]) {
  return {
    x: t[0] * Math.round(e.x / t[0]),
    y: t[1] * Math.round(e.y / t[1])
  };
}
const Vf = () => !0;
function Qo(e) {
  e?.classList.remove("valid", "connecting", "vue-flow__handle-valid", "vue-flow__handle-connecting");
}
function Hf(e, t, n) {
  const o = [], i = {
    x: e.x - n,
    y: e.y - n,
    width: n * 2,
    height: n * 2
  };
  for (const r of t.values())
    po(i, vo(r)) > 0 && o.push(r);
  return o;
}
const Ff = 250;
function Yf(e, t, n, o) {
  var i, r;
  let s = [], a = Number.POSITIVE_INFINITY;
  const l = Hf(e, n, t + Ff);
  for (const u of l) {
    const c = [...((i = u.handleBounds) == null ? void 0 : i.source) ?? [], ...((r = u.handleBounds) == null ? void 0 : r.target) ?? []];
    for (const d of c) {
      if (o.nodeId === d.nodeId && o.type === d.type && o.id === d.id)
        continue;
      const { x: h, y: v } = Kt(u, d, d.position, !0), E = Math.sqrt((h - e.x) ** 2 + (v - e.y) ** 2);
      E > t || (E < a ? (s = [{ ...d, x: h, y: v }], a = E) : E === a && s.push({ ...d, x: h, y: v }));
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
function Ir(e, {
  handle: t,
  connectionMode: n,
  fromNodeId: o,
  fromHandleId: i,
  fromType: r,
  doc: s,
  lib: a,
  flowId: l,
  isValidConnection: u = Vf
}, c, d, h, v) {
  const E = r === "target", b = t ? s.querySelector(`.${a}-flow__handle[data-id="${l}-${t?.nodeId}-${t?.id}-${t?.type}"]`) : null, { x: S, y: _ } = tt(e), P = s.elementFromPoint(S, _), y = P?.classList.contains(`${a}-flow__handle`) ? P : b, x = {
    handleDomNode: y,
    isValid: !1,
    connection: null,
    toHandle: null
  };
  if (y) {
    const R = ia(void 0, y), Y = y.getAttribute("data-nodeid"), V = y.getAttribute("data-handleid"), U = y.classList.contains("connectable"), ie = y.classList.contains("connectableend");
    if (!Y || !R)
      return x;
    const H = {
      source: E ? Y : o,
      sourceHandle: E ? V : i,
      target: E ? o : Y,
      targetHandle: E ? i : V
    };
    x.connection = H;
    const k = U && ie && (n === Et.Strict ? E && R === "source" || !E && R === "target" : Y !== o || V !== i);
    x.isValid = k && u(H, {
      nodes: d,
      edges: c,
      sourceNode: h(H.source),
      targetNode: h(H.target)
    }), x.toHandle = ra(Y, R, V, v, n, !0);
  }
  return x;
}
function ia(e, t) {
  return e || (t?.classList.contains("target") ? "target" : t?.classList.contains("source") ? "source" : null);
}
function Uf(e, t) {
  let n = null;
  return t ? n = "valid" : e && !t && (n = "invalid"), n;
}
function Xf(e, t) {
  let n = null;
  return t ? n = !0 : e && !t && (n = !1), n;
}
function ra(e, t, n, o, i, r = !1) {
  var s, a, l;
  const u = o.get(e);
  if (!u)
    return null;
  const c = i === Et.Strict ? (s = u.handleBounds) == null ? void 0 : s[t] : [...((a = u.handleBounds) == null ? void 0 : a.source) ?? [], ...((l = u.handleBounds) == null ? void 0 : l.target) ?? []], d = (n ? c?.find((h) => h.id === n) : c?.[0]) ?? null;
  return d && r ? { ...d, ...Kt(u, d, d.position, !0) } : d;
}
const yi = {
  [ae.Left]: ae.Right,
  [ae.Right]: ae.Left,
  [ae.Top]: ae.Bottom,
  [ae.Bottom]: ae.Top
}, Gf = ["production", "prod"];
function Tn(e, ...t) {
  sa() && console.warn(`[Vue Flow]: ${e}`, ...t);
}
function sa() {
  return !Gf.includes("production");
}
function Ar(e, t, n, o, i) {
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
      ...ko(s)
    };
  }) : null;
}
function _i(e, t, n, o, i, r = !1, s) {
  i.value = !1, e.selected ? (r || e.selected && t) && (o([e]), Ue(() => {
    s.blur();
  })) : n([e]);
}
function Ie(e) {
  return typeof q(e) < "u";
}
function Zf(e, t, n, o) {
  if (!e || !e.source || !e.target)
    return n(new ze(Pe.EDGE_INVALID, e?.id ?? "[ID UNKNOWN]")), !1;
  let i;
  return xt(e) ? i = e : i = {
    ...e,
    id: Qs(e)
  }, i = Ws(i, void 0, o), Cf(i, t) ? !1 : i;
}
function qf(e, t, n, o, i) {
  if (!t.source || !t.target)
    return i(new ze(Pe.EDGE_INVALID, e.id)), !1;
  if (!n)
    return i(new ze(Pe.EDGE_NOT_FOUND, e.id)), !1;
  const { id: r, ...s } = e;
  return {
    ...s,
    id: o ? Qs(t) : r,
    source: t.source,
    target: t.target,
    sourceHandle: t.sourceHandle,
    targetHandle: t.targetHandle
  };
}
function Pr(e, t, n) {
  const o = {}, i = [];
  for (let r = 0; r < e.length; ++r) {
    const s = e[r];
    if (!At(s)) {
      n(
        new ze(Pe.NODE_INVALID, s?.id) || `[ID UNKNOWN|INDEX ${r}]`
      );
      continue;
    }
    const a = xf(s, t(s.id), s.parentNode);
    s.parentNode && (o[s.parentNode] = !0), i[r] = a;
  }
  for (const r of i) {
    const s = t(r.parentNode) || i.find((a) => a.id === r.parentNode);
    r.parentNode && !s && n(new ze(Pe.NODE_MISSING_PARENT, r.id, r.parentNode)), (r.parentNode || o[r.id]) && (o[r.id] && (r.isParent = !0), s && (s.isParent = !0));
  }
  return i;
}
function Or(e, t, n, o, i, r) {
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
function Jo(e, t, n) {
  e.clear();
  for (const o of n) {
    const { source: i, target: r, sourceHandle: s = null, targetHandle: a = null } = o, l = { edgeId: o.id, source: i, target: r, sourceHandle: s, targetHandle: a }, u = `${i}-${s}--${r}-${a}`, c = `${r}-${a}--${i}-${s}`;
    Or("source", l, c, e, i, s), Or("target", l, u, e, r, a);
  }
}
function zr(e, t) {
  if (e.size !== t.size)
    return !1;
  for (const n of e)
    if (!t.has(n))
      return !1;
  return !0;
}
function jo(e, t, n, o, i, r, s, a) {
  const l = [];
  for (const u of e) {
    const c = xt(u) ? u : Zf(u, a, i, r);
    if (!c)
      continue;
    const d = n(c.source), h = n(c.target);
    if (!d || !h) {
      i(new ze(Pe.EDGE_SOURCE_TARGET_MISSING, c.id, c.source, c.target));
      continue;
    }
    if (!d) {
      i(new ze(Pe.EDGE_SOURCE_MISSING, c.id, c.source));
      continue;
    }
    if (!h) {
      i(new ze(Pe.EDGE_TARGET_MISSING, c.id, c.target));
      continue;
    }
    if (t && !t(c, {
      edges: a,
      nodes: s,
      sourceNode: d,
      targetNode: h
    })) {
      i(new ze(Pe.EDGE_INVALID, c.id));
      continue;
    }
    const v = o(c.id);
    l.push({
      ...Ws(c, v, r),
      sourceNode: d,
      targetNode: h
    });
  }
  return l;
}
const Rr = Symbol("vueFlow"), aa = Symbol("nodeId"), la = Symbol("nodeRef"), Wf = Symbol("edgeId"), Kf = Symbol("edgeRef"), To = Symbol("slots");
function ua(e) {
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
    panBy: h,
    findNode: v,
    multiSelectionActive: E,
    nodesSelectionActive: b,
    selectNodesOnDrag: S,
    removeSelectedElements: _,
    addSelectedNodes: P,
    updateNodePositions: y,
    emits: x
  } = ke(), { onStart: R, onDrag: Y, onStop: V, onClick: U, el: ie, disabled: H, id: X, selectable: k, dragHandle: oe } = e, f = $t(!1);
  let N = [], p, I = null, C = { x: void 0, y: void 0 }, O = { x: 0, y: 0 }, T = null, B = !1, W = !1, j = 0, re = !1;
  const G = jf(), F = ({ x: ue, y: ve }) => {
    C = { x: ue, y: ve };
    let m = !1;
    if (N = N.map((g) => {
      const w = { x: ue - g.distance.x, y: ve - g.distance.y }, { computedPosition: A } = Hi(
        g,
        n.value ? Mo(w, o.value) : w,
        x.error,
        s.value,
        g.parentNode ? v(g.parentNode) : void 0
      );
      return m = m || g.position.x !== A.x || g.position.y !== A.y, g.position = A, g;
    }), W = W || m, !!m && (y(N, !0, !0), f.value = !0, T)) {
      const [g, w] = Ko({
        id: X,
        dragItems: N,
        findNode: v
      });
      Y({ event: T, node: g, nodes: w });
    }
  }, ee = () => {
    if (!I)
      return;
    const [ue, ve] = na(O, I, c.value);
    if (ue !== 0 || ve !== 0) {
      const m = {
        x: (C.x ?? 0) - ue / l.value.zoom,
        y: (C.y ?? 0) - ve / l.value.zoom
      };
      h({ x: ue, y: ve }) && F(m);
    }
    j = requestAnimationFrame(ee);
  }, he = (ue, ve) => {
    B = !0;
    const m = v(X);
    !S.value && !E.value && m && (m.selected || _()), m && we(k) && S.value && _i(
      m,
      E.value,
      P,
      _,
      b,
      !1,
      ve
    );
    const g = G(ue.sourceEvent);
    if (C = g, N = If(r.value, d.value, g, X), N.length) {
      const [w, A] = Ko({
        id: X,
        dragItems: N,
        findNode: v
      });
      R({ event: ue.sourceEvent, node: w, nodes: A });
    }
  }, pe = (ue, ve) => {
    var m;
    ue.sourceEvent.type === "touchmove" && ue.sourceEvent.touches.length > 1 || (W = !1, a.value === 0 && he(ue, ve), C = G(ue.sourceEvent), I = ((m = t.value) == null ? void 0 : m.getBoundingClientRect()) || null, O = tt(ue.sourceEvent, I));
  }, de = (ue, ve) => {
    const m = G(ue.sourceEvent);
    if (!re && B && u.value && (re = !0, ee()), !B) {
      const g = m.xSnapped - (C.x ?? 0), w = m.ySnapped - (C.y ?? 0);
      Math.sqrt(g * g + w * w) > a.value && he(ue, ve);
    }
    (C.x !== m.xSnapped || C.y !== m.ySnapped) && N.length && B && (T = ue.sourceEvent, O = tt(ue.sourceEvent, I), F(m));
  }, _e = (ue) => {
    let ve = !1;
    if (!B && !f.value && !E.value) {
      const m = ue.sourceEvent, g = G(m), w = g.xSnapped - (C.x ?? 0), A = g.ySnapped - (C.y ?? 0), M = Math.sqrt(w * w + A * A);
      M !== 0 && M <= a.value && (U?.(m), ve = !0);
    }
    if (N.length && !ve) {
      W && (y(N, !1, !1), W = !1);
      const [m, g] = Ko({
        id: X,
        dragItems: N,
        findNode: v
      });
      V({ event: ue.sourceEvent, node: m, nodes: g });
    }
    N = [], f.value = !1, re = !1, B = !1, C = { x: void 0, y: void 0 }, cancelAnimationFrame(j);
  };
  return Ne([() => we(H), ie], ([ue, ve], m, g) => {
    if (ve) {
      const w = qe(ve);
      ue || (p = $c().on("start", (A) => pe(A, ve)).on("drag", (A) => de(A, ve)).on("end", (A) => _e(A)).filter((A) => {
        const M = A.target, Q = we(oe);
        return !A.button && (!i.value || !Mr(M, `.${i.value}`, ve) && (!Q || Mr(M, Q, ve)));
      }), w.call(p)), g(() => {
        w.on(".drag", null), p && (p.on("start", null), p.on("drag", null), p.on("end", null));
      });
    }
  }), f;
}
function Qf() {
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
function Jf(e, t) {
  const n = Qf();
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
function jf() {
  const { viewport: e, snapGrid: t, snapToGrid: n, vueFlowRef: o } = ke();
  return (i) => {
    var r;
    const s = ((r = o.value) == null ? void 0 : r.getBoundingClientRect()) ?? { left: 0, top: 0 }, a = Bf(i) ? i.sourceEvent : i, { x: l, y: u } = tt(a, s), c = bn({ x: l, y: u }, e.value), { x: d, y: h } = n.value ? Mo(c, t.value) : c;
    return {
      xSnapped: d,
      ySnapped: h,
      ...c
    };
  };
}
function Ln() {
  return !0;
}
function ca({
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
    connectionClickStartHandle: h,
    nodesConnectable: v,
    autoPanOnConnect: E,
    autoPanSpeed: b,
    findNode: S,
    panBy: _,
    startConnection: P,
    updateConnection: y,
    endConnection: x,
    emits: R,
    viewport: Y,
    edges: V,
    nodes: U,
    isValidConnection: ie,
    nodeLookup: H
  } = ke();
  let X = null, k = !1, oe = null;
  function f(p) {
    var I;
    const C = we(n) === "target", O = Fi(p), T = br(p.target), B = p.currentTarget;
    if (B && (O && p.button === 0 || !O)) {
      let W = function(se) {
        m = tt(se, _e), F = Yf(
          bn(m, Y.value, !1, [1, 1]),
          c.value,
          H.value,
          A
        ), g || (w(), g = !0);
        const fe = Ir(
          se,
          {
            handle: F,
            connectionMode: u.value,
            fromNodeId: we(t),
            fromHandleId: we(e),
            fromType: C ? "target" : "source",
            isValidConnection: G,
            doc: T,
            lib: "vue",
            flowId: a,
            nodeLookup: H.value
          },
          V.value,
          U.value,
          S,
          H.value
        );
        oe = fe.handleDomNode, X = fe.connection, k = Xf(!!F, fe.isValid);
        const ye = {
          // from stays the same
          ...le,
          isValid: k,
          to: fe.toHandle && k ? wn({ x: fe.toHandle.x, y: fe.toHandle.y }, Y.value) : m,
          toHandle: fe.toHandle,
          toPosition: k && fe.toHandle ? fe.toHandle.position : yi[A.position],
          toNode: fe.toHandle ? H.value.get(fe.toHandle.nodeId) : null
        };
        if (k && F && le?.toHandle && ye.toHandle && le.toHandle.type === ye.toHandle.type && le.toHandle.nodeId === ye.toHandle.nodeId && le.toHandle.id === ye.toHandle.id && le.to.x === ye.to.x && le.to.y === ye.to.y)
          return;
        const $e = F ?? fe.toHandle;
        if (y(
          $e && k ? wn(
            {
              x: $e.x,
              y: $e.y
            },
            Y.value
          ) : m,
          $e,
          Uf(!!$e, k)
        ), le = ye, !F && !k && !oe)
          return Qo(ve);
        X && X.source !== X.target && oe && (Qo(ve), ve = oe, oe.classList.add("connecting", "vue-flow__handle-connecting"), oe.classList.toggle("valid", !!k), oe.classList.toggle("vue-flow__handle-valid", !!k));
      }, j = function(se) {
        "touches" in se && se.touches.length > 0 || ((F || oe) && X && k && (r ? r(se, X) : R.connect(X)), R.connectEnd(se), i && s?.(se), Qo(ve), cancelAnimationFrame(ee), x(se), g = !1, k = !1, X = null, oe = null, T.removeEventListener("mousemove", W), T.removeEventListener("mouseup", j), T.removeEventListener("touchmove", W), T.removeEventListener("touchend", j));
      };
      const re = S(we(t));
      let G = we(o) || ie.value || Ln;
      !G && re && (G = (C ? re.isValidSourcePos : re.isValidTargetPos) || Ln);
      let F, ee = 0;
      const { x: he, y: pe } = tt(p), de = ia(we(i), B), _e = (I = l.value) == null ? void 0 : I.getBoundingClientRect();
      if (!_e || !de)
        return;
      const ue = ra(we(t), de, we(e), H.value, u.value);
      if (!ue)
        return;
      let ve, m = tt(p, _e), g = !1;
      const w = () => {
        if (!E.value)
          return;
        const [se, fe] = na(m, _e, b.value);
        _({ x: se, y: fe }), ee = requestAnimationFrame(w);
      }, A = {
        ...ue,
        nodeId: we(t),
        type: de,
        position: ue.position
      }, M = H.value.get(we(t)), J = {
        inProgress: !0,
        isValid: null,
        from: Kt(M, A, ae.Left, !0),
        fromHandle: A,
        fromPosition: A.position,
        fromNode: M,
        to: m,
        toHandle: null,
        toPosition: yi[A.position],
        toNode: null
      };
      P(
        {
          nodeId: we(t),
          id: we(e),
          type: de,
          position: B?.getAttribute("data-handlepos") || ae.Top,
          ...m
        },
        {
          x: he - _e.left,
          y: pe - _e.top
        }
      ), R.connectStart({ event: p, nodeId: we(t), handleId: we(e), handleType: de });
      let le = J;
      T.addEventListener("mousemove", W), T.addEventListener("mouseup", j), T.addEventListener("touchmove", W), T.addEventListener("touchend", j);
    }
  }
  function N(p) {
    var I, C;
    if (!d.value)
      return;
    const O = we(n) === "target";
    if (!h.value) {
      R.clickConnectStart({ event: p, nodeId: we(t), handleId: we(e) }), P(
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
    let T = we(o) || ie.value || Ln;
    const B = S(we(t));
    if (!T && B && (T = (O ? B.isValidSourcePos : B.isValidTargetPos) || Ln), B && (typeof B.connectable > "u" ? v.value : B.connectable) === !1)
      return;
    const W = br(p.target), j = Ir(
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
        fromNodeId: h.value.nodeId,
        fromHandleId: h.value.id ?? null,
        fromType: h.value.type,
        isValidConnection: T,
        doc: W,
        lib: "vue",
        flowId: a,
        nodeLookup: H.value
      },
      V.value,
      U.value,
      S,
      H.value
    ), re = ((I = j.connection) == null ? void 0 : I.source) === ((C = j.connection) == null ? void 0 : C.target);
    j.isValid && j.connection && !re && R.connect(j.connection), R.clickConnectEnd(p), x(p, !0);
  }
  return {
    handlePointerDown: f,
    handleClick: N
  };
}
function eh() {
  return Vt(aa, "");
}
function da(e) {
  const t = e ?? eh() ?? "", n = Vt(la, be(null)), { findNode: o, edges: i, emits: r } = ke(), s = o(t);
  return s || r.error(new ze(Pe.NODE_NOT_FOUND, t)), {
    id: t,
    nodeEl: n,
    node: s,
    parentNode: ce(() => o(s.parentNode)),
    connectedEdges: ce(() => kt([s], i.value))
  };
}
function th() {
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
function nh(e, t) {
  const n = th();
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
function fa() {
  const { getSelectedNodes: e, nodeExtent: t, updateNodePositions: n, findNode: o, snapGrid: i, snapToGrid: r, nodesDraggable: s, emits: a } = ke();
  return (l, u = !1) => {
    const c = r.value ? i.value[0] : 5, d = r.value ? i.value[1] : 5, h = u ? 4 : 1, v = l.x * c * h, E = l.y * d * h, b = [];
    for (const S of e.value)
      if (S.draggable || s && typeof S.draggable > "u") {
        const _ = { x: S.computedPosition.x + v, y: S.computedPosition.y + E }, { position: P } = Hi(
          S,
          _,
          a.error,
          t.value,
          S.parentNode ? o(S.parentNode) : void 0
        );
        b.push({
          id: S.id,
          position: P,
          from: S.position,
          distance: { x: l.x, y: l.y },
          dimensions: S.dimensions
        });
      }
    n(b, !0, !1);
  };
}
const Vn = 0.1, oh = (e) => ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
function gt() {
  return Tn("Viewport not initialized yet."), Promise.resolve(!1);
}
const ih = {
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
function rh(e) {
  function t(o, i) {
    return new Promise((r) => {
      e.d3Selection && e.d3Zoom ? e.d3Zoom.interpolate(i?.interpolate === "linear" ? fn : Kn).scaleBy(
        ei(e.d3Selection, i?.duration, i?.ease, () => {
          r(!0);
        }),
        o
      ) : r(!1);
    });
  }
  function n(o, i, r, s) {
    return new Promise((a) => {
      var l;
      const { x: u, y: c } = qs({ x: -o, y: -i }, e.translateExtent), d = Wt.translate(-u, -c).scale(r);
      e.d3Selection && e.d3Zoom ? (l = e.d3Zoom) == null || l.interpolate(s?.interpolate === "linear" ? fn : Kn).transform(
        ei(e.d3Selection, s?.duration, s?.ease, () => {
          a(!0);
        }),
        d
      ) : a(!1);
    });
  }
  return ce(() => e.d3Zoom && e.d3Selection && e.dimensions.width && e.dimensions.height ? {
    viewportInitialized: !0,
    // todo: allow passing scale as option
    zoomIn: (i) => t(1.2, i),
    zoomOut: (i) => t(1 / 1.2, i),
    zoomTo: (i, r) => new Promise((s) => {
      e.d3Selection && e.d3Zoom ? e.d3Zoom.interpolate(r?.interpolate === "linear" ? fn : Kn).scaleTo(
        ei(e.d3Selection, r?.duration, r?.ease, () => {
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
      padding: Vn,
      includeHiddenNodes: !1,
      duration: 0
    }) => {
      var r, s;
      const a = [];
      for (const h of e.nodes)
        h.dimensions.width && h.dimensions.height && (i?.includeHiddenNodes || !h.hidden) && (!((r = i.nodes) != null && r.length) || (s = i.nodes) != null && s.length && i.nodes.includes(h.id)) && a.push(h);
      if (!a.length)
        return Promise.resolve(!1);
      const l = Vi(a), { x: u, y: c, zoom: d } = $r(
        l,
        e.dimensions.width,
        e.dimensions.height,
        i.minZoom ?? e.minZoom,
        i.maxZoom ?? e.maxZoom,
        i.padding ?? Vn
      );
      return n(u, c, d, i);
    },
    setCenter: (i, r, s) => {
      const a = typeof s?.zoom < "u" ? s.zoom : e.maxZoom, l = e.dimensions.width / 2 - i * a, u = e.dimensions.height / 2 - r * a;
      return n(l, u, a, s);
    },
    fitBounds: (i, r = { padding: Vn }) => {
      const { x: s, y: a, zoom: l } = $r(
        i,
        e.dimensions.width,
        e.dimensions.height,
        e.minZoom,
        e.maxZoom,
        r.padding ?? Vn
      );
      return n(s, a, l, r);
    },
    project: (i) => bn(i, e.viewport, e.snapToGrid, e.snapGrid),
    screenToFlowCoordinate: (i) => {
      if (e.vueFlowRef) {
        const { x: r, y: s } = e.vueFlowRef.getBoundingClientRect(), a = {
          x: i.x - r,
          y: i.y - s
        };
        return bn(a, e.viewport, e.snapToGrid, e.snapGrid);
      }
      return { x: 0, y: 0 };
    },
    flowToScreenCoordinate: (i) => {
      if (e.vueFlowRef) {
        const { x: r, y: s } = e.vueFlowRef.getBoundingClientRect(), a = {
          x: i.x + r,
          y: i.y + s
        };
        return wn(a, e.viewport);
      }
      return { x: 0, y: 0 };
    }
  } : ih);
}
function ei(e, t = 0, n = oh, o = () => {
}) {
  const i = typeof t == "number" && t > 0;
  return i || o(), i ? e.transition().duration(t).ease(n).on("end", o) : e;
}
function sh(e, t, n) {
  const o = ds(!0);
  return o.run(() => {
    const i = () => {
      o.run(() => {
        let b, S, _ = !!(n.nodes.value.length || n.edges.value.length);
        b = Ht([e.modelValue, () => {
          var P, y;
          return (y = (P = e.modelValue) == null ? void 0 : P.value) == null ? void 0 : y.length;
        }], ([P]) => {
          P && Array.isArray(P) && (S?.pause(), n.setElements(P), !S && !_ && P.length ? _ = !0 : S?.resume());
        }), S = Ht(
          [n.nodes, n.edges, () => n.edges.value.length, () => n.nodes.value.length],
          ([P, y]) => {
            var x;
            (x = e.modelValue) != null && x.value && Array.isArray(e.modelValue.value) && (b?.pause(), e.modelValue.value = [...P, ...y], Ue(() => {
              b?.resume();
            }));
          },
          { immediate: _ }
        ), Zn(() => {
          b?.stop(), S?.stop();
        });
      });
    }, r = () => {
      o.run(() => {
        let b, S, _ = !!n.nodes.value.length;
        b = Ht([e.nodes, () => {
          var P, y;
          return (y = (P = e.nodes) == null ? void 0 : P.value) == null ? void 0 : y.length;
        }], ([P]) => {
          P && Array.isArray(P) && (S?.pause(), n.setNodes(P), !S && !_ && P.length ? _ = !0 : S?.resume());
        }), S = Ht(
          [n.nodes, () => n.nodes.value.length],
          ([P]) => {
            var y;
            (y = e.nodes) != null && y.value && Array.isArray(e.nodes.value) && (b?.pause(), e.nodes.value = [...P], Ue(() => {
              b?.resume();
            }));
          },
          { immediate: _ }
        ), Zn(() => {
          b?.stop(), S?.stop();
        });
      });
    }, s = () => {
      o.run(() => {
        let b, S, _ = !!n.edges.value.length;
        b = Ht([e.edges, () => {
          var P, y;
          return (y = (P = e.edges) == null ? void 0 : P.value) == null ? void 0 : y.length;
        }], ([P]) => {
          P && Array.isArray(P) && (S?.pause(), n.setEdges(P), !S && !_ && P.length ? _ = !0 : S?.resume());
        }), S = Ht(
          [n.edges, () => n.edges.value.length],
          ([P]) => {
            var y;
            (y = e.edges) != null && y.value && Array.isArray(e.edges.value) && (b?.pause(), e.edges.value = [...P], Ue(() => {
              b?.resume();
            }));
          },
          { immediate: _ }
        ), Zn(() => {
          b?.stop(), S?.stop();
        });
      });
    }, a = () => {
      o.run(() => {
        Ne(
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
        Ne(
          () => t.minZoom,
          () => {
            t.minZoom && Ie(t.minZoom) && n.setMinZoom(t.minZoom);
          },
          { immediate: !0 }
        );
      });
    }, u = () => {
      o.run(() => {
        Ne(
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
        Ne(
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
        Ne(
          () => t.applyDefault,
          () => {
            Ie(t.applyDefault) && (n.applyDefault.value = t.applyDefault);
          },
          {
            immediate: !0
          }
        );
      });
    }, h = () => {
      o.run(() => {
        const b = async (S) => {
          let _ = S;
          typeof t.autoConnect == "function" && (_ = await t.autoConnect(S)), _ !== !1 && n.addEdges([_]);
        };
        Ne(
          () => t.autoConnect,
          () => {
            Ie(t.autoConnect) && (n.autoConnect.value = t.autoConnect);
          },
          { immediate: !0 }
        ), Ne(
          n.autoConnect,
          (S, _, P) => {
            S ? n.onConnect(b) : n.hooks.value.connect.off(b), P(() => {
              n.hooks.value.connect.off(b);
            });
          },
          { immediate: !0 }
        );
      });
    }, v = () => {
      const b = [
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
      for (const S of Object.keys(t)) {
        const _ = S;
        if (!b.includes(_)) {
          const P = Ee(() => t[_]), y = n[_];
          Ti(y) && o.run(() => {
            Ne(
              P,
              (x) => {
                Ie(x) && (y.value = x);
              },
              { immediate: !0 }
            );
          });
        }
      }
    };
    (() => {
      i(), r(), s(), l(), a(), u(), c(), d(), h(), v();
    })();
  }), () => o.stop();
}
function ah() {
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
    error: ne((e) => Tn(e.message))
  };
}
function lh(e, t) {
  const n = en();
  vl(() => {
    for (const [i, r] of Object.entries(t.value)) {
      const s = (a) => {
        e(i, a);
      };
      r.setEmitter(s), pn(r.removeEmitter), r.setHasEmitListeners(() => o(i)), pn(r.removeHasEmitListeners);
    }
  });
  function o(i) {
    var r;
    const s = uh(i);
    return !!((r = n?.vnode.props) == null ? void 0 : r[s]);
  }
}
function uh(e) {
  const [t, ...n] = e.split(":");
  return `on${t.replace(/(?:^|-)(\w)/g, (i, r) => r.toUpperCase())}${n.length ? `:${n.join(":")}` : ""}`;
}
function ha() {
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
    selectionMode: Li.Full,
    paneDragging: !1,
    preventScrolling: !0,
    zoomOnScroll: !0,
    zoomOnPinch: !0,
    zoomOnDoubleClick: !0,
    panOnScroll: !1,
    panOnScrollSpeed: 0.5,
    panOnScrollMode: hn.Free,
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
      type: Ct.Bezier,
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
    multiSelectionKeyCode: En() ? "Meta" : "Control",
    zoomActivationKeyCode: En() ? "Meta" : "Control",
    deleteKeyCode: "Backspace",
    panActivationKeyCode: "Space",
    hooks: ah(),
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
const ch = [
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
function dh(e, t, n) {
  const o = rh(e), i = (m) => {
    const g = m ?? [];
    e.hooks.updateNodeInternals.trigger(g);
  }, r = (m) => Nf(m, e.nodes, e.edges), s = (m) => Sf(m, e.nodes, e.edges), a = (m) => kt(m, e.edges), l = ({ id: m, type: g, nodeId: w }) => {
    var A;
    const M = m ? `-${g}-${m}` : `-${g}`;
    return Array.from(((A = e.connectionLookup.get(`${w}${M}`)) == null ? void 0 : A.values()) ?? []);
  }, u = (m) => {
    if (m)
      return t.value.get(m);
  }, c = (m) => {
    if (m)
      return n.value.get(m);
  }, d = (m, g, w) => {
    var A, M;
    const Q = [];
    for (const J of m) {
      const le = {
        id: J.id,
        type: "position",
        dragging: w,
        from: J.from
      };
      if (g && (le.position = J.position, J.parentNode)) {
        const se = u(J.parentNode);
        le.position = {
          x: le.position.x - (((A = se?.computedPosition) == null ? void 0 : A.x) ?? 0),
          y: le.position.y - (((M = se?.computedPosition) == null ? void 0 : M.y) ?? 0)
        };
      }
      Q.push(le);
    }
    Q?.length && e.hooks.nodesChange.trigger(Q);
  }, h = (m) => {
    if (!e.vueFlowRef)
      return;
    const g = e.vueFlowRef.querySelector(".vue-flow__transformationpane");
    if (!g)
      return;
    const w = window.getComputedStyle(g), { m22: A } = new window.DOMMatrixReadOnly(w.transform), M = [];
    for (const Q of m) {
      const J = Q, le = u(J.id);
      if (le) {
        const se = ko(J.nodeElement);
        if (!!(se.width && se.height && (le.dimensions.width !== se.width || le.dimensions.height !== se.height || J.forceUpdate))) {
          const ye = J.nodeElement.getBoundingClientRect();
          le.dimensions = se, le.handleBounds.source = Ar("source", J.nodeElement, ye, A, le.id), le.handleBounds.target = Ar("target", J.nodeElement, ye, A, le.id), M.push({
            id: le.id,
            type: "dimensions",
            dimensions: se
          });
        }
      }
    }
    !e.fitViewOnInitDone && e.fitViewOnInit && o.value.fitView().then(() => {
      e.fitViewOnInitDone = !0;
    }), M.length && e.hooks.nodesChange.trigger(M);
  }, v = (m, g) => {
    const w = /* @__PURE__ */ new Set(), A = /* @__PURE__ */ new Set();
    for (const J of m)
      At(J) ? w.add(J.id) : xt(J) && A.add(J.id);
    const M = _t(t.value, w, !0), Q = _t(n.value, A);
    if (e.multiSelectionActive) {
      for (const J of w)
        M.push(mt(J, g));
      for (const J of A)
        Q.push(mt(J, g));
    }
    M.length && e.hooks.nodesChange.trigger(M), Q.length && e.hooks.edgesChange.trigger(Q);
  }, E = (m) => {
    if (e.multiSelectionActive) {
      const g = m.map((w) => mt(w.id, !0));
      e.hooks.nodesChange.trigger(g);
      return;
    }
    e.hooks.nodesChange.trigger(_t(t.value, new Set(m.map((g) => g.id)), !0)), e.hooks.edgesChange.trigger(_t(n.value));
  }, b = (m) => {
    if (e.multiSelectionActive) {
      const g = m.map((w) => mt(w.id, !0));
      e.hooks.edgesChange.trigger(g);
      return;
    }
    e.hooks.edgesChange.trigger(_t(n.value, new Set(m.map((g) => g.id)))), e.hooks.nodesChange.trigger(_t(t.value, /* @__PURE__ */ new Set(), !0));
  }, S = (m) => {
    v(m, !0);
  }, _ = (m) => {
    const w = (m || e.nodes).map((A) => (A.selected = !1, mt(A.id, !1)));
    e.hooks.nodesChange.trigger(w);
  }, P = (m) => {
    const w = (m || e.edges).map((A) => (A.selected = !1, mt(A.id, !1)));
    e.hooks.edgesChange.trigger(w);
  }, y = (m) => {
    if (!m || !m.length)
      return v([], !1);
    const g = m.reduce(
      (w, A) => {
        const M = mt(A.id, !1);
        return At(A) ? w.nodes.push(M) : w.edges.push(M), w;
      },
      { nodes: [], edges: [] }
    );
    g.nodes.length && e.hooks.nodesChange.trigger(g.nodes), g.edges.length && e.hooks.edgesChange.trigger(g.edges);
  }, x = (m) => {
    var g;
    (g = e.d3Zoom) == null || g.scaleExtent([m, e.maxZoom]), e.minZoom = m;
  }, R = (m) => {
    var g;
    (g = e.d3Zoom) == null || g.scaleExtent([e.minZoom, m]), e.maxZoom = m;
  }, Y = (m) => {
    var g;
    (g = e.d3Zoom) == null || g.translateExtent(m), e.translateExtent = m;
  }, V = (m) => {
    e.nodeExtent = m, i();
  }, U = (m) => {
    var g;
    (g = e.d3Zoom) == null || g.clickDistance(m);
  }, ie = (m) => {
    e.nodesDraggable = m, e.nodesConnectable = m, e.elementsSelectable = m;
  }, H = (m) => {
    const g = m instanceof Function ? m(e.nodes) : m;
    !e.initialized && !g.length || (e.nodes = Pr(g, u, e.hooks.error.trigger));
  }, X = (m) => {
    const g = m instanceof Function ? m(e.edges) : m;
    if (!e.initialized && !g.length)
      return;
    const w = jo(
      g,
      e.isValidConnection,
      u,
      c,
      e.hooks.error.trigger,
      e.defaultEdgeOptions,
      e.nodes,
      e.edges
    );
    Jo(e.connectionLookup, n.value, w), e.edges = w;
  }, k = (m) => {
    const g = m instanceof Function ? m([...e.nodes, ...e.edges]) : m;
    !e.initialized && !g.length || (H(g.filter(At)), X(g.filter(xt)));
  }, oe = (m) => {
    let g = m instanceof Function ? m(e.nodes) : m;
    g = Array.isArray(g) ? g : [g];
    const w = Pr(g, u, e.hooks.error.trigger), A = [];
    for (const M of w)
      A.push(Sr(M));
    A.length && e.hooks.nodesChange.trigger(A);
  }, f = (m) => {
    let g = m instanceof Function ? m(e.edges) : m;
    g = Array.isArray(g) ? g : [g];
    const w = jo(
      g,
      e.isValidConnection,
      u,
      c,
      e.hooks.error.trigger,
      e.defaultEdgeOptions,
      e.nodes,
      e.edges
    ), A = [];
    for (const M of w)
      A.push(Sr(M));
    A.length && e.hooks.edgesChange.trigger(A);
  }, N = (m, g = !0, w = !1) => {
    const A = m instanceof Function ? m(e.nodes) : m, M = Array.isArray(A) ? A : [A], Q = [], J = [];
    function le(fe) {
      const ye = a(fe);
      for (const $e of ye)
        (!Ie($e.deletable) || $e.deletable) && J.push(Cr($e.id, $e.source, $e.target, $e.sourceHandle, $e.targetHandle));
    }
    function se(fe) {
      const ye = [];
      for (const $e of e.nodes)
        $e.parentNode === fe && ye.push($e);
      if (ye.length) {
        for (const $e of ye)
          Q.push(Nr($e.id));
        g && le(ye);
        for (const $e of ye)
          se($e.id);
      }
    }
    for (const fe of M) {
      const ye = typeof fe == "string" ? u(fe) : fe;
      ye && (Ie(ye.deletable) && !ye.deletable || (Q.push(Nr(ye.id)), g && le([ye]), w && se(ye.id)));
    }
    J.length && e.hooks.edgesChange.trigger(J), Q.length && e.hooks.nodesChange.trigger(Q);
  }, p = (m) => {
    const g = m instanceof Function ? m(e.edges) : m, w = Array.isArray(g) ? g : [g], A = [];
    for (const M of w) {
      const Q = typeof M == "string" ? c(M) : M;
      Q && (Ie(Q.deletable) && !Q.deletable || A.push(
        Cr(
          typeof M == "string" ? M : M.id,
          Q.source,
          Q.target,
          Q.sourceHandle,
          Q.targetHandle
        )
      ));
    }
    e.hooks.edgesChange.trigger(A);
  }, I = (m, g, w = !0) => {
    const A = c(m.id);
    if (!A)
      return !1;
    const M = e.edges.indexOf(A), Q = qf(m, g, A, w, e.hooks.error.trigger);
    if (Q) {
      const [J] = jo(
        [Q],
        e.isValidConnection,
        u,
        c,
        e.hooks.error.trigger,
        e.defaultEdgeOptions,
        e.nodes,
        e.edges
      );
      return e.edges = e.edges.map((le, se) => se === M ? J : le), Jo(e.connectionLookup, n.value, [J]), J;
    }
    return !1;
  }, C = (m, g, w = { replace: !1 }) => {
    const A = c(m);
    if (!A)
      return;
    const M = typeof g == "function" ? g(A) : g;
    A.data = w.replace ? M : { ...A.data, ...M };
  }, O = (m) => xr(m, e.nodes), T = (m) => {
    const g = xr(m, e.edges);
    return Jo(e.connectionLookup, n.value, g), g;
  }, B = (m, g, w = { replace: !1 }) => {
    const A = u(m);
    if (!A)
      return;
    const M = typeof g == "function" ? g(A) : g;
    w.replace ? e.nodes.splice(e.nodes.indexOf(A), 1, M) : Object.assign(A, M);
  }, W = (m, g, w = { replace: !1 }) => {
    const A = u(m);
    if (!A)
      return;
    const M = typeof g == "function" ? g(A) : g;
    A.data = w.replace ? M : { ...A.data, ...M };
  }, j = (m, g, w = !1) => {
    w ? e.connectionClickStartHandle = m : e.connectionStartHandle = m, e.connectionEndHandle = null, e.connectionStatus = null, g && (e.connectionPosition = g);
  }, re = (m, g = null, w = null) => {
    e.connectionStartHandle && (e.connectionPosition = m, e.connectionEndHandle = g, e.connectionStatus = w);
  }, G = (m, g) => {
    e.connectionPosition = { x: Number.NaN, y: Number.NaN }, e.connectionEndHandle = null, e.connectionStatus = null, g ? e.connectionClickStartHandle = null : e.connectionStartHandle = null;
  }, F = (m) => {
    const g = Ef(m), w = g ? null : ln(m) ? m : u(m.id);
    return !g && !w ? [null, null, g] : [g ? m : vo(w), w, g];
  }, ee = (m, g = !0, w = e.nodes) => {
    const [A, M, Q] = F(m);
    if (!A)
      return [];
    const J = [];
    for (const le of w || e.nodes) {
      if (!Q && (le.id === M.id || !le.computedPosition))
        continue;
      const se = vo(le), fe = po(se, A);
      (g && fe > 0 || fe >= se.width * se.height || fe >= Number(A.width) * Number(A.height)) && J.push(le);
    }
    return J;
  }, he = (m, g, w = !0) => {
    const [A] = F(m);
    if (!A)
      return !1;
    const M = po(A, g);
    return w && M > 0 || M >= Number(A.width) * Number(A.height);
  }, pe = (m) => {
    const { viewport: g, dimensions: w, d3Zoom: A, d3Selection: M, translateExtent: Q } = e;
    if (!A || !M || !m.x && !m.y)
      return !1;
    const J = Wt.translate(g.x + m.x, g.y + m.y).scale(g.zoom), le = [
      [0, 0],
      [w.width, w.height]
    ], se = A.constrain()(J, le, Q), fe = e.viewport.x !== se.x || e.viewport.y !== se.y || e.viewport.zoom !== se.k;
    return A.transform(M, se), fe;
  }, de = (m) => {
    const g = m instanceof Function ? m(e) : m, w = [
      "d3Zoom",
      "d3Selection",
      "d3ZoomHandler",
      "viewportRef",
      "vueFlowRef",
      "dimensions",
      "hooks"
    ];
    Ie(g.defaultEdgeOptions) && (e.defaultEdgeOptions = g.defaultEdgeOptions);
    const A = g.modelValue || g.nodes || g.edges ? [] : void 0;
    A && (g.modelValue && A.push(...g.modelValue), g.nodes && A.push(...g.nodes), g.edges && A.push(...g.edges), k(A));
    const M = () => {
      Ie(g.maxZoom) && R(g.maxZoom), Ie(g.minZoom) && x(g.minZoom), Ie(g.translateExtent) && Y(g.translateExtent);
    };
    for (const Q of Object.keys(g)) {
      const J = Q, le = g[J];
      ![...ch, ...w].includes(J) && Ie(le) && (e[J] = le);
    }
    ai(() => e.d3Zoom).not.toBeNull().then(M), e.initialized || (e.initialized = !0);
  };
  return {
    updateNodePositions: d,
    updateNodeDimensions: h,
    setElements: k,
    setNodes: H,
    setEdges: X,
    addNodes: oe,
    addEdges: f,
    removeNodes: N,
    removeEdges: p,
    findNode: u,
    findEdge: c,
    updateEdge: I,
    updateEdgeData: C,
    updateNode: B,
    updateNodeData: W,
    applyEdgeChanges: T,
    applyNodeChanges: O,
    addSelectedElements: S,
    addSelectedNodes: E,
    addSelectedEdges: b,
    setMinZoom: x,
    setMaxZoom: R,
    setTranslateExtent: Y,
    setNodeExtent: V,
    setPaneClickDistance: U,
    removeSelectedElements: y,
    removeSelectedNodes: _,
    removeSelectedEdges: P,
    startConnection: j,
    updateConnection: re,
    endConnection: G,
    setInteractive: ie,
    setState: de,
    getIntersectingNodes: ee,
    getIncomers: r,
    getOutgoers: s,
    getConnectedEdges: a,
    getHandleConnections: l,
    isNodeIntersecting: he,
    panBy: pe,
    fitView: (m) => o.value.fitView(m),
    zoomIn: (m) => o.value.zoomIn(m),
    zoomOut: (m) => o.value.zoomOut(m),
    zoomTo: (m, g) => o.value.zoomTo(m, g),
    setViewport: (m, g) => o.value.setViewport(m, g),
    setTransform: (m, g) => o.value.setTransform(m, g),
    getViewport: () => o.value.getViewport(),
    getTransform: () => o.value.getTransform(),
    setCenter: (m, g, w) => o.value.setCenter(m, g, w),
    fitBounds: (m, g) => o.value.fitBounds(m, g),
    project: (m) => o.value.project(m),
    screenToFlowCoordinate: (m) => o.value.screenToFlowCoordinate(m),
    flowToScreenCoordinate: (m) => o.value.flowToScreenCoordinate(m),
    toObject: () => {
      const m = [], g = [];
      for (const w of e.nodes) {
        const {
          computedPosition: A,
          handleBounds: M,
          selected: Q,
          dimensions: J,
          isParent: le,
          resizing: se,
          dragging: fe,
          events: ye,
          ...$e
        } = w;
        m.push($e);
      }
      for (const w of e.edges) {
        const { selected: A, sourceNode: M, targetNode: Q, events: J, ...le } = w;
        g.push(le);
      }
      return JSON.parse(
        JSON.stringify({
          nodes: m,
          edges: g,
          position: [e.viewport.x, e.viewport.y],
          zoom: e.viewport.zoom,
          viewport: e.viewport
        })
      );
    },
    fromObject: (m) => new Promise((g) => {
      const { nodes: w, edges: A, position: M, zoom: Q, viewport: J } = m;
      w && H(w), A && X(A);
      const [le, se] = J?.x && J?.y ? [J.x, J.y] : M ?? [null, null];
      if (le && se) {
        const fe = J?.zoom || Q || e.viewport.zoom;
        return ai(() => o.value.viewportInitialized).toBe(!0).then(() => {
          o.value.setViewport({
            x: le,
            y: se,
            zoom: fe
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
      const m = ha();
      if (e.edges = [], e.nodes = [], e.d3Zoom && e.d3Selection) {
        const g = Wt.translate(m.defaultViewport.x ?? 0, m.defaultViewport.y ?? 0).scale(Bt(m.defaultViewport.zoom ?? 1, m.minZoom, m.maxZoom)), w = e.viewportRef.getBoundingClientRect(), A = [
          [0, 0],
          [w.width, w.height]
        ], M = e.d3Zoom.constrain()(g, A, m.translateExtent);
        e.d3Zoom.transform(e.d3Selection, M);
      }
      de(m);
    },
    $destroy: () => {
    }
  };
}
const fh = ["data-id", "data-handleid", "data-nodeid", "data-handlepos"], hh = {
  name: "Handle",
  compatConfig: { MODE: 3 }
}, Qt = /* @__PURE__ */ Se({
  ...hh,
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
    const n = dl(e, ["position", "connectable", "connectableStart", "connectableEnd", "id"]), o = Ee(() => n.type ?? "source"), i = Ee(() => n.isValidConnection ?? null), {
      id: r,
      connectionStartHandle: s,
      connectionClickStartHandle: a,
      connectionEndHandle: l,
      vueFlowRef: u,
      nodesConnectable: c,
      noDragClassName: d,
      noPanClassName: h
    } = ke(), { id: v, node: E, nodeEl: b, connectedEdges: S } = da(), _ = be(), P = Ee(() => typeof e.connectableStart < "u" ? e.connectableStart : !0), y = Ee(() => typeof e.connectableEnd < "u" ? e.connectableEnd : !0), x = Ee(
      () => {
        var X, k, oe, f, N, p;
        return ((X = s.value) == null ? void 0 : X.nodeId) === v && ((k = s.value) == null ? void 0 : k.id) === e.id && ((oe = s.value) == null ? void 0 : oe.type) === o.value || ((f = l.value) == null ? void 0 : f.nodeId) === v && ((N = l.value) == null ? void 0 : N.id) === e.id && ((p = l.value) == null ? void 0 : p.type) === o.value;
      }
    ), R = Ee(
      () => {
        var X, k, oe;
        return ((X = a.value) == null ? void 0 : X.nodeId) === v && ((k = a.value) == null ? void 0 : k.id) === e.id && ((oe = a.value) == null ? void 0 : oe.type) === o.value;
      }
    ), { handlePointerDown: Y, handleClick: V } = ca({
      nodeId: v,
      handleId: e.id,
      isValidConnection: i,
      type: o
    }), U = ce(() => typeof e.connectable == "string" && e.connectable === "single" ? !S.value.some((X) => {
      const k = X[`${o.value}Handle`];
      return X[o.value] !== v ? !1 : k ? k === e.id : !0;
    }) : typeof e.connectable == "number" ? S.value.filter((X) => {
      const k = X[`${o.value}Handle`];
      return X[o.value] !== v ? !1 : k ? k === e.id : !0;
    }).length < e.connectable : typeof e.connectable == "function" ? e.connectable(E, S.value) : Ie(e.connectable) ? e.connectable : c.value);
    rt(() => {
      var X;
      if (!E.dimensions.width || !E.dimensions.height)
        return;
      const k = (X = E.handleBounds[o.value]) == null ? void 0 : X.find((O) => O.id === e.id);
      if (!u.value || k)
        return;
      const oe = u.value.querySelector(".vue-flow__transformationpane");
      if (!b.value || !_.value || !oe || !e.id)
        return;
      const f = b.value.getBoundingClientRect(), N = _.value.getBoundingClientRect(), p = window.getComputedStyle(oe), { m22: I } = new window.DOMMatrixReadOnly(p.transform), C = {
        id: e.id,
        position: e.position,
        x: (N.left - f.left) / I,
        y: (N.top - f.top) / I,
        type: o.value,
        nodeId: v,
        ...ko(_.value)
      };
      E.handleBounds[o.value] = [...E.handleBounds[o.value] ?? [], C];
    });
    function ie(X) {
      const k = Fi(X);
      U.value && P.value && (k && X.button === 0 || !k) && Y(X);
    }
    function H(X) {
      !v || !a.value && !P.value || U.value && V(X);
    }
    return t({
      handleClick: V,
      handlePointerDown: Y,
      onClick: H,
      onPointerDown: ie
    }), (X, k) => (L(), te("div", {
      ref_key: "handle",
      ref: _,
      "data-id": `${q(r)}-${q(v)}-${e.id}-${o.value}`,
      "data-handleid": e.id,
      "data-nodeid": q(v),
      "data-handlepos": X.position,
      class: Be(["vue-flow__handle", [
        `vue-flow__handle-${X.position}`,
        `vue-flow__handle-${e.id}`,
        q(d),
        q(h),
        o.value,
        {
          connectable: U.value,
          connecting: R.value,
          connectablestart: P.value,
          connectableend: y.value,
          connectionindicator: U.value && (P.value && !x.value || y.value && x.value)
        }
      ]]),
      onMousedown: ie,
      onTouchstartPassive: ie,
      onClick: H
    }, [
      Te(X.$slots, "default", { id: X.id })
    ], 42, fh));
  }
}), Do = function({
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
    xe(Qt, { type: "target", position: t, connectable: o, isValidConnection: i }),
    typeof a != "string" && a ? xe(a) : xe(Ae, [a]),
    xe(Qt, { type: "source", position: e, connectable: o, isValidConnection: r })
  ];
};
Do.props = ["sourcePosition", "targetPosition", "label", "isValidTargetPos", "isValidSourcePos", "connectable", "data"];
Do.inheritAttrs = !1;
Do.compatConfig = { MODE: 3 };
const vh = Do, Io = function({
  targetPosition: e = ae.Top,
  label: t,
  connectable: n = !0,
  isValidTargetPos: o,
  data: i
}) {
  const r = i.label ?? t;
  return [
    xe(Qt, { type: "target", position: e, connectable: n, isValidConnection: o }),
    typeof r != "string" && r ? xe(r) : xe(Ae, [r])
  ];
};
Io.props = ["targetPosition", "label", "isValidTargetPos", "connectable", "data"];
Io.inheritAttrs = !1;
Io.compatConfig = { MODE: 3 };
const ph = Io, Ao = function({
  sourcePosition: e = ae.Bottom,
  label: t,
  connectable: n = !0,
  isValidSourcePos: o,
  data: i
}) {
  const r = i.label ?? t;
  return [
    typeof r != "string" && r ? xe(r) : xe(Ae, [r]),
    xe(Qt, { type: "source", position: e, connectable: n, isValidConnection: o })
  ];
};
Ao.props = ["sourcePosition", "label", "isValidSourcePos", "connectable", "data"];
Ao.inheritAttrs = !1;
Ao.compatConfig = { MODE: 3 };
const gh = Ao, mh = ["transform"], yh = ["width", "height", "x", "y", "rx", "ry"], _h = ["y"], wh = {
  name: "EdgeText",
  compatConfig: { MODE: 3 }
}, bh = /* @__PURE__ */ Se({
  ...wh,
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
    const t = be({ x: 0, y: 0, width: 0, height: 0 }), n = be(null), o = ce(() => `translate(${e.x - t.value.width / 2} ${e.y - t.value.height / 2})`);
    rt(i), Ne([() => e.x, () => e.y, n, () => e.label], i);
    function i() {
      if (!n.value)
        return;
      const r = n.value.getBBox();
      (r.width !== t.value.width || r.height !== t.value.height) && (t.value = r);
    }
    return (r, s) => (L(), te("g", {
      transform: o.value,
      class: "vue-flow__edge-textwrapper"
    }, [
      r.labelShowBg ? (L(), te("rect", {
        key: 0,
        class: "vue-flow__edge-textbg",
        width: `${t.value.width + 2 * r.labelBgPadding[0]}px`,
        height: `${t.value.height + 2 * r.labelBgPadding[1]}px`,
        x: -r.labelBgPadding[0],
        y: -r.labelBgPadding[1],
        style: Re(r.labelBgStyle),
        rx: r.labelBgBorderRadius,
        ry: r.labelBgBorderRadius
      }, null, 12, yh)) : me("", !0),
      Z("text", io(r.$attrs, {
        ref_key: "el",
        ref: n,
        class: "vue-flow__edge-text",
        y: t.value.height / 2,
        dy: "0.3em",
        style: r.labelStyle
      }), [
        Te(r.$slots, "default", {}, () => [
          typeof r.label != "string" ? (L(), De(Nt(r.label), { key: 0 })) : (L(), te(Ae, { key: 1 }, [
            qn(Me(r.label), 1)
          ], 64))
        ])
      ], 16, _h)
    ], 8, mh));
  }
}), $h = ["id", "d", "marker-end", "marker-start"], Eh = ["d", "stroke-width"], xh = {
  name: "BaseEdge",
  inheritAttrs: !1,
  compatConfig: { MODE: 3 }
}, Po = /* @__PURE__ */ Se({
  ...xh,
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
    const n = be(null), o = be(null), i = be(null), r = Di();
    return t({
      pathEl: n,
      interactionEl: o,
      labelEl: i
    }), (s, a) => (L(), te(Ae, null, [
      Z("path", io(q(r), {
        id: s.id,
        ref_key: "pathEl",
        ref: n,
        d: s.path,
        class: "vue-flow__edge-path",
        "marker-end": s.markerEnd,
        "marker-start": s.markerStart
      }), null, 16, $h),
      s.interactionWidth ? (L(), te("path", {
        key: 0,
        ref_key: "interactionEl",
        ref: o,
        fill: "none",
        d: s.path,
        "stroke-width": s.interactionWidth,
        "stroke-opacity": 0,
        class: "vue-flow__edge-interaction"
      }, null, 8, Eh)) : me("", !0),
      s.label && s.labelX && s.labelY ? (L(), De(bh, {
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
      }, null, 8, ["x", "y", "label", "label-show-bg", "label-bg-style", "label-bg-padding", "label-bg-border-radius", "label-style"])) : me("", !0)
    ], 64));
  }
});
function va({
  sourceX: e,
  sourceY: t,
  targetX: n,
  targetY: o
}) {
  const i = Math.abs(n - e) / 2, r = n < e ? n + i : n - i, s = Math.abs(o - t) / 2, a = o < t ? o + s : o - s;
  return [r, a, i, s];
}
function pa({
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
function Hn(e, t) {
  return e >= 0 ? 0.5 * e : t * 25 * Math.sqrt(-e);
}
function Br({ pos: e, x1: t, y1: n, x2: o, y2: i, c: r }) {
  let s, a;
  switch (e) {
    case ae.Left:
      s = t - Hn(t - o, r), a = n;
      break;
    case ae.Right:
      s = t + Hn(o - t, r), a = n;
      break;
    case ae.Top:
      s = t, a = n - Hn(n - i, r);
      break;
    case ae.Bottom:
      s = t, a = n + Hn(i - n, r);
      break;
  }
  return [s, a];
}
function ga(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: o = ae.Bottom,
    targetX: i,
    targetY: r,
    targetPosition: s = ae.Top,
    curvature: a = 0.25
  } = e, [l, u] = Br({
    pos: o,
    x1: t,
    y1: n,
    x2: i,
    y2: r,
    c: a
  }), [c, d] = Br({
    pos: s,
    x1: i,
    y1: r,
    x2: t,
    y2: n,
    c: a
  }), [h, v, E, b] = pa({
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
    h,
    v,
    E,
    b
  ];
}
function Lr({ pos: e, x1: t, y1: n, x2: o, y2: i }) {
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
function ma(e) {
  const {
    sourceX: t,
    sourceY: n,
    sourcePosition: o = ae.Bottom,
    targetX: i,
    targetY: r,
    targetPosition: s = ae.Top
  } = e, [a, l] = Lr({
    pos: o,
    x1: t,
    y1: n,
    x2: i,
    y2: r
  }), [u, c] = Lr({
    pos: s,
    x1: i,
    y1: r,
    x2: t,
    y2: n
  }), [d, h, v, E] = pa({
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
    h,
    v,
    E
  ];
}
const Vr = {
  [ae.Left]: { x: -1, y: 0 },
  [ae.Right]: { x: 1, y: 0 },
  [ae.Top]: { x: 0, y: -1 },
  [ae.Bottom]: { x: 0, y: 1 }
};
function Sh({
  source: e,
  sourcePosition: t = ae.Bottom,
  target: n
}) {
  return t === ae.Left || t === ae.Right ? e.x < n.x ? { x: 1, y: 0 } : { x: -1, y: 0 } : e.y < n.y ? { x: 0, y: 1 } : { x: 0, y: -1 };
}
function Hr(e, t) {
  return Math.sqrt((t.x - e.x) ** 2 + (t.y - e.y) ** 2);
}
function Nh({
  source: e,
  sourcePosition: t = ae.Bottom,
  target: n,
  targetPosition: o = ae.Top,
  center: i,
  offset: r
}) {
  const s = Vr[t], a = Vr[o], l = { x: e.x + s.x * r, y: e.y + s.y * r }, u = { x: n.x + a.x * r, y: n.y + a.y * r }, c = Sh({
    source: l,
    sourcePosition: t,
    target: u
  }), d = c.x !== 0 ? "x" : "y", h = c[d];
  let v, E, b;
  const S = { x: 0, y: 0 }, _ = { x: 0, y: 0 }, [P, y, x, R] = va({
    sourceX: e.x,
    sourceY: e.y,
    targetX: n.x,
    targetY: n.y
  });
  if (s[d] * a[d] === -1) {
    E = i.x ?? P, b = i.y ?? y;
    const V = [
      { x: E, y: l.y },
      { x: E, y: u.y }
    ], U = [
      { x: l.x, y: b },
      { x: u.x, y: b }
    ];
    s[d] === h ? v = d === "x" ? V : U : v = d === "x" ? U : V;
  } else {
    const V = [{ x: l.x, y: u.y }], U = [{ x: u.x, y: l.y }];
    if (d === "x" ? v = s.x === h ? U : V : v = s.y === h ? V : U, t === o) {
      const oe = Math.abs(e[d] - n[d]);
      if (oe <= r) {
        const f = Math.min(r - 1, r - oe);
        s[d] === h ? S[d] = (l[d] > e[d] ? -1 : 1) * f : _[d] = (u[d] > n[d] ? -1 : 1) * f;
      }
    }
    if (t !== o) {
      const oe = d === "x" ? "y" : "x", f = s[d] === a[oe], N = l[oe] > u[oe], p = l[oe] < u[oe];
      (s[d] === 1 && (!f && N || f && p) || s[d] !== 1 && (!f && p || f && N)) && (v = d === "x" ? V : U);
    }
    const ie = { x: l.x + S.x, y: l.y + S.y }, H = { x: u.x + _.x, y: u.y + _.y }, X = Math.max(Math.abs(ie.x - v[0].x), Math.abs(H.x - v[0].x)), k = Math.max(Math.abs(ie.y - v[0].y), Math.abs(H.y - v[0].y));
    X >= k ? (E = (ie.x + H.x) / 2, b = v[0].y) : (E = v[0].x, b = (ie.y + H.y) / 2);
  }
  return [[
    e,
    { x: l.x + S.x, y: l.y + S.y },
    ...v,
    { x: u.x + _.x, y: u.y + _.y },
    n
  ], E, b, x, R];
}
function Ch(e, t, n, o) {
  const i = Math.min(Hr(e, t) / 2, Hr(t, n) / 2, o), { x: r, y: s } = t;
  if (e.x === r && r === n.x || e.y === s && s === n.y)
    return `L${r} ${s}`;
  if (e.y === s) {
    const u = e.x < n.x ? -1 : 1, c = e.y < n.y ? 1 : -1;
    return `L ${r + i * u},${s}Q ${r},${s} ${r},${s + i * c}`;
  }
  const a = e.x < n.x ? 1 : -1, l = e.y < n.y ? -1 : 1;
  return `L ${r},${s + i * l}Q ${r},${s} ${r + i * a},${s}`;
}
function wi(e) {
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
  } = e, [d, h, v, E, b] = Nh({
    source: { x: t, y: n },
    sourcePosition: o,
    target: { x: i, y: r },
    targetPosition: s,
    center: { x: l, y: u },
    offset: c
  });
  return [d.reduce((_, P, y) => {
    let x;
    return y > 0 && y < d.length - 1 ? x = Ch(d[y - 1], P, d[y + 1], a) : x = `${y === 0 ? "M" : "L"}${P.x} ${P.y}`, _ += x, _;
  }, ""), h, v, E, b];
}
function kh(e) {
  const { sourceX: t, sourceY: n, targetX: o, targetY: i } = e, [r, s, a, l] = va({
    sourceX: t,
    sourceY: n,
    targetX: o,
    targetY: i
  });
  return [`M ${t},${n}L ${o},${i}`, r, s, a, l];
}
const Mh = Se({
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
      const [n, o, i] = kh(e);
      return xe(Po, {
        path: n,
        labelX: o,
        labelY: i,
        ...t,
        ...e
      });
    };
  }
}), Th = Mh, Dh = Se({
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
      const [n, o, i] = wi({
        ...e,
        sourcePosition: e.sourcePosition ?? ae.Bottom,
        targetPosition: e.targetPosition ?? ae.Top
      });
      return xe(Po, {
        path: n,
        labelX: o,
        labelY: i,
        ...t,
        ...e
      });
    };
  }
}), ya = Dh, Ih = Se({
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
    return () => xe(ya, { ...e, ...t, borderRadius: 0 });
  }
}), Ah = Ih, Ph = Se({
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
      const [n, o, i] = ga({
        ...e,
        sourcePosition: e.sourcePosition ?? ae.Bottom,
        targetPosition: e.targetPosition ?? ae.Top
      });
      return xe(Po, {
        path: n,
        labelX: o,
        labelY: i,
        ...t,
        ...e
      });
    };
  }
}), Oh = Ph, zh = Se({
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
      const [n, o, i] = ma({
        ...e,
        sourcePosition: e.sourcePosition ?? ae.Bottom,
        targetPosition: e.targetPosition ?? ae.Top
      });
      return xe(Po, {
        path: n,
        labelX: o,
        labelY: i,
        ...t,
        ...e
      });
    };
  }
}), Rh = zh, Bh = {
  input: gh,
  default: vh,
  output: ph
}, Lh = {
  default: Oh,
  straight: Th,
  step: Ah,
  smoothstep: ya,
  simplebezier: Rh
};
function Vh(e, t, n) {
  const o = ce(() => (b) => t.value.get(b)), i = ce(() => (b) => n.value.get(b)), r = ce(() => {
    const b = {
      ...Lh,
      ...e.edgeTypes
    }, S = Object.keys(b);
    for (const _ of e.edges)
      _.type && !S.includes(_.type) && (b[_.type] = _.type);
    return b;
  }), s = ce(() => {
    const b = {
      ...Bh,
      ...e.nodeTypes
    }, S = Object.keys(b);
    for (const _ of e.nodes)
      _.type && !S.includes(_.type) && (b[_.type] = _.type);
    return b;
  }), a = ce(() => e.onlyRenderVisibleElements ? ea(
    e.nodes,
    {
      x: 0,
      y: 0,
      width: e.dimensions.width,
      height: e.dimensions.height
    },
    e.viewport,
    !0
  ) : e.nodes), l = ce(() => {
    if (e.onlyRenderVisibleElements) {
      const b = [];
      for (const S of e.edges) {
        const _ = t.value.get(S.source), P = t.value.get(S.target);
        zf({
          sourcePos: _.computedPosition || { x: 0, y: 0 },
          targetPos: P.computedPosition || { x: 0, y: 0 },
          sourceWidth: _.dimensions.width,
          sourceHeight: _.dimensions.height,
          targetWidth: P.dimensions.width,
          targetHeight: P.dimensions.height,
          width: e.dimensions.width,
          height: e.dimensions.height,
          viewport: e.viewport
        }) && b.push(S);
      }
      return b;
    }
    return e.edges;
  }), u = ce(() => [...a.value, ...l.value]), c = ce(() => {
    const b = [];
    for (const S of e.nodes)
      S.selected && b.push(S);
    return b;
  }), d = ce(() => {
    const b = [];
    for (const S of e.edges)
      S.selected && b.push(S);
    return b;
  }), h = ce(() => [
    ...c.value,
    ...d.value
  ]), v = ce(() => {
    const b = [];
    for (const S of e.nodes)
      S.dimensions.width && S.dimensions.height && S.handleBounds !== void 0 && b.push(S);
    return b;
  }), E = ce(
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
    getSelectedElements: h,
    getSelectedNodes: c,
    getSelectedEdges: d,
    getNodesInitialized: v,
    areNodesInitialized: E
  };
}
class Mt {
  constructor() {
    this.currentId = 0, this.flows = /* @__PURE__ */ new Map();
  }
  static getInstance() {
    var t;
    const n = (t = en()) == null ? void 0 : t.appContext.app, o = n?.config.globalProperties.$vueFlowStorage ?? Mt.instance;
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
    const o = ha(), i = hl(o), r = {};
    for (const [h, v] of Object.entries(i.hooks)) {
      const E = `on${h.charAt(0).toUpperCase() + h.slice(1)}`;
      r[E] = v.on;
    }
    const s = {};
    for (const [h, v] of Object.entries(i.hooks))
      s[h] = v.trigger;
    const a = ce(() => {
      const h = /* @__PURE__ */ new Map();
      for (const v of i.nodes)
        h.set(v.id, v);
      return h;
    }), l = ce(() => {
      const h = /* @__PURE__ */ new Map();
      for (const v of i.edges)
        h.set(v.id, v);
      return h;
    }), u = Vh(i, a, l), c = dh(i, a, l);
    c.setState({ ...i, ...n });
    const d = {
      ...r,
      ...u,
      ...c,
      ...Dl(i),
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
  const t = Mt.getInstance(), n = cs(), o = typeof e == "object", i = o ? e : { id: e }, r = i.id, s = r ?? n?.vueFlowId;
  let a;
  if (n) {
    const l = Vt(Rr, null);
    typeof l < "u" && l !== null && (!s || l.id === s) && (a = l);
  }
  if (a || s && (a = t.get(s)), !a || s && a.id !== s) {
    const l = r ?? t.getId(), u = t.create(l, i);
    a = u, (n ?? ds(!0)).run(() => {
      Ne(
        u.applyDefault,
        (d, h, v) => {
          const E = (S) => {
            u.applyNodeChanges(S);
          }, b = (S) => {
            u.applyEdgeChanges(S);
          };
          d ? (u.onNodesChange(E), u.onEdgesChange(b)) : (u.hooks.value.nodesChange.off(E), u.hooks.value.edgesChange.off(b)), v(() => {
            u.hooks.value.nodesChange.off(E), u.hooks.value.edgesChange.off(b);
          });
        },
        { immediate: !0 }
      ), pn(() => {
        if (a) {
          const d = t.get(a.id);
          d ? d.$destroy() : Tn(`No store instance found for id ${a.id} in storage.`);
        }
      });
    });
  } else
    o && a.setState(i);
  if (n && (Ot(Rr, a), n.vueFlowId = a.id), o) {
    const l = en();
    l?.type.name !== "VueFlow" && a.emits.error(new ze(Pe.USEVUEFLOW_OPTIONS));
  }
  return a;
}
function Hh(e) {
  const { emits: t, dimensions: n } = ke();
  let o;
  rt(() => {
    const i = () => {
      var r, s;
      if (!e.value || !(((s = (r = e.value).checkVisibility) == null ? void 0 : s.call(r)) ?? !0))
        return;
      const a = ko(e.value);
      (a.width === 0 || a.height === 0) && t.error(new ze(Pe.MISSING_VIEWPORT_DIMENSIONS)), n.value = { width: a.width || 500, height: a.height || 500 };
    };
    i(), window.addEventListener("resize", i), e.value && (o = new ResizeObserver(() => i()), o.observe(e.value)), Eo(() => {
      window.removeEventListener("resize", i), o && e.value && o.unobserve(e.value);
    });
  });
}
const Fh = {
  name: "UserSelection",
  compatConfig: { MODE: 3 }
}, Yh = /* @__PURE__ */ Se({
  ...Fh,
  props: {
    userSelectionRect: {}
  },
  setup(e) {
    return (t, n) => (L(), te("div", {
      class: "vue-flow__selection vue-flow__container",
      style: Re({
        width: `${t.userSelectionRect.width}px`,
        height: `${t.userSelectionRect.height}px`,
        transform: `translate(${t.userSelectionRect.x}px, ${t.userSelectionRect.y}px)`
      })
    }, null, 4));
  }
}), Uh = ["tabIndex"], Xh = {
  name: "NodesSelection",
  compatConfig: { MODE: 3 }
}, Gh = /* @__PURE__ */ Se({
  ...Xh,
  setup(e) {
    const { emits: t, viewport: n, getSelectedNodes: o, noPanClassName: i, disableKeyboardA11y: r, userSelectionActive: s } = ke(), a = fa(), l = be(null), u = ua({
      el: l,
      onStart(E) {
        t.selectionDragStart(E), t.nodeDragStart(E);
      },
      onDrag(E) {
        t.selectionDrag(E), t.nodeDrag(E);
      },
      onStop(E) {
        t.selectionDragStop(E), t.nodeDragStop(E);
      }
    });
    rt(() => {
      var E;
      r.value || (E = l.value) == null || E.focus({ preventScroll: !0 });
    });
    const c = ce(() => Vi(o.value)), d = ce(() => ({
      width: `${c.value.width}px`,
      height: `${c.value.height}px`,
      top: `${c.value.y}px`,
      left: `${c.value.x}px`
    }));
    function h(E) {
      t.selectionContextMenu({ event: E, nodes: o.value });
    }
    function v(E) {
      r.value || Xt[E.key] && (E.preventDefault(), a(
        {
          x: Xt[E.key].x,
          y: Xt[E.key].y
        },
        E.shiftKey
      ));
    }
    return (E, b) => !q(s) && c.value.width && c.value.height ? (L(), te("div", {
      key: 0,
      class: Be(["vue-flow__nodesselection vue-flow__container", q(i)]),
      style: Re({ transform: `translate(${q(n).x}px,${q(n).y}px) scale(${q(n).zoom})` })
    }, [
      Z("div", {
        ref_key: "el",
        ref: l,
        class: Be([{ dragging: q(u) }, "vue-flow__nodesselection-rect"]),
        style: Re(d.value),
        tabIndex: q(r) ? void 0 : -1,
        onContextmenu: h,
        onKeydown: v
      }, null, 46, Uh)
    ], 6)) : me("", !0);
  }
});
function Zh(e, t) {
  return {
    x: e.clientX - t.left,
    y: e.clientY - t.top
  };
}
const qh = {
  name: "Pane",
  compatConfig: { MODE: 3 }
}, Wh = /* @__PURE__ */ Se({
  ...qh,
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
      removeNodes: h,
      removeEdges: v,
      selectionMode: E,
      deleteKeyCode: b,
      multiSelectionKeyCode: S,
      multiSelectionActive: _,
      edgeLookup: P,
      nodeLookup: y,
      connectionLookup: x,
      defaultEdgeOptions: R,
      connectionStartHandle: Y,
      panOnDrag: V
    } = ke(), U = $t(null), ie = $t(/* @__PURE__ */ new Set()), H = $t(/* @__PURE__ */ new Set()), X = $t(null), k = Ee(() => l.value && (e.isSelecting || r.value)), oe = Ee(() => Y.value !== null);
    let f = !1, N = !1;
    const p = vn(b, { actInsideInputWithModifier: !1 }), I = vn(S);
    Ne(p, (G) => {
      G && (h(d.value), v(c.value), u.value = !1);
    }), Ne(I, (G) => {
      _.value = G;
    });
    function C(G, F) {
      return (ee) => {
        ee.target === F && G?.(ee);
      };
    }
    function O(G) {
      if (f || oe.value) {
        f = !1;
        return;
      }
      i.paneClick(G), s(), u.value = !1;
    }
    function T(G) {
      var F;
      if (Array.isArray(V.value) && ((F = V.value) != null && F.includes(2))) {
        G.preventDefault();
        return;
      }
      i.paneContextMenu(G);
    }
    function B(G) {
      i.paneScroll(G);
    }
    function W(G) {
      var F, ee, he;
      if (X.value = ((F = t.value) == null ? void 0 : F.getBoundingClientRect()) ?? null, !l.value || !e.isSelecting || G.button !== 0 || G.target !== U.value || !X.value)
        return;
      (he = (ee = G.target) == null ? void 0 : ee.setPointerCapture) == null || he.call(ee, G.pointerId);
      const { x: pe, y: de } = Zh(G, X.value);
      N = !0, f = !1, s(), a.value = {
        width: 0,
        height: 0,
        startX: pe,
        startY: de,
        x: pe,
        y: de
      }, i.selectionStart(G);
    }
    function j(G) {
      var F;
      if (!X.value || !a.value)
        return;
      f = !0;
      const { x: ee, y: he } = tt(G, X.value), { startX: pe = 0, startY: de = 0 } = a.value, _e = {
        startX: pe,
        startY: de,
        x: ee < pe ? ee : pe,
        y: he < de ? he : de,
        width: Math.abs(ee - pe),
        height: Math.abs(he - de)
      }, ue = ie.value, ve = H.value;
      ie.value = new Set(
        ea(n.value, _e, o.value, E.value === Li.Partial, !0).map(
          (g) => g.id
        )
      ), H.value = /* @__PURE__ */ new Set();
      const m = ((F = R.value) == null ? void 0 : F.selectable) ?? !0;
      for (const g of ie.value) {
        const w = x.value.get(g);
        if (w)
          for (const { edgeId: A } of w.values()) {
            const M = P.value.get(A);
            M && (M.selectable ?? m) && H.value.add(A);
          }
      }
      if (!zr(ue, ie.value)) {
        const g = _t(y.value, ie.value, !0);
        i.nodesChange(g);
      }
      if (!zr(ve, H.value)) {
        const g = _t(P.value, H.value);
        i.edgesChange(g);
      }
      a.value = _e, r.value = !0, u.value = !1;
    }
    function re(G) {
      var F;
      G.button !== 0 || !N || ((F = G.target) == null || F.releasePointerCapture(G.pointerId), !r.value && a.value && G.target === U.value && O(G), r.value = !1, a.value = null, u.value = ie.value.size > 0, i.selectionEnd(G), e.selectionKeyPressed && (f = !1), N = !1);
    }
    return (G, F) => (L(), te("div", {
      ref_key: "container",
      ref: U,
      class: Be(["vue-flow__pane vue-flow__container", { selection: G.isSelecting }]),
      onClick: F[0] || (F[0] = (ee) => k.value ? void 0 : C(O, U.value)(ee)),
      onContextmenu: F[1] || (F[1] = (ee) => C(T, U.value)(ee)),
      onWheelPassive: F[2] || (F[2] = (ee) => C(B, U.value)(ee)),
      onPointerenter: F[3] || (F[3] = (ee) => k.value ? void 0 : q(i).paneMouseEnter(ee)),
      onPointerdown: F[4] || (F[4] = (ee) => k.value ? W(ee) : q(i).paneMouseMove(ee)),
      onPointermove: F[5] || (F[5] = (ee) => k.value ? j(ee) : q(i).paneMouseMove(ee)),
      onPointerup: F[6] || (F[6] = (ee) => k.value ? re(ee) : void 0),
      onPointerleave: F[7] || (F[7] = (ee) => q(i).paneMouseLeave(ee))
    }, [
      Te(G.$slots, "default"),
      q(r) && q(a) ? (L(), De(Yh, {
        key: 0,
        "user-selection-rect": q(a)
      }, null, 8, ["user-selection-rect"])) : me("", !0),
      q(u) && q(d).length ? (L(), De(Gh, { key: 1 })) : me("", !0)
    ], 34));
  }
}), Kh = {
  name: "Transform",
  compatConfig: { MODE: 3 }
}, Qh = /* @__PURE__ */ Se({
  ...Kh,
  setup(e) {
    const { viewport: t, fitViewOnInit: n, fitViewOnInitDone: o } = ke(), i = ce(() => n.value ? !o.value : !1), r = ce(() => `translate(${t.value.x}px,${t.value.y}px) scale(${t.value.zoom})`);
    return (s, a) => (L(), te("div", {
      class: "vue-flow__transformationpane vue-flow__container",
      style: Re({ transform: r.value, opacity: i.value ? 0 : void 0 })
    }, [
      Te(s.$slots, "default")
    ], 4));
  }
}), Jh = {
  name: "Viewport",
  compatConfig: { MODE: 3 }
}, jh = /* @__PURE__ */ Se({
  ...Jh,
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
      zoomOnDoubleClick: h,
      zoomOnPinch: v,
      zoomOnScroll: E,
      preventScrolling: b,
      noWheelClassName: S,
      noPanClassName: _,
      emits: P,
      connectionStartHandle: y,
      userSelectionActive: x,
      paneDragging: R,
      d3Zoom: Y,
      d3Selection: V,
      d3ZoomHandler: U,
      viewport: ie,
      viewportRef: H,
      paneClickDistance: X
    } = ke();
    Hh(H);
    const k = $t(!1), oe = $t(!1);
    let f = null, N = !1, p = 0, I = {
      x: 0,
      y: 0,
      zoom: 0
    };
    const C = vn(a), O = vn(s), T = vn(r), B = Ee(
      () => (!O.value || O.value && s.value === !0) && (C.value || d.value)
    ), W = Ee(() => C.value || l.value), j = Ee(() => s.value === !0 && B.value !== !0), re = Ee(
      () => O.value && s.value !== !0 || x.value || j.value
    ), G = Ee(() => y.value !== null);
    rt(() => {
      if (!H.value) {
        Tn("Viewport element is missing");
        return;
      }
      const de = H.value, _e = de.getBoundingClientRect(), ue = gf().clickDistance(X.value).scaleExtent([t.value, n.value]).translateExtent(i.value), ve = qe(de).call(ue), m = ve.on("wheel.zoom"), g = Wt.translate(o.value.x ?? 0, o.value.y ?? 0).scale(Bt(o.value.zoom ?? 1, t.value, n.value)), w = [
        [0, 0],
        [_e.width, _e.height]
      ], A = ue.constrain()(g, w, i.value);
      ue.transform(ve, A), ue.wheelDelta(mi), Y.value = ue, V.value = ve, U.value = m, ie.value = { x: A.x, y: A.y, zoom: A.k }, ue.on("start", (M) => {
        var Q;
        if (!M.sourceEvent)
          return null;
        p = M.sourceEvent.button, k.value = !0;
        const J = he(M.transform);
        ((Q = M.sourceEvent) == null ? void 0 : Q.type) === "mousedown" && (R.value = !0), I = J, P.viewportChangeStart(J), P.moveStart({ event: M, flowTransform: J });
      }), ue.on("end", (M) => {
        if (!M.sourceEvent)
          return null;
        if (k.value = !1, R.value = !1, F(B.value, p ?? 0) && !N && P.paneContextMenu(M.sourceEvent), N = !1, ee(I, M.transform)) {
          const Q = he(M.transform);
          I = Q, P.viewportChangeEnd(Q), P.moveEnd({ event: M, flowTransform: Q });
        }
      }), ue.filter((M) => {
        var Q;
        const J = T.value || E.value, le = v.value && M.ctrlKey, se = M.button, fe = M.type === "wheel";
        if (se === 1 && M.type === "mousedown" && (pe(M, "vue-flow__node") || pe(M, "vue-flow__edge")))
          return !0;
        if (!B.value && !J && !W.value && !h.value && !v.value || x.value || G.value && !fe || !h.value && M.type === "dblclick" || pe(M, S.value) && fe || pe(M, _.value) && (!fe || W.value && fe && !T.value) || !v.value && M.ctrlKey && fe || !J && !W.value && !le && fe)
          return !1;
        if (!v && M.type === "touchstart" && ((Q = M.touches) == null ? void 0 : Q.length) > 1)
          return M.preventDefault(), !1;
        if (!B.value && (M.type === "mousedown" || M.type === "touchstart") || j.value && Array.isArray(d.value) && d.value.includes(0) && se === 0 || Array.isArray(d.value) && !d.value.includes(se) && (M.type === "mousedown" || M.type === "touchstart"))
          return !1;
        const ye = Array.isArray(d.value) && d.value.includes(se) || s.value === !0 && Array.isArray(d.value) && !d.value.includes(0) || !se || se <= 1;
        return (!M.ctrlKey || C.value || fe) && ye;
      }), Ne(
        [x, B],
        () => {
          x.value && !k.value ? ue.on("zoom", null) : x.value || ue.on("zoom", (M) => {
            ie.value = { x: M.transform.x, y: M.transform.y, zoom: M.transform.k };
            const Q = he(M.transform);
            N = F(B.value, p ?? 0), P.viewportChange(Q), P.move({ event: M, flowTransform: Q });
          });
        },
        { immediate: !0 }
      ), Ne(
        [x, W, u, T, v, b, S],
        () => {
          W.value && !T.value && !x.value ? ve.on(
            "wheel.zoom",
            (M) => {
              if (pe(M, S.value))
                return !1;
              const Q = T.value || E.value, J = v.value && M.ctrlKey;
              if (!(!b.value || W.value || Q || J))
                return !1;
              M.preventDefault(), M.stopImmediatePropagation();
              const se = ve.property("__zoom").k || 1, fe = En();
              if (!C.value && M.ctrlKey && v.value && fe) {
                const Bo = je(M), Lo = mi(M), Vo = se * 2 ** Lo;
                ue.scaleTo(ve, Vo, Bo, M);
                return;
              }
              const ye = M.deltaMode === 1 ? 20 : 1;
              let $e = u.value === hn.Vertical ? 0 : M.deltaX * ye, Ze = u.value === hn.Horizontal ? 0 : M.deltaY * ye;
              !fe && M.shiftKey && u.value !== hn.Vertical && !$e && Ze && ($e = Ze, Ze = 0), ue.translateBy(
                ve,
                -($e / se) * c.value,
                -(Ze / se) * c.value
              );
              const Le = he(ve.property("__zoom"));
              f && clearTimeout(f), oe.value ? (P.move({ event: M, flowTransform: Le }), P.viewportChange(Le), f = setTimeout(() => {
                P.moveEnd({ event: M, flowTransform: Le }), P.viewportChangeEnd(Le), oe.value = !1;
              }, 150)) : (oe.value = !0, P.moveStart({ event: M, flowTransform: Le }), P.viewportChangeStart(Le));
            },
            { passive: !1 }
          ) : typeof m < "u" && ve.on(
            "wheel.zoom",
            function(M, Q) {
              const J = !b.value && M.type === "wheel" && !M.ctrlKey, le = T.value || E.value, se = v.value && M.ctrlKey;
              if (!le && !l.value && !se && M.type === "wheel" || J || pe(M, S.value))
                return null;
              M.preventDefault(), m.call(this, M, Q);
            },
            { passive: !1 }
          );
        },
        { immediate: !0 }
      );
    });
    function F(de, _e) {
      return _e === 2 && Array.isArray(de) && de.includes(2);
    }
    function ee(de, _e) {
      return de.x !== _e.x && !Number.isNaN(_e.x) || de.y !== _e.y && !Number.isNaN(_e.y) || de.zoom !== _e.k && !Number.isNaN(_e.k);
    }
    function he(de) {
      return {
        x: de.x,
        y: de.y,
        zoom: de.k
      };
    }
    function pe(de, _e) {
      return de.target.closest(`.${_e}`);
    }
    return (de, _e) => (L(), te("div", {
      ref_key: "viewportRef",
      ref: H,
      class: "vue-flow__viewport vue-flow__container"
    }, [
      Oe(Wh, {
        "is-selecting": re.value,
        "selection-key-pressed": q(O),
        class: Be({
          connecting: G.value,
          dragging: q(R),
          draggable: q(d) === !0 || Array.isArray(q(d)) && q(d).includes(0)
        })
      }, {
        default: Ye(() => [
          Oe(Qh, null, {
            default: Ye(() => [
              Te(de.$slots, "default")
            ]),
            _: 3
          })
        ]),
        _: 3
      }, 8, ["is-selecting", "selection-key-pressed", "class"])
    ], 512));
  }
}), ev = ["id"], tv = ["id"], nv = ["id"], ov = {
  name: "A11yDescriptions",
  compatConfig: { MODE: 3 }
}, iv = /* @__PURE__ */ Se({
  ...ov,
  setup(e) {
    const { id: t, disableKeyboardA11y: n, ariaLiveMessage: o } = ke();
    return (i, r) => (L(), te(Ae, null, [
      Z("div", {
        id: `${q(Xs)}-${q(t)}`,
        style: { display: "none" }
      }, " Press enter or space to select a node. " + Me(q(n) ? "" : "You can then use the arrow keys to move the node around.") + " You can then use the arrow keys to move the node around, press delete to remove it and press escape to cancel. ", 9, ev),
      Z("div", {
        id: `${q(Gs)}-${q(t)}`,
        style: { display: "none" }
      }, " Press enter or space to select an edge. You can then press delete to remove it or press escape to cancel. ", 8, tv),
      q(n) ? me("", !0) : (L(), te("div", {
        key: 0,
        id: `${q($f)}-${q(t)}`,
        "aria-live": "assertive",
        "aria-atomic": "true",
        style: { position: "absolute", width: "1px", height: "1px", margin: "-1px", border: "0", padding: "0", overflow: "hidden", clip: "rect(0px, 0px, 0px, 0px)", "clip-path": "inset(100%)" }
      }, Me(q(o)), 9, nv))
    ], 64));
  }
});
function rv() {
  const e = ke();
  Ne(
    () => e.viewportHelper.value.viewportInitialized,
    (t) => {
      t && setTimeout(() => {
        e.emits.init(e), e.emits.paneReady(e);
      }, 1);
    }
  );
}
function sv(e, t, n) {
  return n === ae.Left ? e - t : n === ae.Right ? e + t : e;
}
function av(e, t, n) {
  return n === ae.Top ? e - t : n === ae.Bottom ? e + t : e;
}
const Yi = function({
  radius: e = 10,
  centerX: t = 0,
  centerY: n = 0,
  position: o = ae.Top,
  type: i
}) {
  return xe("circle", {
    class: `vue-flow__edgeupdater vue-flow__edgeupdater-${i}`,
    cx: sv(t, e, o),
    cy: av(n, e, o),
    r: e,
    stroke: "transparent",
    fill: "transparent"
  });
};
Yi.props = ["radius", "centerX", "centerY", "position", "type"];
Yi.compatConfig = { MODE: 3 };
const Fr = Yi, lv = Se({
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
      isValidConnection: h,
      multiSelectionActive: v,
      disableKeyboardA11y: E,
      elementsSelectable: b,
      edgesUpdatable: S,
      edgesFocusable: _,
      hooks: P
    } = ke(), y = ce(() => c(e.id)), { emit: x, on: R } = Jf(y.value, r), Y = Vt(To), V = en(), U = be(!1), ie = be(!1), H = be(""), X = be(null), k = be("source"), oe = be(null), f = Ee(
      () => typeof y.value.selectable > "u" ? b.value : y.value.selectable
    ), N = Ee(() => typeof y.value.updatable > "u" ? S.value : y.value.updatable), p = Ee(() => typeof y.value.focusable > "u" ? _.value : y.value.focusable);
    Ot(Wf, e.id), Ot(Kf, oe);
    const I = ce(() => y.value.class instanceof Function ? y.value.class(y.value) : y.value.class), C = ce(() => y.value.style instanceof Function ? y.value.style(y.value) : y.value.style), O = ce(() => {
      const g = y.value.type || "default", w = Y?.[`edge-${g}`];
      if (w)
        return w;
      let A = y.value.template ?? l.value[g];
      if (typeof A == "string" && V) {
        const M = Object.keys(V.appContext.components);
        M && M.includes(g) && (A = hs(g, !1));
      }
      return A && typeof A != "string" ? A : (r.error(new ze(Pe.EDGE_TYPE_MISSING, A)), !1);
    }), { handlePointerDown: T } = ca({
      nodeId: H,
      handleId: X,
      type: k,
      isValidConnection: h,
      edgeUpdaterType: k,
      onEdgeUpdate: j,
      onEdgeUpdateEnd: re
    });
    return () => {
      const g = d(y.value.source), w = d(y.value.target), A = "pathOptions" in y.value ? y.value.pathOptions : {};
      if (!g && !w)
        return r.error(new ze(Pe.EDGE_SOURCE_TARGET_MISSING, y.value.id, y.value.source, y.value.target)), null;
      if (!g)
        return r.error(new ze(Pe.EDGE_SOURCE_MISSING, y.value.id, y.value.source)), null;
      if (!w)
        return r.error(new ze(Pe.EDGE_TARGET_MISSING, y.value.id, y.value.target)), null;
      if (!y.value || y.value.hidden || g.hidden || w.hidden)
        return null;
      let M;
      o.value === Et.Strict ? M = g.handleBounds.source : M = [...g.handleBounds.source || [], ...g.handleBounds.target || []];
      const Q = Tr(M, y.value.sourceHandle);
      let J;
      o.value === Et.Strict ? J = w.handleBounds.target : J = [...w.handleBounds.target || [], ...w.handleBounds.source || []];
      const le = Tr(J, y.value.targetHandle), se = Q?.position || ae.Bottom, fe = le?.position || ae.Top, { x: ye, y: $e } = Kt(g, Q, se), { x: Ze, y: Le } = Kt(w, le, fe);
      return y.value.sourceX = ye, y.value.sourceY = $e, y.value.targetX = Ze, y.value.targetY = Le, xe(
        "g",
        {
          ref: oe,
          key: e.id,
          "data-id": e.id,
          class: [
            "vue-flow__edge",
            `vue-flow__edge-${O.value === !1 ? "default" : y.value.type || "default"}`,
            a.value,
            I.value,
            {
              updating: U.value,
              selected: y.value.selected,
              animated: y.value.animated,
              inactive: !f.value && !P.value.edgeClick.hasListeners()
            }
          ],
          tabIndex: p.value ? 0 : void 0,
          "aria-label": y.value.ariaLabel === null ? void 0 : y.value.ariaLabel ?? `Edge from ${y.value.source} to ${y.value.target}`,
          "aria-describedby": p.value ? `${Gs}-${t}` : void 0,
          "aria-roledescription": "edge",
          role: p.value ? "group" : "img",
          ...y.value.domAttributes,
          onClick: F,
          onContextmenu: ee,
          onDblclick: he,
          onMouseenter: pe,
          onMousemove: de,
          onMouseleave: _e,
          onKeyDown: p.value ? m : void 0
        },
        [
          ie.value ? null : xe(O.value === !1 ? l.value.default : O.value, {
            id: e.id,
            sourceNode: g,
            targetNode: w,
            source: y.value.source,
            target: y.value.target,
            type: y.value.type,
            updatable: N.value,
            selected: y.value.selected,
            animated: y.value.animated,
            label: y.value.label,
            labelStyle: y.value.labelStyle,
            labelShowBg: y.value.labelShowBg,
            labelBgStyle: y.value.labelBgStyle,
            labelBgPadding: y.value.labelBgPadding,
            labelBgBorderRadius: y.value.labelBgBorderRadius,
            data: y.value.data,
            events: { ...y.value.events, ...R },
            style: C.value,
            markerStart: `url('#${$n(y.value.markerStart, t)}')`,
            markerEnd: `url('#${$n(y.value.markerEnd, t)}')`,
            sourcePosition: se,
            targetPosition: fe,
            sourceX: ye,
            sourceY: $e,
            targetX: Ze,
            targetY: Le,
            sourceHandleId: y.value.sourceHandle,
            targetHandleId: y.value.targetHandle,
            interactionWidth: y.value.interactionWidth,
            ...A
          }),
          [
            N.value === "source" || N.value === !0 ? [
              xe(
                "g",
                {
                  onMousedown: ue,
                  onMouseenter: B,
                  onMouseout: W
                },
                xe(Fr, {
                  position: se,
                  centerX: ye,
                  centerY: $e,
                  radius: i.value,
                  type: "source",
                  "data-type": "source"
                })
              )
            ] : null,
            N.value === "target" || N.value === !0 ? [
              xe(
                "g",
                {
                  onMousedown: ve,
                  onMouseenter: B,
                  onMouseout: W
                },
                xe(Fr, {
                  position: fe,
                  centerX: Ze,
                  centerY: Le,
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
    function B() {
      U.value = !0;
    }
    function W() {
      U.value = !1;
    }
    function j(g, w) {
      x.update({ event: g, edge: y.value, connection: w });
    }
    function re(g) {
      x.updateEnd({ event: g, edge: y.value }), ie.value = !1;
    }
    function G(g, w) {
      g.button === 0 && (ie.value = !0, H.value = w ? y.value.target : y.value.source, X.value = (w ? y.value.targetHandle : y.value.sourceHandle) ?? null, k.value = w ? "target" : "source", x.updateStart({ event: g, edge: y.value }), T(g));
    }
    function F(g) {
      var w;
      const A = { event: g, edge: y.value };
      f.value && (s.value = !1, y.value.selected && v.value ? (u([y.value]), (w = oe.value) == null || w.blur()) : n([y.value])), x.click(A);
    }
    function ee(g) {
      x.contextMenu({ event: g, edge: y.value });
    }
    function he(g) {
      x.doubleClick({ event: g, edge: y.value });
    }
    function pe(g) {
      x.mouseEnter({ event: g, edge: y.value });
    }
    function de(g) {
      x.mouseMove({ event: g, edge: y.value });
    }
    function _e(g) {
      x.mouseLeave({ event: g, edge: y.value });
    }
    function ue(g) {
      G(g, !0);
    }
    function ve(g) {
      G(g, !1);
    }
    function m(g) {
      var w;
      !E.value && Zs.includes(g.key) && f.value && (g.key === "Escape" ? ((w = oe.value) == null || w.blur(), u([c(e.id)])) : n([c(e.id)]));
    }
  }
}), uv = lv, cv = Se({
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
    } = ke(), h = (e = Vt(To)) == null ? void 0 : e["connection-line"], v = ce(() => {
      var P;
      return d((P = o.value) == null ? void 0 : P.nodeId);
    }), E = ce(() => {
      var P;
      return d((P = i.value) == null ? void 0 : P.nodeId) ?? null;
    }), b = ce(() => ({
      x: (r.value.x - c.value.x) / c.value.zoom,
      y: (r.value.y - c.value.y) / c.value.zoom
    })), S = ce(
      () => l.value.markerStart ? `url(#${$n(l.value.markerStart, t)})` : ""
    ), _ = ce(
      () => l.value.markerEnd ? `url(#${$n(l.value.markerEnd, t)})` : ""
    );
    return () => {
      var P, y, x;
      if (!v.value || !o.value)
        return null;
      const R = o.value.id, Y = o.value.type, V = v.value.handleBounds;
      let U = V?.[Y] ?? [];
      if (n.value === Et.Loose) {
        const C = V?.[Y === "source" ? "target" : "source"] ?? [];
        U = [...U, ...C];
      }
      if (!U)
        return null;
      const ie = (R ? U.find((C) => C.id === R) : U[0]) ?? null, H = ie?.position ?? ae.Top, { x: X, y: k } = Kt(v.value, ie, H);
      let oe = null;
      E.value && (n.value === Et.Strict ? oe = ((P = E.value.handleBounds[Y === "source" ? "target" : "source"]) == null ? void 0 : P.find(
        (C) => {
          var O;
          return C.id === ((O = i.value) == null ? void 0 : O.id);
        }
      )) || null : oe = ((y = [...E.value.handleBounds.source ?? [], ...E.value.handleBounds.target ?? []]) == null ? void 0 : y.find(
        (C) => {
          var O;
          return C.id === ((O = i.value) == null ? void 0 : O.id);
        }
      )) || null);
      const f = ((x = i.value) == null ? void 0 : x.position) ?? (H ? yi[H] : null);
      if (!H || !f)
        return null;
      const N = s.value ?? l.value.type ?? Ct.Bezier;
      let p = "";
      const I = {
        sourceX: X,
        sourceY: k,
        sourcePosition: H,
        targetX: b.value.x,
        targetY: b.value.y,
        targetPosition: f
      };
      return N === Ct.Bezier ? [p] = ga(I) : N === Ct.Step ? [p] = wi({
        ...I,
        borderRadius: 0
      }) : N === Ct.SmoothStep ? [p] = wi(I) : N === Ct.SimpleBezier ? [p] = ma(I) : p = `M${X},${k} ${b.value.x},${b.value.y}`, xe(
        "svg",
        { class: "vue-flow__edges vue-flow__connectionline vue-flow__container" },
        xe(
          "g",
          { class: "vue-flow__connection" },
          h ? xe(h, {
            sourceX: X,
            sourceY: k,
            sourcePosition: H,
            targetX: b.value.x,
            targetY: b.value.y,
            targetPosition: f,
            sourceNode: v.value,
            sourceHandle: ie,
            targetNode: E.value,
            targetHandle: oe,
            markerEnd: _.value,
            markerStart: S.value,
            connectionStatus: u.value
          }) : xe("path", {
            d: p,
            class: [l.value.class, u.value, "vue-flow__connection-path"],
            style: {
              ...a.value,
              ...l.value.style
            },
            "marker-end": _.value,
            "marker-start": S.value
          })
        )
      );
    };
  }
}), dv = cv, fv = ["id", "markerWidth", "markerHeight", "markerUnits", "orient"], hv = {
  name: "MarkerType",
  compatConfig: { MODE: 3 }
}, vv = /* @__PURE__ */ Se({
  ...hv,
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
    return (t, n) => (L(), te("marker", {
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
      t.type === q(ho).ArrowClosed ? (L(), te("polyline", {
        key: 0,
        style: Re({
          stroke: t.color,
          fill: t.color,
          strokeWidth: t.strokeWidth
        }),
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        points: "-5,-4 0,0 -5,4 -5,-4"
      }, null, 4)) : me("", !0),
      t.type === q(ho).Arrow ? (L(), te("polyline", {
        key: 1,
        style: Re({
          stroke: t.color,
          strokeWidth: t.strokeWidth
        }),
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        fill: "none",
        points: "-5,-4 0,0 -5,4"
      }, null, 4)) : me("", !0)
    ], 8, fv));
  }
}), pv = {
  class: "vue-flow__marker vue-flow__container",
  "aria-hidden": "true"
}, gv = {
  name: "MarkerDefinitions",
  compatConfig: { MODE: 3 }
}, mv = /* @__PURE__ */ Se({
  ...gv,
  setup(e) {
    const { id: t, edges: n, connectionLineOptions: o, defaultMarkerColor: i } = ke(), r = ce(() => {
      const s = /* @__PURE__ */ new Set(), a = [], l = (u) => {
        if (u) {
          const c = $n(u, t);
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
    return (s, a) => (L(), te("svg", pv, [
      Z("defs", null, [
        (L(!0), te(Ae, null, nt(r.value, (l) => (L(), De(vv, {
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
}), yv = {
  name: "Edges",
  compatConfig: { MODE: 3 }
}, _v = /* @__PURE__ */ Se({
  ...yv,
  setup(e) {
    const { findNode: t, getEdges: n, elevateEdgesOnSelect: o } = ke();
    return (i, r) => (L(), te(Ae, null, [
      Oe(mv),
      (L(!0), te(Ae, null, nt(q(n), (s) => (L(), te("svg", {
        key: s.id,
        class: "vue-flow__edges vue-flow__container",
        style: Re({ zIndex: q(Rf)(s, q(t), q(o)) })
      }, [
        Oe(q(uv), {
          id: s.id
        }, null, 8, ["id"])
      ], 4))), 128)),
      Oe(q(dv))
    ], 64));
  }
}), wv = Se({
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
      nodeExtent: h,
      elevateNodesOnSelect: v,
      disableKeyboardA11y: E,
      ariaLiveMessage: b,
      snapToGrid: S,
      snapGrid: _,
      nodeDragThreshold: P,
      nodesDraggable: y,
      elementsSelectable: x,
      nodesConnectable: R,
      nodesFocusable: Y,
      hooks: V
    } = ke(), U = be(null);
    Ot(la, U), Ot(aa, e.id);
    const ie = Vt(To), H = en(), X = fa(), { node: k, parentNode: oe } = da(e.id), { emit: f, on: N } = nh(k, s), p = Ee(() => typeof k.draggable > "u" ? y.value : k.draggable), I = Ee(() => typeof k.selectable > "u" ? x.value : k.selectable), C = Ee(() => typeof k.connectable > "u" ? R.value : k.connectable), O = Ee(() => typeof k.focusable > "u" ? Y.value : k.focusable), T = ce(
      () => I.value || p.value || V.value.nodeClick.hasListeners() || V.value.nodeDoubleClick.hasListeners() || V.value.nodeMouseEnter.hasListeners() || V.value.nodeMouseMove.hasListeners() || V.value.nodeMouseLeave.hasListeners()
    ), B = Ee(() => !!k.dimensions.width && !!k.dimensions.height), W = ce(() => {
      const w = k.type || "default", A = ie?.[`node-${w}`];
      if (A)
        return A;
      let M = k.template || d.value[w];
      if (typeof M == "string" && H) {
        const Q = Object.keys(H.appContext.components);
        Q && Q.includes(w) && (M = hs(w, !1));
      }
      return M && typeof M != "string" ? M : (s.error(new ze(Pe.NODE_TYPE_MISSING, M)), !1);
    }), j = ua({
      id: e.id,
      el: U,
      disabled: () => !p.value,
      selectable: I,
      dragHandle: () => k.dragHandle,
      onStart(w) {
        f.dragStart(w);
      },
      onDrag(w) {
        f.drag(w);
      },
      onStop(w) {
        f.dragStop(w);
      },
      onClick(w) {
        m(w);
      }
    }), re = ce(() => k.class instanceof Function ? k.class(k) : k.class), G = ce(() => {
      const w = (k.style instanceof Function ? k.style(k) : k.style) || {}, A = k.width instanceof Function ? k.width(k) : k.width, M = k.height instanceof Function ? k.height(k) : k.height;
      return !w.width && A && (w.width = typeof A == "string" ? A : `${A}px`), !w.height && M && (w.height = typeof M == "string" ? M : `${M}px`), w;
    }), F = Ee(() => Number(k.zIndex ?? G.value.zIndex ?? 0));
    return c((w) => {
      (w.includes(e.id) || !w.length) && he();
    }), rt(() => {
      Ne(
        () => k.hidden,
        (w = !1, A, M) => {
          !w && U.value && (e.resizeObserver.observe(U.value), M(() => {
            U.value && e.resizeObserver.unobserve(U.value);
          }));
        },
        { immediate: !0, flush: "post" }
      );
    }), Ne([() => k.type, () => k.sourcePosition, () => k.targetPosition], () => {
      Ue(() => {
        u([{ id: e.id, nodeElement: U.value, forceUpdate: !0 }]);
      });
    }), Ne(
      [
        () => k.position.x,
        () => k.position.y,
        () => {
          var w;
          return (w = oe.value) == null ? void 0 : w.computedPosition.x;
        },
        () => {
          var w;
          return (w = oe.value) == null ? void 0 : w.computedPosition.y;
        },
        () => {
          var w;
          return (w = oe.value) == null ? void 0 : w.computedPosition.z;
        },
        F,
        () => k.selected,
        () => k.dimensions.height,
        () => k.dimensions.width,
        () => {
          var w;
          return (w = oe.value) == null ? void 0 : w.dimensions.height;
        },
        () => {
          var w;
          return (w = oe.value) == null ? void 0 : w.dimensions.width;
        }
      ],
      ([w, A, M, Q, J, le]) => {
        const se = {
          x: w,
          y: A,
          z: le + (v.value && k.selected ? 1e3 : 0)
        };
        typeof M < "u" && typeof Q < "u" ? k.computedPosition = Df({ x: M, y: Q, z: J }, se) : k.computedPosition = se;
      },
      { flush: "post", immediate: !0 }
    ), Ne([() => k.extent, h], ([w, A], [M, Q]) => {
      (w !== M || A !== Q) && ee();
    }), k.extent === "parent" || typeof k.extent == "object" && "range" in k.extent && k.extent.range === "parent" ? ai(() => B).toBe(!0).then(ee) : ee(), () => k.hidden ? null : xe(
      "div",
      {
        ref: U,
        "data-id": k.id,
        class: [
          "vue-flow__node",
          `vue-flow__node-${W.value === !1 ? "default" : k.type || "default"}`,
          {
            [n.value]: p.value,
            dragging: j?.value,
            draggable: p.value,
            selected: k.selected,
            selectable: I.value,
            parent: k.isParent
          },
          re.value
        ],
        style: {
          visibility: B.value ? "visible" : "hidden",
          zIndex: k.computedPosition.z ?? F.value,
          transform: `translate(${k.computedPosition.x}px,${k.computedPosition.y}px)`,
          pointerEvents: T.value ? "all" : "none",
          ...G.value
        },
        tabIndex: O.value ? 0 : void 0,
        role: O.value ? "group" : void 0,
        "aria-describedby": E.value ? void 0 : `${Xs}-${t}`,
        "aria-label": k.ariaLabel,
        "aria-roledescription": "node",
        ...k.domAttributes,
        onMouseenter: pe,
        onMousemove: de,
        onMouseleave: _e,
        onContextmenu: ue,
        onClick: m,
        onDblclick: ve,
        onKeydown: g
      },
      [
        xe(W.value === !1 ? d.value.default : W.value, {
          id: k.id,
          type: k.type,
          data: k.data,
          events: { ...k.events, ...N },
          selected: k.selected,
          resizing: k.resizing,
          dragging: j.value,
          connectable: C.value,
          position: k.computedPosition,
          dimensions: k.dimensions,
          isValidTargetPos: k.isValidTargetPos,
          isValidSourcePos: k.isValidSourcePos,
          parent: k.parentNode,
          parentNodeId: k.parentNode,
          zIndex: k.computedPosition.z ?? F.value,
          targetPosition: k.targetPosition,
          sourcePosition: k.sourcePosition,
          label: k.label,
          dragHandle: k.dragHandle,
          onUpdateNodeInternals: he
        })
      ]
    );
    function ee() {
      const w = k.computedPosition, { computedPosition: A, position: M } = Hi(
        k,
        S.value ? Mo(w, _.value) : w,
        s.error,
        h.value,
        oe.value
      );
      (k.computedPosition.x !== A.x || k.computedPosition.y !== A.y) && (k.computedPosition = { ...k.computedPosition, ...A }), (k.position.x !== M.x || k.position.y !== M.y) && (k.position = M);
    }
    function he() {
      U.value && u([{ id: e.id, nodeElement: U.value, forceUpdate: !0 }]);
    }
    function pe(w) {
      j?.value || f.mouseEnter({ event: w, node: k });
    }
    function de(w) {
      j?.value || f.mouseMove({ event: w, node: k });
    }
    function _e(w) {
      j?.value || f.mouseLeave({ event: w, node: k });
    }
    function ue(w) {
      return f.contextMenu({ event: w, node: k });
    }
    function ve(w) {
      return f.doubleClick({ event: w, node: k });
    }
    function m(w) {
      I.value && (!o.value || !p.value || P.value > 0) && _i(
        k,
        r.value,
        l,
        a,
        i,
        !1,
        U.value
      ), f.click({ event: w, node: k });
    }
    function g(w) {
      if (!(gi(w) || E.value))
        if (Zs.includes(w.key) && I.value) {
          const A = w.key === "Escape";
          _i(
            k,
            r.value,
            l,
            a,
            i,
            A,
            U.value
          );
        } else p.value && k.selected && Xt[w.key] && (w.preventDefault(), b.value = `Moved selected node ${w.key.replace("Arrow", "").toLowerCase()}. New position, x: ${~~k.position.x}, y: ${~~k.position.y}`, X(
          {
            x: Xt[w.key].x,
            y: Xt[w.key].y
          },
          w.shiftKey
        ));
    }
  }
}), bv = wv;
function $v(e = { includeHiddenNodes: !1 }) {
  const { nodes: t } = ke();
  return ce(() => {
    if (t.value.length === 0)
      return !1;
    for (const n of t.value)
      if ((e.includeHiddenNodes || !n.hidden) && (n?.handleBounds === void 0 || n.dimensions.width === 0 || n.dimensions.height === 0))
        return !1;
    return !0;
  });
}
const Ev = { class: "vue-flow__nodes vue-flow__container" }, xv = {
  name: "Nodes",
  compatConfig: { MODE: 3 }
}, Sv = /* @__PURE__ */ Se({
  ...xv,
  setup(e) {
    const { getNodes: t, updateNodeDimensions: n, emits: o } = ke(), i = $v(), r = be();
    return Ne(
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
    }), Eo(() => {
      var s;
      return (s = r.value) == null ? void 0 : s.disconnect();
    }), (s, a) => (L(), te("div", Ev, [
      r.value ? (L(!0), te(Ae, { key: 0 }, nt(q(t), (l, u, c, d) => {
        const h = [l.id];
        if (d && d.key === l.id && pl(d, h))
          return d;
        const v = (L(), De(q(bv), {
          id: l.id,
          key: l.id,
          "resize-observer": r.value
        }, null, 8, ["id", "resize-observer"]));
        return v.memo = h, v;
      }, a, 0), 128)) : me("", !0)
    ]));
  }
});
function Nv() {
  const { emits: e } = ke();
  rt(() => {
    if (sa()) {
      const t = document.querySelector(".vue-flow__pane");
      t && window.getComputedStyle(t).zIndex !== "1" && e.error(new ze(Pe.MISSING_STYLES));
    }
  });
}
const Cv = /* @__PURE__ */ Z("div", { class: "vue-flow__edge-labels" }, null, -1), kv = {
  name: "VueFlow",
  compatConfig: { MODE: 3 }
}, Mv = /* @__PURE__ */ Se({
  ...kv,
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
    const o = e, i = fs(), r = Uo(o, "modelValue", n), s = Uo(o, "nodes", n), a = Uo(o, "edges", n), l = ke(o), u = sh({ modelValue: r, nodes: s, edges: a }, o, l);
    return lh(n, l.hooks), rv(), Nv(), Ot(To, i), fl(u), t(l), (c, d) => (L(), te("div", {
      ref: q(l).vueFlowRef,
      class: "vue-flow"
    }, [
      Oe(jh, null, {
        default: Ye(() => [
          Oe(_v),
          Cv,
          Oe(Sv),
          Te(c.$slots, "zoom-pane")
        ]),
        _: 3
      }),
      Te(c.$slots, "default"),
      Oe(iv)
    ], 512));
  }
}), Tv = {
  name: "Panel",
  compatConfig: { MODE: 3 }
}, _a = /* @__PURE__ */ Se({
  ...Tv,
  props: {
    position: {}
  },
  setup(e) {
    const t = e, { userSelectionActive: n } = ke(), o = ce(() => `${t.position}`.split("-"));
    return (i, r) => (L(), te("div", {
      class: Be(["vue-flow__panel", o.value]),
      style: Re({ pointerEvents: q(n) ? "none" : "all" })
    }, [
      Te(i.$slots, "default")
    ], 6));
  }
});
var ft = /* @__PURE__ */ ((e) => (e.Lines = "lines", e.Dots = "dots", e))(ft || {});
const wa = function({ dimensions: e, size: t, color: n }) {
  return xe("path", {
    stroke: n,
    "stroke-width": t,
    d: `M${e[0] / 2} 0 V${e[1]} M0 ${e[1] / 2} H${e[0]}`
  });
}, ba = function({ radius: e, color: t }) {
  return xe("circle", { cx: e, cy: e, r: e, fill: t });
};
ft.Lines + "", ft.Dots + "";
const Dv = {
  [ft.Dots]: "#81818a",
  [ft.Lines]: "#eee"
}, Iv = ["id", "x", "y", "width", "height", "patternTransform"], Av = {
  key: 2,
  height: "100",
  width: "100"
}, Pv = ["fill"], Ov = ["x", "y", "fill"], zv = {
  name: "Background",
  compatConfig: { MODE: 3 }
}, Rv = /* @__PURE__ */ Se({
  ...zv,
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
    const { id: t, viewport: n } = ke(), o = ce(() => {
      const s = n.value.zoom, [a, l] = Array.isArray(e.gap) ? e.gap : [e.gap, e.gap], u = [a * s || 1, l * s || 1], c = e.size * s, [d, h] = Array.isArray(e.offset) ? e.offset : [e.offset, e.offset], v = [d * s || 1 + u[0] / 2, h * s || 1 + u[1] / 2];
      return {
        scaledGap: u,
        offset: v,
        size: c
      };
    }), i = Ee(() => `pattern-${t}${e.id ? `-${e.id}` : ""}`), r = Ee(() => e.color || e.patternColor || Dv[e.variant || ft.Dots]);
    return (s, a) => (L(), te("svg", {
      class: "vue-flow__background vue-flow__container",
      style: Re({
        height: `${s.height > 100 ? 100 : s.height}%`,
        width: `${s.width > 100 ? 100 : s.width}%`
      })
    }, [
      Te(s.$slots, "pattern-container", { id: i.value }, () => [
        Z("pattern", {
          id: i.value,
          x: q(n).x % o.value.scaledGap[0],
          y: q(n).y % o.value.scaledGap[1],
          width: o.value.scaledGap[0],
          height: o.value.scaledGap[1],
          patternTransform: `translate(-${o.value.offset[0]},-${o.value.offset[1]})`,
          patternUnits: "userSpaceOnUse"
        }, [
          Te(s.$slots, "pattern", {}, () => [
            s.variant === q(ft).Lines ? (L(), De(q(wa), {
              key: 0,
              size: s.lineWidth,
              color: r.value,
              dimensions: o.value.scaledGap
            }, null, 8, ["size", "color", "dimensions"])) : s.variant === q(ft).Dots ? (L(), De(q(ba), {
              key: 1,
              color: r.value,
              radius: o.value.size / 2
            }, null, 8, ["color", "radius"])) : me("", !0),
            s.bgColor ? (L(), te("svg", Av, [
              Z("rect", {
                width: "100%",
                height: "100%",
                fill: s.bgColor
              }, null, 8, Pv)
            ])) : me("", !0)
          ])
        ], 8, Iv)
      ]),
      Z("rect", {
        x: s.x,
        y: s.y,
        width: "100%",
        height: "100%",
        fill: `url(#${i.value})`
      }, null, 8, Ov),
      Te(s.$slots, "default", { id: i.value })
    ], 4));
  }
}), Bv = {
  name: "ControlButton",
  compatConfig: { MODE: 3 }
}, Lv = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [o, i] of t)
    n[o] = i;
  return n;
}, Vv = {
  type: "button",
  class: "vue-flow__controls-button"
};
function Hv(e, t, n, o, i, r) {
  return L(), te("button", Vv, [
    Te(e.$slots, "default")
  ]);
}
const Fn = /* @__PURE__ */ Lv(Bv, [["render", Hv]]), Fv = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 32"
}, Yv = /* @__PURE__ */ Z("path", { d: "M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z" }, null, -1), Uv = [
  Yv
];
function Xv(e, t) {
  return L(), te("svg", Fv, Uv);
}
const Gv = { render: Xv }, Zv = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 5"
}, qv = /* @__PURE__ */ Z("path", { d: "M0 0h32v4.2H0z" }, null, -1), Wv = [
  qv
];
function Kv(e, t) {
  return L(), te("svg", Zv, Wv);
}
const Qv = { render: Kv }, Jv = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 32 30"
}, jv = /* @__PURE__ */ Z("path", { d: "M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0 0 27.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94a.919.919 0 0 1-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z" }, null, -1), ep = [
  jv
];
function tp(e, t) {
  return L(), te("svg", Jv, ep);
}
const np = { render: tp }, op = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 25 32"
}, ip = /* @__PURE__ */ Z("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 0 0 0 13.714v15.238A3.056 3.056 0 0 0 3.048 32h18.285a3.056 3.056 0 0 0 3.048-3.048V13.714a3.056 3.056 0 0 0-3.048-3.047zM12.19 24.533a3.056 3.056 0 0 1-3.047-3.047 3.056 3.056 0 0 1 3.047-3.048 3.056 3.056 0 0 1 3.048 3.048 3.056 3.056 0 0 1-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z" }, null, -1), rp = [
  ip
];
function sp(e, t) {
  return L(), te("svg", op, rp);
}
const ap = { render: sp }, lp = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 25 32"
}, up = /* @__PURE__ */ Z("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 0 0 0 13.714v15.238A3.056 3.056 0 0 0 3.048 32h18.285a3.056 3.056 0 0 0 3.048-3.048V13.714a3.056 3.056 0 0 0-3.048-3.047zM12.19 24.533a3.056 3.056 0 0 1-3.047-3.047 3.056 3.056 0 0 1 3.047-3.048 3.056 3.056 0 0 1 3.048 3.048 3.056 3.056 0 0 1-3.048 3.047z" }, null, -1), cp = [
  up
];
function dp(e, t) {
  return L(), te("svg", lp, cp);
}
const fp = { render: dp }, hp = {
  name: "Controls",
  compatConfig: { MODE: 3 }
}, vp = /* @__PURE__ */ Se({
  ...hp,
  props: {
    showZoom: { type: Boolean, default: !0 },
    showFitView: { type: Boolean, default: !0 },
    showInteractive: { type: Boolean, default: !0 },
    fitViewParams: {},
    position: { default: () => Us.BottomLeft }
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
    } = ke(), h = Ee(() => n.value || o.value || i.value), v = Ee(() => u.value.zoom <= c.value), E = Ee(() => u.value.zoom >= d.value);
    function b() {
      s(), t("zoomIn");
    }
    function S() {
      a(), t("zoomOut");
    }
    function _() {
      l(e.fitViewParams), t("fitView");
    }
    function P() {
      r(!h.value), t("interactionChange", !h.value);
    }
    return (y, x) => (L(), De(q(_a), {
      class: "vue-flow__controls",
      position: y.position
    }, {
      default: Ye(() => [
        Te(y.$slots, "top"),
        y.showZoom ? (L(), te(Ae, { key: 0 }, [
          Te(y.$slots, "control-zoom-in", {}, () => [
            Oe(Fn, {
              class: "vue-flow__controls-zoomin",
              disabled: E.value,
              onClick: b
            }, {
              default: Ye(() => [
                Te(y.$slots, "icon-zoom-in", {}, () => [
                  (L(), De(Nt(q(Gv))))
                ])
              ]),
              _: 3
            }, 8, ["disabled"])
          ]),
          Te(y.$slots, "control-zoom-out", {}, () => [
            Oe(Fn, {
              class: "vue-flow__controls-zoomout",
              disabled: v.value,
              onClick: S
            }, {
              default: Ye(() => [
                Te(y.$slots, "icon-zoom-out", {}, () => [
                  (L(), De(Nt(q(Qv))))
                ])
              ]),
              _: 3
            }, 8, ["disabled"])
          ])
        ], 64)) : me("", !0),
        y.showFitView ? Te(y.$slots, "control-fit-view", { key: 1 }, () => [
          Oe(Fn, {
            class: "vue-flow__controls-fitview",
            onClick: _
          }, {
            default: Ye(() => [
              Te(y.$slots, "icon-fit-view", {}, () => [
                (L(), De(Nt(q(np))))
              ])
            ]),
            _: 3
          })
        ]) : me("", !0),
        y.showInteractive ? Te(y.$slots, "control-interactive", { key: 2 }, () => [
          y.showInteractive ? (L(), De(Fn, {
            key: 0,
            class: "vue-flow__controls-interactive",
            onClick: P
          }, {
            default: Ye(() => [
              h.value ? Te(y.$slots, "icon-unlock", { key: 0 }, () => [
                (L(), De(Nt(q(fp))))
              ]) : me("", !0),
              h.value ? me("", !0) : Te(y.$slots, "icon-lock", { key: 1 }, () => [
                (L(), De(Nt(q(ap))))
              ])
            ]),
            _: 3
          })) : me("", !0)
        ]) : me("", !0),
        Te(y.$slots, "default")
      ]),
      _: 3
    }, 8, ["position"]));
  }
});
var pp = { value: () => {
} };
function Ui() {
  for (var e = 0, t = arguments.length, n = {}, o; e < t; ++e) {
    if (!(o = arguments[e] + "") || o in n || /[\s.]/.test(o)) throw new Error("illegal type: " + o);
    n[o] = [];
  }
  return new eo(n);
}
function eo(e) {
  this._ = e;
}
function gp(e, t) {
  return e.trim().split(/^|\s+/).map(function(n) {
    var o = "", i = n.indexOf(".");
    if (i >= 0 && (o = n.slice(i + 1), n = n.slice(0, i)), n && !t.hasOwnProperty(n)) throw new Error("unknown type: " + n);
    return { type: n, name: o };
  });
}
eo.prototype = Ui.prototype = {
  constructor: eo,
  on: function(e, t) {
    var n = this._, o = gp(e + "", n), i, r = -1, s = o.length;
    if (arguments.length < 2) {
      for (; ++r < s; ) if ((i = (e = o[r]).type) && (i = mp(n[i], e.name))) return i;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++r < s; )
      if (i = (e = o[r]).type) n[i] = Yr(n[i], e.name, t);
      else if (t == null) for (i in n) n[i] = Yr(n[i], e.name, null);
    return this;
  },
  copy: function() {
    var e = {}, t = this._;
    for (var n in t) e[n] = t[n].slice();
    return new eo(e);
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
function mp(e, t) {
  for (var n = 0, o = e.length, i; n < o; ++n)
    if ((i = e[n]).name === t)
      return i.value;
}
function Yr(e, t, n) {
  for (var o = 0, i = e.length; o < i; ++o)
    if (e[o].name === t) {
      e[o] = pp, e = e.slice(0, o).concat(e.slice(o + 1));
      break;
    }
  return n != null && e.push({ name: t, value: n }), e;
}
var bi = "http://www.w3.org/1999/xhtml";
const Ur = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: bi,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function Oo(e) {
  var t = e += "", n = t.indexOf(":");
  return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), Ur.hasOwnProperty(t) ? { space: Ur[t], local: e } : e;
}
function yp(e) {
  return function() {
    var t = this.ownerDocument, n = this.namespaceURI;
    return n === bi && t.documentElement.namespaceURI === bi ? t.createElement(e) : t.createElementNS(n, e);
  };
}
function _p(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function $a(e) {
  var t = Oo(e);
  return (t.local ? _p : yp)(t);
}
function wp() {
}
function Xi(e) {
  return e == null ? wp : function() {
    return this.querySelector(e);
  };
}
function bp(e) {
  typeof e != "function" && (e = Xi(e));
  for (var t = this._groups, n = t.length, o = new Array(n), i = 0; i < n; ++i)
    for (var r = t[i], s = r.length, a = o[i] = new Array(s), l, u, c = 0; c < s; ++c)
      (l = r[c]) && (u = e.call(l, l.__data__, c, r)) && ("__data__" in l && (u.__data__ = l.__data__), a[c] = u);
  return new Ge(o, this._parents);
}
function $p(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function Ep() {
  return [];
}
function Ea(e) {
  return e == null ? Ep : function() {
    return this.querySelectorAll(e);
  };
}
function xp(e) {
  return function() {
    return $p(e.apply(this, arguments));
  };
}
function Sp(e) {
  typeof e == "function" ? e = xp(e) : e = Ea(e);
  for (var t = this._groups, n = t.length, o = [], i = [], r = 0; r < n; ++r)
    for (var s = t[r], a = s.length, l, u = 0; u < a; ++u)
      (l = s[u]) && (o.push(e.call(l, l.__data__, u, s)), i.push(l));
  return new Ge(o, i);
}
function xa(e) {
  return function() {
    return this.matches(e);
  };
}
function Sa(e) {
  return function(t) {
    return t.matches(e);
  };
}
var Np = Array.prototype.find;
function Cp(e) {
  return function() {
    return Np.call(this.children, e);
  };
}
function kp() {
  return this.firstElementChild;
}
function Mp(e) {
  return this.select(e == null ? kp : Cp(typeof e == "function" ? e : Sa(e)));
}
var Tp = Array.prototype.filter;
function Dp() {
  return Array.from(this.children);
}
function Ip(e) {
  return function() {
    return Tp.call(this.children, e);
  };
}
function Ap(e) {
  return this.selectAll(e == null ? Dp : Ip(typeof e == "function" ? e : Sa(e)));
}
function Pp(e) {
  typeof e != "function" && (e = xa(e));
  for (var t = this._groups, n = t.length, o = new Array(n), i = 0; i < n; ++i)
    for (var r = t[i], s = r.length, a = o[i] = [], l, u = 0; u < s; ++u)
      (l = r[u]) && e.call(l, l.__data__, u, r) && a.push(l);
  return new Ge(o, this._parents);
}
function Na(e) {
  return new Array(e.length);
}
function Op() {
  return new Ge(this._enter || this._groups.map(Na), this._parents);
}
function mo(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
mo.prototype = {
  constructor: mo,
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
function zp(e) {
  return function() {
    return e;
  };
}
function Rp(e, t, n, o, i, r) {
  for (var s = 0, a, l = t.length, u = r.length; s < u; ++s)
    (a = t[s]) ? (a.__data__ = r[s], o[s] = a) : n[s] = new mo(e, r[s]);
  for (; s < l; ++s)
    (a = t[s]) && (i[s] = a);
}
function Bp(e, t, n, o, i, r, s) {
  var a, l, u = /* @__PURE__ */ new Map(), c = t.length, d = r.length, h = new Array(c), v;
  for (a = 0; a < c; ++a)
    (l = t[a]) && (h[a] = v = s.call(l, l.__data__, a, t) + "", u.has(v) ? i[a] = l : u.set(v, l));
  for (a = 0; a < d; ++a)
    v = s.call(e, r[a], a, r) + "", (l = u.get(v)) ? (o[a] = l, l.__data__ = r[a], u.delete(v)) : n[a] = new mo(e, r[a]);
  for (a = 0; a < c; ++a)
    (l = t[a]) && u.get(h[a]) === l && (i[a] = l);
}
function Lp(e) {
  return e.__data__;
}
function Vp(e, t) {
  if (!arguments.length) return Array.from(this, Lp);
  var n = t ? Bp : Rp, o = this._parents, i = this._groups;
  typeof e != "function" && (e = zp(e));
  for (var r = i.length, s = new Array(r), a = new Array(r), l = new Array(r), u = 0; u < r; ++u) {
    var c = o[u], d = i[u], h = d.length, v = Hp(e.call(c, c && c.__data__, u, o)), E = v.length, b = a[u] = new Array(E), S = s[u] = new Array(E), _ = l[u] = new Array(h);
    n(c, d, b, S, _, v, t);
    for (var P = 0, y = 0, x, R; P < E; ++P)
      if (x = b[P]) {
        for (P >= y && (y = P + 1); !(R = S[y]) && ++y < E; ) ;
        x._next = R || null;
      }
  }
  return s = new Ge(s, o), s._enter = a, s._exit = l, s;
}
function Hp(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function Fp() {
  return new Ge(this._exit || this._groups.map(Na), this._parents);
}
function Yp(e, t, n) {
  var o = this.enter(), i = this, r = this.exit();
  return typeof e == "function" ? (o = e(o), o && (o = o.selection())) : o = o.append(e + ""), t != null && (i = t(i), i && (i = i.selection())), n == null ? r.remove() : n(r), o && i ? o.merge(i).order() : i;
}
function Up(e) {
  for (var t = e.selection ? e.selection() : e, n = this._groups, o = t._groups, i = n.length, r = o.length, s = Math.min(i, r), a = new Array(i), l = 0; l < s; ++l)
    for (var u = n[l], c = o[l], d = u.length, h = a[l] = new Array(d), v, E = 0; E < d; ++E)
      (v = u[E] || c[E]) && (h[E] = v);
  for (; l < i; ++l)
    a[l] = n[l];
  return new Ge(a, this._parents);
}
function Xp() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var o = e[t], i = o.length - 1, r = o[i], s; --i >= 0; )
      (s = o[i]) && (r && s.compareDocumentPosition(r) ^ 4 && r.parentNode.insertBefore(s, r), r = s);
  return this;
}
function Gp(e) {
  e || (e = Zp);
  function t(d, h) {
    return d && h ? e(d.__data__, h.__data__) : !d - !h;
  }
  for (var n = this._groups, o = n.length, i = new Array(o), r = 0; r < o; ++r) {
    for (var s = n[r], a = s.length, l = i[r] = new Array(a), u, c = 0; c < a; ++c)
      (u = s[c]) && (l[c] = u);
    l.sort(t);
  }
  return new Ge(i, this._parents).order();
}
function Zp(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function qp() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function Wp() {
  return Array.from(this);
}
function Kp() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var o = e[t], i = 0, r = o.length; i < r; ++i) {
      var s = o[i];
      if (s) return s;
    }
  return null;
}
function Qp() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function Jp() {
  return !this.node();
}
function jp(e) {
  for (var t = this._groups, n = 0, o = t.length; n < o; ++n)
    for (var i = t[n], r = 0, s = i.length, a; r < s; ++r)
      (a = i[r]) && e.call(a, a.__data__, r, i);
  return this;
}
function eg(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function tg(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function ng(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function og(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function ig(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function rg(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
  };
}
function sg(e, t) {
  var n = Oo(e);
  if (arguments.length < 2) {
    var o = this.node();
    return n.local ? o.getAttributeNS(n.space, n.local) : o.getAttribute(n);
  }
  return this.each((t == null ? n.local ? tg : eg : typeof t == "function" ? n.local ? rg : ig : n.local ? og : ng)(n, t));
}
function Ca(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function ag(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function lg(e, t, n) {
  return function() {
    this.style.setProperty(e, t, n);
  };
}
function ug(e, t, n) {
  return function() {
    var o = t.apply(this, arguments);
    o == null ? this.style.removeProperty(e) : this.style.setProperty(e, o, n);
  };
}
function cg(e, t, n) {
  return arguments.length > 1 ? this.each((t == null ? ag : typeof t == "function" ? ug : lg)(e, t, n ?? "")) : Jt(this.node(), e);
}
function Jt(e, t) {
  return e.style.getPropertyValue(t) || Ca(e).getComputedStyle(e, null).getPropertyValue(t);
}
function dg(e) {
  return function() {
    delete this[e];
  };
}
function fg(e, t) {
  return function() {
    this[e] = t;
  };
}
function hg(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : this[e] = n;
  };
}
function vg(e, t) {
  return arguments.length > 1 ? this.each((t == null ? dg : typeof t == "function" ? hg : fg)(e, t)) : this.node()[e];
}
function ka(e) {
  return e.trim().split(/^|\s+/);
}
function Gi(e) {
  return e.classList || new Ma(e);
}
function Ma(e) {
  this._node = e, this._names = ka(e.getAttribute("class") || "");
}
Ma.prototype = {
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
function Ta(e, t) {
  for (var n = Gi(e), o = -1, i = t.length; ++o < i; ) n.add(t[o]);
}
function Da(e, t) {
  for (var n = Gi(e), o = -1, i = t.length; ++o < i; ) n.remove(t[o]);
}
function pg(e) {
  return function() {
    Ta(this, e);
  };
}
function gg(e) {
  return function() {
    Da(this, e);
  };
}
function mg(e, t) {
  return function() {
    (t.apply(this, arguments) ? Ta : Da)(this, e);
  };
}
function yg(e, t) {
  var n = ka(e + "");
  if (arguments.length < 2) {
    for (var o = Gi(this.node()), i = -1, r = n.length; ++i < r; ) if (!o.contains(n[i])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? mg : t ? pg : gg)(n, t));
}
function _g() {
  this.textContent = "";
}
function wg(e) {
  return function() {
    this.textContent = e;
  };
}
function bg(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function $g(e) {
  return arguments.length ? this.each(e == null ? _g : (typeof e == "function" ? bg : wg)(e)) : this.node().textContent;
}
function Eg() {
  this.innerHTML = "";
}
function xg(e) {
  return function() {
    this.innerHTML = e;
  };
}
function Sg(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function Ng(e) {
  return arguments.length ? this.each(e == null ? Eg : (typeof e == "function" ? Sg : xg)(e)) : this.node().innerHTML;
}
function Cg() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function kg() {
  return this.each(Cg);
}
function Mg() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function Tg() {
  return this.each(Mg);
}
function Dg(e) {
  var t = typeof e == "function" ? e : $a(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function Ig() {
  return null;
}
function Ag(e, t) {
  var n = typeof e == "function" ? e : $a(e), o = t == null ? Ig : typeof t == "function" ? t : Xi(t);
  return this.select(function() {
    return this.insertBefore(n.apply(this, arguments), o.apply(this, arguments) || null);
  });
}
function Pg() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function Og() {
  return this.each(Pg);
}
function zg() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function Rg() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function Bg(e) {
  return this.select(e ? Rg : zg);
}
function Lg(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function Vg(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function Hg(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var n = "", o = t.indexOf(".");
    return o >= 0 && (n = t.slice(o + 1), t = t.slice(0, o)), { type: t, name: n };
  });
}
function Fg(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var n = 0, o = -1, i = t.length, r; n < i; ++n)
        r = t[n], (!e.type || r.type === e.type) && r.name === e.name ? this.removeEventListener(r.type, r.listener, r.options) : t[++o] = r;
      ++o ? t.length = o : delete this.__on;
    }
  };
}
function Yg(e, t, n) {
  return function() {
    var o = this.__on, i, r = Vg(t);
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
function Ug(e, t, n) {
  var o = Hg(e + ""), i, r = o.length, s;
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
  for (a = t ? Yg : Fg, i = 0; i < r; ++i) this.each(a(o[i], t, n));
  return this;
}
function Ia(e, t, n) {
  var o = Ca(e), i = o.CustomEvent;
  typeof i == "function" ? i = new i(t, n) : (i = o.document.createEvent("Event"), n ? (i.initEvent(t, n.bubbles, n.cancelable), i.detail = n.detail) : i.initEvent(t, !1, !1)), e.dispatchEvent(i);
}
function Xg(e, t) {
  return function() {
    return Ia(this, e, t);
  };
}
function Gg(e, t) {
  return function() {
    return Ia(this, e, t.apply(this, arguments));
  };
}
function Zg(e, t) {
  return this.each((typeof t == "function" ? Gg : Xg)(e, t));
}
function* qg() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var o = e[t], i = 0, r = o.length, s; i < r; ++i)
      (s = o[i]) && (yield s);
}
var Aa = [null];
function Ge(e, t) {
  this._groups = e, this._parents = t;
}
function Dn() {
  return new Ge([[document.documentElement]], Aa);
}
function Wg() {
  return this;
}
Ge.prototype = Dn.prototype = {
  constructor: Ge,
  select: bp,
  selectAll: Sp,
  selectChild: Mp,
  selectChildren: Ap,
  filter: Pp,
  data: Vp,
  enter: Op,
  exit: Fp,
  join: Yp,
  merge: Up,
  selection: Wg,
  order: Xp,
  sort: Gp,
  call: qp,
  nodes: Wp,
  node: Kp,
  size: Qp,
  empty: Jp,
  each: jp,
  attr: sg,
  style: cg,
  property: vg,
  classed: yg,
  text: $g,
  html: Ng,
  raise: kg,
  lower: Tg,
  append: Dg,
  insert: Ag,
  remove: Og,
  clone: Bg,
  datum: Lg,
  on: Ug,
  dispatch: Zg,
  [Symbol.iterator]: qg
};
function bt(e) {
  return typeof e == "string" ? new Ge([[document.querySelector(e)]], [document.documentElement]) : new Ge([[e]], Aa);
}
function Kg(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function yt(e, t) {
  if (e = Kg(e), t === void 0 && (t = e.currentTarget), t) {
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
const $i = { capture: !0, passive: !1 };
function Ei(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function Qg(e) {
  var t = e.document.documentElement, n = bt(e).on("dragstart.drag", Ei, $i);
  "onselectstart" in t ? n.on("selectstart.drag", Ei, $i) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function Jg(e, t) {
  var n = e.document.documentElement, o = bt(e).on("dragstart.drag", null);
  t && (o.on("click.drag", Ei, $i), setTimeout(function() {
    o.on("click.drag", null);
  }, 0)), "onselectstart" in n ? o.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
function Zi(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function Pa(e, t) {
  var n = Object.create(e.prototype);
  for (var o in t) n[o] = t[o];
  return n;
}
function In() {
}
var xn = 0.7, yo = 1 / xn, Gt = "\\s*([+-]?\\d+)\\s*", Sn = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", it = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", jg = /^#([0-9a-f]{3,8})$/, em = new RegExp(`^rgb\\(${Gt},${Gt},${Gt}\\)$`), tm = new RegExp(`^rgb\\(${it},${it},${it}\\)$`), nm = new RegExp(`^rgba\\(${Gt},${Gt},${Gt},${Sn}\\)$`), om = new RegExp(`^rgba\\(${it},${it},${it},${Sn}\\)$`), im = new RegExp(`^hsl\\(${Sn},${it},${it}\\)$`), rm = new RegExp(`^hsla\\(${Sn},${it},${it},${Sn}\\)$`), Xr = {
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
Zi(In, Nn, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: Gr,
  // Deprecated! Use color.formatHex.
  formatHex: Gr,
  formatHex8: sm,
  formatHsl: am,
  formatRgb: Zr,
  toString: Zr
});
function Gr() {
  return this.rgb().formatHex();
}
function sm() {
  return this.rgb().formatHex8();
}
function am() {
  return Oa(this).formatHsl();
}
function Zr() {
  return this.rgb().formatRgb();
}
function Nn(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = jg.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? qr(t) : n === 3 ? new Fe(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Yn(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Yn(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = em.exec(e)) ? new Fe(t[1], t[2], t[3], 1) : (t = tm.exec(e)) ? new Fe(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = nm.exec(e)) ? Yn(t[1], t[2], t[3], t[4]) : (t = om.exec(e)) ? Yn(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = im.exec(e)) ? Qr(t[1], t[2] / 100, t[3] / 100, 1) : (t = rm.exec(e)) ? Qr(t[1], t[2] / 100, t[3] / 100, t[4]) : Xr.hasOwnProperty(e) ? qr(Xr[e]) : e === "transparent" ? new Fe(NaN, NaN, NaN, 0) : null;
}
function qr(e) {
  return new Fe(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Yn(e, t, n, o) {
  return o <= 0 && (e = t = n = NaN), new Fe(e, t, n, o);
}
function lm(e) {
  return e instanceof In || (e = Nn(e)), e ? (e = e.rgb(), new Fe(e.r, e.g, e.b, e.opacity)) : new Fe();
}
function xi(e, t, n, o) {
  return arguments.length === 1 ? lm(e) : new Fe(e, t, n, o ?? 1);
}
function Fe(e, t, n, o) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +o;
}
Zi(Fe, xi, Pa(In, {
  brighter(e) {
    return e = e == null ? yo : Math.pow(yo, e), new Fe(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? xn : Math.pow(xn, e), new Fe(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new Fe(Pt(this.r), Pt(this.g), Pt(this.b), _o(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: Wr,
  // Deprecated! Use color.formatHex.
  formatHex: Wr,
  formatHex8: um,
  formatRgb: Kr,
  toString: Kr
}));
function Wr() {
  return `#${Dt(this.r)}${Dt(this.g)}${Dt(this.b)}`;
}
function um() {
  return `#${Dt(this.r)}${Dt(this.g)}${Dt(this.b)}${Dt((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function Kr() {
  const e = _o(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${Pt(this.r)}, ${Pt(this.g)}, ${Pt(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function _o(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function Pt(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function Dt(e) {
  return e = Pt(e), (e < 16 ? "0" : "") + e.toString(16);
}
function Qr(e, t, n, o) {
  return o <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new Ke(e, t, n, o);
}
function Oa(e) {
  if (e instanceof Ke) return new Ke(e.h, e.s, e.l, e.opacity);
  if (e instanceof In || (e = Nn(e)), !e) return new Ke();
  if (e instanceof Ke) return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, o = e.b / 255, i = Math.min(t, n, o), r = Math.max(t, n, o), s = NaN, a = r - i, l = (r + i) / 2;
  return a ? (t === r ? s = (n - o) / a + (n < o) * 6 : n === r ? s = (o - t) / a + 2 : s = (t - n) / a + 4, a /= l < 0.5 ? r + i : 2 - r - i, s *= 60) : a = l > 0 && l < 1 ? 0 : s, new Ke(s, a, l, e.opacity);
}
function cm(e, t, n, o) {
  return arguments.length === 1 ? Oa(e) : new Ke(e, t, n, o ?? 1);
}
function Ke(e, t, n, o) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +o;
}
Zi(Ke, cm, Pa(In, {
  brighter(e) {
    return e = e == null ? yo : Math.pow(yo, e), new Ke(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? xn : Math.pow(xn, e), new Ke(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, o = n + (n < 0.5 ? n : 1 - n) * t, i = 2 * n - o;
    return new Fe(
      ti(e >= 240 ? e - 240 : e + 120, i, o),
      ti(e, i, o),
      ti(e < 120 ? e + 240 : e - 120, i, o),
      this.opacity
    );
  },
  clamp() {
    return new Ke(Jr(this.h), Un(this.s), Un(this.l), _o(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = _o(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${Jr(this.h)}, ${Un(this.s) * 100}%, ${Un(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function Jr(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function Un(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function ti(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const za = (e) => () => e;
function dm(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function fm(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(o) {
    return Math.pow(e + o * t, n);
  };
}
function hm(e) {
  return (e = +e) == 1 ? Ra : function(t, n) {
    return n - t ? fm(t, n, e) : za(isNaN(t) ? n : t);
  };
}
function Ra(e, t) {
  var n = t - e;
  return n ? dm(e, n) : za(isNaN(e) ? t : e);
}
const jr = (function e(t) {
  var n = hm(t);
  function o(i, r) {
    var s = n((i = xi(i)).r, (r = xi(r)).r), a = n(i.g, r.g), l = n(i.b, r.b), u = Ra(i.opacity, r.opacity);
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
var Si = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, ni = new RegExp(Si.source, "g");
function vm(e) {
  return function() {
    return e;
  };
}
function pm(e) {
  return function(t) {
    return e(t) + "";
  };
}
function gm(e, t) {
  var n = Si.lastIndex = ni.lastIndex = 0, o, i, r, s = -1, a = [], l = [];
  for (e = e + "", t = t + ""; (o = Si.exec(e)) && (i = ni.exec(t)); )
    (r = i.index) > n && (r = t.slice(n, r), a[s] ? a[s] += r : a[++s] = r), (o = o[0]) === (i = i[0]) ? a[s] ? a[s] += i : a[++s] = i : (a[++s] = null, l.push({ i: s, x: wt(o, i) })), n = ni.lastIndex;
  return n < t.length && (r = t.slice(n), a[s] ? a[s] += r : a[++s] = r), a.length < 2 ? l[0] ? pm(l[0].x) : vm(t) : (t = l.length, function(u) {
    for (var c = 0, d; c < t; ++c) a[(d = l[c]).i] = d.x(u);
    return a.join("");
  });
}
var es = 180 / Math.PI, Ni = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function Ba(e, t, n, o, i, r) {
  var s, a, l;
  return (s = Math.sqrt(e * e + t * t)) && (e /= s, t /= s), (l = e * n + t * o) && (n -= e * l, o -= t * l), (a = Math.sqrt(n * n + o * o)) && (n /= a, o /= a, l /= a), e * o < t * n && (e = -e, t = -t, l = -l, s = -s), {
    translateX: i,
    translateY: r,
    rotate: Math.atan2(t, e) * es,
    skewX: Math.atan(l) * es,
    scaleX: s,
    scaleY: a
  };
}
var Xn;
function mm(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? Ni : Ba(t.a, t.b, t.c, t.d, t.e, t.f);
}
function ym(e) {
  return e == null || (Xn || (Xn = document.createElementNS("http://www.w3.org/2000/svg", "g")), Xn.setAttribute("transform", e), !(e = Xn.transform.baseVal.consolidate())) ? Ni : (e = e.matrix, Ba(e.a, e.b, e.c, e.d, e.e, e.f));
}
function La(e, t, n, o) {
  function i(u) {
    return u.length ? u.pop() + " " : "";
  }
  function r(u, c, d, h, v, E) {
    if (u !== d || c !== h) {
      var b = v.push("translate(", null, t, null, n);
      E.push({ i: b - 4, x: wt(u, d) }, { i: b - 2, x: wt(c, h) });
    } else (d || h) && v.push("translate(" + d + t + h + n);
  }
  function s(u, c, d, h) {
    u !== c ? (u - c > 180 ? c += 360 : c - u > 180 && (u += 360), h.push({ i: d.push(i(d) + "rotate(", null, o) - 2, x: wt(u, c) })) : c && d.push(i(d) + "rotate(" + c + o);
  }
  function a(u, c, d, h) {
    u !== c ? h.push({ i: d.push(i(d) + "skewX(", null, o) - 2, x: wt(u, c) }) : c && d.push(i(d) + "skewX(" + c + o);
  }
  function l(u, c, d, h, v, E) {
    if (u !== d || c !== h) {
      var b = v.push(i(v) + "scale(", null, ",", null, ")");
      E.push({ i: b - 4, x: wt(u, d) }, { i: b - 2, x: wt(c, h) });
    } else (d !== 1 || h !== 1) && v.push(i(v) + "scale(" + d + "," + h + ")");
  }
  return function(u, c) {
    var d = [], h = [];
    return u = e(u), c = e(c), r(u.translateX, u.translateY, c.translateX, c.translateY, d, h), s(u.rotate, c.rotate, d, h), a(u.skewX, c.skewX, d, h), l(u.scaleX, u.scaleY, c.scaleX, c.scaleY, d, h), u = c = null, function(v) {
      for (var E = -1, b = h.length, S; ++E < b; ) d[(S = h[E]).i] = S.x(v);
      return d.join("");
    };
  };
}
var _m = La(mm, "px, ", "px)", "deg)"), wm = La(ym, ", ", ")", ")"), bm = 1e-12;
function ts(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function $m(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function Em(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
const xm = (function e(t, n, o) {
  function i(r, s) {
    var a = r[0], l = r[1], u = r[2], c = s[0], d = s[1], h = s[2], v = c - a, E = d - l, b = v * v + E * E, S, _;
    if (b < bm)
      _ = Math.log(h / u) / t, S = function(V) {
        return [
          a + V * v,
          l + V * E,
          u * Math.exp(t * V * _)
        ];
      };
    else {
      var P = Math.sqrt(b), y = (h * h - u * u + o * b) / (2 * u * n * P), x = (h * h - u * u - o * b) / (2 * h * n * P), R = Math.log(Math.sqrt(y * y + 1) - y), Y = Math.log(Math.sqrt(x * x + 1) - x);
      _ = (Y - R) / t, S = function(V) {
        var U = V * _, ie = ts(R), H = u / (n * P) * (ie * Em(t * U + R) - $m(R));
        return [
          a + H * v,
          l + H * E,
          u * ie / ts(t * U + R)
        ];
      };
    }
    return S.duration = _ * 1e3 * t / Math.SQRT2, S;
  }
  return i.rho = function(r) {
    var s = Math.max(1e-3, +r), a = s * s, l = a * a;
    return e(s, a, l);
  }, i;
})(Math.SQRT2, 2, 4);
var jt = 0, un = 0, on = 0, Va = 1e3, wo, cn, bo = 0, Lt = 0, zo = 0, Cn = typeof performance == "object" && performance.now ? performance : Date, Ha = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function qi() {
  return Lt || (Ha(Sm), Lt = Cn.now() + zo);
}
function Sm() {
  Lt = 0;
}
function $o() {
  this._call = this._time = this._next = null;
}
$o.prototype = Fa.prototype = {
  constructor: $o,
  restart: function(e, t, n) {
    if (typeof e != "function") throw new TypeError("callback is not a function");
    n = (n == null ? qi() : +n) + (t == null ? 0 : +t), !this._next && cn !== this && (cn ? cn._next = this : wo = this, cn = this), this._call = e, this._time = n, Ci();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, Ci());
  }
};
function Fa(e, t, n) {
  var o = new $o();
  return o.restart(e, t, n), o;
}
function Nm() {
  qi(), ++jt;
  for (var e = wo, t; e; )
    (t = Lt - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --jt;
}
function ns() {
  Lt = (bo = Cn.now()) + zo, jt = un = 0;
  try {
    Nm();
  } finally {
    jt = 0, km(), Lt = 0;
  }
}
function Cm() {
  var e = Cn.now(), t = e - bo;
  t > Va && (zo -= t, bo = e);
}
function km() {
  for (var e, t = wo, n, o = 1 / 0; t; )
    t._call ? (o > t._time && (o = t._time), e = t, t = t._next) : (n = t._next, t._next = null, t = e ? e._next = n : wo = n);
  cn = e, Ci(o);
}
function Ci(e) {
  if (!jt) {
    un && (un = clearTimeout(un));
    var t = e - Lt;
    t > 24 ? (e < 1 / 0 && (un = setTimeout(ns, e - Cn.now() - zo)), on && (on = clearInterval(on))) : (on || (bo = Cn.now(), on = setInterval(Cm, Va)), jt = 1, Ha(ns));
  }
}
function os(e, t, n) {
  var o = new $o();
  return t = t == null ? 0 : +t, o.restart((i) => {
    o.stop(), e(i + t);
  }, t, n), o;
}
var Mm = Ui("start", "end", "cancel", "interrupt"), Tm = [], Ya = 0, is = 1, ki = 2, to = 3, rs = 4, Mi = 5, no = 6;
function Ro(e, t, n, o, i, r) {
  var s = e.__transition;
  if (!s) e.__transition = {};
  else if (n in s) return;
  Dm(e, n, {
    name: t,
    index: o,
    // For context during callback.
    group: i,
    // For context during callback.
    on: Mm,
    tween: Tm,
    time: r.time,
    delay: r.delay,
    duration: r.duration,
    ease: r.ease,
    timer: null,
    state: Ya
  });
}
function Wi(e, t) {
  var n = Je(e, t);
  if (n.state > Ya) throw new Error("too late; already scheduled");
  return n;
}
function at(e, t) {
  var n = Je(e, t);
  if (n.state > to) throw new Error("too late; already running");
  return n;
}
function Je(e, t) {
  var n = e.__transition;
  if (!n || !(n = n[t])) throw new Error("transition not found");
  return n;
}
function Dm(e, t, n) {
  var o = e.__transition, i;
  o[t] = n, n.timer = Fa(r, 0, n.time);
  function r(u) {
    n.state = is, n.timer.restart(s, n.delay, n.time), n.delay <= u && s(u - n.delay);
  }
  function s(u) {
    var c, d, h, v;
    if (n.state !== is) return l();
    for (c in o)
      if (v = o[c], v.name === n.name) {
        if (v.state === to) return os(s);
        v.state === rs ? (v.state = no, v.timer.stop(), v.on.call("interrupt", e, e.__data__, v.index, v.group), delete o[c]) : +c < t && (v.state = no, v.timer.stop(), v.on.call("cancel", e, e.__data__, v.index, v.group), delete o[c]);
      }
    if (os(function() {
      n.state === to && (n.state = rs, n.timer.restart(a, n.delay, n.time), a(u));
    }), n.state = ki, n.on.call("start", e, e.__data__, n.index, n.group), n.state === ki) {
      for (n.state = to, i = new Array(h = n.tween.length), c = 0, d = -1; c < h; ++c)
        (v = n.tween[c].value.call(e, e.__data__, n.index, n.group)) && (i[++d] = v);
      i.length = d + 1;
    }
  }
  function a(u) {
    for (var c = u < n.duration ? n.ease.call(null, u / n.duration) : (n.timer.restart(l), n.state = Mi, 1), d = -1, h = i.length; ++d < h; )
      i[d].call(e, c);
    n.state === Mi && (n.on.call("end", e, e.__data__, n.index, n.group), l());
  }
  function l() {
    n.state = no, n.timer.stop(), delete o[t];
    for (var u in o) return;
    delete e.__transition;
  }
}
function oo(e, t) {
  var n = e.__transition, o, i, r = !0, s;
  if (n) {
    t = t == null ? null : t + "";
    for (s in n) {
      if ((o = n[s]).name !== t) {
        r = !1;
        continue;
      }
      i = o.state > ki && o.state < Mi, o.state = no, o.timer.stop(), o.on.call(i ? "interrupt" : "cancel", e, e.__data__, o.index, o.group), delete n[s];
    }
    r && delete e.__transition;
  }
}
function Im(e) {
  return this.each(function() {
    oo(this, e);
  });
}
function Am(e, t) {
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
function Pm(e, t, n) {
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
function Om(e, t) {
  var n = this._id;
  if (e += "", arguments.length < 2) {
    for (var o = Je(this.node(), n).tween, i = 0, r = o.length, s; i < r; ++i)
      if ((s = o[i]).name === e)
        return s.value;
    return null;
  }
  return this.each((t == null ? Am : Pm)(n, e, t));
}
function Ki(e, t, n) {
  var o = e._id;
  return e.each(function() {
    var i = at(this, o);
    (i.value || (i.value = {}))[t] = n.apply(this, arguments);
  }), function(i) {
    return Je(i, o).value[t];
  };
}
function Ua(e, t) {
  var n;
  return (typeof t == "number" ? wt : t instanceof Nn ? jr : (n = Nn(t)) ? (t = n, jr) : gm)(e, t);
}
function zm(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function Rm(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function Bm(e, t, n) {
  var o, i = n + "", r;
  return function() {
    var s = this.getAttribute(e);
    return s === i ? null : s === o ? r : r = t(o = s, n);
  };
}
function Lm(e, t, n) {
  var o, i = n + "", r;
  return function() {
    var s = this.getAttributeNS(e.space, e.local);
    return s === i ? null : s === o ? r : r = t(o = s, n);
  };
}
function Vm(e, t, n) {
  var o, i, r;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttribute(e) : (s = this.getAttribute(e), l = a + "", s === l ? null : s === o && l === i ? r : (i = l, r = t(o = s, a)));
  };
}
function Hm(e, t, n) {
  var o, i, r;
  return function() {
    var s, a = n(this), l;
    return a == null ? void this.removeAttributeNS(e.space, e.local) : (s = this.getAttributeNS(e.space, e.local), l = a + "", s === l ? null : s === o && l === i ? r : (i = l, r = t(o = s, a)));
  };
}
function Fm(e, t) {
  var n = Oo(e), o = n === "transform" ? wm : Ua;
  return this.attrTween(e, typeof t == "function" ? (n.local ? Hm : Vm)(n, o, Ki(this, "attr." + e, t)) : t == null ? (n.local ? Rm : zm)(n) : (n.local ? Lm : Bm)(n, o, t));
}
function Ym(e, t) {
  return function(n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function Um(e, t) {
  return function(n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function Xm(e, t) {
  var n, o;
  function i() {
    var r = t.apply(this, arguments);
    return r !== o && (n = (o = r) && Um(e, r)), n;
  }
  return i._value = t, i;
}
function Gm(e, t) {
  var n, o;
  function i() {
    var r = t.apply(this, arguments);
    return r !== o && (n = (o = r) && Ym(e, r)), n;
  }
  return i._value = t, i;
}
function Zm(e, t) {
  var n = "attr." + e;
  if (arguments.length < 2) return (n = this.tween(n)) && n._value;
  if (t == null) return this.tween(n, null);
  if (typeof t != "function") throw new Error();
  var o = Oo(e);
  return this.tween(n, (o.local ? Xm : Gm)(o, t));
}
function qm(e, t) {
  return function() {
    Wi(this, e).delay = +t.apply(this, arguments);
  };
}
function Wm(e, t) {
  return t = +t, function() {
    Wi(this, e).delay = t;
  };
}
function Km(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? qm : Wm)(t, e)) : Je(this.node(), t).delay;
}
function Qm(e, t) {
  return function() {
    at(this, e).duration = +t.apply(this, arguments);
  };
}
function Jm(e, t) {
  return t = +t, function() {
    at(this, e).duration = t;
  };
}
function jm(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? Qm : Jm)(t, e)) : Je(this.node(), t).duration;
}
function ey(e, t) {
  if (typeof t != "function") throw new Error();
  return function() {
    at(this, e).ease = t;
  };
}
function ty(e) {
  var t = this._id;
  return arguments.length ? this.each(ey(t, e)) : Je(this.node(), t).ease;
}
function ny(e, t) {
  return function() {
    var n = t.apply(this, arguments);
    if (typeof n != "function") throw new Error();
    at(this, e).ease = n;
  };
}
function oy(e) {
  if (typeof e != "function") throw new Error();
  return this.each(ny(this._id, e));
}
function iy(e) {
  typeof e != "function" && (e = xa(e));
  for (var t = this._groups, n = t.length, o = new Array(n), i = 0; i < n; ++i)
    for (var r = t[i], s = r.length, a = o[i] = [], l, u = 0; u < s; ++u)
      (l = r[u]) && e.call(l, l.__data__, u, r) && a.push(l);
  return new pt(o, this._parents, this._name, this._id);
}
function ry(e) {
  if (e._id !== this._id) throw new Error();
  for (var t = this._groups, n = e._groups, o = t.length, i = n.length, r = Math.min(o, i), s = new Array(o), a = 0; a < r; ++a)
    for (var l = t[a], u = n[a], c = l.length, d = s[a] = new Array(c), h, v = 0; v < c; ++v)
      (h = l[v] || u[v]) && (d[v] = h);
  for (; a < o; ++a)
    s[a] = t[a];
  return new pt(s, this._parents, this._name, this._id);
}
function sy(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var n = t.indexOf(".");
    return n >= 0 && (t = t.slice(0, n)), !t || t === "start";
  });
}
function ay(e, t, n) {
  var o, i, r = sy(t) ? Wi : at;
  return function() {
    var s = r(this, e), a = s.on;
    a !== o && (i = (o = a).copy()).on(t, n), s.on = i;
  };
}
function ly(e, t) {
  var n = this._id;
  return arguments.length < 2 ? Je(this.node(), n).on.on(e) : this.each(ay(n, e, t));
}
function uy(e) {
  return function() {
    var t = this.parentNode;
    for (var n in this.__transition) if (+n !== e) return;
    t && t.removeChild(this);
  };
}
function cy() {
  return this.on("end.remove", uy(this._id));
}
function dy(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Xi(e));
  for (var o = this._groups, i = o.length, r = new Array(i), s = 0; s < i; ++s)
    for (var a = o[s], l = a.length, u = r[s] = new Array(l), c, d, h = 0; h < l; ++h)
      (c = a[h]) && (d = e.call(c, c.__data__, h, a)) && ("__data__" in c && (d.__data__ = c.__data__), u[h] = d, Ro(u[h], t, n, h, u, Je(c, n)));
  return new pt(r, this._parents, t, n);
}
function fy(e) {
  var t = this._name, n = this._id;
  typeof e != "function" && (e = Ea(e));
  for (var o = this._groups, i = o.length, r = [], s = [], a = 0; a < i; ++a)
    for (var l = o[a], u = l.length, c, d = 0; d < u; ++d)
      if (c = l[d]) {
        for (var h = e.call(c, c.__data__, d, l), v, E = Je(c, n), b = 0, S = h.length; b < S; ++b)
          (v = h[b]) && Ro(v, t, n, b, h, E);
        r.push(h), s.push(c);
      }
  return new pt(r, s, t, n);
}
var hy = Dn.prototype.constructor;
function vy() {
  return new hy(this._groups, this._parents);
}
function py(e, t) {
  var n, o, i;
  return function() {
    var r = Jt(this, e), s = (this.style.removeProperty(e), Jt(this, e));
    return r === s ? null : r === n && s === o ? i : i = t(n = r, o = s);
  };
}
function Xa(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function gy(e, t, n) {
  var o, i = n + "", r;
  return function() {
    var s = Jt(this, e);
    return s === i ? null : s === o ? r : r = t(o = s, n);
  };
}
function my(e, t, n) {
  var o, i, r;
  return function() {
    var s = Jt(this, e), a = n(this), l = a + "";
    return a == null && (l = a = (this.style.removeProperty(e), Jt(this, e))), s === l ? null : s === o && l === i ? r : (i = l, r = t(o = s, a));
  };
}
function yy(e, t) {
  var n, o, i, r = "style." + t, s = "end." + r, a;
  return function() {
    var l = at(this, e), u = l.on, c = l.value[r] == null ? a || (a = Xa(t)) : void 0;
    (u !== n || i !== c) && (o = (n = u).copy()).on(s, i = c), l.on = o;
  };
}
function _y(e, t, n) {
  var o = (e += "") == "transform" ? _m : Ua;
  return t == null ? this.styleTween(e, py(e, o)).on("end.style." + e, Xa(e)) : typeof t == "function" ? this.styleTween(e, my(e, o, Ki(this, "style." + e, t))).each(yy(this._id, e)) : this.styleTween(e, gy(e, o, t), n).on("end.style." + e, null);
}
function wy(e, t, n) {
  return function(o) {
    this.style.setProperty(e, t.call(this, o), n);
  };
}
function by(e, t, n) {
  var o, i;
  function r() {
    var s = t.apply(this, arguments);
    return s !== i && (o = (i = s) && wy(e, s, n)), o;
  }
  return r._value = t, r;
}
function $y(e, t, n) {
  var o = "style." + (e += "");
  if (arguments.length < 2) return (o = this.tween(o)) && o._value;
  if (t == null) return this.tween(o, null);
  if (typeof t != "function") throw new Error();
  return this.tween(o, by(e, t, n ?? ""));
}
function Ey(e) {
  return function() {
    this.textContent = e;
  };
}
function xy(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function Sy(e) {
  return this.tween("text", typeof e == "function" ? xy(Ki(this, "text", e)) : Ey(e == null ? "" : e + ""));
}
function Ny(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function Cy(e) {
  var t, n;
  function o() {
    var i = e.apply(this, arguments);
    return i !== n && (t = (n = i) && Ny(i)), t;
  }
  return o._value = e, o;
}
function ky(e) {
  var t = "text";
  if (arguments.length < 1) return (t = this.tween(t)) && t._value;
  if (e == null) return this.tween(t, null);
  if (typeof e != "function") throw new Error();
  return this.tween(t, Cy(e));
}
function My() {
  for (var e = this._name, t = this._id, n = Ga(), o = this._groups, i = o.length, r = 0; r < i; ++r)
    for (var s = o[r], a = s.length, l, u = 0; u < a; ++u)
      if (l = s[u]) {
        var c = Je(l, t);
        Ro(l, e, n, u, s, {
          time: c.time + c.delay + c.duration,
          delay: 0,
          duration: c.duration,
          ease: c.ease
        });
      }
  return new pt(o, this._parents, e, n);
}
function Ty() {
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
var Dy = 0;
function pt(e, t, n, o) {
  this._groups = e, this._parents = t, this._name = n, this._id = o;
}
function Ga() {
  return ++Dy;
}
var ut = Dn.prototype;
pt.prototype = {
  constructor: pt,
  select: dy,
  selectAll: fy,
  selectChild: ut.selectChild,
  selectChildren: ut.selectChildren,
  filter: iy,
  merge: ry,
  selection: vy,
  transition: My,
  call: ut.call,
  nodes: ut.nodes,
  node: ut.node,
  size: ut.size,
  empty: ut.empty,
  each: ut.each,
  on: ly,
  attr: Fm,
  attrTween: Zm,
  style: _y,
  styleTween: $y,
  text: Sy,
  textTween: ky,
  remove: cy,
  tween: Om,
  delay: Km,
  duration: jm,
  ease: ty,
  easeVarying: oy,
  end: Ty,
  [Symbol.iterator]: ut[Symbol.iterator]
};
function Iy(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var Ay = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: Iy
};
function Py(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return n;
}
function Oy(e) {
  var t, n;
  e instanceof pt ? (t = e._id, e = e._name) : (t = Ga(), (n = Ay).time = qi(), e = e == null ? null : e + "");
  for (var o = this._groups, i = o.length, r = 0; r < i; ++r)
    for (var s = o[r], a = s.length, l, u = 0; u < a; ++u)
      (l = s[u]) && Ro(l, e, t, u, s, n || Py(l, t));
  return new pt(o, this._parents, e, t);
}
Dn.prototype.interrupt = Im;
Dn.prototype.transition = Oy;
const Gn = (e) => () => e;
function zy(e, {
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
var Qi = new ht(1, 0, 0);
ht.prototype;
function oi(e) {
  e.stopImmediatePropagation();
}
function rn(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function Ry(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function By() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function ss() {
  return this.__zoom || Qi;
}
function Ly(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function Vy() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function Hy(e, t, n) {
  var o = e.invertX(t[0][0]) - n[0][0], i = e.invertX(t[1][0]) - n[1][0], r = e.invertY(t[0][1]) - n[0][1], s = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    i > o ? (o + i) / 2 : Math.min(0, o) || Math.max(0, i),
    s > r ? (r + s) / 2 : Math.min(0, r) || Math.max(0, s)
  );
}
function Fy() {
  var e = Ry, t = By, n = Hy, o = Ly, i = Vy, r = [0, 1 / 0], s = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], a = 250, l = xm, u = Ui("start", "zoom", "end"), c, d, h, v = 500, E = 150, b = 0, S = 10;
  function _(f) {
    f.property("__zoom", ss).on("wheel.zoom", U, { passive: !1 }).on("mousedown.zoom", ie).on("dblclick.zoom", H).filter(i).on("touchstart.zoom", X).on("touchmove.zoom", k).on("touchend.zoom touchcancel.zoom", oe).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  _.transform = function(f, N, p, I) {
    var C = f.selection ? f.selection() : f;
    C.property("__zoom", ss), f !== C ? R(f, N, p, I) : C.interrupt().each(function() {
      Y(this, arguments).event(I).start().zoom(null, typeof N == "function" ? N.apply(this, arguments) : N).end();
    });
  }, _.scaleBy = function(f, N, p, I) {
    _.scaleTo(f, function() {
      var C = this.__zoom.k, O = typeof N == "function" ? N.apply(this, arguments) : N;
      return C * O;
    }, p, I);
  }, _.scaleTo = function(f, N, p, I) {
    _.transform(f, function() {
      var C = t.apply(this, arguments), O = this.__zoom, T = p == null ? x(C) : typeof p == "function" ? p.apply(this, arguments) : p, B = O.invert(T), W = typeof N == "function" ? N.apply(this, arguments) : N;
      return n(y(P(O, W), T, B), C, s);
    }, p, I);
  }, _.translateBy = function(f, N, p, I) {
    _.transform(f, function() {
      return n(this.__zoom.translate(
        typeof N == "function" ? N.apply(this, arguments) : N,
        typeof p == "function" ? p.apply(this, arguments) : p
      ), t.apply(this, arguments), s);
    }, null, I);
  }, _.translateTo = function(f, N, p, I, C) {
    _.transform(f, function() {
      var O = t.apply(this, arguments), T = this.__zoom, B = I == null ? x(O) : typeof I == "function" ? I.apply(this, arguments) : I;
      return n(Qi.translate(B[0], B[1]).scale(T.k).translate(
        typeof N == "function" ? -N.apply(this, arguments) : -N,
        typeof p == "function" ? -p.apply(this, arguments) : -p
      ), O, s);
    }, I, C);
  };
  function P(f, N) {
    return N = Math.max(r[0], Math.min(r[1], N)), N === f.k ? f : new ht(N, f.x, f.y);
  }
  function y(f, N, p) {
    var I = N[0] - p[0] * f.k, C = N[1] - p[1] * f.k;
    return I === f.x && C === f.y ? f : new ht(f.k, I, C);
  }
  function x(f) {
    return [(+f[0][0] + +f[1][0]) / 2, (+f[0][1] + +f[1][1]) / 2];
  }
  function R(f, N, p, I) {
    f.on("start.zoom", function() {
      Y(this, arguments).event(I).start();
    }).on("interrupt.zoom end.zoom", function() {
      Y(this, arguments).event(I).end();
    }).tween("zoom", function() {
      var C = this, O = arguments, T = Y(C, O).event(I), B = t.apply(C, O), W = p == null ? x(B) : typeof p == "function" ? p.apply(C, O) : p, j = Math.max(B[1][0] - B[0][0], B[1][1] - B[0][1]), re = C.__zoom, G = typeof N == "function" ? N.apply(C, O) : N, F = l(re.invert(W).concat(j / re.k), G.invert(W).concat(j / G.k));
      return function(ee) {
        if (ee === 1) ee = G;
        else {
          var he = F(ee), pe = j / he[2];
          ee = new ht(pe, W[0] - he[0] * pe, W[1] - he[1] * pe);
        }
        T.zoom(null, ee);
      };
    });
  }
  function Y(f, N, p) {
    return !p && f.__zooming || new V(f, N);
  }
  function V(f, N) {
    this.that = f, this.args = N, this.active = 0, this.sourceEvent = null, this.extent = t.apply(f, N), this.taps = 0;
  }
  V.prototype = {
    event: function(f) {
      return f && (this.sourceEvent = f), this;
    },
    start: function() {
      return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
    },
    zoom: function(f, N) {
      return this.mouse && f !== "mouse" && (this.mouse[1] = N.invert(this.mouse[0])), this.touch0 && f !== "touch" && (this.touch0[1] = N.invert(this.touch0[0])), this.touch1 && f !== "touch" && (this.touch1[1] = N.invert(this.touch1[0])), this.that.__zoom = N, this.emit("zoom"), this;
    },
    end: function() {
      return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
    },
    emit: function(f) {
      var N = bt(this.that).datum();
      u.call(
        f,
        this.that,
        new zy(f, {
          sourceEvent: this.sourceEvent,
          target: _,
          transform: this.that.__zoom,
          dispatch: u
        }),
        N
      );
    }
  };
  function U(f, ...N) {
    if (!e.apply(this, arguments)) return;
    var p = Y(this, N).event(f), I = this.__zoom, C = Math.max(r[0], Math.min(r[1], I.k * Math.pow(2, o.apply(this, arguments)))), O = yt(f);
    if (p.wheel)
      (p.mouse[0][0] !== O[0] || p.mouse[0][1] !== O[1]) && (p.mouse[1] = I.invert(p.mouse[0] = O)), clearTimeout(p.wheel);
    else {
      if (I.k === C) return;
      p.mouse = [O, I.invert(O)], oo(this), p.start();
    }
    rn(f), p.wheel = setTimeout(T, E), p.zoom("mouse", n(y(P(I, C), p.mouse[0], p.mouse[1]), p.extent, s));
    function T() {
      p.wheel = null, p.end();
    }
  }
  function ie(f, ...N) {
    if (h || !e.apply(this, arguments)) return;
    var p = f.currentTarget, I = Y(this, N, !0).event(f), C = bt(f.view).on("mousemove.zoom", W, !0).on("mouseup.zoom", j, !0), O = yt(f, p), T = f.clientX, B = f.clientY;
    Qg(f.view), oi(f), I.mouse = [O, this.__zoom.invert(O)], oo(this), I.start();
    function W(re) {
      if (rn(re), !I.moved) {
        var G = re.clientX - T, F = re.clientY - B;
        I.moved = G * G + F * F > b;
      }
      I.event(re).zoom("mouse", n(y(I.that.__zoom, I.mouse[0] = yt(re, p), I.mouse[1]), I.extent, s));
    }
    function j(re) {
      C.on("mousemove.zoom mouseup.zoom", null), Jg(re.view, I.moved), rn(re), I.event(re).end();
    }
  }
  function H(f, ...N) {
    if (e.apply(this, arguments)) {
      var p = this.__zoom, I = yt(f.changedTouches ? f.changedTouches[0] : f, this), C = p.invert(I), O = p.k * (f.shiftKey ? 0.5 : 2), T = n(y(P(p, O), I, C), t.apply(this, N), s);
      rn(f), a > 0 ? bt(this).transition().duration(a).call(R, T, I, f) : bt(this).call(_.transform, T, I, f);
    }
  }
  function X(f, ...N) {
    if (e.apply(this, arguments)) {
      var p = f.touches, I = p.length, C = Y(this, N, f.changedTouches.length === I).event(f), O, T, B, W;
      for (oi(f), T = 0; T < I; ++T)
        B = p[T], W = yt(B, this), W = [W, this.__zoom.invert(W), B.identifier], C.touch0 ? !C.touch1 && C.touch0[2] !== W[2] && (C.touch1 = W, C.taps = 0) : (C.touch0 = W, O = !0, C.taps = 1 + !!c);
      c && (c = clearTimeout(c)), O && (C.taps < 2 && (d = W[0], c = setTimeout(function() {
        c = null;
      }, v)), oo(this), C.start());
    }
  }
  function k(f, ...N) {
    if (this.__zooming) {
      var p = Y(this, N).event(f), I = f.changedTouches, C = I.length, O, T, B, W;
      for (rn(f), O = 0; O < C; ++O)
        T = I[O], B = yt(T, this), p.touch0 && p.touch0[2] === T.identifier ? p.touch0[0] = B : p.touch1 && p.touch1[2] === T.identifier && (p.touch1[0] = B);
      if (T = p.that.__zoom, p.touch1) {
        var j = p.touch0[0], re = p.touch0[1], G = p.touch1[0], F = p.touch1[1], ee = (ee = G[0] - j[0]) * ee + (ee = G[1] - j[1]) * ee, he = (he = F[0] - re[0]) * he + (he = F[1] - re[1]) * he;
        T = P(T, Math.sqrt(ee / he)), B = [(j[0] + G[0]) / 2, (j[1] + G[1]) / 2], W = [(re[0] + F[0]) / 2, (re[1] + F[1]) / 2];
      } else if (p.touch0) B = p.touch0[0], W = p.touch0[1];
      else return;
      p.zoom("touch", n(y(T, B, W), p.extent, s));
    }
  }
  function oe(f, ...N) {
    if (this.__zooming) {
      var p = Y(this, N).event(f), I = f.changedTouches, C = I.length, O, T;
      for (oi(f), h && clearTimeout(h), h = setTimeout(function() {
        h = null;
      }, v), O = 0; O < C; ++O)
        T = I[O], p.touch0 && p.touch0[2] === T.identifier ? delete p.touch0 : p.touch1 && p.touch1[2] === T.identifier && delete p.touch1;
      if (p.touch1 && !p.touch0 && (p.touch0 = p.touch1, delete p.touch1), p.touch0) p.touch0[1] = this.__zoom.invert(p.touch0[0]);
      else if (p.end(), p.taps === 2 && (T = yt(T, this), Math.hypot(d[0] - T[0], d[1] - T[1]) < S)) {
        var B = bt(this).on("dblclick.zoom");
        B && B.apply(this, arguments);
      }
    }
  }
  return _.wheelDelta = function(f) {
    return arguments.length ? (o = typeof f == "function" ? f : Gn(+f), _) : o;
  }, _.filter = function(f) {
    return arguments.length ? (e = typeof f == "function" ? f : Gn(!!f), _) : e;
  }, _.touchable = function(f) {
    return arguments.length ? (i = typeof f == "function" ? f : Gn(!!f), _) : i;
  }, _.extent = function(f) {
    return arguments.length ? (t = typeof f == "function" ? f : Gn([[+f[0][0], +f[0][1]], [+f[1][0], +f[1][1]]]), _) : t;
  }, _.scaleExtent = function(f) {
    return arguments.length ? (r[0] = +f[0], r[1] = +f[1], _) : [r[0], r[1]];
  }, _.translateExtent = function(f) {
    return arguments.length ? (s[0][0] = +f[0][0], s[1][0] = +f[1][0], s[0][1] = +f[0][1], s[1][1] = +f[1][1], _) : [[s[0][0], s[0][1]], [s[1][0], s[1][1]]];
  }, _.constrain = function(f) {
    return arguments.length ? (n = f, _) : n;
  }, _.duration = function(f) {
    return arguments.length ? (a = +f, _) : a;
  }, _.interpolate = function(f) {
    return arguments.length ? (l = f, _) : l;
  }, _.on = function() {
    var f = u.on.apply(u, arguments);
    return f === u ? _ : f;
  }, _.clickDistance = function(f) {
    return arguments.length ? (b = (f = +f) * f, _) : Math.sqrt(b);
  }, _.tapDistance = function(f) {
    return arguments.length ? (S = +f, _) : S;
  }, _;
}
const Za = Symbol("MiniMapSlots"), Yy = ["id", "x", "y", "rx", "ry", "width", "height", "fill", "stroke", "stroke-width", "shape-rendering"], Uy = {
  name: "MiniMapNode",
  compatConfig: { MODE: 3 },
  inheritAttrs: !1
}, Xy = /* @__PURE__ */ Se({
  ...Uy,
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
    const n = e, o = Vt(Za), i = Di(), r = Ee(() => i.style ?? {});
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
    return (d, h) => !d.hidden && d.dimensions.width !== 0 && d.dimensions.height !== 0 ? (L(), te(Ae, { key: 0 }, [
      q(o)[`node-${n.type}`] ? (L(), De(Nt(q(o)[`node-${n.type}`]), wl(io({ key: 0 }, { ...n, ...d.$attrs })), null, 16)) : (L(), te("rect", io({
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
      }), null, 16, Yy))
    ], 64)) : me("", !0);
  }
}), Gy = ["width", "height", "viewBox", "aria-labelledby"], Zy = ["id"], qy = ["d", "fill", "stroke", "stroke-width"], Wy = {
  name: "MiniMap",
  compatConfig: { MODE: 3 }
}, Ky = /* @__PURE__ */ Se({
  ...Wy,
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
    const n = fs(), o = Di(), i = 200, r = 150, { id: s, edges: a, viewport: l, translateExtent: u, dimensions: c, emits: d, d3Selection: h, d3Zoom: v, getNodesInitialized: E } = ke(), b = be();
    Ot(Za, n);
    const S = Ee(() => {
      var C;
      return e.width ?? ((C = o.style) == null ? void 0 : C.width) ?? i;
    }), _ = Ee(() => {
      var C;
      return e.height ?? ((C = o.style) == null ? void 0 : C.height) ?? r;
    }), P = typeof window > "u" || window.chrome ? "crispEdges" : "geometricPrecision", y = ce(() => typeof e.nodeColor == "string" ? () => e.nodeColor : e.nodeColor), x = ce(
      () => typeof e.nodeStrokeColor == "string" ? () => e.nodeStrokeColor : e.nodeStrokeColor
    ), R = ce(
      () => typeof e.nodeClassName == "string" ? () => e.nodeClassName : typeof e.nodeClassName == "function" ? e.nodeClassName : () => ""
    ), Y = ce(() => Vi(E.value.filter((C) => !C.hidden))), V = ce(() => ({
      x: -l.value.x / l.value.zoom,
      y: -l.value.y / l.value.zoom,
      width: c.value.width / l.value.zoom,
      height: c.value.height / l.value.zoom
    })), U = ce(
      () => E.value && E.value.length ? kf(Y.value, V.value) : V.value
    ), ie = ce(() => {
      const C = U.value.width / S.value, O = U.value.height / _.value;
      return Math.max(C, O);
    }), H = ce(() => {
      const C = ie.value * S.value, O = ie.value * _.value, T = e.offsetScale * ie.value;
      return {
        offset: T,
        x: U.value.x - (C - U.value.width) / 2 - T,
        y: U.value.y - (O - U.value.height) / 2 - T,
        width: C + T * 2,
        height: O + T * 2
      };
    }), X = ce(() => !H.value.x || !H.value.y ? "" : `
    M${H.value.x - H.value.offset},${H.value.y - H.value.offset}
    h${H.value.width + H.value.offset * 2}
    v${H.value.height + H.value.offset * 2}
    h${-H.value.width - H.value.offset * 2}z
    M${V.value.x + e.maskBorderRadius},${V.value.y}
    h${V.value.width - 2 * e.maskBorderRadius}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 ${e.maskBorderRadius},${e.maskBorderRadius}
    v${V.value.height - 2 * e.maskBorderRadius}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 -${e.maskBorderRadius},${e.maskBorderRadius}
    h${-(V.value.width - 2 * e.maskBorderRadius)}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 -${e.maskBorderRadius},-${e.maskBorderRadius}
    v${-(V.value.height - 2 * e.maskBorderRadius)}
    a${e.maskBorderRadius},${e.maskBorderRadius} 0 0 1 ${e.maskBorderRadius},-${e.maskBorderRadius}z`);
    _l(
      (C) => {
        if (b.value) {
          const O = bt(b.value), T = (j) => {
            if (j.sourceEvent.type !== "wheel" || !h.value || !v.value)
              return;
            const re = j.sourceEvent.ctrlKey && En() ? 10 : 1, G = -j.sourceEvent.deltaY * (j.sourceEvent.deltaMode === 1 ? 0.05 : j.sourceEvent.deltaMode ? 1 : 2e-3) * e.zoomStep, F = l.value.zoom * 2 ** (G * re);
            v.value.scaleTo(h.value, F);
          }, B = (j) => {
            if (j.sourceEvent.type !== "mousemove" || !h.value || !v.value)
              return;
            const re = ie.value * Math.max(1, l.value.zoom) * (e.inversePan ? -1 : 1), G = {
              x: l.value.x - j.sourceEvent.movementX * re,
              y: l.value.y - j.sourceEvent.movementY * re
            }, F = [
              [0, 0],
              [c.value.width, c.value.height]
            ], ee = Qi.translate(G.x, G.y).scale(l.value.zoom), he = v.value.constrain()(ee, F, u.value);
            v.value.transform(h.value, he);
          }, W = Fy().wheelDelta((j) => mi(j) * (e.zoomStep / 10)).on("zoom", e.pannable ? B : () => {
          }).on("zoom.wheel", e.zoomable ? T : () => {
          });
          O.call(W), C(() => {
            O.on("zoom", null);
          });
        }
      },
      { flush: "post" }
    );
    function k(C) {
      const [O, T] = yt(C);
      t("click", { event: C, position: { x: O, y: T } });
    }
    function oe(C, O) {
      const T = { event: C, node: O, connectedEdges: kt([O], a.value) };
      d.miniMapNodeClick(T), t("nodeClick", T);
    }
    function f(C, O) {
      const T = { event: C, node: O, connectedEdges: kt([O], a.value) };
      d.miniMapNodeDoubleClick(T), t("nodeDblclick", T);
    }
    function N(C, O) {
      const T = { event: C, node: O, connectedEdges: kt([O], a.value) };
      d.miniMapNodeMouseEnter(T), t("nodeMouseenter", T);
    }
    function p(C, O) {
      const T = { event: C, node: O, connectedEdges: kt([O], a.value) };
      d.miniMapNodeMouseMove(T), t("nodeMousemove", T);
    }
    function I(C, O) {
      const T = { event: C, node: O, connectedEdges: kt([O], a.value) };
      d.miniMapNodeMouseLeave(T), t("nodeMouseleave", T);
    }
    return (C, O) => (L(), De(q(_a), {
      position: C.position,
      class: Be(["vue-flow__minimap", { pannable: C.pannable, zoomable: C.zoomable }])
    }, {
      default: Ye(() => [
        (L(), te("svg", {
          ref_key: "el",
          ref: b,
          width: S.value,
          height: _.value,
          viewBox: [H.value.x, H.value.y, H.value.width, H.value.height].join(" "),
          role: "img",
          "aria-labelledby": `vue-flow__minimap-${q(s)}`,
          onClick: k
        }, [
          C.ariaLabel ? (L(), te("title", {
            key: 0,
            id: `vue-flow__minimap-${q(s)}`
          }, Me(C.ariaLabel), 9, Zy)) : me("", !0),
          (L(!0), te(Ae, null, nt(q(E), (T) => (L(), De(Xy, {
            id: T.id,
            key: T.id,
            f: "",
            position: T.computedPosition,
            dimensions: T.dimensions,
            selected: T.selected,
            dragging: T.dragging,
            style: Re(T.style),
            class: Be(R.value(T)),
            color: y.value(T),
            "border-radius": C.nodeBorderRadius,
            "stroke-color": x.value(T),
            "stroke-width": C.nodeStrokeWidth,
            "shape-rendering": q(P),
            type: T.type,
            hidden: T.hidden,
            onClick: (B) => oe(B, T),
            onDblclick: (B) => f(B, T),
            onMouseenter: (B) => N(B, T),
            onMousemove: (B) => p(B, T),
            onMouseleave: (B) => I(B, T)
          }, null, 8, ["id", "position", "dimensions", "selected", "dragging", "style", "class", "color", "border-radius", "stroke-color", "stroke-width", "shape-rendering", "type", "hidden", "onClick", "onDblclick", "onMouseenter", "onMousemove", "onMouseleave"]))), 128)),
          Z("path", {
            class: "vue-flow__minimap-mask",
            d: X.value,
            fill: C.maskColor,
            stroke: C.maskStrokeColor,
            "stroke-width": C.maskStrokeWidth,
            "fill-rule": "evenodd"
          }, null, 8, qy)
        ], 8, Gy))
      ]),
      _: 1
    }, 8, ["position", "class"]));
  }
}), Qy = { class: "schema-node__header" }, Jy = ["title"], jy = { class: "schema-node__header-count" }, e0 = { class: "schema-node__columns" }, t0 = ["title"], n0 = {
  key: 0,
  class: "schema-node__badge schema-node__badge--pk"
}, o0 = {
  key: 1,
  class: "schema-node__badge schema-node__badge--uq"
}, i0 = {
  key: 2,
  class: "schema-node__badge schema-node__badge--nn"
}, r0 = { class: "schema-node__col-type" }, s0 = {
  key: 0,
  class: "schema-node__empty"
}, a0 = /* @__PURE__ */ Se({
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
    return (s, a) => (L(), te("div", {
      class: Be(["schema-node", { "schema-node--selected": e.selected }])
    }, [
      Z("div", Qy, [
        Z("span", {
          class: "schema-node__header-name",
          title: e.data.label
        }, Me(e.data.label), 9, Jy),
        Z("span", jy, Me(e.data.columnCount), 1)
      ]),
      Z("div", e0, [
        (L(!0), te(Ae, null, nt(e.data.columns, (l) => (L(), te("div", {
          key: l.id,
          class: "schema-node__col"
        }, [
          Oe(q(Qt), {
            type: "target",
            position: q(ae).Left,
            id: "target-" + l.id,
            class: "schema-node__handle schema-node__handle--target",
            style: { top: "auto" }
          }, null, 8, ["position", "id"]),
          Z("span", {
            class: "schema-node__col-name",
            title: l.name
          }, Me(l.name), 9, t0),
          n(l) ? (L(), te("span", n0, "PK")) : me("", !0),
          o(l) ? (L(), te("span", o0, "UQ")) : me("", !0),
          i(l) ? (L(), te("span", i0, "NN")) : me("", !0),
          Z("span", r0, Me(r(l.col_type)), 1),
          Oe(q(Qt), {
            type: "source",
            position: q(ae).Right,
            id: "source-" + l.id,
            class: "schema-node__handle schema-node__handle--source",
            style: { top: "auto" }
          }, null, 8, ["position", "id"])
        ]))), 128)),
        e.data.columns.length ? me("", !0) : (L(), te("div", s0, "No columns"))
      ])
    ], 2));
  }
}), l0 = ["onClick"], u0 = /* @__PURE__ */ Se({
  __name: "ContextMenu",
  props: {
    x: {},
    y: {},
    items: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = e, o = be(null), i = be(null), r = be({ left: "0px", top: "0px", visibility: "hidden" });
    function s() {
      const u = o.value?.getBoundingClientRect(), c = i.value?.getBoundingClientRect();
      if (!u || !c) return;
      const d = Math.max(0, Math.min(n.x - u.left, u.width - c.width)), h = Math.max(0, Math.min(n.y - u.top, u.height - c.height));
      r.value = { left: `${d}px`, top: `${h}px`, visibility: "visible" };
    }
    Ne(() => [n.x, n.y], () => {
      Ue(s);
    }), rt(() => {
      Ue(s), window.addEventListener("resize", s);
    }), Eo(() => window.removeEventListener("resize", s));
    const a = t;
    function l(u) {
      u.action(), a("close");
    }
    return (u, c) => (L(), te("div", {
      ref_key: "layer",
      ref: o,
      class: "de-ctx-overlay",
      onClick: c[2] || (c[2] = (d) => a("close")),
      onContextmenu: c[3] || (c[3] = Fo((d) => a("close"), ["prevent"]))
    }, [
      Z("div", {
        ref_key: "panel",
        ref: i,
        class: "de-ctx",
        style: Re(r.value),
        onClick: c[0] || (c[0] = Fo(() => {
        }, ["stop"])),
        onContextmenu: c[1] || (c[1] = Fo(() => {
        }, ["prevent", "stop"]))
      }, [
        (L(!0), te(Ae, null, nt(e.items, (d, h) => (L(), te("button", {
          key: h,
          class: Be(["de-ctx-item", { "de-ctx-danger": d.danger }]),
          onClick: (v) => l(d)
        }, Me(d.label), 11, l0))), 128))
      ], 36)
    ], 544));
  }
}), ii = (e, t) => `${e} ${t}${e === 1 ? "" : "s"}`;
function c0(e, t, n) {
  return [ii(e, "table"), ii(t, "column"), ii(n, "relation")].join(" · ");
}
const ge = {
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
function ri(e, t) {
  return e.tables.find((n) => n.id === t);
}
function as(e, t) {
  for (const n of e.tables) {
    const o = (n.columns || []).find((i) => i.id === t);
    if (o) return o;
  }
}
function ls(e) {
  return { type: ge.COLUMN_ADDED, body: { id: e.id, table_id: e.table_id, name: e.name, col_type: e.col_type, primary_key: e.primary_key, nullable: e.nullable, unique_col: e.unique_col } };
}
function us(e) {
  return { type: ge.RELATION_ADDED, body: { id: e.id, from_table_id: e.from_table_id, to_table_id: e.to_table_id, from_column_id: e.from_column_id, to_column_id: e.to_column_id, relation_type: e.relation_type, name: e.name } };
}
function d0(e, t) {
  const n = e.body;
  switch (e.type) {
    case ge.TABLE_ADDED:
      return [{ type: ge.TABLE_REMOVED, body: { id: n.id } }];
    case ge.TABLE_REMOVED: {
      const o = ri(t, n.id);
      if (!o) return [];
      const i = [{ type: ge.TABLE_ADDED, body: { id: o.id, name: o.name, description: o.description } }];
      o.layout && typeof o.layout.x == "number" && i.push({ type: ge.LAYOUT_POSITION_SET, body: { table_id: o.id, x: o.layout.x, y: o.layout.y } });
      for (const r of o.columns || []) i.push(ls(r));
      for (const r of t.relations)
        (r.from_table_id === o.id || r.to_table_id === o.id) && i.push(us(r));
      return i;
    }
    case ge.TABLE_UPDATED: {
      const o = ri(t, n.id);
      if (!o) return [];
      const i = { id: o.id };
      return "name" in n && (i.name = o.name), "description" in n && (i.description = o.description ?? ""), [{ type: ge.TABLE_UPDATED, body: i }];
    }
    case ge.COLUMN_ADDED:
      return [{ type: ge.COLUMN_REMOVED, body: { id: n.id } }];
    case ge.COLUMN_REMOVED: {
      const o = as(t, n.id);
      return o ? [ls(o)] : [];
    }
    case ge.COLUMN_UPDATED: {
      const o = as(t, n.id);
      if (!o) return [];
      const i = { id: o.id };
      for (const r of ["name", "col_type", "primary_key", "nullable", "unique_col"])
        r in n && (i[r] = o[r]);
      return [{ type: ge.COLUMN_UPDATED, body: i }];
    }
    case ge.RELATION_ADDED:
      return [{ type: ge.RELATION_REMOVED, body: { id: n.id } }];
    case ge.RELATION_REMOVED: {
      const o = t.relations.find((i) => i.id === n.id);
      return o ? [us(o)] : [];
    }
    case ge.RELATION_UPDATED: {
      const o = t.relations.find((r) => r.id === n.id);
      if (!o) return [];
      const i = { id: o.id };
      return "relation_type" in n && (i.relation_type = o.relation_type), "name" in n && (i.name = o.name ?? ""), [{ type: ge.RELATION_UPDATED, body: i }];
    }
    case ge.LAYOUT_POSITION_SET: {
      const o = ri(t, n.table_id);
      return !o?.layout || typeof o.layout.x != "number" ? [] : [{ type: ge.LAYOUT_POSITION_SET, body: { table_id: o.id, x: o.layout.x, y: o.layout.y } }];
    }
    default:
      return null;
  }
}
function f0(e, t) {
  const n = [];
  for (const o of [...e].reverse()) {
    const i = d0(o, t);
    if (i === null) return null;
    n.push(...i);
  }
  return n;
}
const h0 = { one_to_many: "1:N", many_to_one: "N:1", one_to_one: "1:1", many_to_many: "N:N" }, v0 = { one_to_many: "<", many_to_one: ">", one_to_one: "-", many_to_many: "<>" };
function qa(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) for (const o of n.columns || []) t.set(o.id, o);
  return t;
}
function p0(e, t) {
  const n = new Map(e.map((r) => [r.id, r])), o = qa(e), i = ["-- Schema export", ""];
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
      i.push(`-- FK ${s.name} -> ${a.name} (${h0[r.relation_type] || r.relation_type})`);
  }
  return i.join(`
`);
}
function St(e) {
  return /^[A-Za-z_][A-Za-z0-9_]*$/.test(e) ? e : `"${e.replace(/"/g, "")}"`;
}
function g0(e, t) {
  const n = new Map(e.map((r) => [r.id, r])), o = qa(e), i = [];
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
    const l = r.from_column_id ? o.get(r.from_column_id) : void 0, u = r.to_column_id ? o.get(r.to_column_id) : void 0, c = v0[r.relation_type] || ">";
    if (l && u) {
      const d = r.name ? `${St(r.name)}: ` : "";
      i.push(`Ref ${d}${St(s.name)}.${St(l.name)} ${c} ${St(a.name)}.${St(u.name)}`);
    } else
      i.push(`// Ref ${s.name} ${c} ${a.name} (column ends not set)`);
  }
  return i.join(`
`);
}
const m0 = {
  key: 0,
  class: "de-error"
}, y0 = ["disabled"], _0 = {
  key: 1,
  class: "de-toolbar"
}, w0 = { class: "de-muted de-sm" }, b0 = { class: "de-flow-wrap" }, $0 = {
  key: 0,
  class: "de-empty",
  role: "status"
}, E0 = {
  key: 1,
  class: "de-empty"
}, x0 = {
  key: 3,
  class: "de-panel"
}, S0 = { class: "de-panel-head" }, N0 = { class: "de-panel-name" }, C0 = {
  key: 0,
  class: "de-read-description"
}, k0 = { class: "de-panel-label" }, M0 = { class: "de-muted" }, T0 = { class: "de-read-columns" }, D0 = { key: 0 }, I0 = { key: 1 }, A0 = { key: 2 }, P0 = {
  key: 4,
  class: "de-panel"
}, O0 = { class: "de-panel-head" }, z0 = ["value"], R0 = ["value"], B0 = { class: "de-panel-label" }, L0 = { class: "de-muted de-sm" }, V0 = { class: "de-panel-cols" }, H0 = ["onClick"], F0 = ["value", "onChange"], Y0 = ["value", "onChange"], U0 = ["value"], X0 = ["onClick"], G0 = ["onClick"], Z0 = ["onClick"], q0 = {
  key: 0,
  class: "de-muted de-sm"
}, W0 = { class: "de-panel-foot" }, K0 = {
  key: 5,
  class: "de-panel de-rel-panel"
}, Q0 = { class: "de-panel-head" }, J0 = { class: "de-rel-ends" }, j0 = { class: "de-rel-end" }, e_ = { class: "de-rel-tbl" }, t_ = {
  key: 0,
  class: "de-rel-col"
}, n_ = { class: "de-rel-end" }, o_ = { class: "de-rel-tbl" }, i_ = {
  key: 0,
  class: "de-rel-col"
}, r_ = { class: "de-rel-section" }, s_ = { class: "de-rel-types" }, a_ = ["onClick"], l_ = { class: "de-rel-section" }, u_ = ["value"], c_ = { class: "de-panel-foot" }, d_ = "chestor.db_schema:state", f_ = /* @__PURE__ */ Se({
  __name: "DbSchema",
  setup(e) {
    const t = bl(), n = ce(() => t.value?.entryId || ""), o = ce(() => (t.value?.mode || "preview") === "full"), i = ce(() => o.value && !t.value?.readOnly), r = be([]), s = be([]), a = be([]), l = be([]), u = be(""), c = be(!0), d = be(""), h = be(null), v = be(null), E = ["TEXT", "INTEGER", "BIGINT", "BOOLEAN", "NUMERIC", "TIMESTAMP", "UUID", "JSONB"], b = [
      { value: "one_to_one", label: "1:1" },
      { value: "one_to_many", label: "1:N" },
      { value: "many_to_one", label: "N:1" },
      { value: "many_to_many", label: "N:N" }
    ], S = { one_to_many: "1:N", many_to_one: "N:1", one_to_one: "1:1", many_to_many: "N:N" }, _ = {
      one_to_one: "var(--de-rel-one-to-one)",
      one_to_many: "var(--de-accent)",
      many_to_one: "var(--de-rel-many-to-one)",
      many_to_many: "var(--de-rel-many-to-many)"
    };
    function P($, D) {
      const z = $, K = z?.response?.data?.error;
      return typeof K == "string" && K ? K : typeof z?.message == "string" && z.message && !/request failed|status code/i.test(z.message) ? z.message : D;
    }
    const y = () => `/api/v1/workspace/db-schema/${encodeURIComponent(n.value)}`, x = () => r.value.find(($) => $.id === h.value) || null, R = () => s.value.find(($) => $.id === v.value) || null, Y = ($) => r.value.find((D) => D.id === $)?.name || "?", V = ($) => {
      for (const D of r.value) {
        const z = (D.columns || []).find((K) => K.id === $);
        if (z) return z.name;
      }
      return null;
    }, U = () => r.value.reduce(($, D) => $ + (D.columns || []).length, 0), ie = `dbflow-${n.value || "x"}-${t.value?.mode || "preview"}`, { fitView: H, screenToFlowCoordinate: X, onNodesInitialized: k } = ke(ie), oe = be(null);
    function f($, D) {
      $.preventDefault?.(), oe.value = { x: $.clientX, y: $.clientY, items: D };
    }
    function N() {
      oe.value = null;
    }
    const p = /* @__PURE__ */ new Map();
    let I = !1;
    function C($, D) {
      const z = p.get($.id);
      return z && Date.now() - z.ts < 5e3 ? { x: z.x, y: z.y } : $.layout && typeof $.layout.x == "number" ? { x: $.layout.x, y: $.layout.y } : { x: 60 + D % 4 * 320, y: 60 + Math.floor(D / 4) * 300 };
    }
    const O = { schemaTable: dn(a0) };
    function T() {
      const $ = r.value.map((K, Ce) => ({
        id: K.id,
        type: "schemaTable",
        position: C(K, Ce),
        data: { label: K.name, tableId: K.id, columns: K.columns || [], columnCount: (K.columns || []).length }
      }));
      a.value = $;
      const D = new Set(r.value.map((K) => K.id)), z = s.value.filter((K) => D.has(K.from_table_id) && D.has(K.to_table_id)).map((K) => {
        const Ce = _[K.relation_type] || "var(--de-accent)";
        return {
          id: K.id,
          source: K.from_table_id,
          target: K.to_table_id,
          sourceHandle: K.from_column_id ? "source-" + K.from_column_id : void 0,
          targetHandle: K.to_column_id ? "target-" + K.to_column_id : void 0,
          type: "smoothstep",
          class: "rel-edge",
          label: K.name || S[K.relation_type] || K.relation_type,
          data: { relation_type: K.relation_type },
          style: { stroke: Ce, strokeWidth: 1.8 },
          markerEnd: { type: ho.ArrowClosed, width: 14, height: 11, color: Ce }
        };
      });
      l.value = z;
    }
    function B($) {
      r.value = $?.tables ?? [], s.value = $?.relations ?? [], $?.thread_id && (u.value = $.thread_id), T();
    }
    async function W($ = !1) {
      $ || (c.value = !0);
      try {
        const { data: D } = await er.get(y());
        if (!D.success) throw new Error(D.error || "Couldn’t load the schema.");
        B(D.schema), d.value = "";
      } catch (D) {
        d.value = P(D, "Couldn’t load the schema.");
      } finally {
        $ || (c.value = !1);
      }
    }
    const j = [], re = [];
    function G() {
      return JSON.parse(JSON.stringify({ tables: r.value, relations: s.value }));
    }
    async function F($, D = !0) {
      if (i.value) {
        if (d.value = "", D) {
          const z = f0($, G());
          z && (j.push({ undo: z, redo: $ }), j.length > 100 && j.shift(), re.length = 0);
        }
        try {
          const { data: z } = await er.post(`${y()}/apply`, { commands: $ });
          if (!z.success) {
            d.value = z.error || "apply failed";
            return;
          }
          B(z.schema), d.value = "";
        } catch (z) {
          d.value = P(z, "Couldn’t save the schema.");
        }
      }
    }
    async function ee() {
      if (!i.value) return;
      const $ = j.pop();
      $ && (re.push($), await F($.undo, !1));
    }
    async function he() {
      if (!i.value) return;
      const $ = re.pop();
      $ && (j.push($), await F($.redo, !1));
    }
    const pe = ($, D) => F([{ type: $, body: D }]), de = () => crypto?.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random());
    async function _e() {
      try {
        await H({ padding: 0.2, maxZoom: 1 });
      } catch ($) {
        d.value = P($, "Couldn’t fit the schema. Try Fit again.");
      }
    }
    function ue($, D) {
      if (!D.includes($)) return $;
      let z = 2;
      for (; D.includes(`${$}_${z}`); ) z++;
      return `${$}_${z}`;
    }
    function ve() {
      Ue(() => {
        const D = (document.activeElement?.getRootNode?.() ?? document).querySelector?.(".de-panel-name") ?? document.querySelector(".de-panel-name");
        D?.focus(), D?.select();
      });
    }
    function m($) {
      const D = de(), z = ue("new_table", r.value.map((Ce) => Ce.name)), K = [
        { type: ge.TABLE_ADDED, body: { id: D, name: z } },
        { type: ge.COLUMN_ADDED, body: { id: de(), table_id: D, name: "id", col_type: "UUID", primary_key: !0 } }
      ];
      return $ && K.push({ type: ge.LAYOUT_POSITION_SET, body: { table_id: D, x: Math.round($.x), y: Math.round($.y) } }), F(K).then(() => {
        v.value = null, h.value = D, ve();
      }), D;
    }
    function g($) {
      const D = de(), z = ue($.name, r.value.map((Ve) => Ve.name)), K = [{ type: ge.TABLE_ADDED, body: { id: D, name: z, description: $.description } }];
      for (const Ve of $.columns || [])
        K.push({ type: ge.COLUMN_ADDED, body: { id: de(), table_id: D, name: Ve.name, col_type: Ve.col_type, primary_key: Ve.primary_key, nullable: Ve.nullable, unique_col: Ve.unique_col } });
      const Ce = $.layout && typeof $.layout.x == "number" ? { x: $.layout.x + 40, y: $.layout.y + 40 } : void 0;
      Ce && K.push({ type: ge.LAYOUT_POSITION_SET, body: { table_id: D, x: Math.round(Ce.x), y: Math.round(Ce.y) } }), F(K).then(() => {
        v.value = null, h.value = D;
      });
    }
    function w($, D) {
      D && D !== $.name && pe(ge.TABLE_UPDATED, { id: $.id, name: D });
    }
    function A($, D) {
      pe(ge.TABLE_UPDATED, { id: $.id, description: D });
    }
    function M($) {
      pe(ge.TABLE_REMOVED, { id: $.id }), h.value === $.id && (h.value = null);
    }
    function Q($) {
      const D = ue("column", ($.columns || []).map((z) => z.name));
      pe(ge.COLUMN_ADDED, { id: de(), table_id: $.id, name: D, col_type: "TEXT" });
    }
    function J($, D) {
      pe(ge.COLUMN_UPDATED, { id: $.id, ...D });
    }
    function le($) {
      pe(ge.COLUMN_REMOVED, { id: $.id });
    }
    function se($, D) {
      D !== $.relation_type && pe(ge.RELATION_UPDATED, { id: $.id, relation_type: D });
    }
    function fe($, D) {
      D !== ($.name || "") && pe(ge.RELATION_UPDATED, { id: $.id, name: D });
    }
    function ye($) {
      pe(ge.RELATION_REMOVED, { id: $.id }), v.value === $.id && (v.value = null);
    }
    k(() => {
      !I && a.value.length && (I = !0, _e());
    });
    function $e({ nodes: $ }) {
      const D = [];
      for (const z of $ || []) {
        const K = Math.round(z.position.x), Ce = Math.round(z.position.y);
        p.set(z.id, { x: K, y: Ce, ts: Date.now() }), D.push({ type: ge.LAYOUT_POSITION_SET, body: { table_id: z.id, x: K, y: Ce } });
      }
      D.length && F(D);
    }
    let Ze = null, Le = !1;
    function Bo($) {
      Le = !1, Ze = $?.nodeId && $?.handleType === "source" ? { table: $.nodeId, column: ($.handleId || "").replace("source-", "") || void 0 } : null;
    }
    function Lo($) {
      if (Le = !0, !i.value || !$.source || !$.target) return;
      const D = ($.sourceHandle || "").replace("source-", "") || void 0, z = ($.targetHandle || "").replace("target-", "") || void 0;
      s.value.some((Ce) => Ce.from_table_id === $.source && Ce.to_table_id === $.target && (Ce.from_column_id || void 0) === D && (Ce.to_column_id || void 0) === z) || pe(ge.RELATION_ADDED, {
        id: de(),
        from_table_id: $.source,
        to_table_id: $.target,
        from_column_id: D,
        to_column_id: z,
        relation_type: "one_to_many"
      });
    }
    function Vo($) {
      const D = Ze;
      if (Ze = null, Le || !D || !i.value || !($ instanceof MouseEvent)) return;
      const z = $.target;
      if (!z || !z.classList.contains("vue-flow__pane")) return;
      const K = X({ x: $.clientX, y: $.clientY }), Ce = de(), Ve = de(), ul = ue("new_table", r.value.map((cl) => cl.name));
      F([
        { type: ge.TABLE_ADDED, body: { id: Ce, name: ul } },
        { type: ge.COLUMN_ADDED, body: { id: Ve, table_id: Ce, name: "id", col_type: "UUID", primary_key: !0 } },
        { type: ge.LAYOUT_POSITION_SET, body: { table_id: Ce, x: Math.round(K.x), y: Math.round(K.y) } },
        { type: ge.RELATION_ADDED, body: { id: de(), from_table_id: D.table, to_table_id: Ce, from_column_id: D.column, to_column_id: Ve, relation_type: "one_to_many" } }
      ]).then(() => {
        v.value = null, h.value = Ce, ve();
      });
    }
    function Ji($) {
      const D = /* @__PURE__ */ new Set(), z = /* @__PURE__ */ new Set();
      if ($) {
        D.add($);
        for (const K of s.value)
          (K.from_table_id === $ || K.to_table_id === $) && (z.add(K.id), D.add(K.from_table_id), D.add(K.to_table_id));
      }
      for (const K of a.value) K.class = $ && !D.has(K.id) ? "de-dim" : "";
      for (const K of l.value) K.class = $ ? z.has(K.id) ? "rel-edge de-edge-hot" : "rel-edge de-dim" : "rel-edge";
    }
    function Wa({ node: $ }) {
      $?.id && Ji($.id);
    }
    function Ka() {
      Ji(null);
    }
    function Qa({ node: $ }) {
      o.value && (v.value = null, h.value = $.id);
    }
    function Ja({ edge: $ }) {
      o.value && $?.id && (h.value = null, v.value = $.id);
    }
    function ja() {
      h.value = null, v.value = null, N();
    }
    function el({ event: $, node: D }) {
      if (!i.value) return;
      const z = r.value.find((K) => K.id === D.id);
      z && f($, [
        { label: "Edit table", action: () => {
          v.value = null, h.value = z.id;
        } },
        { label: "Add column", action: () => Q(z) },
        { label: "Duplicate table", action: () => g(z) },
        { label: "Delete table", danger: !0, action: () => M(z) }
      ]);
    }
    function tl({ event: $, edge: D }) {
      if (!i.value) return;
      const z = s.value.find((K) => K.id === D.id);
      z && f($, [
        { label: "Edit relation", action: () => {
          h.value = null, v.value = z.id;
        } },
        { label: "Delete relation", danger: !0, action: () => ye(z) }
      ]);
    }
    function nl($) {
      if (!i.value) return;
      const D = $?.event || $;
      D.preventDefault?.(), f(D, [{ label: "Add table here", action: () => ol(D) }]);
    }
    function ol($) {
      let D;
      try {
        const z = X({ x: $.clientX, y: $.clientY });
        D = { x: z.x, y: z.y };
      } catch (z) {
        d.value = P(z, "Couldn’t place this table. Try again.");
        return;
      }
      m(D);
    }
    function il() {
      const $ = r.value.map((D, z) => ({ type: ge.LAYOUT_POSITION_SET, body: { table_id: D.id, x: 60 + z % 4 * 340, y: 60 + Math.floor(z / 4) * 320 } }));
      p.clear(), $.length && F($).then(() => Ue(_e));
    }
    function ji($, D, z) {
      const K = new Blob([$], { type: z }), Ce = URL.createObjectURL(K), Ve = document.createElement("a");
      Ve.href = Ce, Ve.download = D, Ve.click(), setTimeout(() => URL.revokeObjectURL(Ce), 1e3);
    }
    function rl($) {
      f($, [
        { label: "SQL (.sql)", action: () => ji(p0(r.value, s.value), "schema.sql", "text/sql") },
        { label: "DBML (.dbml)", action: () => ji(g0(r.value, s.value), "schema.dbml", "text/plain") }
      ]);
    }
    const sl = be(null);
    function al($) {
      const D = $;
      return !!D && (D.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(D.tagName || ""));
    }
    function ll($) {
      if (!i.value) return;
      if (al($.composedPath()[0] ?? $.target)) {
        $.key === "Escape" && $.composedPath()[0]?.blur?.();
        return;
      }
      const D = $.ctrlKey || $.metaKey;
      if (D && ($.key === "z" || $.key === "Z"))
        $.preventDefault(), $.shiftKey ? he() : ee();
      else if (D && ($.key === "y" || $.key === "Y"))
        $.preventDefault(), he();
      else if (D && ($.key === "d" || $.key === "D")) {
        $.preventDefault();
        const z = x();
        z && g(z);
      } else if (D && $.key === "Enter")
        if ($.preventDefault(), $.shiftKey) m();
        else {
          const z = x();
          z && Q(z);
        }
      else if ($.key === "Delete" || $.key === "Backspace") {
        $.preventDefault();
        const z = R(), K = x();
        z ? ye(z) : K && M(K);
      } else $.key === "Escape" ? oe.value ? N() : (h.value = null, v.value = null) : $.shiftKey && ($.key === "1" || $.key === "!") && ($.preventDefault(), _e());
    }
    let Ho = [];
    return rt(async () => {
      await W();
      const $ = u.value;
      if ($)
        for (const D of [`kickside.thread.${$}.projection.${d_}`, `kickside.thread.${$}`])
          try {
            Ho.push($l(D, () => {
              W(!0);
            }));
          } catch {
            d.value = "Live updates are unavailable. Reload to read the latest schema.";
          }
    }), Eo(() => {
      const $ = [];
      for (const D of Ho)
        try {
          D();
        } catch (z) {
          $.push(z);
        }
      if (Ho = [], $.length) throw new AggregateError($, "Couldn’t close live updates.");
    }), ($, D) => (L(), te("div", {
      ref_key: "rootEl",
      ref: sl,
      class: Be(["de", o.value ? "de--full" : "de--preview"]),
      tabindex: "0",
      onKeydown: ll
    }, [
      d.value ? (L(), te("div", m0, [
        Z("span", null, Me(d.value), 1),
        Z("button", {
          class: "de-btn",
          disabled: c.value,
          "aria-label": "Retry schema loading",
          onClick: D[0] || (D[0] = (z) => W())
        }, "Retry", 8, y0),
        Z("button", {
          class: "de-x de-x-sm",
          type: "button",
          "aria-label": "Dismiss error",
          title: "Dismiss",
          onClick: D[1] || (D[1] = (z) => d.value = "")
        }, "×")
      ])) : me("", !0),
      o.value ? (L(), te("div", _0, [
        i.value ? (L(), te("button", {
          key: 0,
          class: "de-btn",
          onClick: m
        }, "+ Table")) : me("", !0),
        Z("button", {
          class: "de-btn de-ghost",
          title: "Fit to view",
          onClick: _e
        }, "Fit"),
        i.value ? (L(), te("button", {
          key: 1,
          class: "de-btn de-ghost",
          title: "Auto layout",
          onClick: il
        }, "Arrange")) : me("", !0),
        Z("button", {
          class: "de-btn de-ghost",
          title: "Export schema",
          onClick: D[2] || (D[2] = (z) => rl(z))
        }, "Export"),
        D[14] || (D[14] = Z("span", { class: "de-spacer" }, null, -1)),
        Z("span", w0, Me(q(c0)(r.value.length, U(), s.value.length)) + " · live", 1)
      ])) : me("", !0),
      Z("div", b0, [
        Oe(q(Mv), {
          id: ie,
          nodes: a.value,
          "onUpdate:nodes": D[3] || (D[3] = (z) => a.value = z),
          edges: l.value,
          "onUpdate:edges": D[4] || (D[4] = (z) => l.value = z),
          "node-types": O,
          class: "de-flow schema-canvas",
          "nodes-draggable": i.value,
          "nodes-connectable": i.value,
          "elements-selectable": o.value,
          "connection-line-style": { stroke: "var(--de-accent)", strokeWidth: 2, strokeDasharray: "5 4" },
          "connection-radius": 40,
          "min-zoom": 0.15,
          "max-zoom": 2,
          "default-viewport": { x: 0, y: 0, zoom: 1 },
          onNodeDragStop: $e,
          onNodeClick: Qa,
          onEdgeClick: Ja,
          onPaneClick: ja,
          onConnectStart: Bo,
          onConnect: Lo,
          onConnectEnd: Vo,
          onNodeContextMenu: el,
          onEdgeContextMenu: tl,
          onPaneContextMenu: nl,
          onNodeMouseEnter: Wa,
          onNodeMouseLeave: Ka
        }, {
          default: Ye(() => [
            Oe(q(Rv), {
              pattern: "dots",
              gap: 20,
              size: 1,
              "pattern-color": "color-mix(in srgb, var(--p-text-color) 22%, transparent)"
            }),
            o.value ? (L(), De(q(vp), {
              key: 0,
              position: "bottom-left",
              "show-interactive": !1
            }, {
              "icon-zoom-in": Ye(() => [
                Oe(q(Yo), {
                  icon: "tabler:plus",
                  "aria-hidden": "true"
                }),
                D[15] || (D[15] = Z("span", { class: "schema-sr" }, "Zoom in", -1))
              ]),
              "icon-zoom-out": Ye(() => [
                Oe(q(Yo), {
                  icon: "tabler:minus",
                  "aria-hidden": "true"
                }),
                D[16] || (D[16] = Z("span", { class: "schema-sr" }, "Zoom out", -1))
              ]),
              "icon-fit-view": Ye(() => [
                Oe(q(Yo), {
                  icon: "tabler:maximize",
                  "aria-hidden": "true"
                }),
                D[17] || (D[17] = Z("span", { class: "schema-sr" }, "Fit view", -1))
              ]),
              _: 1
            })) : me("", !0),
            o.value ? (L(), De(q(Ky), {
              key: 1,
              position: "bottom-right",
              pannable: !0,
              zoomable: !0
            })) : me("", !0)
          ]),
          _: 1
        }, 8, ["nodes", "edges", "nodes-draggable", "nodes-connectable", "elements-selectable"]),
        c.value ? (L(), te("div", $0, "Loading schema…")) : me("", !0),
        !r.value.length && !c.value && !d.value ? (L(), te("div", E0, Me(i.value ? "No tables — add one to start designing." : "No tables in this schema."), 1)) : me("", !0),
        oe.value ? (L(), De(u0, {
          key: 2,
          x: oe.value.x,
          y: oe.value.y,
          items: oe.value.items,
          onClose: N
        }, null, 8, ["x", "y", "items"])) : me("", !0),
        o.value && !i.value && x() ? (L(), te("aside", x0, [
          Z("div", S0, [
            Z("h3", N0, Me(x().name), 1),
            Z("button", {
              class: "de-x",
              "aria-label": "Close table inspector",
              onClick: D[5] || (D[5] = (z) => h.value = null)
            }, "×")
          ]),
          x().description ? (L(), te("p", C0, Me(x().description), 1)) : me("", !0),
          Z("div", k0, [
            D[18] || (D[18] = qn("Columns ", -1)),
            Z("span", M0, Me(x().columns.length), 1)
          ]),
          Z("dl", T0, [
            (L(!0), te(Ae, null, nt(x().columns, (z) => (L(), te(Ae, {
              key: z.id
            }, [
              Z("dt", null, Me(z.name), 1),
              Z("dd", null, [
                qn(Me(z.col_type), 1),
                z.primary_key ? (L(), te("span", D0, " · Primary key")) : me("", !0),
                z.unique_col ? (L(), te("span", I0, " · Unique")) : me("", !0),
                z.nullable === !1 ? (L(), te("span", A0, " · Required")) : me("", !0)
              ])
            ], 64))), 128))
          ]),
          D[19] || (D[19] = Z("p", { class: "de-read-description de-muted" }, "Read only", -1))
        ])) : me("", !0),
        i.value && x() ? (L(), te("aside", P0, [
          Z("div", O0, [
            D[20] || (D[20] = Z("span", { class: "de-panel-kind" }, "TABLE", -1)),
            Z("input", {
              class: "de-panel-name",
              value: x().name,
              onChange: D[6] || (D[6] = (z) => w(x(), z.target.value))
            }, null, 40, z0),
            Z("button", {
              class: "de-x",
              type: "button",
              "aria-label": "Close table editor",
              title: "Close",
              onClick: D[7] || (D[7] = (z) => h.value = null)
            }, "×")
          ]),
          Z("input", {
            class: "de-panel-desc",
            value: x().description || "",
            placeholder: "Add a description…",
            onChange: D[8] || (D[8] = (z) => A(x(), z.target.value))
          }, null, 40, R0),
          Z("div", B0, [
            D[21] || (D[21] = qn("Columns ", -1)),
            Z("span", L0, Me(x().columns.length), 1)
          ]),
          Z("div", V0, [
            (L(!0), te(Ae, null, nt(x().columns, (z) => (L(), te("div", {
              key: z.id,
              class: "de-panel-col"
            }, [
              Z("button", {
                class: Be(["de-flag de-pk", { on: z.primary_key }]),
                title: "Primary key",
                onClick: (K) => J(z, { primary_key: !z.primary_key })
              }, "PK", 10, H0),
              Z("input", {
                class: "de-col-name",
                value: z.name,
                onChange: (K) => J(z, { name: K.target.value })
              }, null, 40, F0),
              Z("select", {
                class: "de-col-type",
                value: z.col_type,
                onChange: (K) => J(z, { col_type: K.target.value })
              }, [
                (L(), te(Ae, null, nt(E, (K) => Z("option", {
                  key: K,
                  value: K
                }, Me(K), 9, U0)), 64))
              ], 40, Y0),
              Z("button", {
                class: Be(["de-flag de-uq", { on: z.unique_col }]),
                title: "Unique",
                onClick: (K) => J(z, { unique_col: !z.unique_col })
              }, "UQ", 10, X0),
              Z("button", {
                class: Be(["de-flag de-nn", { on: z.nullable === !1 }]),
                title: "Not null",
                onClick: (K) => J(z, { nullable: z.nullable !== !1 })
              }, "NN", 10, G0),
              Z("button", {
                class: "de-x de-x-sm",
                type: "button",
                "aria-label": "Remove column",
                title: "Remove column",
                onClick: (K) => le(z)
              }, "×", 8, Z0)
            ]))), 128)),
            x().columns.length ? me("", !0) : (L(), te("p", q0, "No columns yet."))
          ]),
          Z("div", W0, [
            Z("button", {
              class: "de-btn",
              onClick: D[9] || (D[9] = (z) => Q(x()))
            }, "+ Column"),
            Z("button", {
              class: "de-btn de-danger",
              onClick: D[10] || (D[10] = (z) => M(x()))
            }, "Delete table")
          ])
        ])) : me("", !0),
        i.value && R() ? (L(), te("aside", K0, [
          Z("div", Q0, [
            Z("span", {
              class: "de-panel-kind",
              style: Re({ color: _[R().relation_type] })
            }, "RELATION", 4),
            Z("span", {
              class: "de-rel-badge",
              style: Re({ background: "color-mix(in srgb, " + _[R().relation_type] + " 18%, transparent)", color: _[R().relation_type] })
            }, Me(S[R().relation_type] || R().relation_type), 5),
            D[22] || (D[22] = Z("span", { class: "de-spacer" }, null, -1)),
            Z("button", {
              class: "de-x",
              type: "button",
              "aria-label": "Close relation editor",
              title: "Close",
              onClick: D[11] || (D[11] = (z) => v.value = null)
            }, "×")
          ]),
          Z("div", J0, [
            Z("div", j0, [
              Z("span", e_, Me(Y(R().from_table_id)), 1),
              V(R().from_column_id) ? (L(), te("span", t_, Me(V(R().from_column_id)), 1)) : me("", !0)
            ]),
            Z("span", {
              class: "de-rel-arrow",
              style: Re({ color: _[R().relation_type] })
            }, "→", 4),
            Z("div", n_, [
              Z("span", o_, Me(Y(R().to_table_id)), 1),
              V(R().to_column_id) ? (L(), te("span", i_, Me(V(R().to_column_id)), 1)) : me("", !0)
            ])
          ]),
          Z("div", r_, [
            D[23] || (D[23] = Z("label", { class: "de-panel-label" }, "Type", -1)),
            Z("div", s_, [
              (L(), te(Ae, null, nt(b, (z) => Z("button", {
                key: z.value,
                class: Be(["de-rel-type", { on: R().relation_type === z.value }]),
                style: Re(R().relation_type === z.value ? { borderColor: _[z.value], color: _[z.value] } : {}),
                onClick: (K) => se(R(), z.value)
              }, Me(z.label), 15, a_)), 64))
            ])
          ]),
          Z("div", l_, [
            D[24] || (D[24] = Z("label", { class: "de-panel-label" }, "Name", -1)),
            Z("input", {
              class: "de-col-name",
              value: R().name || "",
              placeholder: "fk_name (optional)",
              onChange: D[12] || (D[12] = (z) => fe(R(), z.target.value))
            }, null, 40, u_)
          ]),
          Z("div", c_, [
            Z("button", {
              class: "de-btn de-danger",
              onClick: D[13] || (D[13] = (z) => ye(R()))
            }, "Delete relation")
          ])
        ])) : me("", !0)
      ])
    ], 34));
  }
}), m_ = {
  rootComponent: f_
};
export {
  m_ as mountConfig
};
//# sourceMappingURL=lazy-mount-BsXrswEM.js.map
