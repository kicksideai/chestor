import { b as he, u as Je, a as Be, P as He } from "./wc-runtime-CvWl7e3g.js";
import { defineComponent as pe, openBlock as a, createElementBlock as o, createElementVNode as e, createVNode as w, unref as l, toDisplayString as r, createCommentVNode as m, renderSlot as je, createBlock as oe, withCtx as ve, ref as d, computed as F, onMounted as Ue, watch as me, withDirectives as O, vModelText as ae, Fragment as j, renderList as ee, vModelSelect as le, createTextVNode as W, isRef as fe, vModelCheckbox as Ge, onUnmounted as be, normalizeClass as re, nextTick as Ve, withModifiers as Re } from "vue";
import { Icon as N } from "@iconify/vue";
import { host as $e, config as Fe } from "@wippy-fe/proxy";
import { s as _e, u as ye, j as ze, a as Ie, f as Ke, e as Qe } from "./accounts.vue_vue_type_script_setup_true_lang-BS36zsOI.js";
import { a as z, e as se, _ as Le, f as Xe, g as xe, d as Te, l as Ae, b as qe, h as Ee, i as Se, t as Ye, s as we, A as Ze, c as Pe, u as Ne, r as Oe } from "./Disclosure.vue_vue_type_script_setup_true_lang-CrWwplXA.js";
import { d as et, e as tt, u as at, _ as De, a as Me } from "./trait-tools.vue_vue_type_script_setup_true_lang-wf7bmzEl.js";
const lt = { class: "kx-head" }, ot = { class: "kx-head-icon" }, st = { class: "kx-head-text" }, nt = { class: "kx-title" }, ut = { class: "kx-head-sub" }, it = { class: "kx-head-actions" }, rt = {
  key: 0,
  class: "kx-count"
}, ct = {
  key: 1,
  class: "kx-search",
  role: "search"
}, dt = ["value", "placeholder", "aria-label"], vt = /* @__PURE__ */ pe({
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
    return (q, D) => (a(), o("header", lt, [
      e("div", ot, [
        w(l(N), {
          icon: L.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      e("div", st, [
        e("h1", nt, r(L.title), 1),
        e("p", ut, r(L.subtitle), 1)
      ]),
      e("div", it, [
        L.count ? (a(), o("span", rt, r(L.count), 1)) : m("", !0),
        L.placeholder ? (a(), o("div", ct, [
          w(l(N), {
            icon: "tabler:search",
            "aria-hidden": "true"
          }),
          e("input", {
            type: "search",
            value: L.query,
            class: "kx-search-input kx-focus-halo",
            placeholder: L.placeholder,
            "aria-label": L.placeholder,
            onInput: D[0] || (D[0] = (n) => q.$emit("update:query", n.target.value))
          }, null, 40, dt),
          L.query ? (a(), o("button", {
            key: 0,
            type: "button",
            class: "kx-search-clear kx-focus-outline",
            "aria-label": "Clear search",
            onClick: D[1] || (D[1] = (n) => q.$emit("update:query", ""))
          }, [
            w(l(N), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ])) : m("", !0)
        ])) : m("", !0),
        je(q.$slots, "actions"),
        L.action ? (a(), oe(l(_e), {
          key: 2,
          label: L.action,
          onClick: D[2] || (D[2] = (n) => q.$emit("create"))
        }, {
          icon: ve(() => [
            w(l(N), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["label"])) : m("", !0)
      ])
    ]));
  }
}), pt = ["disabled"], kt = { class: "ac-field ac-composer" }, ft = { class: "ac-field" }, mt = ["value"], yt = { class: "ac-field" }, gt = {
  key: 0,
  class: "ac-muted"
}, bt = {
  key: 1,
  class: "ac-muted"
}, _t = { class: "ac-picker-row" }, ht = { class: "ac-field" }, $t = ["value"], xt = { value: "" }, wt = ["value"], Ct = { class: "ac-field" }, Ut = ["value"], Vt = ["value"], Rt = { class: "ac-field" }, It = ["value"], Lt = ["value"], Tt = { class: "ac-form" }, At = { class: "ac-field" }, qt = { class: "ac-field" }, Et = { class: "ac-field" }, St = {
  key: 0,
  class: "ac-check"
}, Pt = {
  key: 2,
  class: "kx-err",
  role: "alert"
}, Nt = { class: "ac-dialog-foot" }, Ot = ["disabled"], Dt = /* @__PURE__ */ pe({
  __name: "task-form",
  props: {
    accounts: {},
    images: {},
    workspaces: {}
  },
  emits: ["started", "goto", "agentChanged", "cancel", "busy"],
  setup(L, { emit: q }) {
    const D = L, n = q, U = ye(), K = d(null), V = d([]), _ = d(""), E = d({}), h = F(() => V.value.find((u) => u.id === _.value));
    Ue(async () => {
      try {
        V.value = await z.profiles();
      } catch (u) {
        ie.value = se(u, "Could not load profiles.");
      }
    });
    function R() {
      E.value = {};
    }
    function T(u) {
      _.value ? E.value = { ...E.value, ...u } : C.value = { ...C.value, ...u };
    }
    function J() {
      const u = U.value.settings_path;
      u && K.value?.dispatchEvent(new CustomEvent("navigate", { detail: { path: u }, bubbles: !0, composed: !0 }));
    }
    const C = d({ agent: et(U.value, D.accounts), account_id: "", image_id: "", workspace_id: "", repo_url: "" }), $ = F(() => tt(_.value ? E.value : C.value, h.value)), { now: I, driver: x, agentAccounts: B, ready: A, agentImages: p, invalidOptions: Q, optionValues: S, invalidImage: b, invalidAccount: g, invalidWorkspace: X, selectAgent: Y } = at($, {
      catalog: () => U.value,
      accounts: () => D.accounts,
      images: () => D.images,
      workspaces: () => D.workspaces
    }, "live", () => !!_.value), M = F({
      get: () => $.value.agent ?? "",
      set: (u) => {
        if (u === $.value.agent) return;
        const i = Y(u);
        T({ agent: u, account_id: i.account_id, image_id: i.image_id, options: i.options, unattended: i.unattended });
      }
    });
    function Z(u) {
      return F({ get: () => $.value[u] ?? "", set: (i) => T({ [u]: i }) });
    }
    const G = Z("account_id"), P = Z("image_id"), k = Z("workspace_id"), s = Z("repo_url"), t = Z("repo_ref"), c = F({ get: () => $.value.run_timeout ?? "", set: (u) => T({ run_timeout: u }) }), v = d(""), H = F({ get: () => S.value, set: (u) => T({ options: u }) }), ue = F({ get: () => $.value.unattended ?? !!x.value?.unattended, set: (u) => T({ unattended: u }) }), ce = F({ get: () => $.value.tools, set: (u) => T({ tools: u }) }), de = d(!1), ne = d(!1), ie = d("");
    function ge(u) {
      return Xe(u, I.value) === "cooling" ? `${u.label} (cooling down${u.cooldown_until ? " until " + xe(u.cooldown_until) : ""})` : u.label;
    }
    me(M, (u) => n("agentChanged", u), { immediate: !0 });
    let te;
    me([_, M, G, P, k, s, t, c, v, H, ue, ce], () => {
      te = void 0;
    }, { deep: !0, flush: "sync" });
    async function y() {
      if (!(ne.value || de.value)) {
        ie.value = "", ne.value = !0, n("busy", !0);
        try {
          const u = {
            tools: ce.value,
            agent: M.value,
            account_id: G.value,
            image_id: P.value,
            workspace_id: k.value,
            repo_url: s.value,
            repo_ref: t.value.trim() || void 0,
            timeout: c.value.trim() || void 0,
            prompt: v.value,
            options: $.value.options ?? {},
            unattended: ue.value
          }, { run_timeout: i, ...f } = E.value, ke = _.value ? {
            profile_id: _.value,
            prompt: v.value,
            options: $.value.options ?? {},
            ...f,
            ...i !== void 0 ? { timeout: i } : {}
          } : u, Ce = JSON.stringify(ke);
          (!te || te.snapshot !== Ce) && (te = { snapshot: Ce, key: crypto.randomUUID(), body: { ...ke, options: JSON.parse(JSON.stringify(ke.options)) } });
          const { run_id: We } = await z.startRun({ ...te.body, idempotency_key: te.key });
          te = void 0, v.value = "", n("started", We);
        } catch (u) {
          ie.value = se(u, "Could not start the task.");
        } finally {
          ne.value = !1, n("busy", !1);
        }
      }
    }
    return (u, i) => (a(), o("fieldset", {
      ref_key: "root",
      ref: K,
      class: "ac-form ac-new",
      disabled: ne.value
    }, [
      e("label", kt, [
        i[16] || (i[16] = e("span", null, "Prompt", -1)),
        O(e("textarea", {
          "onUpdate:modelValue": i[0] || (i[0] = (f) => v.value = f),
          autofocus: "",
          rows: "8",
          class: "kx-focus-halo",
          placeholder: "What should the agent do?"
        }, null, 512), [
          [ae, v.value]
        ])
      ]),
      e("label", ft, [
        i[18] || (i[18] = e("span", null, "Profile", -1)),
        O(e("select", {
          "onUpdate:modelValue": i[1] || (i[1] = (f) => _.value = f),
          "aria-label": "Profile",
          class: "kx-focus-halo",
          onChange: R
        }, [
          i[17] || (i[17] = e("option", { value: "" }, "Custom task", -1)),
          (a(!0), o(j, null, ee(V.value, (f) => (a(), o("option", {
            key: f.id,
            value: f.id
          }, r(f.title), 9, mt))), 128))
        ], 544), [
          [le, _.value]
        ])
      ]),
      e("div", yt, [
        i[19] || (i[19] = e("span", null, "Agent", -1)),
        w(ze, {
          modelValue: M.value,
          "onUpdate:modelValue": i[2] || (i[2] = (f) => M.value = f),
          agents: l(U).agents
        }, null, 8, ["modelValue", "agents"])
      ]),
      M.value && !l(B).length ? (a(), o("p", gt, [
        W(" No " + r(l(x)?.title) + " accounts you can run on. ", 1),
        e("button", {
          class: "ac-link kx-focus-outline",
          type: "button",
          onClick: i[3] || (i[3] = (f) => n("goto", "accounts", M.value))
        }, "Add an account")
      ])) : m("", !0),
      l(p).length ? m("", !0) : (a(), o("p", bt, [
        W(" No usable image with " + r(l(x)?.title ?? M.value) + ". " + r(l(U).can_images ? "Prepare an image in Autocode management." : "Ask an administrator to prepare and share an image.") + " ", 1),
        l(U).can_images && l(U).settings_path ? (a(), o("button", {
          key: 0,
          class: "ac-link kx-focus-outline",
          type: "button",
          onClick: J
        }, "Manage images")) : m("", !0)
      ])),
      e("div", _t, [
        e("label", ht, [
          i[20] || (i[20] = e("span", null, "Account", -1)),
          O(e("select", {
            "onUpdate:modelValue": i[4] || (i[4] = (f) => fe(G) ? G.value = f : null),
            class: "kx-focus-halo"
          }, [
            _.value && l(g) ? (a(), o("option", {
              key: 0,
              value: l(G)
            }, r(l(G)) + " (unavailable)", 9, $t)) : m("", !0),
            e("option", xt, "Auto (" + r(l(A).length) + " ready)", 1),
            (a(!0), o(j, null, ee(l(B), (f) => (a(), o("option", {
              key: f.id,
              value: f.id
            }, r(ge(f)), 9, wt))), 128))
          ], 512), [
            [le, l(G)]
          ])
        ]),
        e("label", Ct, [
          i[21] || (i[21] = e("span", null, "Image", -1)),
          O(e("select", {
            "onUpdate:modelValue": i[5] || (i[5] = (f) => fe(P) ? P.value = f : null),
            class: "kx-focus-halo"
          }, [
            _.value && l(b) && l(P) ? (a(), o("option", {
              key: 0,
              value: l(P)
            }, r(l(P)) + " (unavailable)", 9, Ut)) : m("", !0),
            (a(!0), o(j, null, ee(l(p), (f) => (a(), o("option", {
              key: f.id,
              value: f.id
            }, r(f.label), 9, Vt))), 128))
          ], 512), [
            [le, l(P)]
          ])
        ]),
        e("label", Rt, [
          i[23] || (i[23] = e("span", null, "Workspace", -1)),
          O(e("select", {
            "onUpdate:modelValue": i[6] || (i[6] = (f) => fe(k) ? k.value = f : null),
            class: "kx-focus-halo"
          }, [
            i[22] || (i[22] = e("option", { value: "" }, "Scratch directory", -1)),
            _.value && l(X) ? (a(), o("option", {
              key: 0,
              value: l(k)
            }, r(l(k)) + " (unavailable)", 9, It)) : m("", !0),
            (a(!0), o(j, null, ee(L.workspaces, (f) => (a(), o("option", {
              key: f.id,
              value: f.id
            }, r(f.name) + r(f.writable ? "" : " (read-only)"), 9, Lt))), 128))
          ], 512), [
            [le, l(k)]
          ])
        ])
      ]),
      w(Le, {
        class: "ac-advanced",
        label: "Advanced"
      }, {
        default: ve(() => [
          e("div", Tt, [
            e("label", At, [
              i[24] || (i[24] = e("span", null, "Git repository", -1)),
              O(e("input", {
                "onUpdate:modelValue": i[7] || (i[7] = (f) => fe(s) ? s.value = f : null),
                class: "ac-mono kx-focus-halo",
                placeholder: "Optional: https://github.com/org/repo.git"
              }, null, 512), [
                [ae, l(s)]
              ])
            ]),
            e("label", qt, [
              i[25] || (i[25] = e("span", null, "Repository ref", -1)),
              O(e("input", {
                "onUpdate:modelValue": i[8] || (i[8] = (f) => fe(t) ? t.value = f : null),
                "aria-label": "Repository ref",
                class: "ac-mono kx-focus-halo",
                placeholder: "Default branch"
              }, null, 512), [
                [ae, l(t)]
              ])
            ]),
            e("label", Et, [
              i[26] || (i[26] = e("span", null, "Run timeout", -1)),
              O(e("input", {
                "onUpdate:modelValue": i[9] || (i[9] = (f) => c.value = f),
                maxlength: "64",
                class: "ac-mono kx-focus-halo",
                placeholder: "Use configured timeout"
              }, null, 512), [
                [ae, c.value]
              ])
            ]),
            l(x)?.unattended ? (a(), o("label", St, [
              O(e("input", {
                "onUpdate:modelValue": i[10] || (i[10] = (f) => ue.value = f),
                type: "checkbox",
                class: "kx-focus-outline"
              }, null, 512), [
                [Ge, ue.value]
              ]),
              i[27] || (i[27] = W(" Unattended · skip permission prompts when the image allows it ", -1))
            ])) : m("", !0),
            w(De, {
              modelValue: ce.value,
              "onUpdate:modelValue": i[11] || (i[11] = (f) => ce.value = f),
              agent: M.value,
              onInvalid: i[12] || (i[12] = (f) => de.value = f)
            }, null, 8, ["modelValue", "agent"]),
            l(x) ? (a(), oe(Me, {
              key: _.value + l(x).id,
              modelValue: H.value,
              "onUpdate:modelValue": i[13] || (i[13] = (f) => H.value = f),
              options: l(x).options,
              defaults: { ...ue.value ? l(x).unattended : {}, ...h.value?.options },
              onInvalid: i[14] || (i[14] = (f) => Q.value = f)
            }, null, 8, ["modelValue", "options", "defaults"])) : m("", !0)
          ])
        ]),
        _: 1
      }),
      ie.value ? (a(), o("p", Pt, r(ie.value), 1)) : m("", !0),
      e("footer", Nt, [
        e("button", {
          type: "button",
          class: "ac-btn kx-focus-halo",
          onClick: i[15] || (i[15] = (f) => n("cancel"))
        }, "Cancel"),
        e("button", {
          type: "button",
          class: "ac-btn primary kx-focus-halo",
          disabled: ne.value || de.value || l(Q) > 0 || !_.value && (!M.value || !(l(G) || l(A).length) || !l(P)) || !v.value.trim(),
          onClick: y
        }, [
          w(l(N), { icon: "tabler:player-play" }),
          W(" " + r(ne.value ? "Starting…" : "Start"), 1)
        ], 8, Ot)
      ])
    ], 8, pt));
  }
}), Mt = {
  key: 0,
  class: "kx-empty",
  role: "status"
}, Wt = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, Jt = {
  key: 2,
  class: "kx-loading"
}, Bt = { class: "ac-detail-head" }, Ht = { class: "ac-card-head" }, jt = ["disabled"], Gt = { class: "ac-detail-title" }, Ft = { class: "ac-run-meta ac-detail-meta" }, zt = ["title"], Kt = { key: 0 }, Qt = { key: 1 }, Xt = { key: 2 }, Yt = { key: 3 }, Zt = { key: 4 }, ea = { key: 5 }, ta = { class: "ac-pre" }, aa = {
  key: 0,
  class: "ac-muted"
}, la = {
  key: 0,
  class: "ac-detail-section",
  "aria-label": "Usage by model"
}, oa = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, sa = {
  class: "ac-detail-section",
  "aria-labelledby": "ac-prompt-heading"
}, na = { class: "ac-section-head" }, ua = ["aria-expanded"], ia = {
  key: 2,
  class: "ac-detail-section ac-result",
  "aria-labelledby": "ac-result-heading"
}, ra = { class: "ac-section-head" }, ca = { id: "ac-result-heading" }, da = { class: "ac-row-actions" }, va = ["aria-expanded"], pa = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, ka = {
  key: 3,
  class: "kx-err",
  role: "alert"
}, fa = {
  class: "ac-detail-section",
  "aria-labelledby": "ac-log-heading"
}, ma = { class: "ac-section-head" }, ya = { class: "ac-muted" }, ga = ["disabled"], ba = ["disabled"], _a = {
  class: "ac-stream",
  tabindex: "0",
  "aria-label": "Task log"
}, ha = { class: "ac-event-kind" }, $a = { class: "ac-event-text" }, xa = {
  key: 0,
  class: "ac-muted ac-pulse"
}, wa = {
  key: 1,
  class: "ac-muted"
}, Ca = 500, Ua = /* @__PURE__ */ pe({
  __name: "run-detail",
  props: {
    runId: {},
    accounts: {},
    images: {},
    workspaces: {}
  },
  setup(L) {
    const q = L, D = ye(), n = d(null), U = d([]), K = d(0), V = d(!1), _ = d(!1);
    let E;
    const h = d(!1), R = d(""), T = d(!1), J = d(null), C = d(!1), $ = d("");
    let I = null;
    const x = d(!1), B = d(!1), A = d(!1), p = d(""), Q = Te(), S = F(() => (n.value?.prompt.length ?? 0) > 500 || (n.value?.prompt.split(`
`).length ?? 0) > 5), b = F(() => (n.value?.result.length ?? 0) > 1800 || (n.value?.result.split(`
`).length ?? 0) > 10);
    let g = !0, X = !0, Y, M;
    const Z = (y) => y.status === "queued" || y.status === "running";
    function G() {
      I && (X = I.scrollHeight - I.scrollTop - I.clientHeight < 40);
    }
    Ue(() => {
      I = J.value?.closest(".ac") ?? null, I?.addEventListener("scroll", G, { passive: !0 });
    }), be(() => {
      I?.removeEventListener("scroll", G), I = null;
    });
    const P = we(async () => {
      try {
        const y = E ?? (n.value ? void 0 : 0);
        E = void 0;
        let u = await z.run(q.runId, y === void 0 ? K.value : void 0, y);
        if (!g) return;
        if (y === void 0 && (u.more || h.value && u.events.length)) {
          if (u = await z.run(q.runId, void 0, 0), !g) return;
          U.value = u.events, V.value = u.more, h.value = !1;
        } else if (y !== void 0)
          U.value = u.events, V.value = u.more, h.value = y !== 0;
        else if (u.events.length) {
          const i = Math.max(0, U.value.length + u.events.length - Ca);
          i && U.value.splice(0, i), U.value.push(...u.events), V.value = V.value || i > 0;
        }
        T.value = !1, n.value = u.run, h.value || (K.value = u.next_seq), await Ve(), g && X && I && I.scrollTo({ top: I.scrollHeight }), R.value = "";
      } catch (y) {
        if (!g) return;
        T.value = y instanceof Ze && y.code === "autocode.run_not_found", T.value && (n.value = null, U.value = []), R.value = T.value ? "" : se(y, "Could not load the task.");
      } finally {
        _.value = !1;
      }
    });
    function k() {
      _.value || !U.value.length || (X = !1, _.value = !0, E = U.value[0].seq, P());
    }
    function s() {
      _.value || (X = !0, _.value = !0, E = 0, P());
    }
    const t = Ae.run(q.runId, () => {
      P();
    });
    he(P), be(() => {
      g = !1, t(), clearTimeout(M), clearTimeout(Y);
    });
    async function c() {
      try {
        if (!n.value || !await $e.confirm({
          header: "Cancel task",
          message: `Cancel "${n.value.prompt.split(`
`)[0]}" (${n.value.id})? Execution will stop; task history will remain.`,
          icon: "tabler:player-stop",
          acceptLabel: "Cancel task",
          rejectLabel: "Keep task",
          acceptClass: "p-button-danger"
        })) return;
        await z.cancelRun(q.runId), await P();
      } catch (y) {
        R.value = se(y, "Could not cancel the task.");
      }
    }
    async function v(y) {
      try {
        await navigator.clipboard.writeText(y);
      } catch {
        const u = document.createElement("textarea"), i = J.value?.getRootNode(), f = i instanceof ShadowRoot || i instanceof Document ? i.activeElement : null, ke = f instanceof HTMLElement ? f : null;
        u.value = y, u.readOnly = !0, u.style.cssText = "position:fixed;opacity:0;pointer-events:none;", J.value?.append(u);
        try {
          if (u.select(), !document.execCommand("copy")) throw new Error("Copy failed");
        } finally {
          u.remove(), ke?.focus({ preventScroll: !0 });
        }
      }
    }
    async function H() {
      try {
        await v(n.value?.result ?? ""), A.value = !0, p.value = "", clearTimeout(M), M = setTimeout(() => {
          A.value = !1;
        }, 2e3);
      } catch {
        p.value = "Could not copy. Select the result text to copy it.";
      }
    }
    async function ue() {
      try {
        const y = new URL(Fe.env.APP_API_URL || "/", window.location.href);
        await v(new URL(`/autocode/runs/${encodeURIComponent(q.runId)}`, y).href), C.value = !0, $.value = "", clearTimeout(Y), Y = setTimeout(() => {
          C.value = !1;
        }, 2e3);
      } catch {
        $.value = "Could not copy the link. Try again.";
      }
    }
    function ce() {
      B.value = !B.value;
    }
    function de(y) {
      return typeof y.options?.model == "string" ? y.options.model : "";
    }
    function ne(y) {
      return q.accounts.find((u) => u.id === y)?.label ?? "Unlisted account";
    }
    function ie(y) {
      return q.workspaces.find((u) => u.id === y)?.name ?? "Unlisted workspace";
    }
    function ge(y) {
      return q.images.find((u) => u.id === y)?.label ?? "Unlisted image";
    }
    function te(y) {
      const u = [];
      return y.input_tokens !== void 0 && u.push(`${y.input_tokens} input`), y.output_tokens !== void 0 && u.push(`${y.output_tokens} output`), y.cached_tokens !== void 0 && u.push(`${y.cached_tokens} cached`), y.cache_write_tokens !== void 0 && u.push(`${y.cache_write_tokens} cache write`), y.reasoning_tokens !== void 0 && u.push(`${y.reasoning_tokens} reasoning`), y.cost_decimal !== void 0 && y.currency ? u.push(`${y.cost_decimal} ${y.currency}`) : y.cost_usd !== void 0 && u.push(`$${y.cost_usd}`), u.join(" · ");
    }
    return (y, u) => (a(), o("section", {
      ref_key: "detail",
      ref: J,
      class: "ac-form ac-detail"
    }, [
      T.value ? (a(), o("div", Mt, [...u[2] || (u[2] = [
        e("h1", null, "Run not found", -1),
        e("p", null, "This run does not exist or you do not have access to it.", -1)
      ])])) : m("", !0),
      R.value ? (a(), o("p", Wt, [
        W(r(R.value) + " ", 1),
        e("button", {
          type: "button",
          class: "ac-link kx-focus-outline",
          onClick: u[0] || (u[0] = //@ts-ignore
          (...i) => l(P) && l(P)(...i))
        }, "Retry")
      ])) : m("", !0),
      !n.value && !R.value && !T.value ? (a(), o("div", Jt, [
        w(l(N), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        u[3] || (u[3] = W(" Loading the task…", -1))
      ])) : n.value ? (a(), o(j, { key: 3 }, [
        e("header", Bt, [
          e("div", Ht, [
            e("span", {
              class: re(["kx-tag-sm ac-tone", n.value.status])
            }, r(n.value.status), 3),
            e("button", {
              type: "button",
              class: "ac-btn kx-focus-halo",
              "aria-live": "polite",
              onClick: ue
            }, [
              w(l(N), {
                icon: C.value ? "tabler:check" : "tabler:link"
              }, null, 8, ["icon"]),
              W(r(C.value ? "Link copied" : "Copy link"), 1)
            ]),
            Z(n.value) ? (a(), o("button", {
              key: 0,
              type: "button",
              class: "ac-btn danger kx-focus-halo",
              disabled: n.value.cancel_requested,
              onClick: c
            }, [
              w(l(N), { icon: "tabler:player-stop" }),
              W(" " + r(n.value.cancel_requested ? "Cancelling…" : "Cancel"), 1)
            ], 8, jt)) : m("", !0)
          ]),
          e("h1", Gt, r(n.value.prompt.split(`
`)[0]), 1),
          e("div", Ft, [
            e("span", null, [
              w(l(N), {
                icon: l(qe)(n.value.agent, l(D).agents)
              }, null, 8, ["icon"]),
              W(r(l(D).agents.find((i) => i.id === n.value?.agent)?.title ?? n.value.agent), 1)
            ]),
            e("span", null, r(ne(n.value.account_id)), 1),
            e("span", null, r(ge(n.value.image_id)), 1),
            e("span", {
              title: l(xe)(n.value.started_at || n.value.created_at)
            }, r(n.value.started_at ? "Started" : "Queued") + " " + r(l(Ee)(n.value.started_at || n.value.created_at, l(Q))), 9, zt),
            n.value.started_at ? (a(), o("span", Kt, r(l(Se)(n.value, l(Q))) + " " + r(Z(n.value) ? "elapsed" : "duration"), 1)) : m("", !0),
            n.value.timeout_ms ? (a(), o("span", Qt, r(l(Ye)(n.value.timeout_ms)), 1)) : m("", !0),
            e("span", null, r(n.value.unattended ? "Unattended" : "Attended"), 1),
            n.value.workflow ? (a(), o("span", Xt, "Workflow")) : m("", !0),
            n.value.workspace_id ? (a(), o("span", Yt, r(ie(n.value.workspace_id)), 1)) : m("", !0),
            de(n.value) ? (a(), o("span", Zt, r(de(n.value)), 1)) : m("", !0),
            te(n.value.usage) ? (a(), o("span", ea, r(te(n.value.usage)), 1)) : m("", !0)
          ])
        ]),
        w(Le, {
          class: "ac-detail-section",
          label: "Effective options"
        }, {
          default: ve(() => [
            e("pre", ta, r(JSON.stringify(n.value.options, null, 2)), 1),
            n.value.endpoint ? (a(), o("p", aa, r(n.value.endpoint.protocol) + " · " + r(n.value.endpoint.base_url) + " · " + r(n.value.endpoint.model), 1)) : m("", !0)
          ]),
          _: 1
        }),
        n.value.usage.models ? (a(), o("section", la, [
          u[4] || (u[4] = e("h3", null, "Usage by model", -1)),
          (a(!0), o(j, null, ee(n.value.usage.models, (i, f) => (a(), o("p", {
            key: f,
            class: "ac-muted"
          }, r(f) + " · " + r(te(i)), 1))), 128))
        ])) : m("", !0),
        $.value ? (a(), o("p", oa, r($.value), 1)) : m("", !0),
        e("section", sa, [
          e("div", na, [
            u[5] || (u[5] = e("h3", { id: "ac-prompt-heading" }, "Prompt", -1)),
            S.value ? (a(), o("button", {
              key: 0,
              type: "button",
              class: "ac-link kx-focus-outline",
              "aria-expanded": x.value,
              "aria-controls": "ac-prompt-text",
              onClick: u[1] || (u[1] = (i) => x.value = !x.value)
            }, r(x.value ? "Collapse prompt" : "Expand prompt"), 9, ua)) : m("", !0)
          ]),
          e("pre", {
            id: "ac-prompt-text",
            class: re(["ac-pre ac-prompt", { expanded: x.value || !S.value }])
          }, [
            e("span", null, r(n.value.prompt), 1)
          ], 2)
        ]),
        n.value.result ? (a(), o("section", ia, [
          e("div", ra, [
            e("h3", ca, r(n.value.status === "succeeded" ? "Result" : "Partial result"), 1),
            e("div", da, [
              b.value ? (a(), o("button", {
                key: 0,
                type: "button",
                class: "ac-link kx-focus-outline",
                "aria-expanded": B.value,
                "aria-controls": "ac-result-text",
                onClick: ce
              }, r(B.value ? "Collapse result" : "Expand result"), 9, va)) : m("", !0),
              e("button", {
                type: "button",
                class: "ac-btn kx-focus-halo",
                onClick: H
              }, [
                w(l(N), {
                  icon: A.value ? "tabler:check" : "tabler:copy"
                }, null, 8, ["icon"]),
                W(r(A.value ? "Copied" : "Copy"), 1)
              ])
            ])
          ]),
          p.value ? (a(), o("p", pa, r(p.value), 1)) : m("", !0),
          e("pre", {
            id: "ac-result-text",
            class: re(["ac-pre ac-result-text", { expanded: B.value }]),
            tabindex: "0",
            "aria-label": "Result"
          }, r(n.value.result), 3)
        ])) : m("", !0),
        n.value.error ? (a(), o("p", ka, r(n.value.error), 1)) : m("", !0),
        e("section", fa, [
          e("div", ma, [
            u[6] || (u[6] = e("h3", { id: "ac-log-heading" }, "Log", -1)),
            e("span", ya, r(U.value.length) + " events", 1)
          ]),
          V.value ? (a(), o("button", {
            key: 0,
            type: "button",
            class: "ac-link kx-focus-outline",
            disabled: _.value,
            onClick: k
          }, r(_.value ? "Loading…" : "Load earlier"), 9, ga)) : m("", !0),
          h.value ? (a(), o("button", {
            key: 1,
            type: "button",
            class: "ac-link kx-focus-outline",
            disabled: _.value,
            onClick: s
          }, "Latest", 8, ba)) : m("", !0),
          e("div", _a, [
            (a(!0), o(j, null, ee(U.value, (i) => (a(), o("div", {
              key: i.seq,
              class: re(["ac-event", i.kind])
            }, [
              e("span", ha, r(i.kind), 1),
              e("pre", $a, r(i.text), 1)
            ], 2))), 128)),
            Z(n.value) ? (a(), o("div", xa, r(n.value.status === "queued" ? "Waiting to start…" : "Working…"), 1)) : U.value.length ? m("", !0) : (a(), o("div", wa, "No log events."))
          ])
        ])
      ], 64)) : m("", !0)
    ], 512));
  }
}), Va = {
  key: 0,
  "aria-label": "Task details"
}, Ra = { class: "ac-detail-back" }, Ia = {
  key: 1,
  class: "kx-loading"
}, La = { key: 2 }, Ta = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, Aa = {
  key: 1,
  class: "kx-empty"
}, qa = { class: "kx-empty-ico" }, Ea = { class: "kx-empty-sub" }, Sa = {
  key: 2,
  class: "kx-empty"
}, Pa = {
  key: 3,
  class: "ac-run-list"
}, Na = ["onClick"], Oa = { class: "ac-run-copy" }, Da = { class: "ac-run-title-row" }, Ma = { class: "ac-run-title" }, Wa = {
  key: 0,
  class: "kx-tag-sm ac-tone"
}, Ja = { class: "ac-run-meta" }, Ba = ["title"], Ha = { key: 0 }, ja = {
  key: 4,
  class: "ac-load-more"
}, Ga = /* @__PURE__ */ pe({
  __name: "tasks",
  props: {
    query: {},
    runId: {}
  },
  emits: ["goto", "agentChanged", "count", "open", "close"],
  setup(L, { expose: q, emit: D }) {
    const n = Pe(), U = d([]), K = L, V = D, _ = ye(), E = d(!1), h = d(!1);
    q({ open: () => {
      E.value = !0;
    } });
    const R = d([]), T = d([]), J = d([]), C = d([]), $ = d(), I = d(!1), x = d(""), B = Te(), A = d(!1);
    let p = 0, Q = 1;
    async function S() {
      const t = [];
      let c;
      for (let v = 0; v < Q; v++) {
        const H = await z.runs(c);
        if (!n() || (t.push(...H.runs), c = H.next_cursor, !c)) break;
      }
      return { runs: t, next_cursor: c };
    }
    const b = we(async () => {
      p++, A.value = !0;
      try {
        await Oe(
          () => Promise.all([z.accounts(), z.images(), S(), z.workspaces()]),
          ([t, c, , v]) => [...t, ...c, ...v.workspaces].map((H) => H.id),
          U,
          n,
          ([t, c, v, H]) => {
            R.value = t, T.value = c, C.value = v.runs, $.value = v.next_cursor, J.value = H.workspaces, I.value = !0, x.value = "";
          },
          () => {
            b();
          }
        );
      } catch (t) {
        n() && (x.value = se(t, "Could not load tasks."));
      } finally {
        n() && (A.value = !1);
      }
    }, n), g = Ae.runs(() => {
      b();
    });
    Ne(() => U.value, () => {
      b();
    }), he(b), be(g);
    const X = d(!1);
    async function Y() {
      if (!(!$.value || X.value || A.value)) {
        X.value = !0;
        try {
          const t = p, c = await z.runs($.value);
          if (!n() || p !== t) return;
          const v = new Set(C.value.map((H) => H.id));
          C.value.push(...c.runs.filter((H) => !v.has(H.id))), $.value = c.next_cursor, Q++;
        } catch (t) {
          n() && (x.value = se(t, "Could not load more tasks."));
        } finally {
          n() && (X.value = !1);
        }
      }
    }
    function M(t) {
      E.value = !1, V("open", t);
    }
    const Z = F(() => R.value.some((t) => t.usable && t.enabled)), G = F(() => C.value.filter((t) => [t.prompt_summary, t.status, t.agent, P(t.agent), s(t.account_id)].join(" ").toLowerCase().includes(K.query.trim().toLowerCase())));
    me(() => C.value.length, (t) => V("count", t));
    function P(t) {
      return _.value.agents.find((c) => c.id === t)?.title ?? t;
    }
    function k(t) {
      return T.value.find((c) => c.id === t)?.label ?? "Unlisted image";
    }
    function s(t) {
      return R.value.find((c) => c.id === t)?.label ?? "Unlisted account";
    }
    return (t, c) => L.runId ? (a(), o("section", Va, [
      e("div", Ra, [
        e("button", {
          type: "button",
          class: "ac-btn kx-focus-halo",
          onClick: c[0] || (c[0] = (v) => V("close"))
        }, [
          w(l(N), { icon: "tabler:arrow-left" }),
          c[9] || (c[9] = W(" Back to tasks", -1))
        ])
      ]),
      (a(), oe(Ua, {
        key: L.runId,
        "run-id": L.runId,
        accounts: R.value,
        images: T.value,
        workspaces: J.value
      }, null, 8, ["run-id", "accounts", "images", "workspaces"]))
    ])) : I.value ? (a(), o("div", La, [
      x.value ? (a(), o("p", Ta, [
        W(r(x.value) + " ", 1),
        e("button", {
          class: "ac-link kx-focus-outline",
          type: "button",
          onClick: c[2] || (c[2] = //@ts-ignore
          (...v) => l(b) && l(b)(...v))
        }, "Retry")
      ])) : m("", !0),
      C.value.length ? G.value.length ? m("", !0) : (a(), o("div", Sa, [...c[12] || (c[12] = [
        e("div", { class: "kx-empty-title" }, "No matches", -1),
        e("div", { class: "kx-empty-sub" }, "Try another task, agent or account.", -1)
      ])])) : (a(), o("div", Aa, [
        e("div", qa, [
          w(l(N), { icon: "tabler:terminal-2" })
        ]),
        c[11] || (c[11] = e("div", { class: "kx-empty-title" }, "No tasks yet", -1)),
        e("div", Ea, r(Z.value ? "Give a coding agent a task and follow its progress here." : "Add an account to give your coding agent a place to start."), 1),
        w(l(_e), {
          label: Z.value ? "New task" : "Add account",
          onClick: c[3] || (c[3] = (v) => Z.value ? E.value = !0 : V("goto"))
        }, {
          icon: ve(() => [
            w(l(N), { icon: "tabler:plus" })
          ]),
          _: 1
        }, 8, ["label"])
      ])),
      G.value.length ? (a(), o("ul", Pa, [
        (a(!0), o(j, null, ee(G.value, (v) => (a(), o("li", {
          key: v.id,
          class: "ac-run"
        }, [
          e("button", {
            type: "button",
            class: "ac-run-main kx-focus-halo",
            onClick: (H) => V("open", v.id)
          }, [
            e("span", Oa, [
              e("span", Da, [
                e("span", Ma, r(v.prompt_summary.split(`
`)[0]), 1),
                e("span", {
                  class: re(["kx-tag-sm ac-tone", v.status])
                }, r(v.status), 3),
                v.workflow ? (a(), o("span", Wa, "Workflow")) : m("", !0)
              ]),
              e("span", Ja, [
                e("span", null, [
                  w(l(N), {
                    icon: l(qe)(v.agent, l(_).agents)
                  }, null, 8, ["icon"]),
                  W(r(P(v.agent)), 1)
                ]),
                e("span", null, r(s(v.account_id)), 1),
                e("span", null, r(k(v.image_id)), 1),
                e("span", {
                  title: l(xe)(v.started_at || v.created_at)
                }, r(l(Ee)(v.started_at || v.created_at, l(B))), 9, Ba),
                v.started_at ? (a(), o("span", Ha, r(l(Se)(v, l(B))) + " " + r(v.status === "running" ? "elapsed" : "duration"), 1)) : m("", !0)
              ])
            ]),
            w(l(N), {
              icon: "tabler:chevron-right",
              class: "ac-run-chevron ac-muted"
            })
          ], 8, Na)
        ]))), 128))
      ])) : m("", !0),
      $.value ? (a(), o("div", ja, [
        w(l(_e), {
          label: "Load more",
          loading: X.value,
          disabled: A.value,
          onClick: Y
        }, null, 8, ["loading", "disabled"])
      ])) : m("", !0),
      E.value ? (a(), oe(Ie, {
        key: 5,
        title: "New task",
        busy: h.value,
        wide: "",
        onClose: c[8] || (c[8] = (v) => E.value = !1)
      }, {
        default: ve(() => [
          w(Dt, {
            onBusy: c[4] || (c[4] = (v) => h.value = v),
            accounts: R.value,
            images: T.value,
            workspaces: J.value,
            onStarted: M,
            onCancel: c[5] || (c[5] = (v) => E.value = !1),
            onAgentChanged: c[6] || (c[6] = (v) => V("agentChanged", v)),
            onGoto: c[7] || (c[7] = (v, H) => V("goto", H))
          }, null, 8, ["accounts", "images", "workspaces"])
        ]),
        _: 1
      }, 8, ["busy"])) : m("", !0)
    ])) : (a(), o("div", Ia, [
      x.value ? (a(), o(j, { key: 0 }, [
        W(r(x.value) + " ", 1),
        e("button", {
          class: "ac-link kx-focus-outline",
          type: "button",
          onClick: c[1] || (c[1] = //@ts-ignore
          (...v) => l(b) && l(b)(...v))
        }, "Retry")
      ], 64)) : (a(), o(j, { key: 1 }, [
        w(l(N), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        c[10] || (c[10] = W(" Loading tasks…", -1))
      ], 64))
    ]));
  }
}), Fa = ["aria-busy"], za = {
  key: 0,
  class: "kx-empty",
  role: "status"
}, Ka = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, Qa = {
  key: 2,
  class: "kx-empty"
}, Xa = {
  key: 3,
  class: "kx-empty"
}, Ya = {
  key: 4,
  class: "ac-list"
}, Za = { class: "ac-account-main" }, el = { class: "ac-row-title" }, tl = { class: "ac-row-name" }, al = { class: "ac-muted" }, ll = {
  key: 0,
  class: "ac-muted ac-mono"
}, ol = { class: "ac-row-actions" }, sl = ["onClick"], nl = ["onClick"], ul = ["onClick"], il = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, rl = ["disabled"], cl = { class: "ac-field" }, dl = { class: "ac-field" }, vl = ["value"], pl = { class: "ac-field" }, kl = ["value"], fl = {
  key: 0,
  class: "ac-field"
}, ml = ["value"], yl = { class: "ac-field" }, gl = ["value"], bl = { class: "ac-field" }, _l = ["value"], hl = { class: "ac-field" }, $l = ["value"], xl = { class: "ac-field" }, wl = { class: "ac-field" }, Cl = { class: "ac-field" }, Ul = { class: "ac-field" }, Vl = { class: "ac-field" }, Rl = {
  key: 2,
  class: "ac-check"
}, Il = ["checked"], Ll = { class: "ac-dialog-foot" }, Tl = ["disabled"], Al = /* @__PURE__ */ pe({
  __name: "profiles",
  props: {
    query: {}
  },
  emits: ["count"],
  setup(L, { expose: q, emit: D }) {
    const n = Pe(), U = L, K = D, V = ye(), _ = d([]), E = d([]), h = d([]), R = d([]), T = d([]), J = d(""), C = d(""), $ = d(!0), I = d(!1), x = d(0), B = d(!1), A = d(null), p = d(null), Q = d(""), S = d(""), b = d(""), g = F(() => V.value.agents.find((k) => k.id === p.value?.agent)), X = F(() => _.value.filter((k) => `${k.title} ${k.agent}`.toLowerCase().includes(U.query.toLowerCase()))), Y = we(async () => {
      try {
        await Oe(
          () => Promise.all([z.profiles(), z.accounts(), z.images(), z.workspaces()]),
          ([k, s, t, c]) => [...k.map((v) => v.id), ...s.map((v) => v.id), ...t.map((v) => v.id), ...c.workspaces.map((v) => v.id)],
          E,
          n,
          ([k, s, t, c]) => {
            _.value = k, h.value = s, R.value = t, T.value = c.workspaces, K("count", k.length), J.value = "";
          },
          () => {
            Y();
          }
        );
      } catch (k) {
        n() && (J.value = se(k, "Could not load profiles."));
      } finally {
        n() && ($.value = !1);
      }
    }, n);
    Ne(() => E.value, Y), he(Y);
    function M(k, s = !1) {
      A.value = k && !s ? k.id : null, p.value = k ? {
        title: k.title + (s ? " copy" : ""),
        agent: k.agent,
        account_id: k.account_id ?? "",
        account_pool: [...k.account_pool ?? []],
        image_id: k.image_id,
        workspace_id: k.workspace_id ?? "",
        tools: k.tools ? JSON.parse(JSON.stringify(k.tools)) : void 0,
        repo_url: k.repo_url,
        repo_ref: k.repo_ref,
        run_timeout: k.run_timeout,
        options: JSON.parse(JSON.stringify(k.options)),
        unattended: k.unattended
      } : { title: "", agent: V.value.agents[0]?.id ?? "", image_id: "", options: {}, account_pool: [], account_id: "", workspace_id: "" }, Q.value = k?.endpoint?.protocol ?? g.value?.endpoints[0] ?? "", S.value = k?.endpoint?.base_url ?? "", b.value = k?.endpoint?.model ?? "", x.value = 0, C.value = "";
    }
    function Z() {
      p.value && (p.value.account_id = "", p.value.account_pool = [], p.value.options = {}, Q.value = g.value?.endpoints[0] ?? "", S.value = "", b.value = "");
    }
    async function G() {
      if (!(!p.value || I.value || x.value || B.value)) {
        I.value = !0, C.value = "";
        try {
          const k = { ...p.value, account_pool: p.value.account_id ? [] : p.value.account_pool };
          if (g.value?.endpoints.length ? k.endpoint = { protocol: Q.value, base_url: S.value.trim(), model: b.value.trim() || void 0 } : A.value && _.value.some((s) => s.id === A.value && s.endpoint?.base_url) && (k.endpoint = { protocol: "", base_url: "" }), A.value ? await z.updateProfile(A.value, k) : await z.createProfile(k), !n()) return;
          p.value = null, await Y();
        } catch (k) {
          n() && (C.value = se(k, "Could not save the profile."));
        } finally {
          n() && (I.value = !1);
        }
      }
    }
    async function P(k) {
      if (await $e.confirm({ header: "Delete profile", message: `Delete ${k.title}?`, acceptLabel: "Delete" }))
        try {
          await z.deleteProfile(k.id), await Y();
        } catch (s) {
          n() && (J.value = se(s, "Could not delete the profile."));
        }
    }
    return q({ open: M }), (k, s) => (a(), o("section", { "aria-busy": $.value }, [
      $.value ? (a(), o("p", za, "Loading profiles…")) : J.value ? (a(), o("div", Ka, [
        W(r(J.value) + " ", 1),
        e("button", {
          type: "button",
          class: "ac-btn kx-focus-halo",
          "aria-label": "Retry profiles",
          onClick: s[0] || (s[0] = //@ts-ignore
          (...t) => l(Y) && l(Y)(...t))
        }, "Retry")
      ])) : _.value.length ? X.value.length ? (a(), o("ul", Ya, [
        (a(!0), o(j, null, ee(X.value, (t) => (a(), o("li", {
          key: t.id,
          class: "ac-row ac-account ac-hover-actions"
        }, [
          e("div", Za, [
            e("div", el, [
              w(l(N), { icon: "tabler:robot" }),
              e("span", tl, r(t.title), 1)
            ]),
            e("p", al, r(l(V).agents.find((c) => c.id === t.agent)?.title ?? t.agent) + " · " + r(t.endpoint?.model ?? t.options.model ?? "CLI default model"), 1),
            t.endpoint ? (a(), o("p", ll, r(t.endpoint.base_url), 1)) : m("", !0)
          ]),
          e("div", ol, [
            e("button", {
              type: "button",
              class: "ac-icon-btn kx-focus-outline",
              "aria-label": "Duplicate profile",
              onClick: (c) => M(t, !0)
            }, [
              w(l(N), { icon: "tabler:copy" })
            ], 8, sl),
            t.writable ? (a(), o("button", {
              key: 0,
              type: "button",
              class: "ac-icon-btn kx-focus-outline",
              "aria-label": "Edit profile",
              onClick: (c) => M(t)
            }, [
              w(l(N), { icon: "tabler:pencil" })
            ], 8, nl)) : m("", !0),
            t.deletable ? (a(), o("button", {
              key: 1,
              type: "button",
              class: "ac-icon-btn kx-focus-outline",
              "aria-label": "Delete profile",
              onClick: (c) => P(t)
            }, [
              w(l(N), { icon: "tabler:trash" })
            ], 8, ul)) : m("", !0)
          ])
        ]))), 128))
      ])) : (a(), o("p", Xa, "No matches.")) : (a(), o("p", Qa, "Create a profile to reuse agent and task settings.")),
      p.value ? (a(), oe(Ie, {
        key: 5,
        title: A.value ? "Edit profile" : "Create profile",
        busy: I.value,
        onClose: s[19] || (s[19] = (t) => p.value = null)
      }, {
        default: ve(() => [
          e("form", {
            class: "ac-form",
            onSubmit: Re(G, ["prevent"])
          }, [
            C.value ? (a(), o("p", il, r(C.value), 1)) : m("", !0),
            e("fieldset", {
              class: "ac-form",
              disabled: I.value
            }, [
              e("label", cl, [
                s[20] || (s[20] = e("span", null, "Title", -1)),
                O(e("input", {
                  "onUpdate:modelValue": s[1] || (s[1] = (t) => p.value.title = t),
                  "aria-label": "Profile title",
                  class: "kx-focus-halo",
                  required: "",
                  maxlength: "200"
                }, null, 512), [
                  [ae, p.value.title]
                ])
              ]),
              e("label", dl, [
                s[21] || (s[21] = e("span", null, "Agent", -1)),
                O(e("select", {
                  "onUpdate:modelValue": s[2] || (s[2] = (t) => p.value.agent = t),
                  class: "kx-focus-halo",
                  onChange: Z
                }, [
                  (a(!0), o(j, null, ee(l(V).agents, (t) => (a(), o("option", {
                    key: t.id,
                    value: t.id
                  }, r(t.title), 9, vl))), 128))
                ], 544), [
                  [le, p.value.agent]
                ])
              ]),
              e("label", pl, [
                s[23] || (s[23] = e("span", null, "Account", -1)),
                O(e("select", {
                  "onUpdate:modelValue": s[3] || (s[3] = (t) => p.value.account_id = t),
                  class: "kx-focus-halo"
                }, [
                  s[22] || (s[22] = e("option", { value: "" }, "Auto balance", -1)),
                  (a(!0), o(j, null, ee(h.value.filter((t) => t.agent === p.value?.agent), (t) => (a(), o("option", {
                    key: t.id,
                    value: t.id
                  }, r(t.label), 9, kl))), 128))
                ], 512), [
                  [le, p.value.account_id]
                ])
              ]),
              p.value.account_id ? m("", !0) : (a(), o("label", fl, [
                s[24] || (s[24] = e("span", null, "Account pool (empty uses all usable accounts)", -1)),
                O(e("select", {
                  "onUpdate:modelValue": s[4] || (s[4] = (t) => p.value.account_pool = t),
                  multiple: "",
                  class: "kx-focus-halo"
                }, [
                  (a(!0), o(j, null, ee(h.value.filter((t) => t.agent === p.value?.agent), (t) => (a(), o("option", {
                    key: t.id,
                    value: t.id
                  }, r(t.label), 9, ml))), 128))
                ], 512), [
                  [le, p.value.account_pool]
                ])
              ])),
              e("label", yl, [
                s[26] || (s[26] = e("span", null, "Image", -1)),
                O(e("select", {
                  "onUpdate:modelValue": s[5] || (s[5] = (t) => p.value.image_id = t),
                  required: "",
                  class: "kx-focus-halo"
                }, [
                  s[25] || (s[25] = e("option", { value: "" }, "Choose an image", -1)),
                  (a(!0), o(j, null, ee(R.value.filter((t) => t.agents.includes(p.value?.agent ?? "")), (t) => (a(), o("option", {
                    key: t.id,
                    value: t.id
                  }, r(t.label), 9, gl))), 128))
                ], 512), [
                  [le, p.value.image_id]
                ])
              ]),
              e("label", bl, [
                s[28] || (s[28] = e("span", null, "Workspace", -1)),
                O(e("select", {
                  "onUpdate:modelValue": s[6] || (s[6] = (t) => p.value.workspace_id = t),
                  class: "kx-focus-halo"
                }, [
                  s[27] || (s[27] = e("option", { value: "" }, "Scratch directory", -1)),
                  (a(!0), o(j, null, ee(T.value, (t) => (a(), o("option", {
                    key: t.id,
                    value: t.id
                  }, r(t.name), 9, _l))), 128))
                ], 512), [
                  [le, p.value.workspace_id]
                ])
              ]),
              g.value?.endpoints.length ? (a(), o(j, { key: 1 }, [
                e("label", hl, [
                  s[29] || (s[29] = e("span", null, "Endpoint protocol", -1)),
                  O(e("select", {
                    "onUpdate:modelValue": s[7] || (s[7] = (t) => Q.value = t),
                    class: "kx-focus-halo"
                  }, [
                    (a(!0), o(j, null, ee(g.value.endpoints, (t) => (a(), o("option", {
                      key: t,
                      value: t
                    }, r(t), 9, $l))), 128))
                  ], 512), [
                    [le, Q.value]
                  ])
                ]),
                e("label", xl, [
                  s[30] || (s[30] = e("span", null, "Endpoint URL", -1)),
                  O(e("input", {
                    "onUpdate:modelValue": s[8] || (s[8] = (t) => S.value = t),
                    class: "kx-focus-halo",
                    placeholder: "Use account endpoint",
                    maxlength: "512"
                  }, null, 512), [
                    [ae, S.value]
                  ])
                ]),
                e("label", wl, [
                  s[31] || (s[31] = e("span", null, "Endpoint model", -1)),
                  O(e("input", {
                    "onUpdate:modelValue": s[9] || (s[9] = (t) => b.value = t),
                    class: "kx-focus-halo",
                    maxlength: "200"
                  }, null, 512), [
                    [ae, b.value]
                  ])
                ])
              ], 64)) : m("", !0),
              e("label", Cl, [
                s[32] || (s[32] = e("span", null, "Repository URL", -1)),
                O(e("input", {
                  "onUpdate:modelValue": s[10] || (s[10] = (t) => p.value.repo_url = t),
                  class: "kx-focus-halo",
                  maxlength: "2000"
                }, null, 512), [
                  [ae, p.value.repo_url]
                ])
              ]),
              e("label", Ul, [
                s[33] || (s[33] = e("span", null, "Repository ref", -1)),
                O(e("input", {
                  "onUpdate:modelValue": s[11] || (s[11] = (t) => p.value.repo_ref = t),
                  class: "kx-focus-halo",
                  maxlength: "200"
                }, null, 512), [
                  [ae, p.value.repo_ref]
                ])
              ]),
              e("label", Vl, [
                s[34] || (s[34] = e("span", null, "Run timeout", -1)),
                O(e("input", {
                  "onUpdate:modelValue": s[12] || (s[12] = (t) => p.value.run_timeout = t),
                  class: "kx-focus-halo",
                  placeholder: "Use configured timeout",
                  maxlength: "64"
                }, null, 512), [
                  [ae, p.value.run_timeout]
                ])
              ]),
              g.value?.unattended ? (a(), o("label", Rl, [
                e("input", {
                  checked: p.value.unattended !== !1,
                  onChange: s[13] || (s[13] = (t) => p.value.unattended = t.target.checked),
                  type: "checkbox",
                  class: "kx-focus-outline"
                }, null, 40, Il),
                s[35] || (s[35] = W("Unattended · skip permission prompts when the image allows it", -1))
              ])) : m("", !0),
              w(De, {
                modelValue: p.value.tools,
                "onUpdate:modelValue": s[14] || (s[14] = (t) => p.value.tools = t),
                agent: p.value.agent,
                onInvalid: s[15] || (s[15] = (t) => B.value = t)
              }, null, 8, ["modelValue", "agent"]),
              g.value ? (a(), oe(Me, {
                key: g.value.id,
                modelValue: p.value.options,
                "onUpdate:modelValue": s[16] || (s[16] = (t) => p.value.options = t),
                options: g.value.options,
                defaults: p.value.unattended !== !1 ? g.value.unattended : {},
                onInvalid: s[17] || (s[17] = (t) => x.value = t)
              }, null, 8, ["modelValue", "options", "defaults"])) : m("", !0),
              e("footer", Ll, [
                e("button", {
                  type: "button",
                  class: "ac-btn kx-focus-halo",
                  onClick: s[18] || (s[18] = (t) => p.value = null)
                }, "Cancel"),
                e("button", {
                  type: "submit",
                  class: "ac-btn primary kx-focus-halo",
                  disabled: I.value || !!x.value || B.value
                }, "Save", 8, Tl)
              ])
            ], 8, rl)
          ], 32)
        ]),
        _: 1
      }, 8, ["title", "busy"])) : m("", !0)
    ], 8, Fa));
  }
}), ql = { class: "ac" }, El = {
  key: 1,
  class: "ac-bar"
}, Sl = {
  class: "ac-tabs",
  "aria-label": "Autocode views"
}, Pl = ["aria-pressed", "onClick"], Nl = ["href"], Ol = {
  key: 2,
  class: "kx-err"
}, Dl = {
  key: 3,
  class: "kx-loading"
}, Ml = {
  key: 0,
  class: "kx-empty"
}, Wl = /* @__PURE__ */ pe({
  __name: "autocode",
  setup(L) {
    const q = Je(), D = Be(), n = d(null);
    me(() => q.value?.route, () => {
      n.value = null;
    });
    const U = F(() => n.value ?? q.value?.route ?? ""), K = F(() => {
      const S = /^\/?runs\/([^/]+)\/?$/.exec(U.value);
      try {
        return S ? decodeURIComponent(S[1]) : "";
      } catch {
        return "";
      }
    }), V = F(() => !!U.value && U.value !== "/" && !K.value);
    function _(S) {
      h.value = "tasks", n.value = S, D("navigate", { path: S });
    }
    const E = [
      { id: "tasks", label: "Tasks", icon: "tabler:player-play" },
      { id: "profiles", label: "Profiles", icon: "tabler:robot" },
      { id: "accounts", label: "Accounts", icon: "tabler:key" }
    ], h = d("tasks"), { catalog: R, error: T, load: J } = Ke(), C = d(""), $ = d(0), I = d(null), x = d(null), B = d(null), A = d("");
    async function p(S) {
      S && (A.value = S), h.value = "accounts", C.value = "", await Ve(), B.value?.open();
    }
    function Q() {
      h.value === "tasks" ? I.value?.open() : h.value === "profiles" ? x.value?.open() : B.value?.open();
    }
    return (S, b) => (a(), o("div", ql, [
      !K.value && !V.value ? (a(), oe(vt, {
        key: 0,
        title: "Autocode",
        subtitle: "Run coding agents with your accounts and workspaces.",
        count: `${$.value} ${h.value === "tasks" ? "task" : h.value === "profiles" ? "profile" : "account"}${$.value === 1 ? "" : "s"}`,
        action: h.value === "tasks" ? "New task" : h.value === "profiles" ? "Create profile" : "Add account",
        query: C.value,
        "onUpdate:query": b[0] || (b[0] = (g) => C.value = g),
        placeholder: h.value === "tasks" ? "Search tasks…" : h.value === "profiles" ? "Search profiles…" : "Search accounts…",
        onCreate: Q
      }, null, 8, ["count", "action", "query", "placeholder"])) : m("", !0),
      !K.value && !V.value ? (a(), o("div", El, [
        e("nav", Sl, [
          (a(), o(j, null, ee(E, (g) => e("button", {
            key: g.id,
            type: "button",
            class: re(["ac-tab kx-focus-outline", { active: h.value === g.id }]),
            "aria-pressed": h.value === g.id,
            onClick: (X) => {
              h.value !== g.id && (h.value = g.id, C.value = "", $.value = 0);
            }
          }, [
            w(l(N), {
              icon: g.icon
            }, null, 8, ["icon"]),
            W(" " + r(g.label), 1)
          ], 10, Pl)), 64))
        ]),
        l(R)?.settings_path && (l(R).can_images || l(R).can_workspaces || l(R).can_prune) ? (a(), o("a", {
          key: 0,
          class: "ac-link kx-focus-outline",
          href: l(R).settings_path,
          onClick: b[1] || (b[1] = Re((g) => l($e).navigate(l(R).settings_path), ["prevent"]))
        }, "Images, workspaces and Docker", 8, Nl)) : m("", !0)
      ])) : m("", !0),
      l(T) && !l(R) ? (a(), o("p", Ol, [
        W(r(l(T)) + " ", 1),
        e("button", {
          class: "ac-link kx-focus-outline",
          type: "button",
          onClick: b[2] || (b[2] = //@ts-ignore
          (...g) => l(J) && l(J)(...g))
        }, "Retry")
      ])) : l(R) ? (a(), o("main", {
        key: 4,
        class: re(["ac-body", { "ac-detail-page": K.value || V.value }])
      }, [
        V.value ? (a(), o("div", Ml, [
          b[11] || (b[11] = e("h1", null, "Run not found", -1)),
          e("button", {
            type: "button",
            class: "ac-btn kx-focus-halo",
            onClick: b[3] || (b[3] = (g) => _(""))
          }, "Back to tasks")
        ])) : K.value || h.value === "tasks" ? (a(), oe(Ga, {
          key: 1,
          ref_key: "tasks",
          ref: I,
          query: C.value,
          "run-id": K.value,
          onOpen: b[4] || (b[4] = (g) => _("runs/" + encodeURIComponent(g))),
          onClose: b[5] || (b[5] = (g) => _("")),
          onCount: b[6] || (b[6] = (g) => $.value = g),
          onAgentChanged: b[7] || (b[7] = (g) => A.value = g),
          onGoto: p
        }, null, 8, ["query", "run-id"])) : h.value === "profiles" ? (a(), oe(Al, {
          key: 2,
          ref_key: "profiles",
          ref: x,
          query: C.value,
          onCount: b[8] || (b[8] = (g) => $.value = g)
        }, null, 8, ["query"])) : (a(), oe(Qe, {
          key: 3,
          ref_key: "accounts",
          ref: B,
          query: C.value,
          "selected-agent": A.value,
          onCount: b[9] || (b[9] = (g) => $.value = g)
        }, null, 8, ["query", "selected-agent"]))
      ], 2)) : (a(), o("div", Dl, [
        w(l(N), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        b[10] || (b[10] = W(" Loading…", -1))
      ]))
    ]));
  }
}), Kl = {
  rootComponent: Wl,
  plugins: [He]
};
export {
  Kl as mountConfig
};
