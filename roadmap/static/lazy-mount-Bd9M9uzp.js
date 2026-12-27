import { defineComponent as te, ref as F, watch as pe, nextTick as ye, onMounted as Qe, onBeforeUnmount as $e, openBlock as l, createElementBlock as u, withModifiers as K, createElementVNode as i, normalizeStyle as X, Fragment as A, renderList as L, normalizeClass as Y, toDisplayString as I, createVNode as B, unref as z, createTextVNode as oe, createCommentVNode as R, withKeys as H, computed as S, createBlock as se } from "vue";
import { Icon as J } from "@iconify/vue";
import { u as Tt } from "./wc-runtime-soyJW63L.js";
import { api as ke, on as Nt } from "@wippy-fe/proxy";
const At = ["disabled", "onClick"], Lt = /* @__PURE__ */ te({
  __name: "ContextMenu",
  props: {
    x: {},
    y: {},
    items: {}
  },
  emits: ["close"],
  setup(e, { emit: n }) {
    const t = e, o = F(null), r = F(null), s = F({ left: "0px", top: "0px", visibility: "hidden" });
    function y() {
      const p = o.value?.getBoundingClientRect(), g = r.value?.getBoundingClientRect();
      if (!p || !g) return;
      const k = Math.max(0, Math.min(t.x - p.left, p.width - g.width)), _ = Math.max(0, Math.min(t.y - p.top, p.height - g.height));
      s.value = { left: `${k}px`, top: `${_}px`, visibility: "visible" };
    }
    pe(() => [t.x, t.y], () => {
      ye(y);
    }), Qe(() => {
      ye(y), window.addEventListener("resize", y);
    }), $e(() => window.removeEventListener("resize", y));
    const m = n;
    function v(p) {
      p.action(), m("close");
    }
    return (p, g) => (l(), u("div", {
      ref_key: "layer",
      ref: o,
      class: "rm-ctx-overlay",
      onClick: g[2] || (g[2] = (k) => m("close")),
      onContextmenu: g[3] || (g[3] = K((k) => m("close"), ["prevent"]))
    }, [
      i("div", {
        ref_key: "panel",
        ref: r,
        class: "rm-ctx",
        style: X(s.value),
        onClick: g[0] || (g[0] = K(() => {
        }, ["stop"])),
        onContextmenu: g[1] || (g[1] = K(() => {
        }, ["prevent", "stop"]))
      }, [
        (l(!0), u(A, null, L(e.items, (k, _) => (l(), u("button", {
          key: _,
          class: Y(["rm-ctx-item", { "rm-ctx-danger": k.danger }]),
          disabled: k.disabled,
          onClick: (C) => v(k)
        }, I(k.label), 11, At))), 128))
      ], 36)
    ], 544));
  }
}), Ot = { class: "rm-empty" }, Pt = {
  key: 0,
  class: "rm-empty-actions"
}, Rt = {
  key: 1,
  class: "rm-empty-starter"
}, Kt = {
  key: 2,
  class: "rm-empty-starter"
}, zt = /* @__PURE__ */ te({
  __name: "EmptyState",
  props: {
    editable: { type: Boolean },
    starter: {}
  },
  emits: ["add-layer", "add-starter"],
  setup(e, { emit: n }) {
    const t = n;
    return (o, r) => (l(), u("div", Ot, [
      B(z(J), {
        class: "rm-empty-icon",
        icon: "tabler:layout-rows",
        "aria-hidden": "true"
      }),
      r[3] || (r[3] = i("h2", null, "No layers yet", -1)),
      r[4] || (r[4] = i("p", null, " A roadmap is drawn in layers — the lanes of the timeline, the strata of the build order. Add the first one, or start from a set you can rename. ", -1)),
      e.editable ? (l(), u("div", Pt, [
        i("button", {
          class: "rm-btn rm-btn--primary",
          onClick: r[0] || (r[0] = (s) => t("add-layer"))
        }, [
          B(z(J), {
            icon: "tabler:plus",
            "aria-hidden": "true"
          }),
          r[2] || (r[2] = oe("Add a layer ", -1))
        ]),
        i("button", {
          class: "rm-btn",
          onClick: r[1] || (r[1] = (s) => t("add-starter"))
        }, [
          B(z(J), {
            icon: "tabler:stack-2",
            "aria-hidden": "true"
          }),
          oe("Add " + I(e.starter.length) + " starter layers ", 1)
        ])
      ])) : R("", !0),
      e.editable ? (l(), u("p", Rt, I(e.starter.join(" · ")), 1)) : (l(), u("p", Kt, "Open this roadmap in full mode to add one."))
    ]));
  }
}), Ut = ["title", "aria-label"], Ae = /* @__PURE__ */ te({
  __name: "ConfidenceMeter",
  props: {
    confidence: {}
  },
  setup(e) {
    return (n, t) => (l(), u("span", {
      class: Y(["rm-conf", `rm-conf--${e.confidence}`]),
      title: `confidence: ${e.confidence}`,
      "aria-label": `confidence ${e.confidence}`
    }, [...t[0] || (t[0] = [
      i("i", null, null, -1),
      i("i", null, null, -1),
      i("i", null, null, -1)
    ])], 10, Ut));
  }
}), Bt = ["aria-label"], Yt = {
  key: 0,
  d: "M5 1a4 4 0 0 1 0 8z"
}, Vt = {
  key: 1,
  d: "M2.5 2.5 7.5 7.5"
}, me = /* @__PURE__ */ te({
  __name: "StatusGlyph",
  props: {
    status: {},
    color: {},
    title: {}
  },
  setup(e) {
    return (n, t) => (l(), u("svg", {
      class: Y(["rm-st", `rm-st--${e.status}`]),
      viewBox: "0 0 10 10",
      style: X({ "--rm-glyph": e.color || "currentColor" }),
      role: "img",
      "aria-label": e.title || e.status
    }, [
      i("title", null, I(e.title || e.status), 1),
      t[0] || (t[0] = i("circle", {
        cx: "5",
        cy: "5",
        r: "4"
      }, null, -1)),
      e.status === "active" ? (l(), u("path", Yt)) : R("", !0),
      e.status === "dropped" ? (l(), u("path", Vt)) : R("", !0)
    ], 14, Bt));
  }
}), qt = /^(\d{4})-Q([1-4])$/, Ft = /^(\d{4})-(0[1-9]|1[0-2])$/, Ze = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function et(e) {
  return e === "month" ? 12 : 4;
}
function Le(e, n) {
  const t = (n === "month" ? Ft : qt).exec(String(e || ""));
  return t ? { year: Number(t[1]), unit: Number(t[2]) } : null;
}
function Q(e, n) {
  const t = Le(e, n);
  return t ? t.year * et(n) + (t.unit - 1) : null;
}
function he(e, n) {
  const t = et(n), o = Math.floor(e / t), r = e - o * t + 1;
  return n === "month" ? `${o}-${String(r).padStart(2, "0")}` : `${o}-Q${r}`;
}
function Xt(e, n, t) {
  const o = Q(e, t);
  return o === null ? null : he(o + n, t);
}
function Ht(e, n, t) {
  const o = Q(e, t), r = Math.max(1, Math.floor(n) || 0);
  if (o === null) return [];
  const s = [];
  for (let y = 0; y < r; y++) s.push(he(o + y, t));
  return s;
}
function _e(e, n) {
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
  const r = Q(e, t);
  if (r === null) return [];
  const s = Math.max(1, Math.floor(n) || 0), y = [];
  for (let m = -o; m < s + o; m++) y.push(he(r + m, t));
  return y;
}
const jt = { class: "rm-hz" }, Gt = ["onDrop"], Wt = { class: "rm-hz-head" }, Jt = { class: "rm-hz-group" }, Qt = ["draggable", "onDragstart", "onClick", "onKeydown", "onContextmenu"], Zt = { class: "rm-card-title" }, en = { class: "rm-card-meta" }, tn = { class: "rm-lchip" }, nn = { class: "rm-size" }, on = {
  key: 0,
  class: "rm-card-period"
}, sn = {
  key: 0,
  class: "rm-hz-empty"
}, rn = /* @__PURE__ */ te({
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
    function r(v) {
      return t.trace.selected ? {
        "is-sel": v === t.trace.selected,
        "is-need": t.trace.needs.has(v),
        "is-unlock": t.trace.unlocks.has(v),
        "is-dim": !t.trace.chain.has(v)
      } : {};
    }
    function s(v, p) {
      t.editable && (v.dataTransfer?.setData("text/plain", p.id), v.dataTransfer && (v.dataTransfer.effectAllowed = "move"));
    }
    function y(v, p) {
      if (!t.editable) return;
      const g = v.dataTransfer?.getData("text/plain") || "";
      g && o("schedule", g, p);
    }
    function m(v) {
      return { "--rm-layer": v.color || "var(--rm-accent)" };
    }
    return (v, p) => (l(), u("div", jt, [
      (l(!0), u(A, null, L(e.columns, (g) => (l(), u("section", {
        key: g.horizon,
        class: Y(["rm-hz-col", { "is-droppable": e.editable }]),
        onDragover: p[0] || (p[0] = K(() => {
        }, ["prevent"])),
        onDrop: K((k) => y(k, g.horizon), ["prevent"])
      }, [
        i("header", Wt, [
          i("b", null, I(g.title), 1),
          i("span", null, I(g.hint), 1),
          i("em", null, I(g.count), 1)
        ]),
        (l(!0), u(A, null, L(g.groups, (k) => (l(), u(A, {
          key: k.layer.id
        }, [
          i("div", Jt, I(k.layer.title), 1),
          (l(!0), u(A, null, L(k.initiatives, (_) => (l(), u("article", {
            key: _.id,
            class: Y(["rm-card", [r(_.id), { "rm-card--low": _.confidence === "low" }]]),
            style: X(m(k.layer)),
            role: "button",
            tabindex: "0",
            draggable: e.editable,
            onDragstart: (C) => s(C, _),
            onClick: (C) => o("select", "initiative", _.id),
            onKeydown: [
              H(K((C) => o("select", "initiative", _.id), ["prevent"]), ["enter"]),
              H(K((C) => o("select", "initiative", _.id), ["prevent"]), ["space"])
            ],
            onContextmenu: K((C) => o("context", C, "initiative", _.id), ["prevent"])
          }, [
            i("div", Zt, [
              B(me, {
                status: _.status,
                color: k.layer.color
              }, null, 8, ["status", "color"]),
              i("span", null, I(_.title), 1)
            ]),
            i("div", en, [
              i("span", tn, [
                i("i", {
                  class: "rm-dot",
                  style: X({ "--rm-dot-color": k.layer.color || "var(--rm-accent)" })
                }, null, 4),
                oe(I(k.layer.title), 1)
              ]),
              i("span", nn, I(_.size), 1),
              B(Ae, {
                confidence: _.confidence
              }, null, 8, ["confidence"]),
              _.start_period ? (l(), u("span", on, I(z(_e)(_.start_period, e.periodKind)), 1)) : R("", !0)
            ])
          ], 46, Qt))), 128))
        ], 64))), 128)),
        g.groups.length ? R("", !0) : (l(), u("p", sn, "Nothing here."))
      ], 42, Gt))), 128))
    ]));
  }
}), ln = [
  { label: "Accent", value: "var(--p-primary-color)" },
  { label: "Muted", value: "var(--p-text-muted-color)" },
  { label: "Soft accent", value: "color-mix(in srgb, var(--p-primary-color) 45%, var(--p-text-color))" },
  { label: "Medium accent", value: "color-mix(in srgb, var(--p-primary-color) 70%, var(--p-text-color))" },
  { label: "Strong accent", value: "color-mix(in srgb, var(--p-primary-color) 85%, var(--p-text-color))" }
], nt = ["idea", "planned", "active", "done", "dropped"], an = ["low", "med", "high"], dn = ["S", "M", "L", "XL"], un = ["requires", "informs"], Te = ["timeline", "horizons", "strata", "outcomes"], q = {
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
}, cn = "chestor.roadmap:state", qe = {
  period_kind: "quarter",
  origin: "",
  columns: 5,
  default_lens: "timeline",
  lens_state: {}
}, vn = { class: "rm-form" }, mn = { class: "rm-field" }, fn = ["value", "disabled"], pn = { class: "rm-field" }, yn = ["value", "disabled"], hn = { class: "rm-field-row" }, bn = { class: "rm-field" }, gn = ["value", "disabled"], kn = ["value"], wn = { class: "rm-field" }, $n = ["value", "disabled"], _n = ["value"], En = { class: "rm-field-row" }, Cn = { class: "rm-field" }, xn = ["value", "disabled"], In = ["value"], Dn = { class: "rm-field" }, Mn = ["value", "disabled"], Sn = ["value"], Tn = { class: "rm-field" }, Nn = ["value", "disabled"], An = ["value"], Ln = { class: "rm-field-row" }, On = { class: "rm-field" }, Pn = ["value", "disabled"], Rn = ["value"], Kn = { class: "rm-field rm-field--narrow" }, zn = ["value", "disabled", "onKeydown"], Un = { class: "rm-field" }, Bn = { class: "rm-field-value" }, Yn = ["value", "disabled"], Vn = { class: "rm-field-row" }, qn = { class: "rm-field" }, Fn = ["value", "disabled"], Xn = { class: "rm-field" }, Hn = ["value", "disabled", "onKeydown"], jn = { class: "rm-chain" }, Gn = {
  key: 0,
  class: "rm-chain-empty"
}, Wn = ["onClick"], Jn = {
  key: 1,
  class: "rm-chain-empty"
}, Qn = ["onClick"], Zn = /* @__PURE__ */ te({
  __name: "InitiativeForm",
  props: {
    state: {},
    initiative: {},
    trace: {},
    editable: { type: Boolean }
  },
  emits: ["patch", "select"],
  setup(e, { emit: n }) {
    const t = e, o = n, r = S(() => t.state.settings.period_kind), s = S(() => tt(t.state.settings.origin, t.state.settings.columns, r.value)), y = S(() => t.state.layers), m = S(() => t.state.outcomes);
    function v(U) {
      return t.state.initiatives.find((b) => b.id === U)?.title || "Unavailable initiative";
    }
    const p = S(() => [...t.trace.needs]), g = S(() => [...t.trace.unlocks]);
    function k(U, b, w) {
      const T = U.target.value;
      w !== void 0 && T === w || o("patch", { [b]: T });
    }
    function _(U, b) {
      o("patch", { [b]: U.target.value });
    }
    function C(U) {
      const b = Math.max(1, Math.round(Number(U.target.value) || 1));
      b !== t.initiative.span && o("patch", { span: b });
    }
    function P(U) {
      const b = Math.min(1, Math.max(0, Number(U.target.value) / 100));
      o("patch", { progress: b });
    }
    function N(U) {
      const w = U.target.value.split(",").map((T) => T.trim()).filter(Boolean);
      w.join(",") !== t.initiative.tags.join(",") && o("patch", { tags: w });
    }
    return (U, b) => (l(), u("div", vn, [
      i("label", mn, [
        b[11] || (b[11] = i("span", null, "Title", -1)),
        i("input", {
          class: "rm-input",
          type: "text",
          value: e.initiative.title,
          disabled: !e.editable,
          onChange: b[0] || (b[0] = (w) => k(w, "title", e.initiative.title)),
          onKeydown: b[1] || (b[1] = H(K((w) => k(w, "title", e.initiative.title), ["prevent"]), ["enter"]))
        }, null, 40, fn)
      ]),
      i("label", pn, [
        b[12] || (b[12] = i("span", null, "Description", -1)),
        i("textarea", {
          class: "rm-input rm-input--area",
          rows: "3",
          value: e.initiative.description,
          disabled: !e.editable,
          onChange: b[2] || (b[2] = (w) => k(w, "description", e.initiative.description))
        }, null, 40, yn)
      ]),
      i("div", hn, [
        i("label", bn, [
          b[13] || (b[13] = i("span", null, "Layer", -1)),
          i("select", {
            class: "rm-input",
            value: e.initiative.layer_id,
            disabled: !e.editable,
            onChange: b[3] || (b[3] = (w) => _(w, "layer_id"))
          }, [
            (l(!0), u(A, null, L(y.value, (w) => (l(), u("option", {
              key: w.id,
              value: w.id
            }, I(w.title), 9, kn))), 128))
          ], 40, gn)
        ]),
        i("label", wn, [
          b[15] || (b[15] = i("span", null, "Outcome", -1)),
          i("select", {
            class: "rm-input",
            value: e.initiative.outcome_id,
            disabled: !e.editable,
            onChange: b[4] || (b[4] = (w) => _(w, "outcome_id"))
          }, [
            b[14] || (b[14] = i("option", { value: "" }, "— none —", -1)),
            (l(!0), u(A, null, L(m.value, (w) => (l(), u("option", {
              key: w.id,
              value: w.id
            }, I(w.title), 9, _n))), 128))
          ], 40, $n)
        ])
      ]),
      i("div", En, [
        i("label", Cn, [
          b[16] || (b[16] = i("span", null, "Status", -1)),
          i("select", {
            class: "rm-input",
            value: e.initiative.status,
            disabled: !e.editable,
            onChange: b[5] || (b[5] = (w) => _(w, "status"))
          }, [
            (l(!0), u(A, null, L(z(nt), (w) => (l(), u("option", {
              key: w,
              value: w
            }, I(w), 9, In))), 128))
          ], 40, xn)
        ]),
        i("label", Dn, [
          b[17] || (b[17] = i("span", null, "Size", -1)),
          i("select", {
            class: "rm-input",
            value: e.initiative.size,
            disabled: !e.editable,
            onChange: b[6] || (b[6] = (w) => _(w, "size"))
          }, [
            (l(!0), u(A, null, L(z(dn), (w) => (l(), u("option", {
              key: w,
              value: w
            }, I(w), 9, Sn))), 128))
          ], 40, Mn)
        ])
      ]),
      i("label", Tn, [
        i("span", null, [
          b[18] || (b[18] = oe("Confidence ", -1)),
          B(Ae, {
            confidence: e.initiative.confidence
          }, null, 8, ["confidence"])
        ]),
        i("select", {
          class: "rm-input",
          value: e.initiative.confidence,
          disabled: !e.editable,
          onChange: b[7] || (b[7] = (w) => _(w, "confidence"))
        }, [
          (l(!0), u(A, null, L(z(an), (w) => (l(), u("option", {
            key: w,
            value: w
          }, I(w), 9, An))), 128))
        ], 40, Nn)
      ]),
      i("div", Ln, [
        i("label", On, [
          b[20] || (b[20] = i("span", null, "Start", -1)),
          i("select", {
            class: "rm-input",
            value: e.initiative.start_period,
            disabled: !e.editable,
            onChange: b[8] || (b[8] = (w) => _(w, "start_period"))
          }, [
            b[19] || (b[19] = i("option", { value: "" }, "— unscheduled —", -1)),
            (l(!0), u(A, null, L(s.value, (w) => (l(), u("option", {
              key: w,
              value: w
            }, I(z(Se)(w, r.value)), 9, Rn))), 128))
          ], 40, Pn)
        ]),
        i("label", Kn, [
          b[21] || (b[21] = i("span", null, "Span", -1)),
          i("input", {
            class: "rm-input",
            type: "number",
            min: "1",
            value: e.initiative.span,
            disabled: !e.editable,
            onChange: C,
            onKeydown: H(K(C, ["prevent"]), ["enter"])
          }, null, 40, zn)
        ])
      ]),
      i("label", Un, [
        i("span", null, [
          b[22] || (b[22] = oe("Progress ", -1)),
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
          onChange: P
        }, null, 40, Yn)
      ]),
      i("div", Vn, [
        i("label", qn, [
          b[23] || (b[23] = i("span", null, "Owner", -1)),
          i("input", {
            class: "rm-input",
            type: "text",
            value: e.initiative.owner,
            disabled: !e.editable,
            onChange: b[9] || (b[9] = (w) => k(w, "owner", e.initiative.owner)),
            onKeydown: b[10] || (b[10] = H(K((w) => k(w, "owner", e.initiative.owner), ["prevent"]), ["enter"]))
          }, null, 40, Fn)
        ]),
        i("label", Xn, [
          b[24] || (b[24] = i("span", null, "Tags", -1)),
          i("input", {
            class: "rm-input",
            type: "text",
            value: e.initiative.tags.join(", "),
            disabled: !e.editable,
            onChange: N,
            onKeydown: H(K(N, ["prevent"]), ["enter"])
          }, null, 40, Hn)
        ])
      ]),
      i("section", jn, [
        b[25] || (b[25] = i("h4", null, "Needs", -1)),
        p.value.length ? R("", !0) : (l(), u("p", Gn, "Nothing — this can start on its own.")),
        (l(!0), u(A, null, L(p.value, (w) => (l(), u("button", {
          key: w,
          class: "rm-chain-row",
          onClick: (T) => o("select", "initiative", w)
        }, I(v(w)), 9, Wn))), 128)),
        b[26] || (b[26] = i("h4", null, "Unlocks", -1)),
        g.value.length ? R("", !0) : (l(), u("p", Jn, "Nothing depends on this yet.")),
        (l(!0), u(A, null, L(g.value, (w) => (l(), u("button", {
          key: w,
          class: "rm-chain-row",
          onClick: (T) => o("select", "initiative", w)
        }, I(v(w)), 9, Qn))), 128))
      ])
    ]));
  }
}), ei = { class: "rm-legend" }, ti = { key: 0 }, ni = /* @__PURE__ */ te({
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
    return (t, o) => (l(), u("div", ei, [
      e.layers.length ? (l(), u("section", ti, [
        o[0] || (o[0] = i("h4", null, "Layers", -1)),
        (l(!0), u(A, null, L(e.layers, (r) => (l(), u("div", {
          key: r.id,
          class: "rm-legend-row"
        }, [
          i("i", {
            class: "rm-dot",
            style: X({ "--rm-dot-color": r.color || "var(--rm-accent)" })
          }, null, 4),
          i("span", null, I(r.title), 1)
        ]))), 128))
      ])) : R("", !0),
      i("section", null, [
        o[1] || (o[1] = i("h4", null, "Status", -1)),
        (l(!0), u(A, null, L(z(nt), (r) => (l(), u("div", {
          key: r,
          class: "rm-legend-row"
        }, [
          B(me, { status: r }, null, 8, ["status"]),
          i("span", null, I(n[r]), 1)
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
}, wi = { class: "rm-field" }, $i = ["value", "disabled"], _i = { class: "rm-field" }, Ei = ["value", "disabled"], Ci = { class: "rm-field rm-field--narrow" }, xi = ["value", "disabled"], Ii = {
  key: 3,
  class: "rm-form"
}, Di = { class: "rm-field" }, Mi = ["value", "disabled"], Si = { class: "rm-field" }, Ti = ["value", "disabled"], Ni = { class: "rm-field-row" }, Ai = { class: "rm-field" }, Li = ["value", "disabled"], Oi = ["value"], Pi = { class: "rm-field" }, Ri = ["value", "disabled"], Ki = ["value"], zi = {
  key: 0,
  class: "rm-chain"
}, Ui = ["onClick"], Bi = {
  key: 4,
  class: "rm-form"
}, Yi = { class: "rm-dep" }, Vi = { class: "rm-field" }, qi = ["value", "disabled"], Fi = ["value"], Xi = { class: "rm-field" }, Hi = ["value", "disabled"], ji = {
  key: 1,
  class: "rm-panel-foot"
}, Gi = /* @__PURE__ */ te({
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
    const t = e, o = n, r = S(() => t.state.settings.period_kind), s = S(() => tt(t.state.settings.origin, t.state.settings.columns, r.value)), y = S(() => t.selection?.kind === "initiative" && t.state.initiatives.find((T) => T.id === t.selection?.id) || null), m = S(() => t.selection?.kind === "layer" && t.state.layers.find((T) => T.id === t.selection?.id) || null), v = S(() => t.selection?.kind === "outcome" && t.state.outcomes.find((T) => T.id === t.selection?.id) || null), p = S(() => t.selection?.kind === "milestone" && t.state.milestones.find((T) => T.id === t.selection?.id) || null), g = S(() => t.selection?.kind === "dependency" && t.state.dependencies.find((T) => T.id === t.selection?.id) || null), k = {
      initiative: "Initiative",
      dependency: "Dependency",
      milestone: "Milestone",
      layer: "Layer",
      outcome: "Outcome"
    }, _ = S(() => t.selection ? k[t.selection.kind] : "Roadmap");
    function C(T) {
      return t.state.initiatives.find((d) => d.id === T)?.title || "Initiative outside this view";
    }
    function P(T) {
      t.selection && o("patch", t.selection.kind, t.selection.id, T);
    }
    function N(T, d, h) {
      const Z = T.target.value;
      h !== void 0 && Z === h || P({ [d]: Z });
    }
    function U(T, d) {
      P({ [d]: T.target.value });
    }
    function b(T, d) {
      const h = Math.round(Number(T.target.value) || 0);
      d !== void 0 && h === d || P({ sort_order: h });
    }
    const w = S(() => {
      const T = t.suggestion;
      return T ? `Move to ${T.horizon} by starting in ${Se(T.period, r.value)}.` : "";
    });
    return (T, d) => (l(), u("aside", ii, [
      i("header", oi, [
        i("h3", null, I(_.value), 1),
        i("button", {
          class: "rm-icon-btn",
          title: "Close panel",
          "aria-label": "Close panel",
          onClick: d[0] || (d[0] = (h) => o("close"))
        }, [
          B(z(J), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ])
      ]),
      e.suggestion ? (l(), u("div", si, [
        i("p", null, I(w.value), 1),
        i("div", ri, [
          i("button", {
            class: "rm-btn rm-btn--primary rm-btn--mini",
            disabled: !e.editable,
            onClick: d[1] || (d[1] = (h) => o("apply-suggestion"))
          }, "Set start", 8, li),
          i("button", {
            class: "rm-btn rm-btn--mini",
            onClick: d[2] || (d[2] = (h) => o("dismiss-suggestion"))
          }, "Keep as is")
        ])
      ])) : R("", !0),
      i("div", ai, [
        y.value ? (l(), se(Zn, {
          key: 0,
          state: e.state,
          initiative: y.value,
          trace: e.trace,
          editable: e.editable,
          onPatch: P,
          onSelect: d[3] || (d[3] = (h, Z) => o("select", h, Z))
        }, null, 8, ["state", "initiative", "trace", "editable"])) : m.value ? (l(), u("div", di, [
          i("label", ui, [
            d[28] || (d[28] = i("span", null, "Title", -1)),
            i("input", {
              class: "rm-input",
              type: "text",
              value: m.value.title,
              disabled: !e.editable,
              onChange: d[4] || (d[4] = (h) => N(h, "title", m.value.title)),
              onKeydown: d[5] || (d[5] = H(K((h) => N(h, "title", m.value.title), ["prevent"]), ["enter"]))
            }, null, 40, ci)
          ]),
          i("label", vi, [
            d[29] || (d[29] = i("span", null, "Description", -1)),
            i("input", {
              class: "rm-input",
              type: "text",
              value: m.value.description,
              disabled: !e.editable,
              onChange: d[6] || (d[6] = (h) => N(h, "description", m.value.description)),
              onKeydown: d[7] || (d[7] = H(K((h) => N(h, "description", m.value.description), ["prevent"]), ["enter"]))
            }, null, 40, mi)
          ]),
          i("div", fi, [
            i("label", pi, [
              d[30] || (d[30] = i("span", null, "Colour", -1)),
              i("select", {
                class: "rm-input",
                value: m.value.color || "var(--p-text-muted-color)",
                disabled: !e.editable,
                onChange: d[8] || (d[8] = (h) => U(h, "color"))
              }, [
                (l(!0), u(A, null, L(z(ln), (h) => (l(), u("option", {
                  key: h.value,
                  value: h.value
                }, I(h.label), 9, hi))), 128))
              ], 40, yi)
            ]),
            i("label", bi, [
              d[31] || (d[31] = i("span", null, "Order", -1)),
              i("input", {
                class: "rm-input",
                type: "number",
                value: m.value.sort_order,
                disabled: !e.editable,
                onChange: d[9] || (d[9] = (h) => b(h, m.value.sort_order)),
                onKeydown: d[10] || (d[10] = H(K((h) => b(h, m.value.sort_order), ["prevent"]), ["enter"]))
              }, null, 40, gi)
            ])
          ]),
          d[32] || (d[32] = i("p", { class: "rm-note" }, "Order runs bottom to top: the foundation is 0.", -1))
        ])) : v.value ? (l(), u("div", ki, [
          i("label", wi, [
            d[33] || (d[33] = i("span", null, "Title", -1)),
            i("input", {
              class: "rm-input",
              type: "text",
              value: v.value.title,
              disabled: !e.editable,
              onChange: d[11] || (d[11] = (h) => N(h, "title", v.value.title)),
              onKeydown: d[12] || (d[12] = H(K((h) => N(h, "title", v.value.title), ["prevent"]), ["enter"]))
            }, null, 40, $i)
          ]),
          i("label", _i, [
            d[34] || (d[34] = i("span", null, "Why it exists", -1)),
            i("textarea", {
              class: "rm-input rm-input--area",
              rows: "3",
              value: v.value.description,
              disabled: !e.editable,
              onChange: d[13] || (d[13] = (h) => N(h, "description", v.value.description))
            }, null, 40, Ei)
          ]),
          i("label", Ci, [
            d[35] || (d[35] = i("span", null, "Order", -1)),
            i("input", {
              class: "rm-input",
              type: "number",
              value: v.value.sort_order,
              disabled: !e.editable,
              onChange: d[14] || (d[14] = (h) => b(h, v.value.sort_order)),
              onKeydown: d[15] || (d[15] = H(K((h) => b(h, v.value.sort_order), ["prevent"]), ["enter"]))
            }, null, 40, xi)
          ])
        ])) : p.value ? (l(), u("div", Ii, [
          i("label", Di, [
            d[36] || (d[36] = i("span", null, "Title", -1)),
            i("input", {
              class: "rm-input",
              type: "text",
              value: p.value.title,
              disabled: !e.editable,
              onChange: d[16] || (d[16] = (h) => N(h, "title", p.value.title)),
              onKeydown: d[17] || (d[17] = H(K((h) => N(h, "title", p.value.title), ["prevent"]), ["enter"]))
            }, null, 40, Mi)
          ]),
          i("label", Si, [
            d[37] || (d[37] = i("span", null, "Description", -1)),
            i("input", {
              class: "rm-input",
              type: "text",
              value: p.value.description,
              disabled: !e.editable,
              onChange: d[18] || (d[18] = (h) => N(h, "description", p.value.description)),
              onKeydown: d[19] || (d[19] = H(K((h) => N(h, "description", p.value.description), ["prevent"]), ["enter"]))
            }, null, 40, Ti)
          ]),
          i("div", Ni, [
            i("label", Ai, [
              d[38] || (d[38] = i("span", null, "Period", -1)),
              i("select", {
                class: "rm-input",
                value: p.value.period,
                disabled: !e.editable,
                onChange: d[20] || (d[20] = (h) => U(h, "period"))
              }, [
                (l(!0), u(A, null, L(s.value, (h) => (l(), u("option", {
                  key: h,
                  value: h
                }, I(z(Se)(h, r.value)), 9, Oi))), 128))
              ], 40, Li)
            ]),
            i("label", Pi, [
              d[40] || (d[40] = i("span", null, "Layer", -1)),
              i("select", {
                class: "rm-input",
                value: p.value.layer_id,
                disabled: !e.editable,
                onChange: d[21] || (d[21] = (h) => U(h, "layer_id"))
              }, [
                d[39] || (d[39] = i("option", { value: "" }, "— all layers —", -1)),
                (l(!0), u(A, null, L(e.state.layers, (h) => (l(), u("option", {
                  key: h.id,
                  value: h.id
                }, I(h.title), 9, Ki))), 128))
              ], 40, Ri)
            ])
          ]),
          p.value.initiative_ids.length ? (l(), u("section", zi, [
            d[41] || (d[41] = i("h4", null, "Marks", -1)),
            (l(!0), u(A, null, L(p.value.initiative_ids, (h) => (l(), u("button", {
              key: h,
              class: "rm-chain-row",
              onClick: (Z) => o("select", "initiative", h)
            }, I(C(h)), 9, Ui))), 128))
          ])) : R("", !0)
        ])) : g.value ? (l(), u("div", Bi, [
          i("div", Yi, [
            i("button", {
              class: "rm-chain-row",
              onClick: d[22] || (d[22] = (h) => o("select", "initiative", g.value.from_id))
            }, I(C(g.value.from_id)), 1),
            d[42] || (d[42] = i("span", { class: "rm-dep-arrow" }, "unlocks", -1)),
            i("button", {
              class: "rm-chain-row",
              onClick: d[23] || (d[23] = (h) => o("select", "initiative", g.value.to_id))
            }, I(C(g.value.to_id)), 1)
          ]),
          i("label", Vi, [
            d[43] || (d[43] = i("span", null, "Kind", -1)),
            i("select", {
              class: "rm-input",
              value: g.value.kind,
              disabled: !e.editable,
              onChange: d[24] || (d[24] = (h) => U(h, "kind"))
            }, [
              (l(!0), u(A, null, L(z(un), (h) => (l(), u("option", {
                key: h,
                value: h
              }, I(h), 9, Fi))), 128))
            ], 40, qi)
          ]),
          i("label", Xi, [
            d[44] || (d[44] = i("span", null, "Note", -1)),
            i("input", {
              class: "rm-input",
              type: "text",
              value: g.value.note,
              disabled: !e.editable,
              onChange: d[25] || (d[25] = (h) => N(h, "note", g.value.note)),
              onKeydown: d[26] || (d[26] = H(K((h) => N(h, "note", g.value.note), ["prevent"]), ["enter"]))
            }, null, 40, Hi)
          ]),
          d[45] || (d[45] = i("p", { class: "rm-note" }, "Only a requires edge sits on the critical path; informs is advisory.", -1))
        ])) : (l(), se(ni, {
          key: 5,
          layers: e.state.layers
        }, null, 8, ["layers"]))
      ]),
      e.selection && e.editable ? (l(), u("footer", ji, [
        i("button", {
          class: "rm-btn rm-btn--danger",
          onClick: d[27] || (d[27] = (h) => o("remove", e.selection.kind, e.selection.id))
        }, [
          B(z(J), {
            icon: "tabler:trash",
            "aria-hidden": "true"
          }),
          oe("Remove " + I(_.value.toLowerCase()), 1)
        ])
      ])) : R("", !0)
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
function Fe(e) {
  const n = e.filter((o) => o.status !== "dropped");
  return n.length ? n.reduce((o, r) => o + Wi(r), 0) / n.length : 0;
}
function Ji(e, n = {}) {
  const t = e.settings.period_kind, o = (m, v) => {
    const p = Q(m.start_period, t), g = Q(v.start_period, t);
    return p !== g ? (p ?? Number.MAX_SAFE_INTEGER) - (g ?? Number.MAX_SAFE_INTEGER) : m.sort_order - v.sort_order || m.title.localeCompare(v.title);
  }, r = e.outcomes.map((m) => {
    const v = e.initiatives.filter((p) => p.outcome_id === m.id).sort(o);
    return { outcome: m, initiatives: v, progress: Fe(v) };
  });
  n.sortByProgress && r.sort((m, v) => v.progress - m.progress);
  const s = new Set(e.outcomes.map((m) => m.id)), y = e.initiatives.filter((m) => !m.outcome_id || !s.has(m.outcome_id)).sort(o);
  return y.length && r.push({ outcome: null, initiatives: y, progress: Fe(y) }), r;
}
function Xe(e) {
  return Math.round(it(e) * 100);
}
const Qi = { class: "rm-oc" }, Zi = ["role", "tabindex", "onClick", "onKeydown", "onContextmenu"], eo = { class: "rm-obj-why" }, to = { class: "rm-meter" }, no = { class: "rm-meter-track" }, io = { class: "rm-meter-value" }, oo = { class: "rm-bets" }, so = ["onClick", "onKeydown", "onContextmenu"], ro = { class: "rm-bet-line" }, lo = { class: "rm-bet-title" }, ao = { class: "rm-bet-period" }, uo = {
  key: 0,
  class: "rm-bet rm-bet--empty"
}, co = /* @__PURE__ */ te({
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
    function r(y) {
      return t.layers.find((m) => m.id === y);
    }
    function s(y) {
      return t.trace.selected ? {
        "is-sel": y === t.trace.selected,
        "is-need": t.trace.needs.has(y),
        "is-unlock": t.trace.unlocks.has(y),
        "is-dim": !t.trace.chain.has(y)
      } : {};
    }
    return (y, m) => (l(), u("div", Qi, [
      (l(!0), u(A, null, L(e.cards, (v) => (l(), u("section", {
        key: v.outcome?.id || "unfiled",
        class: "rm-obj"
      }, [
        i("header", {
          class: Y(["rm-obj-head", { "is-clickable": !!v.outcome }]),
          role: v.outcome ? "button" : void 0,
          tabindex: v.outcome ? 0 : void 0,
          onClick: (p) => v.outcome && o("select", "outcome", v.outcome.id),
          onKeydown: H(K((p) => v.outcome && o("select", "outcome", v.outcome.id), ["prevent"]), ["enter"]),
          onContextmenu: K((p) => v.outcome && o("context", p, "outcome", v.outcome.id), ["prevent"])
        }, [
          i("h3", null, I(v.outcome ? v.outcome.title : "Unfiled bets"), 1),
          i("p", eo, I(v.outcome ? v.outcome.description : "Work that serves no stated outcome."), 1)
        ], 42, Zi),
        i("div", to, [
          i("span", no, [
            i("span", {
              class: "rm-meter-fill",
              style: X({ width: `${z(Xe)(v.progress)}%` })
            }, null, 4)
          ]),
          i("span", io, I(z(Xe)(v.progress)) + "%", 1)
        ]),
        i("ul", oo, [
          (l(!0), u(A, null, L(v.initiatives, (p) => (l(), u("li", {
            key: p.id,
            class: Y(["rm-bet", s(p.id)]),
            style: X({ "--rm-layer": r(p.layer_id)?.color || "var(--rm-accent)" }),
            role: "button",
            tabindex: "0",
            onClick: (g) => o("select", "initiative", p.id),
            onKeydown: H(K((g) => o("select", "initiative", p.id), ["prevent"]), ["enter"]),
            onContextmenu: K((g) => o("context", g, "initiative", p.id), ["prevent"])
          }, [
            B(me, {
              status: p.status,
              color: r(p.layer_id)?.color
            }, null, 8, ["status", "color"]),
            i("span", ro, [
              i("i", {
                class: "rm-dot",
                style: X({ "--rm-dot-color": r(p.layer_id)?.color || "var(--rm-accent)" })
              }, null, 4),
              i("span", lo, I(p.title), 1),
              B(Ae, {
                confidence: p.confidence
              }, null, 8, ["confidence"])
            ]),
            i("span", ao, I(p.start_period ? z(_e)(p.start_period, e.periodKind) : "—"), 1)
          ], 46, so))), 128)),
          v.initiatives.length ? R("", !0) : (l(), u("li", uo, "No bets filed here yet."))
        ])
      ]))), 128))
    ]));
  }
});
function vo(e, n, t) {
  if (t === "vertical") {
    const v = e.x + e.width / 2, p = e.y, g = n.x + n.width / 2, k = n.y + n.height, _ = (p + k) / 2;
    return `M${G(v)},${G(p)} C${G(v)},${G(_)} ${G(g)},${G(_)} ${G(g)},${G(k)}`;
  }
  const o = e.x + e.width, r = e.y + e.height / 2, s = n.x, y = n.y + n.height / 2, m = Math.max(16, (s - o) / 2);
  return `M${G(o)},${G(r)} C${G(o + m)},${G(r)} ${G(s - m)},${G(y)} ${G(s)},${G(y)}`;
}
function G(e) {
  return Math.round(e * 100) / 100;
}
function ot(e, n, t) {
  const o = t.chain, r = t.selectedOnly || "", s = [];
  for (const y of e || []) {
    if (r && y.from_id !== r && y.to_id !== r) continue;
    const m = n.get(y.from_id), v = n.get(y.to_id);
    !m || !v || s.push({
      id: y.id,
      d: vo(m, v, t.orientation),
      kind: y.kind,
      hot: !!(o && o.has(y.from_id) && o.has(y.to_id))
    });
  }
  return s;
}
function mo(e, n = {}) {
  const t = e.settings.period_kind, o = [...e.layers].sort((s, y) => y.sort_order - s.sort_order || y.title.localeCompare(s.title)), r = n.rank;
  return o.map((s) => {
    const y = e.initiatives.filter((m) => m.layer_id === s.id && (n.includeDropped || m.status !== "dropped")).sort((m, v) => {
      if (r) {
        const k = (r.get(v.id) ?? 0) - (r.get(m.id) ?? 0);
        if (k) return k;
      }
      const p = Q(m.start_period, t), g = Q(v.start_period, t);
      return p !== g ? (p ?? Number.MAX_SAFE_INTEGER) - (g ?? Number.MAX_SAFE_INTEGER) : m.sort_order - v.sort_order || m.title.localeCompare(v.title);
    });
    return { layer: s, initiatives: y };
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
}, ho = ["d"], bo = { class: "rm-stratum-lab" }, go = { key: 0 }, ko = { class: "rm-stratum-pills" }, wo = ["data-initiative-id", "title", "onClick", "onContextmenu"], $o = {
  key: 0,
  class: "rm-pill-rank"
}, _o = {
  key: 0,
  class: "rm-stratum-empty"
}, Eo = /* @__PURE__ */ te({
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
    const t = e, o = n, r = F(null), s = F(/* @__PURE__ */ new Map());
    function y() {
      const g = r.value;
      if (!g) {
        s.value = /* @__PURE__ */ new Map();
        return;
      }
      const k = g.getBoundingClientRect(), _ = /* @__PURE__ */ new Map();
      for (const C of Array.from(g.querySelectorAll("[data-initiative-id]"))) {
        const P = C.dataset.initiativeId || "";
        if (!P) continue;
        const N = C.getBoundingClientRect();
        _.set(P, { id: P, x: N.left - k.left, y: N.top - k.top, width: N.width, height: N.height });
      }
      s.value = _;
    }
    const m = S(() => po(t.edges, s.value, t.trace.chain));
    let v = null;
    pe(r, (g) => {
      v?.disconnect(), v = null, !(!g || typeof ResizeObserver > "u") && (v = new ResizeObserver(() => y()), v.observe(g));
    }, { immediate: !0 }), pe(() => t.bands, () => {
      ye(y);
    }, { immediate: !0 }), $e(() => {
      v?.disconnect(), v = null;
    });
    function p(g) {
      return t.trace.selected ? {
        "is-sel": g === t.trace.selected,
        "is-need": t.trace.needs.has(g),
        "is-unlock": t.trace.unlocks.has(g),
        "is-dim": !t.trace.chain.has(g)
      } : {};
    }
    return (g, k) => (l(), u("div", {
      class: "rm-strata",
      ref_key: "rootEl",
      ref: r
    }, [
      (l(), u("svg", yo, [
        (l(!0), u(A, null, L(m.value, (_) => (l(), u("path", {
          key: _.id,
          d: _.d,
          class: Y([`rm-edge--${_.kind}`, { "is-hot": _.hot }])
        }, null, 10, ho))), 128))
      ])),
      (l(!0), u(A, null, L(e.bands, (_) => (l(), u("div", {
        key: _.layer.id,
        class: "rm-stratum"
      }, [
        i("div", bo, [
          i("i", {
            class: "rm-dot",
            style: X({ "--rm-dot-color": _.layer.color || "var(--rm-accent)" })
          }, null, 4),
          i("div", null, [
            oe(I(_.layer.title) + " ", 1),
            _.layer.description ? (l(), u("small", go, I(_.layer.description), 1)) : R("", !0)
          ])
        ]),
        i("div", ko, [
          (l(!0), u(A, null, L(_.initiatives, (C) => (l(), u("button", {
            key: C.id,
            class: Y(["rm-pill", [`rm-pill--${C.status}`, p(C.id), { "rm-pill--low": C.confidence === "low" }]]),
            style: X({ "--rm-layer": _.layer.color || "var(--rm-accent)" }),
            "data-initiative-id": C.id,
            title: e.ranks && e.ranks.get(C.id) ? `${C.title} — blocks ${e.ranks.get(C.id)}` : C.title,
            onClick: (P) => o("select", "initiative", C.id),
            onContextmenu: K((P) => o("context", P, "initiative", C.id), ["prevent"])
          }, [
            B(me, {
              status: C.status
            }, null, 8, ["status"]),
            i("span", null, I(C.title), 1),
            e.ranks && e.ranks.get(C.id) ? (l(), u("em", $o, I(e.ranks.get(C.id)), 1)) : R("", !0)
          ], 46, wo))), 128)),
          _.initiatives.length ? R("", !0) : (l(), u("span", _o, "No work in this layer."))
        ])
      ]))), 128))
    ], 512));
  }
});
function st(e, n, t, o, r = 0.5) {
  const s = Q(e, o);
  if (s === null || t <= 0) return null;
  const y = (s - n + r) / t;
  return y < 0 || y > 1 ? null : y;
}
function Co(e) {
  return typeof e != "number" || !Number.isFinite(e) ? 0.5 : Math.min(1, Math.max(0, e));
}
function xo(e, n) {
  const t = [], o = [];
  for (const r of e) {
    const s = Q(r.start_period, n);
    if (s === null) {
      o.push(r);
      continue;
    }
    const y = Math.max(1, Math.round(r.span) || 1);
    t.push({ initiative: r, start: s, end: s + y - 1 });
  }
  return t.sort((r, s) => r.start - s.start || s.end - s.start - (r.end - r.start) || r.initiative.title.localeCompare(s.initiative.title)), { placed: t, unscheduled: o };
}
function Io(e) {
  const n = [];
  for (const t of e) {
    let o = n.find((r) => r.every((s) => t.start > s.end || t.end < s.start));
    o || (o = [], n.push(o)), o.push(t);
  }
  return n;
}
function Do(e, n, t, o) {
  const r = /* @__PURE__ */ new Map();
  for (const m of e || []) {
    if (n === null) continue;
    const v = r.get(m.period);
    if (v) {
      v.group.push(m);
      continue;
    }
    const p = st(m.period, n, t, o);
    p !== null && r.set(m.period, { left: p, group: [m] });
  }
  const s = [];
  let y = 1;
  for (const [m, { left: v, group: p }] of r)
    p.sort((g, k) => g.title.localeCompare(k.title) || g.id.localeCompare(k.id)), y = Math.max(y, p.length), p.forEach((g, k) => s.push({ milestone: g, period: m, row: k, left: v }));
  return { marks: s, rows: y };
}
function Mo(e, n = {}) {
  const t = e.settings.period_kind, o = Q(e.settings.origin, t), r = Math.max(1, Math.floor(e.settings.columns) || 0), y = Ht(e.settings.origin, r, t).map((C, P) => ({
    key: C,
    label: _e(C, t),
    index: (o ?? 0) + P,
    current: C === e.current_period
  })), m = o ?? 0, v = m + r - 1, p = e.initiatives.filter((C) => n.includeDropped || C.status !== "dropped"), g = e.layers.map((C) => {
    const P = p.filter((d) => d.layer_id === C.id), { placed: N, unscheduled: U } = xo(P, t), b = N.filter((d) => d.end >= m && d.start <= v), w = N.filter((d) => d.end < m || d.start > v).map((d) => d.initiative), T = Io(b).map((d) => d.map((h) => {
      const Z = Math.max(h.start, m), ne = Math.min(h.end, v);
      return {
        initiative: h.initiative,
        colStart: Z - m + 1,
        span: ne - Z + 1,
        clippedStart: h.start < m,
        clippedEnd: h.end > v
      };
    }));
    return { layer: C, rows: T, unscheduled: U, offscreen: w };
  }), k = Do(e.milestones, o, r, t), _ = o === null ? null : st(e.current_period, o, r, t, Co(e.current_position));
  return { columns: y, lanes: g, milestones: k.marks, milestoneRows: k.rows, todayPosition: _ };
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
    const s = Math.max(1, e.windowEnd - e.startIndex + 1);
    return { startIndex: e.startIndex, span: Math.min(s, Math.max(1, t + n)) };
  }
  const o = Math.max(e.windowStart, e.windowEnd - t + 1);
  return { startIndex: Math.min(o, Math.max(e.windowStart, e.startIndex + n)), span: t };
}
function No(e, n) {
  if (!e.length) return null;
  for (const r of e) if (n >= r.top && n < r.bottom) return r.layerId;
  let t = e[0], o = 1 / 0;
  for (const r of e) {
    const s = n < r.top ? r.top - n : n - r.bottom;
    s < o && (o = s, t = r);
  }
  return t.layerId;
}
const Ao = { class: "rm-tl-head" }, Lo = ["title", "aria-label", "onClick", "onContextmenu"], Oo = { class: "rm-tl-lab" }, Po = { key: 0 }, Ro = { class: "rm-tl-rows" }, Ko = ["data-initiative-id", "title", "onPointerdown", "onClick", "onKeydown", "onContextmenu"], zo = { class: "rm-bar-title" }, Uo = { class: "rm-bar-size" }, Bo = ["aria-label", "onPointerdown"], Yo = {
  key: 0,
  class: "rm-tl-row rm-tl-row--empty"
}, Vo = {
  key: 0,
  class: "rm-tl-aside"
}, qo = ["title", "onClick", "onContextmenu"], Fo = ["title", "onClick"], Xo = {
  class: "rm-overlay",
  "aria-hidden": "true"
}, Ho = ["d"], jo = /* @__PURE__ */ te({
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
    const t = e, o = n, r = F(null), s = /* @__PURE__ */ new Map(), y = F(/* @__PURE__ */ new Map()), m = S(() => t.state.settings.period_kind), v = S(() => Q(t.state.settings.origin, m.value) ?? 0), p = S(() => Math.max(1, t.model.columns.length)), g = S(() => ({ "--rm-cols": String(p.value) })), k = F(null);
    let _ = 0;
    function C(E) {
      Date.now() < _ || o("select", "initiative", E);
    }
    function P(E, $) {
      $ instanceof HTMLElement ? s.set(E, $) : s.delete(E);
    }
    function N() {
      const E = r.value;
      if (!E) {
        y.value = /* @__PURE__ */ new Map();
        return;
      }
      const $ = E.getBoundingClientRect(), x = /* @__PURE__ */ new Map();
      for (const D of Array.from(E.querySelectorAll("[data-initiative-id]"))) {
        const j = D.dataset.initiativeId || "";
        if (!j) continue;
        const O = D.getBoundingClientRect();
        x.set(j, { id: j, x: O.left - $.left, y: O.top - $.top, width: O.width, height: O.height });
      }
      y.value = x;
    }
    const U = S(() => So(t.state.dependencies, y.value, t.selectedId, t.trace.chain));
    let b = null;
    pe(r, (E) => {
      b?.disconnect(), b = null, !(!E || typeof ResizeObserver > "u") && (b = new ResizeObserver(() => N()), b.observe(E));
    }, { immediate: !0 }), pe([() => t.model, () => t.selectedId], () => {
      ye(N);
    }, { immediate: !0, deep: !1 }), $e(() => {
      b?.disconnect(), b = null, ce(!1);
    });
    function w(E) {
      const $ = k.value, D = {
        "--rm-layer": t.state.layers.find((W) => W.id === E.initiative.layer_id)?.color || "var(--rm-accent)",
        "--rm-progress": `${Math.round((E.initiative.progress || 0) * 100)}%`,
        gridColumn: `${E.colStart} / span ${E.span}`
      };
      if (!$ || $.id !== E.initiative.id) return D;
      if ($.mode === "resize") {
        const W = De(T($));
        return D.gridColumn = `${E.colStart} / span ${Math.max(1, Math.min(p.value - E.colStart + 1, W.span))}`, D;
      }
      const O = (De(T($)).startIndex - $.startIndex) * $.columnWidth;
      return D.transform = `translate(${O}px, ${$.dy}px)`, D;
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
    function d() {
      const E = r.value;
      if (!E) return [];
      const $ = E.getBoundingClientRect(), x = [];
      for (const D of t.state.layers) {
        const j = s.get(D.id);
        if (!j) continue;
        const O = j.getBoundingClientRect();
        x.push({ layerId: D.id, top: O.top - $.top, bottom: O.bottom - $.top });
      }
      return x;
    }
    function h() {
      const $ = t.state.layers.map((x) => s.get(x.id)).find(Boolean)?.querySelector(".rm-tl-rows");
      return $ ? $.clientWidth / p.value : 0;
    }
    function Z(E, $, x) {
      if (!t.editable || E.button !== 0) return;
      const D = Q($.initiative.start_period, m.value);
      D !== null && (E.preventDefault(), E.stopPropagation(), k.value = {
        id: $.initiative.id,
        mode: x,
        pointerId: E.pointerId,
        originX: E.clientX,
        originY: E.clientY,
        dx: 0,
        dy: 0,
        startIndex: D,
        span: Math.max(1, Math.round($.initiative.span) || 1),
        layerId: $.initiative.layer_id,
        targetLayerId: $.initiative.layer_id,
        columnWidth: h(),
        bands: d(),
        moved: !1
      }, window.addEventListener("pointermove", ne), window.addEventListener("pointerup", le), window.addEventListener("keydown", ue, !0));
    }
    function ne(E) {
      const $ = k.value;
      if (!(!$ || E.pointerId !== $.pointerId)) {
        if ($.dx = E.clientX - $.originX, $.dy = $.mode === "move" ? E.clientY - $.originY : 0, (Math.abs($.dx) > 3 || Math.abs($.dy) > 3) && ($.moved = !0), $.mode === "move") {
          const x = r.value, D = x ? E.clientY - x.getBoundingClientRect().top : 0;
          $.targetLayerId = No($.bands, D) || $.layerId;
        }
        k.value = { ...$ };
      }
    }
    function le(E) {
      const $ = k.value;
      !$ || E.pointerId !== $.pointerId || ce($.moved);
    }
    function ue(E) {
      E.key !== "Escape" || !k.value || (E.preventDefault(), E.stopPropagation(), ce(!1));
    }
    function ce(E) {
      const $ = k.value;
      if (window.removeEventListener("pointermove", ne), window.removeEventListener("pointerup", le), window.removeEventListener("keydown", ue, !0), k.value = null, !$ || !E) return;
      _ = Date.now() + 300;
      const x = De(T($)), D = {};
      $.mode === "resize" ? x.span !== $.span && (D.span = x.span) : (x.startIndex !== $.startIndex && (D.startPeriod = he(x.startIndex, m.value)), $.targetLayerId !== $.layerId && (D.layerId = $.targetLayerId)), Object.keys(D).length && o("place", $.id, D);
    }
    function ve(E) {
      return t.trace.selected ? {
        "is-sel": E === t.trace.selected,
        "is-need": t.trace.needs.has(E),
        "is-unlock": t.trace.unlocks.has(E),
        "is-dim": !t.trace.chain.has(E)
      } : {};
    }
    function fe(E) {
      return t.state.layers.find(($) => $.id === E)?.color || "var(--rm-accent)";
    }
    return (E, $) => (l(), u("div", {
      class: Y(["rm-tl", { "rm-tl--compact": e.compact, "rm-tl--dragging": !!k.value }]),
      style: X(g.value),
      ref_key: "gridEl",
      ref: r
    }, [
      i("div", Ao, [
        $[0] || ($[0] = i("div", { class: "rm-tl-head-lab" }, "Layer", -1)),
        (l(!0), u(A, null, L(e.model.columns, (x) => (l(), u("div", {
          key: x.key,
          class: Y({ "is-current": x.current })
        }, I(x.label), 3))), 128))
      ]),
      i("div", {
        class: "rm-tl-ms",
        style: X({ "--rm-ms-rows": String(e.model.milestoneRows) })
      }, [
        $[2] || ($[2] = i("div", { class: "rm-tl-head-lab" }, "Milestones", -1)),
        (l(!0), u(A, null, L(e.model.milestones, (x) => (l(), u("button", {
          key: x.milestone.id,
          class: "rm-ms",
          style: X({ left: `calc(var(--rm-label) + (100% - var(--rm-label)) * ${x.left})`, "--rm-ms-row": String(x.row) }),
          title: x.milestone.title,
          "aria-label": `Milestone ${x.milestone.title}`,
          onClick: (D) => o("select", "milestone", x.milestone.id),
          onContextmenu: K((D) => o("context", D, "milestone", x.milestone.id), ["prevent"])
        }, [
          $[1] || ($[1] = i("i", null, null, -1)),
          oe(I(x.milestone.title), 1)
        ], 44, Lo))), 128))
      ], 4),
      (l(!0), u(A, null, L(e.model.lanes, (x) => (l(), u("div", {
        key: x.layer.id,
        class: Y(["rm-tl-lane", { "is-drop": k.value?.mode === "move" && k.value?.targetLayerId === x.layer.id }]),
        ref_for: !0,
        ref: (D) => P(x.layer.id, D)
      }, [
        i("div", Oo, [
          i("i", {
            class: "rm-dot",
            style: X({ "--rm-dot-color": x.layer.color || "var(--rm-accent)" })
          }, null, 4),
          i("div", null, [
            oe(I(x.layer.title) + " ", 1),
            x.layer.description ? (l(), u("small", Po, I(x.layer.description), 1)) : R("", !0)
          ])
        ]),
        i("div", Ro, [
          (l(!0), u(A, null, L(x.rows, (D, j) => (l(), u("div", {
            key: j,
            class: "rm-tl-row"
          }, [
            (l(!0), u(A, null, L(D, (O) => (l(), u("div", {
              key: O.initiative.id,
              class: Y(["rm-bar", [
                `rm-bar--${O.initiative.status}`,
                ve(O.initiative.id),
                {
                  "rm-bar--low": O.initiative.confidence === "low",
                  "rm-bar--clip-start": O.clippedStart,
                  "rm-bar--clip-end": O.clippedEnd,
                  "is-dragging": k.value?.id === O.initiative.id
                }
              ]]),
              style: X(w(O)),
              "data-initiative-id": O.initiative.id,
              role: "button",
              tabindex: "0",
              title: O.initiative.title,
              onPointerdown: (W) => Z(W, O, "move"),
              onClick: (W) => C(O.initiative.id),
              onKeydown: [
                H(K((W) => C(O.initiative.id), ["prevent"]), ["enter"]),
                H(K((W) => C(O.initiative.id), ["prevent"]), ["space"])
              ],
              onContextmenu: K((W) => o("context", W, "initiative", O.initiative.id), ["prevent"])
            }, [
              B(me, {
                status: O.initiative.status,
                title: O.initiative.status
              }, null, 8, ["status", "title"]),
              i("span", zo, I(O.initiative.title), 1),
              i("span", Uo, I(O.initiative.size), 1),
              e.editable ? (l(), u("span", {
                key: 0,
                class: "rm-bar-grip",
                role: "separator",
                "aria-label": `Resize ${O.initiative.title}`,
                onPointerdown: K((W) => Z(W, O, "resize"), ["stop"])
              }, null, 40, Bo)) : R("", !0)
            ], 46, Ko))), 128))
          ]))), 128)),
          x.rows.length ? R("", !0) : (l(), u("div", Yo))
        ]),
        x.unscheduled.length || x.offscreen.length ? (l(), u("div", Vo, [
          (l(!0), u(A, null, L(x.unscheduled, (D) => (l(), u("button", {
            key: D.id,
            class: Y(["rm-chip rm-chip--idea", ve(D.id)]),
            style: X({ "--rm-layer": fe(D.layer_id) }),
            title: `${D.title} — no start period`,
            onClick: (j) => o("select", "initiative", D.id),
            onContextmenu: K((j) => o("context", j, "initiative", D.id), ["prevent"])
          }, [
            B(me, {
              status: D.status
            }, null, 8, ["status"]),
            oe(I(D.title), 1)
          ], 46, qo))), 128)),
          (l(!0), u(A, null, L(x.offscreen, (D) => (l(), u("button", {
            key: D.id,
            class: Y(["rm-chip rm-chip--offscreen", ve(D.id)]),
            style: X({ "--rm-layer": fe(D.layer_id) }),
            title: `${D.title} — ${D.start_period}, outside the visible window`,
            onClick: (j) => o("select", "initiative", D.id)
          }, I(D.title), 15, Fo))), 128))
        ])) : R("", !0)
      ], 2))), 128)),
      e.model.todayPosition !== null ? (l(), u("div", {
        key: 0,
        class: "rm-today",
        style: X({ "--rm-today-pos": String(e.model.todayPosition) })
      }, null, 4)) : R("", !0),
      (l(), u("svg", Xo, [
        (l(!0), u(A, null, L(U.value, (x) => (l(), u("path", {
          key: x.id,
          d: x.d,
          class: Y([`rm-edge--${x.kind}`, { "is-hot": x.hot }])
        }, null, 10, Ho))), 128))
      ]))
    ], 6));
  }
});
function we(e, n) {
  const t = e, o = t?.response?.data?.error ?? t?.data?.error, r = typeof o == "string" && o ? o : typeof t?.message == "string" && t.message && !/status code|request failed/i.test(t.message) ? t.message : "";
  return r ? /nothing to undo/i.test(r) ? "Nothing to undo." : /nothing to redo/i.test(r) ? "Nothing to redo." : r : n;
}
class Go {
  constructor(n) {
    this.roadmapId = n;
  }
  base() {
    return `/api/v1/workspace/roadmaps/${encodeURIComponent(this.roadmapId)}`;
  }
  /** The full snapshot: settings, every collection, current period, history position. */
  async state() {
    try {
      const { data: n } = await ke.get(this.base());
      if (!n.success) throw new Error(n.error || "failed to load the roadmap");
      return n.roadmap;
    } catch (n) {
      throw new Error(we(n, "Couldn’t load the roadmap."));
    }
  }
  /** One validated batch; the whole batch fails or the whole batch lands. */
  async apply(n) {
    try {
      const { data: t } = await ke.post(`${this.base()}/apply`, { commands: n });
      if (!t.success) throw new Error(t.error || "apply failed");
      return t.roadmap;
    } catch (t) {
      throw new Error(we(t, "Couldn’t save the change."));
    }
  }
  async undo() {
    try {
      const { data: n } = await ke.post(`${this.base()}/undo`, {});
      if (!n.success) throw new Error(n.error || "undo failed");
      return n.roadmap;
    } catch (n) {
      throw new Error(we(n, "Nothing to undo."));
    }
  }
  async redo() {
    try {
      const { data: n } = await ke.post(`${this.base()}/redo`, {});
      if (!n.success) throw new Error(n.error || "redo failed");
      return n.roadmap;
    } catch (n) {
      throw new Error(we(n, "Nothing to redo."));
    }
  }
}
function re() {
  const e = globalThis.crypto;
  return e && typeof e.randomUUID == "function" ? e.randomUUID() : `id-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
function He(e) {
  const n = { id: e.id || re(), title: e.title };
  return e.description && (n.description = e.description), e.color && (n.color = e.color), e.icon && (n.icon = e.icon), e.sortOrder !== void 0 && (n.sort_order = e.sortOrder), { type: q.LAYER_ADDED, body: n };
}
function Wo(e, n) {
  return { type: q.LAYER_UPDATED, body: { id: e, ...n } };
}
function Jo(e) {
  return { type: q.LAYER_REMOVED, body: { id: e } };
}
function Qo(e) {
  const n = { id: e.id || re(), title: e.title };
  return e.description && (n.description = e.description), e.sortOrder !== void 0 && (n.sort_order = e.sortOrder), { type: q.OUTCOME_ADDED, body: n };
}
function Zo(e, n) {
  return { type: q.OUTCOME_UPDATED, body: { id: e, ...n } };
}
function es(e) {
  return { type: q.OUTCOME_REMOVED, body: { id: e } };
}
function ts(e) {
  const n = { id: e.id || re(), title: e.title, layer_id: e.layerId };
  return e.description && (n.description = e.description), e.outcomeId && (n.outcome_id = e.outcomeId), e.status && (n.status = e.status), e.confidence && (n.confidence = e.confidence), e.size && (n.size = e.size), e.startPeriod && (n.start_period = e.startPeriod), e.span !== void 0 && (n.span = e.span), e.progress !== void 0 && (n.progress = e.progress), e.owner && (n.owner = e.owner), e.tags && (n.tags = e.tags), e.properties && (n.properties = e.properties), e.sortOrder !== void 0 && (n.sort_order = e.sortOrder), { type: q.INITIATIVE_ADDED, body: n };
}
function ns(e, n) {
  return { type: q.INITIATIVE_UPDATED, body: { id: e, ...n } };
}
function is(e, n) {
  const t = { id: e };
  return n.startPeriod !== void 0 && (t.start_period = n.startPeriod), n.span !== void 0 && (t.span = Math.max(1, Math.round(n.span))), n.layerId !== void 0 && (t.layer_id = n.layerId), { type: q.INITIATIVE_UPDATED, body: t };
}
function os(e) {
  return { type: q.INITIATIVE_REMOVED, body: { id: e } };
}
function je(e) {
  const n = { id: e.id || re(), from_id: e.fromId, to_id: e.toId };
  return e.kind && (n.kind = e.kind), e.note && (n.note = e.note), { type: q.DEPENDENCY_ADDED, body: n };
}
function ss(e, n) {
  return { type: q.DEPENDENCY_UPDATED, body: { id: e, ...n } };
}
function Ge(e) {
  return { type: q.DEPENDENCY_REMOVED, body: { id: e } };
}
function rs(e) {
  const n = { id: e.id || re(), title: e.title, period: e.period };
  return e.description && (n.description = e.description), e.layerId && (n.layer_id = e.layerId), e.initiativeIds && (n.initiative_ids = e.initiativeIds), { type: q.MILESTONE_ADDED, body: n };
}
function We(e, n) {
  return { type: q.MILESTONE_UPDATED, body: { id: e, ...n } };
}
function ls(e) {
  return { type: q.MILESTONE_REMOVED, body: { id: e } };
}
function Me(e) {
  return { type: q.SETTINGS_UPDATED, body: { settings: { ...e } } };
}
function as(e, n) {
  return { type: q.LENS_STATE_SET, body: { lens: e, state: n } };
}
const rt = 2;
function ds(e, n, t) {
  if (e.status === "done" || e.status === "dropped") return "past";
  const o = Q(e.start_period, t), r = Q(n, t);
  return o === null || r === null || o > r + rt ? "later" : o <= r ? "now" : "next";
}
const Je = [
  { horizon: "now", title: "Now", hint: "in flight or next up" },
  { horizon: "next", title: "Next", hint: "after current work lands" },
  { horizon: "later", title: "Later", hint: "directionally right, not scheduled" }
];
function us(e, n = {}) {
  const t = e.settings.period_kind;
  return (n.includePast ? [...Je, { horizon: "past", title: "Shipped", hint: "done or dropped" }] : Je).map((r) => {
    const s = e.initiatives.filter((m) => ds(m, e.current_period, t) === r.horizon), y = [];
    for (const m of e.layers) {
      const v = s.filter((p) => p.layer_id === m.id);
      v.length && y.push({ layer: m, initiatives: v });
    }
    return { ...r, groups: y, count: s.length };
  });
}
function cs(e, n, t) {
  const o = Q(n, t);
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
  const o = t.delays ?? fs, r = t.setTimer ?? setTimeout, s = t.clearTimer ?? ((C) => clearTimeout(C));
  let y = !0, m = 0, v = null;
  function p() {
    v !== null && (s(v), v = null);
  }
  function g() {
    m += 1, p(), t.refresh();
  }
  function k() {
    const C = ++m, P = t.fingerprint();
    p();
    const N = async (U) => {
      await t.refresh(), !(!y || C !== m) && t.fingerprint() === P && (U >= o.length || (v = r(() => {
        v = null, N(U + 1);
      }, o[U])));
    };
    N(0);
  }
  const _ = [];
  try {
    _.push(t.subscribe(vs(e, n), g)), _.push(t.subscribe(ms(e), k));
  } catch (C) {
    y = !1, p();
    for (const P of _)
      try {
        P();
      } catch {
      }
    throw C;
  }
  return () => {
    y = !1, m += 1, p();
    const C = [];
    for (const P of _)
      try {
        P();
      } catch (N) {
        C.push(N);
      }
    if (C.length) throw new AggregateError(C, "Couldn’t close live updates.");
  };
}
const ys = ["start_period", "span", "layer_id"];
function hs(e, n, t) {
  for (const o of n) {
    if (o.type !== q.INITIATIVE_UPDATED) continue;
    const r = String(o.body.id || "");
    if (!r) continue;
    const s = {};
    for (const y of ys)
      if (o.body[y] !== void 0) {
        if (y === "span") {
          const m = Number(o.body.span);
          Number.isFinite(m) && (s.span = m);
          continue;
        }
        s[y] = String(o.body[y]);
      }
    Object.keys(s).length && e.set(r, { revision: t, placement: s });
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
  const o = new Set((e.initiatives || []).map((s) => s.id));
  for (const s of [...n.keys()]) o.has(s) || n.delete(s);
  if (!n.size) return e;
  const r = (e.initiatives || []).map((s) => {
    const y = n.get(s.id);
    return y ? t && gs(s, y.placement) ? (n.delete(s.id), s) : { ...s, ...y.placement } : s;
  });
  return { ...e, initiatives: r };
}
const ws = /* @__PURE__ */ new Set(["INPUT", "TEXTAREA", "SELECT"]);
function Oe(e) {
  const n = e?.tagName;
  return typeof n == "string" && ws.has(n.toUpperCase());
}
function $s(e) {
  if (Oe(e.target)) return null;
  const n = !!(e.ctrlKey || e.metaKey);
  return n && (e.key === "z" || e.key === "Z") ? e.shiftKey ? "redo" : "undo" : n && (e.key === "y" || e.key === "Y") ? "redo" : e.key === "Delete" || e.key === "Backspace" ? "delete" : e.key === "Escape" ? "escape" : null;
}
function _s(e) {
  if (Oe(e.target) || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return null;
  const n = Number(e.key);
  return !Number.isInteger(n) || n < 1 || n > Te.length ? null : Te[n - 1];
}
function Es(e, n = "requires") {
  const t = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
  for (const r of e || []) {
    if (n === "requires" && r.kind !== "requires" || !r.from_id || !r.to_id) continue;
    const s = t.get(r.to_id) || [];
    s.push(r.from_id), t.set(r.to_id, s);
    const y = o.get(r.from_id) || [];
    y.push(r.to_id), o.set(r.from_id, y);
  }
  return { needs: t, unlocks: o };
}
function Ne(e, n, t) {
  const o = /* @__PURE__ */ new Set(), r = [...n.get(e) || []];
  for (; r.length; ) {
    const s = r.shift();
    s === e || o.has(s) || (o.add(s), t && r.push(...n.get(s) || []));
  }
  return o;
}
const Cs = { selected: "", needs: /* @__PURE__ */ new Set(), unlocks: /* @__PURE__ */ new Set(), chain: /* @__PURE__ */ new Set() };
function xs(e, n, t = !1) {
  if (!e) return Cs;
  const o = Ne(e, n.needs, t), r = Ne(e, n.unlocks, t), s = /* @__PURE__ */ new Set([e, ...o, ...r]);
  return { selected: e, needs: o, unlocks: r, chain: s };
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
}, Ls = { class: "rm-window" }, Os = ["value"], Ps = ["value"], Rs = ["disabled"], Ks = ["disabled"], zs = {
  key: 0,
  class: "rm-error",
  role: "status"
}, Us = { class: "rm-body" }, Bs = { class: "rm-stage" }, Ys = {
  key: 0,
  class: "rm-status"
}, Vs = {
  key: 1,
  class: "rm-foot"
}, qs = { key: 0 }, Fs = /* @__PURE__ */ te({
  __name: "RoadmapApp",
  setup(e) {
    const n = Tt(), t = S(() => n.value?.entryId || ""), o = S(() => (n.value?.mode || "preview") === "full"), r = S(() => o.value && !n.value?.readOnly), s = F(null), y = F(!0), m = F(""), v = F("timeline"), p = F(null), g = F(!0), k = F(null), _ = F(null), C = F(null), P = F({}), N = /* @__PURE__ */ new Map();
    let U = 0, b = 0, w = !1, T = Promise.resolve();
    const d = S(() => new Go(t.value)), h = ["var(--p-text-muted-color)", "var(--p-primary-color)", "color-mix(in srgb, var(--p-primary-color) 70%, var(--p-text-color))", "color-mix(in srgb, var(--p-primary-color) 55%, var(--p-text-color))", "color-mix(in srgb, var(--p-primary-color) 85%, var(--p-text-color))"], Z = ["Platform", "Product", "Cloud", "Services", "Monetization"];
    function ne(a, c) {
      return P.value[a]?.[c] === !0;
    }
    function le(a, c) {
      const f = { ...P.value[a] || {}, [c]: !ne(a, c) };
      P.value = { ...P.value, [a]: f };
    }
    const ue = S(() => ne("timeline", "dropped")), ce = S(() => ne("horizons", "past")), ve = S(() => ne("strata", "informs")), fe = S(() => ne("strata", "critical")), E = S(() => ne("outcomes", "progress")), $ = S(() => Es(s.value?.dependencies || [])), x = S(() => p.value?.kind === "initiative" ? p.value.id : null), D = S(() => xs(x.value, $.value, v.value === "strata")), j = S(() => s.value ? Mo(s.value, { includeDropped: ue.value }) : null), O = S(() => s.value ? us(s.value, { includePast: ce.value }) : []), W = S(() => {
      if (!(!s.value || !fe.value))
        return new Map(Ds(s.value.initiatives.map((a) => a.id), $.value).map((a) => [a.id, a.score]));
    }), lt = S(() => s.value ? mo(s.value, { includeDropped: ue.value, rank: W.value }) : []), at = S(() => fo(s.value?.dependencies || [], { includeInforms: ve.value })), dt = S(() => s.value ? Ji(s.value, { sortByProgress: E.value }) : []), ut = S(() => (s.value?.layers.length || 0) > 0), ct = S(() => {
      const a = j.value;
      return !a || !a.columns.length ? "" : `${a.columns[0].label} – ${a.columns[a.columns.length - 1].label}`;
    }), vt = {
      timeline: "tabler:timeline",
      horizons: "tabler:layout-columns",
      strata: "tabler:stack-2",
      outcomes: "tabler:target-arrow"
    };
    function Ee(a, c = !1) {
      const f = s.value?.seq;
      if (c && typeof a.seq == "number" && typeof f == "number" && a.seq < f)
        return !1;
      const M = ks(a, N, c), V = M.settings || qe;
      return s.value = {
        entry_id: M.entry_id || t.value,
        thread_id: M.thread_id || "",
        seq: typeof M.seq == "number" ? M.seq : void 0,
        settings: {
          period_kind: V.period_kind || "quarter",
          origin: V.origin || "",
          columns: Math.max(1, Number(V.columns) || qe.columns),
          default_lens: V.default_lens || "timeline",
          lens_state: V.lens_state || {}
        },
        current_period: M.current_period || "",
        current_position: typeof M.current_position == "number" ? M.current_position : void 0,
        layers: M.layers || [],
        outcomes: M.outcomes || [],
        initiatives: M.initiatives || [],
        dependencies: M.dependencies || [],
        milestones: M.milestones || [],
        counts: M.counts || { layers: 0, outcomes: 0, initiatives: 0, dependencies: 0, milestones: 0 },
        can_undo: M.can_undo === !0,
        can_redo: M.can_redo === !0
      }, w || (w = !0, P.value = s.value.settings.lens_state, v.value = o.value ? s.value.settings.default_lens : "timeline"), p.value && !mt(p.value) && (p.value = null), !0;
    }
    function mt(a) {
      const c = s.value;
      return c ? {
        initiative: c.initiatives,
        dependency: c.dependencies,
        milestone: c.milestones,
        layer: c.layers,
        outcome: c.outcomes
      }[a.kind].some((M) => M.id === a.id) : !1;
    }
    async function Ce(a = !1) {
      if (!t.value) {
        m.value = "entry id required", y.value = !1;
        return;
      }
      const c = ++b;
      try {
        const f = await d.value.state();
        if (c !== b) return;
        Ee(f, a), m.value = "";
      } catch (f) {
        if (c !== b) return;
        m.value = f instanceof Error ? f.message : "Couldn’t load the roadmap.";
      } finally {
        c === b && (y.value = !1);
      }
    }
    function Pe(a) {
      const c = T.then(a);
      return T = c.catch((f) => {
        m.value = f instanceof Error ? f.message : "Couldn’t save the change.";
      }), c;
    }
    async function ft(a, c = {}) {
      try {
        const f = await d.value.apply(a);
        b += 1, Ee(f), m.value = "";
      } catch (f) {
        c.moveRevision !== void 0 && (bs(N, c.moveRevision), await Ce()), m.value = f instanceof Error ? f.message : "Couldn’t save the change.";
      }
    }
    function ee(a, c = {}) {
      return !r.value || !a.length ? Promise.resolve() : Pe(() => ft(a, c));
    }
    async function pt(a) {
      const c = s.value;
      if (c && !(a === "undo" && !c.can_undo) && !(a === "redo" && !c.can_redo))
        try {
          N.clear();
          const f = a === "undo" ? await d.value.undo() : await d.value.redo();
          b += 1, Ee(f), m.value = "";
        } catch (f) {
          m.value = f instanceof Error ? f.message : `Couldn’t ${a}.`;
        }
    }
    function be(a) {
      return r.value ? Pe(() => pt(a)) : Promise.resolve();
    }
    function ie(a, c) {
      const f = p.value;
      p.value = f && f.kind === a && f.id === c ? null : { kind: a, id: c }, p.value && (g.value = !0), _.value = null;
    }
    function Re(a) {
      v.value = a;
    }
    const Ke = S(() => s.value?.settings.default_lens === v.value);
    function yt() {
      Ke.value || ee([Me({ default_lens: v.value })]);
    }
    function ht() {
      ee([as(v.value, P.value[v.value] || {})]);
    }
    async function bt() {
      k.value = null, await ye(), C.value?.focus();
    }
    function gt(a) {
      k.value = {
        x: a.clientX,
        y: a.clientY,
        items: [
          { label: "Set as default lens", action: yt, disabled: Ke.value },
          { label: "Remember view", action: ht }
        ]
      };
    }
    function kt(a, c, f) {
      ee([{
        initiative: ns,
        dependency: ss,
        milestone: We,
        layer: Wo,
        outcome: Zo
      }[a](c, f)]);
    }
    function wt(a, c) {
      const f = s.value;
      if (!f) return [];
      if (a !== "initiative")
        return [{
          dependency: Ge,
          milestone: ls,
          layer: Jo,
          outcome: es
        }[a](c)];
      const M = [];
      for (const V of f.dependencies)
        (V.from_id === c || V.to_id === c) && M.push(Ge(V.id));
      for (const V of f.milestones)
        V.initiative_ids.includes(c) && M.push(We(V.id, { initiative_ids: V.initiative_ids.filter((de) => de !== c) }));
      return M.push(os(c)), M;
    }
    function xe(a, c) {
      const f = wt(a, c);
      f.length && (p.value?.id === c && (p.value = null), ee(f));
    }
    function ze(a, c) {
      const f = is(a, c), M = ++U;
      hs(N, [f], M), ee([f], { moveRevision: M });
    }
    function Ue(a) {
      const c = s.value;
      if (!c || !c.layers.length) return;
      const f = re(), M = a || (x.value ? c.initiatives.find((V) => V.id === x.value)?.layer_id : "") || c.layers[0].id;
      ee([ts({ id: f, title: "New initiative", layerId: M, startPeriod: c.current_period, status: "idea" })]), ie("initiative", f);
    }
    function Be() {
      const a = s.value;
      if (!a) return;
      const c = re(), f = a.layers.reduce((M, V) => Math.max(M, V.sort_order), -1) + 1;
      ee([He({ id: c, title: "New layer", color: h[f % h.length], sortOrder: f })]), ie("layer", c);
    }
    function $t() {
      const a = Z.map((c, f) => He({ title: c, color: h[f % h.length], sortOrder: f }));
      ee(a);
    }
    function _t() {
      const a = s.value;
      if (!a) return;
      const c = re();
      ee([Qo({ id: c, title: "New outcome", sortOrder: a.outcomes.length })]), ie("outcome", c);
    }
    function Et() {
      const a = s.value;
      if (!a || !a.current_period) return;
      const c = re();
      ee([rs({ id: c, title: "New milestone", period: a.current_period })]), ie("milestone", c);
    }
    function Ye(a) {
      const c = s.value;
      if (!c) return;
      const f = Xt(c.settings.origin, a, c.settings.period_kind);
      f && ee([Me({ origin: f })]);
    }
    function Ct(a) {
      const c = Math.max(1, Math.round(Number(a.target.value) || 0));
      ee([Me({ columns: c })]);
    }
    function xt(a, c) {
      const f = s.value;
      if (!f) return;
      const M = cs(c, f.current_period, f.settings.period_kind);
      M !== null && (ie("initiative", a), _.value = { id: a, horizon: c, period: he(M, f.settings.period_kind) });
    }
    function It() {
      const a = _.value;
      a && (_.value = null, ze(a.id, { startPeriod: a.period }));
    }
    function ge(a, c, f) {
      if (!r.value) return;
      const M = [{ label: "Open in panel", action: () => ie(c, f) }];
      if (c === "initiative") {
        const V = s.value, de = x.value;
        de && de !== f && (M.push({ label: `Make “${Ve(de)}” need this`, action: () => void ee([je({ fromId: f, toId: de })]) }), M.push({ label: `Make this need “${Ve(de)}”`, action: () => void ee([je({ fromId: de, toId: f })]) })), V && M.push({ label: "Add initiative in this layer", action: () => Ue(V.initiatives.find((St) => St.id === f)?.layer_id) });
      }
      M.push({ label: `Remove ${c}`, action: () => xe(c, f), danger: !0 }), k.value = { x: a.clientX, y: a.clientY, items: M };
    }
    function Ve(a) {
      return s.value?.initiatives.find((c) => c.id === a)?.title || a;
    }
    function Dt(a) {
      k.value = {
        x: a.clientX,
        y: a.clientY,
        items: [
          { label: "Initiative", action: () => Ue() },
          { label: "Layer", action: () => Be() },
          { label: "Outcome", action: () => _t() },
          { label: "Milestone", action: () => Et() }
        ]
      };
    }
    function ae(a) {
      a.preventDefault(), a.stopPropagation();
    }
    function Mt(a) {
      if (!o.value) return;
      if (Oe(a.target)) {
        if (a.key === "Escape") {
          const M = a.target;
          typeof M.blur == "function" && M.blur(), ae(a);
        }
        return;
      }
      const c = _s({ key: a.key, ctrlKey: a.ctrlKey, metaKey: a.metaKey, shiftKey: a.shiftKey, altKey: a.altKey, target: a.target });
      if (c) {
        ae(a), Re(c);
        return;
      }
      const f = $s({ key: a.key, ctrlKey: a.ctrlKey, metaKey: a.metaKey, shiftKey: a.shiftKey, target: a.target });
      !r.value && ["undo", "redo", "delete"].includes(f || "") || (f === "undo" ? (ae(a), be("undo")) : f === "redo" ? (ae(a), be("redo")) : f === "delete" ? p.value && (ae(a), xe(p.value.kind, p.value.id)) : f === "escape" && (k.value ? (ae(a), k.value = null) : _.value ? (ae(a), _.value = null) : p.value && (ae(a), p.value = null)));
    }
    let Ie = [];
    return Qe(async () => {
      await Ce();
      const a = s.value?.thread_id;
      if (a)
        try {
          Ie.push(ps(a, cn, {
            subscribe: Nt,
            refresh: () => Ce(!0),
            fingerprint: () => s.value ? JSON.stringify(s.value) : ""
          }));
        } catch {
          m.value = "Live updates are unavailable. Reload to read the latest roadmap.";
        }
    }), $e(() => {
      const a = [];
      for (const c of Ie)
        try {
          c();
        } catch (f) {
          a.push(f);
        }
      if (Ie = [], a.length) throw new AggregateError(a, "Couldn’t close live updates.");
    }), (a, c) => (l(), u("div", {
      ref_key: "rootEl",
      ref: C,
      class: Y(["rm", { "rm--preview": !o.value }]),
      tabindex: "0",
      onKeydown: Mt
    }, [
      i("header", Ms, [
        i("span", Ss, [
          B(z(J), {
            icon: "tabler:map-2",
            "aria-hidden": "true"
          }),
          c[13] || (c[13] = i("span", null, "Roadmap", -1))
        ]),
        o.value ? (l(), u("nav", Ts, [
          (l(!0), u(A, null, L(z(Te), (f) => (l(), u("button", {
            key: f,
            class: Y(["rm-lens-btn", { "is-active": v.value === f }]),
            "aria-pressed": v.value === f,
            title: `${f[0].toUpperCase() + f.slice(1)} lens`,
            "aria-label": `${f[0].toUpperCase() + f.slice(1)} lens`,
            onClick: (M) => Re(f)
          }, [
            B(z(J), {
              icon: vt[f],
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            i("span", null, I(f[0].toUpperCase() + f.slice(1)), 1)
          ], 10, Ns))), 128))
        ])) : R("", !0),
        c[15] || (c[15] = i("span", { class: "rm-spacer" }, null, -1)),
        o.value && s.value ? (l(), u("div", As, [
          v.value === "timeline" ? (l(), u(A, { key: 0 }, [
            i("button", {
              class: "rm-icon-btn",
              title: "Earlier window",
              "aria-label": "Earlier window",
              onClick: c[0] || (c[0] = (f) => Ye(-1))
            }, [
              B(z(J), {
                icon: "tabler:chevron-left",
                "aria-hidden": "true"
              })
            ]),
            i("span", Ls, I(ct.value), 1),
            i("button", {
              class: "rm-icon-btn",
              title: "Later window",
              "aria-label": "Later window",
              onClick: c[1] || (c[1] = (f) => Ye(1))
            }, [
              B(z(J), {
                icon: "tabler:chevron-right",
                "aria-hidden": "true"
              })
            ]),
            i("select", {
              class: "rm-select",
              value: s.value.settings.columns,
              title: "Visible periods",
              "aria-label": "Visible periods",
              onChange: Ct
            }, [
              (l(), u(A, null, L([3, 4, 5, 6, 8, 12], (f) => i("option", {
                key: f,
                value: f
              }, I(f) + " cols", 9, Ps)), 64))
            ], 40, Os),
            i("button", {
              class: Y(["rm-chip-btn", { "is-on": ue.value }]),
              onClick: c[2] || (c[2] = (f) => le("timeline", "dropped"))
            }, "Dropped", 2)
          ], 64)) : v.value === "horizons" ? (l(), u("button", {
            key: 1,
            class: Y(["rm-chip-btn", { "is-on": ce.value }]),
            onClick: c[3] || (c[3] = (f) => le("horizons", "past"))
          }, "Shipped", 2)) : v.value === "strata" ? (l(), u(A, { key: 2 }, [
            i("button", {
              class: Y(["rm-chip-btn", { "is-on": ve.value }]),
              onClick: c[4] || (c[4] = (f) => le("strata", "informs"))
            }, "Informs", 2),
            i("button", {
              class: Y(["rm-chip-btn", { "is-on": fe.value }]),
              onClick: c[5] || (c[5] = (f) => le("strata", "critical"))
            }, "Critical", 2)
          ], 64)) : (l(), u("button", {
            key: 3,
            class: Y(["rm-chip-btn", { "is-on": E.value }]),
            onClick: c[6] || (c[6] = (f) => le("outcomes", "progress"))
          }, "Sort by progress", 2)),
          i("button", {
            class: "rm-icon-btn rm-more-btn",
            title: "View options",
            "aria-label": "View options",
            onClick: gt
          }, [
            B(z(J), {
              icon: "tabler:dots",
              "aria-hidden": "true"
            })
          ]),
          c[14] || (c[14] = i("span", { class: "rm-vsep" }, null, -1)),
          r.value ? (l(), u("button", {
            key: 4,
            class: "rm-icon-btn",
            title: "Add",
            "aria-label": "Add",
            onClick: Dt
          }, [
            B(z(J), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            })
          ])) : R("", !0),
          r.value ? (l(), u("button", {
            key: 5,
            class: "rm-icon-btn",
            disabled: !s.value.can_undo,
            title: "Undo",
            "aria-label": "Undo",
            onClick: c[7] || (c[7] = (f) => be("undo"))
          }, [
            B(z(J), {
              icon: "tabler:arrow-back-up",
              "aria-hidden": "true"
            })
          ], 8, Rs)) : R("", !0),
          r.value ? (l(), u("button", {
            key: 6,
            class: "rm-icon-btn",
            disabled: !s.value.can_redo,
            title: "Redo",
            "aria-label": "Redo",
            onClick: c[8] || (c[8] = (f) => be("redo"))
          }, [
            B(z(J), {
              icon: "tabler:arrow-forward-up",
              "aria-hidden": "true"
            })
          ], 8, Ks)) : R("", !0),
          i("button", {
            class: Y(["rm-icon-btn", { "is-on": g.value }]),
            title: "Toggle panel",
            "aria-label": "Toggle panel",
            onClick: c[9] || (c[9] = (f) => g.value = !g.value)
          }, [
            B(z(J), {
              icon: "tabler:layout-sidebar-right",
              "aria-hidden": "true"
            })
          ], 2)
        ])) : R("", !0)
      ]),
      m.value ? (l(), u("div", zs, [
        i("span", null, I(m.value), 1),
        i("button", {
          class: "rm-icon-btn",
          title: "Dismiss",
          "aria-label": "Dismiss",
          onClick: c[10] || (c[10] = (f) => m.value = "")
        }, [
          B(z(J), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ])
      ])) : R("", !0),
      i("div", Us, [
        i("main", Bs, [
          y.value ? (l(), u("p", Ys, "Loading the roadmap…")) : s.value && !ut.value ? (l(), se(zt, {
            key: 1,
            editable: r.value,
            starter: Z,
            onAddLayer: Be,
            onAddStarter: $t
          }, null, 8, ["editable"])) : s.value && v.value === "timeline" && j.value ? (l(), se(jo, {
            key: 2,
            state: s.value,
            model: j.value,
            "selected-id": x.value,
            trace: D.value,
            editable: r.value,
            compact: !o.value,
            onSelect: ie,
            onPlace: ze,
            onContext: ge
          }, null, 8, ["state", "model", "selected-id", "trace", "editable", "compact"])) : s.value && v.value === "horizons" ? (l(), se(rn, {
            key: 3,
            columns: O.value,
            "period-kind": s.value.settings.period_kind,
            "selected-id": x.value,
            trace: D.value,
            editable: r.value,
            onSelect: ie,
            onSchedule: xt,
            onContext: ge
          }, null, 8, ["columns", "period-kind", "selected-id", "trace", "editable"])) : s.value && v.value === "strata" ? (l(), se(Eo, {
            key: 4,
            bands: lt.value,
            edges: at.value,
            "selected-id": x.value,
            trace: D.value,
            ranks: W.value,
            onSelect: ie,
            onContext: ge
          }, null, 8, ["bands", "edges", "selected-id", "trace", "ranks"])) : s.value ? (l(), se(co, {
            key: 5,
            cards: dt.value,
            layers: s.value.layers,
            "period-kind": s.value.settings.period_kind,
            "selected-id": x.value,
            trace: D.value,
            onSelect: ie,
            onContext: ge
          }, null, 8, ["cards", "layers", "period-kind", "selected-id", "trace"])) : R("", !0)
        ]),
        o.value && g.value && s.value ? (l(), se(Gi, {
          key: 0,
          state: s.value,
          selection: p.value,
          trace: D.value,
          editable: r.value,
          suggestion: _.value,
          onPatch: kt,
          onRemove: xe,
          onSelect: ie,
          onApplySuggestion: It,
          onDismissSuggestion: c[11] || (c[11] = (f) => _.value = null),
          onClose: c[12] || (c[12] = (f) => g.value = !1)
        }, null, 8, ["state", "selection", "trace", "editable", "suggestion"])) : R("", !0)
      ]),
      !o.value && s.value ? (l(), u("footer", Vs, [
        i("span", null, I(s.value.counts.initiatives) + " initiatives across " + I(s.value.counts.layers) + " layers", 1),
        s.value.current_period ? (l(), u("span", qs, I(z(_e)(s.value.current_period, s.value.settings.period_kind)), 1)) : R("", !0)
      ])) : R("", !0),
      k.value ? (l(), se(Lt, {
        key: 2,
        x: k.value.x,
        y: k.value.y,
        items: k.value.items,
        onClose: bt
      }, null, 8, ["x", "y", "items"])) : R("", !0)
    ], 34));
  }
}), Ws = {
  rootComponent: Fs
};
export {
  Ws as mountConfig
};
//# sourceMappingURL=lazy-mount-Bd9M9uzp.js.map
