import { defineComponent as se, ref as G, watch as pe, nextTick as ge, onMounted as et, onBeforeUnmount as Ce, openBlock as d, createElementBlock as f, withModifiers as K, createElementVNode as o, normalizeStyle as J, Fragment as P, renderList as L, normalizeClass as V, toDisplayString as D, createVNode as Y, unref as s, createTextVNode as ue, createCommentVNode as R, withKeys as Q, reactive as At, computed as A, createBlock as de } from "vue";
import { Icon as ne } from "@iconify/vue";
import { u as Pt } from "./wc-runtime-soyJW63L.js";
import { api as we, on as Lt } from "@wippy-fe/proxy";
const Ot = ["disabled", "onClick"], Bt = /* @__PURE__ */ se({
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
    }), et(() => {
      ge($), window.addEventListener("resize", $);
    }), Ce(() => window.removeEventListener("resize", $));
    const k = n;
    function y(b) {
      b.action(), k("close");
    }
    return (b, w) => (d(), f("div", {
      ref_key: "layer",
      ref: a,
      class: "rm-ctx-overlay",
      onClick: w[2] || (w[2] = (I) => k("close")),
      onContextmenu: w[3] || (w[3] = K((I) => k("close"), ["prevent"]))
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
        (d(!0), f(P, null, L(e.items, (I, C) => (d(), f("button", {
          key: C,
          class: V(["rm-ctx-item", { "rm-ctx-danger": I.danger }]),
          disabled: I.disabled,
          onClick: (E) => y(I)
        }, D(I.label), 11, Ot))), 128))
      ], 36)
    ], 544));
  }
}), Rt = { class: "rm-empty" }, Kt = {
  key: 0,
  class: "rm-empty-actions"
}, Ft = {
  key: 1,
  class: "rm-empty-starter"
}, zt = {
  key: 2,
  class: "rm-empty-starter"
}, Ut = /* @__PURE__ */ se({
  __name: "EmptyState",
  props: {
    editable: { type: Boolean },
    starter: {}
  },
  emits: ["add-layer", "add-starter"],
  setup(e, { emit: n }) {
    const t = n;
    return (a, l) => (d(), f("div", Rt, [
      Y(s(ne), {
        class: "rm-empty-icon",
        icon: "tabler:layout-rows",
        "aria-hidden": "true"
      }),
      l[3] || (l[3] = o("h2", null, "No layers yet", -1)),
      l[4] || (l[4] = o("p", null, " A roadmap is drawn in layers — the lanes of the timeline, the strata of the build order. Add the first one, or start from a set you can rename. ", -1)),
      e.editable ? (d(), f("div", Kt, [
        o("button", {
          class: "rm-btn rm-btn--primary",
          onClick: l[0] || (l[0] = (u) => t("add-layer"))
        }, [
          Y(s(ne), {
            icon: "tabler:plus",
            "aria-hidden": "true"
          }),
          l[2] || (l[2] = ue("Add a layer ", -1))
        ]),
        o("button", {
          class: "rm-btn",
          onClick: l[1] || (l[1] = (u) => t("add-starter"))
        }, [
          Y(s(ne), {
            icon: "tabler:stack-2",
            "aria-hidden": "true"
          }),
          ue("Add " + D(e.starter.length) + " starter layers ", 1)
        ])
      ])) : R("", !0),
      e.editable ? (d(), f("p", Ft, D(e.starter.join(" · ")), 1)) : (d(), f("p", zt, "Open this roadmap in full mode to add one."))
    ]));
  }
}), Yt = ["title", "aria-label"], Le = /* @__PURE__ */ se({
  __name: "ConfidenceMeter",
  props: {
    confidence: {}
  },
  setup(e) {
    return (n, t) => (d(), f("span", {
      class: V(["rm-conf", `rm-conf--${e.confidence}`]),
      title: `confidence: ${e.confidence}`,
      "aria-label": `confidence ${e.confidence}`
    }, [...t[0] || (t[0] = [
      o("i", null, null, -1),
      o("i", null, null, -1),
      o("i", null, null, -1)
    ])], 10, Yt));
  }
}), Vt = ["aria-label"], qt = {
  key: 0,
  d: "M5 1a4 4 0 0 1 0 8z"
}, Xt = {
  key: 1,
  d: "M2.5 2.5 7.5 7.5"
}, ye = /* @__PURE__ */ se({
  __name: "StatusGlyph",
  props: {
    status: {},
    color: {},
    title: {}
  },
  setup(e) {
    return (n, t) => (d(), f("svg", {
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
      e.status === "active" ? (d(), f("path", qt)) : R("", !0),
      e.status === "dropped" ? (d(), f("path", Xt)) : R("", !0)
    ], 14, Vt));
  }
}), Gt = /^(\d{4})-Q([1-4])$/, Ht = /^(\d{4})-(0[1-9]|1[0-2])$/, tt = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function nt(e) {
  return e === "month" ? 12 : 4;
}
function Oe(e, n) {
  const t = (n === "month" ? Ht : Gt).exec(String(e || ""));
  return t ? { year: Number(t[1]), unit: Number(t[2]) } : null;
}
function ie(e, n) {
  const t = Oe(e, n);
  return t ? t.year * nt(n) + (t.unit - 1) : null;
}
function be(e, n) {
  const t = nt(n), a = Math.floor(e / t), l = e - a * t + 1;
  return n === "month" ? `${a}-${String(l).padStart(2, "0")}` : `${a}-Q${l}`;
}
function jt(e, n, t) {
  const a = ie(e, t);
  return a === null ? null : be(a + n, t);
}
function Wt(e, n, t) {
  const a = ie(e, t), l = Math.max(1, Math.floor(n) || 0);
  if (a === null) return [];
  const u = [];
  for (let $ = 0; $ < l; $++) u.push(be(a + $, t));
  return u;
}
function Ie(e, n) {
  const t = Oe(e, n);
  if (!t) return e || "—";
  const a = `’${String(t.year % 100).padStart(2, "0")}`;
  return n === "month" ? `${tt[t.unit - 1]} ${a}` : `Q${t.unit} ${a}`;
}
function Ne(e, n) {
  const t = Oe(e, n);
  return t ? n === "month" ? `${tt[t.unit - 1]} ${t.year}` : `Q${t.unit} ${t.year}` : e || "—";
}
function it(e, n, t, a = 4) {
  const l = ie(e, t);
  if (l === null) return [];
  const u = Math.max(1, Math.floor(n) || 0), $ = [];
  for (let k = -a; k < u + a; k++) $.push(be(l + k, t));
  return $;
}
const Jt = { class: "rm-hz" }, Qt = ["onDrop"], Zt = { class: "rm-hz-head" }, en = { class: "rm-hz-group" }, tn = ["draggable", "onDragstart", "onClick", "onKeydown", "onContextmenu"], nn = { class: "rm-card-title" }, on = { class: "rm-card-meta" }, sn = { class: "rm-lchip" }, rn = { class: "rm-size" }, ln = {
  key: 0,
  class: "rm-card-period"
}, an = {
  key: 0,
  class: "rm-hz-empty"
}, un = /* @__PURE__ */ se({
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
    function k(y) {
      return { "--rm-layer": y.color || "var(--rm-accent)" };
    }
    return (y, b) => (d(), f("div", Jt, [
      (d(!0), f(P, null, L(e.columns, (w) => (d(), f("section", {
        key: w.horizon,
        class: V(["rm-hz-col", { "is-droppable": e.editable }]),
        onDragover: b[0] || (b[0] = K(() => {
        }, ["prevent"])),
        onDrop: K((I) => $(I, w.horizon), ["prevent"])
      }, [
        o("header", Zt, [
          o("b", null, D(w.title), 1),
          o("span", null, D(w.hint), 1),
          o("em", null, D(w.count), 1)
        ]),
        (d(!0), f(P, null, L(w.groups, (I) => (d(), f(P, {
          key: I.layer.id
        }, [
          o("div", en, D(I.layer.title), 1),
          (d(!0), f(P, null, L(I.initiatives, (C) => (d(), f("article", {
            key: C.id,
            class: V(["rm-card", [l(C.id), { "rm-card--low": C.confidence === "low" }]]),
            style: J(k(I.layer)),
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
            o("div", nn, [
              Y(ye, {
                status: C.status,
                color: I.layer.color
              }, null, 8, ["status", "color"]),
              o("span", null, D(C.title), 1)
            ]),
            o("div", on, [
              o("span", sn, [
                o("i", {
                  class: "rm-dot",
                  style: J({ "--rm-dot-color": I.layer.color || "var(--rm-accent)" })
                }, null, 4),
                ue(D(I.layer.title), 1)
              ]),
              o("span", rn, D(C.size), 1),
              Y(Le, {
                confidence: C.confidence
              }, null, 8, ["confidence"]),
              C.start_period ? (d(), f("span", ln, D(s(Ie)(C.start_period, e.periodKind)), 1)) : R("", !0)
            ])
          ], 46, tn))), 128))
        ], 64))), 128)),
        w.groups.length ? R("", !0) : (d(), f("p", an, "Nothing here."))
      ], 42, Qt))), 128))
    ]));
  }
}), dn = [
  { label: "Accent", value: "var(--p-primary-color)" },
  { label: "Muted", value: "var(--p-text-muted-color)" },
  { label: "Soft accent", value: "color-mix(in srgb, var(--p-primary-color) 45%, var(--p-text-color))" },
  { label: "Medium accent", value: "color-mix(in srgb, var(--p-primary-color) 70%, var(--p-text-color))" },
  { label: "Strong accent", value: "color-mix(in srgb, var(--p-primary-color) 85%, var(--p-text-color))" }
];
function oe(e) {
  const n = G(e.source());
  let t = !1, a = !1, l = [], u = 0, $ = 0;
  pe(
    [e.entityKey, e.source],
    ([C, E], [M]) => {
      if (C !== M) {
        $ += 1, t = !1, a = !1, l = [], n.value = E;
        return;
      }
      const _ = l.findIndex((B) => B.value === E);
      _ >= 0 && l.splice(0, _ + 1), !t && !a && l.length === 0 && (n.value = E);
    }
  );
  function k() {
    t = !0;
  }
  function y(C) {
    n.value = C.target.value, a = !0;
  }
  function b(C, E, M) {
    if ($ !== E) return;
    const _ = l.findIndex((B) => B.id === C);
    _ >= 0 && l.splice(_, 1), a || (l.length > 0 ? n.value = l[l.length - 1].value : (!M || !t) && (n.value = e.source()));
  }
  function w(C) {
    const E = C.target.value, M = e.normalize ? e.normalize(E) : E, _ = e.format ? e.format(M) : String(M), B = l.length ? l[l.length - 1].value : e.source();
    if (a = !1, _ === B) {
      !t && l.length === 0 && (n.value = e.source());
      return;
    }
    const N = ++u, F = $;
    l.push({ id: N, value: _ }), n.value = _;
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
  return At({
    value: n,
    onFocus: k,
    onInput: y,
    commit: w,
    onBlur: I
  });
}
const ot = ["idea", "planned", "active", "done", "dropped"], cn = ["low", "med", "high"], mn = ["S", "M", "L", "XL"], vn = ["requires", "informs"], Ae = ["timeline", "horizons", "strata", "outcomes"], H = {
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
}, fn = "chestor.roadmap:state", Xe = {
  period_kind: "quarter",
  origin: "",
  columns: 5,
  default_lens: "timeline",
  lens_state: {}
}, pn = { class: "rm-form" }, yn = { class: "rm-field" }, gn = ["value", "disabled"], bn = { class: "rm-field" }, hn = ["value", "disabled"], kn = { class: "rm-field-row" }, $n = { class: "rm-field" }, wn = ["value", "disabled"], En = ["value"], Cn = { class: "rm-field" }, In = ["value", "disabled"], xn = ["value"], Dn = { class: "rm-field-row" }, Mn = { class: "rm-field" }, Sn = ["value", "disabled"], _n = ["value"], Tn = { class: "rm-field" }, Nn = ["value", "disabled"], An = ["value"], Pn = { class: "rm-field" }, Ln = ["value", "disabled"], On = ["value"], Bn = { class: "rm-field-row" }, Rn = { class: "rm-field" }, Kn = ["value", "disabled"], Fn = ["value"], zn = { class: "rm-field rm-field--narrow" }, Un = ["value", "disabled"], Yn = { class: "rm-field" }, Vn = { class: "rm-field-value" }, qn = ["value", "disabled"], Xn = { class: "rm-field-row" }, Gn = { class: "rm-field" }, Hn = ["value", "disabled"], jn = { class: "rm-field" }, Wn = ["value", "disabled"], Jn = { class: "rm-chain" }, Qn = {
  key: 0,
  class: "rm-chain-empty"
}, Zn = ["onClick"], ei = {
  key: 1,
  class: "rm-chain-empty"
}, ti = ["onClick"], ni = /* @__PURE__ */ se({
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
    const t = e, a = n, l = A(() => t.state.settings.period_kind), u = A(() => it(t.state.settings.origin, t.state.settings.columns, l.value)), $ = A(() => t.state.layers), k = A(() => t.state.outcomes);
    function y(T) {
      return t.state.initiatives.find((m) => m.id === T)?.title || "Unavailable initiative";
    }
    const b = A(() => [...t.trace.needs]), w = A(() => [...t.trace.unlocks]), I = () => t.initiative.id;
    function C(T) {
      return t.applyPatch(T);
    }
    const E = oe({
      entityKey: I,
      source: () => t.initiative.title,
      onCommit: (T) => C({ title: T })
    }), M = oe({
      entityKey: I,
      source: () => t.initiative.description,
      onCommit: (T) => C({ description: T })
    }), _ = oe({
      entityKey: I,
      source: () => String(t.initiative.span),
      normalize: (T) => Math.max(1, Math.round(Number(T) || 1)),
      format: String,
      onCommit: (T) => C({ span: T })
    }), B = oe({
      entityKey: I,
      source: () => t.initiative.owner,
      onCommit: (T) => C({ owner: T })
    }), N = oe({
      entityKey: I,
      source: () => t.initiative.tags.join(", "),
      normalize: (T) => T.split(",").map((m) => m.trim()).filter(Boolean),
      format: (T) => T.join(", "),
      onCommit: (T) => C({ tags: T })
    });
    function F(T, m) {
      C({ [m]: T.target.value });
    }
    function U(T) {
      const m = Math.min(1, Math.max(0, Number(T.target.value) / 100));
      C({ progress: m });
    }
    return (T, m) => (d(), f("div", pn, [
      o("label", yn, [
        m[30] || (m[30] = o("span", null, "Title", -1)),
        o("input", {
          class: "rm-input",
          type: "text",
          value: s(E).value,
          disabled: !e.editable,
          onFocus: m[0] || (m[0] = //@ts-ignore
          (...g) => s(E).onFocus && s(E).onFocus(...g)),
          onInput: m[1] || (m[1] = //@ts-ignore
          (...g) => s(E).onInput && s(E).onInput(...g)),
          onChange: m[2] || (m[2] = //@ts-ignore
          (...g) => s(E).commit && s(E).commit(...g)),
          onKeydown: m[3] || (m[3] = Q(K(
            //@ts-ignore
            (...g) => s(E).commit && s(E).commit(...g),
            ["prevent"]
          ), ["enter"])),
          onBlur: m[4] || (m[4] = //@ts-ignore
          (...g) => s(E).onBlur && s(E).onBlur(...g))
        }, null, 40, gn)
      ]),
      o("label", bn, [
        m[31] || (m[31] = o("span", null, "Description", -1)),
        o("textarea", {
          class: "rm-input rm-input--area",
          rows: "3",
          value: s(M).value,
          disabled: !e.editable,
          onFocus: m[5] || (m[5] = //@ts-ignore
          (...g) => s(M).onFocus && s(M).onFocus(...g)),
          onInput: m[6] || (m[6] = //@ts-ignore
          (...g) => s(M).onInput && s(M).onInput(...g)),
          onChange: m[7] || (m[7] = //@ts-ignore
          (...g) => s(M).commit && s(M).commit(...g)),
          onBlur: m[8] || (m[8] = //@ts-ignore
          (...g) => s(M).onBlur && s(M).onBlur(...g))
        }, null, 40, hn)
      ]),
      o("div", kn, [
        o("label", $n, [
          m[32] || (m[32] = o("span", null, "Layer", -1)),
          o("select", {
            class: "rm-input",
            value: e.initiative.layer_id,
            disabled: !e.editable,
            onChange: m[9] || (m[9] = (g) => F(g, "layer_id"))
          }, [
            (d(!0), f(P, null, L($.value, (g) => (d(), f("option", {
              key: g.id,
              value: g.id
            }, D(g.title), 9, En))), 128))
          ], 40, wn)
        ]),
        o("label", Cn, [
          m[34] || (m[34] = o("span", null, "Outcome", -1)),
          o("select", {
            class: "rm-input",
            value: e.initiative.outcome_id,
            disabled: !e.editable,
            onChange: m[10] || (m[10] = (g) => F(g, "outcome_id"))
          }, [
            m[33] || (m[33] = o("option", { value: "" }, "— none —", -1)),
            (d(!0), f(P, null, L(k.value, (g) => (d(), f("option", {
              key: g.id,
              value: g.id
            }, D(g.title), 9, xn))), 128))
          ], 40, In)
        ])
      ]),
      o("div", Dn, [
        o("label", Mn, [
          m[35] || (m[35] = o("span", null, "Status", -1)),
          o("select", {
            class: "rm-input",
            value: e.initiative.status,
            disabled: !e.editable,
            onChange: m[11] || (m[11] = (g) => F(g, "status"))
          }, [
            (d(!0), f(P, null, L(s(ot), (g) => (d(), f("option", {
              key: g,
              value: g
            }, D(g), 9, _n))), 128))
          ], 40, Sn)
        ]),
        o("label", Tn, [
          m[36] || (m[36] = o("span", null, "Size", -1)),
          o("select", {
            class: "rm-input",
            value: e.initiative.size,
            disabled: !e.editable,
            onChange: m[12] || (m[12] = (g) => F(g, "size"))
          }, [
            (d(!0), f(P, null, L(s(mn), (g) => (d(), f("option", {
              key: g,
              value: g
            }, D(g), 9, An))), 128))
          ], 40, Nn)
        ])
      ]),
      o("label", Pn, [
        o("span", null, [
          m[37] || (m[37] = ue("Confidence ", -1)),
          Y(Le, {
            confidence: e.initiative.confidence
          }, null, 8, ["confidence"])
        ]),
        o("select", {
          class: "rm-input",
          value: e.initiative.confidence,
          disabled: !e.editable,
          onChange: m[13] || (m[13] = (g) => F(g, "confidence"))
        }, [
          (d(!0), f(P, null, L(s(cn), (g) => (d(), f("option", {
            key: g,
            value: g
          }, D(g), 9, On))), 128))
        ], 40, Ln)
      ]),
      o("div", Bn, [
        o("label", Rn, [
          m[39] || (m[39] = o("span", null, "Start", -1)),
          o("select", {
            class: "rm-input",
            value: e.initiative.start_period,
            disabled: !e.editable,
            onChange: m[14] || (m[14] = (g) => F(g, "start_period"))
          }, [
            m[38] || (m[38] = o("option", { value: "" }, "— unscheduled —", -1)),
            (d(!0), f(P, null, L(u.value, (g) => (d(), f("option", {
              key: g,
              value: g
            }, D(s(Ne)(g, l.value)), 9, Fn))), 128))
          ], 40, Kn)
        ]),
        o("label", zn, [
          m[40] || (m[40] = o("span", null, "Span", -1)),
          o("input", {
            class: "rm-input",
            type: "number",
            min: "1",
            value: s(_).value,
            disabled: !e.editable,
            onFocus: m[15] || (m[15] = //@ts-ignore
            (...g) => s(_).onFocus && s(_).onFocus(...g)),
            onInput: m[16] || (m[16] = //@ts-ignore
            (...g) => s(_).onInput && s(_).onInput(...g)),
            onChange: m[17] || (m[17] = //@ts-ignore
            (...g) => s(_).commit && s(_).commit(...g)),
            onKeydown: m[18] || (m[18] = Q(K(
              //@ts-ignore
              (...g) => s(_).commit && s(_).commit(...g),
              ["prevent"]
            ), ["enter"])),
            onBlur: m[19] || (m[19] = //@ts-ignore
            (...g) => s(_).onBlur && s(_).onBlur(...g))
          }, null, 40, Un)
        ])
      ]),
      o("label", Yn, [
        o("span", null, [
          m[41] || (m[41] = ue("Progress ", -1)),
          o("em", Vn, D(Math.round((e.initiative.progress || 0) * 100)) + "%", 1)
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
        }, null, 40, qn)
      ]),
      o("div", Xn, [
        o("label", Gn, [
          m[42] || (m[42] = o("span", null, "Owner", -1)),
          o("input", {
            class: "rm-input",
            type: "text",
            value: s(B).value,
            disabled: !e.editable,
            onFocus: m[20] || (m[20] = //@ts-ignore
            (...g) => s(B).onFocus && s(B).onFocus(...g)),
            onInput: m[21] || (m[21] = //@ts-ignore
            (...g) => s(B).onInput && s(B).onInput(...g)),
            onChange: m[22] || (m[22] = //@ts-ignore
            (...g) => s(B).commit && s(B).commit(...g)),
            onKeydown: m[23] || (m[23] = Q(K(
              //@ts-ignore
              (...g) => s(B).commit && s(B).commit(...g),
              ["prevent"]
            ), ["enter"])),
            onBlur: m[24] || (m[24] = //@ts-ignore
            (...g) => s(B).onBlur && s(B).onBlur(...g))
          }, null, 40, Hn)
        ]),
        o("label", jn, [
          m[43] || (m[43] = o("span", null, "Tags", -1)),
          o("input", {
            class: "rm-input",
            type: "text",
            value: s(N).value,
            disabled: !e.editable,
            onFocus: m[25] || (m[25] = //@ts-ignore
            (...g) => s(N).onFocus && s(N).onFocus(...g)),
            onInput: m[26] || (m[26] = //@ts-ignore
            (...g) => s(N).onInput && s(N).onInput(...g)),
            onChange: m[27] || (m[27] = //@ts-ignore
            (...g) => s(N).commit && s(N).commit(...g)),
            onKeydown: m[28] || (m[28] = Q(K(
              //@ts-ignore
              (...g) => s(N).commit && s(N).commit(...g),
              ["prevent"]
            ), ["enter"])),
            onBlur: m[29] || (m[29] = //@ts-ignore
            (...g) => s(N).onBlur && s(N).onBlur(...g))
          }, null, 40, Wn)
        ])
      ]),
      o("section", Jn, [
        m[44] || (m[44] = o("h4", null, "Needs", -1)),
        b.value.length ? R("", !0) : (d(), f("p", Qn, "Nothing — this can start on its own.")),
        (d(!0), f(P, null, L(b.value, (g) => (d(), f("button", {
          key: g,
          class: "rm-chain-row",
          onClick: (z) => a("select", "initiative", g)
        }, D(y(g)), 9, Zn))), 128)),
        m[45] || (m[45] = o("h4", null, "Unlocks", -1)),
        w.value.length ? R("", !0) : (d(), f("p", ei, "Nothing depends on this yet.")),
        (d(!0), f(P, null, L(w.value, (g) => (d(), f("button", {
          key: g,
          class: "rm-chain-row",
          onClick: (z) => a("select", "initiative", g)
        }, D(y(g)), 9, ti))), 128))
      ])
    ]));
  }
}), ii = { class: "rm-legend" }, oi = { key: 0 }, si = /* @__PURE__ */ se({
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
    return (t, a) => (d(), f("div", ii, [
      e.layers.length ? (d(), f("section", oi, [
        a[0] || (a[0] = o("h4", null, "Layers", -1)),
        (d(!0), f(P, null, L(e.layers, (l) => (d(), f("div", {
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
        (d(!0), f(P, null, L(s(ot), (l) => (d(), f("div", {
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
}), ri = { class: "rm-panel" }, li = { class: "rm-panel-head" }, ai = {
  key: 0,
  class: "rm-suggest"
}, ui = { class: "rm-suggest-actions" }, di = ["disabled"], ci = { class: "rm-panel-body" }, mi = {
  key: 1,
  class: "rm-form"
}, vi = { class: "rm-field" }, fi = ["value", "disabled"], pi = { class: "rm-field" }, yi = ["value", "disabled"], gi = { class: "rm-field-row" }, bi = { class: "rm-field" }, hi = ["value", "disabled"], ki = ["value"], $i = { class: "rm-field rm-field--narrow" }, wi = ["value", "disabled"], Ei = {
  key: 2,
  class: "rm-form"
}, Ci = { class: "rm-field" }, Ii = ["value", "disabled"], xi = { class: "rm-field" }, Di = ["value", "disabled"], Mi = { class: "rm-field rm-field--narrow" }, Si = ["value", "disabled"], _i = {
  key: 3,
  class: "rm-form"
}, Ti = { class: "rm-field" }, Ni = ["value", "disabled"], Ai = { class: "rm-field" }, Pi = ["value", "disabled"], Li = { class: "rm-field-row" }, Oi = { class: "rm-field" }, Bi = ["value", "disabled"], Ri = ["value"], Ki = { class: "rm-field" }, Fi = ["value", "disabled"], zi = ["value"], Ui = {
  key: 0,
  class: "rm-chain"
}, Yi = ["onClick"], Vi = {
  key: 4,
  class: "rm-form"
}, qi = { class: "rm-dep" }, Xi = { class: "rm-field" }, Gi = ["value", "disabled"], Hi = ["value"], ji = { class: "rm-field" }, Wi = ["value", "disabled"], Ji = {
  key: 1,
  class: "rm-panel-foot"
}, Qi = /* @__PURE__ */ se({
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
    const t = e, a = n, l = A(() => t.state.settings.period_kind), u = A(() => it(t.state.settings.origin, t.state.settings.columns, l.value)), $ = A(() => t.selection?.kind === "initiative" && t.state.initiatives.find((p) => p.id === t.selection?.id) || null), k = A(() => t.selection?.kind === "layer" && t.state.layers.find((p) => p.id === t.selection?.id) || null), y = A(() => t.selection?.kind === "outcome" && t.state.outcomes.find((p) => p.id === t.selection?.id) || null), b = A(() => t.selection?.kind === "milestone" && t.state.milestones.find((p) => p.id === t.selection?.id) || null), w = A(() => t.selection?.kind === "dependency" && t.state.dependencies.find((p) => p.id === t.selection?.id) || null), I = {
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
    function _(p, i) {
      M({ [i]: p.target.value });
    }
    const B = () => k.value?.id || "", N = oe({
      entityKey: B,
      source: () => k.value?.title || "",
      onCommit: (p) => M({ title: p })
    }), F = oe({
      entityKey: B,
      source: () => k.value?.description || "",
      onCommit: (p) => M({ description: p })
    }), U = oe({
      entityKey: B,
      source: () => String(k.value?.sort_order ?? 0),
      normalize: (p) => Math.round(Number(p) || 0),
      format: String,
      onCommit: (p) => M({ sort_order: p })
    }), T = () => y.value?.id || "", m = oe({
      entityKey: T,
      source: () => y.value?.title || "",
      onCommit: (p) => M({ title: p })
    }), g = oe({
      entityKey: T,
      source: () => y.value?.description || "",
      onCommit: (p) => M({ description: p })
    }), z = oe({
      entityKey: T,
      source: () => String(y.value?.sort_order ?? 0),
      normalize: (p) => Math.round(Number(p) || 0),
      format: String,
      onCommit: (p) => M({ sort_order: p })
    }), re = () => b.value?.id || "", j = oe({
      entityKey: re,
      source: () => b.value?.title || "",
      onCommit: (p) => M({ title: p })
    }), W = oe({
      entityKey: re,
      source: () => b.value?.description || "",
      onCommit: (p) => M({ description: p })
    }), Z = oe({
      entityKey: () => w.value?.id || "",
      source: () => w.value?.note || "",
      onCommit: (p) => M({ note: p })
    }), x = A(() => {
      const p = t.suggestion;
      return p ? `Move to ${p.horizon} by starting in ${Ne(p.period, l.value)}.` : "";
    });
    return (p, i) => (d(), f("aside", ri, [
      o("header", li, [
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
      e.suggestion ? (d(), f("div", ai, [
        o("p", null, D(x.value), 1),
        o("div", ui, [
          o("button", {
            class: "rm-btn rm-btn--primary rm-btn--mini",
            disabled: !e.editable,
            onClick: i[1] || (i[1] = (r) => a("apply-suggestion"))
          }, "Set start", 8, di),
          o("button", {
            class: "rm-btn rm-btn--mini",
            onClick: i[2] || (i[2] = (r) => a("dismiss-suggestion"))
          }, "Keep as is")
        ])
      ])) : R("", !0),
      o("div", ci, [
        $.value ? (d(), de(ni, {
          key: 0,
          state: e.state,
          initiative: $.value,
          trace: e.trace,
          editable: e.editable,
          "apply-patch": M,
          onSelect: i[3] || (i[3] = (r, X) => a("select", r, X))
        }, null, 8, ["state", "initiative", "trace", "editable"])) : k.value ? (d(), f("div", mi, [
          o("label", vi, [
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
            }, null, 40, fi)
          ]),
          o("label", pi, [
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
            }, null, 40, yi)
          ]),
          o("div", gi, [
            o("label", bi, [
              i[57] || (i[57] = o("span", null, "Colour", -1)),
              o("select", {
                class: "rm-input",
                value: k.value.color || "var(--p-text-muted-color)",
                disabled: !e.editable,
                onChange: i[14] || (i[14] = (r) => _(r, "color"))
              }, [
                (d(!0), f(P, null, L(s(dn), (r) => (d(), f("option", {
                  key: r.value,
                  value: r.value
                }, D(r.label), 9, ki))), 128))
              ], 40, hi)
            ]),
            o("label", $i, [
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
              }, null, 40, wi)
            ])
          ]),
          i[59] || (i[59] = o("p", { class: "rm-note" }, "Order runs bottom to top: the foundation is 0.", -1))
        ])) : y.value ? (d(), f("div", Ei, [
          o("label", Ci, [
            i[60] || (i[60] = o("span", null, "Title", -1)),
            o("input", {
              class: "rm-input",
              type: "text",
              value: s(m).value,
              disabled: !e.editable,
              onFocus: i[20] || (i[20] = //@ts-ignore
              (...r) => s(m).onFocus && s(m).onFocus(...r)),
              onInput: i[21] || (i[21] = //@ts-ignore
              (...r) => s(m).onInput && s(m).onInput(...r)),
              onChange: i[22] || (i[22] = //@ts-ignore
              (...r) => s(m).commit && s(m).commit(...r)),
              onKeydown: i[23] || (i[23] = Q(K(
                //@ts-ignore
                (...r) => s(m).commit && s(m).commit(...r),
                ["prevent"]
              ), ["enter"])),
              onBlur: i[24] || (i[24] = //@ts-ignore
              (...r) => s(m).onBlur && s(m).onBlur(...r))
            }, null, 40, Ii)
          ]),
          o("label", xi, [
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
            }, null, 40, Di)
          ]),
          o("label", Mi, [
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
            }, null, 40, Si)
          ])
        ])) : b.value ? (d(), f("div", _i, [
          o("label", Ti, [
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
            }, null, 40, Ni)
          ]),
          o("label", Ai, [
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
            }, null, 40, Pi)
          ]),
          o("div", Li, [
            o("label", Oi, [
              i[65] || (i[65] = o("span", null, "Period", -1)),
              o("select", {
                class: "rm-input",
                value: b.value.period,
                disabled: !e.editable,
                onChange: i[44] || (i[44] = (r) => _(r, "period"))
              }, [
                (d(!0), f(P, null, L(u.value, (r) => (d(), f("option", {
                  key: r,
                  value: r
                }, D(s(Ne)(r, l.value)), 9, Ri))), 128))
              ], 40, Bi)
            ]),
            o("label", Ki, [
              i[67] || (i[67] = o("span", null, "Layer", -1)),
              o("select", {
                class: "rm-input",
                value: b.value.layer_id,
                disabled: !e.editable,
                onChange: i[45] || (i[45] = (r) => _(r, "layer_id"))
              }, [
                i[66] || (i[66] = o("option", { value: "" }, "— all layers —", -1)),
                (d(!0), f(P, null, L(e.state.layers, (r) => (d(), f("option", {
                  key: r.id,
                  value: r.id
                }, D(r.title), 9, zi))), 128))
              ], 40, Fi)
            ])
          ]),
          b.value.initiative_ids.length ? (d(), f("section", Ui, [
            i[68] || (i[68] = o("h4", null, "Marks", -1)),
            (d(!0), f(P, null, L(b.value.initiative_ids, (r) => (d(), f("button", {
              key: r,
              class: "rm-chain-row",
              onClick: (X) => a("select", "initiative", r)
            }, D(E(r)), 9, Yi))), 128))
          ])) : R("", !0)
        ])) : w.value ? (d(), f("div", Vi, [
          o("div", qi, [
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
          o("label", Xi, [
            i[70] || (i[70] = o("span", null, "Kind", -1)),
            o("select", {
              class: "rm-input",
              value: w.value.kind,
              disabled: !e.editable,
              onChange: i[48] || (i[48] = (r) => _(r, "kind"))
            }, [
              (d(!0), f(P, null, L(s(vn), (r) => (d(), f("option", {
                key: r,
                value: r
              }, D(r), 9, Hi))), 128))
            ], 40, Gi)
          ]),
          o("label", ji, [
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
            }, null, 40, Wi)
          ]),
          i[72] || (i[72] = o("p", { class: "rm-note" }, "Only a requires edge sits on the critical path; informs is advisory.", -1))
        ])) : (d(), de(si, {
          key: 5,
          layers: e.state.layers
        }, null, 8, ["layers"]))
      ]),
      e.selection && e.editable ? (d(), f("footer", Ji, [
        o("button", {
          class: "rm-btn rm-btn--danger",
          onClick: i[54] || (i[54] = (r) => a("remove", e.selection.kind, e.selection.id))
        }, [
          Y(s(ne), {
            icon: "tabler:trash",
            "aria-hidden": "true"
          }),
          ue("Remove " + D(C.value.toLowerCase()), 1)
        ])
      ])) : R("", !0)
    ]));
  }
});
function Zi(e) {
  return e.status === "done" ? 1 : e.status === "active" ? st(e.progress) : 0;
}
function st(e) {
  const n = Number(e);
  return Number.isFinite(n) ? Math.min(1, Math.max(0, n)) : 0;
}
function Ge(e) {
  const n = e.filter((a) => a.status !== "dropped");
  return n.length ? n.reduce((a, l) => a + Zi(l), 0) / n.length : 0;
}
function eo(e, n = {}) {
  const t = e.settings.period_kind, a = (k, y) => {
    const b = ie(k.start_period, t), w = ie(y.start_period, t);
    return b !== w ? (b ?? Number.MAX_SAFE_INTEGER) - (w ?? Number.MAX_SAFE_INTEGER) : k.sort_order - y.sort_order || k.title.localeCompare(y.title);
  }, l = e.outcomes.map((k) => {
    const y = e.initiatives.filter((b) => b.outcome_id === k.id).sort(a);
    return { outcome: k, initiatives: y, progress: Ge(y) };
  });
  n.sortByProgress && l.sort((k, y) => y.progress - k.progress);
  const u = new Set(e.outcomes.map((k) => k.id)), $ = e.initiatives.filter((k) => !k.outcome_id || !u.has(k.outcome_id)).sort(a);
  return $.length && l.push({ outcome: null, initiatives: $, progress: Ge($) }), l;
}
function He(e) {
  return Math.round(st(e) * 100);
}
const to = { class: "rm-oc" }, no = ["role", "tabindex", "onClick", "onKeydown", "onContextmenu"], io = { class: "rm-obj-why" }, oo = { class: "rm-meter" }, so = { class: "rm-meter-track" }, ro = { class: "rm-meter-value" }, lo = { class: "rm-bets" }, ao = ["onClick", "onKeydown", "onContextmenu"], uo = { class: "rm-bet-line" }, co = { class: "rm-bet-title" }, mo = { class: "rm-bet-period" }, vo = {
  key: 0,
  class: "rm-bet rm-bet--empty"
}, fo = /* @__PURE__ */ se({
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
      return t.layers.find((k) => k.id === $);
    }
    function u($) {
      return t.trace.selected ? {
        "is-sel": $ === t.trace.selected,
        "is-need": t.trace.needs.has($),
        "is-unlock": t.trace.unlocks.has($),
        "is-dim": !t.trace.chain.has($)
      } : {};
    }
    return ($, k) => (d(), f("div", to, [
      (d(!0), f(P, null, L(e.cards, (y) => (d(), f("section", {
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
          o("p", io, D(y.outcome ? y.outcome.description : "Work that serves no stated outcome."), 1)
        ], 42, no),
        o("div", oo, [
          o("span", so, [
            o("span", {
              class: "rm-meter-fill",
              style: J({ width: `${s(He)(y.progress)}%` })
            }, null, 4)
          ]),
          o("span", ro, D(s(He)(y.progress)) + "%", 1)
        ]),
        o("ul", lo, [
          (d(!0), f(P, null, L(y.initiatives, (b) => (d(), f("li", {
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
            o("span", uo, [
              o("i", {
                class: "rm-dot",
                style: J({ "--rm-dot-color": l(b.layer_id)?.color || "var(--rm-accent)" })
              }, null, 4),
              o("span", co, D(b.title), 1),
              Y(Le, {
                confidence: b.confidence
              }, null, 8, ["confidence"])
            ]),
            o("span", mo, D(b.start_period ? s(Ie)(b.start_period, e.periodKind) : "—"), 1)
          ], 46, ao))), 128)),
          y.initiatives.length ? R("", !0) : (d(), f("li", vo, "No bets filed here yet."))
        ])
      ]))), 128))
    ]));
  }
});
function po(e, n, t) {
  if (t === "vertical") {
    const y = e.x + e.width / 2, b = e.y, w = n.x + n.width / 2, I = n.y + n.height, C = (b + I) / 2;
    return `M${ee(y)},${ee(b)} C${ee(y)},${ee(C)} ${ee(w)},${ee(C)} ${ee(w)},${ee(I)}`;
  }
  const a = e.x + e.width, l = e.y + e.height / 2, u = n.x, $ = n.y + n.height / 2, k = Math.max(16, (u - a) / 2);
  return `M${ee(a)},${ee(l)} C${ee(a + k)},${ee(l)} ${ee(u - k)},${ee($)} ${ee(u)},${ee($)}`;
}
function ee(e) {
  return Math.round(e * 100) / 100;
}
function rt(e, n, t) {
  const a = t.chain, l = t.selectedOnly || "", u = [];
  for (const $ of e || []) {
    if (l && $.from_id !== l && $.to_id !== l) continue;
    const k = n.get($.from_id), y = n.get($.to_id);
    !k || !y || u.push({
      id: $.id,
      d: po(k, y, t.orientation),
      kind: $.kind,
      hot: !!(a && a.has($.from_id) && a.has($.to_id))
    });
  }
  return u;
}
function yo(e, n = {}) {
  const t = e.settings.period_kind, a = [...e.layers].sort((u, $) => $.sort_order - u.sort_order || $.title.localeCompare(u.title)), l = n.rank;
  return a.map((u) => {
    const $ = e.initiatives.filter((k) => k.layer_id === u.id && (n.includeDropped || k.status !== "dropped")).sort((k, y) => {
      if (l) {
        const I = (l.get(y.id) ?? 0) - (l.get(k.id) ?? 0);
        if (I) return I;
      }
      const b = ie(k.start_period, t), w = ie(y.start_period, t);
      return b !== w ? (b ?? Number.MAX_SAFE_INTEGER) - (w ?? Number.MAX_SAFE_INTEGER) : k.sort_order - y.sort_order || k.title.localeCompare(y.title);
    });
    return { layer: u, initiatives: $ };
  });
}
function go(e, n = {}) {
  return (e || []).filter((t) => t.kind === "requires" || n.includeInforms && t.kind === "informs");
}
function bo(e, n, t) {
  return rt(e, n, { orientation: "vertical", chain: t });
}
const ho = {
  class: "rm-overlay",
  "aria-hidden": "true"
}, ko = ["d"], $o = { class: "rm-stratum-lab" }, wo = { key: 0 }, Eo = { class: "rm-stratum-pills" }, Co = ["data-initiative-id", "title", "onClick", "onContextmenu"], Io = {
  key: 0,
  class: "rm-pill-rank"
}, xo = {
  key: 0,
  class: "rm-stratum-empty"
}, Do = /* @__PURE__ */ se({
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
        const _ = E.getBoundingClientRect();
        C.set(M, { id: M, x: _.left - I.left, y: _.top - I.top, width: _.width, height: _.height });
      }
      u.value = C;
    }
    const k = A(() => bo(t.edges, u.value, t.trace.chain));
    let y = null;
    pe(l, (w) => {
      y?.disconnect(), y = null, !(!w || typeof ResizeObserver > "u") && (y = new ResizeObserver(() => $()), y.observe(w));
    }, { immediate: !0 }), pe(() => t.bands, () => {
      ge($);
    }, { immediate: !0 }), Ce(() => {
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
    return (w, I) => (d(), f("div", {
      class: "rm-strata",
      ref_key: "rootEl",
      ref: l
    }, [
      (d(), f("svg", ho, [
        (d(!0), f(P, null, L(k.value, (C) => (d(), f("path", {
          key: C.id,
          d: C.d,
          class: V([`rm-edge--${C.kind}`, { "is-hot": C.hot }])
        }, null, 10, ko))), 128))
      ])),
      (d(!0), f(P, null, L(e.bands, (C) => (d(), f("div", {
        key: C.layer.id,
        class: "rm-stratum"
      }, [
        o("div", $o, [
          o("i", {
            class: "rm-dot",
            style: J({ "--rm-dot-color": C.layer.color || "var(--rm-accent)" })
          }, null, 4),
          o("div", null, [
            ue(D(C.layer.title) + " ", 1),
            C.layer.description ? (d(), f("small", wo, D(C.layer.description), 1)) : R("", !0)
          ])
        ]),
        o("div", Eo, [
          (d(!0), f(P, null, L(C.initiatives, (E) => (d(), f("button", {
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
            e.ranks && e.ranks.get(E.id) ? (d(), f("em", Io, D(e.ranks.get(E.id)), 1)) : R("", !0)
          ], 46, Co))), 128)),
          C.initiatives.length ? R("", !0) : (d(), f("span", xo, "No work in this layer."))
        ])
      ]))), 128))
    ], 512));
  }
});
function lt(e, n, t, a, l = 0.5) {
  const u = ie(e, a);
  if (u === null || t <= 0) return null;
  const $ = (u - n + l) / t;
  return $ < 0 || $ > 1 ? null : $;
}
function Mo(e) {
  return typeof e != "number" || !Number.isFinite(e) ? 0.5 : Math.min(1, Math.max(0, e));
}
function So(e, n) {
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
function To(e, n, t, a) {
  const l = /* @__PURE__ */ new Map();
  for (const k of e || []) {
    if (n === null) continue;
    const y = l.get(k.period);
    if (y) {
      y.group.push(k);
      continue;
    }
    const b = lt(k.period, n, t, a);
    b !== null && l.set(k.period, { left: b, group: [k] });
  }
  const u = [];
  let $ = 1;
  for (const [k, { left: y, group: b }] of l)
    b.sort((w, I) => w.title.localeCompare(I.title) || w.id.localeCompare(I.id)), $ = Math.max($, b.length), b.forEach((w, I) => u.push({ milestone: w, period: k, row: I, left: y }));
  return { marks: u, rows: $ };
}
function No(e, n = {}) {
  const t = e.settings.period_kind, a = ie(e.settings.origin, t), l = Math.max(1, Math.floor(e.settings.columns) || 0), $ = Wt(e.settings.origin, l, t).map((E, M) => ({
    key: E,
    label: Ie(E, t),
    index: (a ?? 0) + M,
    current: E === e.current_period
  })), k = a ?? 0, y = k + l - 1, b = e.initiatives.filter((E) => n.includeDropped || E.status !== "dropped"), w = e.layers.map((E) => {
    const M = b.filter((T) => T.layer_id === E.id), { placed: _, unscheduled: B } = So(M, t), N = _.filter((T) => T.end >= k && T.start <= y), F = _.filter((T) => T.end < k || T.start > y).map((T) => T.initiative), U = _o(N).map((T) => T.map((m) => {
      const g = Math.max(m.start, k), z = Math.min(m.end, y);
      return {
        initiative: m.initiative,
        colStart: g - k + 1,
        span: z - g + 1,
        clippedStart: m.start < k,
        clippedEnd: m.end > y
      };
    }));
    return { layer: E, rows: U, unscheduled: B, offscreen: F };
  }), I = To(e.milestones, a, l, t), C = a === null ? null : lt(e.current_period, a, l, t, Mo(e.current_position));
  return { columns: $, lanes: w, milestones: I.marks, milestoneRows: I.rows, todayPosition: C };
}
function Ao(e, n, t, a) {
  return t ? rt(e, n, { orientation: "horizontal", selectedOnly: t, chain: a }) : [];
}
function Po(e, n) {
  return !Number.isFinite(n) || n <= 0 ? 0 : Math.round(e / n);
}
function _e(e) {
  const n = Po(e.dx, e.columnWidth), t = Math.max(1, Math.round(e.span) || 1);
  if (e.mode === "resize") {
    const u = Math.max(1, e.windowEnd - e.startIndex + 1);
    return { startIndex: e.startIndex, span: Math.min(u, Math.max(1, t + n)) };
  }
  const a = Math.max(e.windowStart, e.windowEnd - t + 1);
  return { startIndex: Math.min(a, Math.max(e.windowStart, e.startIndex + n)), span: t };
}
function Lo(e, n) {
  if (!e.length) return null;
  for (const l of e) if (n >= l.top && n < l.bottom) return l.layerId;
  let t = e[0], a = 1 / 0;
  for (const l of e) {
    const u = n < l.top ? l.top - n : n - l.bottom;
    u < a && (a = u, t = l);
  }
  return t.layerId;
}
const Oo = { class: "rm-tl-head" }, Bo = ["title", "aria-label", "onClick", "onContextmenu"], Ro = { class: "rm-tl-lab" }, Ko = { key: 0 }, Fo = { class: "rm-tl-rows" }, zo = ["data-initiative-id", "title", "onPointerdown", "onClick", "onKeydown", "onContextmenu"], Uo = { class: "rm-bar-title" }, Yo = { class: "rm-bar-size" }, Vo = ["aria-label", "onPointerdown"], qo = {
  key: 0,
  class: "rm-tl-row rm-tl-row--empty"
}, Xo = {
  key: 0,
  class: "rm-tl-aside"
}, Go = ["title", "onClick", "onContextmenu"], Ho = ["title", "onClick"], jo = {
  class: "rm-overlay",
  "aria-hidden": "true"
}, Wo = ["d"], Jo = /* @__PURE__ */ se({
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
    const t = e, a = n, l = G(null), u = /* @__PURE__ */ new Map(), $ = G(/* @__PURE__ */ new Map()), k = A(() => t.state.settings.period_kind), y = A(() => ie(t.state.settings.origin, k.value) ?? 0), b = A(() => Math.max(1, t.model.columns.length)), w = A(() => ({ "--rm-cols": String(b.value) })), I = G(null);
    let C = 0;
    function E(x) {
      Date.now() < C || a("select", "initiative", x);
    }
    function M(x, p) {
      p instanceof HTMLElement ? u.set(x, p) : u.delete(x);
    }
    function _() {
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
    const B = A(() => Ao(t.state.dependencies, $.value, t.selectedId, t.trace.chain));
    let N = null;
    pe(l, (x) => {
      N?.disconnect(), N = null, !(!x || typeof ResizeObserver > "u") && (N = new ResizeObserver(() => _()), N.observe(x));
    }, { immediate: !0 }), pe([() => t.model, () => t.selectedId], () => {
      ge(_);
    }, { immediate: !0, deep: !1 }), Ce(() => {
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
    function m() {
      const p = t.state.layers.map((i) => u.get(i.id)).find(Boolean)?.querySelector(".rm-tl-rows");
      return p ? p.clientWidth / b.value : 0;
    }
    function g(x, p, i) {
      if (!t.editable || x.button !== 0) return;
      const r = ie(p.initiative.start_period, k.value);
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
        columnWidth: m(),
        bands: T(),
        moved: !1
      }, window.addEventListener("pointermove", z), window.addEventListener("pointerup", re), window.addEventListener("keydown", j, !0));
    }
    function z(x) {
      const p = I.value;
      if (!(!p || x.pointerId !== p.pointerId)) {
        if (p.dx = x.clientX - p.originX, p.dy = p.mode === "move" ? x.clientY - p.originY : 0, (Math.abs(p.dx) > 3 || Math.abs(p.dy) > 3) && (p.moved = !0), p.mode === "move") {
          const i = l.value, r = i ? x.clientY - i.getBoundingClientRect().top : 0;
          p.targetLayerId = Lo(p.bands, r) || p.layerId;
        }
        I.value = { ...p };
      }
    }
    function re(x) {
      const p = I.value;
      !p || x.pointerId !== p.pointerId || W(p.moved);
    }
    function j(x) {
      x.key !== "Escape" || !I.value || (x.preventDefault(), x.stopPropagation(), W(!1));
    }
    function W(x) {
      const p = I.value;
      if (window.removeEventListener("pointermove", z), window.removeEventListener("pointerup", re), window.removeEventListener("keydown", j, !0), I.value = null, !p || !x) return;
      C = Date.now() + 300;
      const i = _e(U(p)), r = {};
      p.mode === "resize" ? i.span !== p.span && (r.span = i.span) : (i.startIndex !== p.startIndex && (r.startPeriod = be(i.startIndex, k.value)), p.targetLayerId !== p.layerId && (r.layerId = p.targetLayerId)), Object.keys(r).length && a("place", p.id, r);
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
    return (x, p) => (d(), f("div", {
      class: V(["rm-tl", { "rm-tl--compact": e.compact, "rm-tl--dragging": !!I.value }]),
      style: J(w.value),
      ref_key: "gridEl",
      ref: l
    }, [
      o("div", Oo, [
        p[0] || (p[0] = o("div", { class: "rm-tl-head-lab" }, "Layer", -1)),
        (d(!0), f(P, null, L(e.model.columns, (i) => (d(), f("div", {
          key: i.key,
          class: V({ "is-current": i.current })
        }, D(i.label), 3))), 128))
      ]),
      o("div", {
        class: "rm-tl-ms",
        style: J({ "--rm-ms-rows": String(e.model.milestoneRows) })
      }, [
        p[2] || (p[2] = o("div", { class: "rm-tl-head-lab" }, "Milestones", -1)),
        (d(!0), f(P, null, L(e.model.milestones, (i) => (d(), f("button", {
          key: i.milestone.id,
          class: "rm-ms",
          style: J({ left: `calc(var(--rm-label) + (100% - var(--rm-label)) * ${i.left})`, "--rm-ms-row": String(i.row) }),
          title: i.milestone.title,
          "aria-label": `Milestone ${i.milestone.title}`,
          onClick: (r) => a("select", "milestone", i.milestone.id),
          onContextmenu: K((r) => a("context", r, "milestone", i.milestone.id), ["prevent"])
        }, [
          p[1] || (p[1] = o("i", null, null, -1)),
          ue(D(i.milestone.title), 1)
        ], 44, Bo))), 128))
      ], 4),
      (d(!0), f(P, null, L(e.model.lanes, (i) => (d(), f("div", {
        key: i.layer.id,
        class: V(["rm-tl-lane", { "is-drop": I.value?.mode === "move" && I.value?.targetLayerId === i.layer.id }]),
        ref_for: !0,
        ref: (r) => M(i.layer.id, r)
      }, [
        o("div", Ro, [
          o("i", {
            class: "rm-dot",
            style: J({ "--rm-dot-color": i.layer.color || "var(--rm-accent)" })
          }, null, 4),
          o("div", null, [
            ue(D(i.layer.title) + " ", 1),
            i.layer.description ? (d(), f("small", Ko, D(i.layer.description), 1)) : R("", !0)
          ])
        ]),
        o("div", Fo, [
          (d(!0), f(P, null, L(i.rows, (r, X) => (d(), f("div", {
            key: X,
            class: "rm-tl-row"
          }, [
            (d(!0), f(P, null, L(r, (O) => (d(), f("div", {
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
              o("span", Uo, D(O.initiative.title), 1),
              o("span", Yo, D(O.initiative.size), 1),
              e.editable ? (d(), f("span", {
                key: 0,
                class: "rm-bar-grip",
                role: "separator",
                "aria-label": `Resize ${O.initiative.title}`,
                onPointerdown: K((te) => g(te, O, "resize"), ["stop"])
              }, null, 40, Vo)) : R("", !0)
            ], 46, zo))), 128))
          ]))), 128)),
          i.rows.length ? R("", !0) : (d(), f("div", qo))
        ]),
        i.unscheduled.length || i.offscreen.length ? (d(), f("div", Xo, [
          (d(!0), f(P, null, L(i.unscheduled, (r) => (d(), f("button", {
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
            ue(D(r.title), 1)
          ], 46, Go))), 128)),
          (d(!0), f(P, null, L(i.offscreen, (r) => (d(), f("button", {
            key: r.id,
            class: V(["rm-chip rm-chip--offscreen", fe(r.id)]),
            style: J({ "--rm-layer": Z(r.layer_id) }),
            title: `${r.title} — ${r.start_period}, outside the visible window`,
            onClick: (X) => a("select", "initiative", r.id)
          }, D(r.title), 15, Ho))), 128))
        ])) : R("", !0)
      ], 2))), 128)),
      e.model.todayPosition !== null ? (d(), f("div", {
        key: 0,
        class: "rm-today",
        style: J({ "--rm-today-pos": String(e.model.todayPosition) })
      }, null, 4)) : R("", !0),
      (d(), f("svg", jo, [
        (d(!0), f(P, null, L(B.value, (i) => (d(), f("path", {
          key: i.id,
          d: i.d,
          class: V([`rm-edge--${i.kind}`, { "is-hot": i.hot }])
        }, null, 10, Wo))), 128))
      ]))
    ], 6));
  }
});
function Ee(e, n) {
  const t = e, a = t?.response?.data?.error ?? t?.data?.error, l = typeof a == "string" && a ? a : typeof t?.message == "string" && t.message && !/status code|request failed/i.test(t.message) ? t.message : "";
  return l ? /nothing to undo/i.test(l) ? "Nothing to undo." : /nothing to redo/i.test(l) ? "Nothing to redo." : l : n;
}
class Qo {
  constructor(n) {
    this.roadmapId = n;
  }
  base() {
    return `/api/v1/workspace/roadmaps/${encodeURIComponent(this.roadmapId)}`;
  }
  /** The full snapshot: settings, every collection, current period, history position. */
  async state() {
    try {
      const { data: n } = await we.get(this.base());
      if (!n.success) throw new Error(n.error || "failed to load the roadmap");
      return n.roadmap;
    } catch (n) {
      throw new Error(Ee(n, "Couldn’t load the roadmap."));
    }
  }
  /** One validated batch; the whole batch fails or the whole batch lands. */
  async apply(n) {
    try {
      const { data: t } = await we.post(`${this.base()}/apply`, { commands: n });
      if (!t.success) throw new Error(t.error || "apply failed");
      return t.roadmap;
    } catch (t) {
      throw new Error(Ee(t, "Couldn’t save the change."));
    }
  }
  async undo() {
    try {
      const { data: n } = await we.post(`${this.base()}/undo`, {});
      if (!n.success) throw new Error(n.error || "undo failed");
      return n.roadmap;
    } catch (n) {
      throw new Error(Ee(n, "Nothing to undo."));
    }
  }
  async redo() {
    try {
      const { data: n } = await we.post(`${this.base()}/redo`, {});
      if (!n.success) throw new Error(n.error || "redo failed");
      return n.roadmap;
    } catch (n) {
      throw new Error(Ee(n, "Nothing to redo."));
    }
  }
}
function ce() {
  const e = globalThis.crypto;
  return e && typeof e.randomUUID == "function" ? e.randomUUID() : `id-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
function je(e) {
  const n = { id: e.id || ce(), title: e.title };
  return e.description && (n.description = e.description), e.color && (n.color = e.color), e.icon && (n.icon = e.icon), e.sortOrder !== void 0 && (n.sort_order = e.sortOrder), { type: H.LAYER_ADDED, body: n };
}
function Zo(e, n) {
  return { type: H.LAYER_UPDATED, body: { id: e, ...n } };
}
function es(e) {
  return { type: H.LAYER_REMOVED, body: { id: e } };
}
function ts(e) {
  const n = { id: e.id || ce(), title: e.title };
  return e.description && (n.description = e.description), e.sortOrder !== void 0 && (n.sort_order = e.sortOrder), { type: H.OUTCOME_ADDED, body: n };
}
function ns(e, n) {
  return { type: H.OUTCOME_UPDATED, body: { id: e, ...n } };
}
function is(e) {
  return { type: H.OUTCOME_REMOVED, body: { id: e } };
}
function os(e) {
  const n = { id: e.id || ce(), title: e.title, layer_id: e.layerId };
  return e.description && (n.description = e.description), e.outcomeId && (n.outcome_id = e.outcomeId), e.status && (n.status = e.status), e.confidence && (n.confidence = e.confidence), e.size && (n.size = e.size), e.startPeriod && (n.start_period = e.startPeriod), e.span !== void 0 && (n.span = e.span), e.progress !== void 0 && (n.progress = e.progress), e.owner && (n.owner = e.owner), e.tags && (n.tags = e.tags), e.properties && (n.properties = e.properties), e.sortOrder !== void 0 && (n.sort_order = e.sortOrder), { type: H.INITIATIVE_ADDED, body: n };
}
function ss(e, n) {
  return { type: H.INITIATIVE_UPDATED, body: { id: e, ...n } };
}
function rs(e, n) {
  const t = { id: e };
  return n.startPeriod !== void 0 && (t.start_period = n.startPeriod), n.span !== void 0 && (t.span = Math.max(1, Math.round(n.span))), n.layerId !== void 0 && (t.layer_id = n.layerId), { type: H.INITIATIVE_UPDATED, body: t };
}
function ls(e) {
  return { type: H.INITIATIVE_REMOVED, body: { id: e } };
}
function We(e) {
  const n = { id: e.id || ce(), from_id: e.fromId, to_id: e.toId };
  return e.kind && (n.kind = e.kind), e.note && (n.note = e.note), { type: H.DEPENDENCY_ADDED, body: n };
}
function as(e, n) {
  return { type: H.DEPENDENCY_UPDATED, body: { id: e, ...n } };
}
function Je(e) {
  return { type: H.DEPENDENCY_REMOVED, body: { id: e } };
}
function us(e) {
  const n = { id: e.id || ce(), title: e.title, period: e.period };
  return e.description && (n.description = e.description), e.layerId && (n.layer_id = e.layerId), e.initiativeIds && (n.initiative_ids = e.initiativeIds), { type: H.MILESTONE_ADDED, body: n };
}
function Qe(e, n) {
  return { type: H.MILESTONE_UPDATED, body: { id: e, ...n } };
}
function ds(e) {
  return { type: H.MILESTONE_REMOVED, body: { id: e } };
}
function Te(e) {
  return { type: H.SETTINGS_UPDATED, body: { settings: { ...e } } };
}
function cs(e, n) {
  return { type: H.LENS_STATE_SET, body: { lens: e, state: n } };
}
const at = 2;
function ms(e, n, t) {
  if (e.status === "done" || e.status === "dropped") return "past";
  const a = ie(e.start_period, t), l = ie(n, t);
  return a === null || l === null || a > l + at ? "later" : a <= l ? "now" : "next";
}
const Ze = [
  { horizon: "now", title: "Now", hint: "in flight or next up" },
  { horizon: "next", title: "Next", hint: "after current work lands" },
  { horizon: "later", title: "Later", hint: "directionally right, not scheduled" }
];
function vs(e, n = {}) {
  const t = e.settings.period_kind;
  return (n.includePast ? [...Ze, { horizon: "past", title: "Shipped", hint: "done or dropped" }] : Ze).map((l) => {
    const u = e.initiatives.filter((k) => ms(k, e.current_period, t) === l.horizon), $ = [];
    for (const k of e.layers) {
      const y = u.filter((b) => b.layer_id === k.id);
      y.length && $.push({ layer: k, initiatives: y });
    }
    return { ...l, groups: $, count: u.length };
  });
}
function fs(e, n, t) {
  const a = ie(n, t);
  return a === null ? null : e === "now" ? a : e === "next" ? a + 1 : e === "later" ? a + at + 1 : null;
}
function ps(e, n) {
  return `kickside.thread.${e}.projection.${n}`;
}
function ys(e) {
  return `kickside.thread.${e}`;
}
const gs = [250, 750, 1500, 3e3];
function bs(e, n, t) {
  const a = t.delays ?? gs, l = t.setTimer ?? setTimeout, u = t.clearTimer ?? ((E) => clearTimeout(E));
  let $ = !0, k = 0, y = null;
  function b() {
    y !== null && (u(y), y = null);
  }
  function w() {
    k += 1, b(), t.refresh();
  }
  function I() {
    const E = ++k, M = t.fingerprint();
    b();
    const _ = async (B) => {
      await t.refresh(), !(!$ || E !== k) && t.fingerprint() === M && (B >= a.length || (y = l(() => {
        y = null, _(B + 1);
      }, a[B])));
    };
    _(0);
  }
  const C = [];
  try {
    C.push(t.subscribe(ps(e, n), w)), C.push(t.subscribe(ys(e), I));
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
    $ = !1, k += 1, b();
    const E = [];
    for (const M of C)
      try {
        M();
      } catch (_) {
        E.push(_);
      }
    if (E.length) throw new AggregateError(E, "Couldn’t close live updates.");
  };
}
const hs = ["start_period", "span", "layer_id"];
function ks(e, n, t) {
  for (const a of n) {
    if (a.type !== H.INITIATIVE_UPDATED) continue;
    const l = String(a.body.id || "");
    if (!l) continue;
    const u = {};
    for (const $ of hs)
      if (a.body[$] !== void 0) {
        if ($ === "span") {
          const k = Number(a.body.span);
          Number.isFinite(k) && (u.span = k);
          continue;
        }
        u[$] = String(a.body[$]);
      }
    Object.keys(u).length && e.set(l, { revision: t, placement: u });
  }
}
function $s(e, n) {
  for (const [t, a] of e)
    a.revision === n && e.delete(t);
}
function ws(e, n) {
  return (n.start_period === void 0 || e.start_period === n.start_period) && (n.span === void 0 || e.span === n.span) && (n.layer_id === void 0 || e.layer_id === n.layer_id);
}
function Es(e, n, t) {
  if (!n.size) return e;
  const a = new Set((e.initiatives || []).map((u) => u.id));
  for (const u of [...n.keys()]) a.has(u) || n.delete(u);
  if (!n.size) return e;
  const l = (e.initiatives || []).map((u) => {
    const $ = n.get(u.id);
    return $ ? t && ws(u, $.placement) ? (n.delete(u.id), u) : { ...u, ...$.placement } : u;
  });
  return { ...e, initiatives: l };
}
const Cs = /* @__PURE__ */ new Set(["INPUT", "TEXTAREA", "SELECT"]);
function Be(e) {
  const n = e?.tagName;
  return typeof n == "string" && Cs.has(n.toUpperCase());
}
function Is(e) {
  if (Be(e.target)) return null;
  const n = !!(e.ctrlKey || e.metaKey);
  return n && (e.key === "z" || e.key === "Z") ? e.shiftKey ? "redo" : "undo" : n && (e.key === "y" || e.key === "Y") ? "redo" : e.key === "Delete" || e.key === "Backspace" ? "delete" : e.key === "Escape" ? "escape" : null;
}
function xs(e) {
  if (Be(e.target) || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return null;
  const n = Number(e.key);
  return !Number.isInteger(n) || n < 1 || n > Ae.length ? null : Ae[n - 1];
}
function Ds(e, n = "requires") {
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
function Pe(e, n, t) {
  const a = /* @__PURE__ */ new Set(), l = [...n.get(e) || []];
  for (; l.length; ) {
    const u = l.shift();
    u === e || a.has(u) || (a.add(u), t && l.push(...n.get(u) || []));
  }
  return a;
}
const Ms = { selected: "", needs: /* @__PURE__ */ new Set(), unlocks: /* @__PURE__ */ new Set(), chain: /* @__PURE__ */ new Set() };
function Ss(e, n, t = !1) {
  if (!e) return Ms;
  const a = Pe(e, n.needs, t), l = Pe(e, n.unlocks, t), u = /* @__PURE__ */ new Set([e, ...a, ...l]);
  return { selected: e, needs: a, unlocks: l, chain: u };
}
function _s(e, n) {
  return Pe(e, n.unlocks, !0).size;
}
function Ts(e, n) {
  return e.map((t) => ({ id: t, score: _s(t, n) })).sort((t, a) => a.score - t.score || t.id.localeCompare(a.id));
}
const Ns = { class: "rm-top" }, As = { class: "rm-brand" }, Ps = {
  key: 0,
  class: "rm-lenses",
  "aria-label": "Lens"
}, Ls = ["aria-pressed", "title", "aria-label", "onClick"], Os = {
  key: 1,
  class: "rm-tools"
}, Bs = { class: "rm-window" }, Rs = ["value"], Ks = ["value"], Fs = ["disabled"], zs = ["disabled"], Us = {
  key: 0,
  class: "rm-error",
  role: "status"
}, Ys = { class: "rm-body" }, Vs = { class: "rm-stage" }, qs = {
  key: 0,
  class: "rm-status"
}, Xs = {
  key: 1,
  class: "rm-foot"
}, Gs = { key: 0 }, Hs = /* @__PURE__ */ se({
  __name: "RoadmapApp",
  setup(e) {
    const n = Pt(), t = A(() => n.value?.entryId || ""), a = A(() => (n.value?.mode || "preview") === "full"), l = A(() => a.value && !n.value?.readOnly), u = G(null), $ = G(!0), k = G(""), y = G("timeline"), b = G(null), w = G(!0), I = G(null), C = G(null), E = G(null), M = G({}), _ = /* @__PURE__ */ new Map();
    let B = 0, N = 0, F = !1, U = Promise.resolve();
    const T = A(() => new Qo(t.value)), m = ["var(--p-text-muted-color)", "var(--p-primary-color)", "color-mix(in srgb, var(--p-primary-color) 70%, var(--p-text-color))", "color-mix(in srgb, var(--p-primary-color) 55%, var(--p-text-color))", "color-mix(in srgb, var(--p-primary-color) 85%, var(--p-text-color))"], g = ["Platform", "Product", "Cloud", "Services", "Monetization"];
    function z(c, v) {
      return M.value[c]?.[v] === !0;
    }
    function re(c, v) {
      const h = { ...M.value[c] || {}, [v]: !z(c, v) };
      M.value = { ...M.value, [c]: h };
    }
    const j = A(() => z("timeline", "dropped")), W = A(() => z("horizons", "past")), fe = A(() => z("strata", "informs")), Z = A(() => z("strata", "critical")), x = A(() => z("outcomes", "progress")), p = A(() => Ds(u.value?.dependencies || [])), i = A(() => b.value?.kind === "initiative" ? b.value.id : null), r = A(() => Ss(i.value, p.value, y.value === "strata")), X = A(() => u.value ? No(u.value, { includeDropped: j.value }) : null), O = A(() => u.value ? vs(u.value, { includePast: W.value }) : []), te = A(() => {
      if (!(!u.value || !Z.value))
        return new Map(Ts(u.value.initiatives.map((c) => c.id), p.value).map((c) => [c.id, c.score]));
    }), ut = A(() => u.value ? yo(u.value, { includeDropped: j.value, rank: te.value }) : []), dt = A(() => go(u.value?.dependencies || [], { includeInforms: fe.value })), ct = A(() => u.value ? eo(u.value, { sortByProgress: x.value }) : []), mt = A(() => (u.value?.layers.length || 0) > 0), vt = A(() => {
      const c = X.value;
      return !c || !c.columns.length ? "" : `${c.columns[0].label} – ${c.columns[c.columns.length - 1].label}`;
    }), ft = {
      timeline: "tabler:timeline",
      horizons: "tabler:layout-columns",
      strata: "tabler:stack-2",
      outcomes: "tabler:target-arrow"
    };
    function xe(c, v = !1) {
      const h = u.value?.seq;
      if (v && typeof c.seq == "number" && typeof h == "number" && c.seq < h)
        return !1;
      const S = Es(c, _, v), q = S.settings || Xe;
      return u.value = {
        entry_id: S.entry_id || t.value,
        thread_id: S.thread_id || "",
        seq: typeof S.seq == "number" ? S.seq : void 0,
        settings: {
          period_kind: q.period_kind || "quarter",
          origin: q.origin || "",
          columns: Math.max(1, Number(q.columns) || Xe.columns),
          default_lens: q.default_lens || "timeline",
          lens_state: q.lens_state || {}
        },
        current_period: S.current_period || "",
        current_position: typeof S.current_position == "number" ? S.current_position : void 0,
        layers: S.layers || [],
        outcomes: S.outcomes || [],
        initiatives: S.initiatives || [],
        dependencies: S.dependencies || [],
        milestones: S.milestones || [],
        counts: S.counts || { layers: 0, outcomes: 0, initiatives: 0, dependencies: 0, milestones: 0 },
        can_undo: S.can_undo === !0,
        can_redo: S.can_redo === !0
      }, F || (F = !0, M.value = u.value.settings.lens_state, y.value = a.value ? u.value.settings.default_lens : "timeline"), b.value && !pt(b.value) && (b.value = null), !0;
    }
    function pt(c) {
      const v = u.value;
      return v ? {
        initiative: v.initiatives,
        dependency: v.dependencies,
        milestone: v.milestones,
        layer: v.layers,
        outcome: v.outcomes
      }[c.kind].some((S) => S.id === c.id) : !1;
    }
    async function De(c = !1) {
      if (!t.value) {
        k.value = "entry id required", $.value = !1;
        return;
      }
      const v = ++N;
      try {
        const h = await T.value.state();
        if (v !== N) return;
        xe(h, c), k.value = "";
      } catch (h) {
        if (v !== N) return;
        k.value = h instanceof Error ? h.message : "Couldn’t load the roadmap.";
      } finally {
        v === N && ($.value = !1);
      }
    }
    function Re(c) {
      const v = U.then(c);
      return U = v.then(
        () => {
        },
        (h) => {
          k.value = h instanceof Error ? h.message : "Couldn’t save the change.";
        }
      ), v;
    }
    async function yt(c, v = {}) {
      try {
        const h = await T.value.apply(c);
        return N += 1, xe(h), k.value = "", !0;
      } catch (h) {
        return v.moveRevision !== void 0 && ($s(_, v.moveRevision), await De()), k.value = h instanceof Error ? h.message : "Couldn’t save the change.", !1;
      }
    }
    function le(c, v = {}) {
      return !l.value || !c.length ? Promise.resolve(!1) : Re(() => yt(c, v));
    }
    async function gt(c) {
      const v = u.value;
      if (!v || c === "undo" && !v.can_undo || c === "redo" && !v.can_redo) return;
      const h = B;
      try {
        const S = c === "undo" ? await T.value.undo() : await T.value.redo();
        for (const [q, ae] of [..._.entries()])
          ae.revision <= h && _.delete(q);
        N += 1, xe(S), k.value = "";
      } catch (S) {
        k.value = S instanceof Error ? S.message : `Couldn’t ${c}.`;
      }
    }
    function he(c) {
      return l.value ? Re(() => gt(c)) : Promise.resolve();
    }
    function me(c, v) {
      const h = b.value;
      b.value = h && h.kind === c && h.id === v ? null : { kind: c, id: v }, b.value && (w.value = !0), C.value = null;
    }
    function Ke(c) {
      y.value = c;
    }
    const Fe = A(() => u.value?.settings.default_lens === y.value);
    function bt() {
      Fe.value || le([Te({ default_lens: y.value })]);
    }
    function ht() {
      le([cs(y.value, M.value[y.value] || {})]);
    }
    async function kt() {
      I.value = null, await ge(), E.value?.focus();
    }
    function $t(c) {
      I.value = {
        x: c.clientX,
        y: c.clientY,
        items: [
          { label: "Set as default lens", action: bt, disabled: Fe.value },
          { label: "Remember view", action: ht }
        ]
      };
    }
    function wt(c, v, h) {
      return le([{
        initiative: ss,
        dependency: as,
        milestone: Qe,
        layer: Zo,
        outcome: ns
      }[c](v, h)]);
    }
    function Et(c, v) {
      const h = u.value;
      if (!h) return [];
      if (c !== "initiative")
        return [{
          dependency: Je,
          milestone: ds,
          layer: es,
          outcome: is
        }[c](v)];
      const S = [];
      for (const q of h.dependencies)
        (q.from_id === v || q.to_id === v) && S.push(Je(q.id));
      for (const q of h.milestones)
        q.initiative_ids.includes(v) && S.push(Qe(q.id, { initiative_ids: q.initiative_ids.filter((ae) => ae !== v) }));
      return S.push(ls(v)), S;
    }
    function Me(c, v) {
      const h = Et(c, v);
      h.length && (b.value?.id === v && (b.value = null), le(h));
    }
    function ze(c, v) {
      const h = rs(c, v), S = ++B;
      ks(_, [h], S), le([h], { moveRevision: S });
    }
    async function ke(c, v, h) {
      await le([h]) && me(c, v);
    }
    function Ue(c) {
      const v = u.value;
      if (!v || !v.layers.length) return;
      const h = ce(), S = c || (i.value ? v.initiatives.find((q) => q.id === i.value)?.layer_id : "") || v.layers[0].id;
      ke("initiative", h, os({ id: h, title: "New initiative", layerId: S, startPeriod: v.current_period, status: "idea" }));
    }
    function Ye() {
      const c = u.value;
      if (!c) return;
      const v = ce(), h = c.layers.reduce((S, q) => Math.max(S, q.sort_order), -1) + 1;
      ke("layer", v, je({ id: v, title: "New layer", color: m[h % m.length], sortOrder: h }));
    }
    function Ct() {
      const c = g.map((v, h) => je({ title: v, color: m[h % m.length], sortOrder: h }));
      le(c);
    }
    function It() {
      const c = u.value;
      if (!c) return;
      const v = ce();
      ke("outcome", v, ts({ id: v, title: "New outcome", sortOrder: c.outcomes.length }));
    }
    function xt() {
      const c = u.value;
      if (!c || !c.current_period) return;
      const v = ce();
      ke("milestone", v, us({ id: v, title: "New milestone", period: c.current_period }));
    }
    function Ve(c) {
      const v = u.value;
      if (!v) return;
      const h = jt(v.settings.origin, c, v.settings.period_kind);
      h && le([Te({ origin: h })]);
    }
    function Dt(c) {
      const v = Math.max(1, Math.round(Number(c.target.value) || 0));
      le([Te({ columns: v })]);
    }
    function Mt(c, v) {
      const h = u.value;
      if (!h) return;
      const S = fs(v, h.current_period, h.settings.period_kind);
      S !== null && (me("initiative", c), C.value = { id: c, horizon: v, period: be(S, h.settings.period_kind) });
    }
    function St() {
      const c = C.value;
      c && (C.value = null, ze(c.id, { startPeriod: c.period }));
    }
    function $e(c, v, h) {
      if (!l.value) return;
      const S = [{ label: "Open in panel", action: () => me(v, h) }];
      if (v === "initiative") {
        const q = u.value, ae = i.value;
        ae && ae !== h && (S.push({ label: `Make “${qe(ae)}” need this`, action: () => void le([We({ fromId: h, toId: ae })]) }), S.push({ label: `Make this need “${qe(ae)}”`, action: () => void le([We({ fromId: ae, toId: h })]) })), q && S.push({ label: "Add initiative in this layer", action: () => Ue(q.initiatives.find((Nt) => Nt.id === h)?.layer_id) });
      }
      S.push({ label: `Remove ${v}`, action: () => Me(v, h), danger: !0 }), I.value = { x: c.clientX, y: c.clientY, items: S };
    }
    function qe(c) {
      return u.value?.initiatives.find((v) => v.id === c)?.title || c;
    }
    function _t(c) {
      I.value = {
        x: c.clientX,
        y: c.clientY,
        items: [
          { label: "Initiative", action: () => Ue() },
          { label: "Layer", action: () => Ye() },
          { label: "Outcome", action: () => It() },
          { label: "Milestone", action: () => xt() }
        ]
      };
    }
    function ve(c) {
      c.preventDefault(), c.stopPropagation();
    }
    function Tt(c) {
      if (!a.value) return;
      if (Be(c.target)) {
        if (c.key === "Escape") {
          const S = c.target;
          typeof S.blur == "function" && S.blur(), ve(c);
        }
        return;
      }
      const v = xs({ key: c.key, ctrlKey: c.ctrlKey, metaKey: c.metaKey, shiftKey: c.shiftKey, altKey: c.altKey, target: c.target });
      if (v) {
        ve(c), Ke(v);
        return;
      }
      const h = Is({ key: c.key, ctrlKey: c.ctrlKey, metaKey: c.metaKey, shiftKey: c.shiftKey, target: c.target });
      !l.value && ["undo", "redo", "delete"].includes(h || "") || (h === "undo" ? (ve(c), he("undo")) : h === "redo" ? (ve(c), he("redo")) : h === "delete" ? b.value && (ve(c), Me(b.value.kind, b.value.id)) : h === "escape" && (I.value ? (ve(c), I.value = null) : C.value ? (ve(c), C.value = null) : b.value && (ve(c), b.value = null)));
    }
    let Se = [];
    return et(async () => {
      await De();
      const c = u.value?.thread_id;
      if (c)
        try {
          Se.push(bs(c, fn, {
            subscribe: Lt,
            refresh: () => De(!0),
            fingerprint: () => u.value ? JSON.stringify(u.value) : ""
          }));
        } catch {
          k.value = "Live updates are unavailable. Reload to read the latest roadmap.";
        }
    }), Ce(() => {
      const c = [];
      for (const v of Se)
        try {
          v();
        } catch (h) {
          c.push(h);
        }
      if (Se = [], c.length) throw new AggregateError(c, "Couldn’t close live updates.");
    }), (c, v) => (d(), f("div", {
      ref_key: "rootEl",
      ref: E,
      class: V(["rm", { "rm--preview": !a.value }]),
      tabindex: "0",
      onKeydown: Tt
    }, [
      o("header", Ns, [
        o("span", As, [
          Y(s(ne), {
            icon: "tabler:map-2",
            "aria-hidden": "true"
          }),
          v[13] || (v[13] = o("span", null, "Roadmap", -1))
        ]),
        a.value ? (d(), f("nav", Ps, [
          (d(!0), f(P, null, L(s(Ae), (h) => (d(), f("button", {
            key: h,
            class: V(["rm-lens-btn", { "is-active": y.value === h }]),
            "aria-pressed": y.value === h,
            title: `${h[0].toUpperCase() + h.slice(1)} lens`,
            "aria-label": `${h[0].toUpperCase() + h.slice(1)} lens`,
            onClick: (S) => Ke(h)
          }, [
            Y(s(ne), {
              icon: ft[h],
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            o("span", null, D(h[0].toUpperCase() + h.slice(1)), 1)
          ], 10, Ls))), 128))
        ])) : R("", !0),
        v[15] || (v[15] = o("span", { class: "rm-spacer" }, null, -1)),
        a.value && u.value ? (d(), f("div", Os, [
          y.value === "timeline" ? (d(), f(P, { key: 0 }, [
            o("button", {
              class: "rm-icon-btn",
              title: "Earlier window",
              "aria-label": "Earlier window",
              onClick: v[0] || (v[0] = (h) => Ve(-1))
            }, [
              Y(s(ne), {
                icon: "tabler:chevron-left",
                "aria-hidden": "true"
              })
            ]),
            o("span", Bs, D(vt.value), 1),
            o("button", {
              class: "rm-icon-btn",
              title: "Later window",
              "aria-label": "Later window",
              onClick: v[1] || (v[1] = (h) => Ve(1))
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
              onChange: Dt
            }, [
              (d(), f(P, null, L([3, 4, 5, 6, 8, 12], (h) => o("option", {
                key: h,
                value: h
              }, D(h) + " cols", 9, Ks)), 64))
            ], 40, Rs),
            o("button", {
              class: V(["rm-chip-btn", { "is-on": j.value }]),
              onClick: v[2] || (v[2] = (h) => re("timeline", "dropped"))
            }, "Dropped", 2)
          ], 64)) : y.value === "horizons" ? (d(), f("button", {
            key: 1,
            class: V(["rm-chip-btn", { "is-on": W.value }]),
            onClick: v[3] || (v[3] = (h) => re("horizons", "past"))
          }, "Shipped", 2)) : y.value === "strata" ? (d(), f(P, { key: 2 }, [
            o("button", {
              class: V(["rm-chip-btn", { "is-on": fe.value }]),
              onClick: v[4] || (v[4] = (h) => re("strata", "informs"))
            }, "Informs", 2),
            o("button", {
              class: V(["rm-chip-btn", { "is-on": Z.value }]),
              onClick: v[5] || (v[5] = (h) => re("strata", "critical"))
            }, "Critical", 2)
          ], 64)) : (d(), f("button", {
            key: 3,
            class: V(["rm-chip-btn", { "is-on": x.value }]),
            onClick: v[6] || (v[6] = (h) => re("outcomes", "progress"))
          }, "Sort by progress", 2)),
          o("button", {
            class: "rm-icon-btn rm-more-btn",
            title: "View options",
            "aria-label": "View options",
            onClick: $t
          }, [
            Y(s(ne), {
              icon: "tabler:dots",
              "aria-hidden": "true"
            })
          ]),
          v[14] || (v[14] = o("span", { class: "rm-vsep" }, null, -1)),
          l.value ? (d(), f("button", {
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
          l.value ? (d(), f("button", {
            key: 5,
            class: "rm-icon-btn",
            disabled: !u.value.can_undo,
            title: "Undo",
            "aria-label": "Undo",
            onClick: v[7] || (v[7] = (h) => he("undo"))
          }, [
            Y(s(ne), {
              icon: "tabler:arrow-back-up",
              "aria-hidden": "true"
            })
          ], 8, Fs)) : R("", !0),
          l.value ? (d(), f("button", {
            key: 6,
            class: "rm-icon-btn",
            disabled: !u.value.can_redo,
            title: "Redo",
            "aria-label": "Redo",
            onClick: v[8] || (v[8] = (h) => he("redo"))
          }, [
            Y(s(ne), {
              icon: "tabler:arrow-forward-up",
              "aria-hidden": "true"
            })
          ], 8, zs)) : R("", !0),
          o("button", {
            class: V(["rm-icon-btn", { "is-on": w.value }]),
            title: "Toggle panel",
            "aria-label": "Toggle panel",
            onClick: v[9] || (v[9] = (h) => w.value = !w.value)
          }, [
            Y(s(ne), {
              icon: "tabler:layout-sidebar-right",
              "aria-hidden": "true"
            })
          ], 2)
        ])) : R("", !0)
      ]),
      k.value ? (d(), f("div", Us, [
        o("span", null, D(k.value), 1),
        o("button", {
          class: "rm-icon-btn",
          title: "Dismiss",
          "aria-label": "Dismiss",
          onClick: v[10] || (v[10] = (h) => k.value = "")
        }, [
          Y(s(ne), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ])
      ])) : R("", !0),
      o("div", Ys, [
        o("main", Vs, [
          $.value ? (d(), f("p", qs, "Loading the roadmap…")) : u.value && !mt.value ? (d(), de(Ut, {
            key: 1,
            editable: l.value,
            starter: g,
            onAddLayer: Ye,
            onAddStarter: Ct
          }, null, 8, ["editable"])) : u.value && y.value === "timeline" && X.value ? (d(), de(Jo, {
            key: 2,
            state: u.value,
            model: X.value,
            "selected-id": i.value,
            trace: r.value,
            editable: l.value,
            compact: !a.value,
            onSelect: me,
            onPlace: ze,
            onContext: $e
          }, null, 8, ["state", "model", "selected-id", "trace", "editable", "compact"])) : u.value && y.value === "horizons" ? (d(), de(un, {
            key: 3,
            columns: O.value,
            "period-kind": u.value.settings.period_kind,
            "selected-id": i.value,
            trace: r.value,
            editable: l.value,
            onSelect: me,
            onSchedule: Mt,
            onContext: $e
          }, null, 8, ["columns", "period-kind", "selected-id", "trace", "editable"])) : u.value && y.value === "strata" ? (d(), de(Do, {
            key: 4,
            bands: ut.value,
            edges: dt.value,
            "selected-id": i.value,
            trace: r.value,
            ranks: te.value,
            onSelect: me,
            onContext: $e
          }, null, 8, ["bands", "edges", "selected-id", "trace", "ranks"])) : u.value ? (d(), de(fo, {
            key: 5,
            cards: ct.value,
            layers: u.value.layers,
            "period-kind": u.value.settings.period_kind,
            "selected-id": i.value,
            trace: r.value,
            onSelect: me,
            onContext: $e
          }, null, 8, ["cards", "layers", "period-kind", "selected-id", "trace"])) : R("", !0)
        ]),
        a.value && w.value && u.value ? (d(), de(Qi, {
          key: 0,
          state: u.value,
          selection: b.value,
          trace: r.value,
          editable: l.value,
          suggestion: C.value,
          "apply-patch": wt,
          onRemove: Me,
          onSelect: me,
          onApplySuggestion: St,
          onDismissSuggestion: v[11] || (v[11] = (h) => C.value = null),
          onClose: v[12] || (v[12] = (h) => w.value = !1)
        }, null, 8, ["state", "selection", "trace", "editable", "suggestion"])) : R("", !0)
      ]),
      !a.value && u.value ? (d(), f("footer", Xs, [
        o("span", null, D(u.value.counts.initiatives) + " initiatives across " + D(u.value.counts.layers) + " layers", 1),
        u.value.current_period ? (d(), f("span", Gs, D(s(Ie)(u.value.current_period, u.value.settings.period_kind)), 1)) : R("", !0)
      ])) : R("", !0),
      I.value ? (d(), de(Bt, {
        key: 2,
        x: I.value.x,
        y: I.value.y,
        items: I.value.items,
        onClose: kt
      }, null, 8, ["x", "y", "items"])) : R("", !0)
    ], 34));
  }
}), Zs = {
  rootComponent: Hs
};
export {
  Zs as mountConfig
};
//# sourceMappingURL=lazy-mount-DzKTCaTz.js.map
