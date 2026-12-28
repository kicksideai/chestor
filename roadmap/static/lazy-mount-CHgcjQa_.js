import { defineComponent as re, ref as H, watch as pe, nextTick as be, onMounted as Ze, onBeforeUnmount as Ee, openBlock as d, createElementBlock as v, withModifiers as R, createElementVNode as o, normalizeStyle as J, Fragment as O, renderList as L, normalizeClass as Y, toDisplayString as D, createVNode as U, unref as s, createTextVNode as ue, createCommentVNode as B, withKeys as Q, reactive as Nt, computed as N, createBlock as de } from "vue";
import { Icon as ne } from "@iconify/vue";
import { u as At } from "./wc-runtime-soyJW63L.js";
import { api as $e, on as Ot } from "@wippy-fe/proxy";
const Lt = ["disabled", "onClick"], Pt = /* @__PURE__ */ re({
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
      const k = l.value?.getBoundingClientRect(), w = a.value?.getBoundingClientRect();
      if (!k || !w) return;
      const E = Math.max(0, Math.min(t.x - k.left, k.width - w.width)), I = Math.max(0, Math.min(t.y - k.top, k.height - w.height));
      u.value = { left: `${E}px`, top: `${I}px`, visibility: "visible" };
    }
    pe(() => [t.x, t.y], () => {
      be($);
    }), Ze(() => {
      be($), window.addEventListener("resize", $);
    }), Ee(() => window.removeEventListener("resize", $));
    const h = n;
    function y(k) {
      k.action(), h("close");
    }
    return (k, w) => (d(), v("div", {
      ref_key: "layer",
      ref: l,
      class: "rm-ctx-overlay",
      onClick: w[2] || (w[2] = (E) => h("close")),
      onContextmenu: w[3] || (w[3] = R((E) => h("close"), ["prevent"]))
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
        (d(!0), v(O, null, L(e.items, (E, I) => (d(), v("button", {
          key: I,
          class: Y(["rm-ctx-item", { "rm-ctx-danger": E.danger }]),
          disabled: E.disabled,
          onClick: (C) => y(E)
        }, D(E.label), 11, Lt))), 128))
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
      U(s(ne), {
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
          U(s(ne), {
            icon: "tabler:plus",
            "aria-hidden": "true"
          }),
          a[2] || (a[2] = ue("Add a layer ", -1))
        ]),
        o("button", {
          class: "rm-btn",
          onClick: a[1] || (a[1] = (u) => t("add-starter"))
        }, [
          U(s(ne), {
            icon: "tabler:stack-2",
            "aria-hidden": "true"
          }),
          ue("Add " + D(e.starter.length) + " starter layers ", 1)
        ])
      ])) : B("", !0),
      e.editable ? (d(), v("p", Kt, D(e.starter.join(" · ")), 1)) : (d(), v("p", Ft, "Open this roadmap in full mode to add one."))
    ]));
  }
}), Ut = ["title", "aria-label"], Oe = /* @__PURE__ */ re({
  __name: "ConfidenceMeter",
  props: {
    confidence: {}
  },
  setup(e) {
    return (n, t) => (d(), v("span", {
      class: Y(["rm-conf", `rm-conf--${e.confidence}`]),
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
      class: Y(["rm-st", `rm-st--${e.status}`]),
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
function Le(e, n) {
  const t = (n === "month" ? Ht : Xt).exec(String(e || ""));
  return t ? { year: Number(t[1]), unit: Number(t[2]) } : null;
}
function ie(e, n) {
  const t = Le(e, n);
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
  const t = Le(e, n);
  if (!t) return e || "—";
  const l = `’${String(t.year % 100).padStart(2, "0")}`;
  return n === "month" ? `${et[t.unit - 1]} ${l}` : `Q${t.unit} ${l}`;
}
function Te(e, n) {
  const t = Le(e, n);
  return t ? n === "month" ? `${et[t.unit - 1]} ${t.year}` : `Q${t.unit} ${t.year}` : e || "—";
}
function nt(e, n, t, l = 4) {
  const a = ie(e, t);
  if (a === null) return [];
  const u = Math.max(1, Math.floor(n) || 0), $ = [];
  for (let h = -l; h < u + l; h++) $.push(ge(a + h, t));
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
    function a(y) {
      return t.trace.selected ? {
        "is-sel": y === t.trace.selected,
        "is-need": t.trace.needs.has(y),
        "is-unlock": t.trace.unlocks.has(y),
        "is-dim": !t.trace.chain.has(y)
      } : {};
    }
    function u(y, k) {
      t.editable && (y.dataTransfer?.setData("text/plain", k.id), y.dataTransfer && (y.dataTransfer.effectAllowed = "move"));
    }
    function $(y, k) {
      if (!t.editable) return;
      const w = y.dataTransfer?.getData("text/plain") || "";
      w && l("schedule", w, k);
    }
    function h(y) {
      return { "--rm-layer": y.color || "var(--rm-accent)" };
    }
    return (y, k) => (d(), v("div", Wt, [
      (d(!0), v(O, null, L(e.columns, (w) => (d(), v("section", {
        key: w.horizon,
        class: Y(["rm-hz-col", { "is-droppable": e.editable }]),
        onDragover: k[0] || (k[0] = R(() => {
        }, ["prevent"])),
        onDrop: R((E) => $(E, w.horizon), ["prevent"])
      }, [
        o("header", Qt, [
          o("b", null, D(w.title), 1),
          o("span", null, D(w.hint), 1),
          o("em", null, D(w.count), 1)
        ]),
        (d(!0), v(O, null, L(w.groups, (E) => (d(), v(O, {
          key: E.layer.id
        }, [
          o("div", Zt, D(E.layer.title), 1),
          (d(!0), v(O, null, L(E.initiatives, (I) => (d(), v("article", {
            key: I.id,
            class: Y(["rm-card", [a(I.id), { "rm-card--low": I.confidence === "low" }]]),
            style: J(h(E.layer)),
            role: "button",
            tabindex: "0",
            draggable: e.editable,
            onDragstart: (C) => u(C, I),
            onClick: (C) => l("select", "initiative", I.id),
            onKeydown: [
              Q(R((C) => l("select", "initiative", I.id), ["prevent"]), ["enter"]),
              Q(R((C) => l("select", "initiative", I.id), ["prevent"]), ["space"])
            ],
            onContextmenu: R((C) => l("context", C, "initiative", I.id), ["prevent"])
          }, [
            o("div", tn, [
              U(ye, {
                status: I.status,
                color: E.layer.color
              }, null, 8, ["status", "color"]),
              o("span", null, D(I.title), 1)
            ]),
            o("div", nn, [
              o("span", on, [
                o("i", {
                  class: "rm-dot",
                  style: J({ "--rm-dot-color": E.layer.color || "var(--rm-accent)" })
                }, null, 4),
                ue(D(E.layer.title), 1)
              ]),
              o("span", sn, D(I.size), 1),
              U(Oe, {
                confidence: I.confidence
              }, null, 8, ["confidence"]),
              I.start_period ? (d(), v("span", rn, D(s(Ce)(I.start_period, e.periodKind)), 1)) : B("", !0)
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
    ([w, E], [I]) => {
      if (w !== I) {
        t = !1, l = !1, a = [], n.value = E;
        return;
      }
      const C = a.indexOf(E);
      C >= 0 && a.splice(0, C + 1), !t && !l && a.length === 0 && (n.value = E);
    }
  );
  function u() {
    t = !0;
  }
  function $(w) {
    n.value = w.target.value, l = !0;
  }
  function h(w) {
    const E = a.indexOf(w);
    E >= 0 && a.splice(E, 1), !l && a.length === 0 && (n.value = e.source());
  }
  function y(w) {
    const E = w.target.value, I = e.normalize ? e.normalize(E) : E, C = e.format ? e.format(I) : String(I), M = a.length ? a[a.length - 1] : e.source();
    if (l = !1, C === M) {
      !t && a.length === 0 && (n.value = e.source());
      return;
    }
    const A = e.entityKey();
    a.push(C), n.value = C;
    const K = () => {
      e.entityKey() === A && h(C);
    };
    try {
      const S = e.onCommit(I);
      S === !1 ? K() : S && typeof S.then == "function" && Promise.resolve(S).then(
        (F) => {
          F === !1 && K();
        },
        () => {
          K();
        }
      );
    } catch {
      K();
    }
  }
  function k() {
    t = !1, !l && a.length === 0 && (n.value = e.source());
  }
  return Nt({
    value: n,
    onFocus: u,
    onInput: $,
    commit: y,
    onBlur: k,
    reject: h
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
}, fn = { class: "rm-form" }, pn = { class: "rm-field" }, yn = ["value", "disabled"], bn = { class: "rm-field" }, gn = ["value", "disabled"], hn = { class: "rm-field-row" }, kn = { class: "rm-field" }, $n = ["value", "disabled"], wn = ["value"], En = { class: "rm-field" }, Cn = ["value", "disabled"], In = ["value"], xn = { class: "rm-field-row" }, Dn = { class: "rm-field" }, Mn = ["value", "disabled"], _n = ["value"], Sn = { class: "rm-field" }, Tn = ["value", "disabled"], Nn = ["value"], An = { class: "rm-field" }, On = ["value", "disabled"], Ln = ["value"], Pn = { class: "rm-field-row" }, Bn = { class: "rm-field" }, Rn = ["value", "disabled"], Kn = ["value"], Fn = { class: "rm-field rm-field--narrow" }, zn = ["value", "disabled"], Un = { class: "rm-field" }, Yn = { class: "rm-field-value" }, Vn = ["value", "disabled"], qn = { class: "rm-field-row" }, Xn = { class: "rm-field" }, Hn = ["value", "disabled"], jn = { class: "rm-field" }, Gn = ["value", "disabled"], Wn = { class: "rm-chain" }, Jn = {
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
  emits: ["patch", "select"],
  setup(e, { emit: n }) {
    const t = e, l = n, a = N(() => t.state.settings.period_kind), u = N(() => nt(t.state.settings.origin, t.state.settings.columns, a.value)), $ = N(() => t.state.layers), h = N(() => t.state.outcomes);
    function y(_) {
      return t.state.initiatives.find((c) => c.id === _)?.title || "Unavailable initiative";
    }
    const k = N(() => [...t.trace.needs]), w = N(() => [...t.trace.unlocks]), E = () => t.initiative.id;
    function I(_) {
      return l("patch", _), t.applyPatch?.(_);
    }
    const C = se({
      entityKey: E,
      source: () => t.initiative.title,
      onCommit: (_) => I({ title: _ })
    }), M = se({
      entityKey: E,
      source: () => t.initiative.description,
      onCommit: (_) => I({ description: _ })
    }), A = se({
      entityKey: E,
      source: () => String(t.initiative.span),
      normalize: (_) => Math.max(1, Math.round(Number(_) || 1)),
      format: String,
      onCommit: (_) => I({ span: _ })
    }), K = se({
      entityKey: E,
      source: () => t.initiative.owner,
      onCommit: (_) => I({ owner: _ })
    }), S = se({
      entityKey: E,
      source: () => t.initiative.tags.join(", "),
      normalize: (_) => _.split(",").map((c) => c.trim()).filter(Boolean),
      format: (_) => _.join(", "),
      onCommit: (_) => I({ tags: _ })
    });
    function F(_, c) {
      I({ [c]: _.target.value });
    }
    function V(_) {
      const c = Math.min(1, Math.max(0, Number(_.target.value) / 100));
      I({ progress: c });
    }
    return (_, c) => (d(), v("div", fn, [
      o("label", pn, [
        c[30] || (c[30] = o("span", null, "Title", -1)),
        o("input", {
          class: "rm-input",
          type: "text",
          value: s(C).value,
          disabled: !e.editable,
          onFocus: c[0] || (c[0] = //@ts-ignore
          (...b) => s(C).onFocus && s(C).onFocus(...b)),
          onInput: c[1] || (c[1] = //@ts-ignore
          (...b) => s(C).onInput && s(C).onInput(...b)),
          onChange: c[2] || (c[2] = //@ts-ignore
          (...b) => s(C).commit && s(C).commit(...b)),
          onKeydown: c[3] || (c[3] = Q(R(
            //@ts-ignore
            (...b) => s(C).commit && s(C).commit(...b),
            ["prevent"]
          ), ["enter"])),
          onBlur: c[4] || (c[4] = //@ts-ignore
          (...b) => s(C).onBlur && s(C).onBlur(...b))
        }, null, 40, yn)
      ]),
      o("label", bn, [
        c[31] || (c[31] = o("span", null, "Description", -1)),
        o("textarea", {
          class: "rm-input rm-input--area",
          rows: "3",
          value: s(M).value,
          disabled: !e.editable,
          onFocus: c[5] || (c[5] = //@ts-ignore
          (...b) => s(M).onFocus && s(M).onFocus(...b)),
          onInput: c[6] || (c[6] = //@ts-ignore
          (...b) => s(M).onInput && s(M).onInput(...b)),
          onChange: c[7] || (c[7] = //@ts-ignore
          (...b) => s(M).commit && s(M).commit(...b)),
          onBlur: c[8] || (c[8] = //@ts-ignore
          (...b) => s(M).onBlur && s(M).onBlur(...b))
        }, null, 40, gn)
      ]),
      o("div", hn, [
        o("label", kn, [
          c[32] || (c[32] = o("span", null, "Layer", -1)),
          o("select", {
            class: "rm-input",
            value: e.initiative.layer_id,
            disabled: !e.editable,
            onChange: c[9] || (c[9] = (b) => F(b, "layer_id"))
          }, [
            (d(!0), v(O, null, L($.value, (b) => (d(), v("option", {
              key: b.id,
              value: b.id
            }, D(b.title), 9, wn))), 128))
          ], 40, $n)
        ]),
        o("label", En, [
          c[34] || (c[34] = o("span", null, "Outcome", -1)),
          o("select", {
            class: "rm-input",
            value: e.initiative.outcome_id,
            disabled: !e.editable,
            onChange: c[10] || (c[10] = (b) => F(b, "outcome_id"))
          }, [
            c[33] || (c[33] = o("option", { value: "" }, "— none —", -1)),
            (d(!0), v(O, null, L(h.value, (b) => (d(), v("option", {
              key: b.id,
              value: b.id
            }, D(b.title), 9, In))), 128))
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
            onChange: c[11] || (c[11] = (b) => F(b, "status"))
          }, [
            (d(!0), v(O, null, L(s(it), (b) => (d(), v("option", {
              key: b,
              value: b
            }, D(b), 9, _n))), 128))
          ], 40, Mn)
        ]),
        o("label", Sn, [
          c[36] || (c[36] = o("span", null, "Size", -1)),
          o("select", {
            class: "rm-input",
            value: e.initiative.size,
            disabled: !e.editable,
            onChange: c[12] || (c[12] = (b) => F(b, "size"))
          }, [
            (d(!0), v(O, null, L(s(cn), (b) => (d(), v("option", {
              key: b,
              value: b
            }, D(b), 9, Nn))), 128))
          ], 40, Tn)
        ])
      ]),
      o("label", An, [
        o("span", null, [
          c[37] || (c[37] = ue("Confidence ", -1)),
          U(Oe, {
            confidence: e.initiative.confidence
          }, null, 8, ["confidence"])
        ]),
        o("select", {
          class: "rm-input",
          value: e.initiative.confidence,
          disabled: !e.editable,
          onChange: c[13] || (c[13] = (b) => F(b, "confidence"))
        }, [
          (d(!0), v(O, null, L(s(dn), (b) => (d(), v("option", {
            key: b,
            value: b
          }, D(b), 9, Ln))), 128))
        ], 40, On)
      ]),
      o("div", Pn, [
        o("label", Bn, [
          c[39] || (c[39] = o("span", null, "Start", -1)),
          o("select", {
            class: "rm-input",
            value: e.initiative.start_period,
            disabled: !e.editable,
            onChange: c[14] || (c[14] = (b) => F(b, "start_period"))
          }, [
            c[38] || (c[38] = o("option", { value: "" }, "— unscheduled —", -1)),
            (d(!0), v(O, null, L(u.value, (b) => (d(), v("option", {
              key: b,
              value: b
            }, D(s(Te)(b, a.value)), 9, Kn))), 128))
          ], 40, Rn)
        ]),
        o("label", Fn, [
          c[40] || (c[40] = o("span", null, "Span", -1)),
          o("input", {
            class: "rm-input",
            type: "number",
            min: "1",
            value: s(A).value,
            disabled: !e.editable,
            onFocus: c[15] || (c[15] = //@ts-ignore
            (...b) => s(A).onFocus && s(A).onFocus(...b)),
            onInput: c[16] || (c[16] = //@ts-ignore
            (...b) => s(A).onInput && s(A).onInput(...b)),
            onChange: c[17] || (c[17] = //@ts-ignore
            (...b) => s(A).commit && s(A).commit(...b)),
            onKeydown: c[18] || (c[18] = Q(R(
              //@ts-ignore
              (...b) => s(A).commit && s(A).commit(...b),
              ["prevent"]
            ), ["enter"])),
            onBlur: c[19] || (c[19] = //@ts-ignore
            (...b) => s(A).onBlur && s(A).onBlur(...b))
          }, null, 40, zn)
        ])
      ]),
      o("label", Un, [
        o("span", null, [
          c[41] || (c[41] = ue("Progress ", -1)),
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
          c[42] || (c[42] = o("span", null, "Owner", -1)),
          o("input", {
            class: "rm-input",
            type: "text",
            value: s(K).value,
            disabled: !e.editable,
            onFocus: c[20] || (c[20] = //@ts-ignore
            (...b) => s(K).onFocus && s(K).onFocus(...b)),
            onInput: c[21] || (c[21] = //@ts-ignore
            (...b) => s(K).onInput && s(K).onInput(...b)),
            onChange: c[22] || (c[22] = //@ts-ignore
            (...b) => s(K).commit && s(K).commit(...b)),
            onKeydown: c[23] || (c[23] = Q(R(
              //@ts-ignore
              (...b) => s(K).commit && s(K).commit(...b),
              ["prevent"]
            ), ["enter"])),
            onBlur: c[24] || (c[24] = //@ts-ignore
            (...b) => s(K).onBlur && s(K).onBlur(...b))
          }, null, 40, Hn)
        ]),
        o("label", jn, [
          c[43] || (c[43] = o("span", null, "Tags", -1)),
          o("input", {
            class: "rm-input",
            type: "text",
            value: s(S).value,
            disabled: !e.editable,
            onFocus: c[25] || (c[25] = //@ts-ignore
            (...b) => s(S).onFocus && s(S).onFocus(...b)),
            onInput: c[26] || (c[26] = //@ts-ignore
            (...b) => s(S).onInput && s(S).onInput(...b)),
            onChange: c[27] || (c[27] = //@ts-ignore
            (...b) => s(S).commit && s(S).commit(...b)),
            onKeydown: c[28] || (c[28] = Q(R(
              //@ts-ignore
              (...b) => s(S).commit && s(S).commit(...b),
              ["prevent"]
            ), ["enter"])),
            onBlur: c[29] || (c[29] = //@ts-ignore
            (...b) => s(S).onBlur && s(S).onBlur(...b))
          }, null, 40, Gn)
        ])
      ]),
      o("section", Wn, [
        c[44] || (c[44] = o("h4", null, "Needs", -1)),
        k.value.length ? B("", !0) : (d(), v("p", Jn, "Nothing — this can start on its own.")),
        (d(!0), v(O, null, L(k.value, (b) => (d(), v("button", {
          key: b,
          class: "rm-chain-row",
          onClick: (z) => l("select", "initiative", b)
        }, D(y(b)), 9, Qn))), 128)),
        c[45] || (c[45] = o("h4", null, "Unlocks", -1)),
        w.value.length ? B("", !0) : (d(), v("p", Zn, "Nothing depends on this yet.")),
        (d(!0), v(O, null, L(w.value, (b) => (d(), v("button", {
          key: b,
          class: "rm-chain-row",
          onClick: (z) => l("select", "initiative", b)
        }, D(y(b)), 9, ei))), 128))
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
        (d(!0), v(O, null, L(e.layers, (a) => (d(), v("div", {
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
        (d(!0), v(O, null, L(s(it), (a) => (d(), v("div", {
          key: a,
          class: "rm-legend-row"
        }, [
          U(ye, { status: a }, null, 8, ["status"]),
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
}, Si = { class: "rm-field" }, Ti = ["value", "disabled"], Ni = { class: "rm-field" }, Ai = ["value", "disabled"], Oi = { class: "rm-field-row" }, Li = { class: "rm-field" }, Pi = ["value", "disabled"], Bi = ["value"], Ri = { class: "rm-field" }, Ki = ["value", "disabled"], Fi = ["value"], zi = {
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
    suggestion: {},
    applyPatch: { type: Function }
  },
  emits: ["patch", "remove", "select", "apply-suggestion", "dismiss-suggestion", "close"],
  setup(e, { emit: n }) {
    const t = e, l = n, a = N(() => t.state.settings.period_kind), u = N(() => nt(t.state.settings.origin, t.state.settings.columns, a.value)), $ = N(() => t.selection?.kind === "initiative" && t.state.initiatives.find((p) => p.id === t.selection?.id) || null), h = N(() => t.selection?.kind === "layer" && t.state.layers.find((p) => p.id === t.selection?.id) || null), y = N(() => t.selection?.kind === "outcome" && t.state.outcomes.find((p) => p.id === t.selection?.id) || null), k = N(() => t.selection?.kind === "milestone" && t.state.milestones.find((p) => p.id === t.selection?.id) || null), w = N(() => t.selection?.kind === "dependency" && t.state.dependencies.find((p) => p.id === t.selection?.id) || null), E = {
      initiative: "Initiative",
      dependency: "Dependency",
      milestone: "Milestone",
      layer: "Layer",
      outcome: "Outcome"
    }, I = N(() => t.selection ? E[t.selection.kind] : "Roadmap");
    function C(p) {
      return t.state.initiatives.find((i) => i.id === p)?.title || "Initiative outside this view";
    }
    function M(p) {
      return t.selection ? (l("patch", t.selection.kind, t.selection.id, p), t.applyPatch?.(t.selection.kind, t.selection.id, p)) : !1;
    }
    function A(p, i) {
      M({ [i]: p.target.value });
    }
    const K = () => h.value?.id || "", S = se({
      entityKey: K,
      source: () => h.value?.title || "",
      onCommit: (p) => M({ title: p })
    }), F = se({
      entityKey: K,
      source: () => h.value?.description || "",
      onCommit: (p) => M({ description: p })
    }), V = se({
      entityKey: K,
      source: () => String(h.value?.sort_order ?? 0),
      normalize: (p) => Math.round(Number(p) || 0),
      format: String,
      onCommit: (p) => M({ sort_order: p })
    }), _ = () => y.value?.id || "", c = se({
      entityKey: _,
      source: () => y.value?.title || "",
      onCommit: (p) => M({ title: p })
    }), b = se({
      entityKey: _,
      source: () => y.value?.description || "",
      onCommit: (p) => M({ description: p })
    }), z = se({
      entityKey: _,
      source: () => String(y.value?.sort_order ?? 0),
      normalize: (p) => Math.round(Number(p) || 0),
      format: String,
      onCommit: (p) => M({ sort_order: p })
    }), le = () => k.value?.id || "", G = se({
      entityKey: le,
      source: () => k.value?.title || "",
      onCommit: (p) => M({ title: p })
    }), W = se({
      entityKey: le,
      source: () => k.value?.description || "",
      onCommit: (p) => M({ description: p })
    }), Z = se({
      entityKey: () => w.value?.id || "",
      source: () => w.value?.note || "",
      onCommit: (p) => M({ note: p })
    }), x = N(() => {
      const p = t.suggestion;
      return p ? `Move to ${p.horizon} by starting in ${Te(p.period, a.value)}.` : "";
    });
    return (p, i) => (d(), v("aside", si, [
      o("header", ri, [
        o("h3", null, D(I.value), 1),
        o("button", {
          class: "rm-icon-btn",
          title: "Close panel",
          "aria-label": "Close panel",
          onClick: i[0] || (i[0] = (r) => l("close"))
        }, [
          U(s(ne), {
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
          "apply-patch": M,
          onSelect: i[3] || (i[3] = (r, X) => l("select", r, X))
        }, null, 8, ["state", "initiative", "trace", "editable"])) : h.value ? (d(), v("div", ci, [
          o("label", mi, [
            i[55] || (i[55] = o("span", null, "Title", -1)),
            o("input", {
              class: "rm-input",
              type: "text",
              value: s(S).value,
              disabled: !e.editable,
              onFocus: i[4] || (i[4] = //@ts-ignore
              (...r) => s(S).onFocus && s(S).onFocus(...r)),
              onInput: i[5] || (i[5] = //@ts-ignore
              (...r) => s(S).onInput && s(S).onInput(...r)),
              onChange: i[6] || (i[6] = //@ts-ignore
              (...r) => s(S).commit && s(S).commit(...r)),
              onKeydown: i[7] || (i[7] = Q(R(
                //@ts-ignore
                (...r) => s(S).commit && s(S).commit(...r),
                ["prevent"]
              ), ["enter"])),
              onBlur: i[8] || (i[8] = //@ts-ignore
              (...r) => s(S).onBlur && s(S).onBlur(...r))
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
              onKeydown: i[12] || (i[12] = Q(R(
                //@ts-ignore
                (...r) => s(F).commit && s(F).commit(...r),
                ["prevent"]
              ), ["enter"])),
              onBlur: i[13] || (i[13] = //@ts-ignore
              (...r) => s(F).onBlur && s(F).onBlur(...r))
            }, null, 40, pi)
          ]),
          o("div", yi, [
            o("label", bi, [
              i[57] || (i[57] = o("span", null, "Colour", -1)),
              o("select", {
                class: "rm-input",
                value: h.value.color || "var(--p-text-muted-color)",
                disabled: !e.editable,
                onChange: i[14] || (i[14] = (r) => A(r, "color"))
              }, [
                (d(!0), v(O, null, L(s(un), (r) => (d(), v("option", {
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
                value: s(V).value,
                disabled: !e.editable,
                onFocus: i[15] || (i[15] = //@ts-ignore
                (...r) => s(V).onFocus && s(V).onFocus(...r)),
                onInput: i[16] || (i[16] = //@ts-ignore
                (...r) => s(V).onInput && s(V).onInput(...r)),
                onChange: i[17] || (i[17] = //@ts-ignore
                (...r) => s(V).commit && s(V).commit(...r)),
                onKeydown: i[18] || (i[18] = Q(R(
                  //@ts-ignore
                  (...r) => s(V).commit && s(V).commit(...r),
                  ["prevent"]
                ), ["enter"])),
                onBlur: i[19] || (i[19] = //@ts-ignore
                (...r) => s(V).onBlur && s(V).onBlur(...r))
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
              onKeydown: i[23] || (i[23] = Q(R(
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
              value: s(b).value,
              disabled: !e.editable,
              onFocus: i[25] || (i[25] = //@ts-ignore
              (...r) => s(b).onFocus && s(b).onFocus(...r)),
              onInput: i[26] || (i[26] = //@ts-ignore
              (...r) => s(b).onInput && s(b).onInput(...r)),
              onChange: i[27] || (i[27] = //@ts-ignore
              (...r) => s(b).commit && s(b).commit(...r)),
              onBlur: i[28] || (i[28] = //@ts-ignore
              (...r) => s(b).onBlur && s(b).onBlur(...r))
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
              onKeydown: i[32] || (i[32] = Q(R(
                //@ts-ignore
                (...r) => s(z).commit && s(z).commit(...r),
                ["prevent"]
              ), ["enter"])),
              onBlur: i[33] || (i[33] = //@ts-ignore
              (...r) => s(z).onBlur && s(z).onBlur(...r))
            }, null, 40, Mi)
          ])
        ])) : k.value ? (d(), v("div", _i, [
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
          o("div", Oi, [
            o("label", Li, [
              i[65] || (i[65] = o("span", null, "Period", -1)),
              o("select", {
                class: "rm-input",
                value: k.value.period,
                disabled: !e.editable,
                onChange: i[44] || (i[44] = (r) => A(r, "period"))
              }, [
                (d(!0), v(O, null, L(u.value, (r) => (d(), v("option", {
                  key: r,
                  value: r
                }, D(s(Te)(r, a.value)), 9, Bi))), 128))
              ], 40, Pi)
            ]),
            o("label", Ri, [
              i[67] || (i[67] = o("span", null, "Layer", -1)),
              o("select", {
                class: "rm-input",
                value: k.value.layer_id,
                disabled: !e.editable,
                onChange: i[45] || (i[45] = (r) => A(r, "layer_id"))
              }, [
                i[66] || (i[66] = o("option", { value: "" }, "— all layers —", -1)),
                (d(!0), v(O, null, L(e.state.layers, (r) => (d(), v("option", {
                  key: r.id,
                  value: r.id
                }, D(r.title), 9, Fi))), 128))
              ], 40, Ki)
            ])
          ]),
          k.value.initiative_ids.length ? (d(), v("section", zi, [
            i[68] || (i[68] = o("h4", null, "Marks", -1)),
            (d(!0), v(O, null, L(k.value.initiative_ids, (r) => (d(), v("button", {
              key: r,
              class: "rm-chain-row",
              onClick: (X) => l("select", "initiative", r)
            }, D(C(r)), 9, Ui))), 128))
          ])) : B("", !0)
        ])) : w.value ? (d(), v("div", Yi, [
          o("div", Vi, [
            o("button", {
              class: "rm-chain-row",
              onClick: i[46] || (i[46] = (r) => l("select", "initiative", w.value.from_id))
            }, D(C(w.value.from_id)), 1),
            i[69] || (i[69] = o("span", { class: "rm-dep-arrow" }, "unlocks", -1)),
            o("button", {
              class: "rm-chain-row",
              onClick: i[47] || (i[47] = (r) => l("select", "initiative", w.value.to_id))
            }, D(C(w.value.to_id)), 1)
          ]),
          o("label", qi, [
            i[70] || (i[70] = o("span", null, "Kind", -1)),
            o("select", {
              class: "rm-input",
              value: w.value.kind,
              disabled: !e.editable,
              onChange: i[48] || (i[48] = (r) => A(r, "kind"))
            }, [
              (d(!0), v(O, null, L(s(mn), (r) => (d(), v("option", {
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
          U(s(ne), {
            icon: "tabler:trash",
            "aria-hidden": "true"
          }),
          ue("Remove " + D(I.value.toLowerCase()), 1)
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
  const t = e.settings.period_kind, l = (h, y) => {
    const k = ie(h.start_period, t), w = ie(y.start_period, t);
    return k !== w ? (k ?? Number.MAX_SAFE_INTEGER) - (w ?? Number.MAX_SAFE_INTEGER) : h.sort_order - y.sort_order || h.title.localeCompare(y.title);
  }, a = e.outcomes.map((h) => {
    const y = e.initiatives.filter((k) => k.outcome_id === h.id).sort(l);
    return { outcome: h, initiatives: y, progress: Xe(y) };
  });
  n.sortByProgress && a.sort((h, y) => y.progress - h.progress);
  const u = new Set(e.outcomes.map((h) => h.id)), $ = e.initiatives.filter((h) => !h.outcome_id || !u.has(h.outcome_id)).sort(l);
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
      (d(!0), v(O, null, L(e.cards, (y) => (d(), v("section", {
        key: y.outcome?.id || "unfiled",
        class: "rm-obj"
      }, [
        o("header", {
          class: Y(["rm-obj-head", { "is-clickable": !!y.outcome }]),
          role: y.outcome ? "button" : void 0,
          tabindex: y.outcome ? 0 : void 0,
          onClick: (k) => y.outcome && l("select", "outcome", y.outcome.id),
          onKeydown: Q(R((k) => y.outcome && l("select", "outcome", y.outcome.id), ["prevent"]), ["enter"]),
          onContextmenu: R((k) => y.outcome && l("context", k, "outcome", y.outcome.id), ["prevent"])
        }, [
          o("h3", null, D(y.outcome ? y.outcome.title : "Unfiled bets"), 1),
          o("p", no, D(y.outcome ? y.outcome.description : "Work that serves no stated outcome."), 1)
        ], 42, to),
        o("div", io, [
          o("span", oo, [
            o("span", {
              class: "rm-meter-fill",
              style: J({ width: `${s(He)(y.progress)}%` })
            }, null, 4)
          ]),
          o("span", so, D(s(He)(y.progress)) + "%", 1)
        ]),
        o("ul", ro, [
          (d(!0), v(O, null, L(y.initiatives, (k) => (d(), v("li", {
            key: k.id,
            class: Y(["rm-bet", u(k.id)]),
            style: J({ "--rm-layer": a(k.layer_id)?.color || "var(--rm-accent)" }),
            role: "button",
            tabindex: "0",
            onClick: (w) => l("select", "initiative", k.id),
            onKeydown: Q(R((w) => l("select", "initiative", k.id), ["prevent"]), ["enter"]),
            onContextmenu: R((w) => l("context", w, "initiative", k.id), ["prevent"])
          }, [
            U(ye, {
              status: k.status,
              color: a(k.layer_id)?.color
            }, null, 8, ["status", "color"]),
            o("span", ao, [
              o("i", {
                class: "rm-dot",
                style: J({ "--rm-dot-color": a(k.layer_id)?.color || "var(--rm-accent)" })
              }, null, 4),
              o("span", uo, D(k.title), 1),
              U(Oe, {
                confidence: k.confidence
              }, null, 8, ["confidence"])
            ]),
            o("span", co, D(k.start_period ? s(Ce)(k.start_period, e.periodKind) : "—"), 1)
          ], 46, lo))), 128)),
          y.initiatives.length ? B("", !0) : (d(), v("li", mo, "No bets filed here yet."))
        ])
      ]))), 128))
    ]));
  }
});
function fo(e, n, t) {
  if (t === "vertical") {
    const y = e.x + e.width / 2, k = e.y, w = n.x + n.width / 2, E = n.y + n.height, I = (k + E) / 2;
    return `M${ee(y)},${ee(k)} C${ee(y)},${ee(I)} ${ee(w)},${ee(I)} ${ee(w)},${ee(E)}`;
  }
  const l = e.x + e.width, a = e.y + e.height / 2, u = n.x, $ = n.y + n.height / 2, h = Math.max(16, (u - l) / 2);
  return `M${ee(l)},${ee(a)} C${ee(l + h)},${ee(a)} ${ee(u - h)},${ee($)} ${ee(u)},${ee($)}`;
}
function ee(e) {
  return Math.round(e * 100) / 100;
}
function st(e, n, t) {
  const l = t.chain, a = t.selectedOnly || "", u = [];
  for (const $ of e || []) {
    if (a && $.from_id !== a && $.to_id !== a) continue;
    const h = n.get($.from_id), y = n.get($.to_id);
    !h || !y || u.push({
      id: $.id,
      d: fo(h, y, t.orientation),
      kind: $.kind,
      hot: !!(l && l.has($.from_id) && l.has($.to_id))
    });
  }
  return u;
}
function po(e, n = {}) {
  const t = e.settings.period_kind, l = [...e.layers].sort((u, $) => $.sort_order - u.sort_order || $.title.localeCompare(u.title)), a = n.rank;
  return l.map((u) => {
    const $ = e.initiatives.filter((h) => h.layer_id === u.id && (n.includeDropped || h.status !== "dropped")).sort((h, y) => {
      if (a) {
        const E = (a.get(y.id) ?? 0) - (a.get(h.id) ?? 0);
        if (E) return E;
      }
      const k = ie(h.start_period, t), w = ie(y.start_period, t);
      return k !== w ? (k ?? Number.MAX_SAFE_INTEGER) - (w ?? Number.MAX_SAFE_INTEGER) : h.sort_order - y.sort_order || h.title.localeCompare(y.title);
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
      const E = w.getBoundingClientRect(), I = /* @__PURE__ */ new Map();
      for (const C of Array.from(w.querySelectorAll("[data-initiative-id]"))) {
        const M = C.dataset.initiativeId || "";
        if (!M) continue;
        const A = C.getBoundingClientRect();
        I.set(M, { id: M, x: A.left - E.left, y: A.top - E.top, width: A.width, height: A.height });
      }
      u.value = I;
    }
    const h = N(() => bo(t.edges, u.value, t.trace.chain));
    let y = null;
    pe(a, (w) => {
      y?.disconnect(), y = null, !(!w || typeof ResizeObserver > "u") && (y = new ResizeObserver(() => $()), y.observe(w));
    }, { immediate: !0 }), pe(() => t.bands, () => {
      be($);
    }, { immediate: !0 }), Ee(() => {
      y?.disconnect(), y = null;
    });
    function k(w) {
      return t.trace.selected ? {
        "is-sel": w === t.trace.selected,
        "is-need": t.trace.needs.has(w),
        "is-unlock": t.trace.unlocks.has(w),
        "is-dim": !t.trace.chain.has(w)
      } : {};
    }
    return (w, E) => (d(), v("div", {
      class: "rm-strata",
      ref_key: "rootEl",
      ref: a
    }, [
      (d(), v("svg", go, [
        (d(!0), v(O, null, L(h.value, (I) => (d(), v("path", {
          key: I.id,
          d: I.d,
          class: Y([`rm-edge--${I.kind}`, { "is-hot": I.hot }])
        }, null, 10, ho))), 128))
      ])),
      (d(!0), v(O, null, L(e.bands, (I) => (d(), v("div", {
        key: I.layer.id,
        class: "rm-stratum"
      }, [
        o("div", ko, [
          o("i", {
            class: "rm-dot",
            style: J({ "--rm-dot-color": I.layer.color || "var(--rm-accent)" })
          }, null, 4),
          o("div", null, [
            ue(D(I.layer.title) + " ", 1),
            I.layer.description ? (d(), v("small", $o, D(I.layer.description), 1)) : B("", !0)
          ])
        ]),
        o("div", wo, [
          (d(!0), v(O, null, L(I.initiatives, (C) => (d(), v("button", {
            key: C.id,
            class: Y(["rm-pill", [`rm-pill--${C.status}`, k(C.id), { "rm-pill--low": C.confidence === "low" }]]),
            style: J({ "--rm-layer": I.layer.color || "var(--rm-accent)" }),
            "data-initiative-id": C.id,
            title: e.ranks && e.ranks.get(C.id) ? `${C.title} — blocks ${e.ranks.get(C.id)}` : C.title,
            onClick: (M) => l("select", "initiative", C.id),
            onContextmenu: R((M) => l("context", M, "initiative", C.id), ["prevent"])
          }, [
            U(ye, {
              status: C.status
            }, null, 8, ["status"]),
            o("span", null, D(C.title), 1),
            e.ranks && e.ranks.get(C.id) ? (d(), v("em", Co, D(e.ranks.get(C.id)), 1)) : B("", !0)
          ], 46, Eo))), 128)),
          I.initiatives.length ? B("", !0) : (d(), v("span", Io, "No work in this layer."))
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
  for (const h of e || []) {
    if (n === null) continue;
    const y = a.get(h.period);
    if (y) {
      y.group.push(h);
      continue;
    }
    const k = rt(h.period, n, t, l);
    k !== null && a.set(h.period, { left: k, group: [h] });
  }
  const u = [];
  let $ = 1;
  for (const [h, { left: y, group: k }] of a)
    k.sort((w, E) => w.title.localeCompare(E.title) || w.id.localeCompare(E.id)), $ = Math.max($, k.length), k.forEach((w, E) => u.push({ milestone: w, period: h, row: E, left: y }));
  return { marks: u, rows: $ };
}
function To(e, n = {}) {
  const t = e.settings.period_kind, l = ie(e.settings.origin, t), a = Math.max(1, Math.floor(e.settings.columns) || 0), $ = Gt(e.settings.origin, a, t).map((C, M) => ({
    key: C,
    label: Ce(C, t),
    index: (l ?? 0) + M,
    current: C === e.current_period
  })), h = l ?? 0, y = h + a - 1, k = e.initiatives.filter((C) => n.includeDropped || C.status !== "dropped"), w = e.layers.map((C) => {
    const M = k.filter((_) => _.layer_id === C.id), { placed: A, unscheduled: K } = Mo(M, t), S = A.filter((_) => _.end >= h && _.start <= y), F = A.filter((_) => _.end < h || _.start > y).map((_) => _.initiative), V = _o(S).map((_) => _.map((c) => {
      const b = Math.max(c.start, h), z = Math.min(c.end, y);
      return {
        initiative: c.initiative,
        colStart: b - h + 1,
        span: z - b + 1,
        clippedStart: c.start < h,
        clippedEnd: c.end > y
      };
    }));
    return { layer: C, rows: V, unscheduled: K, offscreen: F };
  }), E = So(e.milestones, l, a, t), I = l === null ? null : rt(e.current_period, l, a, t, Do(e.current_position));
  return { columns: $, lanes: w, milestones: E.marks, milestoneRows: E.rows, todayPosition: I };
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
function Oo(e, n) {
  if (!e.length) return null;
  for (const a of e) if (n >= a.top && n < a.bottom) return a.layerId;
  let t = e[0], l = 1 / 0;
  for (const a of e) {
    const u = n < a.top ? a.top - n : n - a.bottom;
    u < l && (l = u, t = a);
  }
  return t.layerId;
}
const Lo = { class: "rm-tl-head" }, Po = ["title", "aria-label", "onClick", "onContextmenu"], Bo = { class: "rm-tl-lab" }, Ro = { key: 0 }, Ko = { class: "rm-tl-rows" }, Fo = ["data-initiative-id", "title", "onPointerdown", "onClick", "onKeydown", "onContextmenu"], zo = { class: "rm-bar-title" }, Uo = { class: "rm-bar-size" }, Yo = ["aria-label", "onPointerdown"], Vo = {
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
    const t = e, l = n, a = H(null), u = /* @__PURE__ */ new Map(), $ = H(/* @__PURE__ */ new Map()), h = N(() => t.state.settings.period_kind), y = N(() => ie(t.state.settings.origin, h.value) ?? 0), k = N(() => Math.max(1, t.model.columns.length)), w = N(() => ({ "--rm-cols": String(k.value) })), E = H(null);
    let I = 0;
    function C(x) {
      Date.now() < I || l("select", "initiative", x);
    }
    function M(x, p) {
      p instanceof HTMLElement ? u.set(x, p) : u.delete(x);
    }
    function A() {
      const x = a.value;
      if (!x) {
        $.value = /* @__PURE__ */ new Map();
        return;
      }
      const p = x.getBoundingClientRect(), i = /* @__PURE__ */ new Map();
      for (const r of Array.from(x.querySelectorAll("[data-initiative-id]"))) {
        const X = r.dataset.initiativeId || "";
        if (!X) continue;
        const P = r.getBoundingClientRect();
        i.set(X, { id: X, x: P.left - p.left, y: P.top - p.top, width: P.width, height: P.height });
      }
      $.value = i;
    }
    const K = N(() => No(t.state.dependencies, $.value, t.selectedId, t.trace.chain));
    let S = null;
    pe(a, (x) => {
      S?.disconnect(), S = null, !(!x || typeof ResizeObserver > "u") && (S = new ResizeObserver(() => A()), S.observe(x));
    }, { immediate: !0 }), pe([() => t.model, () => t.selectedId], () => {
      be(A);
    }, { immediate: !0, deep: !1 }), Ee(() => {
      S?.disconnect(), S = null, W(!1);
    });
    function F(x) {
      const p = E.value, r = {
        "--rm-layer": t.state.layers.find((te) => te.id === x.initiative.layer_id)?.color || "var(--rm-accent)",
        "--rm-progress": `${Math.round((x.initiative.progress || 0) * 100)}%`,
        gridColumn: `${x.colStart} / span ${x.span}`
      };
      if (!p || p.id !== x.initiative.id) return r;
      if (p.mode === "resize") {
        const te = _e(V(p));
        return r.gridColumn = `${x.colStart} / span ${Math.max(1, Math.min(k.value - x.colStart + 1, te.span))}`, r;
      }
      const P = (_e(V(p)).startIndex - p.startIndex) * p.columnWidth;
      return r.transform = `translate(${P}px, ${p.dy}px)`, r;
    }
    function V(x) {
      return {
        mode: x.mode,
        startIndex: x.startIndex,
        span: x.span,
        dx: x.dx,
        columnWidth: x.columnWidth,
        windowStart: y.value,
        windowEnd: y.value + k.value - 1
      };
    }
    function _() {
      const x = a.value;
      if (!x) return [];
      const p = x.getBoundingClientRect(), i = [];
      for (const r of t.state.layers) {
        const X = u.get(r.id);
        if (!X) continue;
        const P = X.getBoundingClientRect();
        i.push({ layerId: r.id, top: P.top - p.top, bottom: P.bottom - p.top });
      }
      return i;
    }
    function c() {
      const p = t.state.layers.map((i) => u.get(i.id)).find(Boolean)?.querySelector(".rm-tl-rows");
      return p ? p.clientWidth / k.value : 0;
    }
    function b(x, p, i) {
      if (!t.editable || x.button !== 0) return;
      const r = ie(p.initiative.start_period, h.value);
      r !== null && (x.preventDefault(), x.stopPropagation(), E.value = {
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
        bands: _(),
        moved: !1
      }, window.addEventListener("pointermove", z), window.addEventListener("pointerup", le), window.addEventListener("keydown", G, !0));
    }
    function z(x) {
      const p = E.value;
      if (!(!p || x.pointerId !== p.pointerId)) {
        if (p.dx = x.clientX - p.originX, p.dy = p.mode === "move" ? x.clientY - p.originY : 0, (Math.abs(p.dx) > 3 || Math.abs(p.dy) > 3) && (p.moved = !0), p.mode === "move") {
          const i = a.value, r = i ? x.clientY - i.getBoundingClientRect().top : 0;
          p.targetLayerId = Oo(p.bands, r) || p.layerId;
        }
        E.value = { ...p };
      }
    }
    function le(x) {
      const p = E.value;
      !p || x.pointerId !== p.pointerId || W(p.moved);
    }
    function G(x) {
      x.key !== "Escape" || !E.value || (x.preventDefault(), x.stopPropagation(), W(!1));
    }
    function W(x) {
      const p = E.value;
      if (window.removeEventListener("pointermove", z), window.removeEventListener("pointerup", le), window.removeEventListener("keydown", G, !0), E.value = null, !p || !x) return;
      I = Date.now() + 300;
      const i = _e(V(p)), r = {};
      p.mode === "resize" ? i.span !== p.span && (r.span = i.span) : (i.startIndex !== p.startIndex && (r.startPeriod = ge(i.startIndex, h.value)), p.targetLayerId !== p.layerId && (r.layerId = p.targetLayerId)), Object.keys(r).length && l("place", p.id, r);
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
      class: Y(["rm-tl", { "rm-tl--compact": e.compact, "rm-tl--dragging": !!E.value }]),
      style: J(w.value),
      ref_key: "gridEl",
      ref: a
    }, [
      o("div", Lo, [
        p[0] || (p[0] = o("div", { class: "rm-tl-head-lab" }, "Layer", -1)),
        (d(!0), v(O, null, L(e.model.columns, (i) => (d(), v("div", {
          key: i.key,
          class: Y({ "is-current": i.current })
        }, D(i.label), 3))), 128))
      ]),
      o("div", {
        class: "rm-tl-ms",
        style: J({ "--rm-ms-rows": String(e.model.milestoneRows) })
      }, [
        p[2] || (p[2] = o("div", { class: "rm-tl-head-lab" }, "Milestones", -1)),
        (d(!0), v(O, null, L(e.model.milestones, (i) => (d(), v("button", {
          key: i.milestone.id,
          class: "rm-ms",
          style: J({ left: `calc(var(--rm-label) + (100% - var(--rm-label)) * ${i.left})`, "--rm-ms-row": String(i.row) }),
          title: i.milestone.title,
          "aria-label": `Milestone ${i.milestone.title}`,
          onClick: (r) => l("select", "milestone", i.milestone.id),
          onContextmenu: R((r) => l("context", r, "milestone", i.milestone.id), ["prevent"])
        }, [
          p[1] || (p[1] = o("i", null, null, -1)),
          ue(D(i.milestone.title), 1)
        ], 44, Po))), 128))
      ], 4),
      (d(!0), v(O, null, L(e.model.lanes, (i) => (d(), v("div", {
        key: i.layer.id,
        class: Y(["rm-tl-lane", { "is-drop": E.value?.mode === "move" && E.value?.targetLayerId === i.layer.id }]),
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
          (d(!0), v(O, null, L(i.rows, (r, X) => (d(), v("div", {
            key: X,
            class: "rm-tl-row"
          }, [
            (d(!0), v(O, null, L(r, (P) => (d(), v("div", {
              key: P.initiative.id,
              class: Y(["rm-bar", [
                `rm-bar--${P.initiative.status}`,
                fe(P.initiative.id),
                {
                  "rm-bar--low": P.initiative.confidence === "low",
                  "rm-bar--clip-start": P.clippedStart,
                  "rm-bar--clip-end": P.clippedEnd,
                  "is-dragging": E.value?.id === P.initiative.id
                }
              ]]),
              style: J(F(P)),
              "data-initiative-id": P.initiative.id,
              role: "button",
              tabindex: "0",
              title: P.initiative.title,
              onPointerdown: (te) => b(te, P, "move"),
              onClick: (te) => C(P.initiative.id),
              onKeydown: [
                Q(R((te) => C(P.initiative.id), ["prevent"]), ["enter"]),
                Q(R((te) => C(P.initiative.id), ["prevent"]), ["space"])
              ],
              onContextmenu: R((te) => l("context", te, "initiative", P.initiative.id), ["prevent"])
            }, [
              U(ye, {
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
                onPointerdown: R((te) => b(te, P, "resize"), ["stop"])
              }, null, 40, Yo)) : B("", !0)
            ], 46, Fo))), 128))
          ]))), 128)),
          i.rows.length ? B("", !0) : (d(), v("div", Vo))
        ]),
        i.unscheduled.length || i.offscreen.length ? (d(), v("div", qo, [
          (d(!0), v(O, null, L(i.unscheduled, (r) => (d(), v("button", {
            key: r.id,
            class: Y(["rm-chip rm-chip--idea", fe(r.id)]),
            style: J({ "--rm-layer": Z(r.layer_id) }),
            title: `${r.title} — no start period`,
            onClick: (X) => l("select", "initiative", r.id),
            onContextmenu: R((X) => l("context", X, "initiative", r.id), ["prevent"])
          }, [
            U(ye, {
              status: r.status
            }, null, 8, ["status"]),
            ue(D(r.title), 1)
          ], 46, Xo))), 128)),
          (d(!0), v(O, null, L(i.offscreen, (r) => (d(), v("button", {
            key: r.id,
            class: Y(["rm-chip rm-chip--offscreen", fe(r.id)]),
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
        (d(!0), v(O, null, L(K.value, (i) => (d(), v("path", {
          key: i.id,
          d: i.d,
          class: Y([`rm-edge--${i.kind}`, { "is-hot": i.hot }])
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
    const u = e.initiatives.filter((h) => cs(h, e.current_period, t) === a.horizon), $ = [];
    for (const h of e.layers) {
      const y = u.filter((k) => k.layer_id === h.id);
      y.length && $.push({ layer: h, initiatives: y });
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
  const l = t.delays ?? ys, a = t.setTimer ?? setTimeout, u = t.clearTimer ?? ((C) => clearTimeout(C));
  let $ = !0, h = 0, y = null;
  function k() {
    y !== null && (u(y), y = null);
  }
  function w() {
    h += 1, k(), t.refresh();
  }
  function E() {
    const C = ++h, M = t.fingerprint();
    k();
    const A = async (K) => {
      await t.refresh(), !(!$ || C !== h) && t.fingerprint() === M && (K >= l.length || (y = a(() => {
        y = null, A(K + 1);
      }, l[K])));
    };
    A(0);
  }
  const I = [];
  try {
    I.push(t.subscribe(fs(e, n), w)), I.push(t.subscribe(ps(e), E));
  } catch (C) {
    $ = !1, k();
    for (const M of I)
      try {
        M();
      } catch {
      }
    throw C;
  }
  return () => {
    $ = !1, h += 1, k();
    const C = [];
    for (const M of I)
      try {
        M();
      } catch (A) {
        C.push(A);
      }
    if (C.length) throw new AggregateError(C, "Couldn’t close live updates.");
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
          const h = Number(l.body.span);
          Number.isFinite(h) && (u.span = h);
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
}, Os = ["aria-pressed", "title", "aria-label", "onClick"], Ls = {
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
    const n = At(), t = N(() => n.value?.entryId || ""), l = N(() => (n.value?.mode || "preview") === "full"), a = N(() => l.value && !n.value?.readOnly), u = H(null), $ = H(!0), h = H(""), y = H("timeline"), k = H(null), w = H(!0), E = H(null), I = H(null), C = H(null), M = H({}), A = /* @__PURE__ */ new Map();
    let K = 0, S = 0, F = !1, V = Promise.resolve();
    const _ = N(() => new Jo(t.value)), c = ["var(--p-text-muted-color)", "var(--p-primary-color)", "color-mix(in srgb, var(--p-primary-color) 70%, var(--p-text-color))", "color-mix(in srgb, var(--p-primary-color) 55%, var(--p-text-color))", "color-mix(in srgb, var(--p-primary-color) 85%, var(--p-text-color))"], b = ["Platform", "Product", "Cloud", "Services", "Monetization"];
    function z(m, f) {
      return M.value[m]?.[f] === !0;
    }
    function le(m, f) {
      const g = { ...M.value[m] || {}, [f]: !z(m, f) };
      M.value = { ...M.value, [m]: g };
    }
    const G = N(() => z("timeline", "dropped")), W = N(() => z("horizons", "past")), fe = N(() => z("strata", "informs")), Z = N(() => z("strata", "critical")), x = N(() => z("outcomes", "progress")), p = N(() => xs(u.value?.dependencies || [])), i = N(() => k.value?.kind === "initiative" ? k.value.id : null), r = N(() => Ms(i.value, p.value, y.value === "strata")), X = N(() => u.value ? To(u.value, { includeDropped: G.value }) : null), P = N(() => u.value ? ms(u.value, { includePast: W.value }) : []), te = N(() => {
      if (!(!u.value || !Z.value))
        return new Map(Ss(u.value.initiatives.map((m) => m.id), p.value).map((m) => [m.id, m.score]));
    }), at = N(() => u.value ? po(u.value, { includeDropped: G.value, rank: te.value }) : []), ut = N(() => yo(u.value?.dependencies || [], { includeInforms: fe.value })), dt = N(() => u.value ? Zi(u.value, { sortByProgress: x.value }) : []), ct = N(() => (u.value?.layers.length || 0) > 0), mt = N(() => {
      const m = X.value;
      return !m || !m.columns.length ? "" : `${m.columns[0].label} – ${m.columns[m.columns.length - 1].label}`;
    }), vt = {
      timeline: "tabler:timeline",
      horizons: "tabler:layout-columns",
      strata: "tabler:stack-2",
      outcomes: "tabler:target-arrow"
    };
    function Ie(m, f = !1) {
      const g = u.value?.seq;
      if (f && typeof m.seq == "number" && typeof g == "number" && m.seq < g)
        return !1;
      const T = ws(m, A, f), q = T.settings || qe;
      return u.value = {
        entry_id: T.entry_id || t.value,
        thread_id: T.thread_id || "",
        seq: typeof T.seq == "number" ? T.seq : void 0,
        settings: {
          period_kind: q.period_kind || "quarter",
          origin: q.origin || "",
          columns: Math.max(1, Number(q.columns) || qe.columns),
          default_lens: q.default_lens || "timeline",
          lens_state: q.lens_state || {}
        },
        current_period: T.current_period || "",
        current_position: typeof T.current_position == "number" ? T.current_position : void 0,
        layers: T.layers || [],
        outcomes: T.outcomes || [],
        initiatives: T.initiatives || [],
        dependencies: T.dependencies || [],
        milestones: T.milestones || [],
        counts: T.counts || { layers: 0, outcomes: 0, initiatives: 0, dependencies: 0, milestones: 0 },
        can_undo: T.can_undo === !0,
        can_redo: T.can_redo === !0
      }, F || (F = !0, M.value = u.value.settings.lens_state, y.value = l.value ? u.value.settings.default_lens : "timeline"), k.value && !ft(k.value) && (k.value = null), !0;
    }
    function ft(m) {
      const f = u.value;
      return f ? {
        initiative: f.initiatives,
        dependency: f.dependencies,
        milestone: f.milestones,
        layer: f.layers,
        outcome: f.outcomes
      }[m.kind].some((T) => T.id === m.id) : !1;
    }
    async function xe(m = !1) {
      if (!t.value) {
        h.value = "entry id required", $.value = !1;
        return;
      }
      const f = ++S;
      try {
        const g = await _.value.state();
        if (f !== S) return;
        Ie(g, m), h.value = "";
      } catch (g) {
        if (f !== S) return;
        h.value = g instanceof Error ? g.message : "Couldn’t load the roadmap.";
      } finally {
        f === S && ($.value = !1);
      }
    }
    function Be(m) {
      const f = V.then(m);
      return V = f.then(
        () => {
        },
        (g) => {
          h.value = g instanceof Error ? g.message : "Couldn’t save the change.";
        }
      ), f;
    }
    async function pt(m, f = {}) {
      try {
        const g = await _.value.apply(m);
        return S += 1, Ie(g), h.value = "", !0;
      } catch (g) {
        return f.moveRevision !== void 0 && (ks(A, f.moveRevision), await xe()), h.value = g instanceof Error ? g.message : "Couldn’t save the change.", !1;
      }
    }
    function oe(m, f = {}) {
      return !a.value || !m.length ? Promise.resolve(!1) : Be(() => pt(m, f));
    }
    async function yt(m) {
      const f = u.value;
      if (f && !(m === "undo" && !f.can_undo) && !(m === "redo" && !f.can_redo))
        try {
          A.clear();
          const g = m === "undo" ? await _.value.undo() : await _.value.redo();
          S += 1, Ie(g), h.value = "";
        } catch (g) {
          h.value = g instanceof Error ? g.message : `Couldn’t ${m}.`;
        }
    }
    function he(m) {
      return a.value ? Be(() => yt(m)) : Promise.resolve();
    }
    function ae(m, f) {
      const g = k.value;
      k.value = g && g.kind === m && g.id === f ? null : { kind: m, id: f }, k.value && (w.value = !0), I.value = null;
    }
    function Re(m) {
      y.value = m;
    }
    const Ke = N(() => u.value?.settings.default_lens === y.value);
    function bt() {
      Ke.value || oe([Se({ default_lens: y.value })]);
    }
    function gt() {
      oe([ds(y.value, M.value[y.value] || {})]);
    }
    async function ht() {
      E.value = null, await be(), C.value?.focus();
    }
    function kt(m) {
      E.value = {
        x: m.clientX,
        y: m.clientY,
        items: [
          { label: "Set as default lens", action: bt, disabled: Ke.value },
          { label: "Remember view", action: gt }
        ]
      };
    }
    function $t(m, f, g) {
      return oe([{
        initiative: os,
        dependency: ls,
        milestone: Je,
        layer: Qo,
        outcome: ts
      }[m](f, g)]);
    }
    function wt(m, f) {
      const g = u.value;
      if (!g) return [];
      if (m !== "initiative")
        return [{
          dependency: We,
          milestone: us,
          layer: Zo,
          outcome: ns
        }[m](f)];
      const T = [];
      for (const q of g.dependencies)
        (q.from_id === f || q.to_id === f) && T.push(We(q.id));
      for (const q of g.milestones)
        q.initiative_ids.includes(f) && T.push(Je(q.id, { initiative_ids: q.initiative_ids.filter((ve) => ve !== f) }));
      return T.push(rs(f)), T;
    }
    function De(m, f) {
      const g = wt(m, f);
      g.length && (k.value?.id === f && (k.value = null), oe(g));
    }
    function Fe(m, f) {
      const g = ss(m, f), T = ++K;
      hs(A, [g], T), oe([g], { moveRevision: T });
    }
    function ze(m) {
      const f = u.value;
      if (!f || !f.layers.length) return;
      const g = ce(), T = m || (i.value ? f.initiatives.find((q) => q.id === i.value)?.layer_id : "") || f.layers[0].id;
      oe([is({ id: g, title: "New initiative", layerId: T, startPeriod: f.current_period, status: "idea" })]), ae("initiative", g);
    }
    function Ue() {
      const m = u.value;
      if (!m) return;
      const f = ce(), g = m.layers.reduce((T, q) => Math.max(T, q.sort_order), -1) + 1;
      oe([je({ id: f, title: "New layer", color: c[g % c.length], sortOrder: g })]), ae("layer", f);
    }
    function Et() {
      const m = b.map((f, g) => je({ title: f, color: c[g % c.length], sortOrder: g }));
      oe(m);
    }
    function Ct() {
      const m = u.value;
      if (!m) return;
      const f = ce();
      oe([es({ id: f, title: "New outcome", sortOrder: m.outcomes.length })]), ae("outcome", f);
    }
    function It() {
      const m = u.value;
      if (!m || !m.current_period) return;
      const f = ce();
      oe([as({ id: f, title: "New milestone", period: m.current_period })]), ae("milestone", f);
    }
    function Ye(m) {
      const f = u.value;
      if (!f) return;
      const g = jt(f.settings.origin, m, f.settings.period_kind);
      g && oe([Se({ origin: g })]);
    }
    function xt(m) {
      const f = Math.max(1, Math.round(Number(m.target.value) || 0));
      oe([Se({ columns: f })]);
    }
    function Dt(m, f) {
      const g = u.value;
      if (!g) return;
      const T = vs(f, g.current_period, g.settings.period_kind);
      T !== null && (ae("initiative", m), I.value = { id: m, horizon: f, period: ge(T, g.settings.period_kind) });
    }
    function Mt() {
      const m = I.value;
      m && (I.value = null, Fe(m.id, { startPeriod: m.period }));
    }
    function ke(m, f, g) {
      if (!a.value) return;
      const T = [{ label: "Open in panel", action: () => ae(f, g) }];
      if (f === "initiative") {
        const q = u.value, ve = i.value;
        ve && ve !== g && (T.push({ label: `Make “${Ve(ve)}” need this`, action: () => void oe([Ge({ fromId: g, toId: ve })]) }), T.push({ label: `Make this need “${Ve(ve)}”`, action: () => void oe([Ge({ fromId: ve, toId: g })]) })), q && T.push({ label: "Add initiative in this layer", action: () => ze(q.initiatives.find((Tt) => Tt.id === g)?.layer_id) });
      }
      T.push({ label: `Remove ${f}`, action: () => De(f, g), danger: !0 }), E.value = { x: m.clientX, y: m.clientY, items: T };
    }
    function Ve(m) {
      return u.value?.initiatives.find((f) => f.id === m)?.title || m;
    }
    function _t(m) {
      E.value = {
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
    function me(m) {
      m.preventDefault(), m.stopPropagation();
    }
    function St(m) {
      if (!l.value) return;
      if (Pe(m.target)) {
        if (m.key === "Escape") {
          const T = m.target;
          typeof T.blur == "function" && T.blur(), me(m);
        }
        return;
      }
      const f = Is({ key: m.key, ctrlKey: m.ctrlKey, metaKey: m.metaKey, shiftKey: m.shiftKey, altKey: m.altKey, target: m.target });
      if (f) {
        me(m), Re(f);
        return;
      }
      const g = Cs({ key: m.key, ctrlKey: m.ctrlKey, metaKey: m.metaKey, shiftKey: m.shiftKey, target: m.target });
      !a.value && ["undo", "redo", "delete"].includes(g || "") || (g === "undo" ? (me(m), he("undo")) : g === "redo" ? (me(m), he("redo")) : g === "delete" ? k.value && (me(m), De(k.value.kind, k.value.id)) : g === "escape" && (E.value ? (me(m), E.value = null) : I.value ? (me(m), I.value = null) : k.value && (me(m), k.value = null)));
    }
    let Me = [];
    return Ze(async () => {
      await xe();
      const m = u.value?.thread_id;
      if (m)
        try {
          Me.push(bs(m, vn, {
            subscribe: Ot,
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
        } catch (g) {
          m.push(g);
        }
      if (Me = [], m.length) throw new AggregateError(m, "Couldn’t close live updates.");
    }), (m, f) => (d(), v("div", {
      ref_key: "rootEl",
      ref: C,
      class: Y(["rm", { "rm--preview": !l.value }]),
      tabindex: "0",
      onKeydown: St
    }, [
      o("header", Ts, [
        o("span", Ns, [
          U(s(ne), {
            icon: "tabler:map-2",
            "aria-hidden": "true"
          }),
          f[13] || (f[13] = o("span", null, "Roadmap", -1))
        ]),
        l.value ? (d(), v("nav", As, [
          (d(!0), v(O, null, L(s(Ne), (g) => (d(), v("button", {
            key: g,
            class: Y(["rm-lens-btn", { "is-active": y.value === g }]),
            "aria-pressed": y.value === g,
            title: `${g[0].toUpperCase() + g.slice(1)} lens`,
            "aria-label": `${g[0].toUpperCase() + g.slice(1)} lens`,
            onClick: (T) => Re(g)
          }, [
            U(s(ne), {
              icon: vt[g],
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            o("span", null, D(g[0].toUpperCase() + g.slice(1)), 1)
          ], 10, Os))), 128))
        ])) : B("", !0),
        f[15] || (f[15] = o("span", { class: "rm-spacer" }, null, -1)),
        l.value && u.value ? (d(), v("div", Ls, [
          y.value === "timeline" ? (d(), v(O, { key: 0 }, [
            o("button", {
              class: "rm-icon-btn",
              title: "Earlier window",
              "aria-label": "Earlier window",
              onClick: f[0] || (f[0] = (g) => Ye(-1))
            }, [
              U(s(ne), {
                icon: "tabler:chevron-left",
                "aria-hidden": "true"
              })
            ]),
            o("span", Ps, D(mt.value), 1),
            o("button", {
              class: "rm-icon-btn",
              title: "Later window",
              "aria-label": "Later window",
              onClick: f[1] || (f[1] = (g) => Ye(1))
            }, [
              U(s(ne), {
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
              (d(), v(O, null, L([3, 4, 5, 6, 8, 12], (g) => o("option", {
                key: g,
                value: g
              }, D(g) + " cols", 9, Rs)), 64))
            ], 40, Bs),
            o("button", {
              class: Y(["rm-chip-btn", { "is-on": G.value }]),
              onClick: f[2] || (f[2] = (g) => le("timeline", "dropped"))
            }, "Dropped", 2)
          ], 64)) : y.value === "horizons" ? (d(), v("button", {
            key: 1,
            class: Y(["rm-chip-btn", { "is-on": W.value }]),
            onClick: f[3] || (f[3] = (g) => le("horizons", "past"))
          }, "Shipped", 2)) : y.value === "strata" ? (d(), v(O, { key: 2 }, [
            o("button", {
              class: Y(["rm-chip-btn", { "is-on": fe.value }]),
              onClick: f[4] || (f[4] = (g) => le("strata", "informs"))
            }, "Informs", 2),
            o("button", {
              class: Y(["rm-chip-btn", { "is-on": Z.value }]),
              onClick: f[5] || (f[5] = (g) => le("strata", "critical"))
            }, "Critical", 2)
          ], 64)) : (d(), v("button", {
            key: 3,
            class: Y(["rm-chip-btn", { "is-on": x.value }]),
            onClick: f[6] || (f[6] = (g) => le("outcomes", "progress"))
          }, "Sort by progress", 2)),
          o("button", {
            class: "rm-icon-btn rm-more-btn",
            title: "View options",
            "aria-label": "View options",
            onClick: kt
          }, [
            U(s(ne), {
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
            U(s(ne), {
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
            onClick: f[7] || (f[7] = (g) => he("undo"))
          }, [
            U(s(ne), {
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
            onClick: f[8] || (f[8] = (g) => he("redo"))
          }, [
            U(s(ne), {
              icon: "tabler:arrow-forward-up",
              "aria-hidden": "true"
            })
          ], 8, Fs)) : B("", !0),
          o("button", {
            class: Y(["rm-icon-btn", { "is-on": w.value }]),
            title: "Toggle panel",
            "aria-label": "Toggle panel",
            onClick: f[9] || (f[9] = (g) => w.value = !w.value)
          }, [
            U(s(ne), {
              icon: "tabler:layout-sidebar-right",
              "aria-hidden": "true"
            })
          ], 2)
        ])) : B("", !0)
      ]),
      h.value ? (d(), v("div", zs, [
        o("span", null, D(h.value), 1),
        o("button", {
          class: "rm-icon-btn",
          title: "Dismiss",
          "aria-label": "Dismiss",
          onClick: f[10] || (f[10] = (g) => h.value = "")
        }, [
          U(s(ne), {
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
            starter: b,
            onAddLayer: Ue,
            onAddStarter: Et
          }, null, 8, ["editable"])) : u.value && y.value === "timeline" && X.value ? (d(), de(Wo, {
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
          }, null, 8, ["state", "model", "selected-id", "trace", "editable", "compact"])) : u.value && y.value === "horizons" ? (d(), de(an, {
            key: 3,
            columns: P.value,
            "period-kind": u.value.settings.period_kind,
            "selected-id": i.value,
            trace: r.value,
            editable: a.value,
            onSelect: ae,
            onSchedule: Dt,
            onContext: ke
          }, null, 8, ["columns", "period-kind", "selected-id", "trace", "editable"])) : u.value && y.value === "strata" ? (d(), de(xo, {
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
          selection: k.value,
          trace: r.value,
          editable: a.value,
          suggestion: I.value,
          "apply-patch": $t,
          onRemove: De,
          onSelect: ae,
          onApplySuggestion: Mt,
          onDismissSuggestion: f[11] || (f[11] = (g) => I.value = null),
          onClose: f[12] || (f[12] = (g) => w.value = !1)
        }, null, 8, ["state", "selection", "trace", "editable", "suggestion"])) : B("", !0)
      ]),
      !l.value && u.value ? (d(), v("footer", qs, [
        o("span", null, D(u.value.counts.initiatives) + " initiatives across " + D(u.value.counts.layers) + " layers", 1),
        u.value.current_period ? (d(), v("span", Xs, D(s(Ce)(u.value.current_period, u.value.settings.period_kind)), 1)) : B("", !0)
      ])) : B("", !0),
      E.value ? (d(), de(Pt, {
        key: 2,
        x: E.value.x,
        y: E.value.y,
        items: E.value.items,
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
//# sourceMappingURL=lazy-mount-CHgcjQa_.js.map
