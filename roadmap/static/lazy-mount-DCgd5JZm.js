import { defineComponent as re, ref as H, watch as pe, nextTick as be, onMounted as Ze, onBeforeUnmount as Ee, openBlock as d, createElementBlock as v, withModifiers as R, createElementVNode as o, normalizeStyle as J, Fragment as A, renderList as O, normalizeClass as z, toDisplayString as D, createVNode as F, unref as s, createTextVNode as ue, createCommentVNode as B, withKeys as Q, reactive as Nt, computed as T, createBlock as de } from "vue";
import { Icon as ne } from "@iconify/vue";
import { u as At } from "./wc-runtime-soyJW63L.js";
import { api as $e, on as Lt } from "@wippy-fe/proxy";
const Ot = ["disabled", "onClick"], Pt = /* @__PURE__ */ re({
  __name: "ContextMenu",
  props: {
    x: {},
    y: {},
    items: {}
  },
  emits: ["close"],
  setup(e, { emit: n }) {
    const t = e, l = H(null), a = H(null), u = H({ left: "0px", top: "0px", visibility: "hidden" });
    function $() {
      const g = l.value?.getBoundingClientRect(), w = a.value?.getBoundingClientRect();
      if (!g || !w) return;
      const C = Math.max(0, Math.min(t.x - g.left, g.width - w.width)), E = Math.max(0, Math.min(t.y - g.top, g.height - w.height));
      u.value = { left: `${C}px`, top: `${E}px`, visibility: "visible" };
    }
    pe(() => [t.x, t.y], () => {
      be($);
    }), Ze(() => {
      be($), window.addEventListener("resize", $);
    }), Ee(() => window.removeEventListener("resize", $));
    const k = n;
    function b(g) {
      g.action(), k("close");
    }
    return (g, w) => (d(), v("div", {
      ref_key: "layer",
      ref: l,
      class: "rm-ctx-overlay",
      onClick: w[2] || (w[2] = (C) => k("close")),
      onContextmenu: w[3] || (w[3] = R((C) => k("close"), ["prevent"]))
    }, [
      o("div", {
        ref_key: "panel",
        ref: a,
        class: "rm-ctx",
        style: J(u.value),
        onClick: w[0] || (w[0] = R(() => {
        }, ["stop"])),
        onContextmenu: w[1] || (w[1] = R(() => {
        }, ["prevent", "stop"]))
      }, [
        (d(!0), v(A, null, O(e.items, (C, E) => (d(), v("button", {
          key: E,
          class: z(["rm-ctx-item", { "rm-ctx-danger": C.danger }]),
          disabled: C.disabled,
          onClick: (I) => b(C)
        }, D(C.label), 11, Ot))), 128))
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
    return (l, a) => (d(), v("div", Bt, [
      F(s(ne), {
        class: "rm-empty-icon",
        icon: "tabler:layout-rows",
        "aria-hidden": "true"
      }),
      a[3] || (a[3] = o("h2", null, "No layers yet", -1)),
      a[4] || (a[4] = o("p", null, " A roadmap is drawn in layers — the lanes of the timeline, the strata of the build order. Add the first one, or start from a set you can rename. ", -1)),
      e.editable ? (d(), v("div", Rt, [
        o("button", {
          class: "rm-btn rm-btn--primary",
          onClick: a[0] || (a[0] = (u) => t("add-layer"))
        }, [
          F(s(ne), {
            icon: "tabler:plus",
            "aria-hidden": "true"
          }),
          a[2] || (a[2] = ue("Add a layer ", -1))
        ]),
        o("button", {
          class: "rm-btn",
          onClick: a[1] || (a[1] = (u) => t("add-starter"))
        }, [
          F(s(ne), {
            icon: "tabler:stack-2",
            "aria-hidden": "true"
          }),
          ue("Add " + D(e.starter.length) + " starter layers ", 1)
        ])
      ])) : B("", !0),
      e.editable ? (d(), v("p", Kt, D(e.starter.join(" · ")), 1)) : (d(), v("p", Ft, "Open this roadmap in full mode to add one."))
    ]));
  }
}), Ut = ["title", "aria-label"], Le = /* @__PURE__ */ re({
  __name: "ConfidenceMeter",
  props: {
    confidence: {}
  },
  setup(e) {
    return (n, t) => (d(), v("span", {
      class: z(["rm-conf", `rm-conf--${e.confidence}`]),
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
      class: z(["rm-st", `rm-st--${e.status}`]),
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
      e.status === "active" ? (d(), v("path", Vt)) : B("", !0),
      e.status === "dropped" ? (d(), v("path", qt)) : B("", !0)
    ], 14, Yt));
  }
}), Xt = /^(\d{4})-Q([1-4])$/, Ht = /^(\d{4})-(0[1-9]|1[0-2])$/, et = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function tt(e) {
  return e === "month" ? 12 : 4;
}
function Oe(e, n) {
  const t = (n === "month" ? Ht : Xt).exec(String(e || ""));
  return t ? { year: Number(t[1]), unit: Number(t[2]) } : null;
}
function ie(e, n) {
  const t = Oe(e, n);
  return t ? t.year * tt(n) + (t.unit - 1) : null;
}
function ge(e, n) {
  const t = tt(n), l = Math.floor(e / t), a = e - l * t + 1;
  return n === "month" ? `${l}-${String(a).padStart(2, "0")}` : `${l}-Q${a}`;
}
function jt(e, n, t) {
  const l = ie(e, t);
  return l === null ? null : ge(l + n, t);
}
function Gt(e, n, t) {
  const l = ie(e, t), a = Math.max(1, Math.floor(n) || 0);
  if (l === null) return [];
  const u = [];
  for (let $ = 0; $ < a; $++) u.push(ge(l + $, t));
  return u;
}
function Ce(e, n) {
  const t = Oe(e, n);
  if (!t) return e || "—";
  const l = `’${String(t.year % 100).padStart(2, "0")}`;
  return n === "month" ? `${et[t.unit - 1]} ${l}` : `Q${t.unit} ${l}`;
}
function Te(e, n) {
  const t = Oe(e, n);
  return t ? n === "month" ? `${et[t.unit - 1]} ${t.year}` : `Q${t.unit} ${t.year}` : e || "—";
}
function nt(e, n, t, l = 4) {
  const a = ie(e, t);
  if (a === null) return [];
  const u = Math.max(1, Math.floor(n) || 0), $ = [];
  for (let k = -l; k < u + l; k++) $.push(ge(a + k, t));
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
    const t = e, l = n;
    function a(b) {
      return t.trace.selected ? {
        "is-sel": b === t.trace.selected,
        "is-need": t.trace.needs.has(b),
        "is-unlock": t.trace.unlocks.has(b),
        "is-dim": !t.trace.chain.has(b)
      } : {};
    }
    function u(b, g) {
      t.editable && (b.dataTransfer?.setData("text/plain", g.id), b.dataTransfer && (b.dataTransfer.effectAllowed = "move"));
    }
    function $(b, g) {
      if (!t.editable) return;
      const w = b.dataTransfer?.getData("text/plain") || "";
      w && l("schedule", w, g);
    }
    function k(b) {
      return { "--rm-layer": b.color || "var(--rm-accent)" };
    }
    return (b, g) => (d(), v("div", Wt, [
      (d(!0), v(A, null, O(e.columns, (w) => (d(), v("section", {
        key: w.horizon,
        class: z(["rm-hz-col", { "is-droppable": e.editable }]),
        onDragover: g[0] || (g[0] = R(() => {
        }, ["prevent"])),
        onDrop: R((C) => $(C, w.horizon), ["prevent"])
      }, [
        o("header", Qt, [
          o("b", null, D(w.title), 1),
          o("span", null, D(w.hint), 1),
          o("em", null, D(w.count), 1)
        ]),
        (d(!0), v(A, null, O(w.groups, (C) => (d(), v(A, {
          key: C.layer.id
        }, [
          o("div", Zt, D(C.layer.title), 1),
          (d(!0), v(A, null, O(C.initiatives, (E) => (d(), v("article", {
            key: E.id,
            class: z(["rm-card", [a(E.id), { "rm-card--low": E.confidence === "low" }]]),
            style: J(k(C.layer)),
            role: "button",
            tabindex: "0",
            draggable: e.editable,
            onDragstart: (I) => u(I, E),
            onClick: (I) => l("select", "initiative", E.id),
            onKeydown: [
              Q(R((I) => l("select", "initiative", E.id), ["prevent"]), ["enter"]),
              Q(R((I) => l("select", "initiative", E.id), ["prevent"]), ["space"])
            ],
            onContextmenu: R((I) => l("context", I, "initiative", E.id), ["prevent"])
          }, [
            o("div", tn, [
              F(ye, {
                status: E.status,
                color: C.layer.color
              }, null, 8, ["status", "color"]),
              o("span", null, D(E.title), 1)
            ]),
            o("div", nn, [
              o("span", on, [
                o("i", {
                  class: "rm-dot",
                  style: J({ "--rm-dot-color": C.layer.color || "var(--rm-accent)" })
                }, null, 4),
                ue(D(C.layer.title), 1)
              ]),
              o("span", sn, D(E.size), 1),
              F(Le, {
                confidence: E.confidence
              }, null, 8, ["confidence"]),
              E.start_period ? (d(), v("span", rn, D(s(Ce)(E.start_period, e.periodKind)), 1)) : B("", !0)
            ])
          ], 46, en))), 128))
        ], 64))), 128)),
        w.groups.length ? B("", !0) : (d(), v("p", ln, "Nothing here."))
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
  const n = H(e.source());
  let t = !1, l = !1, a = [];
  pe(
    [e.entityKey, e.source],
    ([g, w], [C]) => {
      if (g !== C) {
        t = !1, l = !1, a = [], n.value = w;
        return;
      }
      const E = a.indexOf(w);
      E >= 0 && a.splice(0, E + 1), !t && !l && a.length === 0 && (n.value = w);
    }
  );
  function u() {
    t = !0;
  }
  function $(g) {
    n.value = g.target.value, l = !0;
  }
  function k(g) {
    const w = g.target.value, C = e.normalize ? e.normalize(w) : w, E = e.format ? e.format(C) : String(C), I = a.length ? a[a.length - 1] : e.source();
    if (l = !1, E === I) {
      !t && a.length === 0 && (n.value = e.source());
      return;
    }
    a.push(E), n.value = E, e.onCommit(C);
  }
  function b() {
    t = !1, !l && a.length === 0 && (n.value = e.source());
  }
  return Nt({
    value: n,
    onFocus: u,
    onInput: $,
    commit: k,
    onBlur: b
  });
}
const it = ["idea", "planned", "active", "done", "dropped"], dn = ["low", "med", "high"], cn = ["S", "M", "L", "XL"], mn = ["requires", "informs"], Ne = ["timeline", "horizons", "strata", "outcomes"], j = {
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
}, fn = { class: "rm-form" }, pn = { class: "rm-field" }, yn = ["value", "disabled"], bn = { class: "rm-field" }, gn = ["value", "disabled"], hn = { class: "rm-field-row" }, kn = { class: "rm-field" }, $n = ["value", "disabled"], wn = ["value"], En = { class: "rm-field" }, Cn = ["value", "disabled"], In = ["value"], xn = { class: "rm-field-row" }, Dn = { class: "rm-field" }, Mn = ["value", "disabled"], _n = ["value"], Sn = { class: "rm-field" }, Tn = ["value", "disabled"], Nn = ["value"], An = { class: "rm-field" }, Ln = ["value", "disabled"], On = ["value"], Pn = { class: "rm-field-row" }, Bn = { class: "rm-field" }, Rn = ["value", "disabled"], Kn = ["value"], Fn = { class: "rm-field rm-field--narrow" }, zn = ["value", "disabled"], Un = { class: "rm-field" }, Yn = { class: "rm-field-value" }, Vn = ["value", "disabled"], qn = { class: "rm-field-row" }, Xn = { class: "rm-field" }, Hn = ["value", "disabled"], jn = { class: "rm-field" }, Gn = ["value", "disabled"], Wn = { class: "rm-chain" }, Jn = {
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
    editable: { type: Boolean }
  },
  emits: ["patch", "select"],
  setup(e, { emit: n }) {
    const t = e, l = n, a = T(() => t.state.settings.period_kind), u = T(() => nt(t.state.settings.origin, t.state.settings.columns, a.value)), $ = T(() => t.state.layers), k = T(() => t.state.outcomes);
    function b(S) {
      return t.state.initiatives.find((m) => m.id === S)?.title || "Unavailable initiative";
    }
    const g = T(() => [...t.trace.needs]), w = T(() => [...t.trace.unlocks]), C = () => t.initiative.id, E = se({
      entityKey: C,
      source: () => t.initiative.title,
      onCommit: (S) => l("patch", { title: S })
    }), I = se({
      entityKey: C,
      source: () => t.initiative.description,
      onCommit: (S) => l("patch", { description: S })
    }), M = se({
      entityKey: C,
      source: () => String(t.initiative.span),
      normalize: (S) => Math.max(1, Math.round(Number(S) || 1)),
      format: String,
      onCommit: (S) => l("patch", { span: S })
    }), N = se({
      entityKey: C,
      source: () => t.initiative.owner,
      onCommit: (S) => l("patch", { owner: S })
    }), K = se({
      entityKey: C,
      source: () => t.initiative.tags.join(", "),
      normalize: (S) => S.split(",").map((m) => m.trim()).filter(Boolean),
      format: (S) => S.join(", "),
      onCommit: (S) => l("patch", { tags: S })
    });
    function L(S, m) {
      l("patch", { [m]: S.target.value });
    }
    function V(S) {
      const m = Math.min(1, Math.max(0, Number(S.target.value) / 100));
      l("patch", { progress: m });
    }
    return (S, m) => (d(), v("div", fn, [
      o("label", pn, [
        m[30] || (m[30] = o("span", null, "Title", -1)),
        o("input", {
          class: "rm-input",
          type: "text",
          value: s(E).value,
          disabled: !e.editable,
          onFocus: m[0] || (m[0] = //@ts-ignore
          (...p) => s(E).onFocus && s(E).onFocus(...p)),
          onInput: m[1] || (m[1] = //@ts-ignore
          (...p) => s(E).onInput && s(E).onInput(...p)),
          onChange: m[2] || (m[2] = //@ts-ignore
          (...p) => s(E).commit && s(E).commit(...p)),
          onKeydown: m[3] || (m[3] = Q(R(
            //@ts-ignore
            (...p) => s(E).commit && s(E).commit(...p),
            ["prevent"]
          ), ["enter"])),
          onBlur: m[4] || (m[4] = //@ts-ignore
          (...p) => s(E).onBlur && s(E).onBlur(...p))
        }, null, 40, yn)
      ]),
      o("label", bn, [
        m[31] || (m[31] = o("span", null, "Description", -1)),
        o("textarea", {
          class: "rm-input rm-input--area",
          rows: "3",
          value: s(I).value,
          disabled: !e.editable,
          onFocus: m[5] || (m[5] = //@ts-ignore
          (...p) => s(I).onFocus && s(I).onFocus(...p)),
          onInput: m[6] || (m[6] = //@ts-ignore
          (...p) => s(I).onInput && s(I).onInput(...p)),
          onChange: m[7] || (m[7] = //@ts-ignore
          (...p) => s(I).commit && s(I).commit(...p)),
          onBlur: m[8] || (m[8] = //@ts-ignore
          (...p) => s(I).onBlur && s(I).onBlur(...p))
        }, null, 40, gn)
      ]),
      o("div", hn, [
        o("label", kn, [
          m[32] || (m[32] = o("span", null, "Layer", -1)),
          o("select", {
            class: "rm-input",
            value: e.initiative.layer_id,
            disabled: !e.editable,
            onChange: m[9] || (m[9] = (p) => L(p, "layer_id"))
          }, [
            (d(!0), v(A, null, O($.value, (p) => (d(), v("option", {
              key: p.id,
              value: p.id
            }, D(p.title), 9, wn))), 128))
          ], 40, $n)
        ]),
        o("label", En, [
          m[34] || (m[34] = o("span", null, "Outcome", -1)),
          o("select", {
            class: "rm-input",
            value: e.initiative.outcome_id,
            disabled: !e.editable,
            onChange: m[10] || (m[10] = (p) => L(p, "outcome_id"))
          }, [
            m[33] || (m[33] = o("option", { value: "" }, "— none —", -1)),
            (d(!0), v(A, null, O(k.value, (p) => (d(), v("option", {
              key: p.id,
              value: p.id
            }, D(p.title), 9, In))), 128))
          ], 40, Cn)
        ])
      ]),
      o("div", xn, [
        o("label", Dn, [
          m[35] || (m[35] = o("span", null, "Status", -1)),
          o("select", {
            class: "rm-input",
            value: e.initiative.status,
            disabled: !e.editable,
            onChange: m[11] || (m[11] = (p) => L(p, "status"))
          }, [
            (d(!0), v(A, null, O(s(it), (p) => (d(), v("option", {
              key: p,
              value: p
            }, D(p), 9, _n))), 128))
          ], 40, Mn)
        ]),
        o("label", Sn, [
          m[36] || (m[36] = o("span", null, "Size", -1)),
          o("select", {
            class: "rm-input",
            value: e.initiative.size,
            disabled: !e.editable,
            onChange: m[12] || (m[12] = (p) => L(p, "size"))
          }, [
            (d(!0), v(A, null, O(s(cn), (p) => (d(), v("option", {
              key: p,
              value: p
            }, D(p), 9, Nn))), 128))
          ], 40, Tn)
        ])
      ]),
      o("label", An, [
        o("span", null, [
          m[37] || (m[37] = ue("Confidence ", -1)),
          F(Le, {
            confidence: e.initiative.confidence
          }, null, 8, ["confidence"])
        ]),
        o("select", {
          class: "rm-input",
          value: e.initiative.confidence,
          disabled: !e.editable,
          onChange: m[13] || (m[13] = (p) => L(p, "confidence"))
        }, [
          (d(!0), v(A, null, O(s(dn), (p) => (d(), v("option", {
            key: p,
            value: p
          }, D(p), 9, On))), 128))
        ], 40, Ln)
      ]),
      o("div", Pn, [
        o("label", Bn, [
          m[39] || (m[39] = o("span", null, "Start", -1)),
          o("select", {
            class: "rm-input",
            value: e.initiative.start_period,
            disabled: !e.editable,
            onChange: m[14] || (m[14] = (p) => L(p, "start_period"))
          }, [
            m[38] || (m[38] = o("option", { value: "" }, "— unscheduled —", -1)),
            (d(!0), v(A, null, O(u.value, (p) => (d(), v("option", {
              key: p,
              value: p
            }, D(s(Te)(p, a.value)), 9, Kn))), 128))
          ], 40, Rn)
        ]),
        o("label", Fn, [
          m[40] || (m[40] = o("span", null, "Span", -1)),
          o("input", {
            class: "rm-input",
            type: "number",
            min: "1",
            value: s(M).value,
            disabled: !e.editable,
            onFocus: m[15] || (m[15] = //@ts-ignore
            (...p) => s(M).onFocus && s(M).onFocus(...p)),
            onInput: m[16] || (m[16] = //@ts-ignore
            (...p) => s(M).onInput && s(M).onInput(...p)),
            onChange: m[17] || (m[17] = //@ts-ignore
            (...p) => s(M).commit && s(M).commit(...p)),
            onKeydown: m[18] || (m[18] = Q(R(
              //@ts-ignore
              (...p) => s(M).commit && s(M).commit(...p),
              ["prevent"]
            ), ["enter"])),
            onBlur: m[19] || (m[19] = //@ts-ignore
            (...p) => s(M).onBlur && s(M).onBlur(...p))
          }, null, 40, zn)
        ])
      ]),
      o("label", Un, [
        o("span", null, [
          m[41] || (m[41] = ue("Progress ", -1)),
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
          onChange: V
        }, null, 40, Vn)
      ]),
      o("div", qn, [
        o("label", Xn, [
          m[42] || (m[42] = o("span", null, "Owner", -1)),
          o("input", {
            class: "rm-input",
            type: "text",
            value: s(N).value,
            disabled: !e.editable,
            onFocus: m[20] || (m[20] = //@ts-ignore
            (...p) => s(N).onFocus && s(N).onFocus(...p)),
            onInput: m[21] || (m[21] = //@ts-ignore
            (...p) => s(N).onInput && s(N).onInput(...p)),
            onChange: m[22] || (m[22] = //@ts-ignore
            (...p) => s(N).commit && s(N).commit(...p)),
            onKeydown: m[23] || (m[23] = Q(R(
              //@ts-ignore
              (...p) => s(N).commit && s(N).commit(...p),
              ["prevent"]
            ), ["enter"])),
            onBlur: m[24] || (m[24] = //@ts-ignore
            (...p) => s(N).onBlur && s(N).onBlur(...p))
          }, null, 40, Hn)
        ]),
        o("label", jn, [
          m[43] || (m[43] = o("span", null, "Tags", -1)),
          o("input", {
            class: "rm-input",
            type: "text",
            value: s(K).value,
            disabled: !e.editable,
            onFocus: m[25] || (m[25] = //@ts-ignore
            (...p) => s(K).onFocus && s(K).onFocus(...p)),
            onInput: m[26] || (m[26] = //@ts-ignore
            (...p) => s(K).onInput && s(K).onInput(...p)),
            onChange: m[27] || (m[27] = //@ts-ignore
            (...p) => s(K).commit && s(K).commit(...p)),
            onKeydown: m[28] || (m[28] = Q(R(
              //@ts-ignore
              (...p) => s(K).commit && s(K).commit(...p),
              ["prevent"]
            ), ["enter"])),
            onBlur: m[29] || (m[29] = //@ts-ignore
            (...p) => s(K).onBlur && s(K).onBlur(...p))
          }, null, 40, Gn)
        ])
      ]),
      o("section", Wn, [
        m[44] || (m[44] = o("h4", null, "Needs", -1)),
        g.value.length ? B("", !0) : (d(), v("p", Jn, "Nothing — this can start on its own.")),
        (d(!0), v(A, null, O(g.value, (p) => (d(), v("button", {
          key: p,
          class: "rm-chain-row",
          onClick: (q) => l("select", "initiative", p)
        }, D(b(p)), 9, Qn))), 128)),
        m[45] || (m[45] = o("h4", null, "Unlocks", -1)),
        w.value.length ? B("", !0) : (d(), v("p", Zn, "Nothing depends on this yet.")),
        (d(!0), v(A, null, O(w.value, (p) => (d(), v("button", {
          key: p,
          class: "rm-chain-row",
          onClick: (q) => l("select", "initiative", p)
        }, D(b(p)), 9, ei))), 128))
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
    return (t, l) => (d(), v("div", ni, [
      e.layers.length ? (d(), v("section", ii, [
        l[0] || (l[0] = o("h4", null, "Layers", -1)),
        (d(!0), v(A, null, O(e.layers, (a) => (d(), v("div", {
          key: a.id,
          class: "rm-legend-row"
        }, [
          o("i", {
            class: "rm-dot",
            style: J({ "--rm-dot-color": a.color || "var(--rm-accent)" })
          }, null, 4),
          o("span", null, D(a.title), 1)
        ]))), 128))
      ])) : B("", !0),
      o("section", null, [
        l[1] || (l[1] = o("h4", null, "Status", -1)),
        (d(!0), v(A, null, O(s(it), (a) => (d(), v("div", {
          key: a,
          class: "rm-legend-row"
        }, [
          F(ye, { status: a }, null, 8, ["status"]),
          o("span", null, D(n[a]), 1)
        ]))), 128)),
        l[2] || (l[2] = o("div", { class: "rm-legend-row" }, [
          o("i", { class: "rm-swatch rm-swatch--low" }),
          o("span", null, "Low confidence")
        ], -1))
      ]),
      l[3] || (l[3] = o("p", { class: "rm-legend-hint" }, "Select an initiative to trace what it needs and what it unlocks across every lens.", -1))
    ]));
  }
}), si = { class: "rm-panel" }, ri = { class: "rm-panel-head" }, li = {
  key: 0,
  class: "rm-suggest"
}, ai = { class: "rm-suggest-actions" }, ui = ["disabled"], di = { class: "rm-panel-body" }, ci = {
  key: 1,
  class: "rm-form"
}, mi = { class: "rm-field" }, vi = ["value", "disabled"], fi = { class: "rm-field" }, pi = ["value", "disabled"], yi = { class: "rm-field-row" }, bi = { class: "rm-field" }, gi = ["value", "disabled"], hi = ["value"], ki = { class: "rm-field rm-field--narrow" }, $i = ["value", "disabled"], wi = {
  key: 2,
  class: "rm-form"
}, Ei = { class: "rm-field" }, Ci = ["value", "disabled"], Ii = { class: "rm-field" }, xi = ["value", "disabled"], Di = { class: "rm-field rm-field--narrow" }, Mi = ["value", "disabled"], _i = {
  key: 3,
  class: "rm-form"
}, Si = { class: "rm-field" }, Ti = ["value", "disabled"], Ni = { class: "rm-field" }, Ai = ["value", "disabled"], Li = { class: "rm-field-row" }, Oi = { class: "rm-field" }, Pi = ["value", "disabled"], Bi = ["value"], Ri = { class: "rm-field" }, Ki = ["value", "disabled"], Fi = ["value"], zi = {
  key: 0,
  class: "rm-chain"
}, Ui = ["onClick"], Yi = {
  key: 4,
  class: "rm-form"
}, Vi = { class: "rm-dep" }, qi = { class: "rm-field" }, Xi = ["value", "disabled"], Hi = ["value"], ji = { class: "rm-field" }, Gi = ["value", "disabled"], Wi = {
  key: 1,
  class: "rm-panel-foot"
}, Ji = /* @__PURE__ */ re({
  __name: "Inspector",
  props: {
    state: {},
    selection: {},
    trace: {},
    editable: { type: Boolean },
    suggestion: {}
  },
  emits: ["patch", "remove", "select", "apply-suggestion", "dismiss-suggestion", "close"],
  setup(e, { emit: n }) {
    const t = e, l = n, a = T(() => t.state.settings.period_kind), u = T(() => nt(t.state.settings.origin, t.state.settings.columns, a.value)), $ = T(() => t.selection?.kind === "initiative" && t.state.initiatives.find((y) => y.id === t.selection?.id) || null), k = T(() => t.selection?.kind === "layer" && t.state.layers.find((y) => y.id === t.selection?.id) || null), b = T(() => t.selection?.kind === "outcome" && t.state.outcomes.find((y) => y.id === t.selection?.id) || null), g = T(() => t.selection?.kind === "milestone" && t.state.milestones.find((y) => y.id === t.selection?.id) || null), w = T(() => t.selection?.kind === "dependency" && t.state.dependencies.find((y) => y.id === t.selection?.id) || null), C = {
      initiative: "Initiative",
      dependency: "Dependency",
      milestone: "Milestone",
      layer: "Layer",
      outcome: "Outcome"
    }, E = T(() => t.selection ? C[t.selection.kind] : "Roadmap");
    function I(y) {
      return t.state.initiatives.find((i) => i.id === y)?.title || "Initiative outside this view";
    }
    function M(y) {
      t.selection && l("patch", t.selection.kind, t.selection.id, y);
    }
    function N(y, i) {
      M({ [i]: y.target.value });
    }
    const K = () => k.value?.id || "", L = se({
      entityKey: K,
      source: () => k.value?.title || "",
      onCommit: (y) => M({ title: y })
    }), V = se({
      entityKey: K,
      source: () => k.value?.description || "",
      onCommit: (y) => M({ description: y })
    }), S = se({
      entityKey: K,
      source: () => String(k.value?.sort_order ?? 0),
      normalize: (y) => Math.round(Number(y) || 0),
      format: String,
      onCommit: (y) => M({ sort_order: y })
    }), m = () => b.value?.id || "", p = se({
      entityKey: m,
      source: () => b.value?.title || "",
      onCommit: (y) => M({ title: y })
    }), q = se({
      entityKey: m,
      source: () => b.value?.description || "",
      onCommit: (y) => M({ description: y })
    }), U = se({
      entityKey: m,
      source: () => String(b.value?.sort_order ?? 0),
      normalize: (y) => Math.round(Number(y) || 0),
      format: String,
      onCommit: (y) => M({ sort_order: y })
    }), le = () => g.value?.id || "", G = se({
      entityKey: le,
      source: () => g.value?.title || "",
      onCommit: (y) => M({ title: y })
    }), W = se({
      entityKey: le,
      source: () => g.value?.description || "",
      onCommit: (y) => M({ description: y })
    }), Z = se({
      entityKey: () => w.value?.id || "",
      source: () => w.value?.note || "",
      onCommit: (y) => M({ note: y })
    }), x = T(() => {
      const y = t.suggestion;
      return y ? `Move to ${y.horizon} by starting in ${Te(y.period, a.value)}.` : "";
    });
    return (y, i) => (d(), v("aside", si, [
      o("header", ri, [
        o("h3", null, D(E.value), 1),
        o("button", {
          class: "rm-icon-btn",
          title: "Close panel",
          "aria-label": "Close panel",
          onClick: i[0] || (i[0] = (r) => l("close"))
        }, [
          F(s(ne), {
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
            onClick: i[1] || (i[1] = (r) => l("apply-suggestion"))
          }, "Set start", 8, ui),
          o("button", {
            class: "rm-btn rm-btn--mini",
            onClick: i[2] || (i[2] = (r) => l("dismiss-suggestion"))
          }, "Keep as is")
        ])
      ])) : B("", !0),
      o("div", di, [
        $.value ? (d(), de(ti, {
          key: 0,
          state: e.state,
          initiative: $.value,
          trace: e.trace,
          editable: e.editable,
          onPatch: M,
          onSelect: i[3] || (i[3] = (r, X) => l("select", r, X))
        }, null, 8, ["state", "initiative", "trace", "editable"])) : k.value ? (d(), v("div", ci, [
          o("label", mi, [
            i[55] || (i[55] = o("span", null, "Title", -1)),
            o("input", {
              class: "rm-input",
              type: "text",
              value: s(L).value,
              disabled: !e.editable,
              onFocus: i[4] || (i[4] = //@ts-ignore
              (...r) => s(L).onFocus && s(L).onFocus(...r)),
              onInput: i[5] || (i[5] = //@ts-ignore
              (...r) => s(L).onInput && s(L).onInput(...r)),
              onChange: i[6] || (i[6] = //@ts-ignore
              (...r) => s(L).commit && s(L).commit(...r)),
              onKeydown: i[7] || (i[7] = Q(R(
                //@ts-ignore
                (...r) => s(L).commit && s(L).commit(...r),
                ["prevent"]
              ), ["enter"])),
              onBlur: i[8] || (i[8] = //@ts-ignore
              (...r) => s(L).onBlur && s(L).onBlur(...r))
            }, null, 40, vi)
          ]),
          o("label", fi, [
            i[56] || (i[56] = o("span", null, "Description", -1)),
            o("input", {
              class: "rm-input",
              type: "text",
              value: s(V).value,
              disabled: !e.editable,
              onFocus: i[9] || (i[9] = //@ts-ignore
              (...r) => s(V).onFocus && s(V).onFocus(...r)),
              onInput: i[10] || (i[10] = //@ts-ignore
              (...r) => s(V).onInput && s(V).onInput(...r)),
              onChange: i[11] || (i[11] = //@ts-ignore
              (...r) => s(V).commit && s(V).commit(...r)),
              onKeydown: i[12] || (i[12] = Q(R(
                //@ts-ignore
                (...r) => s(V).commit && s(V).commit(...r),
                ["prevent"]
              ), ["enter"])),
              onBlur: i[13] || (i[13] = //@ts-ignore
              (...r) => s(V).onBlur && s(V).onBlur(...r))
            }, null, 40, pi)
          ]),
          o("div", yi, [
            o("label", bi, [
              i[57] || (i[57] = o("span", null, "Colour", -1)),
              o("select", {
                class: "rm-input",
                value: k.value.color || "var(--p-text-muted-color)",
                disabled: !e.editable,
                onChange: i[14] || (i[14] = (r) => N(r, "color"))
              }, [
                (d(!0), v(A, null, O(s(un), (r) => (d(), v("option", {
                  key: r.value,
                  value: r.value
                }, D(r.label), 9, hi))), 128))
              ], 40, gi)
            ]),
            o("label", ki, [
              i[58] || (i[58] = o("span", null, "Order", -1)),
              o("input", {
                class: "rm-input",
                type: "number",
                value: s(S).value,
                disabled: !e.editable,
                onFocus: i[15] || (i[15] = //@ts-ignore
                (...r) => s(S).onFocus && s(S).onFocus(...r)),
                onInput: i[16] || (i[16] = //@ts-ignore
                (...r) => s(S).onInput && s(S).onInput(...r)),
                onChange: i[17] || (i[17] = //@ts-ignore
                (...r) => s(S).commit && s(S).commit(...r)),
                onKeydown: i[18] || (i[18] = Q(R(
                  //@ts-ignore
                  (...r) => s(S).commit && s(S).commit(...r),
                  ["prevent"]
                ), ["enter"])),
                onBlur: i[19] || (i[19] = //@ts-ignore
                (...r) => s(S).onBlur && s(S).onBlur(...r))
              }, null, 40, $i)
            ])
          ]),
          i[59] || (i[59] = o("p", { class: "rm-note" }, "Order runs bottom to top: the foundation is 0.", -1))
        ])) : b.value ? (d(), v("div", wi, [
          o("label", Ei, [
            i[60] || (i[60] = o("span", null, "Title", -1)),
            o("input", {
              class: "rm-input",
              type: "text",
              value: s(p).value,
              disabled: !e.editable,
              onFocus: i[20] || (i[20] = //@ts-ignore
              (...r) => s(p).onFocus && s(p).onFocus(...r)),
              onInput: i[21] || (i[21] = //@ts-ignore
              (...r) => s(p).onInput && s(p).onInput(...r)),
              onChange: i[22] || (i[22] = //@ts-ignore
              (...r) => s(p).commit && s(p).commit(...r)),
              onKeydown: i[23] || (i[23] = Q(R(
                //@ts-ignore
                (...r) => s(p).commit && s(p).commit(...r),
                ["prevent"]
              ), ["enter"])),
              onBlur: i[24] || (i[24] = //@ts-ignore
              (...r) => s(p).onBlur && s(p).onBlur(...r))
            }, null, 40, Ci)
          ]),
          o("label", Ii, [
            i[61] || (i[61] = o("span", null, "Why it exists", -1)),
            o("textarea", {
              class: "rm-input rm-input--area",
              rows: "3",
              value: s(q).value,
              disabled: !e.editable,
              onFocus: i[25] || (i[25] = //@ts-ignore
              (...r) => s(q).onFocus && s(q).onFocus(...r)),
              onInput: i[26] || (i[26] = //@ts-ignore
              (...r) => s(q).onInput && s(q).onInput(...r)),
              onChange: i[27] || (i[27] = //@ts-ignore
              (...r) => s(q).commit && s(q).commit(...r)),
              onBlur: i[28] || (i[28] = //@ts-ignore
              (...r) => s(q).onBlur && s(q).onBlur(...r))
            }, null, 40, xi)
          ]),
          o("label", Di, [
            i[62] || (i[62] = o("span", null, "Order", -1)),
            o("input", {
              class: "rm-input",
              type: "number",
              value: s(U).value,
              disabled: !e.editable,
              onFocus: i[29] || (i[29] = //@ts-ignore
              (...r) => s(U).onFocus && s(U).onFocus(...r)),
              onInput: i[30] || (i[30] = //@ts-ignore
              (...r) => s(U).onInput && s(U).onInput(...r)),
              onChange: i[31] || (i[31] = //@ts-ignore
              (...r) => s(U).commit && s(U).commit(...r)),
              onKeydown: i[32] || (i[32] = Q(R(
                //@ts-ignore
                (...r) => s(U).commit && s(U).commit(...r),
                ["prevent"]
              ), ["enter"])),
              onBlur: i[33] || (i[33] = //@ts-ignore
              (...r) => s(U).onBlur && s(U).onBlur(...r))
            }, null, 40, Mi)
          ])
        ])) : g.value ? (d(), v("div", _i, [
          o("label", Si, [
            i[63] || (i[63] = o("span", null, "Title", -1)),
            o("input", {
              class: "rm-input",
              type: "text",
              value: s(G).value,
              disabled: !e.editable,
              onFocus: i[34] || (i[34] = //@ts-ignore
              (...r) => s(G).onFocus && s(G).onFocus(...r)),
              onInput: i[35] || (i[35] = //@ts-ignore
              (...r) => s(G).onInput && s(G).onInput(...r)),
              onChange: i[36] || (i[36] = //@ts-ignore
              (...r) => s(G).commit && s(G).commit(...r)),
              onKeydown: i[37] || (i[37] = Q(R(
                //@ts-ignore
                (...r) => s(G).commit && s(G).commit(...r),
                ["prevent"]
              ), ["enter"])),
              onBlur: i[38] || (i[38] = //@ts-ignore
              (...r) => s(G).onBlur && s(G).onBlur(...r))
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
              onKeydown: i[42] || (i[42] = Q(R(
                //@ts-ignore
                (...r) => s(W).commit && s(W).commit(...r),
                ["prevent"]
              ), ["enter"])),
              onBlur: i[43] || (i[43] = //@ts-ignore
              (...r) => s(W).onBlur && s(W).onBlur(...r))
            }, null, 40, Ai)
          ]),
          o("div", Li, [
            o("label", Oi, [
              i[65] || (i[65] = o("span", null, "Period", -1)),
              o("select", {
                class: "rm-input",
                value: g.value.period,
                disabled: !e.editable,
                onChange: i[44] || (i[44] = (r) => N(r, "period"))
              }, [
                (d(!0), v(A, null, O(u.value, (r) => (d(), v("option", {
                  key: r,
                  value: r
                }, D(s(Te)(r, a.value)), 9, Bi))), 128))
              ], 40, Pi)
            ]),
            o("label", Ri, [
              i[67] || (i[67] = o("span", null, "Layer", -1)),
              o("select", {
                class: "rm-input",
                value: g.value.layer_id,
                disabled: !e.editable,
                onChange: i[45] || (i[45] = (r) => N(r, "layer_id"))
              }, [
                i[66] || (i[66] = o("option", { value: "" }, "— all layers —", -1)),
                (d(!0), v(A, null, O(e.state.layers, (r) => (d(), v("option", {
                  key: r.id,
                  value: r.id
                }, D(r.title), 9, Fi))), 128))
              ], 40, Ki)
            ])
          ]),
          g.value.initiative_ids.length ? (d(), v("section", zi, [
            i[68] || (i[68] = o("h4", null, "Marks", -1)),
            (d(!0), v(A, null, O(g.value.initiative_ids, (r) => (d(), v("button", {
              key: r,
              class: "rm-chain-row",
              onClick: (X) => l("select", "initiative", r)
            }, D(I(r)), 9, Ui))), 128))
          ])) : B("", !0)
        ])) : w.value ? (d(), v("div", Yi, [
          o("div", Vi, [
            o("button", {
              class: "rm-chain-row",
              onClick: i[46] || (i[46] = (r) => l("select", "initiative", w.value.from_id))
            }, D(I(w.value.from_id)), 1),
            i[69] || (i[69] = o("span", { class: "rm-dep-arrow" }, "unlocks", -1)),
            o("button", {
              class: "rm-chain-row",
              onClick: i[47] || (i[47] = (r) => l("select", "initiative", w.value.to_id))
            }, D(I(w.value.to_id)), 1)
          ]),
          o("label", qi, [
            i[70] || (i[70] = o("span", null, "Kind", -1)),
            o("select", {
              class: "rm-input",
              value: w.value.kind,
              disabled: !e.editable,
              onChange: i[48] || (i[48] = (r) => N(r, "kind"))
            }, [
              (d(!0), v(A, null, O(s(mn), (r) => (d(), v("option", {
                key: r,
                value: r
              }, D(r), 9, Hi))), 128))
            ], 40, Xi)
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
              onKeydown: i[52] || (i[52] = Q(R(
                //@ts-ignore
                (...r) => s(Z).commit && s(Z).commit(...r),
                ["prevent"]
              ), ["enter"])),
              onBlur: i[53] || (i[53] = //@ts-ignore
              (...r) => s(Z).onBlur && s(Z).onBlur(...r))
            }, null, 40, Gi)
          ]),
          i[72] || (i[72] = o("p", { class: "rm-note" }, "Only a requires edge sits on the critical path; informs is advisory.", -1))
        ])) : (d(), de(oi, {
          key: 5,
          layers: e.state.layers
        }, null, 8, ["layers"]))
      ]),
      e.selection && e.editable ? (d(), v("footer", Wi, [
        o("button", {
          class: "rm-btn rm-btn--danger",
          onClick: i[54] || (i[54] = (r) => l("remove", e.selection.kind, e.selection.id))
        }, [
          F(s(ne), {
            icon: "tabler:trash",
            "aria-hidden": "true"
          }),
          ue("Remove " + D(E.value.toLowerCase()), 1)
        ])
      ])) : B("", !0)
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
  const n = e.filter((l) => l.status !== "dropped");
  return n.length ? n.reduce((l, a) => l + Qi(a), 0) / n.length : 0;
}
function Zi(e, n = {}) {
  const t = e.settings.period_kind, l = (k, b) => {
    const g = ie(k.start_period, t), w = ie(b.start_period, t);
    return g !== w ? (g ?? Number.MAX_SAFE_INTEGER) - (w ?? Number.MAX_SAFE_INTEGER) : k.sort_order - b.sort_order || k.title.localeCompare(b.title);
  }, a = e.outcomes.map((k) => {
    const b = e.initiatives.filter((g) => g.outcome_id === k.id).sort(l);
    return { outcome: k, initiatives: b, progress: Xe(b) };
  });
  n.sortByProgress && a.sort((k, b) => b.progress - k.progress);
  const u = new Set(e.outcomes.map((k) => k.id)), $ = e.initiatives.filter((k) => !k.outcome_id || !u.has(k.outcome_id)).sort(l);
  return $.length && a.push({ outcome: null, initiatives: $, progress: Xe($) }), a;
}
function He(e) {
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
    const t = e, l = n;
    function a($) {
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
    return ($, k) => (d(), v("div", eo, [
      (d(!0), v(A, null, O(e.cards, (b) => (d(), v("section", {
        key: b.outcome?.id || "unfiled",
        class: "rm-obj"
      }, [
        o("header", {
          class: z(["rm-obj-head", { "is-clickable": !!b.outcome }]),
          role: b.outcome ? "button" : void 0,
          tabindex: b.outcome ? 0 : void 0,
          onClick: (g) => b.outcome && l("select", "outcome", b.outcome.id),
          onKeydown: Q(R((g) => b.outcome && l("select", "outcome", b.outcome.id), ["prevent"]), ["enter"]),
          onContextmenu: R((g) => b.outcome && l("context", g, "outcome", b.outcome.id), ["prevent"])
        }, [
          o("h3", null, D(b.outcome ? b.outcome.title : "Unfiled bets"), 1),
          o("p", no, D(b.outcome ? b.outcome.description : "Work that serves no stated outcome."), 1)
        ], 42, to),
        o("div", io, [
          o("span", oo, [
            o("span", {
              class: "rm-meter-fill",
              style: J({ width: `${s(He)(b.progress)}%` })
            }, null, 4)
          ]),
          o("span", so, D(s(He)(b.progress)) + "%", 1)
        ]),
        o("ul", ro, [
          (d(!0), v(A, null, O(b.initiatives, (g) => (d(), v("li", {
            key: g.id,
            class: z(["rm-bet", u(g.id)]),
            style: J({ "--rm-layer": a(g.layer_id)?.color || "var(--rm-accent)" }),
            role: "button",
            tabindex: "0",
            onClick: (w) => l("select", "initiative", g.id),
            onKeydown: Q(R((w) => l("select", "initiative", g.id), ["prevent"]), ["enter"]),
            onContextmenu: R((w) => l("context", w, "initiative", g.id), ["prevent"])
          }, [
            F(ye, {
              status: g.status,
              color: a(g.layer_id)?.color
            }, null, 8, ["status", "color"]),
            o("span", ao, [
              o("i", {
                class: "rm-dot",
                style: J({ "--rm-dot-color": a(g.layer_id)?.color || "var(--rm-accent)" })
              }, null, 4),
              o("span", uo, D(g.title), 1),
              F(Le, {
                confidence: g.confidence
              }, null, 8, ["confidence"])
            ]),
            o("span", co, D(g.start_period ? s(Ce)(g.start_period, e.periodKind) : "—"), 1)
          ], 46, lo))), 128)),
          b.initiatives.length ? B("", !0) : (d(), v("li", mo, "No bets filed here yet."))
        ])
      ]))), 128))
    ]));
  }
});
function fo(e, n, t) {
  if (t === "vertical") {
    const b = e.x + e.width / 2, g = e.y, w = n.x + n.width / 2, C = n.y + n.height, E = (g + C) / 2;
    return `M${ee(b)},${ee(g)} C${ee(b)},${ee(E)} ${ee(w)},${ee(E)} ${ee(w)},${ee(C)}`;
  }
  const l = e.x + e.width, a = e.y + e.height / 2, u = n.x, $ = n.y + n.height / 2, k = Math.max(16, (u - l) / 2);
  return `M${ee(l)},${ee(a)} C${ee(l + k)},${ee(a)} ${ee(u - k)},${ee($)} ${ee(u)},${ee($)}`;
}
function ee(e) {
  return Math.round(e * 100) / 100;
}
function st(e, n, t) {
  const l = t.chain, a = t.selectedOnly || "", u = [];
  for (const $ of e || []) {
    if (a && $.from_id !== a && $.to_id !== a) continue;
    const k = n.get($.from_id), b = n.get($.to_id);
    !k || !b || u.push({
      id: $.id,
      d: fo(k, b, t.orientation),
      kind: $.kind,
      hot: !!(l && l.has($.from_id) && l.has($.to_id))
    });
  }
  return u;
}
function po(e, n = {}) {
  const t = e.settings.period_kind, l = [...e.layers].sort((u, $) => $.sort_order - u.sort_order || $.title.localeCompare(u.title)), a = n.rank;
  return l.map((u) => {
    const $ = e.initiatives.filter((k) => k.layer_id === u.id && (n.includeDropped || k.status !== "dropped")).sort((k, b) => {
      if (a) {
        const C = (a.get(b.id) ?? 0) - (a.get(k.id) ?? 0);
        if (C) return C;
      }
      const g = ie(k.start_period, t), w = ie(b.start_period, t);
      return g !== w ? (g ?? Number.MAX_SAFE_INTEGER) - (w ?? Number.MAX_SAFE_INTEGER) : k.sort_order - b.sort_order || k.title.localeCompare(b.title);
    });
    return { layer: u, initiatives: $ };
  });
}
function yo(e, n = {}) {
  return (e || []).filter((t) => t.kind === "requires" || n.includeInforms && t.kind === "informs");
}
function bo(e, n, t) {
  return st(e, n, { orientation: "vertical", chain: t });
}
const go = {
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
    const t = e, l = n, a = H(null), u = H(/* @__PURE__ */ new Map());
    function $() {
      const w = a.value;
      if (!w) {
        u.value = /* @__PURE__ */ new Map();
        return;
      }
      const C = w.getBoundingClientRect(), E = /* @__PURE__ */ new Map();
      for (const I of Array.from(w.querySelectorAll("[data-initiative-id]"))) {
        const M = I.dataset.initiativeId || "";
        if (!M) continue;
        const N = I.getBoundingClientRect();
        E.set(M, { id: M, x: N.left - C.left, y: N.top - C.top, width: N.width, height: N.height });
      }
      u.value = E;
    }
    const k = T(() => bo(t.edges, u.value, t.trace.chain));
    let b = null;
    pe(a, (w) => {
      b?.disconnect(), b = null, !(!w || typeof ResizeObserver > "u") && (b = new ResizeObserver(() => $()), b.observe(w));
    }, { immediate: !0 }), pe(() => t.bands, () => {
      be($);
    }, { immediate: !0 }), Ee(() => {
      b?.disconnect(), b = null;
    });
    function g(w) {
      return t.trace.selected ? {
        "is-sel": w === t.trace.selected,
        "is-need": t.trace.needs.has(w),
        "is-unlock": t.trace.unlocks.has(w),
        "is-dim": !t.trace.chain.has(w)
      } : {};
    }
    return (w, C) => (d(), v("div", {
      class: "rm-strata",
      ref_key: "rootEl",
      ref: a
    }, [
      (d(), v("svg", go, [
        (d(!0), v(A, null, O(k.value, (E) => (d(), v("path", {
          key: E.id,
          d: E.d,
          class: z([`rm-edge--${E.kind}`, { "is-hot": E.hot }])
        }, null, 10, ho))), 128))
      ])),
      (d(!0), v(A, null, O(e.bands, (E) => (d(), v("div", {
        key: E.layer.id,
        class: "rm-stratum"
      }, [
        o("div", ko, [
          o("i", {
            class: "rm-dot",
            style: J({ "--rm-dot-color": E.layer.color || "var(--rm-accent)" })
          }, null, 4),
          o("div", null, [
            ue(D(E.layer.title) + " ", 1),
            E.layer.description ? (d(), v("small", $o, D(E.layer.description), 1)) : B("", !0)
          ])
        ]),
        o("div", wo, [
          (d(!0), v(A, null, O(E.initiatives, (I) => (d(), v("button", {
            key: I.id,
            class: z(["rm-pill", [`rm-pill--${I.status}`, g(I.id), { "rm-pill--low": I.confidence === "low" }]]),
            style: J({ "--rm-layer": E.layer.color || "var(--rm-accent)" }),
            "data-initiative-id": I.id,
            title: e.ranks && e.ranks.get(I.id) ? `${I.title} — blocks ${e.ranks.get(I.id)}` : I.title,
            onClick: (M) => l("select", "initiative", I.id),
            onContextmenu: R((M) => l("context", M, "initiative", I.id), ["prevent"])
          }, [
            F(ye, {
              status: I.status
            }, null, 8, ["status"]),
            o("span", null, D(I.title), 1),
            e.ranks && e.ranks.get(I.id) ? (d(), v("em", Co, D(e.ranks.get(I.id)), 1)) : B("", !0)
          ], 46, Eo))), 128)),
          E.initiatives.length ? B("", !0) : (d(), v("span", Io, "No work in this layer."))
        ])
      ]))), 128))
    ], 512));
  }
});
function rt(e, n, t, l, a = 0.5) {
  const u = ie(e, l);
  if (u === null || t <= 0) return null;
  const $ = (u - n + a) / t;
  return $ < 0 || $ > 1 ? null : $;
}
function Do(e) {
  return typeof e != "number" || !Number.isFinite(e) ? 0.5 : Math.min(1, Math.max(0, e));
}
function Mo(e, n) {
  const t = [], l = [];
  for (const a of e) {
    const u = ie(a.start_period, n);
    if (u === null) {
      l.push(a);
      continue;
    }
    const $ = Math.max(1, Math.round(a.span) || 1);
    t.push({ initiative: a, start: u, end: u + $ - 1 });
  }
  return t.sort((a, u) => a.start - u.start || u.end - u.start - (a.end - a.start) || a.initiative.title.localeCompare(u.initiative.title)), { placed: t, unscheduled: l };
}
function _o(e) {
  const n = [];
  for (const t of e) {
    let l = n.find((a) => a.every((u) => t.start > u.end || t.end < u.start));
    l || (l = [], n.push(l)), l.push(t);
  }
  return n;
}
function So(e, n, t, l) {
  const a = /* @__PURE__ */ new Map();
  for (const k of e || []) {
    if (n === null) continue;
    const b = a.get(k.period);
    if (b) {
      b.group.push(k);
      continue;
    }
    const g = rt(k.period, n, t, l);
    g !== null && a.set(k.period, { left: g, group: [k] });
  }
  const u = [];
  let $ = 1;
  for (const [k, { left: b, group: g }] of a)
    g.sort((w, C) => w.title.localeCompare(C.title) || w.id.localeCompare(C.id)), $ = Math.max($, g.length), g.forEach((w, C) => u.push({ milestone: w, period: k, row: C, left: b }));
  return { marks: u, rows: $ };
}
function To(e, n = {}) {
  const t = e.settings.period_kind, l = ie(e.settings.origin, t), a = Math.max(1, Math.floor(e.settings.columns) || 0), $ = Gt(e.settings.origin, a, t).map((I, M) => ({
    key: I,
    label: Ce(I, t),
    index: (l ?? 0) + M,
    current: I === e.current_period
  })), k = l ?? 0, b = k + a - 1, g = e.initiatives.filter((I) => n.includeDropped || I.status !== "dropped"), w = e.layers.map((I) => {
    const M = g.filter((m) => m.layer_id === I.id), { placed: N, unscheduled: K } = Mo(M, t), L = N.filter((m) => m.end >= k && m.start <= b), V = N.filter((m) => m.end < k || m.start > b).map((m) => m.initiative), S = _o(L).map((m) => m.map((p) => {
      const q = Math.max(p.start, k), U = Math.min(p.end, b);
      return {
        initiative: p.initiative,
        colStart: q - k + 1,
        span: U - q + 1,
        clippedStart: p.start < k,
        clippedEnd: p.end > b
      };
    }));
    return { layer: I, rows: S, unscheduled: K, offscreen: V };
  }), C = So(e.milestones, l, a, t), E = l === null ? null : rt(e.current_period, l, a, t, Do(e.current_position));
  return { columns: $, lanes: w, milestones: C.marks, milestoneRows: C.rows, todayPosition: E };
}
function No(e, n, t, l) {
  return t ? st(e, n, { orientation: "horizontal", selectedOnly: t, chain: l }) : [];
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
  const l = Math.max(e.windowStart, e.windowEnd - t + 1);
  return { startIndex: Math.min(l, Math.max(e.windowStart, e.startIndex + n)), span: t };
}
function Lo(e, n) {
  if (!e.length) return null;
  for (const a of e) if (n >= a.top && n < a.bottom) return a.layerId;
  let t = e[0], l = 1 / 0;
  for (const a of e) {
    const u = n < a.top ? a.top - n : n - a.bottom;
    u < l && (l = u, t = a);
  }
  return t.layerId;
}
const Oo = { class: "rm-tl-head" }, Po = ["title", "aria-label", "onClick", "onContextmenu"], Bo = { class: "rm-tl-lab" }, Ro = { key: 0 }, Ko = { class: "rm-tl-rows" }, Fo = ["data-initiative-id", "title", "onPointerdown", "onClick", "onKeydown", "onContextmenu"], zo = { class: "rm-bar-title" }, Uo = { class: "rm-bar-size" }, Yo = ["aria-label", "onPointerdown"], Vo = {
  key: 0,
  class: "rm-tl-row rm-tl-row--empty"
}, qo = {
  key: 0,
  class: "rm-tl-aside"
}, Xo = ["title", "onClick", "onContextmenu"], Ho = ["title", "onClick"], jo = {
  class: "rm-overlay",
  "aria-hidden": "true"
}, Go = ["d"], Wo = /* @__PURE__ */ re({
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
    const t = e, l = n, a = H(null), u = /* @__PURE__ */ new Map(), $ = H(/* @__PURE__ */ new Map()), k = T(() => t.state.settings.period_kind), b = T(() => ie(t.state.settings.origin, k.value) ?? 0), g = T(() => Math.max(1, t.model.columns.length)), w = T(() => ({ "--rm-cols": String(g.value) })), C = H(null);
    let E = 0;
    function I(x) {
      Date.now() < E || l("select", "initiative", x);
    }
    function M(x, y) {
      y instanceof HTMLElement ? u.set(x, y) : u.delete(x);
    }
    function N() {
      const x = a.value;
      if (!x) {
        $.value = /* @__PURE__ */ new Map();
        return;
      }
      const y = x.getBoundingClientRect(), i = /* @__PURE__ */ new Map();
      for (const r of Array.from(x.querySelectorAll("[data-initiative-id]"))) {
        const X = r.dataset.initiativeId || "";
        if (!X) continue;
        const P = r.getBoundingClientRect();
        i.set(X, { id: X, x: P.left - y.left, y: P.top - y.top, width: P.width, height: P.height });
      }
      $.value = i;
    }
    const K = T(() => No(t.state.dependencies, $.value, t.selectedId, t.trace.chain));
    let L = null;
    pe(a, (x) => {
      L?.disconnect(), L = null, !(!x || typeof ResizeObserver > "u") && (L = new ResizeObserver(() => N()), L.observe(x));
    }, { immediate: !0 }), pe([() => t.model, () => t.selectedId], () => {
      be(N);
    }, { immediate: !0, deep: !1 }), Ee(() => {
      L?.disconnect(), L = null, W(!1);
    });
    function V(x) {
      const y = C.value, r = {
        "--rm-layer": t.state.layers.find((te) => te.id === x.initiative.layer_id)?.color || "var(--rm-accent)",
        "--rm-progress": `${Math.round((x.initiative.progress || 0) * 100)}%`,
        gridColumn: `${x.colStart} / span ${x.span}`
      };
      if (!y || y.id !== x.initiative.id) return r;
      if (y.mode === "resize") {
        const te = _e(S(y));
        return r.gridColumn = `${x.colStart} / span ${Math.max(1, Math.min(g.value - x.colStart + 1, te.span))}`, r;
      }
      const P = (_e(S(y)).startIndex - y.startIndex) * y.columnWidth;
      return r.transform = `translate(${P}px, ${y.dy}px)`, r;
    }
    function S(x) {
      return {
        mode: x.mode,
        startIndex: x.startIndex,
        span: x.span,
        dx: x.dx,
        columnWidth: x.columnWidth,
        windowStart: b.value,
        windowEnd: b.value + g.value - 1
      };
    }
    function m() {
      const x = a.value;
      if (!x) return [];
      const y = x.getBoundingClientRect(), i = [];
      for (const r of t.state.layers) {
        const X = u.get(r.id);
        if (!X) continue;
        const P = X.getBoundingClientRect();
        i.push({ layerId: r.id, top: P.top - y.top, bottom: P.bottom - y.top });
      }
      return i;
    }
    function p() {
      const y = t.state.layers.map((i) => u.get(i.id)).find(Boolean)?.querySelector(".rm-tl-rows");
      return y ? y.clientWidth / g.value : 0;
    }
    function q(x, y, i) {
      if (!t.editable || x.button !== 0) return;
      const r = ie(y.initiative.start_period, k.value);
      r !== null && (x.preventDefault(), x.stopPropagation(), C.value = {
        id: y.initiative.id,
        mode: i,
        pointerId: x.pointerId,
        originX: x.clientX,
        originY: x.clientY,
        dx: 0,
        dy: 0,
        startIndex: r,
        span: Math.max(1, Math.round(y.initiative.span) || 1),
        layerId: y.initiative.layer_id,
        targetLayerId: y.initiative.layer_id,
        columnWidth: p(),
        bands: m(),
        moved: !1
      }, window.addEventListener("pointermove", U), window.addEventListener("pointerup", le), window.addEventListener("keydown", G, !0));
    }
    function U(x) {
      const y = C.value;
      if (!(!y || x.pointerId !== y.pointerId)) {
        if (y.dx = x.clientX - y.originX, y.dy = y.mode === "move" ? x.clientY - y.originY : 0, (Math.abs(y.dx) > 3 || Math.abs(y.dy) > 3) && (y.moved = !0), y.mode === "move") {
          const i = a.value, r = i ? x.clientY - i.getBoundingClientRect().top : 0;
          y.targetLayerId = Lo(y.bands, r) || y.layerId;
        }
        C.value = { ...y };
      }
    }
    function le(x) {
      const y = C.value;
      !y || x.pointerId !== y.pointerId || W(y.moved);
    }
    function G(x) {
      x.key !== "Escape" || !C.value || (x.preventDefault(), x.stopPropagation(), W(!1));
    }
    function W(x) {
      const y = C.value;
      if (window.removeEventListener("pointermove", U), window.removeEventListener("pointerup", le), window.removeEventListener("keydown", G, !0), C.value = null, !y || !x) return;
      E = Date.now() + 300;
      const i = _e(S(y)), r = {};
      y.mode === "resize" ? i.span !== y.span && (r.span = i.span) : (i.startIndex !== y.startIndex && (r.startPeriod = ge(i.startIndex, k.value)), y.targetLayerId !== y.layerId && (r.layerId = y.targetLayerId)), Object.keys(r).length && l("place", y.id, r);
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
      return t.state.layers.find((y) => y.id === x)?.color || "var(--rm-accent)";
    }
    return (x, y) => (d(), v("div", {
      class: z(["rm-tl", { "rm-tl--compact": e.compact, "rm-tl--dragging": !!C.value }]),
      style: J(w.value),
      ref_key: "gridEl",
      ref: a
    }, [
      o("div", Oo, [
        y[0] || (y[0] = o("div", { class: "rm-tl-head-lab" }, "Layer", -1)),
        (d(!0), v(A, null, O(e.model.columns, (i) => (d(), v("div", {
          key: i.key,
          class: z({ "is-current": i.current })
        }, D(i.label), 3))), 128))
      ]),
      o("div", {
        class: "rm-tl-ms",
        style: J({ "--rm-ms-rows": String(e.model.milestoneRows) })
      }, [
        y[2] || (y[2] = o("div", { class: "rm-tl-head-lab" }, "Milestones", -1)),
        (d(!0), v(A, null, O(e.model.milestones, (i) => (d(), v("button", {
          key: i.milestone.id,
          class: "rm-ms",
          style: J({ left: `calc(var(--rm-label) + (100% - var(--rm-label)) * ${i.left})`, "--rm-ms-row": String(i.row) }),
          title: i.milestone.title,
          "aria-label": `Milestone ${i.milestone.title}`,
          onClick: (r) => l("select", "milestone", i.milestone.id),
          onContextmenu: R((r) => l("context", r, "milestone", i.milestone.id), ["prevent"])
        }, [
          y[1] || (y[1] = o("i", null, null, -1)),
          ue(D(i.milestone.title), 1)
        ], 44, Po))), 128))
      ], 4),
      (d(!0), v(A, null, O(e.model.lanes, (i) => (d(), v("div", {
        key: i.layer.id,
        class: z(["rm-tl-lane", { "is-drop": C.value?.mode === "move" && C.value?.targetLayerId === i.layer.id }]),
        ref_for: !0,
        ref: (r) => M(i.layer.id, r)
      }, [
        o("div", Bo, [
          o("i", {
            class: "rm-dot",
            style: J({ "--rm-dot-color": i.layer.color || "var(--rm-accent)" })
          }, null, 4),
          o("div", null, [
            ue(D(i.layer.title) + " ", 1),
            i.layer.description ? (d(), v("small", Ro, D(i.layer.description), 1)) : B("", !0)
          ])
        ]),
        o("div", Ko, [
          (d(!0), v(A, null, O(i.rows, (r, X) => (d(), v("div", {
            key: X,
            class: "rm-tl-row"
          }, [
            (d(!0), v(A, null, O(r, (P) => (d(), v("div", {
              key: P.initiative.id,
              class: z(["rm-bar", [
                `rm-bar--${P.initiative.status}`,
                fe(P.initiative.id),
                {
                  "rm-bar--low": P.initiative.confidence === "low",
                  "rm-bar--clip-start": P.clippedStart,
                  "rm-bar--clip-end": P.clippedEnd,
                  "is-dragging": C.value?.id === P.initiative.id
                }
              ]]),
              style: J(V(P)),
              "data-initiative-id": P.initiative.id,
              role: "button",
              tabindex: "0",
              title: P.initiative.title,
              onPointerdown: (te) => q(te, P, "move"),
              onClick: (te) => I(P.initiative.id),
              onKeydown: [
                Q(R((te) => I(P.initiative.id), ["prevent"]), ["enter"]),
                Q(R((te) => I(P.initiative.id), ["prevent"]), ["space"])
              ],
              onContextmenu: R((te) => l("context", te, "initiative", P.initiative.id), ["prevent"])
            }, [
              F(ye, {
                status: P.initiative.status,
                title: P.initiative.status
              }, null, 8, ["status", "title"]),
              o("span", zo, D(P.initiative.title), 1),
              o("span", Uo, D(P.initiative.size), 1),
              e.editable ? (d(), v("span", {
                key: 0,
                class: "rm-bar-grip",
                role: "separator",
                "aria-label": `Resize ${P.initiative.title}`,
                onPointerdown: R((te) => q(te, P, "resize"), ["stop"])
              }, null, 40, Yo)) : B("", !0)
            ], 46, Fo))), 128))
          ]))), 128)),
          i.rows.length ? B("", !0) : (d(), v("div", Vo))
        ]),
        i.unscheduled.length || i.offscreen.length ? (d(), v("div", qo, [
          (d(!0), v(A, null, O(i.unscheduled, (r) => (d(), v("button", {
            key: r.id,
            class: z(["rm-chip rm-chip--idea", fe(r.id)]),
            style: J({ "--rm-layer": Z(r.layer_id) }),
            title: `${r.title} — no start period`,
            onClick: (X) => l("select", "initiative", r.id),
            onContextmenu: R((X) => l("context", X, "initiative", r.id), ["prevent"])
          }, [
            F(ye, {
              status: r.status
            }, null, 8, ["status"]),
            ue(D(r.title), 1)
          ], 46, Xo))), 128)),
          (d(!0), v(A, null, O(i.offscreen, (r) => (d(), v("button", {
            key: r.id,
            class: z(["rm-chip rm-chip--offscreen", fe(r.id)]),
            style: J({ "--rm-layer": Z(r.layer_id) }),
            title: `${r.title} — ${r.start_period}, outside the visible window`,
            onClick: (X) => l("select", "initiative", r.id)
          }, D(r.title), 15, Ho))), 128))
        ])) : B("", !0)
      ], 2))), 128)),
      e.model.todayPosition !== null ? (d(), v("div", {
        key: 0,
        class: "rm-today",
        style: J({ "--rm-today-pos": String(e.model.todayPosition) })
      }, null, 4)) : B("", !0),
      (d(), v("svg", jo, [
        (d(!0), v(A, null, O(K.value, (i) => (d(), v("path", {
          key: i.id,
          d: i.d,
          class: z([`rm-edge--${i.kind}`, { "is-hot": i.hot }])
        }, null, 10, Go))), 128))
      ]))
    ], 6));
  }
});
function we(e, n) {
  const t = e, l = t?.response?.data?.error ?? t?.data?.error, a = typeof l == "string" && l ? l : typeof t?.message == "string" && t.message && !/status code|request failed/i.test(t.message) ? t.message : "";
  return a ? /nothing to undo/i.test(a) ? "Nothing to undo." : /nothing to redo/i.test(a) ? "Nothing to redo." : a : n;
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
function ce() {
  const e = globalThis.crypto;
  return e && typeof e.randomUUID == "function" ? e.randomUUID() : `id-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
function je(e) {
  const n = { id: e.id || ce(), title: e.title };
  return e.description && (n.description = e.description), e.color && (n.color = e.color), e.icon && (n.icon = e.icon), e.sortOrder !== void 0 && (n.sort_order = e.sortOrder), { type: j.LAYER_ADDED, body: n };
}
function Qo(e, n) {
  return { type: j.LAYER_UPDATED, body: { id: e, ...n } };
}
function Zo(e) {
  return { type: j.LAYER_REMOVED, body: { id: e } };
}
function es(e) {
  const n = { id: e.id || ce(), title: e.title };
  return e.description && (n.description = e.description), e.sortOrder !== void 0 && (n.sort_order = e.sortOrder), { type: j.OUTCOME_ADDED, body: n };
}
function ts(e, n) {
  return { type: j.OUTCOME_UPDATED, body: { id: e, ...n } };
}
function ns(e) {
  return { type: j.OUTCOME_REMOVED, body: { id: e } };
}
function is(e) {
  const n = { id: e.id || ce(), title: e.title, layer_id: e.layerId };
  return e.description && (n.description = e.description), e.outcomeId && (n.outcome_id = e.outcomeId), e.status && (n.status = e.status), e.confidence && (n.confidence = e.confidence), e.size && (n.size = e.size), e.startPeriod && (n.start_period = e.startPeriod), e.span !== void 0 && (n.span = e.span), e.progress !== void 0 && (n.progress = e.progress), e.owner && (n.owner = e.owner), e.tags && (n.tags = e.tags), e.properties && (n.properties = e.properties), e.sortOrder !== void 0 && (n.sort_order = e.sortOrder), { type: j.INITIATIVE_ADDED, body: n };
}
function os(e, n) {
  return { type: j.INITIATIVE_UPDATED, body: { id: e, ...n } };
}
function ss(e, n) {
  const t = { id: e };
  return n.startPeriod !== void 0 && (t.start_period = n.startPeriod), n.span !== void 0 && (t.span = Math.max(1, Math.round(n.span))), n.layerId !== void 0 && (t.layer_id = n.layerId), { type: j.INITIATIVE_UPDATED, body: t };
}
function rs(e) {
  return { type: j.INITIATIVE_REMOVED, body: { id: e } };
}
function Ge(e) {
  const n = { id: e.id || ce(), from_id: e.fromId, to_id: e.toId };
  return e.kind && (n.kind = e.kind), e.note && (n.note = e.note), { type: j.DEPENDENCY_ADDED, body: n };
}
function ls(e, n) {
  return { type: j.DEPENDENCY_UPDATED, body: { id: e, ...n } };
}
function We(e) {
  return { type: j.DEPENDENCY_REMOVED, body: { id: e } };
}
function as(e) {
  const n = { id: e.id || ce(), title: e.title, period: e.period };
  return e.description && (n.description = e.description), e.layerId && (n.layer_id = e.layerId), e.initiativeIds && (n.initiative_ids = e.initiativeIds), { type: j.MILESTONE_ADDED, body: n };
}
function Je(e, n) {
  return { type: j.MILESTONE_UPDATED, body: { id: e, ...n } };
}
function us(e) {
  return { type: j.MILESTONE_REMOVED, body: { id: e } };
}
function Se(e) {
  return { type: j.SETTINGS_UPDATED, body: { settings: { ...e } } };
}
function ds(e, n) {
  return { type: j.LENS_STATE_SET, body: { lens: e, state: n } };
}
const lt = 2;
function cs(e, n, t) {
  if (e.status === "done" || e.status === "dropped") return "past";
  const l = ie(e.start_period, t), a = ie(n, t);
  return l === null || a === null || l > a + lt ? "later" : l <= a ? "now" : "next";
}
const Qe = [
  { horizon: "now", title: "Now", hint: "in flight or next up" },
  { horizon: "next", title: "Next", hint: "after current work lands" },
  { horizon: "later", title: "Later", hint: "directionally right, not scheduled" }
];
function ms(e, n = {}) {
  const t = e.settings.period_kind;
  return (n.includePast ? [...Qe, { horizon: "past", title: "Shipped", hint: "done or dropped" }] : Qe).map((a) => {
    const u = e.initiatives.filter((k) => cs(k, e.current_period, t) === a.horizon), $ = [];
    for (const k of e.layers) {
      const b = u.filter((g) => g.layer_id === k.id);
      b.length && $.push({ layer: k, initiatives: b });
    }
    return { ...a, groups: $, count: u.length };
  });
}
function vs(e, n, t) {
  const l = ie(n, t);
  return l === null ? null : e === "now" ? l : e === "next" ? l + 1 : e === "later" ? l + lt + 1 : null;
}
function fs(e, n) {
  return `kickside.thread.${e}.projection.${n}`;
}
function ps(e) {
  return `kickside.thread.${e}`;
}
const ys = [250, 750, 1500, 3e3];
function bs(e, n, t) {
  const l = t.delays ?? ys, a = t.setTimer ?? setTimeout, u = t.clearTimer ?? ((I) => clearTimeout(I));
  let $ = !0, k = 0, b = null;
  function g() {
    b !== null && (u(b), b = null);
  }
  function w() {
    k += 1, g(), t.refresh();
  }
  function C() {
    const I = ++k, M = t.fingerprint();
    g();
    const N = async (K) => {
      await t.refresh(), !(!$ || I !== k) && t.fingerprint() === M && (K >= l.length || (b = a(() => {
        b = null, N(K + 1);
      }, l[K])));
    };
    N(0);
  }
  const E = [];
  try {
    E.push(t.subscribe(fs(e, n), w)), E.push(t.subscribe(ps(e), C));
  } catch (I) {
    $ = !1, g();
    for (const M of E)
      try {
        M();
      } catch {
      }
    throw I;
  }
  return () => {
    $ = !1, k += 1, g();
    const I = [];
    for (const M of E)
      try {
        M();
      } catch (N) {
        I.push(N);
      }
    if (I.length) throw new AggregateError(I, "Couldn’t close live updates.");
  };
}
const gs = ["start_period", "span", "layer_id"];
function hs(e, n, t) {
  for (const l of n) {
    if (l.type !== j.INITIATIVE_UPDATED) continue;
    const a = String(l.body.id || "");
    if (!a) continue;
    const u = {};
    for (const $ of gs)
      if (l.body[$] !== void 0) {
        if ($ === "span") {
          const k = Number(l.body.span);
          Number.isFinite(k) && (u.span = k);
          continue;
        }
        u[$] = String(l.body[$]);
      }
    Object.keys(u).length && e.set(a, { revision: t, placement: u });
  }
}
function ks(e, n) {
  for (const [t, l] of e)
    l.revision === n && e.delete(t);
}
function $s(e, n) {
  return (n.start_period === void 0 || e.start_period === n.start_period) && (n.span === void 0 || e.span === n.span) && (n.layer_id === void 0 || e.layer_id === n.layer_id);
}
function ws(e, n, t) {
  if (!n.size) return e;
  const l = new Set((e.initiatives || []).map((u) => u.id));
  for (const u of [...n.keys()]) l.has(u) || n.delete(u);
  if (!n.size) return e;
  const a = (e.initiatives || []).map((u) => {
    const $ = n.get(u.id);
    return $ ? t && $s(u, $.placement) ? (n.delete(u.id), u) : { ...u, ...$.placement } : u;
  });
  return { ...e, initiatives: a };
}
const Es = /* @__PURE__ */ new Set(["INPUT", "TEXTAREA", "SELECT"]);
function Pe(e) {
  const n = e?.tagName;
  return typeof n == "string" && Es.has(n.toUpperCase());
}
function Cs(e) {
  if (Pe(e.target)) return null;
  const n = !!(e.ctrlKey || e.metaKey);
  return n && (e.key === "z" || e.key === "Z") ? e.shiftKey ? "redo" : "undo" : n && (e.key === "y" || e.key === "Y") ? "redo" : e.key === "Delete" || e.key === "Backspace" ? "delete" : e.key === "Escape" ? "escape" : null;
}
function Is(e) {
  if (Pe(e.target) || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return null;
  const n = Number(e.key);
  return !Number.isInteger(n) || n < 1 || n > Ne.length ? null : Ne[n - 1];
}
function xs(e, n = "requires") {
  const t = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  for (const a of e || []) {
    if (n === "requires" && a.kind !== "requires" || !a.from_id || !a.to_id) continue;
    const u = t.get(a.to_id) || [];
    u.push(a.from_id), t.set(a.to_id, u);
    const $ = l.get(a.from_id) || [];
    $.push(a.to_id), l.set(a.from_id, $);
  }
  return { needs: t, unlocks: l };
}
function Ae(e, n, t) {
  const l = /* @__PURE__ */ new Set(), a = [...n.get(e) || []];
  for (; a.length; ) {
    const u = a.shift();
    u === e || l.has(u) || (l.add(u), t && a.push(...n.get(u) || []));
  }
  return l;
}
const Ds = { selected: "", needs: /* @__PURE__ */ new Set(), unlocks: /* @__PURE__ */ new Set(), chain: /* @__PURE__ */ new Set() };
function Ms(e, n, t = !1) {
  if (!e) return Ds;
  const l = Ae(e, n.needs, t), a = Ae(e, n.unlocks, t), u = /* @__PURE__ */ new Set([e, ...l, ...a]);
  return { selected: e, needs: l, unlocks: a, chain: u };
}
function _s(e, n) {
  return Ae(e, n.unlocks, !0).size;
}
function Ss(e, n) {
  return e.map((t) => ({ id: t, score: _s(t, n) })).sort((t, l) => l.score - t.score || t.id.localeCompare(l.id));
}
const Ts = { class: "rm-top" }, Ns = { class: "rm-brand" }, As = {
  key: 0,
  class: "rm-lenses",
  "aria-label": "Lens"
}, Ls = ["aria-pressed", "title", "aria-label", "onClick"], Os = {
  key: 1,
  class: "rm-tools"
}, Ps = { class: "rm-window" }, Bs = ["value"], Rs = ["value"], Ks = ["disabled"], Fs = ["disabled"], zs = {
  key: 0,
  class: "rm-error",
  role: "status"
}, Us = { class: "rm-body" }, Ys = { class: "rm-stage" }, Vs = {
  key: 0,
  class: "rm-status"
}, qs = {
  key: 1,
  class: "rm-foot"
}, Xs = { key: 0 }, Hs = /* @__PURE__ */ re({
  __name: "RoadmapApp",
  setup(e) {
    const n = At(), t = T(() => n.value?.entryId || ""), l = T(() => (n.value?.mode || "preview") === "full"), a = T(() => l.value && !n.value?.readOnly), u = H(null), $ = H(!0), k = H(""), b = H("timeline"), g = H(null), w = H(!0), C = H(null), E = H(null), I = H(null), M = H({}), N = /* @__PURE__ */ new Map();
    let K = 0, L = 0, V = !1, S = Promise.resolve();
    const m = T(() => new Jo(t.value)), p = ["var(--p-text-muted-color)", "var(--p-primary-color)", "color-mix(in srgb, var(--p-primary-color) 70%, var(--p-text-color))", "color-mix(in srgb, var(--p-primary-color) 55%, var(--p-text-color))", "color-mix(in srgb, var(--p-primary-color) 85%, var(--p-text-color))"], q = ["Platform", "Product", "Cloud", "Services", "Monetization"];
    function U(c, f) {
      return M.value[c]?.[f] === !0;
    }
    function le(c, f) {
      const h = { ...M.value[c] || {}, [f]: !U(c, f) };
      M.value = { ...M.value, [c]: h };
    }
    const G = T(() => U("timeline", "dropped")), W = T(() => U("horizons", "past")), fe = T(() => U("strata", "informs")), Z = T(() => U("strata", "critical")), x = T(() => U("outcomes", "progress")), y = T(() => xs(u.value?.dependencies || [])), i = T(() => g.value?.kind === "initiative" ? g.value.id : null), r = T(() => Ms(i.value, y.value, b.value === "strata")), X = T(() => u.value ? To(u.value, { includeDropped: G.value }) : null), P = T(() => u.value ? ms(u.value, { includePast: W.value }) : []), te = T(() => {
      if (!(!u.value || !Z.value))
        return new Map(Ss(u.value.initiatives.map((c) => c.id), y.value).map((c) => [c.id, c.score]));
    }), at = T(() => u.value ? po(u.value, { includeDropped: G.value, rank: te.value }) : []), ut = T(() => yo(u.value?.dependencies || [], { includeInforms: fe.value })), dt = T(() => u.value ? Zi(u.value, { sortByProgress: x.value }) : []), ct = T(() => (u.value?.layers.length || 0) > 0), mt = T(() => {
      const c = X.value;
      return !c || !c.columns.length ? "" : `${c.columns[0].label} – ${c.columns[c.columns.length - 1].label}`;
    }), vt = {
      timeline: "tabler:timeline",
      horizons: "tabler:layout-columns",
      strata: "tabler:stack-2",
      outcomes: "tabler:target-arrow"
    };
    function Ie(c, f = !1) {
      const h = u.value?.seq;
      if (f && typeof c.seq == "number" && typeof h == "number" && c.seq < h)
        return !1;
      const _ = ws(c, N, f), Y = _.settings || qe;
      return u.value = {
        entry_id: _.entry_id || t.value,
        thread_id: _.thread_id || "",
        seq: typeof _.seq == "number" ? _.seq : void 0,
        settings: {
          period_kind: Y.period_kind || "quarter",
          origin: Y.origin || "",
          columns: Math.max(1, Number(Y.columns) || qe.columns),
          default_lens: Y.default_lens || "timeline",
          lens_state: Y.lens_state || {}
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
      }, V || (V = !0, M.value = u.value.settings.lens_state, b.value = l.value ? u.value.settings.default_lens : "timeline"), g.value && !ft(g.value) && (g.value = null), !0;
    }
    function ft(c) {
      const f = u.value;
      return f ? {
        initiative: f.initiatives,
        dependency: f.dependencies,
        milestone: f.milestones,
        layer: f.layers,
        outcome: f.outcomes
      }[c.kind].some((_) => _.id === c.id) : !1;
    }
    async function xe(c = !1) {
      if (!t.value) {
        k.value = "entry id required", $.value = !1;
        return;
      }
      const f = ++L;
      try {
        const h = await m.value.state();
        if (f !== L) return;
        Ie(h, c), k.value = "";
      } catch (h) {
        if (f !== L) return;
        k.value = h instanceof Error ? h.message : "Couldn’t load the roadmap.";
      } finally {
        f === L && ($.value = !1);
      }
    }
    function Be(c) {
      const f = S.then(c);
      return S = f.catch((h) => {
        k.value = h instanceof Error ? h.message : "Couldn’t save the change.";
      }), f;
    }
    async function pt(c, f = {}) {
      try {
        const h = await m.value.apply(c);
        L += 1, Ie(h), k.value = "";
      } catch (h) {
        f.moveRevision !== void 0 && (ks(N, f.moveRevision), await xe()), k.value = h instanceof Error ? h.message : "Couldn’t save the change.";
      }
    }
    function oe(c, f = {}) {
      return !a.value || !c.length ? Promise.resolve() : Be(() => pt(c, f));
    }
    async function yt(c) {
      const f = u.value;
      if (f && !(c === "undo" && !f.can_undo) && !(c === "redo" && !f.can_redo))
        try {
          N.clear();
          const h = c === "undo" ? await m.value.undo() : await m.value.redo();
          L += 1, Ie(h), k.value = "";
        } catch (h) {
          k.value = h instanceof Error ? h.message : `Couldn’t ${c}.`;
        }
    }
    function he(c) {
      return a.value ? Be(() => yt(c)) : Promise.resolve();
    }
    function ae(c, f) {
      const h = g.value;
      g.value = h && h.kind === c && h.id === f ? null : { kind: c, id: f }, g.value && (w.value = !0), E.value = null;
    }
    function Re(c) {
      b.value = c;
    }
    const Ke = T(() => u.value?.settings.default_lens === b.value);
    function bt() {
      Ke.value || oe([Se({ default_lens: b.value })]);
    }
    function gt() {
      oe([ds(b.value, M.value[b.value] || {})]);
    }
    async function ht() {
      C.value = null, await be(), I.value?.focus();
    }
    function kt(c) {
      C.value = {
        x: c.clientX,
        y: c.clientY,
        items: [
          { label: "Set as default lens", action: bt, disabled: Ke.value },
          { label: "Remember view", action: gt }
        ]
      };
    }
    function $t(c, f, h) {
      oe([{
        initiative: os,
        dependency: ls,
        milestone: Je,
        layer: Qo,
        outcome: ts
      }[c](f, h)]);
    }
    function wt(c, f) {
      const h = u.value;
      if (!h) return [];
      if (c !== "initiative")
        return [{
          dependency: We,
          milestone: us,
          layer: Zo,
          outcome: ns
        }[c](f)];
      const _ = [];
      for (const Y of h.dependencies)
        (Y.from_id === f || Y.to_id === f) && _.push(We(Y.id));
      for (const Y of h.milestones)
        Y.initiative_ids.includes(f) && _.push(Je(Y.id, { initiative_ids: Y.initiative_ids.filter((ve) => ve !== f) }));
      return _.push(rs(f)), _;
    }
    function De(c, f) {
      const h = wt(c, f);
      h.length && (g.value?.id === f && (g.value = null), oe(h));
    }
    function Fe(c, f) {
      const h = ss(c, f), _ = ++K;
      hs(N, [h], _), oe([h], { moveRevision: _ });
    }
    function ze(c) {
      const f = u.value;
      if (!f || !f.layers.length) return;
      const h = ce(), _ = c || (i.value ? f.initiatives.find((Y) => Y.id === i.value)?.layer_id : "") || f.layers[0].id;
      oe([is({ id: h, title: "New initiative", layerId: _, startPeriod: f.current_period, status: "idea" })]), ae("initiative", h);
    }
    function Ue() {
      const c = u.value;
      if (!c) return;
      const f = ce(), h = c.layers.reduce((_, Y) => Math.max(_, Y.sort_order), -1) + 1;
      oe([je({ id: f, title: "New layer", color: p[h % p.length], sortOrder: h })]), ae("layer", f);
    }
    function Et() {
      const c = q.map((f, h) => je({ title: f, color: p[h % p.length], sortOrder: h }));
      oe(c);
    }
    function Ct() {
      const c = u.value;
      if (!c) return;
      const f = ce();
      oe([es({ id: f, title: "New outcome", sortOrder: c.outcomes.length })]), ae("outcome", f);
    }
    function It() {
      const c = u.value;
      if (!c || !c.current_period) return;
      const f = ce();
      oe([as({ id: f, title: "New milestone", period: c.current_period })]), ae("milestone", f);
    }
    function Ye(c) {
      const f = u.value;
      if (!f) return;
      const h = jt(f.settings.origin, c, f.settings.period_kind);
      h && oe([Se({ origin: h })]);
    }
    function xt(c) {
      const f = Math.max(1, Math.round(Number(c.target.value) || 0));
      oe([Se({ columns: f })]);
    }
    function Dt(c, f) {
      const h = u.value;
      if (!h) return;
      const _ = vs(f, h.current_period, h.settings.period_kind);
      _ !== null && (ae("initiative", c), E.value = { id: c, horizon: f, period: ge(_, h.settings.period_kind) });
    }
    function Mt() {
      const c = E.value;
      c && (E.value = null, Fe(c.id, { startPeriod: c.period }));
    }
    function ke(c, f, h) {
      if (!a.value) return;
      const _ = [{ label: "Open in panel", action: () => ae(f, h) }];
      if (f === "initiative") {
        const Y = u.value, ve = i.value;
        ve && ve !== h && (_.push({ label: `Make “${Ve(ve)}” need this`, action: () => void oe([Ge({ fromId: h, toId: ve })]) }), _.push({ label: `Make this need “${Ve(ve)}”`, action: () => void oe([Ge({ fromId: ve, toId: h })]) })), Y && _.push({ label: "Add initiative in this layer", action: () => ze(Y.initiatives.find((Tt) => Tt.id === h)?.layer_id) });
      }
      _.push({ label: `Remove ${f}`, action: () => De(f, h), danger: !0 }), C.value = { x: c.clientX, y: c.clientY, items: _ };
    }
    function Ve(c) {
      return u.value?.initiatives.find((f) => f.id === c)?.title || c;
    }
    function _t(c) {
      C.value = {
        x: c.clientX,
        y: c.clientY,
        items: [
          { label: "Initiative", action: () => ze() },
          { label: "Layer", action: () => Ue() },
          { label: "Outcome", action: () => Ct() },
          { label: "Milestone", action: () => It() }
        ]
      };
    }
    function me(c) {
      c.preventDefault(), c.stopPropagation();
    }
    function St(c) {
      if (!l.value) return;
      if (Pe(c.target)) {
        if (c.key === "Escape") {
          const _ = c.target;
          typeof _.blur == "function" && _.blur(), me(c);
        }
        return;
      }
      const f = Is({ key: c.key, ctrlKey: c.ctrlKey, metaKey: c.metaKey, shiftKey: c.shiftKey, altKey: c.altKey, target: c.target });
      if (f) {
        me(c), Re(f);
        return;
      }
      const h = Cs({ key: c.key, ctrlKey: c.ctrlKey, metaKey: c.metaKey, shiftKey: c.shiftKey, target: c.target });
      !a.value && ["undo", "redo", "delete"].includes(h || "") || (h === "undo" ? (me(c), he("undo")) : h === "redo" ? (me(c), he("redo")) : h === "delete" ? g.value && (me(c), De(g.value.kind, g.value.id)) : h === "escape" && (C.value ? (me(c), C.value = null) : E.value ? (me(c), E.value = null) : g.value && (me(c), g.value = null)));
    }
    let Me = [];
    return Ze(async () => {
      await xe();
      const c = u.value?.thread_id;
      if (c)
        try {
          Me.push(bs(c, vn, {
            subscribe: Lt,
            refresh: () => xe(!0),
            fingerprint: () => u.value ? JSON.stringify(u.value) : ""
          }));
        } catch {
          k.value = "Live updates are unavailable. Reload to read the latest roadmap.";
        }
    }), Ee(() => {
      const c = [];
      for (const f of Me)
        try {
          f();
        } catch (h) {
          c.push(h);
        }
      if (Me = [], c.length) throw new AggregateError(c, "Couldn’t close live updates.");
    }), (c, f) => (d(), v("div", {
      ref_key: "rootEl",
      ref: I,
      class: z(["rm", { "rm--preview": !l.value }]),
      tabindex: "0",
      onKeydown: St
    }, [
      o("header", Ts, [
        o("span", Ns, [
          F(s(ne), {
            icon: "tabler:map-2",
            "aria-hidden": "true"
          }),
          f[13] || (f[13] = o("span", null, "Roadmap", -1))
        ]),
        l.value ? (d(), v("nav", As, [
          (d(!0), v(A, null, O(s(Ne), (h) => (d(), v("button", {
            key: h,
            class: z(["rm-lens-btn", { "is-active": b.value === h }]),
            "aria-pressed": b.value === h,
            title: `${h[0].toUpperCase() + h.slice(1)} lens`,
            "aria-label": `${h[0].toUpperCase() + h.slice(1)} lens`,
            onClick: (_) => Re(h)
          }, [
            F(s(ne), {
              icon: vt[h],
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            o("span", null, D(h[0].toUpperCase() + h.slice(1)), 1)
          ], 10, Ls))), 128))
        ])) : B("", !0),
        f[15] || (f[15] = o("span", { class: "rm-spacer" }, null, -1)),
        l.value && u.value ? (d(), v("div", Os, [
          b.value === "timeline" ? (d(), v(A, { key: 0 }, [
            o("button", {
              class: "rm-icon-btn",
              title: "Earlier window",
              "aria-label": "Earlier window",
              onClick: f[0] || (f[0] = (h) => Ye(-1))
            }, [
              F(s(ne), {
                icon: "tabler:chevron-left",
                "aria-hidden": "true"
              })
            ]),
            o("span", Ps, D(mt.value), 1),
            o("button", {
              class: "rm-icon-btn",
              title: "Later window",
              "aria-label": "Later window",
              onClick: f[1] || (f[1] = (h) => Ye(1))
            }, [
              F(s(ne), {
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
              (d(), v(A, null, O([3, 4, 5, 6, 8, 12], (h) => o("option", {
                key: h,
                value: h
              }, D(h) + " cols", 9, Rs)), 64))
            ], 40, Bs),
            o("button", {
              class: z(["rm-chip-btn", { "is-on": G.value }]),
              onClick: f[2] || (f[2] = (h) => le("timeline", "dropped"))
            }, "Dropped", 2)
          ], 64)) : b.value === "horizons" ? (d(), v("button", {
            key: 1,
            class: z(["rm-chip-btn", { "is-on": W.value }]),
            onClick: f[3] || (f[3] = (h) => le("horizons", "past"))
          }, "Shipped", 2)) : b.value === "strata" ? (d(), v(A, { key: 2 }, [
            o("button", {
              class: z(["rm-chip-btn", { "is-on": fe.value }]),
              onClick: f[4] || (f[4] = (h) => le("strata", "informs"))
            }, "Informs", 2),
            o("button", {
              class: z(["rm-chip-btn", { "is-on": Z.value }]),
              onClick: f[5] || (f[5] = (h) => le("strata", "critical"))
            }, "Critical", 2)
          ], 64)) : (d(), v("button", {
            key: 3,
            class: z(["rm-chip-btn", { "is-on": x.value }]),
            onClick: f[6] || (f[6] = (h) => le("outcomes", "progress"))
          }, "Sort by progress", 2)),
          o("button", {
            class: "rm-icon-btn rm-more-btn",
            title: "View options",
            "aria-label": "View options",
            onClick: kt
          }, [
            F(s(ne), {
              icon: "tabler:dots",
              "aria-hidden": "true"
            })
          ]),
          f[14] || (f[14] = o("span", { class: "rm-vsep" }, null, -1)),
          a.value ? (d(), v("button", {
            key: 4,
            class: "rm-icon-btn",
            title: "Add",
            "aria-label": "Add",
            onClick: _t
          }, [
            F(s(ne), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            })
          ])) : B("", !0),
          a.value ? (d(), v("button", {
            key: 5,
            class: "rm-icon-btn",
            disabled: !u.value.can_undo,
            title: "Undo",
            "aria-label": "Undo",
            onClick: f[7] || (f[7] = (h) => he("undo"))
          }, [
            F(s(ne), {
              icon: "tabler:arrow-back-up",
              "aria-hidden": "true"
            })
          ], 8, Ks)) : B("", !0),
          a.value ? (d(), v("button", {
            key: 6,
            class: "rm-icon-btn",
            disabled: !u.value.can_redo,
            title: "Redo",
            "aria-label": "Redo",
            onClick: f[8] || (f[8] = (h) => he("redo"))
          }, [
            F(s(ne), {
              icon: "tabler:arrow-forward-up",
              "aria-hidden": "true"
            })
          ], 8, Fs)) : B("", !0),
          o("button", {
            class: z(["rm-icon-btn", { "is-on": w.value }]),
            title: "Toggle panel",
            "aria-label": "Toggle panel",
            onClick: f[9] || (f[9] = (h) => w.value = !w.value)
          }, [
            F(s(ne), {
              icon: "tabler:layout-sidebar-right",
              "aria-hidden": "true"
            })
          ], 2)
        ])) : B("", !0)
      ]),
      k.value ? (d(), v("div", zs, [
        o("span", null, D(k.value), 1),
        o("button", {
          class: "rm-icon-btn",
          title: "Dismiss",
          "aria-label": "Dismiss",
          onClick: f[10] || (f[10] = (h) => k.value = "")
        }, [
          F(s(ne), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ])
      ])) : B("", !0),
      o("div", Us, [
        o("main", Ys, [
          $.value ? (d(), v("p", Vs, "Loading the roadmap…")) : u.value && !ct.value ? (d(), de(zt, {
            key: 1,
            editable: a.value,
            starter: q,
            onAddLayer: Ue,
            onAddStarter: Et
          }, null, 8, ["editable"])) : u.value && b.value === "timeline" && X.value ? (d(), de(Wo, {
            key: 2,
            state: u.value,
            model: X.value,
            "selected-id": i.value,
            trace: r.value,
            editable: a.value,
            compact: !l.value,
            onSelect: ae,
            onPlace: Fe,
            onContext: ke
          }, null, 8, ["state", "model", "selected-id", "trace", "editable", "compact"])) : u.value && b.value === "horizons" ? (d(), de(an, {
            key: 3,
            columns: P.value,
            "period-kind": u.value.settings.period_kind,
            "selected-id": i.value,
            trace: r.value,
            editable: a.value,
            onSelect: ae,
            onSchedule: Dt,
            onContext: ke
          }, null, 8, ["columns", "period-kind", "selected-id", "trace", "editable"])) : u.value && b.value === "strata" ? (d(), de(xo, {
            key: 4,
            bands: at.value,
            edges: ut.value,
            "selected-id": i.value,
            trace: r.value,
            ranks: te.value,
            onSelect: ae,
            onContext: ke
          }, null, 8, ["bands", "edges", "selected-id", "trace", "ranks"])) : u.value ? (d(), de(vo, {
            key: 5,
            cards: dt.value,
            layers: u.value.layers,
            "period-kind": u.value.settings.period_kind,
            "selected-id": i.value,
            trace: r.value,
            onSelect: ae,
            onContext: ke
          }, null, 8, ["cards", "layers", "period-kind", "selected-id", "trace"])) : B("", !0)
        ]),
        l.value && w.value && u.value ? (d(), de(Ji, {
          key: 0,
          state: u.value,
          selection: g.value,
          trace: r.value,
          editable: a.value,
          suggestion: E.value,
          onPatch: $t,
          onRemove: De,
          onSelect: ae,
          onApplySuggestion: Mt,
          onDismissSuggestion: f[11] || (f[11] = (h) => E.value = null),
          onClose: f[12] || (f[12] = (h) => w.value = !1)
        }, null, 8, ["state", "selection", "trace", "editable", "suggestion"])) : B("", !0)
      ]),
      !l.value && u.value ? (d(), v("footer", qs, [
        o("span", null, D(u.value.counts.initiatives) + " initiatives across " + D(u.value.counts.layers) + " layers", 1),
        u.value.current_period ? (d(), v("span", Xs, D(s(Ce)(u.value.current_period, u.value.settings.period_kind)), 1)) : B("", !0)
      ])) : B("", !0),
      C.value ? (d(), de(Pt, {
        key: 2,
        x: C.value.x,
        y: C.value.y,
        items: C.value.items,
        onClose: ht
      }, null, 8, ["x", "y", "items"])) : B("", !0)
    ], 34));
  }
}), Qs = {
  rootComponent: Hs
};
export {
  Qs as mountConfig
};
//# sourceMappingURL=lazy-mount-DCgd5JZm.js.map
