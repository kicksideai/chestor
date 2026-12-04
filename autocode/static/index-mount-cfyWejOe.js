import { b as xe, u as je, a as He, P as Ge } from "./wc-runtime-CvWl7e3g.js";
import { defineComponent as ke, openBlock as a, createElementBlock as o, createElementVNode as e, createVNode as w, unref as n, toDisplayString as c, createCommentVNode as m, renderSlot as Fe, createBlock as ne, withCtx as pe, ref as d, computed as W, onMounted as Ve, watch as ge, withDirectives as M, vModelText as le, Fragment as B, renderList as X, vModelSelect as oe, createTextVNode as N, isRef as ye, vModelCheckbox as ze, onUnmounted as he, normalizeClass as se, nextTick as Ie, withModifiers as Le } from "vue";
import { Icon as O } from "@iconify/vue";
import { host as we, config as Ke } from "@wippy-fe/proxy";
import { s as $e, u as be, j as Qe, a as Te, f as Xe, e as Ye } from "./accounts.vue_vue_type_script_setup_true_lang-CEw4pLe3.js";
import { a as z, e as ue, f as Ze, _ as qe, g as et, h as Ce, d as Ae, l as Se, b as Ee, i as Pe, j as Ne, t as tt, s as Ue, A as at, c as Oe, u as De, r as Me } from "./Disclosure.vue_vue_type_script_setup_true_lang-TdBeipnD.js";
import { d as lt, e as ot, u as st, _ as We, a as Je } from "./trait-tools.vue_vue_type_script_setup_true_lang-D2QA-z1p.js";
const nt = { class: "kx-head" }, ut = { class: "kx-head-icon" }, it = { class: "kx-head-text" }, ct = { class: "kx-title" }, rt = { class: "kx-head-sub" }, dt = { class: "kx-head-actions" }, vt = {
  key: 0,
  class: "kx-count"
}, pt = {
  key: 1,
  class: "kx-search",
  role: "search"
}, kt = ["value", "placeholder", "aria-label"], mt = /* @__PURE__ */ ke({
  __name: "page-head",
  props: {
    title: {},
    subtitle: {},
    count: {},
    action: {},
    query: { default: "" },
    placeholder: {},
    icon: { default: "tabler:robot" }
  },
  emits: ["update:query", "create"],
  setup(L) {
    return (S, D) => (a(), o("header", nt, [
      e("div", ut, [
        w(n(O), {
          icon: L.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      e("div", it, [
        e("h1", ct, c(L.title), 1),
        e("p", rt, c(L.subtitle), 1)
      ]),
      e("div", dt, [
        L.count ? (a(), o("span", vt, c(L.count), 1)) : m("", !0),
        L.placeholder ? (a(), o("div", pt, [
          w(n(O), {
            icon: "tabler:search",
            "aria-hidden": "true"
          }),
          e("input", {
            type: "search",
            value: L.query,
            class: "kx-search-input kx-focus-halo",
            placeholder: L.placeholder,
            "aria-label": L.placeholder,
            onInput: D[0] || (D[0] = (s) => S.$emit("update:query", s.target.value))
          }, null, 40, kt),
          L.query ? (a(), o("button", {
            key: 0,
            type: "button",
            class: "kx-search-clear kx-focus-outline",
            "aria-label": "Clear search",
            onClick: D[1] || (D[1] = (s) => S.$emit("update:query", ""))
          }, [
            w(n(O), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ])) : m("", !0)
        ])) : m("", !0),
        Fe(S.$slots, "actions"),
        L.action ? (a(), ne(n($e), {
          key: 2,
          label: L.action,
          onClick: D[2] || (D[2] = (s) => S.$emit("create"))
        }, {
          icon: pe(() => [
            w(n(O), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["label"])) : m("", !0)
      ])
    ]));
  }
}), ft = ["disabled"], yt = { class: "ac-field ac-composer" }, gt = { class: "ac-field" }, bt = ["value"], _t = { class: "ac-field" }, ht = {
  key: 0,
  class: "ac-muted"
}, $t = {
  key: 1,
  class: "ac-muted"
}, xt = {
  key: 2,
  class: "ac-muted"
}, wt = { class: "ac-picker-row" }, Ct = { class: "ac-field" }, Ut = ["value"], Rt = { value: "" }, Vt = ["value"], It = { class: "ac-field" }, Lt = ["value"], Tt = ["value"], qt = { class: "ac-field" }, At = ["value"], St = ["value"], Et = { class: "ac-form" }, Pt = { class: "ac-field" }, Nt = { class: "ac-field" }, Ot = { class: "ac-field" }, Dt = {
  key: 0,
  class: "ac-check"
}, Mt = {
  key: 3,
  class: "kx-err",
  role: "alert"
}, Wt = { class: "ac-dialog-foot" }, Jt = ["disabled"], Bt = /* @__PURE__ */ ke({
  __name: "task-form",
  props: {
    accounts: {},
    images: {},
    workspaces: {}
  },
  emits: ["started", "goto", "agentChanged", "cancel", "busy"],
  setup(L, { emit: S }) {
    const D = L, s = S, U = be(), K = d(null), R = d([]), _ = d(""), E = d({}), h = W(() => R.value.find((u) => u.id === _.value));
    Ve(async () => {
      try {
        R.value = await z.profiles();
      } catch (u) {
        re.value = ue(u, "Could not load profiles.");
      }
    });
    function V() {
      E.value = {};
    }
    function T(u) {
      _.value ? E.value = { ...E.value, ...u } : C.value = { ...C.value, ...u };
    }
    function j() {
      const u = U.value.settings_path;
      u && K.value?.dispatchEvent(new CustomEvent("navigate", { detail: { path: u }, bubbles: !0, composed: !0 }));
    }
    const C = d({ agent: lt(U.value, D.accounts), account_id: "", image_id: "", workspace_id: "", repo_url: "" }), $ = W(() => ot(_.value ? E.value : C.value, h.value)), { now: I, driver: x, agentAccounts: H, ready: q, agentImages: k, invalidOptions: Q, optionValues: P, invalidImage: g, invalidAccount: b, invalidWorkspace: Z, selectAgent: F } = st($, {
      catalog: () => U.value,
      accounts: () => D.accounts,
      images: () => D.images,
      workspaces: () => D.workspaces
    }, "live", () => !!_.value), A = W({
      get: () => $.value.agent ?? "",
      set: (u) => {
        if (u === $.value.agent) return;
        const i = F(u);
        T({ agent: u, account_id: i.account_id, image_id: i.image_id, options: i.options, unattended: i.unattended });
      }
    });
    function Y(u) {
      return W({ get: () => $.value[u] ?? "", set: (i) => T({ [u]: i }) });
    }
    const G = Y("account_id"), ee = W(() => D.accounts.filter((u) => u.agent === A.value && u.reconnect_required)), y = W(() => ee.value.some((u) => u.id === G.value)), l = Y("image_id"), t = Y("workspace_id"), r = Y("repo_url"), v = Y("repo_ref"), J = W({ get: () => $.value.run_timeout ?? "", set: (u) => T({ run_timeout: u }) }), ae = d(""), me = W({ get: () => P.value, set: (u) => T({ options: u }) }), ce = W({ get: () => $.value.unattended ?? !!x.value?.unattended, set: (u) => T({ unattended: u }) }), de = W({ get: () => $.value.tools, set: (u) => T({ tools: u }) }), ve = d(!1), ie = d(!1), re = d("");
    function _e(u) {
      return et(u, I.value) === "cooling" ? `${u.label} (cooling down${u.cooldown_until ? " until " + Ce(u.cooldown_until) : ""})` : u.label;
    }
    ge(A, (u) => s("agentChanged", u), { immediate: !0 });
    let te;
    ge([_, A, G, l, t, r, v, J, ae, me, ce, de], () => {
      te = void 0;
    }, { deep: !0, flush: "sync" });
    async function f() {
      if (!(ie.value || ve.value || y.value)) {
        re.value = "", ie.value = !0, s("busy", !0);
        try {
          const u = {
            tools: de.value,
            agent: A.value,
            account_id: G.value,
            image_id: l.value,
            workspace_id: t.value,
            repo_url: r.value,
            repo_ref: v.value.trim() || void 0,
            timeout: J.value.trim() || void 0,
            prompt: ae.value,
            options: $.value.options ?? {},
            unattended: ce.value
          }, { run_timeout: i, ...p } = E.value, fe = _.value ? {
            profile_id: _.value,
            prompt: ae.value,
            options: $.value.options ?? {},
            ...p,
            ...i !== void 0 ? { timeout: i } : {}
          } : u, Re = JSON.stringify(fe);
          (!te || te.snapshot !== Re) && (te = { snapshot: Re, key: crypto.randomUUID(), body: { ...fe, options: JSON.parse(JSON.stringify(fe.options)) } });
          const { run_id: Be } = await z.startRun({ ...te.body, idempotency_key: te.key });
          te = void 0, ae.value = "", s("started", Be);
        } catch (u) {
          re.value = ue(u, "Could not start the task.");
        } finally {
          ie.value = !1, s("busy", !1);
        }
      }
    }
    return (u, i) => (a(), o("fieldset", {
      ref_key: "root",
      ref: K,
      class: "ac-form ac-new",
      disabled: ie.value
    }, [
      e("label", yt, [
        i[17] || (i[17] = e("span", null, "Prompt", -1)),
        M(e("textarea", {
          "onUpdate:modelValue": i[0] || (i[0] = (p) => ae.value = p),
          autofocus: "",
          rows: "8",
          class: "kx-focus-halo",
          placeholder: "What should the agent do?"
        }, null, 512), [
          [le, ae.value]
        ])
      ]),
      e("label", gt, [
        i[19] || (i[19] = e("span", null, "Profile", -1)),
        M(e("select", {
          "onUpdate:modelValue": i[1] || (i[1] = (p) => _.value = p),
          "aria-label": "Profile",
          class: "kx-focus-halo",
          onChange: V
        }, [
          i[18] || (i[18] = e("option", { value: "" }, "Custom task", -1)),
          (a(!0), o(B, null, X(R.value, (p) => (a(), o("option", {
            key: p.id,
            value: p.id
          }, c(p.title), 9, bt))), 128))
        ], 544), [
          [oe, _.value]
        ])
      ]),
      e("div", _t, [
        i[20] || (i[20] = e("span", null, "Agent", -1)),
        w(Qe, {
          modelValue: A.value,
          "onUpdate:modelValue": i[2] || (i[2] = (p) => A.value = p),
          agents: n(U).agents
        }, null, 8, ["modelValue", "agents"])
      ]),
      ee.value.length ? (a(), o("div", ht, [
        (a(!0), o(B, null, X(ee.value, (p) => (a(), o("p", {
          key: p.id
        }, [
          e("strong", null, c(p.label) + " · Reconnect required", 1),
          i[21] || (i[21] = e("br", null, null, -1)),
          N(c(n(Ze)(p)), 1)
        ]))), 128)),
        e("button", {
          class: "ac-link kx-focus-outline",
          type: "button",
          onClick: i[3] || (i[3] = (p) => s("goto", "accounts", A.value))
        }, "Manage accounts")
      ])) : A.value && !n(H).length ? (a(), o("p", $t, [
        N(" No " + c(n(x)?.title) + " accounts you can run on. ", 1),
        e("button", {
          class: "ac-link kx-focus-outline",
          type: "button",
          onClick: i[4] || (i[4] = (p) => s("goto", "accounts", A.value))
        }, "Add an account")
      ])) : m("", !0),
      n(k).length ? m("", !0) : (a(), o("p", xt, [
        N(" No usable image with " + c(n(x)?.title ?? A.value) + ". " + c(n(U).can_images ? "Prepare an image in Autocode management." : "Ask an administrator to prepare and share an image.") + " ", 1),
        n(U).can_images && n(U).settings_path ? (a(), o("button", {
          key: 0,
          class: "ac-link kx-focus-outline",
          type: "button",
          onClick: j
        }, "Manage images")) : m("", !0)
      ])),
      e("div", wt, [
        e("label", Ct, [
          i[22] || (i[22] = e("span", null, "Account", -1)),
          M(e("select", {
            "onUpdate:modelValue": i[5] || (i[5] = (p) => ye(G) ? G.value = p : null),
            class: "kx-focus-halo"
          }, [
            _.value && n(b) ? (a(), o("option", {
              key: 0,
              value: n(G)
            }, c(n(G)) + " (unavailable)", 9, Ut)) : m("", !0),
            e("option", Rt, "Auto (" + c(n(q).length) + " ready)", 1),
            (a(!0), o(B, null, X(n(H), (p) => (a(), o("option", {
              key: p.id,
              value: p.id
            }, c(_e(p)), 9, Vt))), 128))
          ], 512), [
            [oe, n(G)]
          ])
        ]),
        e("label", It, [
          i[23] || (i[23] = e("span", null, "Image", -1)),
          M(e("select", {
            "onUpdate:modelValue": i[6] || (i[6] = (p) => ye(l) ? l.value = p : null),
            class: "kx-focus-halo"
          }, [
            _.value && n(g) && n(l) ? (a(), o("option", {
              key: 0,
              value: n(l)
            }, c(n(l)) + " (unavailable)", 9, Lt)) : m("", !0),
            (a(!0), o(B, null, X(n(k), (p) => (a(), o("option", {
              key: p.id,
              value: p.id
            }, c(p.label), 9, Tt))), 128))
          ], 512), [
            [oe, n(l)]
          ])
        ]),
        e("label", qt, [
          i[25] || (i[25] = e("span", null, "Workspace", -1)),
          M(e("select", {
            "onUpdate:modelValue": i[7] || (i[7] = (p) => ye(t) ? t.value = p : null),
            class: "kx-focus-halo"
          }, [
            i[24] || (i[24] = e("option", { value: "" }, "Scratch directory", -1)),
            _.value && n(Z) ? (a(), o("option", {
              key: 0,
              value: n(t)
            }, c(n(t)) + " (unavailable)", 9, At)) : m("", !0),
            (a(!0), o(B, null, X(L.workspaces, (p) => (a(), o("option", {
              key: p.id,
              value: p.id
            }, c(p.name) + c(p.writable ? "" : " (read-only)"), 9, St))), 128))
          ], 512), [
            [oe, n(t)]
          ])
        ])
      ]),
      w(qe, {
        class: "ac-advanced",
        label: "Advanced"
      }, {
        default: pe(() => [
          e("div", Et, [
            e("label", Pt, [
              i[26] || (i[26] = e("span", null, "Git repository", -1)),
              M(e("input", {
                "onUpdate:modelValue": i[8] || (i[8] = (p) => ye(r) ? r.value = p : null),
                class: "ac-mono kx-focus-halo",
                placeholder: "Optional: https://github.com/org/repo.git"
              }, null, 512), [
                [le, n(r)]
              ])
            ]),
            e("label", Nt, [
              i[27] || (i[27] = e("span", null, "Repository ref", -1)),
              M(e("input", {
                "onUpdate:modelValue": i[9] || (i[9] = (p) => ye(v) ? v.value = p : null),
                "aria-label": "Repository ref",
                class: "ac-mono kx-focus-halo",
                placeholder: "Default branch"
              }, null, 512), [
                [le, n(v)]
              ])
            ]),
            e("label", Ot, [
              i[28] || (i[28] = e("span", null, "Run timeout", -1)),
              M(e("input", {
                "onUpdate:modelValue": i[10] || (i[10] = (p) => J.value = p),
                maxlength: "64",
                class: "ac-mono kx-focus-halo",
                placeholder: "Use configured timeout"
              }, null, 512), [
                [le, J.value]
              ])
            ]),
            n(x)?.unattended ? (a(), o("label", Dt, [
              M(e("input", {
                "onUpdate:modelValue": i[11] || (i[11] = (p) => ce.value = p),
                type: "checkbox",
                class: "kx-focus-outline"
              }, null, 512), [
                [ze, ce.value]
              ]),
              i[29] || (i[29] = N(" Unattended · skip permission prompts when the image allows it ", -1))
            ])) : m("", !0),
            w(We, {
              modelValue: de.value,
              "onUpdate:modelValue": i[12] || (i[12] = (p) => de.value = p),
              agent: A.value,
              onInvalid: i[13] || (i[13] = (p) => ve.value = p)
            }, null, 8, ["modelValue", "agent"]),
            n(x) ? (a(), ne(Je, {
              key: _.value + n(x).id,
              modelValue: me.value,
              "onUpdate:modelValue": i[14] || (i[14] = (p) => me.value = p),
              options: n(x).options,
              defaults: { ...ce.value ? n(x).unattended : {}, ...h.value?.options },
              onInvalid: i[15] || (i[15] = (p) => Q.value = p)
            }, null, 8, ["modelValue", "options", "defaults"])) : m("", !0)
          ])
        ]),
        _: 1
      }),
      re.value ? (a(), o("p", Mt, c(re.value), 1)) : m("", !0),
      e("footer", Wt, [
        e("button", {
          type: "button",
          class: "ac-btn kx-focus-halo",
          onClick: i[16] || (i[16] = (p) => s("cancel"))
        }, "Cancel"),
        e("button", {
          type: "button",
          class: "ac-btn primary kx-focus-halo",
          disabled: ie.value || ve.value || y.value || n(Q) > 0 || !_.value && (!A.value || !(n(G) || n(q).length) || !n(l)) || !ae.value.trim(),
          onClick: f
        }, [
          w(n(O), { icon: "tabler:player-play" }),
          N(" " + c(ie.value ? "Starting…" : "Start"), 1)
        ], 8, Jt)
      ])
    ], 8, ft));
  }
}), jt = {
  key: 0,
  class: "kx-empty",
  role: "status"
}, Ht = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, Gt = {
  key: 2,
  class: "kx-loading"
}, Ft = { class: "ac-detail-head" }, zt = { class: "ac-card-head" }, Kt = { class: "ac-detail-badges" }, Qt = { key: 0 }, Xt = {
  key: 0,
  class: "ac-muted ac-outcome-reason"
}, Yt = ["disabled"], Zt = { class: "ac-detail-title" }, ea = { class: "ac-run-meta ac-detail-meta" }, ta = ["title"], aa = { key: 0 }, la = { key: 1 }, oa = { key: 2 }, sa = { key: 3 }, na = { key: 4 }, ua = { key: 5 }, ia = { class: "ac-pre" }, ca = {
  key: 0,
  class: "ac-muted"
}, ra = {
  key: 0,
  class: "ac-detail-section",
  "aria-label": "Usage by model"
}, da = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, va = {
  class: "ac-detail-section",
  "aria-labelledby": "ac-prompt-heading"
}, pa = { class: "ac-section-head" }, ka = ["aria-expanded"], ma = {
  key: 2,
  class: "ac-detail-section ac-result",
  "aria-labelledby": "ac-result-heading"
}, fa = { class: "ac-section-head" }, ya = { id: "ac-result-heading" }, ga = { class: "ac-row-actions" }, ba = ["aria-expanded"], _a = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, ha = ["role"], $a = { key: 0 }, xa = {
  class: "ac-detail-section",
  "aria-labelledby": "ac-log-heading"
}, wa = { class: "ac-section-head" }, Ca = { class: "ac-muted" }, Ua = ["disabled"], Ra = ["disabled"], Va = {
  class: "ac-stream",
  tabindex: "0",
  "aria-label": "Task log"
}, Ia = { class: "ac-event-kind" }, La = { class: "ac-event-text" }, Ta = {
  key: 0,
  class: "ac-muted ac-pulse"
}, qa = {
  key: 1,
  class: "ac-muted"
}, Aa = 500, Sa = /* @__PURE__ */ ke({
  __name: "run-detail",
  props: {
    runId: {},
    accounts: {},
    images: {},
    workspaces: {}
  },
  setup(L) {
    const S = L, D = be(), s = d(null), U = d([]), K = d(0), R = d(!1), _ = d(!1);
    let E;
    const h = d(!1), V = d(""), T = d(!1), j = d(null), C = d(!1), $ = d("");
    let I = null;
    const x = d(!1), H = d(!1), q = d(!1), k = d(""), Q = Ae(), P = W(() => (s.value?.prompt.length ?? 0) > 500 || (s.value?.prompt.split(`
`).length ?? 0) > 5), g = W(() => (s.value?.result.length ?? 0) > 1800 || (s.value?.result.split(`
`).length ?? 0) > 10), b = W(() => {
      const f = s.value?.error_native?.details?.code;
      return typeof f == "string" ? f : "";
    }), Z = W(() => s.value?.status === "queued" && b.value === "autocode.docker_unavailable");
    let F = !0, A = !0, Y, G;
    const ee = (f) => f.status === "queued" || f.status === "running";
    function y() {
      I && (A = I.scrollHeight - I.scrollTop - I.clientHeight < 40);
    }
    Ve(() => {
      I = j.value?.closest(".ac") ?? null, I?.addEventListener("scroll", y, { passive: !0 });
    }), he(() => {
      I?.removeEventListener("scroll", y), I = null;
    });
    const l = Ue(async () => {
      try {
        const f = E ?? (s.value ? void 0 : 0);
        E = void 0;
        let u = await z.run(S.runId, f === void 0 ? K.value : void 0, f);
        if (!F) return;
        if (f === void 0 && (u.more || h.value && u.events.length)) {
          if (u = await z.run(S.runId, void 0, 0), !F) return;
          U.value = u.events, R.value = u.more, h.value = !1;
        } else if (f !== void 0)
          U.value = u.events, R.value = u.more, h.value = f !== 0;
        else if (u.events.length) {
          const i = Math.max(0, U.value.length + u.events.length - Aa);
          i && U.value.splice(0, i), U.value.push(...u.events), R.value = R.value || i > 0;
        }
        T.value = !1, s.value = u.run, h.value || (K.value = u.next_seq), await Ie(), F && A && I && I.scrollTo({ top: I.scrollHeight }), V.value = "";
      } catch (f) {
        if (!F) return;
        T.value = f instanceof at && f.code === "autocode.run_not_found", T.value && (s.value = null, U.value = []), V.value = T.value ? "" : ue(f, "Could not load the task.");
      } finally {
        _.value = !1;
      }
    });
    function t() {
      _.value || !U.value.length || (A = !1, _.value = !0, E = U.value[0].seq, l());
    }
    function r() {
      _.value || (A = !0, _.value = !0, E = 0, l());
    }
    const v = Se.run(S.runId, () => {
      l();
    });
    xe(l), he(() => {
      F = !1, v(), clearTimeout(G), clearTimeout(Y);
    });
    async function J() {
      try {
        if (!s.value || !await we.confirm({
          header: "Cancel task",
          message: `Cancel "${s.value.prompt.split(`
`)[0]}" (${s.value.id})? Execution will stop; task history will remain.`,
          icon: "tabler:player-stop",
          acceptLabel: "Cancel task",
          rejectLabel: "Keep task",
          acceptClass: "p-button-danger"
        })) return;
        await z.cancelRun(S.runId), await l();
      } catch (f) {
        V.value = ue(f, "Could not cancel the task.");
      }
    }
    async function ae(f) {
      try {
        await navigator.clipboard.writeText(f);
      } catch {
        const u = document.createElement("textarea"), i = j.value?.getRootNode(), p = i instanceof ShadowRoot || i instanceof Document ? i.activeElement : null, fe = p instanceof HTMLElement ? p : null;
        u.value = f, u.readOnly = !0, u.style.cssText = "position:fixed;opacity:0;pointer-events:none;", j.value?.append(u);
        try {
          if (u.select(), !document.execCommand("copy")) throw new Error("Copy failed");
        } finally {
          u.remove(), fe?.focus({ preventScroll: !0 });
        }
      }
    }
    async function me() {
      try {
        await ae(s.value?.result ?? ""), q.value = !0, k.value = "", clearTimeout(G), G = setTimeout(() => {
          q.value = !1;
        }, 2e3);
      } catch {
        k.value = "Could not copy. Select the result text to copy it.";
      }
    }
    async function ce() {
      try {
        const f = new URL(Ke.env.APP_API_URL || "/", window.location.href);
        await ae(new URL(`/autocode/runs/${encodeURIComponent(S.runId)}`, f).href), C.value = !0, $.value = "", clearTimeout(Y), Y = setTimeout(() => {
          C.value = !1;
        }, 2e3);
      } catch {
        $.value = "Could not copy the link. Try again.";
      }
    }
    function de() {
      H.value = !H.value;
    }
    function ve(f) {
      return typeof f.options?.model == "string" ? f.options.model : "";
    }
    function ie(f) {
      return S.accounts.find((u) => u.id === f)?.label ?? "Unlisted account";
    }
    function re(f) {
      return S.workspaces.find((u) => u.id === f)?.name ?? "Unlisted workspace";
    }
    function _e(f) {
      return S.images.find((u) => u.id === f)?.label ?? "Unlisted image";
    }
    function te(f) {
      const u = [];
      return f.input_tokens !== void 0 && u.push(`${f.input_tokens} input`), f.output_tokens !== void 0 && u.push(`${f.output_tokens} output`), f.cached_tokens !== void 0 && u.push(`${f.cached_tokens} cached`), f.cache_write_tokens !== void 0 && u.push(`${f.cache_write_tokens} cache write`), f.reasoning_tokens !== void 0 && u.push(`${f.reasoning_tokens} reasoning`), f.cost_decimal !== void 0 && f.currency ? u.push(`${f.cost_decimal} ${f.currency}`) : f.cost_usd !== void 0 && u.push(`$${f.cost_usd}`), u.join(" · ");
    }
    return (f, u) => (a(), o("section", {
      ref_key: "detail",
      ref: j,
      class: "ac-form ac-detail"
    }, [
      T.value ? (a(), o("div", jt, [...u[2] || (u[2] = [
        e("h1", null, "Run not found", -1),
        e("p", null, "This run does not exist or you do not have access to it.", -1)
      ])])) : m("", !0),
      V.value ? (a(), o("p", Ht, [
        N(c(V.value) + " ", 1),
        e("button", {
          type: "button",
          class: "ac-link kx-focus-outline",
          onClick: u[0] || (u[0] = //@ts-ignore
          (...i) => n(l) && n(l)(...i))
        }, "Retry")
      ])) : m("", !0),
      !s.value && !V.value && !T.value ? (a(), o("div", Gt, [
        w(n(O), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        u[3] || (u[3] = N(" Loading the task…", -1))
      ])) : s.value ? (a(), o(B, { key: 3 }, [
        e("header", Ft, [
          e("div", zt, [
            e("div", Kt, [
              e("span", {
                class: se(["kx-tag-sm ac-tone", s.value.status])
              }, "Session " + c(s.value.status), 3),
              s.value.options.report_outcome === !0 && !ee(s.value) ? (a(), o("div", Qt, [
                e("span", {
                  class: se(["kx-tag-sm ac-tone", s.value.outcome])
                }, "Outcome: " + c(s.value.outcome ?? "no verdict"), 3),
                s.value.outcome_reason ? (a(), o("p", Xt, c(s.value.outcome_reason), 1)) : m("", !0)
              ])) : m("", !0)
            ]),
            e("button", {
              type: "button",
              class: "ac-btn kx-focus-halo",
              "aria-live": "polite",
              onClick: ce
            }, [
              w(n(O), {
                icon: C.value ? "tabler:check" : "tabler:link"
              }, null, 8, ["icon"]),
              N(c(C.value ? "Link copied" : "Copy link"), 1)
            ]),
            ee(s.value) ? (a(), o("button", {
              key: 0,
              type: "button",
              class: "ac-btn danger kx-focus-halo",
              disabled: s.value.cancel_requested,
              onClick: J
            }, [
              w(n(O), { icon: "tabler:player-stop" }),
              N(" " + c(s.value.cancel_requested ? "Cancelling…" : "Cancel"), 1)
            ], 8, Yt)) : m("", !0)
          ]),
          e("h1", Zt, c(s.value.prompt.split(`
`)[0]), 1),
          e("div", ea, [
            e("span", null, [
              w(n(O), {
                icon: n(Ee)(s.value.agent, n(D).agents)
              }, null, 8, ["icon"]),
              N(c(n(D).agents.find((i) => i.id === s.value?.agent)?.title ?? s.value.agent), 1)
            ]),
            e("span", null, c(ie(s.value.account_id)), 1),
            e("span", null, c(_e(s.value.image_id)), 1),
            e("span", {
              title: n(Ce)(s.value.started_at || s.value.created_at)
            }, c(s.value.started_at ? "Started" : "Queued") + " " + c(n(Pe)(s.value.started_at || s.value.created_at, n(Q))), 9, ta),
            s.value.started_at ? (a(), o("span", aa, c(n(Ne)(s.value, n(Q))) + " " + c(ee(s.value) ? "elapsed" : "duration"), 1)) : m("", !0),
            s.value.timeout_ms ? (a(), o("span", la, c(n(tt)(s.value.timeout_ms)), 1)) : m("", !0),
            e("span", null, c(s.value.unattended ? "Unattended" : "Attended"), 1),
            s.value.workflow ? (a(), o("span", oa, "Workflow")) : m("", !0),
            s.value.workspace_id ? (a(), o("span", sa, c(re(s.value.workspace_id)), 1)) : m("", !0),
            ve(s.value) ? (a(), o("span", na, c(ve(s.value)), 1)) : m("", !0),
            te(s.value.usage) ? (a(), o("span", ua, c(te(s.value.usage)), 1)) : m("", !0)
          ])
        ]),
        w(qe, {
          class: "ac-detail-section",
          label: "Effective options"
        }, {
          default: pe(() => [
            e("pre", ia, c(JSON.stringify(s.value.options, null, 2)), 1),
            s.value.endpoint ? (a(), o("p", ca, c(s.value.endpoint.protocol) + " · " + c(s.value.endpoint.base_url) + " · " + c(s.value.endpoint.model), 1)) : m("", !0)
          ]),
          _: 1
        }),
        s.value.usage.models ? (a(), o("section", ra, [
          u[4] || (u[4] = e("h3", null, "Usage by model", -1)),
          (a(!0), o(B, null, X(s.value.usage.models, (i, p) => (a(), o("p", {
            key: p,
            class: "ac-muted"
          }, c(p) + " · " + c(te(i)), 1))), 128))
        ])) : m("", !0),
        $.value ? (a(), o("p", da, c($.value), 1)) : m("", !0),
        e("section", va, [
          e("div", pa, [
            u[5] || (u[5] = e("h3", { id: "ac-prompt-heading" }, "Prompt", -1)),
            P.value ? (a(), o("button", {
              key: 0,
              type: "button",
              class: "ac-link kx-focus-outline",
              "aria-expanded": x.value,
              "aria-controls": "ac-prompt-text",
              onClick: u[1] || (u[1] = (i) => x.value = !x.value)
            }, c(x.value ? "Collapse prompt" : "Expand prompt"), 9, ka)) : m("", !0)
          ]),
          e("pre", {
            id: "ac-prompt-text",
            class: se(["ac-pre ac-prompt", { expanded: x.value || !P.value }])
          }, [
            e("span", null, c(s.value.prompt), 1)
          ], 2)
        ]),
        s.value.result ? (a(), o("section", ma, [
          e("div", fa, [
            e("h3", ya, c(s.value.status === "succeeded" ? "Result" : "Partial result"), 1),
            e("div", ga, [
              g.value ? (a(), o("button", {
                key: 0,
                type: "button",
                class: "ac-link kx-focus-outline",
                "aria-expanded": H.value,
                "aria-controls": "ac-result-text",
                onClick: de
              }, c(H.value ? "Collapse result" : "Expand result"), 9, ba)) : m("", !0),
              e("button", {
                type: "button",
                class: "ac-btn kx-focus-halo",
                onClick: me
              }, [
                w(n(O), {
                  icon: q.value ? "tabler:check" : "tabler:copy"
                }, null, 8, ["icon"]),
                N(c(q.value ? "Copied" : "Copy"), 1)
              ])
            ])
          ]),
          k.value ? (a(), o("p", _a, c(k.value), 1)) : m("", !0),
          e("pre", {
            id: "ac-result-text",
            class: se(["ac-pre ac-result-text", { expanded: H.value }]),
            tabindex: "0",
            "aria-label": "Result"
          }, c(s.value.result), 3)
        ])) : m("", !0),
        s.value.error ? (a(), o("p", {
          key: 3,
          class: se({ "kx-err": !Z.value }),
          role: Z.value ? "status" : "alert"
        }, [
          N(c(s.value.error) + " ", 1),
          b.value ? (a(), o("small", $a, [
            e("code", null, c(b.value), 1)
          ])) : m("", !0)
        ], 10, ha)) : m("", !0),
        e("section", xa, [
          e("div", wa, [
            u[6] || (u[6] = e("h3", { id: "ac-log-heading" }, "Log", -1)),
            e("span", Ca, c(U.value.length) + " events", 1)
          ]),
          R.value ? (a(), o("button", {
            key: 0,
            type: "button",
            class: "ac-link kx-focus-outline",
            disabled: _.value,
            onClick: t
          }, c(_.value ? "Loading…" : "Load earlier"), 9, Ua)) : m("", !0),
          h.value ? (a(), o("button", {
            key: 1,
            type: "button",
            class: "ac-link kx-focus-outline",
            disabled: _.value,
            onClick: r
          }, "Latest", 8, Ra)) : m("", !0),
          e("div", Va, [
            (a(!0), o(B, null, X(U.value, (i) => (a(), o("div", {
              key: i.seq,
              class: se(["ac-event", i.kind])
            }, [
              e("span", Ia, c(i.kind), 1),
              e("pre", La, c(i.text), 1)
            ], 2))), 128)),
            ee(s.value) && !Z.value ? (a(), o("div", Ta, c(s.value.status === "queued" ? "Waiting to start…" : "Working…"), 1)) : !ee(s.value) && !U.value.length ? (a(), o("div", qa, "No log events.")) : m("", !0)
          ])
        ])
      ], 64)) : m("", !0)
    ], 512));
  }
}), Ea = {
  key: 0,
  "aria-label": "Task details"
}, Pa = { class: "ac-detail-back" }, Na = {
  key: 1,
  class: "kx-loading"
}, Oa = { key: 2 }, Da = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, Ma = {
  key: 1,
  class: "kx-empty"
}, Wa = { class: "kx-empty-ico" }, Ja = { class: "kx-empty-sub" }, Ba = {
  key: 2,
  class: "kx-empty"
}, ja = {
  key: 3,
  class: "ac-run-list"
}, Ha = ["onClick"], Ga = { class: "ac-run-copy" }, Fa = { class: "ac-run-title-row" }, za = { class: "ac-run-title" }, Ka = {
  key: 1,
  class: "kx-tag-sm ac-tone"
}, Qa = { class: "ac-run-meta" }, Xa = ["title"], Ya = { key: 0 }, Za = {
  key: 4,
  class: "ac-load-more"
}, el = /* @__PURE__ */ ke({
  __name: "tasks",
  props: {
    query: {},
    runId: {}
  },
  emits: ["goto", "agentChanged", "count", "open", "close"],
  setup(L, { expose: S, emit: D }) {
    const s = Oe(), U = d([]), K = L, R = D, _ = be(), E = d(!1), h = d(!1);
    S({ open: () => {
      E.value = !0;
    } });
    const V = d([]), T = d([]), j = d([]), C = d([]), $ = d(), I = d(!1), x = d(""), H = Ae(), q = d(!1);
    let k = 0, Q = 1;
    async function P() {
      const t = [];
      let r;
      for (let v = 0; v < Q; v++) {
        const J = await z.runs(r);
        if (!s() || (t.push(...J.runs), r = J.next_cursor, !r)) break;
      }
      return { runs: t, next_cursor: r };
    }
    const g = Ue(async () => {
      k++, q.value = !0;
      try {
        await Me(
          () => Promise.all([z.accounts(), z.images(), P(), z.workspaces()]),
          ([t, r, , v]) => [...t, ...r, ...v.workspaces].map((J) => J.id),
          U,
          s,
          ([t, r, v, J]) => {
            V.value = t, T.value = r, C.value = v.runs, $.value = v.next_cursor, j.value = J.workspaces, I.value = !0, x.value = "";
          },
          () => {
            g();
          }
        );
      } catch (t) {
        s() && (x.value = ue(t, "Could not load tasks."));
      } finally {
        s() && (q.value = !1);
      }
    }, s), b = Se.runs(() => {
      g();
    });
    De(() => U.value, () => {
      g();
    }), xe(g), he(b);
    const Z = d(!1);
    async function F() {
      if (!(!$.value || Z.value || q.value)) {
        Z.value = !0;
        try {
          const t = k, r = await z.runs($.value);
          if (!s() || k !== t) return;
          const v = new Set(C.value.map((J) => J.id));
          C.value.push(...r.runs.filter((J) => !v.has(J.id))), $.value = r.next_cursor, Q++;
        } catch (t) {
          s() && (x.value = ue(t, "Could not load more tasks."));
        } finally {
          s() && (Z.value = !1);
        }
      }
    }
    function A(t) {
      E.value = !1, R("open", t);
    }
    const Y = W(() => V.value.some((t) => t.usable && t.enabled)), G = W(() => C.value.filter((t) => [t.prompt_summary, t.status, t.agent, ee(t.agent), l(t.account_id)].join(" ").toLowerCase().includes(K.query.trim().toLowerCase())));
    ge(() => C.value.length, (t) => R("count", t));
    function ee(t) {
      return _.value.agents.find((r) => r.id === t)?.title ?? t;
    }
    function y(t) {
      return T.value.find((r) => r.id === t)?.label ?? "Unlisted image";
    }
    function l(t) {
      return V.value.find((r) => r.id === t)?.label ?? "Unlisted account";
    }
    return (t, r) => L.runId ? (a(), o("section", Ea, [
      e("div", Pa, [
        e("button", {
          type: "button",
          class: "ac-btn kx-focus-halo",
          onClick: r[0] || (r[0] = (v) => R("close"))
        }, [
          w(n(O), { icon: "tabler:arrow-left" }),
          r[9] || (r[9] = N(" Back to tasks", -1))
        ])
      ]),
      (a(), ne(Sa, {
        key: L.runId,
        "run-id": L.runId,
        accounts: V.value,
        images: T.value,
        workspaces: j.value
      }, null, 8, ["run-id", "accounts", "images", "workspaces"]))
    ])) : I.value ? (a(), o("div", Oa, [
      x.value ? (a(), o("p", Da, [
        N(c(x.value) + " ", 1),
        e("button", {
          class: "ac-link kx-focus-outline",
          type: "button",
          onClick: r[2] || (r[2] = //@ts-ignore
          (...v) => n(g) && n(g)(...v))
        }, "Retry")
      ])) : m("", !0),
      C.value.length ? G.value.length ? m("", !0) : (a(), o("div", Ba, [...r[12] || (r[12] = [
        e("div", { class: "kx-empty-title" }, "No matches", -1),
        e("div", { class: "kx-empty-sub" }, "Try another task, agent or account.", -1)
      ])])) : (a(), o("div", Ma, [
        e("div", Wa, [
          w(n(O), { icon: "tabler:terminal-2" })
        ]),
        r[11] || (r[11] = e("div", { class: "kx-empty-title" }, "No tasks yet", -1)),
        e("div", Ja, c(Y.value ? "Give a coding agent a task and follow its progress here." : "Add an account to give your coding agent a place to start."), 1),
        w(n($e), {
          label: Y.value ? "New task" : "Add account",
          onClick: r[3] || (r[3] = (v) => Y.value ? E.value = !0 : R("goto"))
        }, {
          icon: pe(() => [
            w(n(O), { icon: "tabler:plus" })
          ]),
          _: 1
        }, 8, ["label"])
      ])),
      G.value.length ? (a(), o("ul", ja, [
        (a(!0), o(B, null, X(G.value, (v) => (a(), o("li", {
          key: v.id,
          class: "ac-run"
        }, [
          e("button", {
            type: "button",
            class: "ac-run-main kx-focus-halo",
            onClick: (J) => R("open", v.id)
          }, [
            e("span", Ga, [
              e("span", Fa, [
                e("span", za, c(v.prompt_summary.split(`
`)[0]), 1),
                e("span", {
                  class: se(["kx-tag-sm ac-tone", v.status])
                }, "Session " + c(v.status), 3),
                v.outcome ? (a(), o("span", {
                  key: 0,
                  class: se(["kx-tag-sm ac-tone", v.outcome])
                }, "Outcome: " + c(v.outcome), 3)) : m("", !0),
                v.workflow ? (a(), o("span", Ka, "Workflow")) : m("", !0)
              ]),
              e("span", Qa, [
                e("span", null, [
                  w(n(O), {
                    icon: n(Ee)(v.agent, n(_).agents)
                  }, null, 8, ["icon"]),
                  N(c(ee(v.agent)), 1)
                ]),
                e("span", null, c(l(v.account_id)), 1),
                e("span", null, c(y(v.image_id)), 1),
                e("span", {
                  title: n(Ce)(v.started_at || v.created_at)
                }, c(n(Pe)(v.started_at || v.created_at, n(H))), 9, Xa),
                v.started_at ? (a(), o("span", Ya, c(n(Ne)(v, n(H))) + " " + c(v.status === "running" ? "elapsed" : "duration"), 1)) : m("", !0)
              ])
            ]),
            w(n(O), {
              icon: "tabler:chevron-right",
              class: "ac-run-chevron ac-muted"
            })
          ], 8, Ha)
        ]))), 128))
      ])) : m("", !0),
      $.value ? (a(), o("div", Za, [
        w(n($e), {
          label: "Load more",
          loading: Z.value,
          disabled: q.value,
          onClick: F
        }, null, 8, ["loading", "disabled"])
      ])) : m("", !0),
      E.value ? (a(), ne(Te, {
        key: 5,
        title: "New task",
        busy: h.value,
        wide: "",
        onClose: r[8] || (r[8] = (v) => E.value = !1)
      }, {
        default: pe(() => [
          w(Bt, {
            onBusy: r[4] || (r[4] = (v) => h.value = v),
            accounts: V.value,
            images: T.value,
            workspaces: j.value,
            onStarted: A,
            onCancel: r[5] || (r[5] = (v) => E.value = !1),
            onAgentChanged: r[6] || (r[6] = (v) => R("agentChanged", v)),
            onGoto: r[7] || (r[7] = (v, J) => R("goto", J))
          }, null, 8, ["accounts", "images", "workspaces"])
        ]),
        _: 1
      }, 8, ["busy"])) : m("", !0)
    ])) : (a(), o("div", Na, [
      x.value ? (a(), o(B, { key: 0 }, [
        N(c(x.value) + " ", 1),
        e("button", {
          class: "ac-link kx-focus-outline",
          type: "button",
          onClick: r[1] || (r[1] = //@ts-ignore
          (...v) => n(g) && n(g)(...v))
        }, "Retry")
      ], 64)) : (a(), o(B, { key: 1 }, [
        w(n(O), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        r[10] || (r[10] = N(" Loading tasks…", -1))
      ], 64))
    ]));
  }
}), tl = ["aria-busy"], al = {
  key: 0,
  class: "kx-empty",
  role: "status"
}, ll = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, ol = {
  key: 2,
  class: "kx-empty"
}, sl = {
  key: 3,
  class: "kx-empty"
}, nl = {
  key: 4,
  class: "ac-list"
}, ul = { class: "ac-account-main" }, il = { class: "ac-row-title" }, cl = { class: "ac-row-name" }, rl = { class: "ac-muted" }, dl = {
  key: 0,
  class: "ac-muted ac-mono"
}, vl = { class: "ac-row-actions" }, pl = ["onClick"], kl = ["onClick"], ml = ["onClick"], fl = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, yl = ["disabled"], gl = { class: "ac-field" }, bl = { class: "ac-field" }, _l = ["value"], hl = { class: "ac-field" }, $l = ["value"], xl = {
  key: 0,
  class: "ac-field"
}, wl = ["value"], Cl = { class: "ac-field" }, Ul = ["value"], Rl = { class: "ac-field" }, Vl = ["value"], Il = { class: "ac-field" }, Ll = ["value"], Tl = { class: "ac-field" }, ql = { class: "ac-field" }, Al = { class: "ac-field" }, Sl = { class: "ac-field" }, El = { class: "ac-field" }, Pl = {
  key: 2,
  class: "ac-check"
}, Nl = ["checked"], Ol = { class: "ac-dialog-foot" }, Dl = ["disabled"], Ml = /* @__PURE__ */ ke({
  __name: "profiles",
  props: {
    query: {}
  },
  emits: ["count"],
  setup(L, { expose: S, emit: D }) {
    const s = Oe(), U = L, K = D, R = be(), _ = d([]), E = d([]), h = d([]), V = d([]), T = d([]), j = d(""), C = d(""), $ = d(!0), I = d(!1), x = d(0), H = d(!1), q = d(null), k = d(null), Q = d(""), P = d(""), g = d(""), b = W(() => R.value.agents.find((y) => y.id === k.value?.agent)), Z = W(() => _.value.filter((y) => `${y.title} ${y.agent}`.toLowerCase().includes(U.query.toLowerCase()))), F = Ue(async () => {
      try {
        await Me(
          () => Promise.all([z.profiles(), z.accounts(), z.images(), z.workspaces()]),
          ([y, l, t, r]) => [...y.map((v) => v.id), ...l.map((v) => v.id), ...t.map((v) => v.id), ...r.workspaces.map((v) => v.id)],
          E,
          s,
          ([y, l, t, r]) => {
            _.value = y, h.value = l, V.value = t, T.value = r.workspaces, K("count", y.length), j.value = "";
          },
          () => {
            F();
          }
        );
      } catch (y) {
        s() && (j.value = ue(y, "Could not load profiles."));
      } finally {
        s() && ($.value = !1);
      }
    }, s);
    De(() => E.value, F), xe(F);
    function A(y, l = !1) {
      q.value = y && !l ? y.id : null, k.value = y ? {
        title: y.title + (l ? " copy" : ""),
        agent: y.agent,
        account_id: y.account_id ?? "",
        account_pool: [...y.account_pool ?? []],
        image_id: y.image_id,
        workspace_id: y.workspace_id ?? "",
        tools: y.tools ? JSON.parse(JSON.stringify(y.tools)) : void 0,
        repo_url: y.repo_url,
        repo_ref: y.repo_ref,
        run_timeout: y.run_timeout,
        options: JSON.parse(JSON.stringify(y.options)),
        unattended: y.unattended
      } : { title: "", agent: R.value.agents[0]?.id ?? "", image_id: "", options: {}, account_pool: [], account_id: "", workspace_id: "" }, Q.value = y?.endpoint?.protocol ?? b.value?.endpoints[0] ?? "", P.value = y?.endpoint?.base_url ?? "", g.value = y?.endpoint?.model ?? "", x.value = 0, C.value = "";
    }
    function Y() {
      k.value && (k.value.account_id = "", k.value.account_pool = [], k.value.options = {}, Q.value = b.value?.endpoints[0] ?? "", P.value = "", g.value = "");
    }
    async function G() {
      if (!(!k.value || I.value || x.value || H.value)) {
        I.value = !0, C.value = "";
        try {
          const y = { ...k.value, account_pool: k.value.account_id ? [] : k.value.account_pool };
          if (b.value?.endpoints.length ? y.endpoint = { protocol: Q.value, base_url: P.value.trim(), model: g.value.trim() || void 0 } : q.value && _.value.some((l) => l.id === q.value && l.endpoint?.base_url) && (y.endpoint = { protocol: "", base_url: "" }), q.value ? await z.updateProfile(q.value, y) : await z.createProfile(y), !s()) return;
          k.value = null, await F();
        } catch (y) {
          s() && (C.value = ue(y, "Could not save the profile."));
        } finally {
          s() && (I.value = !1);
        }
      }
    }
    async function ee(y) {
      if (await we.confirm({ header: "Delete profile", message: `Delete ${y.title}?`, acceptLabel: "Delete" }))
        try {
          await z.deleteProfile(y.id), await F();
        } catch (l) {
          s() && (j.value = ue(l, "Could not delete the profile."));
        }
    }
    return S({ open: A }), (y, l) => (a(), o("section", { "aria-busy": $.value }, [
      $.value ? (a(), o("p", al, "Loading profiles…")) : j.value ? (a(), o("div", ll, [
        N(c(j.value) + " ", 1),
        e("button", {
          type: "button",
          class: "ac-btn kx-focus-halo",
          "aria-label": "Retry profiles",
          onClick: l[0] || (l[0] = //@ts-ignore
          (...t) => n(F) && n(F)(...t))
        }, "Retry")
      ])) : _.value.length ? Z.value.length ? (a(), o("ul", nl, [
        (a(!0), o(B, null, X(Z.value, (t) => (a(), o("li", {
          key: t.id,
          class: "ac-row ac-account ac-hover-actions"
        }, [
          e("div", ul, [
            e("div", il, [
              w(n(O), { icon: "tabler:robot" }),
              e("span", cl, c(t.title), 1)
            ]),
            e("p", rl, c(n(R).agents.find((r) => r.id === t.agent)?.title ?? t.agent) + " · " + c(t.endpoint?.model ?? t.options.model ?? "CLI default model"), 1),
            t.endpoint ? (a(), o("p", dl, c(t.endpoint.base_url), 1)) : m("", !0)
          ]),
          e("div", vl, [
            e("button", {
              type: "button",
              class: "ac-icon-btn kx-focus-outline",
              "aria-label": "Duplicate profile",
              onClick: (r) => A(t, !0)
            }, [
              w(n(O), { icon: "tabler:copy" })
            ], 8, pl),
            t.writable ? (a(), o("button", {
              key: 0,
              type: "button",
              class: "ac-icon-btn kx-focus-outline",
              "aria-label": "Edit profile",
              onClick: (r) => A(t)
            }, [
              w(n(O), { icon: "tabler:pencil" })
            ], 8, kl)) : m("", !0),
            t.deletable ? (a(), o("button", {
              key: 1,
              type: "button",
              class: "ac-icon-btn kx-focus-outline",
              "aria-label": "Delete profile",
              onClick: (r) => ee(t)
            }, [
              w(n(O), { icon: "tabler:trash" })
            ], 8, ml)) : m("", !0)
          ])
        ]))), 128))
      ])) : (a(), o("p", sl, "No matches.")) : (a(), o("p", ol, "Create a profile to reuse agent and task settings.")),
      k.value ? (a(), ne(Te, {
        key: 5,
        title: q.value ? "Edit profile" : "Create profile",
        busy: I.value,
        onClose: l[19] || (l[19] = (t) => k.value = null)
      }, {
        default: pe(() => [
          e("form", {
            class: "ac-form",
            onSubmit: Le(G, ["prevent"])
          }, [
            C.value ? (a(), o("p", fl, c(C.value), 1)) : m("", !0),
            e("fieldset", {
              class: "ac-form",
              disabled: I.value
            }, [
              e("label", gl, [
                l[20] || (l[20] = e("span", null, "Title", -1)),
                M(e("input", {
                  "onUpdate:modelValue": l[1] || (l[1] = (t) => k.value.title = t),
                  "aria-label": "Profile title",
                  class: "kx-focus-halo",
                  required: "",
                  maxlength: "200"
                }, null, 512), [
                  [le, k.value.title]
                ])
              ]),
              e("label", bl, [
                l[21] || (l[21] = e("span", null, "Agent", -1)),
                M(e("select", {
                  "onUpdate:modelValue": l[2] || (l[2] = (t) => k.value.agent = t),
                  class: "kx-focus-halo",
                  onChange: Y
                }, [
                  (a(!0), o(B, null, X(n(R).agents, (t) => (a(), o("option", {
                    key: t.id,
                    value: t.id
                  }, c(t.title), 9, _l))), 128))
                ], 544), [
                  [oe, k.value.agent]
                ])
              ]),
              e("label", hl, [
                l[23] || (l[23] = e("span", null, "Account", -1)),
                M(e("select", {
                  "onUpdate:modelValue": l[3] || (l[3] = (t) => k.value.account_id = t),
                  class: "kx-focus-halo"
                }, [
                  l[22] || (l[22] = e("option", { value: "" }, "Auto balance", -1)),
                  (a(!0), o(B, null, X(h.value.filter((t) => t.agent === k.value?.agent), (t) => (a(), o("option", {
                    key: t.id,
                    value: t.id
                  }, c(t.label), 9, $l))), 128))
                ], 512), [
                  [oe, k.value.account_id]
                ])
              ]),
              k.value.account_id ? m("", !0) : (a(), o("label", xl, [
                l[24] || (l[24] = e("span", null, "Account pool (empty uses all usable accounts)", -1)),
                M(e("select", {
                  "onUpdate:modelValue": l[4] || (l[4] = (t) => k.value.account_pool = t),
                  multiple: "",
                  class: "kx-focus-halo"
                }, [
                  (a(!0), o(B, null, X(h.value.filter((t) => t.agent === k.value?.agent), (t) => (a(), o("option", {
                    key: t.id,
                    value: t.id
                  }, c(t.label), 9, wl))), 128))
                ], 512), [
                  [oe, k.value.account_pool]
                ])
              ])),
              e("label", Cl, [
                l[26] || (l[26] = e("span", null, "Image", -1)),
                M(e("select", {
                  "onUpdate:modelValue": l[5] || (l[5] = (t) => k.value.image_id = t),
                  required: "",
                  class: "kx-focus-halo"
                }, [
                  l[25] || (l[25] = e("option", { value: "" }, "Choose an image", -1)),
                  (a(!0), o(B, null, X(V.value.filter((t) => t.agents.includes(k.value?.agent ?? "")), (t) => (a(), o("option", {
                    key: t.id,
                    value: t.id
                  }, c(t.label), 9, Ul))), 128))
                ], 512), [
                  [oe, k.value.image_id]
                ])
              ]),
              e("label", Rl, [
                l[28] || (l[28] = e("span", null, "Workspace", -1)),
                M(e("select", {
                  "onUpdate:modelValue": l[6] || (l[6] = (t) => k.value.workspace_id = t),
                  class: "kx-focus-halo"
                }, [
                  l[27] || (l[27] = e("option", { value: "" }, "Scratch directory", -1)),
                  (a(!0), o(B, null, X(T.value, (t) => (a(), o("option", {
                    key: t.id,
                    value: t.id
                  }, c(t.name), 9, Vl))), 128))
                ], 512), [
                  [oe, k.value.workspace_id]
                ])
              ]),
              b.value?.endpoints.length ? (a(), o(B, { key: 1 }, [
                e("label", Il, [
                  l[29] || (l[29] = e("span", null, "Endpoint protocol", -1)),
                  M(e("select", {
                    "onUpdate:modelValue": l[7] || (l[7] = (t) => Q.value = t),
                    class: "kx-focus-halo"
                  }, [
                    (a(!0), o(B, null, X(b.value.endpoints, (t) => (a(), o("option", {
                      key: t,
                      value: t
                    }, c(t), 9, Ll))), 128))
                  ], 512), [
                    [oe, Q.value]
                  ])
                ]),
                e("label", Tl, [
                  l[30] || (l[30] = e("span", null, "Endpoint URL", -1)),
                  M(e("input", {
                    "onUpdate:modelValue": l[8] || (l[8] = (t) => P.value = t),
                    class: "kx-focus-halo",
                    placeholder: "Use account endpoint",
                    maxlength: "512"
                  }, null, 512), [
                    [le, P.value]
                  ])
                ]),
                e("label", ql, [
                  l[31] || (l[31] = e("span", null, "Endpoint model", -1)),
                  M(e("input", {
                    "onUpdate:modelValue": l[9] || (l[9] = (t) => g.value = t),
                    class: "kx-focus-halo",
                    maxlength: "200"
                  }, null, 512), [
                    [le, g.value]
                  ])
                ])
              ], 64)) : m("", !0),
              e("label", Al, [
                l[32] || (l[32] = e("span", null, "Repository URL", -1)),
                M(e("input", {
                  "onUpdate:modelValue": l[10] || (l[10] = (t) => k.value.repo_url = t),
                  class: "kx-focus-halo",
                  maxlength: "2000"
                }, null, 512), [
                  [le, k.value.repo_url]
                ])
              ]),
              e("label", Sl, [
                l[33] || (l[33] = e("span", null, "Repository ref", -1)),
                M(e("input", {
                  "onUpdate:modelValue": l[11] || (l[11] = (t) => k.value.repo_ref = t),
                  class: "kx-focus-halo",
                  maxlength: "200"
                }, null, 512), [
                  [le, k.value.repo_ref]
                ])
              ]),
              e("label", El, [
                l[34] || (l[34] = e("span", null, "Run timeout", -1)),
                M(e("input", {
                  "onUpdate:modelValue": l[12] || (l[12] = (t) => k.value.run_timeout = t),
                  class: "kx-focus-halo",
                  placeholder: "Use configured timeout",
                  maxlength: "64"
                }, null, 512), [
                  [le, k.value.run_timeout]
                ])
              ]),
              b.value?.unattended ? (a(), o("label", Pl, [
                e("input", {
                  checked: k.value.unattended !== !1,
                  onChange: l[13] || (l[13] = (t) => k.value.unattended = t.target.checked),
                  type: "checkbox",
                  class: "kx-focus-outline"
                }, null, 40, Nl),
                l[35] || (l[35] = N("Unattended · skip permission prompts when the image allows it", -1))
              ])) : m("", !0),
              w(We, {
                modelValue: k.value.tools,
                "onUpdate:modelValue": l[14] || (l[14] = (t) => k.value.tools = t),
                agent: k.value.agent,
                onInvalid: l[15] || (l[15] = (t) => H.value = t)
              }, null, 8, ["modelValue", "agent"]),
              b.value ? (a(), ne(Je, {
                key: b.value.id,
                modelValue: k.value.options,
                "onUpdate:modelValue": l[16] || (l[16] = (t) => k.value.options = t),
                options: b.value.options,
                defaults: k.value.unattended !== !1 ? b.value.unattended : {},
                onInvalid: l[17] || (l[17] = (t) => x.value = t)
              }, null, 8, ["modelValue", "options", "defaults"])) : m("", !0),
              e("footer", Ol, [
                e("button", {
                  type: "button",
                  class: "ac-btn kx-focus-halo",
                  onClick: l[18] || (l[18] = (t) => k.value = null)
                }, "Cancel"),
                e("button", {
                  type: "submit",
                  class: "ac-btn primary kx-focus-halo",
                  disabled: I.value || !!x.value || H.value
                }, "Save", 8, Dl)
              ])
            ], 8, yl)
          ], 32)
        ]),
        _: 1
      }, 8, ["title", "busy"])) : m("", !0)
    ], 8, tl));
  }
}), Wl = { class: "ac" }, Jl = {
  key: 1,
  class: "ac-bar"
}, Bl = {
  class: "ac-tabs",
  "aria-label": "Autocode views"
}, jl = ["aria-pressed", "onClick"], Hl = ["href"], Gl = {
  key: 2,
  class: "kx-err"
}, Fl = {
  key: 3,
  class: "kx-loading"
}, zl = {
  key: 0,
  class: "kx-empty"
}, Kl = /* @__PURE__ */ ke({
  __name: "autocode",
  setup(L) {
    const S = je(), D = He(), s = d(null);
    ge(() => S.value?.route, () => {
      s.value = null;
    });
    const U = W(() => s.value ?? S.value?.route ?? ""), K = W(() => {
      const P = /^\/?runs\/([^/]+)\/?$/.exec(U.value);
      try {
        return P ? decodeURIComponent(P[1]) : "";
      } catch {
        return "";
      }
    }), R = W(() => !!U.value && U.value !== "/" && !K.value);
    function _(P) {
      h.value = "tasks", s.value = P, D("navigate", { path: P });
    }
    const E = [
      { id: "tasks", label: "Tasks", icon: "tabler:player-play" },
      { id: "profiles", label: "Profiles", icon: "tabler:robot" },
      { id: "accounts", label: "Accounts", icon: "tabler:key" }
    ], h = d("tasks"), { catalog: V, error: T, load: j } = Xe(), C = d(""), $ = d(0), I = d(null), x = d(null), H = d(null), q = d("");
    async function k(P) {
      P && (q.value = P), h.value = "accounts", C.value = "", await Ie(), H.value?.open();
    }
    function Q() {
      h.value === "tasks" ? I.value?.open() : h.value === "profiles" ? x.value?.open() : H.value?.open();
    }
    return (P, g) => (a(), o("div", Wl, [
      !K.value && !R.value ? (a(), ne(mt, {
        key: 0,
        title: "Autocode",
        subtitle: "Run coding agents with your accounts and workspaces.",
        count: `${$.value} ${h.value === "tasks" ? "task" : h.value === "profiles" ? "profile" : "account"}${$.value === 1 ? "" : "s"}`,
        action: h.value === "tasks" ? "New task" : h.value === "profiles" ? "Create profile" : "Add account",
        query: C.value,
        "onUpdate:query": g[0] || (g[0] = (b) => C.value = b),
        placeholder: h.value === "tasks" ? "Search tasks…" : h.value === "profiles" ? "Search profiles…" : "Search accounts…",
        onCreate: Q
      }, null, 8, ["count", "action", "query", "placeholder"])) : m("", !0),
      !K.value && !R.value ? (a(), o("div", Jl, [
        e("nav", Bl, [
          (a(), o(B, null, X(E, (b) => e("button", {
            key: b.id,
            type: "button",
            class: se(["ac-tab kx-focus-outline", { active: h.value === b.id }]),
            "aria-pressed": h.value === b.id,
            onClick: (Z) => {
              h.value !== b.id && (h.value = b.id, C.value = "", $.value = 0);
            }
          }, [
            w(n(O), {
              icon: b.icon
            }, null, 8, ["icon"]),
            N(" " + c(b.label), 1)
          ], 10, jl)), 64))
        ]),
        n(V)?.settings_path && (n(V).can_images || n(V).can_workspaces || n(V).can_prune) ? (a(), o("a", {
          key: 0,
          class: "ac-link kx-focus-outline",
          href: n(V).settings_path,
          onClick: g[1] || (g[1] = Le((b) => n(we).navigate(n(V).settings_path), ["prevent"]))
        }, "Images, workspaces and Docker", 8, Hl)) : m("", !0)
      ])) : m("", !0),
      n(T) && !n(V) ? (a(), o("p", Gl, [
        N(c(n(T)) + " ", 1),
        e("button", {
          class: "ac-link kx-focus-outline",
          type: "button",
          onClick: g[2] || (g[2] = //@ts-ignore
          (...b) => n(j) && n(j)(...b))
        }, "Retry")
      ])) : n(V) ? (a(), o("main", {
        key: 4,
        class: se(["ac-body", { "ac-detail-page": K.value || R.value }])
      }, [
        R.value ? (a(), o("div", zl, [
          g[11] || (g[11] = e("h1", null, "Run not found", -1)),
          e("button", {
            type: "button",
            class: "ac-btn kx-focus-halo",
            onClick: g[3] || (g[3] = (b) => _(""))
          }, "Back to tasks")
        ])) : K.value || h.value === "tasks" ? (a(), ne(el, {
          key: 1,
          ref_key: "tasks",
          ref: I,
          query: C.value,
          "run-id": K.value,
          onOpen: g[4] || (g[4] = (b) => _("runs/" + encodeURIComponent(b))),
          onClose: g[5] || (g[5] = (b) => _("")),
          onCount: g[6] || (g[6] = (b) => $.value = b),
          onAgentChanged: g[7] || (g[7] = (b) => q.value = b),
          onGoto: k
        }, null, 8, ["query", "run-id"])) : h.value === "profiles" ? (a(), ne(Ml, {
          key: 2,
          ref_key: "profiles",
          ref: x,
          query: C.value,
          onCount: g[8] || (g[8] = (b) => $.value = b)
        }, null, 8, ["query"])) : (a(), ne(Ye, {
          key: 3,
          ref_key: "accounts",
          ref: H,
          query: C.value,
          "selected-agent": q.value,
          onCount: g[9] || (g[9] = (b) => $.value = b)
        }, null, 8, ["query", "selected-agent"]))
      ], 2)) : (a(), o("div", Fl, [
        w(n(O), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        g[10] || (g[10] = N(" Loading…", -1))
      ]))
    ]));
  }
}), lo = {
  rootComponent: Kl,
  plugins: [Ge]
};
export {
  lo as mountConfig
};
