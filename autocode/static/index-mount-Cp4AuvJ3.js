import { b as xe, u as Je, a as Be, P as He } from "./wc-runtime-CvWl7e3g.js";
import { defineComponent as pe, openBlock as l, createElementBlock as n, createElementVNode as e, createVNode as x, unref as s, toDisplayString as r, createCommentVNode as f, renderSlot as je, createBlock as le, withCtx as ve, ref as d, computed as j, onMounted as Ve, watch as me, withDirectives as O, vModelText as te, Fragment as G, renderList as Z, vModelSelect as ae, createTextVNode as D, isRef as fe, vModelCheckbox as Ge, onUnmounted as he, normalizeClass as ce, nextTick as Re, withModifiers as Ie } from "vue";
import { Icon as P } from "@iconify/vue";
import { host as we, config as Fe } from "@wippy-fe/proxy";
import { s as $e, u as ye, j as ze, a as Le, f as Ke, e as Qe } from "./accounts.vue_vue_type_script_setup_true_lang-BS36zsOI.js";
import { a as K, e as se, _ as Te, f as Xe, g as Ce, d as Ae, l as qe, b as Ee, h as Se, i as Pe, t as Ye, s as Ue, A as Ze, c as Ne, u as Oe, r as De } from "./Disclosure.vue_vue_type_script_setup_true_lang-CrWwplXA.js";
import { d as et, e as tt, u as at, _ as Me, a as We } from "./trait-tools.vue_vue_type_script_setup_true_lang-wf7bmzEl.js";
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
  setup(I) {
    return (q, M) => (l(), n("header", lt, [
      e("div", ot, [
        x(s(P), {
          icon: I.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      e("div", st, [
        e("h1", nt, r(I.title), 1),
        e("p", ut, r(I.subtitle), 1)
      ]),
      e("div", it, [
        I.count ? (l(), n("span", rt, r(I.count), 1)) : f("", !0),
        I.placeholder ? (l(), n("div", ct, [
          x(s(P), {
            icon: "tabler:search",
            "aria-hidden": "true"
          }),
          e("input", {
            type: "search",
            value: I.query,
            class: "kx-search-input kx-focus-halo",
            placeholder: I.placeholder,
            "aria-label": I.placeholder,
            onInput: M[0] || (M[0] = (i) => q.$emit("update:query", i.target.value))
          }, null, 40, dt),
          I.query ? (l(), n("button", {
            key: 0,
            type: "button",
            class: "kx-search-clear kx-focus-outline",
            "aria-label": "Clear search",
            onClick: M[1] || (M[1] = (i) => q.$emit("update:query", ""))
          }, [
            x(s(P), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ])) : f("", !0)
        ])) : f("", !0),
        je(q.$slots, "actions"),
        I.action ? (l(), le(s($e), {
          key: 2,
          label: I.action,
          onClick: M[2] || (M[2] = (i) => q.$emit("create"))
        }, {
          icon: ve(() => [
            x(s(P), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["label"])) : f("", !0)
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
  setup(I, { emit: q }) {
    const M = I, i = q, C = ye(), Q = d(null), U = d([]), b = d(""), E = d({}), _ = j(() => U.value.find((g) => g.id === b.value));
    Ve(async () => {
      try {
        U.value = await K.profiles();
      } catch (g) {
        ie.value = se(g, "Could not load profiles.");
      }
    });
    function V() {
      E.value = {};
    }
    function L(g) {
      b.value ? E.value = { ...E.value, ...g } : w.value = { ...w.value, ...g };
    }
    function W() {
      const g = C.value.settings_path;
      g && Q.value?.dispatchEvent(new CustomEvent("navigate", { detail: { path: g }, bubbles: !0, composed: !0 }));
    }
    const w = d({ agent: et(C.value, M.accounts), account_id: "", image_id: "", workspace_id: "", repo_url: "" }), h = j(() => tt(b.value ? E.value : w.value, _.value)), { now: R, driver: $, agentAccounts: J, ready: T, agentImages: v, invalidOptions: X, optionValues: S, invalidImage: m, invalidAccount: y, invalidWorkspace: ee, selectAgent: z } = at(h, {
      catalog: () => C.value,
      accounts: () => M.accounts,
      images: () => M.images,
      workspaces: () => M.workspaces
    }, "live", () => !!b.value), N = j({
      get: () => h.value.agent ?? "",
      set: (g) => {
        if (g === h.value.agent) return;
        const a = z(g);
        L({ agent: g, account_id: a.account_id, image_id: a.image_id, options: a.options, unattended: a.unattended });
      }
    });
    function Y(g) {
      return j({ get: () => h.value[g] ?? "", set: (a) => L({ [g]: a }) });
    }
    const F = Y("account_id"), B = Y("image_id"), k = Y("workspace_id"), o = Y("repo_url"), t = Y("repo_ref"), c = j({ get: () => h.value.run_timeout ?? "", set: (g) => L({ run_timeout: g }) }), p = d(""), H = j({ get: () => S.value, set: (g) => L({ options: g }) }), ne = j({ get: () => h.value.unattended ?? !!$.value?.unattended, set: (g) => L({ unattended: g }) }), de = j({ get: () => h.value.tools, set: (g) => L({ tools: g }) }), ke = d(!1), ue = d(!1), ie = d("");
    function ge(g) {
      return Xe(g, R.value) === "cooling" ? `${g.label} (cooling down${g.cooldown_until ? " until " + Ce(g.cooldown_until) : ""})` : g.label;
    }
    me(N, (g) => i("agentChanged", g), { immediate: !0 });
    let oe;
    me([b, N, F, B, k, o, t, c, p, H, ne, de], () => {
      oe = void 0;
    }, { deep: !0, flush: "sync" });
    async function be() {
      if (!(ue.value || ke.value)) {
        ie.value = "", ue.value = !0, i("busy", !0);
        try {
          const g = {
            tools: de.value,
            agent: N.value,
            account_id: F.value,
            image_id: B.value,
            workspace_id: k.value,
            repo_url: o.value,
            repo_ref: t.value.trim() || void 0,
            timeout: c.value.trim() || void 0,
            prompt: p.value,
            options: h.value.options ?? {},
            unattended: ne.value
          }, { run_timeout: a, ...u } = E.value, A = b.value ? {
            profile_id: b.value,
            prompt: p.value,
            options: h.value.options ?? {},
            ...u,
            ...a !== void 0 ? { timeout: a } : {}
          } : g, re = JSON.stringify(A);
          (!oe || oe.snapshot !== re) && (oe = { snapshot: re, key: crypto.randomUUID(), body: { ...A, options: JSON.parse(JSON.stringify(A.options)) } });
          const { run_id: _e } = await K.startRun({ ...oe.body, idempotency_key: oe.key });
          oe = void 0, p.value = "", i("started", _e);
        } catch (g) {
          ie.value = se(g, "Could not start the task.");
        } finally {
          ue.value = !1, i("busy", !1);
        }
      }
    }
    return (g, a) => (l(), n("fieldset", {
      ref_key: "root",
      ref: Q,
      class: "ac-form ac-new",
      disabled: ue.value
    }, [
      e("label", kt, [
        a[16] || (a[16] = e("span", null, "Prompt", -1)),
        O(e("textarea", {
          "onUpdate:modelValue": a[0] || (a[0] = (u) => p.value = u),
          autofocus: "",
          rows: "8",
          class: "kx-focus-halo",
          placeholder: "What should the agent do?"
        }, null, 512), [
          [te, p.value]
        ])
      ]),
      e("label", ft, [
        a[18] || (a[18] = e("span", null, "Profile", -1)),
        O(e("select", {
          "onUpdate:modelValue": a[1] || (a[1] = (u) => b.value = u),
          "aria-label": "Profile",
          class: "kx-focus-halo",
          onChange: V
        }, [
          a[17] || (a[17] = e("option", { value: "" }, "Custom task", -1)),
          (l(!0), n(G, null, Z(U.value, (u) => (l(), n("option", {
            key: u.id,
            value: u.id
          }, r(u.title), 9, mt))), 128))
        ], 544), [
          [ae, b.value]
        ])
      ]),
      e("div", yt, [
        a[19] || (a[19] = e("span", null, "Agent", -1)),
        x(ze, {
          modelValue: N.value,
          "onUpdate:modelValue": a[2] || (a[2] = (u) => N.value = u),
          agents: s(C).agents
        }, null, 8, ["modelValue", "agents"])
      ]),
      N.value && !s(J).length ? (l(), n("p", gt, [
        D(" No " + r(s($)?.title) + " accounts you can run on. ", 1),
        e("button", {
          class: "ac-link kx-focus-outline",
          type: "button",
          onClick: a[3] || (a[3] = (u) => i("goto", "accounts", N.value))
        }, "Add an account")
      ])) : f("", !0),
      s(v).length ? f("", !0) : (l(), n("p", bt, [
        D(" No usable image with " + r(s($)?.title ?? N.value) + ". " + r(s(C).can_images ? "Prepare an image in Autocode management." : "Ask an administrator to prepare and share an image.") + " ", 1),
        s(C).can_images && s(C).settings_path ? (l(), n("button", {
          key: 0,
          class: "ac-link kx-focus-outline",
          type: "button",
          onClick: W
        }, "Manage images")) : f("", !0)
      ])),
      e("div", _t, [
        e("label", ht, [
          a[20] || (a[20] = e("span", null, "Account", -1)),
          O(e("select", {
            "onUpdate:modelValue": a[4] || (a[4] = (u) => fe(F) ? F.value = u : null),
            class: "kx-focus-halo"
          }, [
            b.value && s(y) ? (l(), n("option", {
              key: 0,
              value: s(F)
            }, r(s(F)) + " (unavailable)", 9, $t)) : f("", !0),
            e("option", xt, "Auto (" + r(s(T).length) + " ready)", 1),
            (l(!0), n(G, null, Z(s(J), (u) => (l(), n("option", {
              key: u.id,
              value: u.id
            }, r(ge(u)), 9, wt))), 128))
          ], 512), [
            [ae, s(F)]
          ])
        ]),
        e("label", Ct, [
          a[21] || (a[21] = e("span", null, "Image", -1)),
          O(e("select", {
            "onUpdate:modelValue": a[5] || (a[5] = (u) => fe(B) ? B.value = u : null),
            class: "kx-focus-halo"
          }, [
            b.value && s(m) && s(B) ? (l(), n("option", {
              key: 0,
              value: s(B)
            }, r(s(B)) + " (unavailable)", 9, Ut)) : f("", !0),
            (l(!0), n(G, null, Z(s(v), (u) => (l(), n("option", {
              key: u.id,
              value: u.id
            }, r(u.label), 9, Vt))), 128))
          ], 512), [
            [ae, s(B)]
          ])
        ]),
        e("label", Rt, [
          a[23] || (a[23] = e("span", null, "Workspace", -1)),
          O(e("select", {
            "onUpdate:modelValue": a[6] || (a[6] = (u) => fe(k) ? k.value = u : null),
            class: "kx-focus-halo"
          }, [
            a[22] || (a[22] = e("option", { value: "" }, "Scratch directory", -1)),
            b.value && s(ee) ? (l(), n("option", {
              key: 0,
              value: s(k)
            }, r(s(k)) + " (unavailable)", 9, It)) : f("", !0),
            (l(!0), n(G, null, Z(I.workspaces, (u) => (l(), n("option", {
              key: u.id,
              value: u.id
            }, r(u.name) + r(u.writable ? "" : " (read-only)"), 9, Lt))), 128))
          ], 512), [
            [ae, s(k)]
          ])
        ])
      ]),
      x(Te, {
        class: "ac-advanced",
        label: "Advanced"
      }, {
        default: ve(() => [
          e("div", Tt, [
            e("label", At, [
              a[24] || (a[24] = e("span", null, "Git repository", -1)),
              O(e("input", {
                "onUpdate:modelValue": a[7] || (a[7] = (u) => fe(o) ? o.value = u : null),
                class: "ac-mono kx-focus-halo",
                placeholder: "Optional: https://github.com/org/repo.git"
              }, null, 512), [
                [te, s(o)]
              ])
            ]),
            e("label", qt, [
              a[25] || (a[25] = e("span", null, "Repository ref", -1)),
              O(e("input", {
                "onUpdate:modelValue": a[8] || (a[8] = (u) => fe(t) ? t.value = u : null),
                "aria-label": "Repository ref",
                class: "ac-mono kx-focus-halo",
                placeholder: "Default branch"
              }, null, 512), [
                [te, s(t)]
              ])
            ]),
            e("label", Et, [
              a[26] || (a[26] = e("span", null, "Run timeout", -1)),
              O(e("input", {
                "onUpdate:modelValue": a[9] || (a[9] = (u) => c.value = u),
                maxlength: "64",
                class: "ac-mono kx-focus-halo",
                placeholder: "Use configured timeout"
              }, null, 512), [
                [te, c.value]
              ])
            ]),
            s($)?.unattended ? (l(), n("label", St, [
              O(e("input", {
                "onUpdate:modelValue": a[10] || (a[10] = (u) => ne.value = u),
                type: "checkbox",
                class: "kx-focus-outline"
              }, null, 512), [
                [Ge, ne.value]
              ]),
              a[27] || (a[27] = D(" Unattended · skip permission prompts when the image allows it ", -1))
            ])) : f("", !0),
            x(Me, {
              modelValue: de.value,
              "onUpdate:modelValue": a[11] || (a[11] = (u) => de.value = u),
              agent: N.value,
              onInvalid: a[12] || (a[12] = (u) => ke.value = u)
            }, null, 8, ["modelValue", "agent"]),
            s($) ? (l(), le(We, {
              key: b.value + s($).id,
              modelValue: H.value,
              "onUpdate:modelValue": a[13] || (a[13] = (u) => H.value = u),
              options: s($).options,
              defaults: { ...ne.value ? s($).unattended : {}, ..._.value?.options },
              onInvalid: a[14] || (a[14] = (u) => X.value = u)
            }, null, 8, ["modelValue", "options", "defaults"])) : f("", !0)
          ])
        ]),
        _: 1
      }),
      ie.value ? (l(), n("p", Pt, r(ie.value), 1)) : f("", !0),
      e("footer", Nt, [
        e("button", {
          type: "button",
          class: "ac-btn kx-focus-halo",
          onClick: a[15] || (a[15] = (u) => i("cancel"))
        }, "Cancel"),
        e("button", {
          type: "button",
          class: "ac-btn primary kx-focus-halo",
          disabled: ue.value || ke.value || s(X) > 0 || !b.value && (!N.value || !(s(F) || s(T).length) || !s(B)) || !p.value.trim(),
          onClick: be
        }, [
          x(s(P), { icon: "tabler:player-play" }),
          D(" " + r(ue.value ? "Starting…" : "Start"), 1)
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
}, ka = ["role"], fa = { key: 0 }, ma = {
  class: "ac-detail-section",
  "aria-labelledby": "ac-log-heading"
}, ya = { class: "ac-section-head" }, ga = { class: "ac-muted" }, ba = ["disabled"], _a = ["disabled"], ha = {
  class: "ac-stream",
  tabindex: "0",
  "aria-label": "Task log"
}, $a = { class: "ac-event-kind" }, xa = { class: "ac-event-text" }, wa = {
  key: 0,
  class: "ac-muted ac-pulse"
}, Ca = {
  key: 1,
  class: "ac-muted"
}, Ua = 500, Va = /* @__PURE__ */ pe({
  __name: "run-detail",
  props: {
    runId: {},
    accounts: {},
    images: {},
    workspaces: {}
  },
  setup(I) {
    const q = I, M = ye(), i = d(null), C = d([]), Q = d(0), U = d(!1), b = d(!1);
    let E;
    const _ = d(!1), V = d(""), L = d(!1), W = d(null), w = d(!1), h = d("");
    let R = null;
    const $ = d(!1), J = d(!1), T = d(!1), v = d(""), X = Ae(), S = j(() => (i.value?.prompt.length ?? 0) > 500 || (i.value?.prompt.split(`
`).length ?? 0) > 5), m = j(() => (i.value?.result.length ?? 0) > 1800 || (i.value?.result.split(`
`).length ?? 0) > 10), y = j(() => {
      const a = i.value?.error_native?.details?.code;
      return typeof a == "string" ? a : "";
    }), ee = j(() => i.value?.status === "queued" && y.value === "autocode.docker_unavailable");
    let z = !0, N = !0, Y, F;
    const B = (a) => a.status === "queued" || a.status === "running";
    function k() {
      R && (N = R.scrollHeight - R.scrollTop - R.clientHeight < 40);
    }
    Ve(() => {
      R = W.value?.closest(".ac") ?? null, R?.addEventListener("scroll", k, { passive: !0 });
    }), he(() => {
      R?.removeEventListener("scroll", k), R = null;
    });
    const o = Ue(async () => {
      try {
        const a = E ?? (i.value ? void 0 : 0);
        E = void 0;
        let u = await K.run(q.runId, a === void 0 ? Q.value : void 0, a);
        if (!z) return;
        if (a === void 0 && (u.more || _.value && u.events.length)) {
          if (u = await K.run(q.runId, void 0, 0), !z) return;
          C.value = u.events, U.value = u.more, _.value = !1;
        } else if (a !== void 0)
          C.value = u.events, U.value = u.more, _.value = a !== 0;
        else if (u.events.length) {
          const A = Math.max(0, C.value.length + u.events.length - Ua);
          A && C.value.splice(0, A), C.value.push(...u.events), U.value = U.value || A > 0;
        }
        L.value = !1, i.value = u.run, _.value || (Q.value = u.next_seq), await Re(), z && N && R && R.scrollTo({ top: R.scrollHeight }), V.value = "";
      } catch (a) {
        if (!z) return;
        L.value = a instanceof Ze && a.code === "autocode.run_not_found", L.value && (i.value = null, C.value = []), V.value = L.value ? "" : se(a, "Could not load the task.");
      } finally {
        b.value = !1;
      }
    });
    function t() {
      b.value || !C.value.length || (N = !1, b.value = !0, E = C.value[0].seq, o());
    }
    function c() {
      b.value || (N = !0, b.value = !0, E = 0, o());
    }
    const p = qe.run(q.runId, () => {
      o();
    });
    xe(o), he(() => {
      z = !1, p(), clearTimeout(F), clearTimeout(Y);
    });
    async function H() {
      try {
        if (!i.value || !await we.confirm({
          header: "Cancel task",
          message: `Cancel "${i.value.prompt.split(`
`)[0]}" (${i.value.id})? Execution will stop; task history will remain.`,
          icon: "tabler:player-stop",
          acceptLabel: "Cancel task",
          rejectLabel: "Keep task",
          acceptClass: "p-button-danger"
        })) return;
        await K.cancelRun(q.runId), await o();
      } catch (a) {
        V.value = se(a, "Could not cancel the task.");
      }
    }
    async function ne(a) {
      try {
        await navigator.clipboard.writeText(a);
      } catch {
        const u = document.createElement("textarea"), A = W.value?.getRootNode(), re = A instanceof ShadowRoot || A instanceof Document ? A.activeElement : null, _e = re instanceof HTMLElement ? re : null;
        u.value = a, u.readOnly = !0, u.style.cssText = "position:fixed;opacity:0;pointer-events:none;", W.value?.append(u);
        try {
          if (u.select(), !document.execCommand("copy")) throw new Error("Copy failed");
        } finally {
          u.remove(), _e?.focus({ preventScroll: !0 });
        }
      }
    }
    async function de() {
      try {
        await ne(i.value?.result ?? ""), T.value = !0, v.value = "", clearTimeout(F), F = setTimeout(() => {
          T.value = !1;
        }, 2e3);
      } catch {
        v.value = "Could not copy. Select the result text to copy it.";
      }
    }
    async function ke() {
      try {
        const a = new URL(Fe.env.APP_API_URL || "/", window.location.href);
        await ne(new URL(`/autocode/runs/${encodeURIComponent(q.runId)}`, a).href), w.value = !0, h.value = "", clearTimeout(Y), Y = setTimeout(() => {
          w.value = !1;
        }, 2e3);
      } catch {
        h.value = "Could not copy the link. Try again.";
      }
    }
    function ue() {
      J.value = !J.value;
    }
    function ie(a) {
      return typeof a.options?.model == "string" ? a.options.model : "";
    }
    function ge(a) {
      return q.accounts.find((u) => u.id === a)?.label ?? "Unlisted account";
    }
    function oe(a) {
      return q.workspaces.find((u) => u.id === a)?.name ?? "Unlisted workspace";
    }
    function be(a) {
      return q.images.find((u) => u.id === a)?.label ?? "Unlisted image";
    }
    function g(a) {
      const u = [];
      return a.input_tokens !== void 0 && u.push(`${a.input_tokens} input`), a.output_tokens !== void 0 && u.push(`${a.output_tokens} output`), a.cached_tokens !== void 0 && u.push(`${a.cached_tokens} cached`), a.cache_write_tokens !== void 0 && u.push(`${a.cache_write_tokens} cache write`), a.reasoning_tokens !== void 0 && u.push(`${a.reasoning_tokens} reasoning`), a.cost_decimal !== void 0 && a.currency ? u.push(`${a.cost_decimal} ${a.currency}`) : a.cost_usd !== void 0 && u.push(`$${a.cost_usd}`), u.join(" · ");
    }
    return (a, u) => (l(), n("section", {
      ref_key: "detail",
      ref: W,
      class: "ac-form ac-detail"
    }, [
      L.value ? (l(), n("div", Mt, [...u[2] || (u[2] = [
        e("h1", null, "Run not found", -1),
        e("p", null, "This run does not exist or you do not have access to it.", -1)
      ])])) : f("", !0),
      V.value ? (l(), n("p", Wt, [
        D(r(V.value) + " ", 1),
        e("button", {
          type: "button",
          class: "ac-link kx-focus-outline",
          onClick: u[0] || (u[0] = //@ts-ignore
          (...A) => s(o) && s(o)(...A))
        }, "Retry")
      ])) : f("", !0),
      !i.value && !V.value && !L.value ? (l(), n("div", Jt, [
        x(s(P), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        u[3] || (u[3] = D(" Loading the task…", -1))
      ])) : i.value ? (l(), n(G, { key: 3 }, [
        e("header", Bt, [
          e("div", Ht, [
            e("span", {
              class: ce(["kx-tag-sm ac-tone", i.value.status])
            }, r(i.value.status), 3),
            e("button", {
              type: "button",
              class: "ac-btn kx-focus-halo",
              "aria-live": "polite",
              onClick: ke
            }, [
              x(s(P), {
                icon: w.value ? "tabler:check" : "tabler:link"
              }, null, 8, ["icon"]),
              D(r(w.value ? "Link copied" : "Copy link"), 1)
            ]),
            B(i.value) ? (l(), n("button", {
              key: 0,
              type: "button",
              class: "ac-btn danger kx-focus-halo",
              disabled: i.value.cancel_requested,
              onClick: H
            }, [
              x(s(P), { icon: "tabler:player-stop" }),
              D(" " + r(i.value.cancel_requested ? "Cancelling…" : "Cancel"), 1)
            ], 8, jt)) : f("", !0)
          ]),
          e("h1", Gt, r(i.value.prompt.split(`
`)[0]), 1),
          e("div", Ft, [
            e("span", null, [
              x(s(P), {
                icon: s(Ee)(i.value.agent, s(M).agents)
              }, null, 8, ["icon"]),
              D(r(s(M).agents.find((A) => A.id === i.value?.agent)?.title ?? i.value.agent), 1)
            ]),
            e("span", null, r(ge(i.value.account_id)), 1),
            e("span", null, r(be(i.value.image_id)), 1),
            e("span", {
              title: s(Ce)(i.value.started_at || i.value.created_at)
            }, r(i.value.started_at ? "Started" : "Queued") + " " + r(s(Se)(i.value.started_at || i.value.created_at, s(X))), 9, zt),
            i.value.started_at ? (l(), n("span", Kt, r(s(Pe)(i.value, s(X))) + " " + r(B(i.value) ? "elapsed" : "duration"), 1)) : f("", !0),
            i.value.timeout_ms ? (l(), n("span", Qt, r(s(Ye)(i.value.timeout_ms)), 1)) : f("", !0),
            e("span", null, r(i.value.unattended ? "Unattended" : "Attended"), 1),
            i.value.workflow ? (l(), n("span", Xt, "Workflow")) : f("", !0),
            i.value.workspace_id ? (l(), n("span", Yt, r(oe(i.value.workspace_id)), 1)) : f("", !0),
            ie(i.value) ? (l(), n("span", Zt, r(ie(i.value)), 1)) : f("", !0),
            g(i.value.usage) ? (l(), n("span", ea, r(g(i.value.usage)), 1)) : f("", !0)
          ])
        ]),
        x(Te, {
          class: "ac-detail-section",
          label: "Effective options"
        }, {
          default: ve(() => [
            e("pre", ta, r(JSON.stringify(i.value.options, null, 2)), 1),
            i.value.endpoint ? (l(), n("p", aa, r(i.value.endpoint.protocol) + " · " + r(i.value.endpoint.base_url) + " · " + r(i.value.endpoint.model), 1)) : f("", !0)
          ]),
          _: 1
        }),
        i.value.usage.models ? (l(), n("section", la, [
          u[4] || (u[4] = e("h3", null, "Usage by model", -1)),
          (l(!0), n(G, null, Z(i.value.usage.models, (A, re) => (l(), n("p", {
            key: re,
            class: "ac-muted"
          }, r(re) + " · " + r(g(A)), 1))), 128))
        ])) : f("", !0),
        h.value ? (l(), n("p", oa, r(h.value), 1)) : f("", !0),
        e("section", sa, [
          e("div", na, [
            u[5] || (u[5] = e("h3", { id: "ac-prompt-heading" }, "Prompt", -1)),
            S.value ? (l(), n("button", {
              key: 0,
              type: "button",
              class: "ac-link kx-focus-outline",
              "aria-expanded": $.value,
              "aria-controls": "ac-prompt-text",
              onClick: u[1] || (u[1] = (A) => $.value = !$.value)
            }, r($.value ? "Collapse prompt" : "Expand prompt"), 9, ua)) : f("", !0)
          ]),
          e("pre", {
            id: "ac-prompt-text",
            class: ce(["ac-pre ac-prompt", { expanded: $.value || !S.value }])
          }, [
            e("span", null, r(i.value.prompt), 1)
          ], 2)
        ]),
        i.value.result ? (l(), n("section", ia, [
          e("div", ra, [
            e("h3", ca, r(i.value.status === "succeeded" ? "Result" : "Partial result"), 1),
            e("div", da, [
              m.value ? (l(), n("button", {
                key: 0,
                type: "button",
                class: "ac-link kx-focus-outline",
                "aria-expanded": J.value,
                "aria-controls": "ac-result-text",
                onClick: ue
              }, r(J.value ? "Collapse result" : "Expand result"), 9, va)) : f("", !0),
              e("button", {
                type: "button",
                class: "ac-btn kx-focus-halo",
                onClick: de
              }, [
                x(s(P), {
                  icon: T.value ? "tabler:check" : "tabler:copy"
                }, null, 8, ["icon"]),
                D(r(T.value ? "Copied" : "Copy"), 1)
              ])
            ])
          ]),
          v.value ? (l(), n("p", pa, r(v.value), 1)) : f("", !0),
          e("pre", {
            id: "ac-result-text",
            class: ce(["ac-pre ac-result-text", { expanded: J.value }]),
            tabindex: "0",
            "aria-label": "Result"
          }, r(i.value.result), 3)
        ])) : f("", !0),
        i.value.error ? (l(), n("p", {
          key: 3,
          class: ce({ "kx-err": !ee.value }),
          role: ee.value ? "status" : "alert"
        }, [
          D(r(i.value.error) + " ", 1),
          y.value ? (l(), n("small", fa, [
            e("code", null, r(y.value), 1)
          ])) : f("", !0)
        ], 10, ka)) : f("", !0),
        e("section", ma, [
          e("div", ya, [
            u[6] || (u[6] = e("h3", { id: "ac-log-heading" }, "Log", -1)),
            e("span", ga, r(C.value.length) + " events", 1)
          ]),
          U.value ? (l(), n("button", {
            key: 0,
            type: "button",
            class: "ac-link kx-focus-outline",
            disabled: b.value,
            onClick: t
          }, r(b.value ? "Loading…" : "Load earlier"), 9, ba)) : f("", !0),
          _.value ? (l(), n("button", {
            key: 1,
            type: "button",
            class: "ac-link kx-focus-outline",
            disabled: b.value,
            onClick: c
          }, "Latest", 8, _a)) : f("", !0),
          e("div", ha, [
            (l(!0), n(G, null, Z(C.value, (A) => (l(), n("div", {
              key: A.seq,
              class: ce(["ac-event", A.kind])
            }, [
              e("span", $a, r(A.kind), 1),
              e("pre", xa, r(A.text), 1)
            ], 2))), 128)),
            B(i.value) && !ee.value ? (l(), n("div", wa, r(i.value.status === "queued" ? "Waiting to start…" : "Working…"), 1)) : !B(i.value) && !C.value.length ? (l(), n("div", Ca, "No log events.")) : f("", !0)
          ])
        ])
      ], 64)) : f("", !0)
    ], 512));
  }
}), Ra = {
  key: 0,
  "aria-label": "Task details"
}, Ia = { class: "ac-detail-back" }, La = {
  key: 1,
  class: "kx-loading"
}, Ta = { key: 2 }, Aa = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, qa = {
  key: 1,
  class: "kx-empty"
}, Ea = { class: "kx-empty-ico" }, Sa = { class: "kx-empty-sub" }, Pa = {
  key: 2,
  class: "kx-empty"
}, Na = {
  key: 3,
  class: "ac-run-list"
}, Oa = ["onClick"], Da = { class: "ac-run-copy" }, Ma = { class: "ac-run-title-row" }, Wa = { class: "ac-run-title" }, Ja = {
  key: 0,
  class: "kx-tag-sm ac-tone"
}, Ba = { class: "ac-run-meta" }, Ha = ["title"], ja = { key: 0 }, Ga = {
  key: 4,
  class: "ac-load-more"
}, Fa = /* @__PURE__ */ pe({
  __name: "tasks",
  props: {
    query: {},
    runId: {}
  },
  emits: ["goto", "agentChanged", "count", "open", "close"],
  setup(I, { expose: q, emit: M }) {
    const i = Ne(), C = d([]), Q = I, U = M, b = ye(), E = d(!1), _ = d(!1);
    q({ open: () => {
      E.value = !0;
    } });
    const V = d([]), L = d([]), W = d([]), w = d([]), h = d(), R = d(!1), $ = d(""), J = Ae(), T = d(!1);
    let v = 0, X = 1;
    async function S() {
      const t = [];
      let c;
      for (let p = 0; p < X; p++) {
        const H = await K.runs(c);
        if (!i() || (t.push(...H.runs), c = H.next_cursor, !c)) break;
      }
      return { runs: t, next_cursor: c };
    }
    const m = Ue(async () => {
      v++, T.value = !0;
      try {
        await De(
          () => Promise.all([K.accounts(), K.images(), S(), K.workspaces()]),
          ([t, c, , p]) => [...t, ...c, ...p.workspaces].map((H) => H.id),
          C,
          i,
          ([t, c, p, H]) => {
            V.value = t, L.value = c, w.value = p.runs, h.value = p.next_cursor, W.value = H.workspaces, R.value = !0, $.value = "";
          },
          () => {
            m();
          }
        );
      } catch (t) {
        i() && ($.value = se(t, "Could not load tasks."));
      } finally {
        i() && (T.value = !1);
      }
    }, i), y = qe.runs(() => {
      m();
    });
    Oe(() => C.value, () => {
      m();
    }), xe(m), he(y);
    const ee = d(!1);
    async function z() {
      if (!(!h.value || ee.value || T.value)) {
        ee.value = !0;
        try {
          const t = v, c = await K.runs(h.value);
          if (!i() || v !== t) return;
          const p = new Set(w.value.map((H) => H.id));
          w.value.push(...c.runs.filter((H) => !p.has(H.id))), h.value = c.next_cursor, X++;
        } catch (t) {
          i() && ($.value = se(t, "Could not load more tasks."));
        } finally {
          i() && (ee.value = !1);
        }
      }
    }
    function N(t) {
      E.value = !1, U("open", t);
    }
    const Y = j(() => V.value.some((t) => t.usable && t.enabled)), F = j(() => w.value.filter((t) => [t.prompt_summary, t.status, t.agent, B(t.agent), o(t.account_id)].join(" ").toLowerCase().includes(Q.query.trim().toLowerCase())));
    me(() => w.value.length, (t) => U("count", t));
    function B(t) {
      return b.value.agents.find((c) => c.id === t)?.title ?? t;
    }
    function k(t) {
      return L.value.find((c) => c.id === t)?.label ?? "Unlisted image";
    }
    function o(t) {
      return V.value.find((c) => c.id === t)?.label ?? "Unlisted account";
    }
    return (t, c) => I.runId ? (l(), n("section", Ra, [
      e("div", Ia, [
        e("button", {
          type: "button",
          class: "ac-btn kx-focus-halo",
          onClick: c[0] || (c[0] = (p) => U("close"))
        }, [
          x(s(P), { icon: "tabler:arrow-left" }),
          c[9] || (c[9] = D(" Back to tasks", -1))
        ])
      ]),
      (l(), le(Va, {
        key: I.runId,
        "run-id": I.runId,
        accounts: V.value,
        images: L.value,
        workspaces: W.value
      }, null, 8, ["run-id", "accounts", "images", "workspaces"]))
    ])) : R.value ? (l(), n("div", Ta, [
      $.value ? (l(), n("p", Aa, [
        D(r($.value) + " ", 1),
        e("button", {
          class: "ac-link kx-focus-outline",
          type: "button",
          onClick: c[2] || (c[2] = //@ts-ignore
          (...p) => s(m) && s(m)(...p))
        }, "Retry")
      ])) : f("", !0),
      w.value.length ? F.value.length ? f("", !0) : (l(), n("div", Pa, [...c[12] || (c[12] = [
        e("div", { class: "kx-empty-title" }, "No matches", -1),
        e("div", { class: "kx-empty-sub" }, "Try another task, agent or account.", -1)
      ])])) : (l(), n("div", qa, [
        e("div", Ea, [
          x(s(P), { icon: "tabler:terminal-2" })
        ]),
        c[11] || (c[11] = e("div", { class: "kx-empty-title" }, "No tasks yet", -1)),
        e("div", Sa, r(Y.value ? "Give a coding agent a task and follow its progress here." : "Add an account to give your coding agent a place to start."), 1),
        x(s($e), {
          label: Y.value ? "New task" : "Add account",
          onClick: c[3] || (c[3] = (p) => Y.value ? E.value = !0 : U("goto"))
        }, {
          icon: ve(() => [
            x(s(P), { icon: "tabler:plus" })
          ]),
          _: 1
        }, 8, ["label"])
      ])),
      F.value.length ? (l(), n("ul", Na, [
        (l(!0), n(G, null, Z(F.value, (p) => (l(), n("li", {
          key: p.id,
          class: "ac-run"
        }, [
          e("button", {
            type: "button",
            class: "ac-run-main kx-focus-halo",
            onClick: (H) => U("open", p.id)
          }, [
            e("span", Da, [
              e("span", Ma, [
                e("span", Wa, r(p.prompt_summary.split(`
`)[0]), 1),
                e("span", {
                  class: ce(["kx-tag-sm ac-tone", p.status])
                }, r(p.status), 3),
                p.workflow ? (l(), n("span", Ja, "Workflow")) : f("", !0)
              ]),
              e("span", Ba, [
                e("span", null, [
                  x(s(P), {
                    icon: s(Ee)(p.agent, s(b).agents)
                  }, null, 8, ["icon"]),
                  D(r(B(p.agent)), 1)
                ]),
                e("span", null, r(o(p.account_id)), 1),
                e("span", null, r(k(p.image_id)), 1),
                e("span", {
                  title: s(Ce)(p.started_at || p.created_at)
                }, r(s(Se)(p.started_at || p.created_at, s(J))), 9, Ha),
                p.started_at ? (l(), n("span", ja, r(s(Pe)(p, s(J))) + " " + r(p.status === "running" ? "elapsed" : "duration"), 1)) : f("", !0)
              ])
            ]),
            x(s(P), {
              icon: "tabler:chevron-right",
              class: "ac-run-chevron ac-muted"
            })
          ], 8, Oa)
        ]))), 128))
      ])) : f("", !0),
      h.value ? (l(), n("div", Ga, [
        x(s($e), {
          label: "Load more",
          loading: ee.value,
          disabled: T.value,
          onClick: z
        }, null, 8, ["loading", "disabled"])
      ])) : f("", !0),
      E.value ? (l(), le(Le, {
        key: 5,
        title: "New task",
        busy: _.value,
        wide: "",
        onClose: c[8] || (c[8] = (p) => E.value = !1)
      }, {
        default: ve(() => [
          x(Dt, {
            onBusy: c[4] || (c[4] = (p) => _.value = p),
            accounts: V.value,
            images: L.value,
            workspaces: W.value,
            onStarted: N,
            onCancel: c[5] || (c[5] = (p) => E.value = !1),
            onAgentChanged: c[6] || (c[6] = (p) => U("agentChanged", p)),
            onGoto: c[7] || (c[7] = (p, H) => U("goto", H))
          }, null, 8, ["accounts", "images", "workspaces"])
        ]),
        _: 1
      }, 8, ["busy"])) : f("", !0)
    ])) : (l(), n("div", La, [
      $.value ? (l(), n(G, { key: 0 }, [
        D(r($.value) + " ", 1),
        e("button", {
          class: "ac-link kx-focus-outline",
          type: "button",
          onClick: c[1] || (c[1] = //@ts-ignore
          (...p) => s(m) && s(m)(...p))
        }, "Retry")
      ], 64)) : (l(), n(G, { key: 1 }, [
        x(s(P), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        c[10] || (c[10] = D(" Loading tasks…", -1))
      ], 64))
    ]));
  }
}), za = ["aria-busy"], Ka = {
  key: 0,
  class: "kx-empty",
  role: "status"
}, Qa = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, Xa = {
  key: 2,
  class: "kx-empty"
}, Ya = {
  key: 3,
  class: "kx-empty"
}, Za = {
  key: 4,
  class: "ac-list"
}, el = { class: "ac-account-main" }, tl = { class: "ac-row-title" }, al = { class: "ac-row-name" }, ll = { class: "ac-muted" }, ol = {
  key: 0,
  class: "ac-muted ac-mono"
}, sl = { class: "ac-row-actions" }, nl = ["onClick"], ul = ["onClick"], il = ["onClick"], rl = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, cl = ["disabled"], dl = { class: "ac-field" }, vl = { class: "ac-field" }, pl = ["value"], kl = { class: "ac-field" }, fl = ["value"], ml = {
  key: 0,
  class: "ac-field"
}, yl = ["value"], gl = { class: "ac-field" }, bl = ["value"], _l = { class: "ac-field" }, hl = ["value"], $l = { class: "ac-field" }, xl = ["value"], wl = { class: "ac-field" }, Cl = { class: "ac-field" }, Ul = { class: "ac-field" }, Vl = { class: "ac-field" }, Rl = { class: "ac-field" }, Il = {
  key: 2,
  class: "ac-check"
}, Ll = ["checked"], Tl = { class: "ac-dialog-foot" }, Al = ["disabled"], ql = /* @__PURE__ */ pe({
  __name: "profiles",
  props: {
    query: {}
  },
  emits: ["count"],
  setup(I, { expose: q, emit: M }) {
    const i = Ne(), C = I, Q = M, U = ye(), b = d([]), E = d([]), _ = d([]), V = d([]), L = d([]), W = d(""), w = d(""), h = d(!0), R = d(!1), $ = d(0), J = d(!1), T = d(null), v = d(null), X = d(""), S = d(""), m = d(""), y = j(() => U.value.agents.find((k) => k.id === v.value?.agent)), ee = j(() => b.value.filter((k) => `${k.title} ${k.agent}`.toLowerCase().includes(C.query.toLowerCase()))), z = Ue(async () => {
      try {
        await De(
          () => Promise.all([K.profiles(), K.accounts(), K.images(), K.workspaces()]),
          ([k, o, t, c]) => [...k.map((p) => p.id), ...o.map((p) => p.id), ...t.map((p) => p.id), ...c.workspaces.map((p) => p.id)],
          E,
          i,
          ([k, o, t, c]) => {
            b.value = k, _.value = o, V.value = t, L.value = c.workspaces, Q("count", k.length), W.value = "";
          },
          () => {
            z();
          }
        );
      } catch (k) {
        i() && (W.value = se(k, "Could not load profiles."));
      } finally {
        i() && (h.value = !1);
      }
    }, i);
    Oe(() => E.value, z), xe(z);
    function N(k, o = !1) {
      T.value = k && !o ? k.id : null, v.value = k ? {
        title: k.title + (o ? " copy" : ""),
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
      } : { title: "", agent: U.value.agents[0]?.id ?? "", image_id: "", options: {}, account_pool: [], account_id: "", workspace_id: "" }, X.value = k?.endpoint?.protocol ?? y.value?.endpoints[0] ?? "", S.value = k?.endpoint?.base_url ?? "", m.value = k?.endpoint?.model ?? "", $.value = 0, w.value = "";
    }
    function Y() {
      v.value && (v.value.account_id = "", v.value.account_pool = [], v.value.options = {}, X.value = y.value?.endpoints[0] ?? "", S.value = "", m.value = "");
    }
    async function F() {
      if (!(!v.value || R.value || $.value || J.value)) {
        R.value = !0, w.value = "";
        try {
          const k = { ...v.value, account_pool: v.value.account_id ? [] : v.value.account_pool };
          if (y.value?.endpoints.length ? k.endpoint = { protocol: X.value, base_url: S.value.trim(), model: m.value.trim() || void 0 } : T.value && b.value.some((o) => o.id === T.value && o.endpoint?.base_url) && (k.endpoint = { protocol: "", base_url: "" }), T.value ? await K.updateProfile(T.value, k) : await K.createProfile(k), !i()) return;
          v.value = null, await z();
        } catch (k) {
          i() && (w.value = se(k, "Could not save the profile."));
        } finally {
          i() && (R.value = !1);
        }
      }
    }
    async function B(k) {
      if (await we.confirm({ header: "Delete profile", message: `Delete ${k.title}?`, acceptLabel: "Delete" }))
        try {
          await K.deleteProfile(k.id), await z();
        } catch (o) {
          i() && (W.value = se(o, "Could not delete the profile."));
        }
    }
    return q({ open: N }), (k, o) => (l(), n("section", { "aria-busy": h.value }, [
      h.value ? (l(), n("p", Ka, "Loading profiles…")) : W.value ? (l(), n("div", Qa, [
        D(r(W.value) + " ", 1),
        e("button", {
          type: "button",
          class: "ac-btn kx-focus-halo",
          "aria-label": "Retry profiles",
          onClick: o[0] || (o[0] = //@ts-ignore
          (...t) => s(z) && s(z)(...t))
        }, "Retry")
      ])) : b.value.length ? ee.value.length ? (l(), n("ul", Za, [
        (l(!0), n(G, null, Z(ee.value, (t) => (l(), n("li", {
          key: t.id,
          class: "ac-row ac-account ac-hover-actions"
        }, [
          e("div", el, [
            e("div", tl, [
              x(s(P), { icon: "tabler:robot" }),
              e("span", al, r(t.title), 1)
            ]),
            e("p", ll, r(s(U).agents.find((c) => c.id === t.agent)?.title ?? t.agent) + " · " + r(t.endpoint?.model ?? t.options.model ?? "CLI default model"), 1),
            t.endpoint ? (l(), n("p", ol, r(t.endpoint.base_url), 1)) : f("", !0)
          ]),
          e("div", sl, [
            e("button", {
              type: "button",
              class: "ac-icon-btn kx-focus-outline",
              "aria-label": "Duplicate profile",
              onClick: (c) => N(t, !0)
            }, [
              x(s(P), { icon: "tabler:copy" })
            ], 8, nl),
            t.writable ? (l(), n("button", {
              key: 0,
              type: "button",
              class: "ac-icon-btn kx-focus-outline",
              "aria-label": "Edit profile",
              onClick: (c) => N(t)
            }, [
              x(s(P), { icon: "tabler:pencil" })
            ], 8, ul)) : f("", !0),
            t.deletable ? (l(), n("button", {
              key: 1,
              type: "button",
              class: "ac-icon-btn kx-focus-outline",
              "aria-label": "Delete profile",
              onClick: (c) => B(t)
            }, [
              x(s(P), { icon: "tabler:trash" })
            ], 8, il)) : f("", !0)
          ])
        ]))), 128))
      ])) : (l(), n("p", Ya, "No matches.")) : (l(), n("p", Xa, "Create a profile to reuse agent and task settings.")),
      v.value ? (l(), le(Le, {
        key: 5,
        title: T.value ? "Edit profile" : "Create profile",
        busy: R.value,
        onClose: o[19] || (o[19] = (t) => v.value = null)
      }, {
        default: ve(() => [
          e("form", {
            class: "ac-form",
            onSubmit: Ie(F, ["prevent"])
          }, [
            w.value ? (l(), n("p", rl, r(w.value), 1)) : f("", !0),
            e("fieldset", {
              class: "ac-form",
              disabled: R.value
            }, [
              e("label", dl, [
                o[20] || (o[20] = e("span", null, "Title", -1)),
                O(e("input", {
                  "onUpdate:modelValue": o[1] || (o[1] = (t) => v.value.title = t),
                  "aria-label": "Profile title",
                  class: "kx-focus-halo",
                  required: "",
                  maxlength: "200"
                }, null, 512), [
                  [te, v.value.title]
                ])
              ]),
              e("label", vl, [
                o[21] || (o[21] = e("span", null, "Agent", -1)),
                O(e("select", {
                  "onUpdate:modelValue": o[2] || (o[2] = (t) => v.value.agent = t),
                  class: "kx-focus-halo",
                  onChange: Y
                }, [
                  (l(!0), n(G, null, Z(s(U).agents, (t) => (l(), n("option", {
                    key: t.id,
                    value: t.id
                  }, r(t.title), 9, pl))), 128))
                ], 544), [
                  [ae, v.value.agent]
                ])
              ]),
              e("label", kl, [
                o[23] || (o[23] = e("span", null, "Account", -1)),
                O(e("select", {
                  "onUpdate:modelValue": o[3] || (o[3] = (t) => v.value.account_id = t),
                  class: "kx-focus-halo"
                }, [
                  o[22] || (o[22] = e("option", { value: "" }, "Auto balance", -1)),
                  (l(!0), n(G, null, Z(_.value.filter((t) => t.agent === v.value?.agent), (t) => (l(), n("option", {
                    key: t.id,
                    value: t.id
                  }, r(t.label), 9, fl))), 128))
                ], 512), [
                  [ae, v.value.account_id]
                ])
              ]),
              v.value.account_id ? f("", !0) : (l(), n("label", ml, [
                o[24] || (o[24] = e("span", null, "Account pool (empty uses all usable accounts)", -1)),
                O(e("select", {
                  "onUpdate:modelValue": o[4] || (o[4] = (t) => v.value.account_pool = t),
                  multiple: "",
                  class: "kx-focus-halo"
                }, [
                  (l(!0), n(G, null, Z(_.value.filter((t) => t.agent === v.value?.agent), (t) => (l(), n("option", {
                    key: t.id,
                    value: t.id
                  }, r(t.label), 9, yl))), 128))
                ], 512), [
                  [ae, v.value.account_pool]
                ])
              ])),
              e("label", gl, [
                o[26] || (o[26] = e("span", null, "Image", -1)),
                O(e("select", {
                  "onUpdate:modelValue": o[5] || (o[5] = (t) => v.value.image_id = t),
                  required: "",
                  class: "kx-focus-halo"
                }, [
                  o[25] || (o[25] = e("option", { value: "" }, "Choose an image", -1)),
                  (l(!0), n(G, null, Z(V.value.filter((t) => t.agents.includes(v.value?.agent ?? "")), (t) => (l(), n("option", {
                    key: t.id,
                    value: t.id
                  }, r(t.label), 9, bl))), 128))
                ], 512), [
                  [ae, v.value.image_id]
                ])
              ]),
              e("label", _l, [
                o[28] || (o[28] = e("span", null, "Workspace", -1)),
                O(e("select", {
                  "onUpdate:modelValue": o[6] || (o[6] = (t) => v.value.workspace_id = t),
                  class: "kx-focus-halo"
                }, [
                  o[27] || (o[27] = e("option", { value: "" }, "Scratch directory", -1)),
                  (l(!0), n(G, null, Z(L.value, (t) => (l(), n("option", {
                    key: t.id,
                    value: t.id
                  }, r(t.name), 9, hl))), 128))
                ], 512), [
                  [ae, v.value.workspace_id]
                ])
              ]),
              y.value?.endpoints.length ? (l(), n(G, { key: 1 }, [
                e("label", $l, [
                  o[29] || (o[29] = e("span", null, "Endpoint protocol", -1)),
                  O(e("select", {
                    "onUpdate:modelValue": o[7] || (o[7] = (t) => X.value = t),
                    class: "kx-focus-halo"
                  }, [
                    (l(!0), n(G, null, Z(y.value.endpoints, (t) => (l(), n("option", {
                      key: t,
                      value: t
                    }, r(t), 9, xl))), 128))
                  ], 512), [
                    [ae, X.value]
                  ])
                ]),
                e("label", wl, [
                  o[30] || (o[30] = e("span", null, "Endpoint URL", -1)),
                  O(e("input", {
                    "onUpdate:modelValue": o[8] || (o[8] = (t) => S.value = t),
                    class: "kx-focus-halo",
                    placeholder: "Use account endpoint",
                    maxlength: "512"
                  }, null, 512), [
                    [te, S.value]
                  ])
                ]),
                e("label", Cl, [
                  o[31] || (o[31] = e("span", null, "Endpoint model", -1)),
                  O(e("input", {
                    "onUpdate:modelValue": o[9] || (o[9] = (t) => m.value = t),
                    class: "kx-focus-halo",
                    maxlength: "200"
                  }, null, 512), [
                    [te, m.value]
                  ])
                ])
              ], 64)) : f("", !0),
              e("label", Ul, [
                o[32] || (o[32] = e("span", null, "Repository URL", -1)),
                O(e("input", {
                  "onUpdate:modelValue": o[10] || (o[10] = (t) => v.value.repo_url = t),
                  class: "kx-focus-halo",
                  maxlength: "2000"
                }, null, 512), [
                  [te, v.value.repo_url]
                ])
              ]),
              e("label", Vl, [
                o[33] || (o[33] = e("span", null, "Repository ref", -1)),
                O(e("input", {
                  "onUpdate:modelValue": o[11] || (o[11] = (t) => v.value.repo_ref = t),
                  class: "kx-focus-halo",
                  maxlength: "200"
                }, null, 512), [
                  [te, v.value.repo_ref]
                ])
              ]),
              e("label", Rl, [
                o[34] || (o[34] = e("span", null, "Run timeout", -1)),
                O(e("input", {
                  "onUpdate:modelValue": o[12] || (o[12] = (t) => v.value.run_timeout = t),
                  class: "kx-focus-halo",
                  placeholder: "Use configured timeout",
                  maxlength: "64"
                }, null, 512), [
                  [te, v.value.run_timeout]
                ])
              ]),
              y.value?.unattended ? (l(), n("label", Il, [
                e("input", {
                  checked: v.value.unattended !== !1,
                  onChange: o[13] || (o[13] = (t) => v.value.unattended = t.target.checked),
                  type: "checkbox",
                  class: "kx-focus-outline"
                }, null, 40, Ll),
                o[35] || (o[35] = D("Unattended · skip permission prompts when the image allows it", -1))
              ])) : f("", !0),
              x(Me, {
                modelValue: v.value.tools,
                "onUpdate:modelValue": o[14] || (o[14] = (t) => v.value.tools = t),
                agent: v.value.agent,
                onInvalid: o[15] || (o[15] = (t) => J.value = t)
              }, null, 8, ["modelValue", "agent"]),
              y.value ? (l(), le(We, {
                key: y.value.id,
                modelValue: v.value.options,
                "onUpdate:modelValue": o[16] || (o[16] = (t) => v.value.options = t),
                options: y.value.options,
                defaults: v.value.unattended !== !1 ? y.value.unattended : {},
                onInvalid: o[17] || (o[17] = (t) => $.value = t)
              }, null, 8, ["modelValue", "options", "defaults"])) : f("", !0),
              e("footer", Tl, [
                e("button", {
                  type: "button",
                  class: "ac-btn kx-focus-halo",
                  onClick: o[18] || (o[18] = (t) => v.value = null)
                }, "Cancel"),
                e("button", {
                  type: "submit",
                  class: "ac-btn primary kx-focus-halo",
                  disabled: R.value || !!$.value || J.value
                }, "Save", 8, Al)
              ])
            ], 8, cl)
          ], 32)
        ]),
        _: 1
      }, 8, ["title", "busy"])) : f("", !0)
    ], 8, za));
  }
}), El = { class: "ac" }, Sl = {
  key: 1,
  class: "ac-bar"
}, Pl = {
  class: "ac-tabs",
  "aria-label": "Autocode views"
}, Nl = ["aria-pressed", "onClick"], Ol = ["href"], Dl = {
  key: 2,
  class: "kx-err"
}, Ml = {
  key: 3,
  class: "kx-loading"
}, Wl = {
  key: 0,
  class: "kx-empty"
}, Jl = /* @__PURE__ */ pe({
  __name: "autocode",
  setup(I) {
    const q = Je(), M = Be(), i = d(null);
    me(() => q.value?.route, () => {
      i.value = null;
    });
    const C = j(() => i.value ?? q.value?.route ?? ""), Q = j(() => {
      const S = /^\/?runs\/([^/]+)\/?$/.exec(C.value);
      try {
        return S ? decodeURIComponent(S[1]) : "";
      } catch {
        return "";
      }
    }), U = j(() => !!C.value && C.value !== "/" && !Q.value);
    function b(S) {
      _.value = "tasks", i.value = S, M("navigate", { path: S });
    }
    const E = [
      { id: "tasks", label: "Tasks", icon: "tabler:player-play" },
      { id: "profiles", label: "Profiles", icon: "tabler:robot" },
      { id: "accounts", label: "Accounts", icon: "tabler:key" }
    ], _ = d("tasks"), { catalog: V, error: L, load: W } = Ke(), w = d(""), h = d(0), R = d(null), $ = d(null), J = d(null), T = d("");
    async function v(S) {
      S && (T.value = S), _.value = "accounts", w.value = "", await Re(), J.value?.open();
    }
    function X() {
      _.value === "tasks" ? R.value?.open() : _.value === "profiles" ? $.value?.open() : J.value?.open();
    }
    return (S, m) => (l(), n("div", El, [
      !Q.value && !U.value ? (l(), le(vt, {
        key: 0,
        title: "Autocode",
        subtitle: "Run coding agents with your accounts and workspaces.",
        count: `${h.value} ${_.value === "tasks" ? "task" : _.value === "profiles" ? "profile" : "account"}${h.value === 1 ? "" : "s"}`,
        action: _.value === "tasks" ? "New task" : _.value === "profiles" ? "Create profile" : "Add account",
        query: w.value,
        "onUpdate:query": m[0] || (m[0] = (y) => w.value = y),
        placeholder: _.value === "tasks" ? "Search tasks…" : _.value === "profiles" ? "Search profiles…" : "Search accounts…",
        onCreate: X
      }, null, 8, ["count", "action", "query", "placeholder"])) : f("", !0),
      !Q.value && !U.value ? (l(), n("div", Sl, [
        e("nav", Pl, [
          (l(), n(G, null, Z(E, (y) => e("button", {
            key: y.id,
            type: "button",
            class: ce(["ac-tab kx-focus-outline", { active: _.value === y.id }]),
            "aria-pressed": _.value === y.id,
            onClick: (ee) => {
              _.value !== y.id && (_.value = y.id, w.value = "", h.value = 0);
            }
          }, [
            x(s(P), {
              icon: y.icon
            }, null, 8, ["icon"]),
            D(" " + r(y.label), 1)
          ], 10, Nl)), 64))
        ]),
        s(V)?.settings_path && (s(V).can_images || s(V).can_workspaces || s(V).can_prune) ? (l(), n("a", {
          key: 0,
          class: "ac-link kx-focus-outline",
          href: s(V).settings_path,
          onClick: m[1] || (m[1] = Ie((y) => s(we).navigate(s(V).settings_path), ["prevent"]))
        }, "Images, workspaces and Docker", 8, Ol)) : f("", !0)
      ])) : f("", !0),
      s(L) && !s(V) ? (l(), n("p", Dl, [
        D(r(s(L)) + " ", 1),
        e("button", {
          class: "ac-link kx-focus-outline",
          type: "button",
          onClick: m[2] || (m[2] = //@ts-ignore
          (...y) => s(W) && s(W)(...y))
        }, "Retry")
      ])) : s(V) ? (l(), n("main", {
        key: 4,
        class: ce(["ac-body", { "ac-detail-page": Q.value || U.value }])
      }, [
        U.value ? (l(), n("div", Wl, [
          m[11] || (m[11] = e("h1", null, "Run not found", -1)),
          e("button", {
            type: "button",
            class: "ac-btn kx-focus-halo",
            onClick: m[3] || (m[3] = (y) => b(""))
          }, "Back to tasks")
        ])) : Q.value || _.value === "tasks" ? (l(), le(Fa, {
          key: 1,
          ref_key: "tasks",
          ref: R,
          query: w.value,
          "run-id": Q.value,
          onOpen: m[4] || (m[4] = (y) => b("runs/" + encodeURIComponent(y))),
          onClose: m[5] || (m[5] = (y) => b("")),
          onCount: m[6] || (m[6] = (y) => h.value = y),
          onAgentChanged: m[7] || (m[7] = (y) => T.value = y),
          onGoto: v
        }, null, 8, ["query", "run-id"])) : _.value === "profiles" ? (l(), le(ql, {
          key: 2,
          ref_key: "profiles",
          ref: $,
          query: w.value,
          onCount: m[8] || (m[8] = (y) => h.value = y)
        }, null, 8, ["query"])) : (l(), le(Qe, {
          key: 3,
          ref_key: "accounts",
          ref: J,
          query: w.value,
          "selected-agent": T.value,
          onCount: m[9] || (m[9] = (y) => h.value = y)
        }, null, 8, ["query", "selected-agent"]))
      ], 2)) : (l(), n("div", Ml, [
        x(s(P), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        m[10] || (m[10] = D(" Loading…", -1))
      ]))
    ]));
  }
}), Ql = {
  rootComponent: Jl,
  plugins: [He]
};
export {
  Ql as mountConfig
};
