import { defineComponent as re, ref as G, watch as pe, nextTick as ge, onMounted as Ze, onBeforeUnmount as Ee, openBlock as d, createElementBlock as v, withModifiers as K, createElementVNode as o, normalizeStyle as J, Fragment as P, renderList as L, normalizeClass as V, toDisplayString as D, createVNode as Y, unref as s, createTextVNode as de, createCommentVNode as R, withKeys as Q, reactive as Nt, computed as A, createBlock as ce } from "vue";
import { Icon as ne } from "@iconify/vue";
import { u as At } from "./wc-runtime-soyJW63L.js";
import { api as $e, on as Pt } from "@wippy-fe/proxy";
const Lt = ["disabled", "onClick"], Ot = /* @__PURE__ */ re({
  __name: "ContextMenu",
  props: {
    x: {},
    y: {},
    items: {}
  },
  emits: ["close"],
  setup(e, { emit: n }) {
    const t = e, a = G(null), l = G(null), u = G({ left: "0px", top: "0px", visibility: "hidden" });
    function $() {
      const b = a.value?.getBoundingClientRect(), w = l.value?.getBoundingClientRect();
      if (!b || !w) return;
      const I = Math.max(0, Math.min(t.x - b.left, b.width - w.width)), C = Math.max(0, Math.min(t.y - b.top, b.height - w.height));
      u.value = { left: `${I}px`, top: `${C}px`, visibility: "visible" };
    }
    pe(() => [t.x, t.y], () => {
      ge($);
    }), Ze(() => {
      ge($), window.addEventListener("resize", $);
    }), Ee(() => window.removeEventListener("resize", $));
    const h = n;
    function y(b) {
      b.action(), h("close");
    }
    return (b, w) => (d(), v("div", {
      ref_key: "layer",
      ref: a,
      class: "rm-ctx-overlay",
      onClick: w[2] || (w[2] = (I) => h("close")),
      onContextmenu: w[3] || (w[3] = K((I) => h("close"), ["prevent"]))
    }, [
      o("div", {
        ref_key: "panel",
        ref: l,
        class: "rm-ctx",
        style: J(u.value),
        onClick: w[0] || (w[0] = K(() => {
        }, ["stop"])),
        onContextmenu: w[1] || (w[1] = K(() => {
        }, ["prevent", "stop"]))
      }, [
        (d(!0), v(P, null, L(e.items, (I, C) => (d(), v("button", {
          key: C,
          class: V(["rm-ctx-item", { "rm-ctx-danger": I.danger }]),
          disabled: I.disabled,
          onClick: (E) => y(I)
        }, D(I.label), 11, Lt))), 128))
      ], 36)
    ], 544));
  }
}), Bt = { class: "rm-empty" }, Rt = {
  key: 0,
  class: "rm-empty-actions"
}, Kt = {
  key: 1,
  class: "rm-empty-starter"
}, Ft = {
  key: 2,
  class: "rm-empty-starter"
}, zt = /* @__PURE__ */ re({
  __name: "EmptyState",
  props: {
    editable: { type: Boolean },
    starter: {}
  },
  emits: ["add-layer", "add-starter"],
  setup(e, { emit: n }) {
    const t = n;
    return (a, l) => (d(), v("div", Bt, [
      Y(s(ne), {
        class: "rm-empty-icon",
        icon: "tabler:layout-rows",
        "aria-hidden": "true"
      }),
      l[3] || (l[3] = o("h2", null, "No layers yet", -1)),
      l[4] || (l[4] = o("p", null, " A roadmap is drawn in layers — the lanes of the timeline, the strata of the build order. Add the first one, or start from a set you can rename. ", -1)),
      e.editable ? (d(), v("div", Rt, [
        o("button", {
          class: "rm-btn rm-btn--primary",
          onClick: l[0] || (l[0] = (u) => t("add-layer"))
        }, [
          Y(s(ne), {
            icon: "tabler:plus",
            "aria-hidden": "true"
          }),
          l[2] || (l[2] = de("Add a layer ", -1))
        ]),
        o("button", {
          class: "rm-btn",
          onClick: l[1] || (l[1] = (u) => t("add-starter"))
        }, [
          Y(s(ne), {
            icon: "tabler:stack-2",
            "aria-hidden": "true"
          }),
          de("Add " + D(e.starter.length) + " starter layers ", 1)
        ])
      ])) : R("", !0),
      e.editable ? (d(), v("p", Kt, D(e.starter.join(" · ")), 1)) : (d(), v("p", Ft, "Open this roadmap in full mode to add one."))
    ]));
  }
}), Ut = ["title", "aria-label"], Pe = /* @__PURE__ */ re({
  __name: "ConfidenceMeter",
  props: {
    confidence: {}
  },
  setup(e) {
    return (n, t) => (d(), v("span", {
      class: V(["rm-conf", `rm-conf--${e.confidence}`]),
      title: `confidence: ${e.confidence}`,
      "aria-label": `confidence ${e.confidence}`
    }, [...t[0] || (t[0] = [
      o("i", null, null, -1),
      o("i", null, null, -1),
      o("i", null, null, -1)
    ])], 10, Ut));
  }
}), Yt = ["aria-label"], Vt = {
  key: 0,
  d: "M5 1a4 4 0 0 1 0 8z"
}, qt = {
  key: 1,
  d: "M2.5 2.5 7.5 7.5"
}, ye = /* @__PURE__ */ re({
  __name: "StatusGlyph",
  props: {
    status: {},
    color: {},
    title: {}
  },
  setup(e) {
    return (n, t) => (d(), v("svg", {
      class: V(["rm-st", `rm-st--${e.status}`]),
      viewBox: "0 0 10 10",
      style: J({ "--rm-glyph": e.color || "currentColor" }),
      role: "img",
      "aria-label": e.title || e.status
    }, [
      o("title", null, D(e.title || e.status), 1),
      t[0] || (t[0] = o("circle", {
        cx: "5",
        cy: "5",
        r: "4"
      }, null, -1)),
      e.status === "active" ? (d(), v("path", Vt)) : R("", !0),
      e.status === "dropped" ? (d(), v("path", qt)) : R("", !0)
    ], 14, Yt));
  }
}), Xt = /^(\d{4})-Q([1-4])$/, Gt = /^(\d{4})-(0[1-9]|1[0-2])$/, et = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function tt(e) {
  return e === "month" ? 12 : 4;
}
function Le(e, n) {
  const t = (n === "month" ? Gt : Xt).exec(String(e || ""));
  return t ? { year: Number(t[1]), unit: Number(t[2]) } : null;
}
function ie(e, n) {
  const t = Le(e, n);
  return t ? t.year * tt(n) + (t.unit - 1) : null;
}
function be(e, n) {
  const t = tt(n), a = Math.floor(e / t), l = e - a * t + 1;
  return n === "month" ? `${a}-${String(l).padStart(2, "0")}` : `${a}-Q${l}`;
}
function Ht(e, n, t) {
  const a = ie(e, t);
  return a === null ? null : be(a + n, t);
}
function jt(e, n, t) {
  const a = ie(e, t), l = Math.max(1, Math.floor(n) || 0);
  if (a === null) return [];
  const u = [];
  for (let $ = 0; $ < l; $++) u.push(be(a + $, t));
  return u;
}
function Ce(e, n) {
  const t = Le(e, n);
  if (!t) return e || "—";
  const a = `’${String(t.year % 100).padStart(2, "0")}`;
  return n === "month" ? `${et[t.unit - 1]} ${a}` : `Q${t.unit} ${a}`;
}
function Te(e, n) {
  const t = Le(e, n);
  return t ? n === "month" ? `${et[t.unit - 1]} ${t.year}` : `Q${t.unit} ${t.year}` : e || "—";
}
function nt(e, n, t, a = 4) {
  const l = ie(e, t);
  if (l === null) return [];
  const u = Math.max(1, Math.floor(n) || 0), $ = [];
  for (let h = -a; h < u + a; h++) $.push(be(l + h, t));
  return $;
}
const Wt = { class: "rm-hz" }, Jt = ["onDrop"], Qt = { class: "rm-hz-head" }, Zt = { class: "rm-hz-group" }, en = ["draggable", "onDragstart", "onClick", "onKeydown", "onContextmenu"], tn = { class: "rm-card-title" }, nn = { class: "rm-card-meta" }, on = { class: "rm-lchip" }, sn = { class: "rm-size" }, rn = {
  key: 0,
  class: "rm-card-period"
}, ln = {
  key: 0,
  class: "rm-hz-empty"
}, an = /* @__PURE__ */ re({
  __name: "HorizonsLens",
  props: {
    columns: {},
    periodKind: {},
    selectedId: {},
    trace: {},
    editable: { type: Boolean }
  },
  emits: ["select", "schedule", "context"],
  setup(e, { emit: n }) {
    const t = e, a = n;
    function l(y) {
      return t.trace.selected ? {
        "is-sel": y === t.trace.selected,
        "is-need": t.trace.needs.has(y),
        "is-unlock": t.trace.unlocks.has(y),
        "is-dim": !t.trace.chain.has(y)
      } : {};
    }
    function u(y, b) {
      t.editable && (y.dataTransfer?.setData("text/plain", b.id), y.dataTransfer && (y.dataTransfer.effectAllowed = "move"));
    }
    function $(y, b) {
      if (!t.editable) return;
      const w = y.dataTransfer?.getData("text/plain") || "";
      w && a("schedule", w, b);
    }
    function h(y) {
      return { "--rm-layer": y.color || "var(--rm-accent)" };
    }
    return (y, b) => (d(), v("div", Wt, [
      (d(!0), v(P, null, L(e.columns, (w) => (d(), v("section", {
        key: w.horizon,
        class: V(["rm-hz-col", { "is-droppable": e.editable }]),
        onDragover: b[0] || (b[0] = K(() => {
        }, ["prevent"])),
        onDrop: K((I) => $(I, w.horizon), ["prevent"])
      }, [
        o("header", Qt, [
          o("b", null, D(w.title), 1),
          o("span", null, D(w.hint), 1),
          o("em", null, D(w.count), 1)
        ]),
        (d(!0), v(P, null, L(w.groups, (I) => (d(), v(P, {
          key: I.layer.id
        }, [
          o("div", Zt, D(I.layer.title), 1),
          (d(!0), v(P, null, L(I.initiatives, (C) => (d(), v("article", {
            key: C.id,
            class: V(["rm-card", [l(C.id), { "rm-card--low": C.confidence === "low" }]]),
            style: J(h(I.layer)),
            role: "button",
            tabindex: "0",
            draggable: e.editable,
            onDragstart: (E) => u(E, C),
            onClick: (E) => a("select", "initiative", C.id),
            onKeydown: [
              Q(K((E) => a("select", "initiative", C.id), ["prevent"]), ["enter"]),
              Q(K((E) => a("select", "initiative", C.id), ["prevent"]), ["space"])
            ],
            onContextmenu: K((E) => a("context", E, "initiative", C.id), ["prevent"])
          }, [
            o("div", tn, [
              Y(ye, {
                status: C.status,
                color: I.layer.color
              }, null, 8, ["status", "color"]),
              o("span", null, D(C.title), 1)
            ]),
            o("div", nn, [
              o("span", on, [
                o("i", {
                  class: "rm-dot",
                  style: J({ "--rm-dot-color": I.layer.color || "var(--rm-accent)" })
                }, null, 4),
                de(D(I.layer.title), 1)
              ]),
              o("span", sn, D(C.size), 1),
              Y(Pe, {
                confidence: C.confidence
              }, null, 8, ["confidence"]),
              C.start_period ? (d(), v("span", rn, D(s(Ce)(C.start_period, e.periodKind)), 1)) : R("", !0)
            ])
          ], 46, en))), 128))
        ], 64))), 128)),
        w.groups.length ? R("", !0) : (d(), v("p", ln, "Nothing here."))
      ], 42, Jt))), 128))
    ]));
  }
}), un = [
  { label: "Accent", value: "var(--p-primary-color)" },
  { label: "Muted", value: "var(--p-text-muted-color)" },
  { label: "Soft accent", value: "color-mix(in srgb, var(--p-primary-color) 45%, var(--p-text-color))" },
  { label: "Medium accent", value: "color-mix(in srgb, var(--p-primary-color) 70%, var(--p-text-color))" },
  { label: "Strong accent", value: "color-mix(in srgb, var(--p-primary-color) 85%, var(--p-text-color))" }
];
function se(e) {
  const n = G(e.source());
  let t = !1, a = !1, l = [], u = 0, $ = 0;
  pe(
    [e.entityKey, e.source],
    ([C, E], [M]) => {
      if (C !== M) {
        $ += 1, t = !1, a = !1, l = [], n.value = E;
        return;
      }
      const S = l.findIndex((B) => B.value === E);
      S >= 0 && l.splice(0, S + 1), !t && !a && l.length === 0 && (n.value = E);
    }
  );
  function h() {
    t = !0;
  }
  function y(C) {
    n.value = C.target.value, a = !0;
  }
  function b(C, E, M) {
    if ($ !== E) return;
    const S = l.findIndex((B) => B.id === C);
    S >= 0 && l.splice(S, 1), a || (l.length > 0 ? n.value = l[l.length - 1].value : (!M || !t) && (n.value = e.source()));
  }
  function w(C) {
    const E = C.target.value, M = e.normalize ? e.normalize(E) : E, S = e.format ? e.format(M) : String(M), B = l.length ? l[l.length - 1].value : e.source();
    if (a = !1, S === B) {
      !t && l.length === 0 && (n.value = e.source());
      return;
    }
    const N = ++u, F = $;
    l.push({ id: N, value: S }), n.value = S;
    try {
      Promise.resolve(e.onCommit(M)).then(
        (U) => {
          b(N, F, U === !0);
        },
        () => {
          b(N, F, !1);
        }
      );
    } catch {
      b(N, F, !1);
    }
  }
  function I() {
    t = !1, !a && l.length === 0 && (n.value = e.source());
  }
  return Nt({
    value: n,
    onFocus: h,
    onInput: y,
    commit: w,
    onBlur: I
  });
}
const it = ["idea", "planned", "active", "done", "dropped"], dn = ["low", "med", "high"], cn = ["S", "M", "L", "XL"], mn = ["requires", "informs"], Ne = ["timeline", "horizons", "strata", "outcomes"], H = {
  LAYER_ADDED: "chestor.roadmap.events:layer.added",
  LAYER_UPDATED: "chestor.roadmap.events:layer.updated",
  LAYER_REMOVED: "chestor.roadmap.events:layer.removed",
  OUTCOME_ADDED: "chestor.roadmap.events:outcome.added",
  OUTCOME_UPDATED: "chestor.roadmap.events:outcome.updated",
  OUTCOME_REMOVED: "chestor.roadmap.events:outcome.removed",
  INITIATIVE_ADDED: "chestor.roadmap.events:initiative.added",
  INITIATIVE_UPDATED: "chestor.roadmap.events:initiative.updated",
  INITIATIVE_REMOVED: "chestor.roadmap.events:initiative.removed",
  DEPENDENCY_ADDED: "chestor.roadmap.events:dependency.added",
  DEPENDENCY_UPDATED: "chestor.roadmap.events:dependency.updated",
  DEPENDENCY_REMOVED: "chestor.roadmap.events:dependency.removed",
  MILESTONE_ADDED: "chestor.roadmap.events:milestone.added",
  MILESTONE_UPDATED: "chestor.roadmap.events:milestone.updated",
  MILESTONE_REMOVED: "chestor.roadmap.events:milestone.removed",
  SETTINGS_UPDATED: "chestor.roadmap.events:roadmap.settings-updated",
  LENS_STATE_SET: "chestor.roadmap.events:roadmap.lens-state-set"
}, vn = "chestor.roadmap:state", qe = {
  period_kind: "quarter",
  origin: "",
  columns: 5,
  default_lens: "timeline",
  lens_state: {}
}, fn = { class: "rm-form" }, pn = { class: "rm-field" }, yn = ["value", "disabled"], gn = { class: "rm-field" }, bn = ["value", "disabled"], hn = { class: "rm-field-row" }, kn = { class: "rm-field" }, $n = ["value", "disabled"], wn = ["value"], En = { class: "rm-field" }, Cn = ["value", "disabled"], In = ["value"], xn = { class: "rm-field-row" }, Dn = { class: "rm-field" }, Mn = ["value", "disabled"], _n = ["value"], Sn = { class: "rm-field" }, Tn = ["value", "disabled"], Nn = ["value"], An = { class: "rm-field" }, Pn = ["value", "disabled"], Ln = ["value"], On = { class: "rm-field-row" }, Bn = { class: "rm-field" }, Rn = ["value", "disabled"], Kn = ["value"], Fn = { class: "rm-field rm-field--narrow" }, zn = ["value", "disabled"], Un = { class: "rm-field" }, Yn = { class: "rm-field-value" }, Vn = ["value", "disabled"], qn = { class: "rm-field-row" }, Xn = { class: "rm-field" }, Gn = ["value", "disabled"], Hn = { class: "rm-field" }, jn = ["value", "disabled"], Wn = { class: "rm-chain" }, Jn = {
  key: 0,
  class: "rm-chain-empty"
}, Qn = ["onClick"], Zn = {
  key: 1,
  class: "rm-chain-empty"
}, ei = ["onClick"], ti = /* @__PURE__ */ re({
  __name: "InitiativeForm",
  props: {
    state: {},
    initiative: {},
    trace: {},
    editable: { type: Boolean },
    applyPatch: { type: Function }
  },
  emits: ["select"],
  setup(e, { emit: n }) {
    const t = e, a = n, l = A(() => t.state.settings.period_kind), u = A(() => nt(t.state.settings.origin, t.state.settings.columns, l.value)), $ = A(() => t.state.layers), h = A(() => t.state.outcomes);
    function y(T) {
      return t.state.initiatives.find((c) => c.id === T)?.title || "Unavailable initiative";
    }
    const b = A(() => [...t.trace.needs]), w = A(() => [...t.trace.unlocks]), I = () => t.initiative.id;
    function C(T) {
      return t.applyPatch(T);
    }
    const E = se({
      entityKey: I,
      source: () => t.initiative.title,
      onCommit: (T) => C({ title: T })
    }), M = se({
      entityKey: I,
      source: () => t.initiative.description,
      onCommit: (T) => C({ description: T })
    }), S = se({
      entityKey: I,
      source: () => String(t.initiative.span),
      normalize: (T) => Math.max(1, Math.round(Number(T) || 1)),
      format: String,
      onCommit: (T) => C({ span: T })
    }), B = se({
      entityKey: I,
      source: () => t.initiative.owner,
      onCommit: (T) => C({ owner: T })
    }), N = se({
      entityKey: I,
      source: () => t.initiative.tags.join(", "),
      normalize: (T) => T.split(",").map((c) => c.trim()).filter(Boolean),
      format: (T) => T.join(", "),
      onCommit: (T) => C({ tags: T })
    });
    function F(T, c) {
      C({ [c]: T.target.value });
    }
    function U(T) {
      const c = Math.min(1, Math.max(0, Number(T.target.value) / 100));
      C({ progress: c });
    }
    return (T, c) => (d(), v("div", fn, [
      o("label", pn, [
        c[30] || (c[30] = o("span", null, "Title", -1)),
        o("input", {
          class: "rm-input",
          type: "text",
          value: s(E).value,
          disabled: !e.editable,
          onFocus: c[0] || (c[0] = //@ts-ignore
          (...g) => s(E).onFocus && s(E).onFocus(...g)),
          onInput: c[1] || (c[1] = //@ts-ignore
          (...g) => s(E).onInput && s(E).onInput(...g)),
          onChange: c[2] || (c[2] = //@ts-ignore
          (...g) => s(E).commit && s(E).commit(...g)),
          onKeydown: c[3] || (c[3] = Q(K(
            //@ts-ignore
            (...g) => s(E).commit && s(E).commit(...g),
            ["prevent"]
          ), ["enter"])),
          onBlur: c[4] || (c[4] = //@ts-ignore
          (...g) => s(E).onBlur && s(E).onBlur(...g))
        }, null, 40, yn)
      ]),
      o("label", gn, [
        c[31] || (c[31] = o("span", null, "Description", -1)),
        o("textarea", {
          class: "rm-input rm-input--area",
          rows: "3",
          value: s(M).value,
          disabled: !e.editable,
          onFocus: c[5] || (c[5] = //@ts-ignore
          (...g) => s(M).onFocus && s(M).onFocus(...g)),
          onInput: c[6] || (c[6] = //@ts-ignore
          (...g) => s(M).onInput && s(M).onInput(...g)),
          onChange: c[7] || (c[7] = //@ts-ignore
          (...g) => s(M).commit && s(M).commit(...g)),
          onBlur: c[8] || (c[8] = //@ts-ignore
          (...g) => s(M).onBlur && s(M).onBlur(...g))
        }, null, 40, bn)
      ]),
      o("div", hn, [
        o("label", kn, [
          c[32] || (c[32] = o("span", null, "Layer", -1)),
          o("select", {
            class: "rm-input",
            value: e.initiative.layer_id,
            disabled: !e.editable,
            onChange: c[9] || (c[9] = (g) => F(g, "layer_id"))
          }, [
            (d(!0), v(P, null, L($.value, (g) => (d(), v("option", {
              key: g.id,
              value: g.id
            }, D(g.title), 9, wn))), 128))
          ], 40, $n)
        ]),
        o("label", En, [
          c[34] || (c[34] = o("span", null, "Outcome", -1)),
          o("select", {
            class: "rm-input",
            value: e.initiative.outcome_id,
            disabled: !e.editable,
            onChange: c[10] || (c[10] = (g) => F(g, "outcome_id"))
          }, [
            c[33] || (c[33] = o("option", { value: "" }, "— none —", -1)),
            (d(!0), v(P, null, L(h.value, (g) => (d(), v("option", {
              key: g.id,
              value: g.id
            }, D(g.title), 9, In))), 128))
          ], 40, Cn)
        ])
      ]),
      o("div", xn, [
        o("label", Dn, [
          c[35] || (c[35] = o("span", null, "Status", -1)),
          o("select", {
            class: "rm-input",
            value: e.initiative.status,
            disabled: !e.editable,
            onChange: c[11] || (c[11] = (g) => F(g, "status"))
          }, [
            (d(!0), v(P, null, L(s(it), (g) => (d(), v("option", {
              key: g,
              value: g
            }, D(g), 9, _n))), 128))
          ], 40, Mn)
        ]),
        o("label", Sn, [
          c[36] || (c[36] = o("span", null, "Size", -1)),
          o("select", {
            class: "rm-input",
            value: e.initiative.size,
            disabled: !e.editable,
            onChange: c[12] || (c[12] = (g) => F(g, "size"))
          }, [
            (d(!0), v(P, null, L(s(cn), (g) => (d(), v("option", {
              key: g,
              value: g
            }, D(g), 9, Nn))), 128))
          ], 40, Tn)
        ])
      ]),
      o("label", An, [
        o("span", null, [
          c[37] || (c[37] = de("Confidence ", -1)),
          Y(Pe, {
            confidence: e.initiative.confidence
          }, null, 8, ["confidence"])
        ]),
        o("select", {
          class: "rm-input",
          value: e.initiative.confidence,
          disabled: !e.editable,
          onChange: c[13] || (c[13] = (g) => F(g, "confidence"))
        }, [
          (d(!0), v(P, null, L(s(dn), (g) => (d(), v("option", {
            key: g,
            value: g
          }, D(g), 9, Ln))), 128))
        ], 40, Pn)
      ]),
      o("div", On, [
        o("label", Bn, [
          c[39] || (c[39] = o("span", null, "Start", -1)),
          o("select", {
            class: "rm-input",
            value: e.initiative.start_period,
            disabled: !e.editable,
            onChange: c[14] || (c[14] = (g) => F(g, "start_period"))
          }, [
            c[38] || (c[38] = o("option", { value: "" }, "— unscheduled —", -1)),
            (d(!0), v(P, null, L(u.value, (g) => (d(), v("option", {
              key: g,
              value: g
            }, D(s(Te)(g, l.value)), 9, Kn))), 128))
          ], 40, Rn)
        ]),
        o("label", Fn, [
          c[40] || (c[40] = o("span", null, "Span", -1)),
          o("input", {
            class: "rm-input",
            type: "number",
            min: "1",
            value: s(S).value,
            disabled: !e.editable,
            onFocus: c[15] || (c[15] = //@ts-ignore
            (...g) => s(S).onFocus && s(S).onFocus(...g)),
            onInput: c[16] || (c[16] = //@ts-ignore
            (...g) => s(S).onInput && s(S).onInput(...g)),
            onChange: c[17] || (c[17] = //@ts-ignore
            (...g) => s(S).commit && s(S).commit(...g)),
            onKeydown: c[18] || (c[18] = Q(K(
              //@ts-ignore
              (...g) => s(S).commit && s(S).commit(...g),
              ["prevent"]
            ), ["enter"])),
            onBlur: c[19] || (c[19] = //@ts-ignore
            (...g) => s(S).onBlur && s(S).onBlur(...g))
          }, null, 40, zn)
        ])
      ]),
      o("label", Un, [
        o("span", null, [
          c[41] || (c[41] = de("Progress ", -1)),
          o("em", Yn, D(Math.round((e.initiative.progress || 0) * 100)) + "%", 1)
        ]),
        o("input", {
          class: "rm-range",
          type: "range",
          min: "0",
          max: "100",
          step: "5",
          value: Math.round((e.initiative.progress || 0) * 100),
          disabled: !e.editable || e.initiative.status === "done",
          onChange: U
        }, null, 40, Vn)
      ]),
      o("div", qn, [
        o("label", Xn, [
          c[42] || (c[42] = o("span", null, "Owner", -1)),
          o("input", {
            class: "rm-input",
            type: "text",
            value: s(B).value,
            disabled: !e.editable,
            onFocus: c[20] || (c[20] = //@ts-ignore
            (...g) => s(B).onFocus && s(B).onFocus(...g)),
            onInput: c[21] || (c[21] = //@ts-ignore
            (...g) => s(B).onInput && s(B).onInput(...g)),
            onChange: c[22] || (c[22] = //@ts-ignore
            (...g) => s(B).commit && s(B).commit(...g)),
            onKeydown: c[23] || (c[23] = Q(K(
              //@ts-ignore
              (...g) => s(B).commit && s(B).commit(...g),
              ["prevent"]
            ), ["enter"])),
            onBlur: c[24] || (c[24] = //@ts-ignore
            (...g) => s(B).onBlur && s(B).onBlur(...g))
          }, null, 40, Gn)
        ]),
        o("label", Hn, [
          c[43] || (c[43] = o("span", null, "Tags", -1)),
          o("input", {
            class: "rm-input",
            type: "text",
            value: s(N).value,
            disabled: !e.editable,
            onFocus: c[25] || (c[25] = //@ts-ignore
            (...g) => s(N).onFocus && s(N).onFocus(...g)),
            onInput: c[26] || (c[26] = //@ts-ignore
            (...g) => s(N).onInput && s(N).onInput(...g)),
            onChange: c[27] || (c[27] = //@ts-ignore
            (...g) => s(N).commit && s(N).commit(...g)),
            onKeydown: c[28] || (c[28] = Q(K(
              //@ts-ignore
              (...g) => s(N).commit && s(N).commit(...g),
              ["prevent"]
            ), ["enter"])),
            onBlur: c[29] || (c[29] = //@ts-ignore
            (...g) => s(N).onBlur && s(N).onBlur(...g))
          }, null, 40, jn)
        ])
      ]),
      o("section", Wn, [
        c[44] || (c[44] = o("h4", null, "Needs", -1)),
        b.value.length ? R("", !0) : (d(), v("p", Jn, "Nothing — this can start on its own.")),
        (d(!0), v(P, null, L(b.value, (g) => (d(), v("button", {
          key: g,
          class: "rm-chain-row",
          onClick: (z) => a("select", "initiative", g)
        }, D(y(g)), 9, Qn))), 128)),
        c[45] || (c[45] = o("h4", null, "Unlocks", -1)),
        w.value.length ? R("", !0) : (d(), v("p", Zn, "Nothing depends on this yet.")),
        (d(!0), v(P, null, L(w.value, (g) => (d(), v("button", {
          key: g,
          class: "rm-chain-row",
          onClick: (z) => a("select", "initiative", g)
        }, D(y(g)), 9, ei))), 128))
      ])
    ]));
  }
}), ni = { class: "rm-legend" }, ii = { key: 0 }, oi = /* @__PURE__ */ re({
  __name: "Legend",
  props: {
    layers: {}
  },
  setup(e) {
    const n = {
      idea: "Idea — not a promise",
      planned: "Planned",
      active: "In progress",
      done: "Shipped",
      dropped: "Dropped"
    };
    return (t, a) => (d(), v("div", ni, [
      e.layers.length ? (d(), v("section", ii, [
        a[0] || (a[0] = o("h4", null, "Layers", -1)),
        (d(!0), v(P, null, L(e.layers, (l) => (d(), v("div", {
          key: l.id,
          class: "rm-legend-row"
        }, [
          o("i", {
            class: "rm-dot",
            style: J({ "--rm-dot-color": l.color || "var(--rm-accent)" })
          }, null, 4),
          o("span", null, D(l.title), 1)
        ]))), 128))
      ])) : R("", !0),
      o("section", null, [
        a[1] || (a[1] = o("h4", null, "Status", -1)),
        (d(!0), v(P, null, L(s(it), (l) => (d(), v("div", {
          key: l,
          class: "rm-legend-row"
        }, [
          Y(ye, { status: l }, null, 8, ["status"]),
          o("span", null, D(n[l]), 1)
        ]))), 128)),
        a[2] || (a[2] = o("div", { class: "rm-legend-row" }, [
          o("i", { class: "rm-swatch rm-swatch--low" }),
          o("span", null, "Low confidence")
        ], -1))
      ]),
      a[3] || (a[3] = o("p", { class: "rm-legend-hint" }, "Select an initiative to trace what it needs and what it unlocks across every lens.", -1))
    ]));
  }
}), si = { class: "rm-panel" }, ri = { class: "rm-panel-head" }, li = {
  key: 0,
  class: "rm-suggest"
}, ai = { class: "rm-suggest-actions" }, ui = ["disabled"], di = { class: "rm-panel-body" }, ci = {
  key: 1,
  class: "rm-form"
}, mi = { class: "rm-field" }, vi = ["value", "disabled"], fi = { class: "rm-field" }, pi = ["value", "disabled"], yi = { class: "rm-field-row" }, gi = { class: "rm-field" }, bi = ["value", "disabled"], hi = ["value"], ki = { class: "rm-field rm-field--narrow" }, $i = ["value", "disabled"], wi = {
  key: 2,
  class: "rm-form"
}, Ei = { class: "rm-field" }, Ci = ["value", "disabled"], Ii = { class: "rm-field" }, xi = ["value", "disabled"], Di = { class: "rm-field rm-field--narrow" }, Mi = ["value", "disabled"], _i = {
  key: 3,
  class: "rm-form"
}, Si = { class: "rm-field" }, Ti = ["value", "disabled"], Ni = { class: "rm-field" }, Ai = ["value", "disabled"], Pi = { class: "rm-field-row" }, Li = { class: "rm-field" }, Oi = ["value", "disabled"], Bi = ["value"], Ri = { class: "rm-field" }, Ki = ["value", "disabled"], Fi = ["value"], zi = {
  key: 0,
  class: "rm-chain"
}, Ui = ["onClick"], Yi = {
  key: 4,
  class: "rm-form"
}, Vi = { class: "rm-dep" }, qi = { class: "rm-field" }, Xi = ["value", "disabled"], Gi = ["value"], Hi = { class: "rm-field" }, ji = ["value", "disabled"], Wi = {
  key: 1,
  class: "rm-panel-foot"
}, Ji = /* @__PURE__ */ re({
  __name: "Inspector",
  props: {
    state: {},
    selection: {},
    trace: {},
    editable: { type: Boolean },
    suggestion: {},
    applyPatch: { type: Function }
  },
  emits: ["remove", "select", "apply-suggestion", "dismiss-suggestion", "close"],
  setup(e, { emit: n }) {
    const t = e, a = n, l = A(() => t.state.settings.period_kind), u = A(() => nt(t.state.settings.origin, t.state.settings.columns, l.value)), $ = A(() => t.selection?.kind === "initiative" && t.state.initiatives.find((p) => p.id === t.selection?.id) || null), h = A(() => t.selection?.kind === "layer" && t.state.layers.find((p) => p.id === t.selection?.id) || null), y = A(() => t.selection?.kind === "outcome" && t.state.outcomes.find((p) => p.id === t.selection?.id) || null), b = A(() => t.selection?.kind === "milestone" && t.state.milestones.find((p) => p.id === t.selection?.id) || null), w = A(() => t.selection?.kind === "dependency" && t.state.dependencies.find((p) => p.id === t.selection?.id) || null), I = {
      initiative: "Initiative",
      dependency: "Dependency",
      milestone: "Milestone",
      layer: "Layer",
      outcome: "Outcome"
    }, C = A(() => t.selection ? I[t.selection.kind] : "Roadmap");
    function E(p) {
      return t.state.initiatives.find((i) => i.id === p)?.title || "Initiative outside this view";
    }
    function M(p) {
      return t.selection ? t.applyPatch(t.selection.kind, t.selection.id, p) : Promise.resolve(!1);
    }
    function S(p, i) {
      M({ [i]: p.target.value });
    }
    const B = () => h.value?.id || "", N = se({
      entityKey: B,
      source: () => h.value?.title || "",
      onCommit: (p) => M({ title: p })
    }), F = se({
      entityKey: B,
      source: () => h.value?.description || "",
      onCommit: (p) => M({ description: p })
    }), U = se({
      entityKey: B,
      source: () => String(h.value?.sort_order ?? 0),
      normalize: (p) => Math.round(Number(p) || 0),
      format: String,
      onCommit: (p) => M({ sort_order: p })
    }), T = () => y.value?.id || "", c = se({
      entityKey: T,
      source: () => y.value?.title || "",
      onCommit: (p) => M({ title: p })
    }), g = se({
      entityKey: T,
      source: () => y.value?.description || "",
      onCommit: (p) => M({ description: p })
    }), z = se({
      entityKey: T,
      source: () => String(y.value?.sort_order ?? 0),
      normalize: (p) => Math.round(Number(p) || 0),
      format: String,
      onCommit: (p) => M({ sort_order: p })
    }), le = () => b.value?.id || "", j = se({
      entityKey: le,
      source: () => b.value?.title || "",
      onCommit: (p) => M({ title: p })
    }), W = se({
      entityKey: le,
      source: () => b.value?.description || "",
      onCommit: (p) => M({ description: p })
    }), Z = se({
      entityKey: () => w.value?.id || "",
      source: () => w.value?.note || "",
      onCommit: (p) => M({ note: p })
    }), x = A(() => {
      const p = t.suggestion;
      return p ? `Move to ${p.horizon} by starting in ${Te(p.period, l.value)}.` : "";
    });
    return (p, i) => (d(), v("aside", si, [
      o("header", ri, [
        o("h3", null, D(C.value), 1),
        o("button", {
          class: "rm-icon-btn",
          title: "Close panel",
          "aria-label": "Close panel",
          onClick: i[0] || (i[0] = (r) => a("close"))
        }, [
          Y(s(ne), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ])
      ]),
      e.suggestion ? (d(), v("div", li, [
        o("p", null, D(x.value), 1),
        o("div", ai, [
          o("button", {
            class: "rm-btn rm-btn--primary rm-btn--mini",
            disabled: !e.editable,
            onClick: i[1] || (i[1] = (r) => a("apply-suggestion"))
          }, "Set start", 8, ui),
          o("button", {
            class: "rm-btn rm-btn--mini",
            onClick: i[2] || (i[2] = (r) => a("dismiss-suggestion"))
          }, "Keep as is")
        ])
      ])) : R("", !0),
      o("div", di, [
        $.value ? (d(), ce(ti, {
          key: 0,
          state: e.state,
          initiative: $.value,
          trace: e.trace,
          editable: e.editable,
          "apply-patch": M,
          onSelect: i[3] || (i[3] = (r, X) => a("select", r, X))
        }, null, 8, ["state", "initiative", "trace", "editable"])) : h.value ? (d(), v("div", ci, [
          o("label", mi, [
            i[55] || (i[55] = o("span", null, "Title", -1)),
            o("input", {
              class: "rm-input",
              type: "text",
              value: s(N).value,
              disabled: !e.editable,
              onFocus: i[4] || (i[4] = //@ts-ignore
              (...r) => s(N).onFocus && s(N).onFocus(...r)),
              onInput: i[5] || (i[5] = //@ts-ignore
              (...r) => s(N).onInput && s(N).onInput(...r)),
              onChange: i[6] || (i[6] = //@ts-ignore
              (...r) => s(N).commit && s(N).commit(...r)),
              onKeydown: i[7] || (i[7] = Q(K(
                //@ts-ignore
                (...r) => s(N).commit && s(N).commit(...r),
                ["prevent"]
              ), ["enter"])),
              onBlur: i[8] || (i[8] = //@ts-ignore
              (...r) => s(N).onBlur && s(N).onBlur(...r))
            }, null, 40, vi)
          ]),
          o("label", fi, [
            i[56] || (i[56] = o("span", null, "Description", -1)),
            o("input", {
              class: "rm-input",
              type: "text",
              value: s(F).value,
              disabled: !e.editable,
              onFocus: i[9] || (i[9] = //@ts-ignore
              (...r) => s(F).onFocus && s(F).onFocus(...r)),
              onInput: i[10] || (i[10] = //@ts-ignore
              (...r) => s(F).onInput && s(F).onInput(...r)),
              onChange: i[11] || (i[11] = //@ts-ignore
              (...r) => s(F).commit && s(F).commit(...r)),
              onKeydown: i[12] || (i[12] = Q(K(
                //@ts-ignore
                (...r) => s(F).commit && s(F).commit(...r),
                ["prevent"]
              ), ["enter"])),
              onBlur: i[13] || (i[13] = //@ts-ignore
              (...r) => s(F).onBlur && s(F).onBlur(...r))
            }, null, 40, pi)
          ]),
          o("div", yi, [
            o("label", gi, [
              i[57] || (i[57] = o("span", null, "Colour", -1)),
              o("select", {
                class: "rm-input",
                value: h.value.color || "var(--p-text-muted-color)",
                disabled: !e.editable,
                onChange: i[14] || (i[14] = (r) => S(r, "color"))
              }, [
                (d(!0), v(P, null, L(s(un), (r) => (d(), v("option", {
                  key: r.value,
                  value: r.value
                }, D(r.label), 9, hi))), 128))
              ], 40, bi)
            ]),
            o("label", ki, [
              i[58] || (i[58] = o("span", null, "Order", -1)),
              o("input", {
                class: "rm-input",
                type: "number",
                value: s(U).value,
                disabled: !e.editable,
                onFocus: i[15] || (i[15] = //@ts-ignore
                (...r) => s(U).onFocus && s(U).onFocus(...r)),
                onInput: i[16] || (i[16] = //@ts-ignore
                (...r) => s(U).onInput && s(U).onInput(...r)),
                onChange: i[17] || (i[17] = //@ts-ignore
                (...r) => s(U).commit && s(U).commit(...r)),
                onKeydown: i[18] || (i[18] = Q(K(
                  //@ts-ignore
                  (...r) => s(U).commit && s(U).commit(...r),
                  ["prevent"]
                ), ["enter"])),
                onBlur: i[19] || (i[19] = //@ts-ignore
                (...r) => s(U).onBlur && s(U).onBlur(...r))
              }, null, 40, $i)
            ])
          ]),
          i[59] || (i[59] = o("p", { class: "rm-note" }, "Order runs bottom to top: the foundation is 0.", -1))
        ])) : y.value ? (d(), v("div", wi, [
          o("label", Ei, [
            i[60] || (i[60] = o("span", null, "Title", -1)),
            o("input", {
              class: "rm-input",
              type: "text",
              value: s(c).value,
              disabled: !e.editable,
              onFocus: i[20] || (i[20] = //@ts-ignore
              (...r) => s(c).onFocus && s(c).onFocus(...r)),
              onInput: i[21] || (i[21] = //@ts-ignore
              (...r) => s(c).onInput && s(c).onInput(...r)),
              onChange: i[22] || (i[22] = //@ts-ignore
              (...r) => s(c).commit && s(c).commit(...r)),
              onKeydown: i[23] || (i[23] = Q(K(
                //@ts-ignore
                (...r) => s(c).commit && s(c).commit(...r),
                ["prevent"]
              ), ["enter"])),
              onBlur: i[24] || (i[24] = //@ts-ignore
              (...r) => s(c).onBlur && s(c).onBlur(...r))
            }, null, 40, Ci)
          ]),
          o("label", Ii, [
            i[61] || (i[61] = o("span", null, "Why it exists", -1)),
            o("textarea", {
              class: "rm-input rm-input--area",
              rows: "3",
              value: s(g).value,
              disabled: !e.editable,
              onFocus: i[25] || (i[25] = //@ts-ignore
              (...r) => s(g).onFocus && s(g).onFocus(...r)),
              onInput: i[26] || (i[26] = //@ts-ignore
              (...r) => s(g).onInput && s(g).onInput(...r)),
              onChange: i[27] || (i[27] = //@ts-ignore
              (...r) => s(g).commit && s(g).commit(...r)),
              onBlur: i[28] || (i[28] = //@ts-ignore
              (...r) => s(g).onBlur && s(g).onBlur(...r))
            }, null, 40, xi)
          ]),
          o("label", Di, [
            i[62] || (i[62] = o("span", null, "Order", -1)),
            o("input", {
              class: "rm-input",
              type: "number",
              value: s(z).value,
              disabled: !e.editable,
              onFocus: i[29] || (i[29] = //@ts-ignore
              (...r) => s(z).onFocus && s(z).onFocus(...r)),
              onInput: i[30] || (i[30] = //@ts-ignore
              (...r) => s(z).onInput && s(z).onInput(...r)),
              onChange: i[31] || (i[31] = //@ts-ignore
              (...r) => s(z).commit && s(z).commit(...r)),
              onKeydown: i[32] || (i[32] = Q(K(
                //@ts-ignore
                (...r) => s(z).commit && s(z).commit(...r),
                ["prevent"]
              ), ["enter"])),
              onBlur: i[33] || (i[33] = //@ts-ignore
              (...r) => s(z).onBlur && s(z).onBlur(...r))
            }, null, 40, Mi)
          ])
        ])) : b.value ? (d(), v("div", _i, [
          o("label", Si, [
            i[63] || (i[63] = o("span", null, "Title", -1)),
            o("input", {
              class: "rm-input",
              type: "text",
              value: s(j).value,
              disabled: !e.editable,
              onFocus: i[34] || (i[34] = //@ts-ignore
              (...r) => s(j).onFocus && s(j).onFocus(...r)),
              onInput: i[35] || (i[35] = //@ts-ignore
              (...r) => s(j).onInput && s(j).onInput(...r)),
              onChange: i[36] || (i[36] = //@ts-ignore
              (...r) => s(j).commit && s(j).commit(...r)),
              onKeydown: i[37] || (i[37] = Q(K(
                //@ts-ignore
                (...r) => s(j).commit && s(j).commit(...r),
                ["prevent"]
              ), ["enter"])),
              onBlur: i[38] || (i[38] = //@ts-ignore
              (...r) => s(j).onBlur && s(j).onBlur(...r))
            }, null, 40, Ti)
          ]),
          o("label", Ni, [
            i[64] || (i[64] = o("span", null, "Description", -1)),
            o("input", {
              class: "rm-input",
              type: "text",
              value: s(W).value,
              disabled: !e.editable,
              onFocus: i[39] || (i[39] = //@ts-ignore
              (...r) => s(W).onFocus && s(W).onFocus(...r)),
              onInput: i[40] || (i[40] = //@ts-ignore
              (...r) => s(W).onInput && s(W).onInput(...r)),
              onChange: i[41] || (i[41] = //@ts-ignore
              (...r) => s(W).commit && s(W).commit(...r)),
              onKeydown: i[42] || (i[42] = Q(K(
                //@ts-ignore
                (...r) => s(W).commit && s(W).commit(...r),
                ["prevent"]
              ), ["enter"])),
              onBlur: i[43] || (i[43] = //@ts-ignore
              (...r) => s(W).onBlur && s(W).onBlur(...r))
            }, null, 40, Ai)
          ]),
          o("div", Pi, [
            o("label", Li, [
              i[65] || (i[65] = o("span", null, "Period", -1)),
              o("select", {
                class: "rm-input",
                value: b.value.period,
                disabled: !e.editable,
                onChange: i[44] || (i[44] = (r) => S(r, "period"))
              }, [
                (d(!0), v(P, null, L(u.value, (r) => (d(), v("option", {
                  key: r,
                  value: r
                }, D(s(Te)(r, l.value)), 9, Bi))), 128))
              ], 40, Oi)
            ]),
            o("label", Ri, [
              i[67] || (i[67] = o("span", null, "Layer", -1)),
              o("select", {
                class: "rm-input",
                value: b.value.layer_id,
                disabled: !e.editable,
                onChange: i[45] || (i[45] = (r) => S(r, "layer_id"))
              }, [
                i[66] || (i[66] = o("option", { value: "" }, "— all layers —", -1)),
                (d(!0), v(P, null, L(e.state.layers, (r) => (d(), v("option", {
                  key: r.id,
                  value: r.id
                }, D(r.title), 9, Fi))), 128))
              ], 40, Ki)
            ])
          ]),
          b.value.initiative_ids.length ? (d(), v("section", zi, [
            i[68] || (i[68] = o("h4", null, "Marks", -1)),
            (d(!0), v(P, null, L(b.value.initiative_ids, (r) => (d(), v("button", {
              key: r,
              class: "rm-chain-row",
              onClick: (X) => a("select", "initiative", r)
            }, D(E(r)), 9, Ui))), 128))
          ])) : R("", !0)
        ])) : w.value ? (d(), v("div", Yi, [
          o("div", Vi, [
            o("button", {
              class: "rm-chain-row",
              onClick: i[46] || (i[46] = (r) => a("select", "initiative", w.value.from_id))
            }, D(E(w.value.from_id)), 1),
            i[69] || (i[69] = o("span", { class: "rm-dep-arrow" }, "unlocks", -1)),
            o("button", {
              class: "rm-chain-row",
              onClick: i[47] || (i[47] = (r) => a("select", "initiative", w.value.to_id))
            }, D(E(w.value.to_id)), 1)
          ]),
          o("label", qi, [
            i[70] || (i[70] = o("span", null, "Kind", -1)),
            o("select", {
              class: "rm-input",
              value: w.value.kind,
              disabled: !e.editable,
              onChange: i[48] || (i[48] = (r) => S(r, "kind"))
            }, [
              (d(!0), v(P, null, L(s(mn), (r) => (d(), v("option", {
                key: r,
                value: r
              }, D(r), 9, Gi))), 128))
            ], 40, Xi)
          ]),
          o("label", Hi, [
            i[71] || (i[71] = o("span", null, "Note", -1)),
            o("input", {
              class: "rm-input",
              type: "text",
              value: s(Z).value,
              disabled: !e.editable,
              onFocus: i[49] || (i[49] = //@ts-ignore
              (...r) => s(Z).onFocus && s(Z).onFocus(...r)),
              onInput: i[50] || (i[50] = //@ts-ignore
              (...r) => s(Z).onInput && s(Z).onInput(...r)),
              onChange: i[51] || (i[51] = //@ts-ignore
              (...r) => s(Z).commit && s(Z).commit(...r)),
              onKeydown: i[52] || (i[52] = Q(K(
                //@ts-ignore
                (...r) => s(Z).commit && s(Z).commit(...r),
                ["prevent"]
              ), ["enter"])),
              onBlur: i[53] || (i[53] = //@ts-ignore
              (...r) => s(Z).onBlur && s(Z).onBlur(...r))
            }, null, 40, ji)
          ]),
          i[72] || (i[72] = o("p", { class: "rm-note" }, "Only a requires edge sits on the critical path; informs is advisory.", -1))
        ])) : (d(), ce(oi, {
          key: 5,
          layers: e.state.layers
        }, null, 8, ["layers"]))
      ]),
      e.selection && e.editable ? (d(), v("footer", Wi, [
        o("button", {
          class: "rm-btn rm-btn--danger",
          onClick: i[54] || (i[54] = (r) => a("remove", e.selection.kind, e.selection.id))
        }, [
          Y(s(ne), {
            icon: "tabler:trash",
            "aria-hidden": "true"
          }),
          de("Remove " + D(C.value.toLowerCase()), 1)
        ])
      ])) : R("", !0)
    ]));
  }
});
function Qi(e) {
  return e.status === "done" ? 1 : e.status === "active" ? ot(e.progress) : 0;
}
function ot(e) {
  const n = Number(e);
  return Number.isFinite(n) ? Math.min(1, Math.max(0, n)) : 0;
}
function Xe(e) {
  const n = e.filter((a) => a.status !== "dropped");
  return n.length ? n.reduce((a, l) => a + Qi(l), 0) / n.length : 0;
}
function Zi(e, n = {}) {
  const t = e.settings.period_kind, a = (h, y) => {
    const b = ie(h.start_period, t), w = ie(y.start_period, t);
    return b !== w ? (b ?? Number.MAX_SAFE_INTEGER) - (w ?? Number.MAX_SAFE_INTEGER) : h.sort_order - y.sort_order || h.title.localeCompare(y.title);
  }, l = e.outcomes.map((h) => {
    const y = e.initiatives.filter((b) => b.outcome_id === h.id).sort(a);
    return { outcome: h, initiatives: y, progress: Xe(y) };
  });
  n.sortByProgress && l.sort((h, y) => y.progress - h.progress);
  const u = new Set(e.outcomes.map((h) => h.id)), $ = e.initiatives.filter((h) => !h.outcome_id || !u.has(h.outcome_id)).sort(a);
  return $.length && l.push({ outcome: null, initiatives: $, progress: Xe($) }), l;
}
function Ge(e) {
  return Math.round(ot(e) * 100);
}
const eo = { class: "rm-oc" }, to = ["role", "tabindex", "onClick", "onKeydown", "onContextmenu"], no = { class: "rm-obj-why" }, io = { class: "rm-meter" }, oo = { class: "rm-meter-track" }, so = { class: "rm-meter-value" }, ro = { class: "rm-bets" }, lo = ["onClick", "onKeydown", "onContextmenu"], ao = { class: "rm-bet-line" }, uo = { class: "rm-bet-title" }, co = { class: "rm-bet-period" }, mo = {
  key: 0,
  class: "rm-bet rm-bet--empty"
}, vo = /* @__PURE__ */ re({
  __name: "OutcomesLens",
  props: {
    cards: {},
    layers: {},
    periodKind: {},
    selectedId: {},
    trace: {}
  },
  emits: ["select", "context"],
  setup(e, { emit: n }) {
    const t = e, a = n;
    function l($) {
      return t.layers.find((h) => h.id === $);
    }
    function u($) {
      return t.trace.selected ? {
        "is-sel": $ === t.trace.selected,
        "is-need": t.trace.needs.has($),
        "is-unlock": t.trace.unlocks.has($),
        "is-dim": !t.trace.chain.has($)
      } : {};
    }
    return ($, h) => (d(), v("div", eo, [
      (d(!0), v(P, null, L(e.cards, (y) => (d(), v("section", {
        key: y.outcome?.id || "unfiled",
        class: "rm-obj"
      }, [
        o("header", {
          class: V(["rm-obj-head", { "is-clickable": !!y.outcome }]),
          role: y.outcome ? "button" : void 0,
          tabindex: y.outcome ? 0 : void 0,
          onClick: (b) => y.outcome && a("select", "outcome", y.outcome.id),
          onKeydown: Q(K((b) => y.outcome && a("select", "outcome", y.outcome.id), ["prevent"]), ["enter"]),
          onContextmenu: K((b) => y.outcome && a("context", b, "outcome", y.outcome.id), ["prevent"])
        }, [
          o("h3", null, D(y.outcome ? y.outcome.title : "Unfiled bets"), 1),
          o("p", no, D(y.outcome ? y.outcome.description : "Work that serves no stated outcome."), 1)
        ], 42, to),
        o("div", io, [
          o("span", oo, [
            o("span", {
              class: "rm-meter-fill",
              style: J({ width: `${s(Ge)(y.progress)}%` })
            }, null, 4)
          ]),
          o("span", so, D(s(Ge)(y.progress)) + "%", 1)
        ]),
        o("ul", ro, [
          (d(!0), v(P, null, L(y.initiatives, (b) => (d(), v("li", {
            key: b.id,
            class: V(["rm-bet", u(b.id)]),
            style: J({ "--rm-layer": l(b.layer_id)?.color || "var(--rm-accent)" }),
            role: "button",
            tabindex: "0",
            onClick: (w) => a("select", "initiative", b.id),
            onKeydown: Q(K((w) => a("select", "initiative", b.id), ["prevent"]), ["enter"]),
            onContextmenu: K((w) => a("context", w, "initiative", b.id), ["prevent"])
          }, [
            Y(ye, {
              status: b.status,
              color: l(b.layer_id)?.color
            }, null, 8, ["status", "color"]),
            o("span", ao, [
              o("i", {
                class: "rm-dot",
                style: J({ "--rm-dot-color": l(b.layer_id)?.color || "var(--rm-accent)" })
              }, null, 4),
              o("span", uo, D(b.title), 1),
              Y(Pe, {
                confidence: b.confidence
              }, null, 8, ["confidence"])
            ]),
            o("span", co, D(b.start_period ? s(Ce)(b.start_period, e.periodKind) : "—"), 1)
          ], 46, lo))), 128)),
          y.initiatives.length ? R("", !0) : (d(), v("li", mo, "No bets filed here yet."))
        ])
      ]))), 128))
    ]));
  }
});
function fo(e, n, t) {
  if (t === "vertical") {
    const y = e.x + e.width / 2, b = e.y, w = n.x + n.width / 2, I = n.y + n.height, C = (b + I) / 2;
    return `M${ee(y)},${ee(b)} C${ee(y)},${ee(C)} ${ee(w)},${ee(C)} ${ee(w)},${ee(I)}`;
  }
  const a = e.x + e.width, l = e.y + e.height / 2, u = n.x, $ = n.y + n.height / 2, h = Math.max(16, (u - a) / 2);
  return `M${ee(a)},${ee(l)} C${ee(a + h)},${ee(l)} ${ee(u - h)},${ee($)} ${ee(u)},${ee($)}`;
}
function ee(e) {
  return Math.round(e * 100) / 100;
}
function st(e, n, t) {
  const a = t.chain, l = t.selectedOnly || "", u = [];
  for (const $ of e || []) {
    if (l && $.from_id !== l && $.to_id !== l) continue;
    const h = n.get($.from_id), y = n.get($.to_id);
    !h || !y || u.push({
      id: $.id,
      d: fo(h, y, t.orientation),
      kind: $.kind,
      hot: !!(a && a.has($.from_id) && a.has($.to_id))
    });
  }
  return u;
}
function po(e, n = {}) {
  const t = e.settings.period_kind, a = [...e.layers].sort((u, $) => $.sort_order - u.sort_order || $.title.localeCompare(u.title)), l = n.rank;
  return a.map((u) => {
    const $ = e.initiatives.filter((h) => h.layer_id === u.id && (n.includeDropped || h.status !== "dropped")).sort((h, y) => {
      if (l) {
        const I = (l.get(y.id) ?? 0) - (l.get(h.id) ?? 0);
        if (I) return I;
      }
      const b = ie(h.start_period, t), w = ie(y.start_period, t);
      return b !== w ? (b ?? Number.MAX_SAFE_INTEGER) - (w ?? Number.MAX_SAFE_INTEGER) : h.sort_order - y.sort_order || h.title.localeCompare(y.title);
    });
    return { layer: u, initiatives: $ };
  });
}
function yo(e, n = {}) {
  return (e || []).filter((t) => t.kind === "requires" || n.includeInforms && t.kind === "informs");
}
function go(e, n, t) {
  return st(e, n, { orientation: "vertical", chain: t });
}
const bo = {
  class: "rm-overlay",
  "aria-hidden": "true"
}, ho = ["d"], ko = { class: "rm-stratum-lab" }, $o = { key: 0 }, wo = { class: "rm-stratum-pills" }, Eo = ["data-initiative-id", "title", "onClick", "onContextmenu"], Co = {
  key: 0,
  class: "rm-pill-rank"
}, Io = {
  key: 0,
  class: "rm-stratum-empty"
}, xo = /* @__PURE__ */ re({
  __name: "StrataLens",
  props: {
    bands: {},
    edges: {},
    selectedId: {},
    trace: {},
    ranks: {}
  },
  emits: ["select", "context"],
  setup(e, { emit: n }) {
    const t = e, a = n, l = G(null), u = G(/* @__PURE__ */ new Map());
    function $() {
      const w = l.value;
      if (!w) {
        u.value = /* @__PURE__ */ new Map();
        return;
      }
      const I = w.getBoundingClientRect(), C = /* @__PURE__ */ new Map();
      for (const E of Array.from(w.querySelectorAll("[data-initiative-id]"))) {
        const M = E.dataset.initiativeId || "";
        if (!M) continue;
        const S = E.getBoundingClientRect();
        C.set(M, { id: M, x: S.left - I.left, y: S.top - I.top, width: S.width, height: S.height });
      }
      u.value = C;
    }
    const h = A(() => go(t.edges, u.value, t.trace.chain));
    let y = null;
    pe(l, (w) => {
      y?.disconnect(), y = null, !(!w || typeof ResizeObserver > "u") && (y = new ResizeObserver(() => $()), y.observe(w));
    }, { immediate: !0 }), pe(() => t.bands, () => {
      ge($);
    }, { immediate: !0 }), Ee(() => {
      y?.disconnect(), y = null;
    });
    function b(w) {
      return t.trace.selected ? {
        "is-sel": w === t.trace.selected,
        "is-need": t.trace.needs.has(w),
        "is-unlock": t.trace.unlocks.has(w),
        "is-dim": !t.trace.chain.has(w)
      } : {};
    }
    return (w, I) => (d(), v("div", {
      class: "rm-strata",
      ref_key: "rootEl",
      ref: l
    }, [
      (d(), v("svg", bo, [
        (d(!0), v(P, null, L(h.value, (C) => (d(), v("path", {
          key: C.id,
          d: C.d,
          class: V([`rm-edge--${C.kind}`, { "is-hot": C.hot }])
        }, null, 10, ho))), 128))
      ])),
      (d(!0), v(P, null, L(e.bands, (C) => (d(), v("div", {
        key: C.layer.id,
        class: "rm-stratum"
      }, [
        o("div", ko, [
          o("i", {
            class: "rm-dot",
            style: J({ "--rm-dot-color": C.layer.color || "var(--rm-accent)" })
          }, null, 4),
          o("div", null, [
            de(D(C.layer.title) + " ", 1),
            C.layer.description ? (d(), v("small", $o, D(C.layer.description), 1)) : R("", !0)
          ])
        ]),
        o("div", wo, [
          (d(!0), v(P, null, L(C.initiatives, (E) => (d(), v("button", {
            key: E.id,
            class: V(["rm-pill", [`rm-pill--${E.status}`, b(E.id), { "rm-pill--low": E.confidence === "low" }]]),
            style: J({ "--rm-layer": C.layer.color || "var(--rm-accent)" }),
            "data-initiative-id": E.id,
            title: e.ranks && e.ranks.get(E.id) ? `${E.title} — blocks ${e.ranks.get(E.id)}` : E.title,
            onClick: (M) => a("select", "initiative", E.id),
            onContextmenu: K((M) => a("context", M, "initiative", E.id), ["prevent"])
          }, [
            Y(ye, {
              status: E.status
            }, null, 8, ["status"]),
            o("span", null, D(E.title), 1),
            e.ranks && e.ranks.get(E.id) ? (d(), v("em", Co, D(e.ranks.get(E.id)), 1)) : R("", !0)
          ], 46, Eo))), 128)),
          C.initiatives.length ? R("", !0) : (d(), v("span", Io, "No work in this layer."))
        ])
      ]))), 128))
    ], 512));
  }
});
function rt(e, n, t, a, l = 0.5) {
  const u = ie(e, a);
  if (u === null || t <= 0) return null;
  const $ = (u - n + l) / t;
  return $ < 0 || $ > 1 ? null : $;
}
function Do(e) {
  return typeof e != "number" || !Number.isFinite(e) ? 0.5 : Math.min(1, Math.max(0, e));
}
function Mo(e, n) {
  const t = [], a = [];
  for (const l of e) {
    const u = ie(l.start_period, n);
    if (u === null) {
      a.push(l);
      continue;
    }
    const $ = Math.max(1, Math.round(l.span) || 1);
    t.push({ initiative: l, start: u, end: u + $ - 1 });
  }
  return t.sort((l, u) => l.start - u.start || u.end - u.start - (l.end - l.start) || l.initiative.title.localeCompare(u.initiative.title)), { placed: t, unscheduled: a };
}
function _o(e) {
  const n = [];
  for (const t of e) {
    let a = n.find((l) => l.every((u) => t.start > u.end || t.end < u.start));
    a || (a = [], n.push(a)), a.push(t);
  }
  return n;
}
function So(e, n, t, a) {
  const l = /* @__PURE__ */ new Map();
  for (const h of e || []) {
    if (n === null) continue;
    const y = l.get(h.period);
    if (y) {
      y.group.push(h);
      continue;
    }
    const b = rt(h.period, n, t, a);
    b !== null && l.set(h.period, { left: b, group: [h] });
  }
  const u = [];
  let $ = 1;
  for (const [h, { left: y, group: b }] of l)
    b.sort((w, I) => w.title.localeCompare(I.title) || w.id.localeCompare(I.id)), $ = Math.max($, b.length), b.forEach((w, I) => u.push({ milestone: w, period: h, row: I, left: y }));
  return { marks: u, rows: $ };
}
function To(e, n = {}) {
  const t = e.settings.period_kind, a = ie(e.settings.origin, t), l = Math.max(1, Math.floor(e.settings.columns) || 0), $ = jt(e.settings.origin, l, t).map((E, M) => ({
    key: E,
    label: Ce(E, t),
    index: (a ?? 0) + M,
    current: E === e.current_period
  })), h = a ?? 0, y = h + l - 1, b = e.initiatives.filter((E) => n.includeDropped || E.status !== "dropped"), w = e.layers.map((E) => {
    const M = b.filter((T) => T.layer_id === E.id), { placed: S, unscheduled: B } = Mo(M, t), N = S.filter((T) => T.end >= h && T.start <= y), F = S.filter((T) => T.end < h || T.start > y).map((T) => T.initiative), U = _o(N).map((T) => T.map((c) => {
      const g = Math.max(c.start, h), z = Math.min(c.end, y);
      return {
        initiative: c.initiative,
        colStart: g - h + 1,
        span: z - g + 1,
        clippedStart: c.start < h,
        clippedEnd: c.end > y
      };
    }));
    return { layer: E, rows: U, unscheduled: B, offscreen: F };
  }), I = So(e.milestones, a, l, t), C = a === null ? null : rt(e.current_period, a, l, t, Do(e.current_position));
  return { columns: $, lanes: w, milestones: I.marks, milestoneRows: I.rows, todayPosition: C };
}
function No(e, n, t, a) {
  return t ? st(e, n, { orientation: "horizontal", selectedOnly: t, chain: a }) : [];
}
function Ao(e, n) {
  return !Number.isFinite(n) || n <= 0 ? 0 : Math.round(e / n);
}
function _e(e) {
  const n = Ao(e.dx, e.columnWidth), t = Math.max(1, Math.round(e.span) || 1);
  if (e.mode === "resize") {
    const u = Math.max(1, e.windowEnd - e.startIndex + 1);
    return { startIndex: e.startIndex, span: Math.min(u, Math.max(1, t + n)) };
  }
  const a = Math.max(e.windowStart, e.windowEnd - t + 1);
  return { startIndex: Math.min(a, Math.max(e.windowStart, e.startIndex + n)), span: t };
}
function Po(e, n) {
  if (!e.length) return null;
  for (const l of e) if (n >= l.top && n < l.bottom) return l.layerId;
  let t = e[0], a = 1 / 0;
  for (const l of e) {
    const u = n < l.top ? l.top - n : n - l.bottom;
    u < a && (a = u, t = l);
  }
  return t.layerId;
}
const Lo = { class: "rm-tl-head" }, Oo = ["title", "aria-label", "onClick", "onContextmenu"], Bo = { class: "rm-tl-lab" }, Ro = { key: 0 }, Ko = { class: "rm-tl-rows" }, Fo = ["data-initiative-id", "title", "onPointerdown", "onClick", "onKeydown", "onContextmenu"], zo = { class: "rm-bar-title" }, Uo = { class: "rm-bar-size" }, Yo = ["aria-label", "onPointerdown"], Vo = {
  key: 0,
  class: "rm-tl-row rm-tl-row--empty"
}, qo = {
  key: 0,
  class: "rm-tl-aside"
}, Xo = ["title", "onClick", "onContextmenu"], Go = ["title", "onClick"], Ho = {
  class: "rm-overlay",
  "aria-hidden": "true"
}, jo = ["d"], Wo = /* @__PURE__ */ re({
  __name: "TimelineLens",
  props: {
    state: {},
    model: {},
    selectedId: {},
    trace: {},
    editable: { type: Boolean },
    compact: { type: Boolean }
  },
  emits: ["select", "place", "context"],
  setup(e, { emit: n }) {
    const t = e, a = n, l = G(null), u = /* @__PURE__ */ new Map(), $ = G(/* @__PURE__ */ new Map()), h = A(() => t.state.settings.period_kind), y = A(() => ie(t.state.settings.origin, h.value) ?? 0), b = A(() => Math.max(1, t.model.columns.length)), w = A(() => ({ "--rm-cols": String(b.value) })), I = G(null);
    let C = 0;
    function E(x) {
      Date.now() < C || a("select", "initiative", x);
    }
    function M(x, p) {
      p instanceof HTMLElement ? u.set(x, p) : u.delete(x);
    }
    function S() {
      const x = l.value;
      if (!x) {
        $.value = /* @__PURE__ */ new Map();
        return;
      }
      const p = x.getBoundingClientRect(), i = /* @__PURE__ */ new Map();
      for (const r of Array.from(x.querySelectorAll("[data-initiative-id]"))) {
        const X = r.dataset.initiativeId || "";
        if (!X) continue;
        const O = r.getBoundingClientRect();
        i.set(X, { id: X, x: O.left - p.left, y: O.top - p.top, width: O.width, height: O.height });
      }
      $.value = i;
    }
    const B = A(() => No(t.state.dependencies, $.value, t.selectedId, t.trace.chain));
    let N = null;
    pe(l, (x) => {
      N?.disconnect(), N = null, !(!x || typeof ResizeObserver > "u") && (N = new ResizeObserver(() => S()), N.observe(x));
    }, { immediate: !0 }), pe([() => t.model, () => t.selectedId], () => {
      ge(S);
    }, { immediate: !0, deep: !1 }), Ee(() => {
      N?.disconnect(), N = null, W(!1);
    });
    function F(x) {
      const p = I.value, r = {
        "--rm-layer": t.state.layers.find((te) => te.id === x.initiative.layer_id)?.color || "var(--rm-accent)",
        "--rm-progress": `${Math.round((x.initiative.progress || 0) * 100)}%`,
        gridColumn: `${x.colStart} / span ${x.span}`
      };
      if (!p || p.id !== x.initiative.id) return r;
      if (p.mode === "resize") {
        const te = _e(U(p));
        return r.gridColumn = `${x.colStart} / span ${Math.max(1, Math.min(b.value - x.colStart + 1, te.span))}`, r;
      }
      const O = (_e(U(p)).startIndex - p.startIndex) * p.columnWidth;
      return r.transform = `translate(${O}px, ${p.dy}px)`, r;
    }
    function U(x) {
      return {
        mode: x.mode,
        startIndex: x.startIndex,
        span: x.span,
        dx: x.dx,
        columnWidth: x.columnWidth,
        windowStart: y.value,
        windowEnd: y.value + b.value - 1
      };
    }
    function T() {
      const x = l.value;
      if (!x) return [];
      const p = x.getBoundingClientRect(), i = [];
      for (const r of t.state.layers) {
        const X = u.get(r.id);
        if (!X) continue;
        const O = X.getBoundingClientRect();
        i.push({ layerId: r.id, top: O.top - p.top, bottom: O.bottom - p.top });
      }
      return i;
    }
    function c() {
      const p = t.state.layers.map((i) => u.get(i.id)).find(Boolean)?.querySelector(".rm-tl-rows");
      return p ? p.clientWidth / b.value : 0;
    }
    function g(x, p, i) {
      if (!t.editable || x.button !== 0) return;
      const r = ie(p.initiative.start_period, h.value);
      r !== null && (x.preventDefault(), x.stopPropagation(), I.value = {
        id: p.initiative.id,
        mode: i,
        pointerId: x.pointerId,
        originX: x.clientX,
        originY: x.clientY,
        dx: 0,
        dy: 0,
        startIndex: r,
        span: Math.max(1, Math.round(p.initiative.span) || 1),
        layerId: p.initiative.layer_id,
        targetLayerId: p.initiative.layer_id,
        columnWidth: c(),
        bands: T(),
        moved: !1
      }, window.addEventListener("pointermove", z), window.addEventListener("pointerup", le), window.addEventListener("keydown", j, !0));
    }
    function z(x) {
      const p = I.value;
      if (!(!p || x.pointerId !== p.pointerId)) {
        if (p.dx = x.clientX - p.originX, p.dy = p.mode === "move" ? x.clientY - p.originY : 0, (Math.abs(p.dx) > 3 || Math.abs(p.dy) > 3) && (p.moved = !0), p.mode === "move") {
          const i = l.value, r = i ? x.clientY - i.getBoundingClientRect().top : 0;
          p.targetLayerId = Po(p.bands, r) || p.layerId;
        }
        I.value = { ...p };
      }
    }
    function le(x) {
      const p = I.value;
      !p || x.pointerId !== p.pointerId || W(p.moved);
    }
    function j(x) {
      x.key !== "Escape" || !I.value || (x.preventDefault(), x.stopPropagation(), W(!1));
    }
    function W(x) {
      const p = I.value;
      if (window.removeEventListener("pointermove", z), window.removeEventListener("pointerup", le), window.removeEventListener("keydown", j, !0), I.value = null, !p || !x) return;
      C = Date.now() + 300;
      const i = _e(U(p)), r = {};
      p.mode === "resize" ? i.span !== p.span && (r.span = i.span) : (i.startIndex !== p.startIndex && (r.startPeriod = be(i.startIndex, h.value)), p.targetLayerId !== p.layerId && (r.layerId = p.targetLayerId)), Object.keys(r).length && a("place", p.id, r);
    }
    function fe(x) {
      return t.trace.selected ? {
        "is-sel": x === t.trace.selected,
        "is-need": t.trace.needs.has(x),
        "is-unlock": t.trace.unlocks.has(x),
        "is-dim": !t.trace.chain.has(x)
      } : {};
    }
    function Z(x) {
      return t.state.layers.find((p) => p.id === x)?.color || "var(--rm-accent)";
    }
    return (x, p) => (d(), v("div", {
      class: V(["rm-tl", { "rm-tl--compact": e.compact, "rm-tl--dragging": !!I.value }]),
      style: J(w.value),
      ref_key: "gridEl",
      ref: l
    }, [
      o("div", Lo, [
        p[0] || (p[0] = o("div", { class: "rm-tl-head-lab" }, "Layer", -1)),
        (d(!0), v(P, null, L(e.model.columns, (i) => (d(), v("div", {
          key: i.key,
          class: V({ "is-current": i.current })
        }, D(i.label), 3))), 128))
      ]),
      o("div", {
        class: "rm-tl-ms",
        style: J({ "--rm-ms-rows": String(e.model.milestoneRows) })
      }, [
        p[2] || (p[2] = o("div", { class: "rm-tl-head-lab" }, "Milestones", -1)),
        (d(!0), v(P, null, L(e.model.milestones, (i) => (d(), v("button", {
          key: i.milestone.id,
          class: "rm-ms",
          style: J({ left: `calc(var(--rm-label) + (100% - var(--rm-label)) * ${i.left})`, "--rm-ms-row": String(i.row) }),
          title: i.milestone.title,
          "aria-label": `Milestone ${i.milestone.title}`,
          onClick: (r) => a("select", "milestone", i.milestone.id),
          onContextmenu: K((r) => a("context", r, "milestone", i.milestone.id), ["prevent"])
        }, [
          p[1] || (p[1] = o("i", null, null, -1)),
          de(D(i.milestone.title), 1)
        ], 44, Oo))), 128))
      ], 4),
      (d(!0), v(P, null, L(e.model.lanes, (i) => (d(), v("div", {
        key: i.layer.id,
        class: V(["rm-tl-lane", { "is-drop": I.value?.mode === "move" && I.value?.targetLayerId === i.layer.id }]),
        ref_for: !0,
        ref: (r) => M(i.layer.id, r)
      }, [
        o("div", Bo, [
          o("i", {
            class: "rm-dot",
            style: J({ "--rm-dot-color": i.layer.color || "var(--rm-accent)" })
          }, null, 4),
          o("div", null, [
            de(D(i.layer.title) + " ", 1),
            i.layer.description ? (d(), v("small", Ro, D(i.layer.description), 1)) : R("", !0)
          ])
        ]),
        o("div", Ko, [
          (d(!0), v(P, null, L(i.rows, (r, X) => (d(), v("div", {
            key: X,
            class: "rm-tl-row"
          }, [
            (d(!0), v(P, null, L(r, (O) => (d(), v("div", {
              key: O.initiative.id,
              class: V(["rm-bar", [
                `rm-bar--${O.initiative.status}`,
                fe(O.initiative.id),
                {
                  "rm-bar--low": O.initiative.confidence === "low",
                  "rm-bar--clip-start": O.clippedStart,
                  "rm-bar--clip-end": O.clippedEnd,
                  "is-dragging": I.value?.id === O.initiative.id
                }
              ]]),
              style: J(F(O)),
              "data-initiative-id": O.initiative.id,
              role: "button",
              tabindex: "0",
              title: O.initiative.title,
              onPointerdown: (te) => g(te, O, "move"),
              onClick: (te) => E(O.initiative.id),
              onKeydown: [
                Q(K((te) => E(O.initiative.id), ["prevent"]), ["enter"]),
                Q(K((te) => E(O.initiative.id), ["prevent"]), ["space"])
              ],
              onContextmenu: K((te) => a("context", te, "initiative", O.initiative.id), ["prevent"])
            }, [
              Y(ye, {
                status: O.initiative.status,
                title: O.initiative.status
              }, null, 8, ["status", "title"]),
              o("span", zo, D(O.initiative.title), 1),
              o("span", Uo, D(O.initiative.size), 1),
              e.editable ? (d(), v("span", {
                key: 0,
                class: "rm-bar-grip",
                role: "separator",
                "aria-label": `Resize ${O.initiative.title}`,
                onPointerdown: K((te) => g(te, O, "resize"), ["stop"])
              }, null, 40, Yo)) : R("", !0)
            ], 46, Fo))), 128))
          ]))), 128)),
          i.rows.length ? R("", !0) : (d(), v("div", Vo))
        ]),
        i.unscheduled.length || i.offscreen.length ? (d(), v("div", qo, [
          (d(!0), v(P, null, L(i.unscheduled, (r) => (d(), v("button", {
            key: r.id,
            class: V(["rm-chip rm-chip--idea", fe(r.id)]),
            style: J({ "--rm-layer": Z(r.layer_id) }),
            title: `${r.title} — no start period`,
            onClick: (X) => a("select", "initiative", r.id),
            onContextmenu: K((X) => a("context", X, "initiative", r.id), ["prevent"])
          }, [
            Y(ye, {
              status: r.status
            }, null, 8, ["status"]),
            de(D(r.title), 1)
          ], 46, Xo))), 128)),
          (d(!0), v(P, null, L(i.offscreen, (r) => (d(), v("button", {
            key: r.id,
            class: V(["rm-chip rm-chip--offscreen", fe(r.id)]),
            style: J({ "--rm-layer": Z(r.layer_id) }),
            title: `${r.title} — ${r.start_period}, outside the visible window`,
            onClick: (X) => a("select", "initiative", r.id)
          }, D(r.title), 15, Go))), 128))
        ])) : R("", !0)
      ], 2))), 128)),
      e.model.todayPosition !== null ? (d(), v("div", {
        key: 0,
        class: "rm-today",
        style: J({ "--rm-today-pos": String(e.model.todayPosition) })
      }, null, 4)) : R("", !0),
      (d(), v("svg", Ho, [
        (d(!0), v(P, null, L(B.value, (i) => (d(), v("path", {
          key: i.id,
          d: i.d,
          class: V([`rm-edge--${i.kind}`, { "is-hot": i.hot }])
        }, null, 10, jo))), 128))
      ]))
    ], 6));
  }
});
function we(e, n) {
  const t = e, a = t?.response?.data?.error ?? t?.data?.error, l = typeof a == "string" && a ? a : typeof t?.message == "string" && t.message && !/status code|request failed/i.test(t.message) ? t.message : "";
  return l ? /nothing to undo/i.test(l) ? "Nothing to undo." : /nothing to redo/i.test(l) ? "Nothing to redo." : l : n;
}
class Jo {
  constructor(n) {
    this.roadmapId = n;
  }
  base() {
    return `/api/v1/workspace/roadmaps/${encodeURIComponent(this.roadmapId)}`;
  }
  /** The full snapshot: settings, every collection, current period, history position. */
  async state() {
    try {
      const { data: n } = await $e.get(this.base());
      if (!n.success) throw new Error(n.error || "failed to load the roadmap");
      return n.roadmap;
    } catch (n) {
      throw new Error(we(n, "Couldn’t load the roadmap."));
    }
  }
  /** One validated batch; the whole batch fails or the whole batch lands. */
  async apply(n) {
    try {
      const { data: t } = await $e.post(`${this.base()}/apply`, { commands: n });
      if (!t.success) throw new Error(t.error || "apply failed");
      return t.roadmap;
    } catch (t) {
      throw new Error(we(t, "Couldn’t save the change."));
    }
  }
  async undo() {
    try {
      const { data: n } = await $e.post(`${this.base()}/undo`, {});
      if (!n.success) throw new Error(n.error || "undo failed");
      return n.roadmap;
    } catch (n) {
      throw new Error(we(n, "Nothing to undo."));
    }
  }
  async redo() {
    try {
      const { data: n } = await $e.post(`${this.base()}/redo`, {});
      if (!n.success) throw new Error(n.error || "redo failed");
      return n.roadmap;
    } catch (n) {
      throw new Error(we(n, "Nothing to redo."));
    }
  }
}
function me() {
  const e = globalThis.crypto;
  return e && typeof e.randomUUID == "function" ? e.randomUUID() : `id-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
function He(e) {
  const n = { id: e.id || me(), title: e.title };
  return e.description && (n.description = e.description), e.color && (n.color = e.color), e.icon && (n.icon = e.icon), e.sortOrder !== void 0 && (n.sort_order = e.sortOrder), { type: H.LAYER_ADDED, body: n };
}
function Qo(e, n) {
  return { type: H.LAYER_UPDATED, body: { id: e, ...n } };
}
function Zo(e) {
  return { type: H.LAYER_REMOVED, body: { id: e } };
}
function es(e) {
  const n = { id: e.id || me(), title: e.title };
  return e.description && (n.description = e.description), e.sortOrder !== void 0 && (n.sort_order = e.sortOrder), { type: H.OUTCOME_ADDED, body: n };
}
function ts(e, n) {
  return { type: H.OUTCOME_UPDATED, body: { id: e, ...n } };
}
function ns(e) {
  return { type: H.OUTCOME_REMOVED, body: { id: e } };
}
function is(e) {
  const n = { id: e.id || me(), title: e.title, layer_id: e.layerId };
  return e.description && (n.description = e.description), e.outcomeId && (n.outcome_id = e.outcomeId), e.status && (n.status = e.status), e.confidence && (n.confidence = e.confidence), e.size && (n.size = e.size), e.startPeriod && (n.start_period = e.startPeriod), e.span !== void 0 && (n.span = e.span), e.progress !== void 0 && (n.progress = e.progress), e.owner && (n.owner = e.owner), e.tags && (n.tags = e.tags), e.properties && (n.properties = e.properties), e.sortOrder !== void 0 && (n.sort_order = e.sortOrder), { type: H.INITIATIVE_ADDED, body: n };
}
function os(e, n) {
  return { type: H.INITIATIVE_UPDATED, body: { id: e, ...n } };
}
function ss(e, n) {
  const t = { id: e };
  return n.startPeriod !== void 0 && (t.start_period = n.startPeriod), n.span !== void 0 && (t.span = Math.max(1, Math.round(n.span))), n.layerId !== void 0 && (t.layer_id = n.layerId), { type: H.INITIATIVE_UPDATED, body: t };
}
function rs(e) {
  return { type: H.INITIATIVE_REMOVED, body: { id: e } };
}
function je(e) {
  const n = { id: e.id || me(), from_id: e.fromId, to_id: e.toId };
  return e.kind && (n.kind = e.kind), e.note && (n.note = e.note), { type: H.DEPENDENCY_ADDED, body: n };
}
function ls(e, n) {
  return { type: H.DEPENDENCY_UPDATED, body: { id: e, ...n } };
}
function We(e) {
  return { type: H.DEPENDENCY_REMOVED, body: { id: e } };
}
function as(e) {
  const n = { id: e.id || me(), title: e.title, period: e.period };
  return e.description && (n.description = e.description), e.layerId && (n.layer_id = e.layerId), e.initiativeIds && (n.initiative_ids = e.initiativeIds), { type: H.MILESTONE_ADDED, body: n };
}
function Je(e, n) {
  return { type: H.MILESTONE_UPDATED, body: { id: e, ...n } };
}
function us(e) {
  return { type: H.MILESTONE_REMOVED, body: { id: e } };
}
function Se(e) {
  return { type: H.SETTINGS_UPDATED, body: { settings: { ...e } } };
}
function ds(e, n) {
  return { type: H.LENS_STATE_SET, body: { lens: e, state: n } };
}
const lt = 2;
function cs(e, n, t) {
  if (e.status === "done" || e.status === "dropped") return "past";
  const a = ie(e.start_period, t), l = ie(n, t);
  return a === null || l === null || a > l + lt ? "later" : a <= l ? "now" : "next";
}
const Qe = [
  { horizon: "now", title: "Now", hint: "in flight or next up" },
  { horizon: "next", title: "Next", hint: "after current work lands" },
  { horizon: "later", title: "Later", hint: "directionally right, not scheduled" }
];
function ms(e, n = {}) {
  const t = e.settings.period_kind;
  return (n.includePast ? [...Qe, { horizon: "past", title: "Shipped", hint: "done or dropped" }] : Qe).map((l) => {
    const u = e.initiatives.filter((h) => cs(h, e.current_period, t) === l.horizon), $ = [];
    for (const h of e.layers) {
      const y = u.filter((b) => b.layer_id === h.id);
      y.length && $.push({ layer: h, initiatives: y });
    }
    return { ...l, groups: $, count: u.length };
  });
}
function vs(e, n, t) {
  const a = ie(n, t);
  return a === null ? null : e === "now" ? a : e === "next" ? a + 1 : e === "later" ? a + lt + 1 : null;
}
function fs(e, n) {
  return `kickside.thread.${e}.projection.${n}`;
}
function ps(e) {
  return `kickside.thread.${e}`;
}
const ys = [250, 750, 1500, 3e3];
function gs(e, n, t) {
  const a = t.delays ?? ys, l = t.setTimer ?? setTimeout, u = t.clearTimer ?? ((E) => clearTimeout(E));
  let $ = !0, h = 0, y = null;
  function b() {
    y !== null && (u(y), y = null);
  }
  function w() {
    h += 1, b(), t.refresh();
  }
  function I() {
    const E = ++h, M = t.fingerprint();
    b();
    const S = async (B) => {
      await t.refresh(), !(!$ || E !== h) && t.fingerprint() === M && (B >= a.length || (y = l(() => {
        y = null, S(B + 1);
      }, a[B])));
    };
    S(0);
  }
  const C = [];
  try {
    C.push(t.subscribe(fs(e, n), w)), C.push(t.subscribe(ps(e), I));
  } catch (E) {
    $ = !1, b();
    for (const M of C)
      try {
        M();
      } catch {
      }
    throw E;
  }
  return () => {
    $ = !1, h += 1, b();
    const E = [];
    for (const M of C)
      try {
        M();
      } catch (S) {
        E.push(S);
      }
    if (E.length) throw new AggregateError(E, "Couldn’t close live updates.");
  };
}
const bs = ["start_period", "span", "layer_id"];
function hs(e, n, t) {
  for (const a of n) {
    if (a.type !== H.INITIATIVE_UPDATED) continue;
    const l = String(a.body.id || "");
    if (!l) continue;
    const u = {};
    for (const $ of bs)
      if (a.body[$] !== void 0) {
        if ($ === "span") {
          const h = Number(a.body.span);
          Number.isFinite(h) && (u.span = h);
          continue;
        }
        u[$] = String(a.body[$]);
      }
    Object.keys(u).length && e.set(l, { revision: t, placement: u });
  }
}
function ks(e, n) {
  for (const [t, a] of e)
    a.revision === n && e.delete(t);
}
function $s(e, n) {
  return (n.start_period === void 0 || e.start_period === n.start_period) && (n.span === void 0 || e.span === n.span) && (n.layer_id === void 0 || e.layer_id === n.layer_id);
}
function ws(e, n, t) {
  if (!n.size) return e;
  const a = new Set((e.initiatives || []).map((u) => u.id));
  for (const u of [...n.keys()]) a.has(u) || n.delete(u);
  if (!n.size) return e;
  const l = (e.initiatives || []).map((u) => {
    const $ = n.get(u.id);
    return $ ? t && $s(u, $.placement) ? (n.delete(u.id), u) : { ...u, ...$.placement } : u;
  });
  return { ...e, initiatives: l };
}
const Es = /* @__PURE__ */ new Set(["INPUT", "TEXTAREA", "SELECT"]);
function Oe(e) {
  const n = e?.tagName;
  return typeof n == "string" && Es.has(n.toUpperCase());
}
function Cs(e) {
  if (Oe(e.target)) return null;
  const n = !!(e.ctrlKey || e.metaKey);
  return n && (e.key === "z" || e.key === "Z") ? e.shiftKey ? "redo" : "undo" : n && (e.key === "y" || e.key === "Y") ? "redo" : e.key === "Delete" || e.key === "Backspace" ? "delete" : e.key === "Escape" ? "escape" : null;
}
function Is(e) {
  if (Oe(e.target) || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return null;
  const n = Number(e.key);
  return !Number.isInteger(n) || n < 1 || n > Ne.length ? null : Ne[n - 1];
}
function xs(e, n = "requires") {
  const t = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  for (const l of e || []) {
    if (n === "requires" && l.kind !== "requires" || !l.from_id || !l.to_id) continue;
    const u = t.get(l.to_id) || [];
    u.push(l.from_id), t.set(l.to_id, u);
    const $ = a.get(l.from_id) || [];
    $.push(l.to_id), a.set(l.from_id, $);
  }
  return { needs: t, unlocks: a };
}
function Ae(e, n, t) {
  const a = /* @__PURE__ */ new Set(), l = [...n.get(e) || []];
  for (; l.length; ) {
    const u = l.shift();
    u === e || a.has(u) || (a.add(u), t && l.push(...n.get(u) || []));
  }
  return a;
}
const Ds = { selected: "", needs: /* @__PURE__ */ new Set(), unlocks: /* @__PURE__ */ new Set(), chain: /* @__PURE__ */ new Set() };
function Ms(e, n, t = !1) {
  if (!e) return Ds;
  const a = Ae(e, n.needs, t), l = Ae(e, n.unlocks, t), u = /* @__PURE__ */ new Set([e, ...a, ...l]);
  return { selected: e, needs: a, unlocks: l, chain: u };
}
function _s(e, n) {
  return Ae(e, n.unlocks, !0).size;
}
function Ss(e, n) {
  return e.map((t) => ({ id: t, score: _s(t, n) })).sort((t, a) => a.score - t.score || t.id.localeCompare(a.id));
}
const Ts = { class: "rm-top" }, Ns = { class: "rm-brand" }, As = {
  key: 0,
  class: "rm-lenses",
  "aria-label": "Lens"
}, Ps = ["aria-pressed", "title", "aria-label", "onClick"], Ls = {
  key: 1,
  class: "rm-tools"
}, Os = { class: "rm-window" }, Bs = ["value"], Rs = ["value"], Ks = ["disabled"], Fs = ["disabled"], zs = {
  key: 0,
  class: "rm-error",
  role: "status"
}, Us = { class: "rm-body" }, Ys = { class: "rm-stage" }, Vs = {
  key: 0,
  class: "rm-status"
}, qs = {
  key: 1,
  class: "rm-foot"
}, Xs = { key: 0 }, Gs = /* @__PURE__ */ re({
  __name: "RoadmapApp",
  setup(e) {
    const n = At(), t = A(() => n.value?.entryId || ""), a = A(() => (n.value?.mode || "preview") === "full"), l = A(() => a.value && !n.value?.readOnly), u = G(null), $ = G(!0), h = G(""), y = G("timeline"), b = G(null), w = G(!0), I = G(null), C = G(null), E = G(null), M = G({}), S = /* @__PURE__ */ new Map();
    let B = 0, N = 0, F = !1, U = Promise.resolve();
    const T = A(() => new Jo(t.value)), c = ["var(--p-text-muted-color)", "var(--p-primary-color)", "color-mix(in srgb, var(--p-primary-color) 70%, var(--p-text-color))", "color-mix(in srgb, var(--p-primary-color) 55%, var(--p-text-color))", "color-mix(in srgb, var(--p-primary-color) 85%, var(--p-text-color))"], g = ["Platform", "Product", "Cloud", "Services", "Monetization"];
    function z(m, f) {
      return M.value[m]?.[f] === !0;
    }
    function le(m, f) {
      const k = { ...M.value[m] || {}, [f]: !z(m, f) };
      M.value = { ...M.value, [m]: k };
    }
    const j = A(() => z("timeline", "dropped")), W = A(() => z("horizons", "past")), fe = A(() => z("strata", "informs")), Z = A(() => z("strata", "critical")), x = A(() => z("outcomes", "progress")), p = A(() => xs(u.value?.dependencies || [])), i = A(() => b.value?.kind === "initiative" ? b.value.id : null), r = A(() => Ms(i.value, p.value, y.value === "strata")), X = A(() => u.value ? To(u.value, { includeDropped: j.value }) : null), O = A(() => u.value ? ms(u.value, { includePast: W.value }) : []), te = A(() => {
      if (!(!u.value || !Z.value))
        return new Map(Ss(u.value.initiatives.map((m) => m.id), p.value).map((m) => [m.id, m.score]));
    }), at = A(() => u.value ? po(u.value, { includeDropped: j.value, rank: te.value }) : []), ut = A(() => yo(u.value?.dependencies || [], { includeInforms: fe.value })), dt = A(() => u.value ? Zi(u.value, { sortByProgress: x.value }) : []), ct = A(() => (u.value?.layers.length || 0) > 0), mt = A(() => {
      const m = X.value;
      return !m || !m.columns.length ? "" : `${m.columns[0].label} – ${m.columns[m.columns.length - 1].label}`;
    }), vt = {
      timeline: "tabler:timeline",
      horizons: "tabler:layout-columns",
      strata: "tabler:stack-2",
      outcomes: "tabler:target-arrow"
    };
    function Ie(m, f = !1) {
      const k = u.value?.seq;
      if (f && typeof m.seq == "number" && typeof k == "number" && m.seq < k)
        return !1;
      const _ = ws(m, S, f), q = _.settings || qe;
      return u.value = {
        entry_id: _.entry_id || t.value,
        thread_id: _.thread_id || "",
        seq: typeof _.seq == "number" ? _.seq : void 0,
        settings: {
          period_kind: q.period_kind || "quarter",
          origin: q.origin || "",
          columns: Math.max(1, Number(q.columns) || qe.columns),
          default_lens: q.default_lens || "timeline",
          lens_state: q.lens_state || {}
        },
        current_period: _.current_period || "",
        current_position: typeof _.current_position == "number" ? _.current_position : void 0,
        layers: _.layers || [],
        outcomes: _.outcomes || [],
        initiatives: _.initiatives || [],
        dependencies: _.dependencies || [],
        milestones: _.milestones || [],
        counts: _.counts || { layers: 0, outcomes: 0, initiatives: 0, dependencies: 0, milestones: 0 },
        can_undo: _.can_undo === !0,
        can_redo: _.can_redo === !0
      }, F || (F = !0, M.value = u.value.settings.lens_state, y.value = a.value ? u.value.settings.default_lens : "timeline"), b.value && !ft(b.value) && (b.value = null), !0;
    }
    function ft(m) {
      const f = u.value;
      return f ? {
        initiative: f.initiatives,
        dependency: f.dependencies,
        milestone: f.milestones,
        layer: f.layers,
        outcome: f.outcomes
      }[m.kind].some((_) => _.id === m.id) : !1;
    }
    async function xe(m = !1) {
      if (!t.value) {
        h.value = "entry id required", $.value = !1;
        return;
      }
      const f = ++N;
      try {
        const k = await T.value.state();
        if (f !== N) return;
        Ie(k, m), h.value = "";
      } catch (k) {
        if (f !== N) return;
        h.value = k instanceof Error ? k.message : "Couldn’t load the roadmap.";
      } finally {
        f === N && ($.value = !1);
      }
    }
    function Be(m) {
      const f = U.then(m);
      return U = f.then(
        () => {
        },
        (k) => {
          h.value = k instanceof Error ? k.message : "Couldn’t save the change.";
        }
      ), f;
    }
    async function pt(m, f = {}) {
      try {
        const k = await T.value.apply(m);
        return N += 1, Ie(k), h.value = "", !0;
      } catch (k) {
        return f.moveRevision !== void 0 && (ks(S, f.moveRevision), await xe()), h.value = k instanceof Error ? k.message : "Couldn’t save the change.", !1;
      }
    }
    function oe(m, f = {}) {
      return !l.value || !m.length ? Promise.resolve(!1) : Be(() => pt(m, f));
    }
    async function yt(m) {
      const f = u.value;
      if (!f || m === "undo" && !f.can_undo || m === "redo" && !f.can_redo) return;
      const k = B;
      try {
        const _ = m === "undo" ? await T.value.undo() : await T.value.redo();
        for (const [q, ue] of [...S.entries()])
          ue.revision <= k && S.delete(q);
        N += 1, Ie(_), h.value = "";
      } catch (_) {
        h.value = _ instanceof Error ? _.message : `Couldn’t ${m}.`;
      }
    }
    function he(m) {
      return l.value ? Be(() => yt(m)) : Promise.resolve();
    }
    function ae(m, f) {
      const k = b.value;
      b.value = k && k.kind === m && k.id === f ? null : { kind: m, id: f }, b.value && (w.value = !0), C.value = null;
    }
    function Re(m) {
      y.value = m;
    }
    const Ke = A(() => u.value?.settings.default_lens === y.value);
    function gt() {
      Ke.value || oe([Se({ default_lens: y.value })]);
    }
    function bt() {
      oe([ds(y.value, M.value[y.value] || {})]);
    }
    async function ht() {
      I.value = null, await ge(), E.value?.focus();
    }
    function kt(m) {
      I.value = {
        x: m.clientX,
        y: m.clientY,
        items: [
          { label: "Set as default lens", action: gt, disabled: Ke.value },
          { label: "Remember view", action: bt }
        ]
      };
    }
    function $t(m, f, k) {
      return oe([{
        initiative: os,
        dependency: ls,
        milestone: Je,
        layer: Qo,
        outcome: ts
      }[m](f, k)]);
    }
    function wt(m, f) {
      const k = u.value;
      if (!k) return [];
      if (m !== "initiative")
        return [{
          dependency: We,
          milestone: us,
          layer: Zo,
          outcome: ns
        }[m](f)];
      const _ = [];
      for (const q of k.dependencies)
        (q.from_id === f || q.to_id === f) && _.push(We(q.id));
      for (const q of k.milestones)
        q.initiative_ids.includes(f) && _.push(Je(q.id, { initiative_ids: q.initiative_ids.filter((ue) => ue !== f) }));
      return _.push(rs(f)), _;
    }
    function De(m, f) {
      const k = wt(m, f);
      k.length && (b.value?.id === f && (b.value = null), oe(k));
    }
    function Fe(m, f) {
      const k = ss(m, f), _ = ++B;
      hs(S, [k], _), oe([k], { moveRevision: _ });
    }
    function ze(m) {
      const f = u.value;
      if (!f || !f.layers.length) return;
      const k = me(), _ = m || (i.value ? f.initiatives.find((q) => q.id === i.value)?.layer_id : "") || f.layers[0].id;
      oe([is({ id: k, title: "New initiative", layerId: _, startPeriod: f.current_period, status: "idea" })]), ae("initiative", k);
    }
    function Ue() {
      const m = u.value;
      if (!m) return;
      const f = me(), k = m.layers.reduce((_, q) => Math.max(_, q.sort_order), -1) + 1;
      oe([He({ id: f, title: "New layer", color: c[k % c.length], sortOrder: k })]), ae("layer", f);
    }
    function Et() {
      const m = g.map((f, k) => He({ title: f, color: c[k % c.length], sortOrder: k }));
      oe(m);
    }
    function Ct() {
      const m = u.value;
      if (!m) return;
      const f = me();
      oe([es({ id: f, title: "New outcome", sortOrder: m.outcomes.length })]), ae("outcome", f);
    }
    function It() {
      const m = u.value;
      if (!m || !m.current_period) return;
      const f = me();
      oe([as({ id: f, title: "New milestone", period: m.current_period })]), ae("milestone", f);
    }
    function Ye(m) {
      const f = u.value;
      if (!f) return;
      const k = Ht(f.settings.origin, m, f.settings.period_kind);
      k && oe([Se({ origin: k })]);
    }
    function xt(m) {
      const f = Math.max(1, Math.round(Number(m.target.value) || 0));
      oe([Se({ columns: f })]);
    }
    function Dt(m, f) {
      const k = u.value;
      if (!k) return;
      const _ = vs(f, k.current_period, k.settings.period_kind);
      _ !== null && (ae("initiative", m), C.value = { id: m, horizon: f, period: be(_, k.settings.period_kind) });
    }
    function Mt() {
      const m = C.value;
      m && (C.value = null, Fe(m.id, { startPeriod: m.period }));
    }
    function ke(m, f, k) {
      if (!l.value) return;
      const _ = [{ label: "Open in panel", action: () => ae(f, k) }];
      if (f === "initiative") {
        const q = u.value, ue = i.value;
        ue && ue !== k && (_.push({ label: `Make “${Ve(ue)}” need this`, action: () => void oe([je({ fromId: k, toId: ue })]) }), _.push({ label: `Make this need “${Ve(ue)}”`, action: () => void oe([je({ fromId: ue, toId: k })]) })), q && _.push({ label: "Add initiative in this layer", action: () => ze(q.initiatives.find((Tt) => Tt.id === k)?.layer_id) });
      }
      _.push({ label: `Remove ${f}`, action: () => De(f, k), danger: !0 }), I.value = { x: m.clientX, y: m.clientY, items: _ };
    }
    function Ve(m) {
      return u.value?.initiatives.find((f) => f.id === m)?.title || m;
    }
    function _t(m) {
      I.value = {
        x: m.clientX,
        y: m.clientY,
        items: [
          { label: "Initiative", action: () => ze() },
          { label: "Layer", action: () => Ue() },
          { label: "Outcome", action: () => Ct() },
          { label: "Milestone", action: () => It() }
        ]
      };
    }
    function ve(m) {
      m.preventDefault(), m.stopPropagation();
    }
    function St(m) {
      if (!a.value) return;
      if (Oe(m.target)) {
        if (m.key === "Escape") {
          const _ = m.target;
          typeof _.blur == "function" && _.blur(), ve(m);
        }
        return;
      }
      const f = Is({ key: m.key, ctrlKey: m.ctrlKey, metaKey: m.metaKey, shiftKey: m.shiftKey, altKey: m.altKey, target: m.target });
      if (f) {
        ve(m), Re(f);
        return;
      }
      const k = Cs({ key: m.key, ctrlKey: m.ctrlKey, metaKey: m.metaKey, shiftKey: m.shiftKey, target: m.target });
      !l.value && ["undo", "redo", "delete"].includes(k || "") || (k === "undo" ? (ve(m), he("undo")) : k === "redo" ? (ve(m), he("redo")) : k === "delete" ? b.value && (ve(m), De(b.value.kind, b.value.id)) : k === "escape" && (I.value ? (ve(m), I.value = null) : C.value ? (ve(m), C.value = null) : b.value && (ve(m), b.value = null)));
    }
    let Me = [];
    return Ze(async () => {
      await xe();
      const m = u.value?.thread_id;
      if (m)
        try {
          Me.push(gs(m, vn, {
            subscribe: Pt,
            refresh: () => xe(!0),
            fingerprint: () => u.value ? JSON.stringify(u.value) : ""
          }));
        } catch {
          h.value = "Live updates are unavailable. Reload to read the latest roadmap.";
        }
    }), Ee(() => {
      const m = [];
      for (const f of Me)
        try {
          f();
        } catch (k) {
          m.push(k);
        }
      if (Me = [], m.length) throw new AggregateError(m, "Couldn’t close live updates.");
    }), (m, f) => (d(), v("div", {
      ref_key: "rootEl",
      ref: E,
      class: V(["rm", { "rm--preview": !a.value }]),
      tabindex: "0",
      onKeydown: St
    }, [
      o("header", Ts, [
        o("span", Ns, [
          Y(s(ne), {
            icon: "tabler:map-2",
            "aria-hidden": "true"
          }),
          f[13] || (f[13] = o("span", null, "Roadmap", -1))
        ]),
        a.value ? (d(), v("nav", As, [
          (d(!0), v(P, null, L(s(Ne), (k) => (d(), v("button", {
            key: k,
            class: V(["rm-lens-btn", { "is-active": y.value === k }]),
            "aria-pressed": y.value === k,
            title: `${k[0].toUpperCase() + k.slice(1)} lens`,
            "aria-label": `${k[0].toUpperCase() + k.slice(1)} lens`,
            onClick: (_) => Re(k)
          }, [
            Y(s(ne), {
              icon: vt[k],
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            o("span", null, D(k[0].toUpperCase() + k.slice(1)), 1)
          ], 10, Ps))), 128))
        ])) : R("", !0),
        f[15] || (f[15] = o("span", { class: "rm-spacer" }, null, -1)),
        a.value && u.value ? (d(), v("div", Ls, [
          y.value === "timeline" ? (d(), v(P, { key: 0 }, [
            o("button", {
              class: "rm-icon-btn",
              title: "Earlier window",
              "aria-label": "Earlier window",
              onClick: f[0] || (f[0] = (k) => Ye(-1))
            }, [
              Y(s(ne), {
                icon: "tabler:chevron-left",
                "aria-hidden": "true"
              })
            ]),
            o("span", Os, D(mt.value), 1),
            o("button", {
              class: "rm-icon-btn",
              title: "Later window",
              "aria-label": "Later window",
              onClick: f[1] || (f[1] = (k) => Ye(1))
            }, [
              Y(s(ne), {
                icon: "tabler:chevron-right",
                "aria-hidden": "true"
              })
            ]),
            o("select", {
              class: "rm-select",
              value: u.value.settings.columns,
              title: "Visible periods",
              "aria-label": "Visible periods",
              onChange: xt
            }, [
              (d(), v(P, null, L([3, 4, 5, 6, 8, 12], (k) => o("option", {
                key: k,
                value: k
              }, D(k) + " cols", 9, Rs)), 64))
            ], 40, Bs),
            o("button", {
              class: V(["rm-chip-btn", { "is-on": j.value }]),
              onClick: f[2] || (f[2] = (k) => le("timeline", "dropped"))
            }, "Dropped", 2)
          ], 64)) : y.value === "horizons" ? (d(), v("button", {
            key: 1,
            class: V(["rm-chip-btn", { "is-on": W.value }]),
            onClick: f[3] || (f[3] = (k) => le("horizons", "past"))
          }, "Shipped", 2)) : y.value === "strata" ? (d(), v(P, { key: 2 }, [
            o("button", {
              class: V(["rm-chip-btn", { "is-on": fe.value }]),
              onClick: f[4] || (f[4] = (k) => le("strata", "informs"))
            }, "Informs", 2),
            o("button", {
              class: V(["rm-chip-btn", { "is-on": Z.value }]),
              onClick: f[5] || (f[5] = (k) => le("strata", "critical"))
            }, "Critical", 2)
          ], 64)) : (d(), v("button", {
            key: 3,
            class: V(["rm-chip-btn", { "is-on": x.value }]),
            onClick: f[6] || (f[6] = (k) => le("outcomes", "progress"))
          }, "Sort by progress", 2)),
          o("button", {
            class: "rm-icon-btn rm-more-btn",
            title: "View options",
            "aria-label": "View options",
            onClick: kt
          }, [
            Y(s(ne), {
              icon: "tabler:dots",
              "aria-hidden": "true"
            })
          ]),
          f[14] || (f[14] = o("span", { class: "rm-vsep" }, null, -1)),
          l.value ? (d(), v("button", {
            key: 4,
            class: "rm-icon-btn",
            title: "Add",
            "aria-label": "Add",
            onClick: _t
          }, [
            Y(s(ne), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            })
          ])) : R("", !0),
          l.value ? (d(), v("button", {
            key: 5,
            class: "rm-icon-btn",
            disabled: !u.value.can_undo,
            title: "Undo",
            "aria-label": "Undo",
            onClick: f[7] || (f[7] = (k) => he("undo"))
          }, [
            Y(s(ne), {
              icon: "tabler:arrow-back-up",
              "aria-hidden": "true"
            })
          ], 8, Ks)) : R("", !0),
          l.value ? (d(), v("button", {
            key: 6,
            class: "rm-icon-btn",
            disabled: !u.value.can_redo,
            title: "Redo",
            "aria-label": "Redo",
            onClick: f[8] || (f[8] = (k) => he("redo"))
          }, [
            Y(s(ne), {
              icon: "tabler:arrow-forward-up",
              "aria-hidden": "true"
            })
          ], 8, Fs)) : R("", !0),
          o("button", {
            class: V(["rm-icon-btn", { "is-on": w.value }]),
            title: "Toggle panel",
            "aria-label": "Toggle panel",
            onClick: f[9] || (f[9] = (k) => w.value = !w.value)
          }, [
            Y(s(ne), {
              icon: "tabler:layout-sidebar-right",
              "aria-hidden": "true"
            })
          ], 2)
        ])) : R("", !0)
      ]),
      h.value ? (d(), v("div", zs, [
        o("span", null, D(h.value), 1),
        o("button", {
          class: "rm-icon-btn",
          title: "Dismiss",
          "aria-label": "Dismiss",
          onClick: f[10] || (f[10] = (k) => h.value = "")
        }, [
          Y(s(ne), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ])
      ])) : R("", !0),
      o("div", Us, [
        o("main", Ys, [
          $.value ? (d(), v("p", Vs, "Loading the roadmap…")) : u.value && !ct.value ? (d(), ce(zt, {
            key: 1,
            editable: l.value,
            starter: g,
            onAddLayer: Ue,
            onAddStarter: Et
          }, null, 8, ["editable"])) : u.value && y.value === "timeline" && X.value ? (d(), ce(Wo, {
            key: 2,
            state: u.value,
            model: X.value,
            "selected-id": i.value,
            trace: r.value,
            editable: l.value,
            compact: !a.value,
            onSelect: ae,
            onPlace: Fe,
            onContext: ke
          }, null, 8, ["state", "model", "selected-id", "trace", "editable", "compact"])) : u.value && y.value === "horizons" ? (d(), ce(an, {
            key: 3,
            columns: O.value,
            "period-kind": u.value.settings.period_kind,
            "selected-id": i.value,
            trace: r.value,
            editable: l.value,
            onSelect: ae,
            onSchedule: Dt,
            onContext: ke
          }, null, 8, ["columns", "period-kind", "selected-id", "trace", "editable"])) : u.value && y.value === "strata" ? (d(), ce(xo, {
            key: 4,
            bands: at.value,
            edges: ut.value,
            "selected-id": i.value,
            trace: r.value,
            ranks: te.value,
            onSelect: ae,
            onContext: ke
          }, null, 8, ["bands", "edges", "selected-id", "trace", "ranks"])) : u.value ? (d(), ce(vo, {
            key: 5,
            cards: dt.value,
            layers: u.value.layers,
            "period-kind": u.value.settings.period_kind,
            "selected-id": i.value,
            trace: r.value,
            onSelect: ae,
            onContext: ke
          }, null, 8, ["cards", "layers", "period-kind", "selected-id", "trace"])) : R("", !0)
        ]),
        a.value && w.value && u.value ? (d(), ce(Ji, {
          key: 0,
          state: u.value,
          selection: b.value,
          trace: r.value,
          editable: l.value,
          suggestion: C.value,
          "apply-patch": $t,
          onRemove: De,
          onSelect: ae,
          onApplySuggestion: Mt,
          onDismissSuggestion: f[11] || (f[11] = (k) => C.value = null),
          onClose: f[12] || (f[12] = (k) => w.value = !1)
        }, null, 8, ["state", "selection", "trace", "editable", "suggestion"])) : R("", !0)
      ]),
      !a.value && u.value ? (d(), v("footer", qs, [
        o("span", null, D(u.value.counts.initiatives) + " initiatives across " + D(u.value.counts.layers) + " layers", 1),
        u.value.current_period ? (d(), v("span", Xs, D(s(Ce)(u.value.current_period, u.value.settings.period_kind)), 1)) : R("", !0)
      ])) : R("", !0),
      I.value ? (d(), ce(Ot, {
        key: 2,
        x: I.value.x,
        y: I.value.y,
        items: I.value.items,
        onClose: ht
      }, null, 8, ["x", "y", "items"])) : R("", !0)
    ], 34));
  }
}), Qs = {
  rootComponent: Gs
};
export {
  Qs as mountConfig
};
//# sourceMappingURL=lazy-mount-Xwx1eF3E.js.map
