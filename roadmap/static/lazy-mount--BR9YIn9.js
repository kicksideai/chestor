import { defineComponent as Z, ref as F, watch as pe, nextTick as ye, onMounted as Qe, onBeforeUnmount as _e, openBlock as l, createElementBlock as d, withModifiers as Y, createElementVNode as i, normalizeStyle as q, Fragment as S, renderList as N, normalizeClass as B, toDisplayString as I, createVNode as K, unref as z, createTextVNode as ie, createCommentVNode as P, withKeys as ve, computed as M, createBlock as oe } from "vue";
import { Icon as W } from "@iconify/vue";
import { u as Tt } from "./wc-runtime-soyJW63L.js";
import { api as ke, on as Nt } from "@wippy-fe/proxy";
const At = ["disabled", "onClick"], Lt = /* @__PURE__ */ Z({
  __name: "ContextMenu",
  props: {
    x: {},
    y: {},
    items: {}
  },
  emits: ["close"],
  setup(e, { emit: n }) {
    const t = e, o = F(null), s = F(null), r = F({ left: "0px", top: "0px", visibility: "hidden" });
    function y() {
      const p = o.value?.getBoundingClientRect(), b = s.value?.getBoundingClientRect();
      if (!p || !b) return;
      const g = Math.max(0, Math.min(t.x - p.left, p.width - b.width)), $ = Math.max(0, Math.min(t.y - p.top, p.height - b.height));
      r.value = { left: `${g}px`, top: `${$}px`, visibility: "visible" };
    }
    pe(() => [t.x, t.y], () => {
      ye(y);
    }), Qe(() => {
      ye(y), window.addEventListener("resize", y);
    }), _e(() => window.removeEventListener("resize", y));
    const f = n;
    function v(p) {
      p.action(), f("close");
    }
    return (p, b) => (l(), d("div", {
      ref_key: "layer",
      ref: o,
      class: "rm-ctx-overlay",
      onClick: b[2] || (b[2] = (g) => f("close")),
      onContextmenu: b[3] || (b[3] = Y((g) => f("close"), ["prevent"]))
    }, [
      i("div", {
        ref_key: "panel",
        ref: s,
        class: "rm-ctx",
        style: q(r.value),
        onClick: b[0] || (b[0] = Y(() => {
        }, ["stop"])),
        onContextmenu: b[1] || (b[1] = Y(() => {
        }, ["prevent", "stop"]))
      }, [
        (l(!0), d(S, null, N(e.items, (g, $) => (l(), d("button", {
          key: $,
          class: B(["rm-ctx-item", { "rm-ctx-danger": g.danger }]),
          disabled: g.disabled,
          onClick: (x) => v(g)
        }, I(g.label), 11, At))), 128))
      ], 36)
    ], 544));
  }
}), Ot = { class: "rm-empty" }, Pt = {
  key: 0,
  class: "rm-empty-actions"
}, Rt = {
  key: 1,
  class: "rm-empty-starter"
}, zt = {
  key: 2,
  class: "rm-empty-starter"
}, Ut = /* @__PURE__ */ Z({
  __name: "EmptyState",
  props: {
    editable: { type: Boolean },
    starter: {}
  },
  emits: ["add-layer", "add-starter"],
  setup(e, { emit: n }) {
    const t = n;
    return (o, s) => (l(), d("div", Ot, [
      K(z(W), {
        class: "rm-empty-icon",
        icon: "tabler:layout-rows",
        "aria-hidden": "true"
      }),
      s[3] || (s[3] = i("h2", null, "No layers yet", -1)),
      s[4] || (s[4] = i("p", null, " A roadmap is drawn in layers — the lanes of the timeline, the strata of the build order. Add the first one, or start from a set you can rename. ", -1)),
      e.editable ? (l(), d("div", Pt, [
        i("button", {
          class: "rm-btn rm-btn--primary",
          onClick: s[0] || (s[0] = (r) => t("add-layer"))
        }, [
          K(z(W), {
            icon: "tabler:plus",
            "aria-hidden": "true"
          }),
          s[2] || (s[2] = ie("Add a layer ", -1))
        ]),
        i("button", {
          class: "rm-btn",
          onClick: s[1] || (s[1] = (r) => t("add-starter"))
        }, [
          K(z(W), {
            icon: "tabler:stack-2",
            "aria-hidden": "true"
          }),
          ie("Add " + I(e.starter.length) + " starter layers ", 1)
        ])
      ])) : P("", !0),
      e.editable ? (l(), d("p", Rt, I(e.starter.join(" · ")), 1)) : (l(), d("p", zt, "Open this roadmap in full mode to add one."))
    ]));
  }
}), Kt = ["title", "aria-label"], Ae = /* @__PURE__ */ Z({
  __name: "ConfidenceMeter",
  props: {
    confidence: {}
  },
  setup(e) {
    return (n, t) => (l(), d("span", {
      class: B(["rm-conf", `rm-conf--${e.confidence}`]),
      title: `confidence: ${e.confidence}`,
      "aria-label": `confidence ${e.confidence}`
    }, [...t[0] || (t[0] = [
      i("i", null, null, -1),
      i("i", null, null, -1),
      i("i", null, null, -1)
    ])], 10, Kt));
  }
}), Bt = ["aria-label"], Yt = {
  key: 0,
  d: "M5 1a4 4 0 0 1 0 8z"
}, Vt = {
  key: 1,
  d: "M2.5 2.5 7.5 7.5"
}, me = /* @__PURE__ */ Z({
  __name: "StatusGlyph",
  props: {
    status: {},
    color: {},
    title: {}
  },
  setup(e) {
    return (n, t) => (l(), d("svg", {
      class: B(["rm-st", `rm-st--${e.status}`]),
      viewBox: "0 0 10 10",
      style: q({ "--rm-glyph": e.color || "currentColor" }),
      role: "img",
      "aria-label": e.title || e.status
    }, [
      i("title", null, I(e.title || e.status), 1),
      t[0] || (t[0] = i("circle", {
        cx: "5",
        cy: "5",
        r: "4"
      }, null, -1)),
      e.status === "active" ? (l(), d("path", Yt)) : P("", !0),
      e.status === "dropped" ? (l(), d("path", Vt)) : P("", !0)
    ], 14, Bt));
  }
}), Ft = /^(\d{4})-Q([1-4])$/, qt = /^(\d{4})-(0[1-9]|1[0-2])$/, Ze = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function et(e) {
  return e === "month" ? 12 : 4;
}
function Le(e, n) {
  const t = (n === "month" ? qt : Ft).exec(String(e || ""));
  return t ? { year: Number(t[1]), unit: Number(t[2]) } : null;
}
function J(e, n) {
  const t = Le(e, n);
  return t ? t.year * et(n) + (t.unit - 1) : null;
}
function he(e, n) {
  const t = et(n), o = Math.floor(e / t), s = e - o * t + 1;
  return n === "month" ? `${o}-${String(s).padStart(2, "0")}` : `${o}-Q${s}`;
}
function Xt(e, n, t) {
  const o = J(e, t);
  return o === null ? null : he(o + n, t);
}
function Ht(e, n, t) {
  const o = J(e, t), s = Math.max(1, Math.floor(n) || 0);
  if (o === null) return [];
  const r = [];
  for (let y = 0; y < s; y++) r.push(he(o + y, t));
  return r;
}
function we(e, n) {
  const t = Le(e, n);
  if (!t) return e || "—";
  const o = `’${String(t.year % 100).padStart(2, "0")}`;
  return n === "month" ? `${Ze[t.unit - 1]} ${o}` : `Q${t.unit} ${o}`;
}
function Se(e, n) {
  const t = Le(e, n);
  return t ? n === "month" ? `${Ze[t.unit - 1]} ${t.year}` : `Q${t.unit} ${t.year}` : e || "—";
}
function tt(e, n, t, o = 4) {
  const s = J(e, t);
  if (s === null) return [];
  const r = Math.max(1, Math.floor(n) || 0), y = [];
  for (let f = -o; f < r + o; f++) y.push(he(s + f, t));
  return y;
}
const Gt = { class: "rm-hz" }, jt = ["onDrop"], Wt = { class: "rm-hz-head" }, Jt = { class: "rm-hz-group" }, Qt = ["draggable", "onDragstart", "onClick", "onKeydown", "onContextmenu"], Zt = { class: "rm-card-title" }, en = { class: "rm-card-meta" }, tn = { class: "rm-lchip" }, nn = { class: "rm-size" }, on = {
  key: 0,
  class: "rm-card-period"
}, sn = {
  key: 0,
  class: "rm-hz-empty"
}, rn = /* @__PURE__ */ Z({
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
    const t = e, o = n;
    function s(v) {
      return t.trace.selected ? {
        "is-sel": v === t.trace.selected,
        "is-need": t.trace.needs.has(v),
        "is-unlock": t.trace.unlocks.has(v),
        "is-dim": !t.trace.chain.has(v)
      } : {};
    }
    function r(v, p) {
      t.editable && (v.dataTransfer?.setData("text/plain", p.id), v.dataTransfer && (v.dataTransfer.effectAllowed = "move"));
    }
    function y(v, p) {
      if (!t.editable) return;
      const b = v.dataTransfer?.getData("text/plain") || "";
      b && o("schedule", b, p);
    }
    function f(v) {
      return { "--rm-layer": v.color || "var(--rm-accent)" };
    }
    return (v, p) => (l(), d("div", Gt, [
      (l(!0), d(S, null, N(e.columns, (b) => (l(), d("section", {
        key: b.horizon,
        class: B(["rm-hz-col", { "is-droppable": e.editable }]),
        onDragover: p[0] || (p[0] = Y(() => {
        }, ["prevent"])),
        onDrop: Y((g) => y(g, b.horizon), ["prevent"])
      }, [
        i("header", Wt, [
          i("b", null, I(b.title), 1),
          i("span", null, I(b.hint), 1),
          i("em", null, I(b.count), 1)
        ]),
        (l(!0), d(S, null, N(b.groups, (g) => (l(), d(S, {
          key: g.layer.id
        }, [
          i("div", Jt, I(g.layer.title), 1),
          (l(!0), d(S, null, N(g.initiatives, ($) => (l(), d("article", {
            key: $.id,
            class: B(["rm-card", [s($.id), { "rm-card--low": $.confidence === "low" }]]),
            style: q(f(g.layer)),
            role: "button",
            tabindex: "0",
            draggable: e.editable,
            onDragstart: (x) => r(x, $),
            onClick: (x) => o("select", "initiative", $.id),
            onKeydown: [
              ve(Y((x) => o("select", "initiative", $.id), ["prevent"]), ["enter"]),
              ve(Y((x) => o("select", "initiative", $.id), ["prevent"]), ["space"])
            ],
            onContextmenu: Y((x) => o("context", x, "initiative", $.id), ["prevent"])
          }, [
            i("div", Zt, [
              K(me, {
                status: $.status,
                color: g.layer.color
              }, null, 8, ["status", "color"]),
              i("span", null, I($.title), 1)
            ]),
            i("div", en, [
              i("span", tn, [
                i("i", {
                  class: "rm-dot",
                  style: q({ "--rm-dot-color": g.layer.color || "var(--rm-accent)" })
                }, null, 4),
                ie(I(g.layer.title), 1)
              ]),
              i("span", nn, I($.size), 1),
              K(Ae, {
                confidence: $.confidence
              }, null, 8, ["confidence"]),
              $.start_period ? (l(), d("span", on, I(z(we)($.start_period, e.periodKind)), 1)) : P("", !0)
            ])
          ], 46, Qt))), 128))
        ], 64))), 128)),
        b.groups.length ? P("", !0) : (l(), d("p", sn, "Nothing here."))
      ], 42, jt))), 128))
    ]));
  }
}), ln = [
  { label: "Accent", value: "var(--p-primary-color)" },
  { label: "Muted", value: "var(--p-text-muted-color)" },
  { label: "Soft accent", value: "color-mix(in srgb, var(--p-primary-color) 45%, var(--p-text-color))" },
  { label: "Medium accent", value: "color-mix(in srgb, var(--p-primary-color) 70%, var(--p-text-color))" },
  { label: "Strong accent", value: "color-mix(in srgb, var(--p-primary-color) 85%, var(--p-text-color))" }
], nt = ["idea", "planned", "active", "done", "dropped"], an = ["low", "med", "high"], dn = ["S", "M", "L", "XL"], un = ["requires", "informs"], Te = ["timeline", "horizons", "strata", "outcomes"], V = {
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
}, cn = "chestor.roadmap:state", Fe = {
  period_kind: "quarter",
  origin: "",
  columns: 5,
  default_lens: "timeline",
  lens_state: {}
}, vn = { class: "rm-form" }, mn = { class: "rm-field" }, fn = ["value", "disabled"], pn = { class: "rm-field" }, yn = ["value", "disabled"], hn = { class: "rm-field-row" }, bn = { class: "rm-field" }, gn = ["value", "disabled"], kn = ["value"], $n = { class: "rm-field" }, _n = ["value", "disabled"], wn = ["value"], En = { class: "rm-field-row" }, Cn = { class: "rm-field" }, xn = ["value", "disabled"], In = ["value"], Dn = { class: "rm-field" }, Mn = ["value", "disabled"], Sn = ["value"], Tn = { class: "rm-field" }, Nn = ["value", "disabled"], An = ["value"], Ln = { class: "rm-field-row" }, On = { class: "rm-field" }, Pn = ["value", "disabled"], Rn = ["value"], zn = { class: "rm-field rm-field--narrow" }, Un = ["value", "disabled"], Kn = { class: "rm-field" }, Bn = { class: "rm-field-value" }, Yn = ["value", "disabled"], Vn = { class: "rm-field-row" }, Fn = { class: "rm-field" }, qn = ["value", "disabled"], Xn = { class: "rm-field" }, Hn = ["value", "disabled"], Gn = { class: "rm-chain" }, jn = {
  key: 0,
  class: "rm-chain-empty"
}, Wn = ["onClick"], Jn = {
  key: 1,
  class: "rm-chain-empty"
}, Qn = ["onClick"], Zn = /* @__PURE__ */ Z({
  __name: "InitiativeForm",
  props: {
    state: {},
    initiative: {},
    trace: {},
    editable: { type: Boolean }
  },
  emits: ["patch", "select"],
  setup(e, { emit: n }) {
    const t = e, o = n, s = M(() => t.state.settings.period_kind), r = M(() => tt(t.state.settings.origin, t.state.settings.columns, s.value)), y = M(() => t.state.layers), f = M(() => t.state.outcomes);
    function v(U) {
      return t.state.initiatives.find((h) => h.id === U)?.title || "Unavailable initiative";
    }
    const p = M(() => [...t.trace.needs]), b = M(() => [...t.trace.unlocks]);
    function g(U, h) {
      o("patch", { [h]: U.target.value });
    }
    function $(U, h) {
      o("patch", { [h]: U.target.value });
    }
    function x(U) {
      const h = Math.max(1, Math.round(Number(U.target.value) || 1));
      o("patch", { span: h });
    }
    function O(U) {
      const h = Math.min(1, Math.max(0, Number(U.target.value) / 100));
      o("patch", { progress: h });
    }
    function R(U) {
      const h = U.target.value;
      o("patch", { tags: h.split(",").map((w) => w.trim()).filter(Boolean) });
    }
    return (U, h) => (l(), d("div", vn, [
      i("label", mn, [
        h[9] || (h[9] = i("span", null, "Title", -1)),
        i("input", {
          class: "rm-input",
          type: "text",
          value: e.initiative.title,
          disabled: !e.editable,
          onChange: h[0] || (h[0] = (w) => g(w, "title"))
        }, null, 40, fn)
      ]),
      i("label", pn, [
        h[10] || (h[10] = i("span", null, "Description", -1)),
        i("textarea", {
          class: "rm-input rm-input--area",
          rows: "3",
          value: e.initiative.description,
          disabled: !e.editable,
          onChange: h[1] || (h[1] = (w) => g(w, "description"))
        }, null, 40, yn)
      ]),
      i("div", hn, [
        i("label", bn, [
          h[11] || (h[11] = i("span", null, "Layer", -1)),
          i("select", {
            class: "rm-input",
            value: e.initiative.layer_id,
            disabled: !e.editable,
            onChange: h[2] || (h[2] = (w) => $(w, "layer_id"))
          }, [
            (l(!0), d(S, null, N(y.value, (w) => (l(), d("option", {
              key: w.id,
              value: w.id
            }, I(w.title), 9, kn))), 128))
          ], 40, gn)
        ]),
        i("label", $n, [
          h[13] || (h[13] = i("span", null, "Outcome", -1)),
          i("select", {
            class: "rm-input",
            value: e.initiative.outcome_id,
            disabled: !e.editable,
            onChange: h[3] || (h[3] = (w) => $(w, "outcome_id"))
          }, [
            h[12] || (h[12] = i("option", { value: "" }, "— none —", -1)),
            (l(!0), d(S, null, N(f.value, (w) => (l(), d("option", {
              key: w.id,
              value: w.id
            }, I(w.title), 9, wn))), 128))
          ], 40, _n)
        ])
      ]),
      i("div", En, [
        i("label", Cn, [
          h[14] || (h[14] = i("span", null, "Status", -1)),
          i("select", {
            class: "rm-input",
            value: e.initiative.status,
            disabled: !e.editable,
            onChange: h[4] || (h[4] = (w) => $(w, "status"))
          }, [
            (l(!0), d(S, null, N(z(nt), (w) => (l(), d("option", {
              key: w,
              value: w
            }, I(w), 9, In))), 128))
          ], 40, xn)
        ]),
        i("label", Dn, [
          h[15] || (h[15] = i("span", null, "Size", -1)),
          i("select", {
            class: "rm-input",
            value: e.initiative.size,
            disabled: !e.editable,
            onChange: h[5] || (h[5] = (w) => $(w, "size"))
          }, [
            (l(!0), d(S, null, N(z(dn), (w) => (l(), d("option", {
              key: w,
              value: w
            }, I(w), 9, Sn))), 128))
          ], 40, Mn)
        ])
      ]),
      i("label", Tn, [
        i("span", null, [
          h[16] || (h[16] = ie("Confidence ", -1)),
          K(Ae, {
            confidence: e.initiative.confidence
          }, null, 8, ["confidence"])
        ]),
        i("select", {
          class: "rm-input",
          value: e.initiative.confidence,
          disabled: !e.editable,
          onChange: h[6] || (h[6] = (w) => $(w, "confidence"))
        }, [
          (l(!0), d(S, null, N(z(an), (w) => (l(), d("option", {
            key: w,
            value: w
          }, I(w), 9, An))), 128))
        ], 40, Nn)
      ]),
      i("div", Ln, [
        i("label", On, [
          h[18] || (h[18] = i("span", null, "Start", -1)),
          i("select", {
            class: "rm-input",
            value: e.initiative.start_period,
            disabled: !e.editable,
            onChange: h[7] || (h[7] = (w) => $(w, "start_period"))
          }, [
            h[17] || (h[17] = i("option", { value: "" }, "— unscheduled —", -1)),
            (l(!0), d(S, null, N(r.value, (w) => (l(), d("option", {
              key: w,
              value: w
            }, I(z(Se)(w, s.value)), 9, Rn))), 128))
          ], 40, Pn)
        ]),
        i("label", zn, [
          h[19] || (h[19] = i("span", null, "Span", -1)),
          i("input", {
            class: "rm-input",
            type: "number",
            min: "1",
            value: e.initiative.span,
            disabled: !e.editable,
            onChange: x
          }, null, 40, Un)
        ])
      ]),
      i("label", Kn, [
        i("span", null, [
          h[20] || (h[20] = ie("Progress ", -1)),
          i("em", Bn, I(Math.round((e.initiative.progress || 0) * 100)) + "%", 1)
        ]),
        i("input", {
          class: "rm-range",
          type: "range",
          min: "0",
          max: "100",
          step: "5",
          value: Math.round((e.initiative.progress || 0) * 100),
          disabled: !e.editable || e.initiative.status === "done",
          onChange: O
        }, null, 40, Yn)
      ]),
      i("div", Vn, [
        i("label", Fn, [
          h[21] || (h[21] = i("span", null, "Owner", -1)),
          i("input", {
            class: "rm-input",
            type: "text",
            value: e.initiative.owner,
            disabled: !e.editable,
            onChange: h[8] || (h[8] = (w) => g(w, "owner"))
          }, null, 40, qn)
        ]),
        i("label", Xn, [
          h[22] || (h[22] = i("span", null, "Tags", -1)),
          i("input", {
            class: "rm-input",
            type: "text",
            value: e.initiative.tags.join(", "),
            disabled: !e.editable,
            onChange: R
          }, null, 40, Hn)
        ])
      ]),
      i("section", Gn, [
        h[23] || (h[23] = i("h4", null, "Needs", -1)),
        p.value.length ? P("", !0) : (l(), d("p", jn, "Nothing — this can start on its own.")),
        (l(!0), d(S, null, N(p.value, (w) => (l(), d("button", {
          key: w,
          class: "rm-chain-row",
          onClick: (T) => o("select", "initiative", w)
        }, I(v(w)), 9, Wn))), 128)),
        h[24] || (h[24] = i("h4", null, "Unlocks", -1)),
        b.value.length ? P("", !0) : (l(), d("p", Jn, "Nothing depends on this yet.")),
        (l(!0), d(S, null, N(b.value, (w) => (l(), d("button", {
          key: w,
          class: "rm-chain-row",
          onClick: (T) => o("select", "initiative", w)
        }, I(v(w)), 9, Qn))), 128))
      ])
    ]));
  }
}), ei = { class: "rm-legend" }, ti = { key: 0 }, ni = /* @__PURE__ */ Z({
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
    return (t, o) => (l(), d("div", ei, [
      e.layers.length ? (l(), d("section", ti, [
        o[0] || (o[0] = i("h4", null, "Layers", -1)),
        (l(!0), d(S, null, N(e.layers, (s) => (l(), d("div", {
          key: s.id,
          class: "rm-legend-row"
        }, [
          i("i", {
            class: "rm-dot",
            style: q({ "--rm-dot-color": s.color || "var(--rm-accent)" })
          }, null, 4),
          i("span", null, I(s.title), 1)
        ]))), 128))
      ])) : P("", !0),
      i("section", null, [
        o[1] || (o[1] = i("h4", null, "Status", -1)),
        (l(!0), d(S, null, N(z(nt), (s) => (l(), d("div", {
          key: s,
          class: "rm-legend-row"
        }, [
          K(me, { status: s }, null, 8, ["status"]),
          i("span", null, I(n[s]), 1)
        ]))), 128)),
        o[2] || (o[2] = i("div", { class: "rm-legend-row" }, [
          i("i", { class: "rm-swatch rm-swatch--low" }),
          i("span", null, "Low confidence")
        ], -1))
      ]),
      o[3] || (o[3] = i("p", { class: "rm-legend-hint" }, "Select an initiative to trace what it needs and what it unlocks across every lens.", -1))
    ]));
  }
}), ii = { class: "rm-panel" }, oi = { class: "rm-panel-head" }, si = {
  key: 0,
  class: "rm-suggest"
}, ri = { class: "rm-suggest-actions" }, li = ["disabled"], ai = { class: "rm-panel-body" }, di = {
  key: 1,
  class: "rm-form"
}, ui = { class: "rm-field" }, ci = ["value", "disabled"], vi = { class: "rm-field" }, mi = ["value", "disabled"], fi = { class: "rm-field-row" }, pi = { class: "rm-field" }, yi = ["value", "disabled"], hi = ["value"], bi = { class: "rm-field rm-field--narrow" }, gi = ["value", "disabled"], ki = {
  key: 2,
  class: "rm-form"
}, $i = { class: "rm-field" }, _i = ["value", "disabled"], wi = { class: "rm-field" }, Ei = ["value", "disabled"], Ci = { class: "rm-field rm-field--narrow" }, xi = ["value", "disabled"], Ii = {
  key: 3,
  class: "rm-form"
}, Di = { class: "rm-field" }, Mi = ["value", "disabled"], Si = { class: "rm-field" }, Ti = ["value", "disabled"], Ni = { class: "rm-field-row" }, Ai = { class: "rm-field" }, Li = ["value", "disabled"], Oi = ["value"], Pi = { class: "rm-field" }, Ri = ["value", "disabled"], zi = ["value"], Ui = {
  key: 0,
  class: "rm-chain"
}, Ki = ["onClick"], Bi = {
  key: 4,
  class: "rm-form"
}, Yi = { class: "rm-dep" }, Vi = { class: "rm-field" }, Fi = ["value", "disabled"], qi = ["value"], Xi = { class: "rm-field" }, Hi = ["value", "disabled"], Gi = {
  key: 1,
  class: "rm-panel-foot"
}, ji = /* @__PURE__ */ Z({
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
    const t = e, o = n, s = M(() => t.state.settings.period_kind), r = M(() => tt(t.state.settings.origin, t.state.settings.columns, s.value)), y = M(() => t.selection?.kind === "initiative" && t.state.initiatives.find((T) => T.id === t.selection?.id) || null), f = M(() => t.selection?.kind === "layer" && t.state.layers.find((T) => T.id === t.selection?.id) || null), v = M(() => t.selection?.kind === "outcome" && t.state.outcomes.find((T) => T.id === t.selection?.id) || null), p = M(() => t.selection?.kind === "milestone" && t.state.milestones.find((T) => T.id === t.selection?.id) || null), b = M(() => t.selection?.kind === "dependency" && t.state.dependencies.find((T) => T.id === t.selection?.id) || null), g = {
      initiative: "Initiative",
      dependency: "Dependency",
      milestone: "Milestone",
      layer: "Layer",
      outcome: "Outcome"
    }, $ = M(() => t.selection ? g[t.selection.kind] : "Roadmap");
    function x(T) {
      return t.state.initiatives.find((m) => m.id === T)?.title || "Initiative outside this view";
    }
    function O(T) {
      t.selection && o("patch", t.selection.kind, t.selection.id, T);
    }
    function R(T, m) {
      O({ [m]: T.target.value });
    }
    function U(T, m) {
      O({ [m]: T.target.value });
    }
    function h(T) {
      O({ sort_order: Math.round(Number(T.target.value) || 0) });
    }
    const w = M(() => {
      const T = t.suggestion;
      return T ? `Move to ${T.horizon} by starting in ${Se(T.period, s.value)}.` : "";
    });
    return (T, m) => (l(), d("aside", ii, [
      i("header", oi, [
        i("h3", null, I($.value), 1),
        i("button", {
          class: "rm-icon-btn",
          title: "Close panel",
          "aria-label": "Close panel",
          onClick: m[0] || (m[0] = (_) => o("close"))
        }, [
          K(z(W), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ])
      ]),
      e.suggestion ? (l(), d("div", si, [
        i("p", null, I(w.value), 1),
        i("div", ri, [
          i("button", {
            class: "rm-btn rm-btn--primary rm-btn--mini",
            disabled: !e.editable,
            onClick: m[1] || (m[1] = (_) => o("apply-suggestion"))
          }, "Set start", 8, li),
          i("button", {
            class: "rm-btn rm-btn--mini",
            onClick: m[2] || (m[2] = (_) => o("dismiss-suggestion"))
          }, "Keep as is")
        ])
      ])) : P("", !0),
      i("div", ai, [
        y.value ? (l(), oe(Zn, {
          key: 0,
          state: e.state,
          initiative: y.value,
          trace: e.trace,
          editable: e.editable,
          onPatch: O,
          onSelect: m[3] || (m[3] = (_, ee) => o("select", _, ee))
        }, null, 8, ["state", "initiative", "trace", "editable"])) : f.value ? (l(), d("div", di, [
          i("label", ui, [
            m[18] || (m[18] = i("span", null, "Title", -1)),
            i("input", {
              class: "rm-input",
              type: "text",
              value: f.value.title,
              disabled: !e.editable,
              onChange: m[4] || (m[4] = (_) => R(_, "title"))
            }, null, 40, ci)
          ]),
          i("label", vi, [
            m[19] || (m[19] = i("span", null, "Description", -1)),
            i("input", {
              class: "rm-input",
              type: "text",
              value: f.value.description,
              disabled: !e.editable,
              onChange: m[5] || (m[5] = (_) => R(_, "description"))
            }, null, 40, mi)
          ]),
          i("div", fi, [
            i("label", pi, [
              m[20] || (m[20] = i("span", null, "Colour", -1)),
              i("select", {
                class: "rm-input",
                value: f.value.color || "var(--p-text-muted-color)",
                disabled: !e.editable,
                onChange: m[6] || (m[6] = (_) => U(_, "color"))
              }, [
                (l(!0), d(S, null, N(z(ln), (_) => (l(), d("option", {
                  key: _.value,
                  value: _.value
                }, I(_.label), 9, hi))), 128))
              ], 40, yi)
            ]),
            i("label", bi, [
              m[21] || (m[21] = i("span", null, "Order", -1)),
              i("input", {
                class: "rm-input",
                type: "number",
                value: f.value.sort_order,
                disabled: !e.editable,
                onChange: h
              }, null, 40, gi)
            ])
          ]),
          m[22] || (m[22] = i("p", { class: "rm-note" }, "Order runs bottom to top: the foundation is 0.", -1))
        ])) : v.value ? (l(), d("div", ki, [
          i("label", $i, [
            m[23] || (m[23] = i("span", null, "Title", -1)),
            i("input", {
              class: "rm-input",
              type: "text",
              value: v.value.title,
              disabled: !e.editable,
              onChange: m[7] || (m[7] = (_) => R(_, "title"))
            }, null, 40, _i)
          ]),
          i("label", wi, [
            m[24] || (m[24] = i("span", null, "Why it exists", -1)),
            i("textarea", {
              class: "rm-input rm-input--area",
              rows: "3",
              value: v.value.description,
              disabled: !e.editable,
              onChange: m[8] || (m[8] = (_) => R(_, "description"))
            }, null, 40, Ei)
          ]),
          i("label", Ci, [
            m[25] || (m[25] = i("span", null, "Order", -1)),
            i("input", {
              class: "rm-input",
              type: "number",
              value: v.value.sort_order,
              disabled: !e.editable,
              onChange: h
            }, null, 40, xi)
          ])
        ])) : p.value ? (l(), d("div", Ii, [
          i("label", Di, [
            m[26] || (m[26] = i("span", null, "Title", -1)),
            i("input", {
              class: "rm-input",
              type: "text",
              value: p.value.title,
              disabled: !e.editable,
              onChange: m[9] || (m[9] = (_) => R(_, "title"))
            }, null, 40, Mi)
          ]),
          i("label", Si, [
            m[27] || (m[27] = i("span", null, "Description", -1)),
            i("input", {
              class: "rm-input",
              type: "text",
              value: p.value.description,
              disabled: !e.editable,
              onChange: m[10] || (m[10] = (_) => R(_, "description"))
            }, null, 40, Ti)
          ]),
          i("div", Ni, [
            i("label", Ai, [
              m[28] || (m[28] = i("span", null, "Period", -1)),
              i("select", {
                class: "rm-input",
                value: p.value.period,
                disabled: !e.editable,
                onChange: m[11] || (m[11] = (_) => U(_, "period"))
              }, [
                (l(!0), d(S, null, N(r.value, (_) => (l(), d("option", {
                  key: _,
                  value: _
                }, I(z(Se)(_, s.value)), 9, Oi))), 128))
              ], 40, Li)
            ]),
            i("label", Pi, [
              m[30] || (m[30] = i("span", null, "Layer", -1)),
              i("select", {
                class: "rm-input",
                value: p.value.layer_id,
                disabled: !e.editable,
                onChange: m[12] || (m[12] = (_) => U(_, "layer_id"))
              }, [
                m[29] || (m[29] = i("option", { value: "" }, "— all layers —", -1)),
                (l(!0), d(S, null, N(e.state.layers, (_) => (l(), d("option", {
                  key: _.id,
                  value: _.id
                }, I(_.title), 9, zi))), 128))
              ], 40, Ri)
            ])
          ]),
          p.value.initiative_ids.length ? (l(), d("section", Ui, [
            m[31] || (m[31] = i("h4", null, "Marks", -1)),
            (l(!0), d(S, null, N(p.value.initiative_ids, (_) => (l(), d("button", {
              key: _,
              class: "rm-chain-row",
              onClick: (ee) => o("select", "initiative", _)
            }, I(x(_)), 9, Ki))), 128))
          ])) : P("", !0)
        ])) : b.value ? (l(), d("div", Bi, [
          i("div", Yi, [
            i("button", {
              class: "rm-chain-row",
              onClick: m[13] || (m[13] = (_) => o("select", "initiative", b.value.from_id))
            }, I(x(b.value.from_id)), 1),
            m[32] || (m[32] = i("span", { class: "rm-dep-arrow" }, "unlocks", -1)),
            i("button", {
              class: "rm-chain-row",
              onClick: m[14] || (m[14] = (_) => o("select", "initiative", b.value.to_id))
            }, I(x(b.value.to_id)), 1)
          ]),
          i("label", Vi, [
            m[33] || (m[33] = i("span", null, "Kind", -1)),
            i("select", {
              class: "rm-input",
              value: b.value.kind,
              disabled: !e.editable,
              onChange: m[15] || (m[15] = (_) => U(_, "kind"))
            }, [
              (l(!0), d(S, null, N(z(un), (_) => (l(), d("option", {
                key: _,
                value: _
              }, I(_), 9, qi))), 128))
            ], 40, Fi)
          ]),
          i("label", Xi, [
            m[34] || (m[34] = i("span", null, "Note", -1)),
            i("input", {
              class: "rm-input",
              type: "text",
              value: b.value.note,
              disabled: !e.editable,
              onChange: m[16] || (m[16] = (_) => R(_, "note"))
            }, null, 40, Hi)
          ]),
          m[35] || (m[35] = i("p", { class: "rm-note" }, "Only a requires edge sits on the critical path; informs is advisory.", -1))
        ])) : (l(), oe(ni, {
          key: 5,
          layers: e.state.layers
        }, null, 8, ["layers"]))
      ]),
      e.selection && e.editable ? (l(), d("footer", Gi, [
        i("button", {
          class: "rm-btn rm-btn--danger",
          onClick: m[17] || (m[17] = (_) => o("remove", e.selection.kind, e.selection.id))
        }, [
          K(z(W), {
            icon: "tabler:trash",
            "aria-hidden": "true"
          }),
          ie("Remove " + I($.value.toLowerCase()), 1)
        ])
      ])) : P("", !0)
    ]));
  }
});
function Wi(e) {
  return e.status === "done" ? 1 : e.status === "active" ? it(e.progress) : 0;
}
function it(e) {
  const n = Number(e);
  return Number.isFinite(n) ? Math.min(1, Math.max(0, n)) : 0;
}
function qe(e) {
  const n = e.filter((o) => o.status !== "dropped");
  return n.length ? n.reduce((o, s) => o + Wi(s), 0) / n.length : 0;
}
function Ji(e, n = {}) {
  const t = e.settings.period_kind, o = (f, v) => {
    const p = J(f.start_period, t), b = J(v.start_period, t);
    return p !== b ? (p ?? Number.MAX_SAFE_INTEGER) - (b ?? Number.MAX_SAFE_INTEGER) : f.sort_order - v.sort_order || f.title.localeCompare(v.title);
  }, s = e.outcomes.map((f) => {
    const v = e.initiatives.filter((p) => p.outcome_id === f.id).sort(o);
    return { outcome: f, initiatives: v, progress: qe(v) };
  });
  n.sortByProgress && s.sort((f, v) => v.progress - f.progress);
  const r = new Set(e.outcomes.map((f) => f.id)), y = e.initiatives.filter((f) => !f.outcome_id || !r.has(f.outcome_id)).sort(o);
  return y.length && s.push({ outcome: null, initiatives: y, progress: qe(y) }), s;
}
function Xe(e) {
  return Math.round(it(e) * 100);
}
const Qi = { class: "rm-oc" }, Zi = ["role", "tabindex", "onClick", "onKeydown", "onContextmenu"], eo = { class: "rm-obj-why" }, to = { class: "rm-meter" }, no = { class: "rm-meter-track" }, io = { class: "rm-meter-value" }, oo = { class: "rm-bets" }, so = ["onClick", "onKeydown", "onContextmenu"], ro = { class: "rm-bet-line" }, lo = { class: "rm-bet-title" }, ao = { class: "rm-bet-period" }, uo = {
  key: 0,
  class: "rm-bet rm-bet--empty"
}, co = /* @__PURE__ */ Z({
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
    const t = e, o = n;
    function s(y) {
      return t.layers.find((f) => f.id === y);
    }
    function r(y) {
      return t.trace.selected ? {
        "is-sel": y === t.trace.selected,
        "is-need": t.trace.needs.has(y),
        "is-unlock": t.trace.unlocks.has(y),
        "is-dim": !t.trace.chain.has(y)
      } : {};
    }
    return (y, f) => (l(), d("div", Qi, [
      (l(!0), d(S, null, N(e.cards, (v) => (l(), d("section", {
        key: v.outcome?.id || "unfiled",
        class: "rm-obj"
      }, [
        i("header", {
          class: B(["rm-obj-head", { "is-clickable": !!v.outcome }]),
          role: v.outcome ? "button" : void 0,
          tabindex: v.outcome ? 0 : void 0,
          onClick: (p) => v.outcome && o("select", "outcome", v.outcome.id),
          onKeydown: ve(Y((p) => v.outcome && o("select", "outcome", v.outcome.id), ["prevent"]), ["enter"]),
          onContextmenu: Y((p) => v.outcome && o("context", p, "outcome", v.outcome.id), ["prevent"])
        }, [
          i("h3", null, I(v.outcome ? v.outcome.title : "Unfiled bets"), 1),
          i("p", eo, I(v.outcome ? v.outcome.description : "Work that serves no stated outcome."), 1)
        ], 42, Zi),
        i("div", to, [
          i("span", no, [
            i("span", {
              class: "rm-meter-fill",
              style: q({ width: `${z(Xe)(v.progress)}%` })
            }, null, 4)
          ]),
          i("span", io, I(z(Xe)(v.progress)) + "%", 1)
        ]),
        i("ul", oo, [
          (l(!0), d(S, null, N(v.initiatives, (p) => (l(), d("li", {
            key: p.id,
            class: B(["rm-bet", r(p.id)]),
            style: q({ "--rm-layer": s(p.layer_id)?.color || "var(--rm-accent)" }),
            role: "button",
            tabindex: "0",
            onClick: (b) => o("select", "initiative", p.id),
            onKeydown: ve(Y((b) => o("select", "initiative", p.id), ["prevent"]), ["enter"]),
            onContextmenu: Y((b) => o("context", b, "initiative", p.id), ["prevent"])
          }, [
            K(me, {
              status: p.status,
              color: s(p.layer_id)?.color
            }, null, 8, ["status", "color"]),
            i("span", ro, [
              i("i", {
                class: "rm-dot",
                style: q({ "--rm-dot-color": s(p.layer_id)?.color || "var(--rm-accent)" })
              }, null, 4),
              i("span", lo, I(p.title), 1),
              K(Ae, {
                confidence: p.confidence
              }, null, 8, ["confidence"])
            ]),
            i("span", ao, I(p.start_period ? z(we)(p.start_period, e.periodKind) : "—"), 1)
          ], 46, so))), 128)),
          v.initiatives.length ? P("", !0) : (l(), d("li", uo, "No bets filed here yet."))
        ])
      ]))), 128))
    ]));
  }
});
function vo(e, n, t) {
  if (t === "vertical") {
    const v = e.x + e.width / 2, p = e.y, b = n.x + n.width / 2, g = n.y + n.height, $ = (p + g) / 2;
    return `M${H(v)},${H(p)} C${H(v)},${H($)} ${H(b)},${H($)} ${H(b)},${H(g)}`;
  }
  const o = e.x + e.width, s = e.y + e.height / 2, r = n.x, y = n.y + n.height / 2, f = Math.max(16, (r - o) / 2);
  return `M${H(o)},${H(s)} C${H(o + f)},${H(s)} ${H(r - f)},${H(y)} ${H(r)},${H(y)}`;
}
function H(e) {
  return Math.round(e * 100) / 100;
}
function ot(e, n, t) {
  const o = t.chain, s = t.selectedOnly || "", r = [];
  for (const y of e || []) {
    if (s && y.from_id !== s && y.to_id !== s) continue;
    const f = n.get(y.from_id), v = n.get(y.to_id);
    !f || !v || r.push({
      id: y.id,
      d: vo(f, v, t.orientation),
      kind: y.kind,
      hot: !!(o && o.has(y.from_id) && o.has(y.to_id))
    });
  }
  return r;
}
function mo(e, n = {}) {
  const t = e.settings.period_kind, o = [...e.layers].sort((r, y) => y.sort_order - r.sort_order || y.title.localeCompare(r.title)), s = n.rank;
  return o.map((r) => {
    const y = e.initiatives.filter((f) => f.layer_id === r.id && (n.includeDropped || f.status !== "dropped")).sort((f, v) => {
      if (s) {
        const g = (s.get(v.id) ?? 0) - (s.get(f.id) ?? 0);
        if (g) return g;
      }
      const p = J(f.start_period, t), b = J(v.start_period, t);
      return p !== b ? (p ?? Number.MAX_SAFE_INTEGER) - (b ?? Number.MAX_SAFE_INTEGER) : f.sort_order - v.sort_order || f.title.localeCompare(v.title);
    });
    return { layer: r, initiatives: y };
  });
}
function fo(e, n = {}) {
  return (e || []).filter((t) => t.kind === "requires" || n.includeInforms && t.kind === "informs");
}
function po(e, n, t) {
  return ot(e, n, { orientation: "vertical", chain: t });
}
const yo = {
  class: "rm-overlay",
  "aria-hidden": "true"
}, ho = ["d"], bo = { class: "rm-stratum-lab" }, go = { key: 0 }, ko = { class: "rm-stratum-pills" }, $o = ["data-initiative-id", "title", "onClick", "onContextmenu"], _o = {
  key: 0,
  class: "rm-pill-rank"
}, wo = {
  key: 0,
  class: "rm-stratum-empty"
}, Eo = /* @__PURE__ */ Z({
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
    const t = e, o = n, s = F(null), r = F(/* @__PURE__ */ new Map());
    function y() {
      const b = s.value;
      if (!b) {
        r.value = /* @__PURE__ */ new Map();
        return;
      }
      const g = b.getBoundingClientRect(), $ = /* @__PURE__ */ new Map();
      for (const x of Array.from(b.querySelectorAll("[data-initiative-id]"))) {
        const O = x.dataset.initiativeId || "";
        if (!O) continue;
        const R = x.getBoundingClientRect();
        $.set(O, { id: O, x: R.left - g.left, y: R.top - g.top, width: R.width, height: R.height });
      }
      r.value = $;
    }
    const f = M(() => po(t.edges, r.value, t.trace.chain));
    let v = null;
    pe(s, (b) => {
      v?.disconnect(), v = null, !(!b || typeof ResizeObserver > "u") && (v = new ResizeObserver(() => y()), v.observe(b));
    }, { immediate: !0 }), pe(() => t.bands, () => {
      ye(y);
    }, { immediate: !0 }), _e(() => {
      v?.disconnect(), v = null;
    });
    function p(b) {
      return t.trace.selected ? {
        "is-sel": b === t.trace.selected,
        "is-need": t.trace.needs.has(b),
        "is-unlock": t.trace.unlocks.has(b),
        "is-dim": !t.trace.chain.has(b)
      } : {};
    }
    return (b, g) => (l(), d("div", {
      class: "rm-strata",
      ref_key: "rootEl",
      ref: s
    }, [
      (l(), d("svg", yo, [
        (l(!0), d(S, null, N(f.value, ($) => (l(), d("path", {
          key: $.id,
          d: $.d,
          class: B([`rm-edge--${$.kind}`, { "is-hot": $.hot }])
        }, null, 10, ho))), 128))
      ])),
      (l(!0), d(S, null, N(e.bands, ($) => (l(), d("div", {
        key: $.layer.id,
        class: "rm-stratum"
      }, [
        i("div", bo, [
          i("i", {
            class: "rm-dot",
            style: q({ "--rm-dot-color": $.layer.color || "var(--rm-accent)" })
          }, null, 4),
          i("div", null, [
            ie(I($.layer.title) + " ", 1),
            $.layer.description ? (l(), d("small", go, I($.layer.description), 1)) : P("", !0)
          ])
        ]),
        i("div", ko, [
          (l(!0), d(S, null, N($.initiatives, (x) => (l(), d("button", {
            key: x.id,
            class: B(["rm-pill", [`rm-pill--${x.status}`, p(x.id), { "rm-pill--low": x.confidence === "low" }]]),
            style: q({ "--rm-layer": $.layer.color || "var(--rm-accent)" }),
            "data-initiative-id": x.id,
            title: e.ranks && e.ranks.get(x.id) ? `${x.title} — blocks ${e.ranks.get(x.id)}` : x.title,
            onClick: (O) => o("select", "initiative", x.id),
            onContextmenu: Y((O) => o("context", O, "initiative", x.id), ["prevent"])
          }, [
            K(me, {
              status: x.status
            }, null, 8, ["status"]),
            i("span", null, I(x.title), 1),
            e.ranks && e.ranks.get(x.id) ? (l(), d("em", _o, I(e.ranks.get(x.id)), 1)) : P("", !0)
          ], 46, $o))), 128)),
          $.initiatives.length ? P("", !0) : (l(), d("span", wo, "No work in this layer."))
        ])
      ]))), 128))
    ], 512));
  }
});
function st(e, n, t, o, s = 0.5) {
  const r = J(e, o);
  if (r === null || t <= 0) return null;
  const y = (r - n + s) / t;
  return y < 0 || y > 1 ? null : y;
}
function Co(e) {
  return typeof e != "number" || !Number.isFinite(e) ? 0.5 : Math.min(1, Math.max(0, e));
}
function xo(e, n) {
  const t = [], o = [];
  for (const s of e) {
    const r = J(s.start_period, n);
    if (r === null) {
      o.push(s);
      continue;
    }
    const y = Math.max(1, Math.round(s.span) || 1);
    t.push({ initiative: s, start: r, end: r + y - 1 });
  }
  return t.sort((s, r) => s.start - r.start || r.end - r.start - (s.end - s.start) || s.initiative.title.localeCompare(r.initiative.title)), { placed: t, unscheduled: o };
}
function Io(e) {
  const n = [];
  for (const t of e) {
    let o = n.find((s) => s.every((r) => t.start > r.end || t.end < r.start));
    o || (o = [], n.push(o)), o.push(t);
  }
  return n;
}
function Do(e, n, t, o) {
  const s = /* @__PURE__ */ new Map();
  for (const f of e || []) {
    if (n === null) continue;
    const v = s.get(f.period);
    if (v) {
      v.group.push(f);
      continue;
    }
    const p = st(f.period, n, t, o);
    p !== null && s.set(f.period, { left: p, group: [f] });
  }
  const r = [];
  let y = 1;
  for (const [f, { left: v, group: p }] of s)
    p.sort((b, g) => b.title.localeCompare(g.title) || b.id.localeCompare(g.id)), y = Math.max(y, p.length), p.forEach((b, g) => r.push({ milestone: b, period: f, row: g, left: v }));
  return { marks: r, rows: y };
}
function Mo(e, n = {}) {
  const t = e.settings.period_kind, o = J(e.settings.origin, t), s = Math.max(1, Math.floor(e.settings.columns) || 0), y = Ht(e.settings.origin, s, t).map((x, O) => ({
    key: x,
    label: we(x, t),
    index: (o ?? 0) + O,
    current: x === e.current_period
  })), f = o ?? 0, v = f + s - 1, p = e.initiatives.filter((x) => n.includeDropped || x.status !== "dropped"), b = e.layers.map((x) => {
    const O = p.filter((m) => m.layer_id === x.id), { placed: R, unscheduled: U } = xo(O, t), h = R.filter((m) => m.end >= f && m.start <= v), w = R.filter((m) => m.end < f || m.start > v).map((m) => m.initiative), T = Io(h).map((m) => m.map((_) => {
      const ee = Math.max(_.start, f), te = Math.min(_.end, v);
      return {
        initiative: _.initiative,
        colStart: ee - f + 1,
        span: te - ee + 1,
        clippedStart: _.start < f,
        clippedEnd: _.end > v
      };
    }));
    return { layer: x, rows: T, unscheduled: U, offscreen: w };
  }), g = Do(e.milestones, o, s, t), $ = o === null ? null : st(e.current_period, o, s, t, Co(e.current_position));
  return { columns: y, lanes: b, milestones: g.marks, milestoneRows: g.rows, todayPosition: $ };
}
function So(e, n, t, o) {
  return t ? ot(e, n, { orientation: "horizontal", selectedOnly: t, chain: o }) : [];
}
function To(e, n) {
  return !Number.isFinite(n) || n <= 0 ? 0 : Math.round(e / n);
}
function De(e) {
  const n = To(e.dx, e.columnWidth), t = Math.max(1, Math.round(e.span) || 1);
  if (e.mode === "resize") {
    const r = Math.max(1, e.windowEnd - e.startIndex + 1);
    return { startIndex: e.startIndex, span: Math.min(r, Math.max(1, t + n)) };
  }
  const o = Math.max(e.windowStart, e.windowEnd - t + 1);
  return { startIndex: Math.min(o, Math.max(e.windowStart, e.startIndex + n)), span: t };
}
function No(e, n) {
  if (!e.length) return null;
  for (const s of e) if (n >= s.top && n < s.bottom) return s.layerId;
  let t = e[0], o = 1 / 0;
  for (const s of e) {
    const r = n < s.top ? s.top - n : n - s.bottom;
    r < o && (o = r, t = s);
  }
  return t.layerId;
}
const Ao = { class: "rm-tl-head" }, Lo = ["title", "aria-label", "onClick", "onContextmenu"], Oo = { class: "rm-tl-lab" }, Po = { key: 0 }, Ro = { class: "rm-tl-rows" }, zo = ["data-initiative-id", "title", "onPointerdown", "onClick", "onKeydown", "onContextmenu"], Uo = { class: "rm-bar-title" }, Ko = { class: "rm-bar-size" }, Bo = ["aria-label", "onPointerdown"], Yo = {
  key: 0,
  class: "rm-tl-row rm-tl-row--empty"
}, Vo = {
  key: 0,
  class: "rm-tl-aside"
}, Fo = ["title", "onClick", "onContextmenu"], qo = ["title", "onClick"], Xo = {
  class: "rm-overlay",
  "aria-hidden": "true"
}, Ho = ["d"], Go = /* @__PURE__ */ Z({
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
    const t = e, o = n, s = F(null), r = /* @__PURE__ */ new Map(), y = F(/* @__PURE__ */ new Map()), f = M(() => t.state.settings.period_kind), v = M(() => J(t.state.settings.origin, f.value) ?? 0), p = M(() => Math.max(1, t.model.columns.length)), b = M(() => ({ "--rm-cols": String(p.value) })), g = F(null);
    let $ = 0;
    function x(E) {
      Date.now() < $ || o("select", "initiative", E);
    }
    function O(E, k) {
      k instanceof HTMLElement ? r.set(E, k) : r.delete(E);
    }
    function R() {
      const E = s.value;
      if (!E) {
        y.value = /* @__PURE__ */ new Map();
        return;
      }
      const k = E.getBoundingClientRect(), C = /* @__PURE__ */ new Map();
      for (const D of Array.from(E.querySelectorAll("[data-initiative-id]"))) {
        const X = D.dataset.initiativeId || "";
        if (!X) continue;
        const A = D.getBoundingClientRect();
        C.set(X, { id: X, x: A.left - k.left, y: A.top - k.top, width: A.width, height: A.height });
      }
      y.value = C;
    }
    const U = M(() => So(t.state.dependencies, y.value, t.selectedId, t.trace.chain));
    let h = null;
    pe(s, (E) => {
      h?.disconnect(), h = null, !(!E || typeof ResizeObserver > "u") && (h = new ResizeObserver(() => R()), h.observe(E));
    }, { immediate: !0 }), pe([() => t.model, () => t.selectedId], () => {
      ye(R);
    }, { immediate: !0, deep: !1 }), _e(() => {
      h?.disconnect(), h = null, ue(!1);
    });
    function w(E) {
      const k = g.value, D = {
        "--rm-layer": t.state.layers.find((G) => G.id === E.initiative.layer_id)?.color || "var(--rm-accent)",
        "--rm-progress": `${Math.round((E.initiative.progress || 0) * 100)}%`,
        gridColumn: `${E.colStart} / span ${E.span}`
      };
      if (!k || k.id !== E.initiative.id) return D;
      if (k.mode === "resize") {
        const G = De(T(k));
        return D.gridColumn = `${E.colStart} / span ${Math.max(1, Math.min(p.value - E.colStart + 1, G.span))}`, D;
      }
      const A = (De(T(k)).startIndex - k.startIndex) * k.columnWidth;
      return D.transform = `translate(${A}px, ${k.dy}px)`, D;
    }
    function T(E) {
      return {
        mode: E.mode,
        startIndex: E.startIndex,
        span: E.span,
        dx: E.dx,
        columnWidth: E.columnWidth,
        windowStart: v.value,
        windowEnd: v.value + p.value - 1
      };
    }
    function m() {
      const E = s.value;
      if (!E) return [];
      const k = E.getBoundingClientRect(), C = [];
      for (const D of t.state.layers) {
        const X = r.get(D.id);
        if (!X) continue;
        const A = X.getBoundingClientRect();
        C.push({ layerId: D.id, top: A.top - k.top, bottom: A.bottom - k.top });
      }
      return C;
    }
    function _() {
      const k = t.state.layers.map((C) => r.get(C.id)).find(Boolean)?.querySelector(".rm-tl-rows");
      return k ? k.clientWidth / p.value : 0;
    }
    function ee(E, k, C) {
      if (!t.editable || E.button !== 0) return;
      const D = J(k.initiative.start_period, f.value);
      D !== null && (E.preventDefault(), E.stopPropagation(), g.value = {
        id: k.initiative.id,
        mode: C,
        pointerId: E.pointerId,
        originX: E.clientX,
        originY: E.clientY,
        dx: 0,
        dy: 0,
        startIndex: D,
        span: Math.max(1, Math.round(k.initiative.span) || 1),
        layerId: k.initiative.layer_id,
        targetLayerId: k.initiative.layer_id,
        columnWidth: _(),
        bands: m(),
        moved: !1
      }, window.addEventListener("pointermove", te), window.addEventListener("pointerup", re), window.addEventListener("keydown", de, !0));
    }
    function te(E) {
      const k = g.value;
      if (!(!k || E.pointerId !== k.pointerId)) {
        if (k.dx = E.clientX - k.originX, k.dy = k.mode === "move" ? E.clientY - k.originY : 0, (Math.abs(k.dx) > 3 || Math.abs(k.dy) > 3) && (k.moved = !0), k.mode === "move") {
          const C = s.value, D = C ? E.clientY - C.getBoundingClientRect().top : 0;
          k.targetLayerId = No(k.bands, D) || k.layerId;
        }
        g.value = { ...k };
      }
    }
    function re(E) {
      const k = g.value;
      !k || E.pointerId !== k.pointerId || ue(k.moved);
    }
    function de(E) {
      E.key !== "Escape" || !g.value || (E.preventDefault(), E.stopPropagation(), ue(!1));
    }
    function ue(E) {
      const k = g.value;
      if (window.removeEventListener("pointermove", te), window.removeEventListener("pointerup", re), window.removeEventListener("keydown", de, !0), g.value = null, !k || !E) return;
      $ = Date.now() + 300;
      const C = De(T(k)), D = {};
      k.mode === "resize" ? C.span !== k.span && (D.span = C.span) : (C.startIndex !== k.startIndex && (D.startPeriod = he(C.startIndex, f.value)), k.targetLayerId !== k.layerId && (D.layerId = k.targetLayerId)), Object.keys(D).length && o("place", k.id, D);
    }
    function ce(E) {
      return t.trace.selected ? {
        "is-sel": E === t.trace.selected,
        "is-need": t.trace.needs.has(E),
        "is-unlock": t.trace.unlocks.has(E),
        "is-dim": !t.trace.chain.has(E)
      } : {};
    }
    function fe(E) {
      return t.state.layers.find((k) => k.id === E)?.color || "var(--rm-accent)";
    }
    return (E, k) => (l(), d("div", {
      class: B(["rm-tl", { "rm-tl--compact": e.compact, "rm-tl--dragging": !!g.value }]),
      style: q(b.value),
      ref_key: "gridEl",
      ref: s
    }, [
      i("div", Ao, [
        k[0] || (k[0] = i("div", { class: "rm-tl-head-lab" }, "Layer", -1)),
        (l(!0), d(S, null, N(e.model.columns, (C) => (l(), d("div", {
          key: C.key,
          class: B({ "is-current": C.current })
        }, I(C.label), 3))), 128))
      ]),
      i("div", {
        class: "rm-tl-ms",
        style: q({ "--rm-ms-rows": String(e.model.milestoneRows) })
      }, [
        k[2] || (k[2] = i("div", { class: "rm-tl-head-lab" }, "Milestones", -1)),
        (l(!0), d(S, null, N(e.model.milestones, (C) => (l(), d("button", {
          key: C.milestone.id,
          class: "rm-ms",
          style: q({ left: `calc(var(--rm-label) + (100% - var(--rm-label)) * ${C.left})`, "--rm-ms-row": String(C.row) }),
          title: C.milestone.title,
          "aria-label": `Milestone ${C.milestone.title}`,
          onClick: (D) => o("select", "milestone", C.milestone.id),
          onContextmenu: Y((D) => o("context", D, "milestone", C.milestone.id), ["prevent"])
        }, [
          k[1] || (k[1] = i("i", null, null, -1)),
          ie(I(C.milestone.title), 1)
        ], 44, Lo))), 128))
      ], 4),
      (l(!0), d(S, null, N(e.model.lanes, (C) => (l(), d("div", {
        key: C.layer.id,
        class: B(["rm-tl-lane", { "is-drop": g.value?.mode === "move" && g.value?.targetLayerId === C.layer.id }]),
        ref_for: !0,
        ref: (D) => O(C.layer.id, D)
      }, [
        i("div", Oo, [
          i("i", {
            class: "rm-dot",
            style: q({ "--rm-dot-color": C.layer.color || "var(--rm-accent)" })
          }, null, 4),
          i("div", null, [
            ie(I(C.layer.title) + " ", 1),
            C.layer.description ? (l(), d("small", Po, I(C.layer.description), 1)) : P("", !0)
          ])
        ]),
        i("div", Ro, [
          (l(!0), d(S, null, N(C.rows, (D, X) => (l(), d("div", {
            key: X,
            class: "rm-tl-row"
          }, [
            (l(!0), d(S, null, N(D, (A) => (l(), d("div", {
              key: A.initiative.id,
              class: B(["rm-bar", [
                `rm-bar--${A.initiative.status}`,
                ce(A.initiative.id),
                {
                  "rm-bar--low": A.initiative.confidence === "low",
                  "rm-bar--clip-start": A.clippedStart,
                  "rm-bar--clip-end": A.clippedEnd,
                  "is-dragging": g.value?.id === A.initiative.id
                }
              ]]),
              style: q(w(A)),
              "data-initiative-id": A.initiative.id,
              role: "button",
              tabindex: "0",
              title: A.initiative.title,
              onPointerdown: (G) => ee(G, A, "move"),
              onClick: (G) => x(A.initiative.id),
              onKeydown: [
                ve(Y((G) => x(A.initiative.id), ["prevent"]), ["enter"]),
                ve(Y((G) => x(A.initiative.id), ["prevent"]), ["space"])
              ],
              onContextmenu: Y((G) => o("context", G, "initiative", A.initiative.id), ["prevent"])
            }, [
              K(me, {
                status: A.initiative.status,
                title: A.initiative.status
              }, null, 8, ["status", "title"]),
              i("span", Uo, I(A.initiative.title), 1),
              i("span", Ko, I(A.initiative.size), 1),
              e.editable ? (l(), d("span", {
                key: 0,
                class: "rm-bar-grip",
                role: "separator",
                "aria-label": `Resize ${A.initiative.title}`,
                onPointerdown: Y((G) => ee(G, A, "resize"), ["stop"])
              }, null, 40, Bo)) : P("", !0)
            ], 46, zo))), 128))
          ]))), 128)),
          C.rows.length ? P("", !0) : (l(), d("div", Yo))
        ]),
        C.unscheduled.length || C.offscreen.length ? (l(), d("div", Vo, [
          (l(!0), d(S, null, N(C.unscheduled, (D) => (l(), d("button", {
            key: D.id,
            class: B(["rm-chip rm-chip--idea", ce(D.id)]),
            style: q({ "--rm-layer": fe(D.layer_id) }),
            title: `${D.title} — no start period`,
            onClick: (X) => o("select", "initiative", D.id),
            onContextmenu: Y((X) => o("context", X, "initiative", D.id), ["prevent"])
          }, [
            K(me, {
              status: D.status
            }, null, 8, ["status"]),
            ie(I(D.title), 1)
          ], 46, Fo))), 128)),
          (l(!0), d(S, null, N(C.offscreen, (D) => (l(), d("button", {
            key: D.id,
            class: B(["rm-chip rm-chip--offscreen", ce(D.id)]),
            style: q({ "--rm-layer": fe(D.layer_id) }),
            title: `${D.title} — ${D.start_period}, outside the visible window`,
            onClick: (X) => o("select", "initiative", D.id)
          }, I(D.title), 15, qo))), 128))
        ])) : P("", !0)
      ], 2))), 128)),
      e.model.todayPosition !== null ? (l(), d("div", {
        key: 0,
        class: "rm-today",
        style: q({ "--rm-today-pos": String(e.model.todayPosition) })
      }, null, 4)) : P("", !0),
      (l(), d("svg", Xo, [
        (l(!0), d(S, null, N(U.value, (C) => (l(), d("path", {
          key: C.id,
          d: C.d,
          class: B([`rm-edge--${C.kind}`, { "is-hot": C.hot }])
        }, null, 10, Ho))), 128))
      ]))
    ], 6));
  }
});
function $e(e, n) {
  const t = e, o = t?.response?.data?.error ?? t?.data?.error, s = typeof o == "string" && o ? o : typeof t?.message == "string" && t.message && !/status code|request failed/i.test(t.message) ? t.message : "";
  return s ? /nothing to undo/i.test(s) ? "Nothing to undo." : /nothing to redo/i.test(s) ? "Nothing to redo." : s : n;
}
class jo {
  constructor(n) {
    this.roadmapId = n;
  }
  base() {
    return `/api/v1/workspace/roadmaps/${this.roadmapId}`;
  }
  /** The full snapshot: settings, every collection, current period, history position. */
  async state() {
    try {
      const { data: n } = await ke.get(this.base());
      if (!n.success) throw new Error(n.error || "failed to load the roadmap");
      return n.roadmap;
    } catch (n) {
      throw new Error($e(n, "Couldn’t load the roadmap."));
    }
  }
  /** One validated batch; the whole batch fails or the whole batch lands. */
  async apply(n) {
    try {
      const { data: t } = await ke.post(`${this.base()}/apply`, { commands: n });
      if (!t.success) throw new Error(t.error || "apply failed");
      return t.roadmap;
    } catch (t) {
      throw new Error($e(t, "Couldn’t save the change."));
    }
  }
  async undo() {
    try {
      const { data: n } = await ke.post(`${this.base()}/undo`, {});
      if (!n.success) throw new Error(n.error || "undo failed");
      return n.roadmap;
    } catch (n) {
      throw new Error($e(n, "Nothing to undo."));
    }
  }
  async redo() {
    try {
      const { data: n } = await ke.post(`${this.base()}/redo`, {});
      if (!n.success) throw new Error(n.error || "redo failed");
      return n.roadmap;
    } catch (n) {
      throw new Error($e(n, "Nothing to redo."));
    }
  }
}
function se() {
  const e = globalThis.crypto;
  return e && typeof e.randomUUID == "function" ? e.randomUUID() : `id-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
function He(e) {
  const n = { id: e.id || se(), title: e.title };
  return e.description && (n.description = e.description), e.color && (n.color = e.color), e.icon && (n.icon = e.icon), e.sortOrder !== void 0 && (n.sort_order = e.sortOrder), { type: V.LAYER_ADDED, body: n };
}
function Wo(e, n) {
  return { type: V.LAYER_UPDATED, body: { id: e, ...n } };
}
function Jo(e) {
  return { type: V.LAYER_REMOVED, body: { id: e } };
}
function Qo(e) {
  const n = { id: e.id || se(), title: e.title };
  return e.description && (n.description = e.description), e.sortOrder !== void 0 && (n.sort_order = e.sortOrder), { type: V.OUTCOME_ADDED, body: n };
}
function Zo(e, n) {
  return { type: V.OUTCOME_UPDATED, body: { id: e, ...n } };
}
function es(e) {
  return { type: V.OUTCOME_REMOVED, body: { id: e } };
}
function ts(e) {
  const n = { id: e.id || se(), title: e.title, layer_id: e.layerId };
  return e.description && (n.description = e.description), e.outcomeId && (n.outcome_id = e.outcomeId), e.status && (n.status = e.status), e.confidence && (n.confidence = e.confidence), e.size && (n.size = e.size), e.startPeriod && (n.start_period = e.startPeriod), e.span !== void 0 && (n.span = e.span), e.progress !== void 0 && (n.progress = e.progress), e.owner && (n.owner = e.owner), e.tags && (n.tags = e.tags), e.properties && (n.properties = e.properties), e.sortOrder !== void 0 && (n.sort_order = e.sortOrder), { type: V.INITIATIVE_ADDED, body: n };
}
function ns(e, n) {
  return { type: V.INITIATIVE_UPDATED, body: { id: e, ...n } };
}
function is(e, n) {
  const t = { id: e };
  return n.startPeriod !== void 0 && (t.start_period = n.startPeriod), n.span !== void 0 && (t.span = Math.max(1, Math.round(n.span))), n.layerId !== void 0 && (t.layer_id = n.layerId), { type: V.INITIATIVE_UPDATED, body: t };
}
function os(e) {
  return { type: V.INITIATIVE_REMOVED, body: { id: e } };
}
function Ge(e) {
  const n = { id: e.id || se(), from_id: e.fromId, to_id: e.toId };
  return e.kind && (n.kind = e.kind), e.note && (n.note = e.note), { type: V.DEPENDENCY_ADDED, body: n };
}
function ss(e, n) {
  return { type: V.DEPENDENCY_UPDATED, body: { id: e, ...n } };
}
function je(e) {
  return { type: V.DEPENDENCY_REMOVED, body: { id: e } };
}
function rs(e) {
  const n = { id: e.id || se(), title: e.title, period: e.period };
  return e.description && (n.description = e.description), e.layerId && (n.layer_id = e.layerId), e.initiativeIds && (n.initiative_ids = e.initiativeIds), { type: V.MILESTONE_ADDED, body: n };
}
function We(e, n) {
  return { type: V.MILESTONE_UPDATED, body: { id: e, ...n } };
}
function ls(e) {
  return { type: V.MILESTONE_REMOVED, body: { id: e } };
}
function Me(e) {
  return { type: V.SETTINGS_UPDATED, body: { settings: { ...e } } };
}
function as(e, n) {
  return { type: V.LENS_STATE_SET, body: { lens: e, state: n } };
}
const rt = 2;
function ds(e, n, t) {
  if (e.status === "done" || e.status === "dropped") return "past";
  const o = J(e.start_period, t), s = J(n, t);
  return o === null || s === null || o > s + rt ? "later" : o <= s ? "now" : "next";
}
const Je = [
  { horizon: "now", title: "Now", hint: "in flight or next up" },
  { horizon: "next", title: "Next", hint: "after current work lands" },
  { horizon: "later", title: "Later", hint: "directionally right, not scheduled" }
];
function us(e, n = {}) {
  const t = e.settings.period_kind;
  return (n.includePast ? [...Je, { horizon: "past", title: "Shipped", hint: "done or dropped" }] : Je).map((s) => {
    const r = e.initiatives.filter((f) => ds(f, e.current_period, t) === s.horizon), y = [];
    for (const f of e.layers) {
      const v = r.filter((p) => p.layer_id === f.id);
      v.length && y.push({ layer: f, initiatives: v });
    }
    return { ...s, groups: y, count: r.length };
  });
}
function cs(e, n, t) {
  const o = J(n, t);
  return o === null ? null : e === "now" ? o : e === "next" ? o + 1 : e === "later" ? o + rt + 1 : null;
}
function vs(e, n) {
  return `kickside.thread.${e}.projection.${n}`;
}
function ms(e) {
  return `kickside.thread.${e}`;
}
const fs = [250, 750, 1500, 3e3];
function ps(e, n, t) {
  const o = t.delays ?? fs, s = t.setTimer ?? setTimeout, r = t.clearTimer ?? ((x) => clearTimeout(x));
  let y = !0, f = 0, v = null;
  function p() {
    v !== null && (r(v), v = null);
  }
  function b() {
    f += 1, p(), t.refresh();
  }
  function g() {
    const x = ++f, O = t.fingerprint();
    p();
    const R = async (U) => {
      await t.refresh(), !(!y || x !== f) && t.fingerprint() === O && (U >= o.length || (v = s(() => {
        v = null, R(U + 1);
      }, o[U])));
    };
    R(0);
  }
  const $ = [];
  try {
    $.push(t.subscribe(vs(e, n), b)), $.push(t.subscribe(ms(e), g));
  } catch (x) {
    y = !1, p();
    for (const O of $)
      try {
        O();
      } catch {
      }
    throw x;
  }
  return () => {
    y = !1, f += 1, p();
    const x = [];
    for (const O of $)
      try {
        O();
      } catch (R) {
        x.push(R);
      }
    if (x.length) throw new AggregateError(x, "Couldn’t close live updates.");
  };
}
const ys = ["start_period", "span", "layer_id"];
function hs(e, n, t) {
  for (const o of n) {
    if (o.type !== V.INITIATIVE_UPDATED) continue;
    const s = String(o.body.id || "");
    if (!s) continue;
    const r = {};
    for (const y of ys)
      if (o.body[y] !== void 0) {
        if (y === "span") {
          const f = Number(o.body.span);
          Number.isFinite(f) && (r.span = f);
          continue;
        }
        r[y] = String(o.body[y]);
      }
    Object.keys(r).length && e.set(s, { revision: t, placement: r });
  }
}
function bs(e, n) {
  for (const [t, o] of e)
    o.revision === n && e.delete(t);
}
function gs(e, n) {
  return (n.start_period === void 0 || e.start_period === n.start_period) && (n.span === void 0 || e.span === n.span) && (n.layer_id === void 0 || e.layer_id === n.layer_id);
}
function ks(e, n, t) {
  if (!n.size) return e;
  const o = new Set((e.initiatives || []).map((r) => r.id));
  for (const r of [...n.keys()]) o.has(r) || n.delete(r);
  if (!n.size) return e;
  const s = (e.initiatives || []).map((r) => {
    const y = n.get(r.id);
    return y ? t && gs(r, y.placement) ? (n.delete(r.id), r) : { ...r, ...y.placement } : r;
  });
  return { ...e, initiatives: s };
}
const $s = /* @__PURE__ */ new Set(["INPUT", "TEXTAREA", "SELECT"]);
function Oe(e) {
  const n = e?.tagName;
  return typeof n == "string" && $s.has(n.toUpperCase());
}
function _s(e) {
  if (Oe(e.target)) return null;
  const n = !!(e.ctrlKey || e.metaKey);
  return n && (e.key === "z" || e.key === "Z") ? e.shiftKey ? "redo" : "undo" : n && (e.key === "y" || e.key === "Y") ? "redo" : e.key === "Delete" || e.key === "Backspace" ? "delete" : e.key === "Escape" ? "escape" : null;
}
function ws(e) {
  if (Oe(e.target) || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return null;
  const n = Number(e.key);
  return !Number.isInteger(n) || n < 1 || n > Te.length ? null : Te[n - 1];
}
function Es(e, n = "requires") {
  const t = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
  for (const s of e || []) {
    if (n === "requires" && s.kind !== "requires" || !s.from_id || !s.to_id) continue;
    const r = t.get(s.to_id) || [];
    r.push(s.from_id), t.set(s.to_id, r);
    const y = o.get(s.from_id) || [];
    y.push(s.to_id), o.set(s.from_id, y);
  }
  return { needs: t, unlocks: o };
}
function Ne(e, n, t) {
  const o = /* @__PURE__ */ new Set(), s = [...n.get(e) || []];
  for (; s.length; ) {
    const r = s.shift();
    r === e || o.has(r) || (o.add(r), t && s.push(...n.get(r) || []));
  }
  return o;
}
const Cs = { selected: "", needs: /* @__PURE__ */ new Set(), unlocks: /* @__PURE__ */ new Set(), chain: /* @__PURE__ */ new Set() };
function xs(e, n, t = !1) {
  if (!e) return Cs;
  const o = Ne(e, n.needs, t), s = Ne(e, n.unlocks, t), r = /* @__PURE__ */ new Set([e, ...o, ...s]);
  return { selected: e, needs: o, unlocks: s, chain: r };
}
function Is(e, n) {
  return Ne(e, n.unlocks, !0).size;
}
function Ds(e, n) {
  return e.map((t) => ({ id: t, score: Is(t, n) })).sort((t, o) => o.score - t.score || t.id.localeCompare(o.id));
}
const Ms = { class: "rm-top" }, Ss = { class: "rm-brand" }, Ts = {
  key: 0,
  class: "rm-lenses",
  "aria-label": "Lens"
}, Ns = ["aria-pressed", "title", "aria-label", "onClick"], As = {
  key: 1,
  class: "rm-tools"
}, Ls = { class: "rm-window" }, Os = ["value"], Ps = ["value"], Rs = ["disabled"], zs = ["disabled"], Us = {
  key: 0,
  class: "rm-error",
  role: "status"
}, Ks = { class: "rm-body" }, Bs = { class: "rm-stage" }, Ys = {
  key: 0,
  class: "rm-status"
}, Vs = {
  key: 1,
  class: "rm-foot"
}, Fs = { key: 0 }, qs = /* @__PURE__ */ Z({
  __name: "RoadmapApp",
  setup(e) {
    const n = Tt(), t = M(() => n.value?.entryId || ""), o = M(() => (n.value?.mode || "preview") === "full"), s = M(() => o.value && !n.value?.readOnly), r = F(null), y = F(!0), f = F(""), v = F("timeline"), p = F(null), b = F(!0), g = F(null), $ = F(null), x = F(null), O = F({}), R = /* @__PURE__ */ new Map();
    let U = 0, h = 0, w = !1, T = Promise.resolve();
    const m = M(() => new jo(t.value)), _ = ["var(--p-text-muted-color)", "var(--p-primary-color)", "color-mix(in srgb, var(--p-primary-color) 70%, var(--p-text-color))", "color-mix(in srgb, var(--p-primary-color) 55%, var(--p-text-color))", "color-mix(in srgb, var(--p-primary-color) 85%, var(--p-text-color))"], ee = ["Platform", "Product", "Cloud", "Services", "Monetization"];
    function te(a, u) {
      return O.value[a]?.[u] === !0;
    }
    function re(a, u) {
      const c = { ...O.value[a] || {}, [u]: !te(a, u) };
      O.value = { ...O.value, [a]: c };
    }
    const de = M(() => te("timeline", "dropped")), ue = M(() => te("horizons", "past")), ce = M(() => te("strata", "informs")), fe = M(() => te("strata", "critical")), E = M(() => te("outcomes", "progress")), k = M(() => Es(r.value?.dependencies || [])), C = M(() => p.value?.kind === "initiative" ? p.value.id : null), D = M(() => xs(C.value, k.value, v.value === "strata")), X = M(() => r.value ? Mo(r.value, { includeDropped: de.value }) : null), A = M(() => r.value ? us(r.value, { includePast: ue.value }) : []), G = M(() => {
      if (!(!r.value || !fe.value))
        return new Map(Ds(r.value.initiatives.map((a) => a.id), k.value).map((a) => [a.id, a.score]));
    }), lt = M(() => r.value ? mo(r.value, { includeDropped: de.value, rank: G.value }) : []), at = M(() => fo(r.value?.dependencies || [], { includeInforms: ce.value })), dt = M(() => r.value ? Ji(r.value, { sortByProgress: E.value }) : []), ut = M(() => (r.value?.layers.length || 0) > 0), ct = M(() => {
      const a = X.value;
      return !a || !a.columns.length ? "" : `${a.columns[0].label} – ${a.columns[a.columns.length - 1].label}`;
    }), vt = {
      timeline: "tabler:timeline",
      horizons: "tabler:layout-columns",
      strata: "tabler:stack-2",
      outcomes: "tabler:target-arrow"
    };
    function Ee(a, u = !1) {
      const c = ks(a, R, u), L = c.settings || Fe;
      r.value = {
        entry_id: c.entry_id || t.value,
        thread_id: c.thread_id || "",
        settings: {
          period_kind: L.period_kind || "quarter",
          origin: L.origin || "",
          columns: Math.max(1, Number(L.columns) || Fe.columns),
          default_lens: L.default_lens || "timeline",
          lens_state: L.lens_state || {}
        },
        current_period: c.current_period || "",
        current_position: typeof c.current_position == "number" ? c.current_position : void 0,
        layers: c.layers || [],
        outcomes: c.outcomes || [],
        initiatives: c.initiatives || [],
        dependencies: c.dependencies || [],
        milestones: c.milestones || [],
        counts: c.counts || { layers: 0, outcomes: 0, initiatives: 0, dependencies: 0, milestones: 0 },
        can_undo: c.can_undo === !0,
        can_redo: c.can_redo === !0
      }, w || (w = !0, O.value = r.value.settings.lens_state, v.value = o.value ? r.value.settings.default_lens : "timeline"), p.value && !mt(p.value) && (p.value = null);
    }
    function mt(a) {
      const u = r.value;
      return u ? {
        initiative: u.initiatives,
        dependency: u.dependencies,
        milestone: u.milestones,
        layer: u.layers,
        outcome: u.outcomes
      }[a.kind].some((L) => L.id === a.id) : !1;
    }
    async function Ce(a = !1) {
      if (!t.value) {
        f.value = "entry id required", y.value = !1;
        return;
      }
      const u = ++h;
      try {
        const c = await m.value.state();
        if (u !== h) return;
        Ee(c, a), f.value = "";
      } catch (c) {
        if (u !== h) return;
        f.value = c instanceof Error ? c.message : "Couldn’t load the roadmap.";
      } finally {
        u === h && (y.value = !1);
      }
    }
    function Pe(a) {
      const u = T.then(a);
      return T = u.catch((c) => {
        f.value = c instanceof Error ? c.message : "Couldn’t save the change.";
      }), u;
    }
    async function ft(a, u = {}) {
      try {
        Ee(await m.value.apply(a)), f.value = "";
      } catch (c) {
        u.moveRevision !== void 0 && (bs(R, u.moveRevision), await Ce()), f.value = c instanceof Error ? c.message : "Couldn’t save the change.";
      }
    }
    function Q(a, u = {}) {
      return !s.value || !a.length ? Promise.resolve() : Pe(() => ft(a, u));
    }
    async function pt(a) {
      const u = r.value;
      if (u && !(a === "undo" && !u.can_undo) && !(a === "redo" && !u.can_redo))
        try {
          R.clear(), Ee(a === "undo" ? await m.value.undo() : await m.value.redo()), f.value = "";
        } catch (c) {
          f.value = c instanceof Error ? c.message : `Couldn’t ${a}.`;
        }
    }
    function be(a) {
      return s.value ? Pe(() => pt(a)) : Promise.resolve();
    }
    function ne(a, u) {
      const c = p.value;
      p.value = c && c.kind === a && c.id === u ? null : { kind: a, id: u }, p.value && (b.value = !0), $.value = null;
    }
    function Re(a) {
      v.value = a;
    }
    const ze = M(() => r.value?.settings.default_lens === v.value);
    function yt() {
      ze.value || Q([Me({ default_lens: v.value })]);
    }
    function ht() {
      Q([as(v.value, O.value[v.value] || {})]);
    }
    async function bt() {
      g.value = null, await ye(), x.value?.focus();
    }
    function gt(a) {
      g.value = {
        x: a.clientX,
        y: a.clientY,
        items: [
          { label: "Set as default lens", action: yt, disabled: ze.value },
          { label: "Remember view", action: ht }
        ]
      };
    }
    function kt(a, u, c) {
      Q([{
        initiative: ns,
        dependency: ss,
        milestone: We,
        layer: Wo,
        outcome: Zo
      }[a](u, c)]);
    }
    function $t(a, u) {
      const c = r.value;
      if (!c) return [];
      if (a !== "initiative")
        return [{
          dependency: je,
          milestone: ls,
          layer: Jo,
          outcome: es
        }[a](u)];
      const L = [];
      for (const j of c.dependencies)
        (j.from_id === u || j.to_id === u) && L.push(je(j.id));
      for (const j of c.milestones)
        j.initiative_ids.includes(u) && L.push(We(j.id, { initiative_ids: j.initiative_ids.filter((ae) => ae !== u) }));
      return L.push(os(u)), L;
    }
    function xe(a, u) {
      const c = $t(a, u);
      c.length && (p.value?.id === u && (p.value = null), Q(c));
    }
    function Ue(a, u) {
      const c = is(a, u), L = ++U;
      hs(R, [c], L), Q([c], { moveRevision: L });
    }
    function Ke(a) {
      const u = r.value;
      if (!u || !u.layers.length) return;
      const c = se(), L = a || (C.value ? u.initiatives.find((j) => j.id === C.value)?.layer_id : "") || u.layers[0].id;
      Q([ts({ id: c, title: "New initiative", layerId: L, startPeriod: u.current_period, status: "idea" })]), ne("initiative", c);
    }
    function Be() {
      const a = r.value;
      if (!a) return;
      const u = se(), c = a.layers.reduce((L, j) => Math.max(L, j.sort_order), -1) + 1;
      Q([He({ id: u, title: "New layer", color: _[c % _.length], sortOrder: c })]), ne("layer", u);
    }
    function _t() {
      const a = ee.map((u, c) => He({ title: u, color: _[c % _.length], sortOrder: c }));
      Q(a);
    }
    function wt() {
      const a = r.value;
      if (!a) return;
      const u = se();
      Q([Qo({ id: u, title: "New outcome", sortOrder: a.outcomes.length })]), ne("outcome", u);
    }
    function Et() {
      const a = r.value;
      if (!a || !a.current_period) return;
      const u = se();
      Q([rs({ id: u, title: "New milestone", period: a.current_period })]), ne("milestone", u);
    }
    function Ye(a) {
      const u = r.value;
      if (!u) return;
      const c = Xt(u.settings.origin, a, u.settings.period_kind);
      c && Q([Me({ origin: c })]);
    }
    function Ct(a) {
      const u = Math.max(1, Math.round(Number(a.target.value) || 0));
      Q([Me({ columns: u })]);
    }
    function xt(a, u) {
      const c = r.value;
      if (!c) return;
      const L = cs(u, c.current_period, c.settings.period_kind);
      L !== null && (ne("initiative", a), $.value = { id: a, horizon: u, period: he(L, c.settings.period_kind) });
    }
    function It() {
      const a = $.value;
      a && ($.value = null, Ue(a.id, { startPeriod: a.period }));
    }
    function ge(a, u, c) {
      if (!s.value) return;
      const L = [{ label: "Open in panel", action: () => ne(u, c) }];
      if (u === "initiative") {
        const j = r.value, ae = C.value;
        ae && ae !== c && (L.push({ label: `Make “${Ve(ae)}” need this`, action: () => void Q([Ge({ fromId: c, toId: ae })]) }), L.push({ label: `Make this need “${Ve(ae)}”`, action: () => void Q([Ge({ fromId: ae, toId: c })]) })), j && L.push({ label: "Add initiative in this layer", action: () => Ke(j.initiatives.find((St) => St.id === c)?.layer_id) });
      }
      L.push({ label: `Remove ${u}`, action: () => xe(u, c), danger: !0 }), g.value = { x: a.clientX, y: a.clientY, items: L };
    }
    function Ve(a) {
      return r.value?.initiatives.find((u) => u.id === a)?.title || a;
    }
    function Dt(a) {
      g.value = {
        x: a.clientX,
        y: a.clientY,
        items: [
          { label: "Initiative", action: () => Ke() },
          { label: "Layer", action: () => Be() },
          { label: "Outcome", action: () => wt() },
          { label: "Milestone", action: () => Et() }
        ]
      };
    }
    function le(a) {
      a.preventDefault(), a.stopPropagation();
    }
    function Mt(a) {
      if (!o.value) return;
      if (Oe(a.target)) {
        if (a.key === "Escape") {
          const L = a.target;
          typeof L.blur == "function" && L.blur(), le(a);
        }
        return;
      }
      const u = ws({ key: a.key, ctrlKey: a.ctrlKey, metaKey: a.metaKey, shiftKey: a.shiftKey, altKey: a.altKey, target: a.target });
      if (u) {
        le(a), Re(u);
        return;
      }
      const c = _s({ key: a.key, ctrlKey: a.ctrlKey, metaKey: a.metaKey, shiftKey: a.shiftKey, target: a.target });
      !s.value && ["undo", "redo", "delete"].includes(c || "") || (c === "undo" ? (le(a), be("undo")) : c === "redo" ? (le(a), be("redo")) : c === "delete" ? p.value && (le(a), xe(p.value.kind, p.value.id)) : c === "escape" && (g.value ? (le(a), g.value = null) : $.value ? (le(a), $.value = null) : p.value && (le(a), p.value = null)));
    }
    let Ie = [];
    return Qe(async () => {
      await Ce();
      const a = r.value?.thread_id;
      if (a)
        try {
          Ie.push(ps(a, cn, {
            subscribe: Nt,
            refresh: () => Ce(!0),
            fingerprint: () => r.value ? JSON.stringify(r.value) : ""
          }));
        } catch {
          f.value = "Live updates are unavailable. Reload to read the latest roadmap.";
        }
    }), _e(() => {
      const a = [];
      for (const u of Ie)
        try {
          u();
        } catch (c) {
          a.push(c);
        }
      if (Ie = [], a.length) throw new AggregateError(a, "Couldn’t close live updates.");
    }), (a, u) => (l(), d("div", {
      ref_key: "rootEl",
      ref: x,
      class: B(["rm", { "rm--preview": !o.value }]),
      tabindex: "0",
      onKeydown: Mt
    }, [
      i("header", Ms, [
        i("span", Ss, [
          K(z(W), {
            icon: "tabler:map-2",
            "aria-hidden": "true"
          }),
          u[13] || (u[13] = i("span", null, "Roadmap", -1))
        ]),
        o.value ? (l(), d("nav", Ts, [
          (l(!0), d(S, null, N(z(Te), (c) => (l(), d("button", {
            key: c,
            class: B(["rm-lens-btn", { "is-active": v.value === c }]),
            "aria-pressed": v.value === c,
            title: `${c[0].toUpperCase() + c.slice(1)} lens`,
            "aria-label": `${c[0].toUpperCase() + c.slice(1)} lens`,
            onClick: (L) => Re(c)
          }, [
            K(z(W), {
              icon: vt[c],
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            i("span", null, I(c[0].toUpperCase() + c.slice(1)), 1)
          ], 10, Ns))), 128))
        ])) : P("", !0),
        u[15] || (u[15] = i("span", { class: "rm-spacer" }, null, -1)),
        o.value && r.value ? (l(), d("div", As, [
          v.value === "timeline" ? (l(), d(S, { key: 0 }, [
            i("button", {
              class: "rm-icon-btn",
              title: "Earlier window",
              "aria-label": "Earlier window",
              onClick: u[0] || (u[0] = (c) => Ye(-1))
            }, [
              K(z(W), {
                icon: "tabler:chevron-left",
                "aria-hidden": "true"
              })
            ]),
            i("span", Ls, I(ct.value), 1),
            i("button", {
              class: "rm-icon-btn",
              title: "Later window",
              "aria-label": "Later window",
              onClick: u[1] || (u[1] = (c) => Ye(1))
            }, [
              K(z(W), {
                icon: "tabler:chevron-right",
                "aria-hidden": "true"
              })
            ]),
            i("select", {
              class: "rm-select",
              value: r.value.settings.columns,
              title: "Visible periods",
              "aria-label": "Visible periods",
              onChange: Ct
            }, [
              (l(), d(S, null, N([3, 4, 5, 6, 8, 12], (c) => i("option", {
                key: c,
                value: c
              }, I(c) + " cols", 9, Ps)), 64))
            ], 40, Os),
            i("button", {
              class: B(["rm-chip-btn", { "is-on": de.value }]),
              onClick: u[2] || (u[2] = (c) => re("timeline", "dropped"))
            }, "Dropped", 2)
          ], 64)) : v.value === "horizons" ? (l(), d("button", {
            key: 1,
            class: B(["rm-chip-btn", { "is-on": ue.value }]),
            onClick: u[3] || (u[3] = (c) => re("horizons", "past"))
          }, "Shipped", 2)) : v.value === "strata" ? (l(), d(S, { key: 2 }, [
            i("button", {
              class: B(["rm-chip-btn", { "is-on": ce.value }]),
              onClick: u[4] || (u[4] = (c) => re("strata", "informs"))
            }, "Informs", 2),
            i("button", {
              class: B(["rm-chip-btn", { "is-on": fe.value }]),
              onClick: u[5] || (u[5] = (c) => re("strata", "critical"))
            }, "Critical", 2)
          ], 64)) : (l(), d("button", {
            key: 3,
            class: B(["rm-chip-btn", { "is-on": E.value }]),
            onClick: u[6] || (u[6] = (c) => re("outcomes", "progress"))
          }, "Sort by progress", 2)),
          i("button", {
            class: "rm-icon-btn rm-more-btn",
            title: "View options",
            "aria-label": "View options",
            onClick: gt
          }, [
            K(z(W), {
              icon: "tabler:dots",
              "aria-hidden": "true"
            })
          ]),
          u[14] || (u[14] = i("span", { class: "rm-vsep" }, null, -1)),
          s.value ? (l(), d("button", {
            key: 4,
            class: "rm-icon-btn",
            title: "Add",
            "aria-label": "Add",
            onClick: Dt
          }, [
            K(z(W), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            })
          ])) : P("", !0),
          s.value ? (l(), d("button", {
            key: 5,
            class: "rm-icon-btn",
            disabled: !r.value.can_undo,
            title: "Undo",
            "aria-label": "Undo",
            onClick: u[7] || (u[7] = (c) => be("undo"))
          }, [
            K(z(W), {
              icon: "tabler:arrow-back-up",
              "aria-hidden": "true"
            })
          ], 8, Rs)) : P("", !0),
          s.value ? (l(), d("button", {
            key: 6,
            class: "rm-icon-btn",
            disabled: !r.value.can_redo,
            title: "Redo",
            "aria-label": "Redo",
            onClick: u[8] || (u[8] = (c) => be("redo"))
          }, [
            K(z(W), {
              icon: "tabler:arrow-forward-up",
              "aria-hidden": "true"
            })
          ], 8, zs)) : P("", !0),
          i("button", {
            class: B(["rm-icon-btn", { "is-on": b.value }]),
            title: "Toggle panel",
            "aria-label": "Toggle panel",
            onClick: u[9] || (u[9] = (c) => b.value = !b.value)
          }, [
            K(z(W), {
              icon: "tabler:layout-sidebar-right",
              "aria-hidden": "true"
            })
          ], 2)
        ])) : P("", !0)
      ]),
      f.value ? (l(), d("div", Us, [
        i("span", null, I(f.value), 1),
        i("button", {
          class: "rm-icon-btn",
          title: "Dismiss",
          "aria-label": "Dismiss",
          onClick: u[10] || (u[10] = (c) => f.value = "")
        }, [
          K(z(W), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ])
      ])) : P("", !0),
      i("div", Ks, [
        i("main", Bs, [
          y.value ? (l(), d("p", Ys, "Loading the roadmap…")) : r.value && !ut.value ? (l(), oe(Ut, {
            key: 1,
            editable: s.value,
            starter: ee,
            onAddLayer: Be,
            onAddStarter: _t
          }, null, 8, ["editable"])) : r.value && v.value === "timeline" && X.value ? (l(), oe(Go, {
            key: 2,
            state: r.value,
            model: X.value,
            "selected-id": C.value,
            trace: D.value,
            editable: s.value,
            compact: !o.value,
            onSelect: ne,
            onPlace: Ue,
            onContext: ge
          }, null, 8, ["state", "model", "selected-id", "trace", "editable", "compact"])) : r.value && v.value === "horizons" ? (l(), oe(rn, {
            key: 3,
            columns: A.value,
            "period-kind": r.value.settings.period_kind,
            "selected-id": C.value,
            trace: D.value,
            editable: s.value,
            onSelect: ne,
            onSchedule: xt,
            onContext: ge
          }, null, 8, ["columns", "period-kind", "selected-id", "trace", "editable"])) : r.value && v.value === "strata" ? (l(), oe(Eo, {
            key: 4,
            bands: lt.value,
            edges: at.value,
            "selected-id": C.value,
            trace: D.value,
            ranks: G.value,
            onSelect: ne,
            onContext: ge
          }, null, 8, ["bands", "edges", "selected-id", "trace", "ranks"])) : r.value ? (l(), oe(co, {
            key: 5,
            cards: dt.value,
            layers: r.value.layers,
            "period-kind": r.value.settings.period_kind,
            "selected-id": C.value,
            trace: D.value,
            onSelect: ne,
            onContext: ge
          }, null, 8, ["cards", "layers", "period-kind", "selected-id", "trace"])) : P("", !0)
        ]),
        o.value && b.value && r.value ? (l(), oe(ji, {
          key: 0,
          state: r.value,
          selection: p.value,
          trace: D.value,
          editable: s.value,
          suggestion: $.value,
          onPatch: kt,
          onRemove: xe,
          onSelect: ne,
          onApplySuggestion: It,
          onDismissSuggestion: u[11] || (u[11] = (c) => $.value = null),
          onClose: u[12] || (u[12] = (c) => b.value = !1)
        }, null, 8, ["state", "selection", "trace", "editable", "suggestion"])) : P("", !0)
      ]),
      !o.value && r.value ? (l(), d("footer", Vs, [
        i("span", null, I(r.value.counts.initiatives) + " initiatives across " + I(r.value.counts.layers) + " layers", 1),
        r.value.current_period ? (l(), d("span", Fs, I(z(we)(r.value.current_period, r.value.settings.period_kind)), 1)) : P("", !0)
      ])) : P("", !0),
      g.value ? (l(), oe(Lt, {
        key: 2,
        x: g.value.x,
        y: g.value.y,
        items: g.value.items,
        onClose: bt
      }, null, 8, ["x", "y", "items"])) : P("", !0)
    ], 34));
  }
}), Ws = {
  rootComponent: qs
};
export {
  Ws as mountConfig
};
//# sourceMappingURL=lazy-mount--BR9YIn9.js.map
