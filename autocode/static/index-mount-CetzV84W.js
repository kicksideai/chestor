import { b as xe, u as Je, a as Be, P as He } from "./wc-runtime-CvWl7e3g.js";
import { defineComponent as pe, openBlock as l, createElementBlock as s, createElementVNode as e, createVNode as x, unref as u, toDisplayString as r, createCommentVNode as k, renderSlot as je, createBlock as le, withCtx as ve, ref as d, computed as j, onMounted as Ve, watch as me, withDirectives as O, vModelText as te, Fragment as G, renderList as Z, vModelSelect as ae, createTextVNode as D, isRef as fe, vModelCheckbox as Ge, onUnmounted as he, normalizeClass as se, nextTick as Re, withModifiers as Ie } from "vue";
import { Icon as P } from "@iconify/vue";
import { host as we, config as Fe } from "@wippy-fe/proxy";
import { s as $e, u as ye, j as ze, a as Le, f as Ke, e as Qe } from "./accounts.vue_vue_type_script_setup_true_lang-DGcQv-Ug.js";
import { a as K, e as ne, _ as Te, f as Xe, g as Ce, d as Ae, l as qe, b as Ee, h as Se, i as Pe, t as Ye, s as Ue, A as Ze, c as Ne, u as Oe, r as De } from "./Disclosure.vue_vue_type_script_setup_true_lang-BAQ2xYYP.js";
import { d as et, e as tt, u as at, _ as Me, a as We } from "./trait-tools.vue_vue_type_script_setup_true_lang-BUfb4_gr.js";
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
    return (q, M) => (l(), s("header", lt, [
      e("div", ot, [
        x(u(P), {
          icon: I.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      e("div", st, [
        e("h1", nt, r(I.title), 1),
        e("p", ut, r(I.subtitle), 1)
      ]),
      e("div", it, [
        I.count ? (l(), s("span", rt, r(I.count), 1)) : k("", !0),
        I.placeholder ? (l(), s("div", ct, [
          x(u(P), {
            icon: "tabler:search",
            "aria-hidden": "true"
          }),
          e("input", {
            type: "search",
            value: I.query,
            class: "kx-search-input kx-focus-halo",
            placeholder: I.placeholder,
            "aria-label": I.placeholder,
            onInput: M[0] || (M[0] = (n) => q.$emit("update:query", n.target.value))
          }, null, 40, dt),
          I.query ? (l(), s("button", {
            key: 0,
            type: "button",
            class: "kx-search-clear kx-focus-outline",
            "aria-label": "Clear search",
            onClick: M[1] || (M[1] = (n) => q.$emit("update:query", ""))
          }, [
            x(u(P), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ])) : k("", !0)
        ])) : k("", !0),
        je(q.$slots, "actions"),
        I.action ? (l(), le(u($e), {
          key: 2,
          label: I.action,
          onClick: M[2] || (M[2] = (n) => q.$emit("create"))
        }, {
          icon: ve(() => [
            x(u(P), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["label"])) : k("", !0)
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
    const M = I, n = q, C = ye(), Q = d(null), U = d([]), b = d(""), E = d({}), _ = j(() => U.value.find((g) => g.id === b.value));
    Ve(async () => {
      try {
        U.value = await K.profiles();
      } catch (g) {
        re.value = ne(g, "Could not load profiles.");
      }
    });
    function V() {
      E.value = {};
    }
    function L(g) {
      b.value ? E.value = { ...E.value, ...g } : w.value = { ...w.value, ...g };
    }
    function J() {
      const g = C.value.settings_path;
      g && Q.value?.dispatchEvent(new CustomEvent("navigate", { detail: { path: g }, bubbles: !0, composed: !0 }));
    }
    const w = d({ agent: et(C.value, M.accounts), account_id: "", image_id: "", workspace_id: "", repo_url: "" }), h = j(() => tt(b.value ? E.value : w.value, _.value)), { now: R, driver: $, agentAccounts: B, ready: T, agentImages: v, invalidOptions: X, optionValues: S, invalidImage: m, invalidAccount: y, invalidWorkspace: ee, selectAgent: z } = at(h, {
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
    const F = Y("account_id"), W = Y("image_id"), f = Y("workspace_id"), o = Y("repo_url"), t = Y("repo_ref"), c = j({ get: () => h.value.run_timeout ?? "", set: (g) => L({ run_timeout: g }) }), p = d(""), H = j({ get: () => S.value, set: (g) => L({ options: g }) }), ue = j({ get: () => h.value.unattended ?? !!$.value?.unattended, set: (g) => L({ unattended: g }) }), de = j({ get: () => h.value.tools, set: (g) => L({ tools: g }) }), ke = d(!1), ie = d(!1), re = d("");
    function ge(g) {
      return Xe(g, R.value) === "cooling" ? `${g.label} (cooling down${g.cooldown_until ? " until " + Ce(g.cooldown_until) : ""})` : g.label;
    }
    me(N, (g) => n("agentChanged", g), { immediate: !0 });
    let oe;
    me([b, N, F, W, f, o, t, c, p, H, ue, de], () => {
      oe = void 0;
    }, { deep: !0, flush: "sync" });
    async function be() {
      if (!(ie.value || ke.value)) {
        re.value = "", ie.value = !0, n("busy", !0);
        try {
          const g = {
            tools: de.value,
            agent: N.value,
            account_id: F.value,
            image_id: W.value,
            workspace_id: f.value,
            repo_url: o.value,
            repo_ref: t.value.trim() || void 0,
            timeout: c.value.trim() || void 0,
            prompt: p.value,
            options: h.value.options ?? {},
            unattended: ue.value
          }, { run_timeout: a, ...i } = E.value, A = b.value ? {
            profile_id: b.value,
            prompt: p.value,
            options: h.value.options ?? {},
            ...i,
            ...a !== void 0 ? { timeout: a } : {}
          } : g, ce = JSON.stringify(A);
          (!oe || oe.snapshot !== ce) && (oe = { snapshot: ce, key: crypto.randomUUID(), body: { ...A, options: JSON.parse(JSON.stringify(A.options)) } });
          const { run_id: _e } = await K.startRun({ ...oe.body, idempotency_key: oe.key });
          oe = void 0, p.value = "", n("started", _e);
        } catch (g) {
          re.value = ne(g, "Could not start the task.");
        } finally {
          ie.value = !1, n("busy", !1);
        }
      }
    }
    return (g, a) => (l(), s("fieldset", {
      ref_key: "root",
      ref: Q,
      class: "ac-form ac-new",
      disabled: ie.value
    }, [
      e("label", kt, [
        a[16] || (a[16] = e("span", null, "Prompt", -1)),
        O(e("textarea", {
          "onUpdate:modelValue": a[0] || (a[0] = (i) => p.value = i),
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
          "onUpdate:modelValue": a[1] || (a[1] = (i) => b.value = i),
          "aria-label": "Profile",
          class: "kx-focus-halo",
          onChange: V
        }, [
          a[17] || (a[17] = e("option", { value: "" }, "Custom task", -1)),
          (l(!0), s(G, null, Z(U.value, (i) => (l(), s("option", {
            key: i.id,
            value: i.id
          }, r(i.title), 9, mt))), 128))
        ], 544), [
          [ae, b.value]
        ])
      ]),
      e("div", yt, [
        a[19] || (a[19] = e("span", null, "Agent", -1)),
        x(ze, {
          modelValue: N.value,
          "onUpdate:modelValue": a[2] || (a[2] = (i) => N.value = i),
          agents: u(C).agents
        }, null, 8, ["modelValue", "agents"])
      ]),
      N.value && !u(B).length ? (l(), s("p", gt, [
        D(" No " + r(u($)?.title) + " accounts you can run on. ", 1),
        e("button", {
          class: "ac-link kx-focus-outline",
          type: "button",
          onClick: a[3] || (a[3] = (i) => n("goto", "accounts", N.value))
        }, "Add an account")
      ])) : k("", !0),
      u(v).length ? k("", !0) : (l(), s("p", bt, [
        D(" No usable image with " + r(u($)?.title ?? N.value) + ". " + r(u(C).can_images ? "Prepare an image in Autocode management." : "Ask an administrator to prepare and share an image.") + " ", 1),
        u(C).can_images && u(C).settings_path ? (l(), s("button", {
          key: 0,
          class: "ac-link kx-focus-outline",
          type: "button",
          onClick: J
        }, "Manage images")) : k("", !0)
      ])),
      e("div", _t, [
        e("label", ht, [
          a[20] || (a[20] = e("span", null, "Account", -1)),
          O(e("select", {
            "onUpdate:modelValue": a[4] || (a[4] = (i) => fe(F) ? F.value = i : null),
            class: "kx-focus-halo"
          }, [
            b.value && u(y) ? (l(), s("option", {
              key: 0,
              value: u(F)
            }, r(u(F)) + " (unavailable)", 9, $t)) : k("", !0),
            e("option", xt, "Auto (" + r(u(T).length) + " ready)", 1),
            (l(!0), s(G, null, Z(u(B), (i) => (l(), s("option", {
              key: i.id,
              value: i.id
            }, r(ge(i)), 9, wt))), 128))
          ], 512), [
            [ae, u(F)]
          ])
        ]),
        e("label", Ct, [
          a[21] || (a[21] = e("span", null, "Image", -1)),
          O(e("select", {
            "onUpdate:modelValue": a[5] || (a[5] = (i) => fe(W) ? W.value = i : null),
            class: "kx-focus-halo"
          }, [
            b.value && u(m) && u(W) ? (l(), s("option", {
              key: 0,
              value: u(W)
            }, r(u(W)) + " (unavailable)", 9, Ut)) : k("", !0),
            (l(!0), s(G, null, Z(u(v), (i) => (l(), s("option", {
              key: i.id,
              value: i.id
            }, r(i.label), 9, Vt))), 128))
          ], 512), [
            [ae, u(W)]
          ])
        ]),
        e("label", Rt, [
          a[23] || (a[23] = e("span", null, "Workspace", -1)),
          O(e("select", {
            "onUpdate:modelValue": a[6] || (a[6] = (i) => fe(f) ? f.value = i : null),
            class: "kx-focus-halo"
          }, [
            a[22] || (a[22] = e("option", { value: "" }, "Scratch directory", -1)),
            b.value && u(ee) ? (l(), s("option", {
              key: 0,
              value: u(f)
            }, r(u(f)) + " (unavailable)", 9, It)) : k("", !0),
            (l(!0), s(G, null, Z(I.workspaces, (i) => (l(), s("option", {
              key: i.id,
              value: i.id
            }, r(i.name) + r(i.writable ? "" : " (read-only)"), 9, Lt))), 128))
          ], 512), [
            [ae, u(f)]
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
                "onUpdate:modelValue": a[7] || (a[7] = (i) => fe(o) ? o.value = i : null),
                class: "ac-mono kx-focus-halo",
                placeholder: "Optional: https://github.com/org/repo.git"
              }, null, 512), [
                [te, u(o)]
              ])
            ]),
            e("label", qt, [
              a[25] || (a[25] = e("span", null, "Repository ref", -1)),
              O(e("input", {
                "onUpdate:modelValue": a[8] || (a[8] = (i) => fe(t) ? t.value = i : null),
                "aria-label": "Repository ref",
                class: "ac-mono kx-focus-halo",
                placeholder: "Default branch"
              }, null, 512), [
                [te, u(t)]
              ])
            ]),
            e("label", Et, [
              a[26] || (a[26] = e("span", null, "Run timeout", -1)),
              O(e("input", {
                "onUpdate:modelValue": a[9] || (a[9] = (i) => c.value = i),
                maxlength: "64",
                class: "ac-mono kx-focus-halo",
                placeholder: "Use configured timeout"
              }, null, 512), [
                [te, c.value]
              ])
            ]),
            u($)?.unattended ? (l(), s("label", St, [
              O(e("input", {
                "onUpdate:modelValue": a[10] || (a[10] = (i) => ue.value = i),
                type: "checkbox",
                class: "kx-focus-outline"
              }, null, 512), [
                [Ge, ue.value]
              ]),
              a[27] || (a[27] = D(" Unattended · skip permission prompts when the image allows it ", -1))
            ])) : k("", !0),
            x(Me, {
              modelValue: de.value,
              "onUpdate:modelValue": a[11] || (a[11] = (i) => de.value = i),
              agent: N.value,
              onInvalid: a[12] || (a[12] = (i) => ke.value = i)
            }, null, 8, ["modelValue", "agent"]),
            u($) ? (l(), le(We, {
              key: b.value + u($).id,
              modelValue: H.value,
              "onUpdate:modelValue": a[13] || (a[13] = (i) => H.value = i),
              options: u($).options,
              defaults: { ...ue.value ? u($).unattended : {}, ..._.value?.options },
              onInvalid: a[14] || (a[14] = (i) => X.value = i)
            }, null, 8, ["modelValue", "options", "defaults"])) : k("", !0)
          ])
        ]),
        _: 1
      }),
      re.value ? (l(), s("p", Pt, r(re.value), 1)) : k("", !0),
      e("footer", Nt, [
        e("button", {
          type: "button",
          class: "ac-btn kx-focus-halo",
          onClick: a[15] || (a[15] = (i) => n("cancel"))
        }, "Cancel"),
        e("button", {
          type: "button",
          class: "ac-btn primary kx-focus-halo",
          disabled: ie.value || ke.value || u(X) > 0 || !b.value && (!N.value || !(u(F) || u(T).length) || !u(W)) || !p.value.trim(),
          onClick: be
        }, [
          x(u(P), { icon: "tabler:player-play" }),
          D(" " + r(ie.value ? "Starting…" : "Start"), 1)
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
}, Bt = { class: "ac-detail-head" }, Ht = { class: "ac-card-head" }, jt = { class: "ac-detail-badges" }, Gt = ["disabled"], Ft = { class: "ac-detail-title" }, zt = {
  key: 0,
  class: "ac-muted ac-outcome-reason"
}, Kt = { class: "ac-run-meta ac-detail-meta" }, Qt = ["title"], Xt = { key: 0 }, Yt = { key: 1 }, Zt = { key: 2 }, ea = { key: 3 }, ta = { key: 4 }, aa = { key: 5 }, la = { class: "ac-pre" }, oa = {
  key: 0,
  class: "ac-muted"
}, sa = {
  key: 0,
  class: "ac-detail-section",
  "aria-label": "Usage by model"
}, na = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, ua = {
  class: "ac-detail-section",
  "aria-labelledby": "ac-prompt-heading"
}, ia = { class: "ac-section-head" }, ra = ["aria-expanded"], ca = {
  key: 2,
  class: "ac-detail-section ac-result",
  "aria-labelledby": "ac-result-heading"
}, da = { class: "ac-section-head" }, va = { id: "ac-result-heading" }, pa = { class: "ac-row-actions" }, ka = ["aria-expanded"], fa = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, ma = ["role"], ya = { key: 0 }, ga = {
  class: "ac-detail-section",
  "aria-labelledby": "ac-log-heading"
}, ba = { class: "ac-section-head" }, _a = { class: "ac-muted" }, ha = ["disabled"], $a = ["disabled"], xa = {
  class: "ac-stream",
  tabindex: "0",
  "aria-label": "Task log"
}, wa = { class: "ac-event-kind" }, Ca = { class: "ac-event-text" }, Ua = {
  key: 0,
  class: "ac-muted ac-pulse"
}, Va = {
  key: 1,
  class: "ac-muted"
}, Ra = 500, Ia = /* @__PURE__ */ pe({
  __name: "run-detail",
  props: {
    runId: {},
    accounts: {},
    images: {},
    workspaces: {}
  },
  setup(I) {
    const q = I, M = ye(), n = d(null), C = d([]), Q = d(0), U = d(!1), b = d(!1);
    let E;
    const _ = d(!1), V = d(""), L = d(!1), J = d(null), w = d(!1), h = d("");
    let R = null;
    const $ = d(!1), B = d(!1), T = d(!1), v = d(""), X = Ae(), S = j(() => (n.value?.prompt.length ?? 0) > 500 || (n.value?.prompt.split(`
`).length ?? 0) > 5), m = j(() => (n.value?.result.length ?? 0) > 1800 || (n.value?.result.split(`
`).length ?? 0) > 10), y = j(() => {
      const a = n.value?.error_native?.details?.code;
      return typeof a == "string" ? a : "";
    }), ee = j(() => n.value?.status === "queued" && y.value === "autocode.docker_unavailable");
    let z = !0, N = !0, Y, F;
    const W = (a) => a.status === "queued" || a.status === "running";
    function f() {
      R && (N = R.scrollHeight - R.scrollTop - R.clientHeight < 40);
    }
    Ve(() => {
      R = J.value?.closest(".ac") ?? null, R?.addEventListener("scroll", f, { passive: !0 });
    }), he(() => {
      R?.removeEventListener("scroll", f), R = null;
    });
    const o = Ue(async () => {
      try {
        const a = E ?? (n.value ? void 0 : 0);
        E = void 0;
        let i = await K.run(q.runId, a === void 0 ? Q.value : void 0, a);
        if (!z) return;
        if (a === void 0 && (i.more || _.value && i.events.length)) {
          if (i = await K.run(q.runId, void 0, 0), !z) return;
          C.value = i.events, U.value = i.more, _.value = !1;
        } else if (a !== void 0)
          C.value = i.events, U.value = i.more, _.value = a !== 0;
        else if (i.events.length) {
          const A = Math.max(0, C.value.length + i.events.length - Ra);
          A && C.value.splice(0, A), C.value.push(...i.events), U.value = U.value || A > 0;
        }
        L.value = !1, n.value = i.run, _.value || (Q.value = i.next_seq), await Re(), z && N && R && R.scrollTo({ top: R.scrollHeight }), V.value = "";
      } catch (a) {
        if (!z) return;
        L.value = a instanceof Ze && a.code === "autocode.run_not_found", L.value && (n.value = null, C.value = []), V.value = L.value ? "" : ne(a, "Could not load the task.");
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
        if (!n.value || !await we.confirm({
          header: "Cancel task",
          message: `Cancel "${n.value.prompt.split(`
`)[0]}" (${n.value.id})? Execution will stop; task history will remain.`,
          icon: "tabler:player-stop",
          acceptLabel: "Cancel task",
          rejectLabel: "Keep task",
          acceptClass: "p-button-danger"
        })) return;
        await K.cancelRun(q.runId), await o();
      } catch (a) {
        V.value = ne(a, "Could not cancel the task.");
      }
    }
    async function ue(a) {
      try {
        await navigator.clipboard.writeText(a);
      } catch {
        const i = document.createElement("textarea"), A = J.value?.getRootNode(), ce = A instanceof ShadowRoot || A instanceof Document ? A.activeElement : null, _e = ce instanceof HTMLElement ? ce : null;
        i.value = a, i.readOnly = !0, i.style.cssText = "position:fixed;opacity:0;pointer-events:none;", J.value?.append(i);
        try {
          if (i.select(), !document.execCommand("copy")) throw new Error("Copy failed");
        } finally {
          i.remove(), _e?.focus({ preventScroll: !0 });
        }
      }
    }
    async function de() {
      try {
        await ue(n.value?.result ?? ""), T.value = !0, v.value = "", clearTimeout(F), F = setTimeout(() => {
          T.value = !1;
        }, 2e3);
      } catch {
        v.value = "Could not copy. Select the result text to copy it.";
      }
    }
    async function ke() {
      try {
        const a = new URL(Fe.env.APP_API_URL || "/", window.location.href);
        await ue(new URL(`/autocode/runs/${encodeURIComponent(q.runId)}`, a).href), w.value = !0, h.value = "", clearTimeout(Y), Y = setTimeout(() => {
          w.value = !1;
        }, 2e3);
      } catch {
        h.value = "Could not copy the link. Try again.";
      }
    }
    function ie() {
      B.value = !B.value;
    }
    function re(a) {
      return typeof a.options?.model == "string" ? a.options.model : "";
    }
    function ge(a) {
      return q.accounts.find((i) => i.id === a)?.label ?? "Unlisted account";
    }
    function oe(a) {
      return q.workspaces.find((i) => i.id === a)?.name ?? "Unlisted workspace";
    }
    function be(a) {
      return q.images.find((i) => i.id === a)?.label ?? "Unlisted image";
    }
    function g(a) {
      const i = [];
      return a.input_tokens !== void 0 && i.push(`${a.input_tokens} input`), a.output_tokens !== void 0 && i.push(`${a.output_tokens} output`), a.cached_tokens !== void 0 && i.push(`${a.cached_tokens} cached`), a.cache_write_tokens !== void 0 && i.push(`${a.cache_write_tokens} cache write`), a.reasoning_tokens !== void 0 && i.push(`${a.reasoning_tokens} reasoning`), a.cost_decimal !== void 0 && a.currency ? i.push(`${a.cost_decimal} ${a.currency}`) : a.cost_usd !== void 0 && i.push(`$${a.cost_usd}`), i.join(" · ");
    }
    return (a, i) => (l(), s("section", {
      ref_key: "detail",
      ref: J,
      class: "ac-form ac-detail"
    }, [
      L.value ? (l(), s("div", Mt, [...i[2] || (i[2] = [
        e("h1", null, "Run not found", -1),
        e("p", null, "This run does not exist or you do not have access to it.", -1)
      ])])) : k("", !0),
      V.value ? (l(), s("p", Wt, [
        D(r(V.value) + " ", 1),
        e("button", {
          type: "button",
          class: "ac-link kx-focus-outline",
          onClick: i[0] || (i[0] = //@ts-ignore
          (...A) => u(o) && u(o)(...A))
        }, "Retry")
      ])) : k("", !0),
      !n.value && !V.value && !L.value ? (l(), s("div", Jt, [
        x(u(P), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        i[3] || (i[3] = D(" Loading the task…", -1))
      ])) : n.value ? (l(), s(G, { key: 3 }, [
        e("header", Bt, [
          e("div", Ht, [
            e("div", jt, [
              e("span", {
                class: se(["kx-tag-sm ac-tone", n.value.status])
              }, r(n.value.status), 3),
              n.value.options.report_outcome === !0 && !W(n.value) ? (l(), s("span", {
                key: 0,
                class: se(["kx-tag-sm ac-tone", n.value.outcome])
              }, r(n.value.outcome ?? "no verdict"), 3)) : k("", !0)
            ]),
            e("button", {
              type: "button",
              class: "ac-btn kx-focus-halo",
              "aria-live": "polite",
              onClick: ke
            }, [
              x(u(P), {
                icon: w.value ? "tabler:check" : "tabler:link"
              }, null, 8, ["icon"]),
              D(r(w.value ? "Link copied" : "Copy link"), 1)
            ]),
            W(n.value) ? (l(), s("button", {
              key: 0,
              type: "button",
              class: "ac-btn danger kx-focus-halo",
              disabled: n.value.cancel_requested,
              onClick: H
            }, [
              x(u(P), { icon: "tabler:player-stop" }),
              D(" " + r(n.value.cancel_requested ? "Cancelling…" : "Cancel"), 1)
            ], 8, Gt)) : k("", !0)
          ]),
          e("h1", Ft, r(n.value.prompt.split(`
`)[0]), 1),
          n.value.outcome_reason ? (l(), s("p", zt, r(n.value.outcome_reason), 1)) : k("", !0),
          e("div", Kt, [
            e("span", null, [
              x(u(P), {
                icon: u(Ee)(n.value.agent, u(M).agents)
              }, null, 8, ["icon"]),
              D(r(u(M).agents.find((A) => A.id === n.value?.agent)?.title ?? n.value.agent), 1)
            ]),
            e("span", null, r(ge(n.value.account_id)), 1),
            e("span", null, r(be(n.value.image_id)), 1),
            e("span", {
              title: u(Ce)(n.value.started_at || n.value.created_at)
            }, r(n.value.started_at ? "Started" : "Queued") + " " + r(u(Se)(n.value.started_at || n.value.created_at, u(X))), 9, Qt),
            n.value.started_at ? (l(), s("span", Xt, r(u(Pe)(n.value, u(X))) + " " + r(W(n.value) ? "elapsed" : "duration"), 1)) : k("", !0),
            n.value.timeout_ms ? (l(), s("span", Yt, r(u(Ye)(n.value.timeout_ms)), 1)) : k("", !0),
            e("span", null, r(n.value.unattended ? "Unattended" : "Attended"), 1),
            n.value.workflow ? (l(), s("span", Zt, "Workflow")) : k("", !0),
            n.value.workspace_id ? (l(), s("span", ea, r(oe(n.value.workspace_id)), 1)) : k("", !0),
            re(n.value) ? (l(), s("span", ta, r(re(n.value)), 1)) : k("", !0),
            g(n.value.usage) ? (l(), s("span", aa, r(g(n.value.usage)), 1)) : k("", !0)
          ])
        ]),
        x(Te, {
          class: "ac-detail-section",
          label: "Effective options"
        }, {
          default: ve(() => [
            e("pre", la, r(JSON.stringify(n.value.options, null, 2)), 1),
            n.value.endpoint ? (l(), s("p", oa, r(n.value.endpoint.protocol) + " · " + r(n.value.endpoint.base_url) + " · " + r(n.value.endpoint.model), 1)) : k("", !0)
          ]),
          _: 1
        }),
        n.value.usage.models ? (l(), s("section", sa, [
          i[4] || (i[4] = e("h3", null, "Usage by model", -1)),
          (l(!0), s(G, null, Z(n.value.usage.models, (A, ce) => (l(), s("p", {
            key: ce,
            class: "ac-muted"
          }, r(ce) + " · " + r(g(A)), 1))), 128))
        ])) : k("", !0),
        h.value ? (l(), s("p", na, r(h.value), 1)) : k("", !0),
        e("section", ua, [
          e("div", ia, [
            i[5] || (i[5] = e("h3", { id: "ac-prompt-heading" }, "Prompt", -1)),
            S.value ? (l(), s("button", {
              key: 0,
              type: "button",
              class: "ac-link kx-focus-outline",
              "aria-expanded": $.value,
              "aria-controls": "ac-prompt-text",
              onClick: i[1] || (i[1] = (A) => $.value = !$.value)
            }, r($.value ? "Collapse prompt" : "Expand prompt"), 9, ra)) : k("", !0)
          ]),
          e("pre", {
            id: "ac-prompt-text",
            class: se(["ac-pre ac-prompt", { expanded: $.value || !S.value }])
          }, [
            e("span", null, r(n.value.prompt), 1)
          ], 2)
        ]),
        n.value.result ? (l(), s("section", ca, [
          e("div", da, [
            e("h3", va, r(n.value.status === "succeeded" ? "Result" : "Partial result"), 1),
            e("div", pa, [
              m.value ? (l(), s("button", {
                key: 0,
                type: "button",
                class: "ac-link kx-focus-outline",
                "aria-expanded": B.value,
                "aria-controls": "ac-result-text",
                onClick: ie
              }, r(B.value ? "Collapse result" : "Expand result"), 9, ka)) : k("", !0),
              e("button", {
                type: "button",
                class: "ac-btn kx-focus-halo",
                onClick: de
              }, [
                x(u(P), {
                  icon: T.value ? "tabler:check" : "tabler:copy"
                }, null, 8, ["icon"]),
                D(r(T.value ? "Copied" : "Copy"), 1)
              ])
            ])
          ]),
          v.value ? (l(), s("p", fa, r(v.value), 1)) : k("", !0),
          e("pre", {
            id: "ac-result-text",
            class: se(["ac-pre ac-result-text", { expanded: B.value }]),
            tabindex: "0",
            "aria-label": "Result"
          }, r(n.value.result), 3)
        ])) : k("", !0),
        n.value.error ? (l(), s("p", {
          key: 3,
          class: se({ "kx-err": !ee.value }),
          role: ee.value ? "status" : "alert"
        }, [
          D(r(n.value.error) + " ", 1),
          y.value ? (l(), s("small", ya, [
            e("code", null, r(y.value), 1)
          ])) : k("", !0)
        ], 10, ma)) : k("", !0),
        e("section", ga, [
          e("div", ba, [
            i[6] || (i[6] = e("h3", { id: "ac-log-heading" }, "Log", -1)),
            e("span", _a, r(C.value.length) + " events", 1)
          ]),
          U.value ? (l(), s("button", {
            key: 0,
            type: "button",
            class: "ac-link kx-focus-outline",
            disabled: b.value,
            onClick: t
          }, r(b.value ? "Loading…" : "Load earlier"), 9, ha)) : k("", !0),
          _.value ? (l(), s("button", {
            key: 1,
            type: "button",
            class: "ac-link kx-focus-outline",
            disabled: b.value,
            onClick: c
          }, "Latest", 8, $a)) : k("", !0),
          e("div", xa, [
            (l(!0), s(G, null, Z(C.value, (A) => (l(), s("div", {
              key: A.seq,
              class: se(["ac-event", A.kind])
            }, [
              e("span", wa, r(A.kind), 1),
              e("pre", Ca, r(A.text), 1)
            ], 2))), 128)),
            W(n.value) && !ee.value ? (l(), s("div", Ua, r(n.value.status === "queued" ? "Waiting to start…" : "Working…"), 1)) : !W(n.value) && !C.value.length ? (l(), s("div", Va, "No log events.")) : k("", !0)
          ])
        ])
      ], 64)) : k("", !0)
    ], 512));
  }
}), La = {
  key: 0,
  "aria-label": "Task details"
}, Ta = { class: "ac-detail-back" }, Aa = {
  key: 1,
  class: "kx-loading"
}, qa = { key: 2 }, Ea = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, Sa = {
  key: 1,
  class: "kx-empty"
}, Pa = { class: "kx-empty-ico" }, Na = { class: "kx-empty-sub" }, Oa = {
  key: 2,
  class: "kx-empty"
}, Da = {
  key: 3,
  class: "ac-run-list"
}, Ma = ["onClick"], Wa = { class: "ac-run-copy" }, Ja = { class: "ac-run-title-row" }, Ba = { class: "ac-run-title" }, Ha = {
  key: 0,
  class: "kx-tag-sm ac-tone"
}, ja = { class: "ac-run-meta" }, Ga = ["title"], Fa = { key: 0 }, za = {
  key: 4,
  class: "ac-load-more"
}, Ka = /* @__PURE__ */ pe({
  __name: "tasks",
  props: {
    query: {},
    runId: {}
  },
  emits: ["goto", "agentChanged", "count", "open", "close"],
  setup(I, { expose: q, emit: M }) {
    const n = Ne(), C = d([]), Q = I, U = M, b = ye(), E = d(!1), _ = d(!1);
    q({ open: () => {
      E.value = !0;
    } });
    const V = d([]), L = d([]), J = d([]), w = d([]), h = d(), R = d(!1), $ = d(""), B = Ae(), T = d(!1);
    let v = 0, X = 1;
    async function S() {
      const t = [];
      let c;
      for (let p = 0; p < X; p++) {
        const H = await K.runs(c);
        if (!n() || (t.push(...H.runs), c = H.next_cursor, !c)) break;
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
          n,
          ([t, c, p, H]) => {
            V.value = t, L.value = c, w.value = p.runs, h.value = p.next_cursor, J.value = H.workspaces, R.value = !0, $.value = "";
          },
          () => {
            m();
          }
        );
      } catch (t) {
        n() && ($.value = ne(t, "Could not load tasks."));
      } finally {
        n() && (T.value = !1);
      }
    }, n), y = qe.runs(() => {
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
          if (!n() || v !== t) return;
          const p = new Set(w.value.map((H) => H.id));
          w.value.push(...c.runs.filter((H) => !p.has(H.id))), h.value = c.next_cursor, X++;
        } catch (t) {
          n() && ($.value = ne(t, "Could not load more tasks."));
        } finally {
          n() && (ee.value = !1);
        }
      }
    }
    function N(t) {
      E.value = !1, U("open", t);
    }
    const Y = j(() => V.value.some((t) => t.usable && t.enabled)), F = j(() => w.value.filter((t) => [t.prompt_summary, t.status, t.agent, W(t.agent), o(t.account_id)].join(" ").toLowerCase().includes(Q.query.trim().toLowerCase())));
    me(() => w.value.length, (t) => U("count", t));
    function W(t) {
      return b.value.agents.find((c) => c.id === t)?.title ?? t;
    }
    function f(t) {
      return L.value.find((c) => c.id === t)?.label ?? "Unlisted image";
    }
    function o(t) {
      return V.value.find((c) => c.id === t)?.label ?? "Unlisted account";
    }
    return (t, c) => I.runId ? (l(), s("section", La, [
      e("div", Ta, [
        e("button", {
          type: "button",
          class: "ac-btn kx-focus-halo",
          onClick: c[0] || (c[0] = (p) => U("close"))
        }, [
          x(u(P), { icon: "tabler:arrow-left" }),
          c[9] || (c[9] = D(" Back to tasks", -1))
        ])
      ]),
      (l(), le(Ia, {
        key: I.runId,
        "run-id": I.runId,
        accounts: V.value,
        images: L.value,
        workspaces: J.value
      }, null, 8, ["run-id", "accounts", "images", "workspaces"]))
    ])) : R.value ? (l(), s("div", qa, [
      $.value ? (l(), s("p", Ea, [
        D(r($.value) + " ", 1),
        e("button", {
          class: "ac-link kx-focus-outline",
          type: "button",
          onClick: c[2] || (c[2] = //@ts-ignore
          (...p) => u(m) && u(m)(...p))
        }, "Retry")
      ])) : k("", !0),
      w.value.length ? F.value.length ? k("", !0) : (l(), s("div", Oa, [...c[12] || (c[12] = [
        e("div", { class: "kx-empty-title" }, "No matches", -1),
        e("div", { class: "kx-empty-sub" }, "Try another task, agent or account.", -1)
      ])])) : (l(), s("div", Sa, [
        e("div", Pa, [
          x(u(P), { icon: "tabler:terminal-2" })
        ]),
        c[11] || (c[11] = e("div", { class: "kx-empty-title" }, "No tasks yet", -1)),
        e("div", Na, r(Y.value ? "Give a coding agent a task and follow its progress here." : "Add an account to give your coding agent a place to start."), 1),
        x(u($e), {
          label: Y.value ? "New task" : "Add account",
          onClick: c[3] || (c[3] = (p) => Y.value ? E.value = !0 : U("goto"))
        }, {
          icon: ve(() => [
            x(u(P), { icon: "tabler:plus" })
          ]),
          _: 1
        }, 8, ["label"])
      ])),
      F.value.length ? (l(), s("ul", Da, [
        (l(!0), s(G, null, Z(F.value, (p) => (l(), s("li", {
          key: p.id,
          class: "ac-run"
        }, [
          e("button", {
            type: "button",
            class: "ac-run-main kx-focus-halo",
            onClick: (H) => U("open", p.id)
          }, [
            e("span", Wa, [
              e("span", Ja, [
                e("span", Ba, r(p.prompt_summary.split(`
`)[0]), 1),
                e("span", {
                  class: se(["kx-tag-sm ac-tone", p.status])
                }, r(p.status), 3),
                p.workflow ? (l(), s("span", Ha, "Workflow")) : k("", !0)
              ]),
              e("span", ja, [
                e("span", null, [
                  x(u(P), {
                    icon: u(Ee)(p.agent, u(b).agents)
                  }, null, 8, ["icon"]),
                  D(r(W(p.agent)), 1)
                ]),
                e("span", null, r(o(p.account_id)), 1),
                e("span", null, r(f(p.image_id)), 1),
                e("span", {
                  title: u(Ce)(p.started_at || p.created_at)
                }, r(u(Se)(p.started_at || p.created_at, u(B))), 9, Ga),
                p.started_at ? (l(), s("span", Fa, r(u(Pe)(p, u(B))) + " " + r(p.status === "running" ? "elapsed" : "duration"), 1)) : k("", !0)
              ])
            ]),
            x(u(P), {
              icon: "tabler:chevron-right",
              class: "ac-run-chevron ac-muted"
            })
          ], 8, Ma)
        ]))), 128))
      ])) : k("", !0),
      h.value ? (l(), s("div", za, [
        x(u($e), {
          label: "Load more",
          loading: ee.value,
          disabled: T.value,
          onClick: z
        }, null, 8, ["loading", "disabled"])
      ])) : k("", !0),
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
            workspaces: J.value,
            onStarted: N,
            onCancel: c[5] || (c[5] = (p) => E.value = !1),
            onAgentChanged: c[6] || (c[6] = (p) => U("agentChanged", p)),
            onGoto: c[7] || (c[7] = (p, H) => U("goto", H))
          }, null, 8, ["accounts", "images", "workspaces"])
        ]),
        _: 1
      }, 8, ["busy"])) : k("", !0)
    ])) : (l(), s("div", Aa, [
      $.value ? (l(), s(G, { key: 0 }, [
        D(r($.value) + " ", 1),
        e("button", {
          class: "ac-link kx-focus-outline",
          type: "button",
          onClick: c[1] || (c[1] = //@ts-ignore
          (...p) => u(m) && u(m)(...p))
        }, "Retry")
      ], 64)) : (l(), s(G, { key: 1 }, [
        x(u(P), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        c[10] || (c[10] = D(" Loading tasks…", -1))
      ], 64))
    ]));
  }
}), Qa = ["aria-busy"], Xa = {
  key: 0,
  class: "kx-empty",
  role: "status"
}, Ya = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, Za = {
  key: 2,
  class: "kx-empty"
}, el = {
  key: 3,
  class: "kx-empty"
}, tl = {
  key: 4,
  class: "ac-list"
}, al = { class: "ac-account-main" }, ll = { class: "ac-row-title" }, ol = { class: "ac-row-name" }, sl = { class: "ac-muted" }, nl = {
  key: 0,
  class: "ac-muted ac-mono"
}, ul = { class: "ac-row-actions" }, il = ["onClick"], rl = ["onClick"], cl = ["onClick"], dl = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, vl = ["disabled"], pl = { class: "ac-field" }, kl = { class: "ac-field" }, fl = ["value"], ml = { class: "ac-field" }, yl = ["value"], gl = {
  key: 0,
  class: "ac-field"
}, bl = ["value"], _l = { class: "ac-field" }, hl = ["value"], $l = { class: "ac-field" }, xl = ["value"], wl = { class: "ac-field" }, Cl = ["value"], Ul = { class: "ac-field" }, Vl = { class: "ac-field" }, Rl = { class: "ac-field" }, Il = { class: "ac-field" }, Ll = { class: "ac-field" }, Tl = {
  key: 2,
  class: "ac-check"
}, Al = ["checked"], ql = { class: "ac-dialog-foot" }, El = ["disabled"], Sl = /* @__PURE__ */ pe({
  __name: "profiles",
  props: {
    query: {}
  },
  emits: ["count"],
  setup(I, { expose: q, emit: M }) {
    const n = Ne(), C = I, Q = M, U = ye(), b = d([]), E = d([]), _ = d([]), V = d([]), L = d([]), J = d(""), w = d(""), h = d(!0), R = d(!1), $ = d(0), B = d(!1), T = d(null), v = d(null), X = d(""), S = d(""), m = d(""), y = j(() => U.value.agents.find((f) => f.id === v.value?.agent)), ee = j(() => b.value.filter((f) => `${f.title} ${f.agent}`.toLowerCase().includes(C.query.toLowerCase()))), z = Ue(async () => {
      try {
        await De(
          () => Promise.all([K.profiles(), K.accounts(), K.images(), K.workspaces()]),
          ([f, o, t, c]) => [...f.map((p) => p.id), ...o.map((p) => p.id), ...t.map((p) => p.id), ...c.workspaces.map((p) => p.id)],
          E,
          n,
          ([f, o, t, c]) => {
            b.value = f, _.value = o, V.value = t, L.value = c.workspaces, Q("count", f.length), J.value = "";
          },
          () => {
            z();
          }
        );
      } catch (f) {
        n() && (J.value = ne(f, "Could not load profiles."));
      } finally {
        n() && (h.value = !1);
      }
    }, n);
    Oe(() => E.value, z), xe(z);
    function N(f, o = !1) {
      T.value = f && !o ? f.id : null, v.value = f ? {
        title: f.title + (o ? " copy" : ""),
        agent: f.agent,
        account_id: f.account_id ?? "",
        account_pool: [...f.account_pool ?? []],
        image_id: f.image_id,
        workspace_id: f.workspace_id ?? "",
        tools: f.tools ? JSON.parse(JSON.stringify(f.tools)) : void 0,
        repo_url: f.repo_url,
        repo_ref: f.repo_ref,
        run_timeout: f.run_timeout,
        options: JSON.parse(JSON.stringify(f.options)),
        unattended: f.unattended
      } : { title: "", agent: U.value.agents[0]?.id ?? "", image_id: "", options: {}, account_pool: [], account_id: "", workspace_id: "" }, X.value = f?.endpoint?.protocol ?? y.value?.endpoints[0] ?? "", S.value = f?.endpoint?.base_url ?? "", m.value = f?.endpoint?.model ?? "", $.value = 0, w.value = "";
    }
    function Y() {
      v.value && (v.value.account_id = "", v.value.account_pool = [], v.value.options = {}, X.value = y.value?.endpoints[0] ?? "", S.value = "", m.value = "");
    }
    async function F() {
      if (!(!v.value || R.value || $.value || B.value)) {
        R.value = !0, w.value = "";
        try {
          const f = { ...v.value, account_pool: v.value.account_id ? [] : v.value.account_pool };
          if (y.value?.endpoints.length ? f.endpoint = { protocol: X.value, base_url: S.value.trim(), model: m.value.trim() || void 0 } : T.value && b.value.some((o) => o.id === T.value && o.endpoint?.base_url) && (f.endpoint = { protocol: "", base_url: "" }), T.value ? await K.updateProfile(T.value, f) : await K.createProfile(f), !n()) return;
          v.value = null, await z();
        } catch (f) {
          n() && (w.value = ne(f, "Could not save the profile."));
        } finally {
          n() && (R.value = !1);
        }
      }
    }
    async function W(f) {
      if (await we.confirm({ header: "Delete profile", message: `Delete ${f.title}?`, acceptLabel: "Delete" }))
        try {
          await K.deleteProfile(f.id), await z();
        } catch (o) {
          n() && (J.value = ne(o, "Could not delete the profile."));
        }
    }
    return q({ open: N }), (f, o) => (l(), s("section", { "aria-busy": h.value }, [
      h.value ? (l(), s("p", Xa, "Loading profiles…")) : J.value ? (l(), s("div", Ya, [
        D(r(J.value) + " ", 1),
        e("button", {
          type: "button",
          class: "ac-btn kx-focus-halo",
          "aria-label": "Retry profiles",
          onClick: o[0] || (o[0] = //@ts-ignore
          (...t) => u(z) && u(z)(...t))
        }, "Retry")
      ])) : b.value.length ? ee.value.length ? (l(), s("ul", tl, [
        (l(!0), s(G, null, Z(ee.value, (t) => (l(), s("li", {
          key: t.id,
          class: "ac-row ac-account ac-hover-actions"
        }, [
          e("div", al, [
            e("div", ll, [
              x(u(P), { icon: "tabler:robot" }),
              e("span", ol, r(t.title), 1)
            ]),
            e("p", sl, r(u(U).agents.find((c) => c.id === t.agent)?.title ?? t.agent) + " · " + r(t.endpoint?.model ?? t.options.model ?? "CLI default model"), 1),
            t.endpoint ? (l(), s("p", nl, r(t.endpoint.base_url), 1)) : k("", !0)
          ]),
          e("div", ul, [
            e("button", {
              type: "button",
              class: "ac-icon-btn kx-focus-outline",
              "aria-label": "Duplicate profile",
              onClick: (c) => N(t, !0)
            }, [
              x(u(P), { icon: "tabler:copy" })
            ], 8, il),
            t.writable ? (l(), s("button", {
              key: 0,
              type: "button",
              class: "ac-icon-btn kx-focus-outline",
              "aria-label": "Edit profile",
              onClick: (c) => N(t)
            }, [
              x(u(P), { icon: "tabler:pencil" })
            ], 8, rl)) : k("", !0),
            t.deletable ? (l(), s("button", {
              key: 1,
              type: "button",
              class: "ac-icon-btn kx-focus-outline",
              "aria-label": "Delete profile",
              onClick: (c) => W(t)
            }, [
              x(u(P), { icon: "tabler:trash" })
            ], 8, cl)) : k("", !0)
          ])
        ]))), 128))
      ])) : (l(), s("p", el, "No matches.")) : (l(), s("p", Za, "Create a profile to reuse agent and task settings.")),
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
            w.value ? (l(), s("p", dl, r(w.value), 1)) : k("", !0),
            e("fieldset", {
              class: "ac-form",
              disabled: R.value
            }, [
              e("label", pl, [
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
              e("label", kl, [
                o[21] || (o[21] = e("span", null, "Agent", -1)),
                O(e("select", {
                  "onUpdate:modelValue": o[2] || (o[2] = (t) => v.value.agent = t),
                  class: "kx-focus-halo",
                  onChange: Y
                }, [
                  (l(!0), s(G, null, Z(u(U).agents, (t) => (l(), s("option", {
                    key: t.id,
                    value: t.id
                  }, r(t.title), 9, fl))), 128))
                ], 544), [
                  [ae, v.value.agent]
                ])
              ]),
              e("label", ml, [
                o[23] || (o[23] = e("span", null, "Account", -1)),
                O(e("select", {
                  "onUpdate:modelValue": o[3] || (o[3] = (t) => v.value.account_id = t),
                  class: "kx-focus-halo"
                }, [
                  o[22] || (o[22] = e("option", { value: "" }, "Auto balance", -1)),
                  (l(!0), s(G, null, Z(_.value.filter((t) => t.agent === v.value?.agent), (t) => (l(), s("option", {
                    key: t.id,
                    value: t.id
                  }, r(t.label), 9, yl))), 128))
                ], 512), [
                  [ae, v.value.account_id]
                ])
              ]),
              v.value.account_id ? k("", !0) : (l(), s("label", gl, [
                o[24] || (o[24] = e("span", null, "Account pool (empty uses all usable accounts)", -1)),
                O(e("select", {
                  "onUpdate:modelValue": o[4] || (o[4] = (t) => v.value.account_pool = t),
                  multiple: "",
                  class: "kx-focus-halo"
                }, [
                  (l(!0), s(G, null, Z(_.value.filter((t) => t.agent === v.value?.agent), (t) => (l(), s("option", {
                    key: t.id,
                    value: t.id
                  }, r(t.label), 9, bl))), 128))
                ], 512), [
                  [ae, v.value.account_pool]
                ])
              ])),
              e("label", _l, [
                o[26] || (o[26] = e("span", null, "Image", -1)),
                O(e("select", {
                  "onUpdate:modelValue": o[5] || (o[5] = (t) => v.value.image_id = t),
                  required: "",
                  class: "kx-focus-halo"
                }, [
                  o[25] || (o[25] = e("option", { value: "" }, "Choose an image", -1)),
                  (l(!0), s(G, null, Z(V.value.filter((t) => t.agents.includes(v.value?.agent ?? "")), (t) => (l(), s("option", {
                    key: t.id,
                    value: t.id
                  }, r(t.label), 9, hl))), 128))
                ], 512), [
                  [ae, v.value.image_id]
                ])
              ]),
              e("label", $l, [
                o[28] || (o[28] = e("span", null, "Workspace", -1)),
                O(e("select", {
                  "onUpdate:modelValue": o[6] || (o[6] = (t) => v.value.workspace_id = t),
                  class: "kx-focus-halo"
                }, [
                  o[27] || (o[27] = e("option", { value: "" }, "Scratch directory", -1)),
                  (l(!0), s(G, null, Z(L.value, (t) => (l(), s("option", {
                    key: t.id,
                    value: t.id
                  }, r(t.name), 9, xl))), 128))
                ], 512), [
                  [ae, v.value.workspace_id]
                ])
              ]),
              y.value?.endpoints.length ? (l(), s(G, { key: 1 }, [
                e("label", wl, [
                  o[29] || (o[29] = e("span", null, "Endpoint protocol", -1)),
                  O(e("select", {
                    "onUpdate:modelValue": o[7] || (o[7] = (t) => X.value = t),
                    class: "kx-focus-halo"
                  }, [
                    (l(!0), s(G, null, Z(y.value.endpoints, (t) => (l(), s("option", {
                      key: t,
                      value: t
                    }, r(t), 9, Cl))), 128))
                  ], 512), [
                    [ae, X.value]
                  ])
                ]),
                e("label", Ul, [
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
                e("label", Vl, [
                  o[31] || (o[31] = e("span", null, "Endpoint model", -1)),
                  O(e("input", {
                    "onUpdate:modelValue": o[9] || (o[9] = (t) => m.value = t),
                    class: "kx-focus-halo",
                    maxlength: "200"
                  }, null, 512), [
                    [te, m.value]
                  ])
                ])
              ], 64)) : k("", !0),
              e("label", Rl, [
                o[32] || (o[32] = e("span", null, "Repository URL", -1)),
                O(e("input", {
                  "onUpdate:modelValue": o[10] || (o[10] = (t) => v.value.repo_url = t),
                  class: "kx-focus-halo",
                  maxlength: "2000"
                }, null, 512), [
                  [te, v.value.repo_url]
                ])
              ]),
              e("label", Il, [
                o[33] || (o[33] = e("span", null, "Repository ref", -1)),
                O(e("input", {
                  "onUpdate:modelValue": o[11] || (o[11] = (t) => v.value.repo_ref = t),
                  class: "kx-focus-halo",
                  maxlength: "200"
                }, null, 512), [
                  [te, v.value.repo_ref]
                ])
              ]),
              e("label", Ll, [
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
              y.value?.unattended ? (l(), s("label", Tl, [
                e("input", {
                  checked: v.value.unattended !== !1,
                  onChange: o[13] || (o[13] = (t) => v.value.unattended = t.target.checked),
                  type: "checkbox",
                  class: "kx-focus-outline"
                }, null, 40, Al),
                o[35] || (o[35] = D("Unattended · skip permission prompts when the image allows it", -1))
              ])) : k("", !0),
              x(Me, {
                modelValue: v.value.tools,
                "onUpdate:modelValue": o[14] || (o[14] = (t) => v.value.tools = t),
                agent: v.value.agent,
                onInvalid: o[15] || (o[15] = (t) => B.value = t)
              }, null, 8, ["modelValue", "agent"]),
              y.value ? (l(), le(We, {
                key: y.value.id,
                modelValue: v.value.options,
                "onUpdate:modelValue": o[16] || (o[16] = (t) => v.value.options = t),
                options: y.value.options,
                defaults: v.value.unattended !== !1 ? y.value.unattended : {},
                onInvalid: o[17] || (o[17] = (t) => $.value = t)
              }, null, 8, ["modelValue", "options", "defaults"])) : k("", !0),
              e("footer", ql, [
                e("button", {
                  type: "button",
                  class: "ac-btn kx-focus-halo",
                  onClick: o[18] || (o[18] = (t) => v.value = null)
                }, "Cancel"),
                e("button", {
                  type: "submit",
                  class: "ac-btn primary kx-focus-halo",
                  disabled: R.value || !!$.value || B.value
                }, "Save", 8, El)
              ])
            ], 8, vl)
          ], 32)
        ]),
        _: 1
      }, 8, ["title", "busy"])) : k("", !0)
    ], 8, Qa));
  }
}), Pl = { class: "ac" }, Nl = {
  key: 1,
  class: "ac-bar"
}, Ol = {
  class: "ac-tabs",
  "aria-label": "Autocode views"
}, Dl = ["aria-pressed", "onClick"], Ml = ["href"], Wl = {
  key: 2,
  class: "kx-err"
}, Jl = {
  key: 3,
  class: "kx-loading"
}, Bl = {
  key: 0,
  class: "kx-empty"
}, Hl = /* @__PURE__ */ pe({
  __name: "autocode",
  setup(I) {
    const q = Je(), M = Be(), n = d(null);
    me(() => q.value?.route, () => {
      n.value = null;
    });
    const C = j(() => n.value ?? q.value?.route ?? ""), Q = j(() => {
      const S = /^\/?runs\/([^/]+)\/?$/.exec(C.value);
      try {
        return S ? decodeURIComponent(S[1]) : "";
      } catch {
        return "";
      }
    }), U = j(() => !!C.value && C.value !== "/" && !Q.value);
    function b(S) {
      _.value = "tasks", n.value = S, M("navigate", { path: S });
    }
    const E = [
      { id: "tasks", label: "Tasks", icon: "tabler:player-play" },
      { id: "profiles", label: "Profiles", icon: "tabler:robot" },
      { id: "accounts", label: "Accounts", icon: "tabler:key" }
    ], _ = d("tasks"), { catalog: V, error: L, load: J } = Ke(), w = d(""), h = d(0), R = d(null), $ = d(null), B = d(null), T = d("");
    async function v(S) {
      S && (T.value = S), _.value = "accounts", w.value = "", await Re(), B.value?.open();
    }
    function X() {
      _.value === "tasks" ? R.value?.open() : _.value === "profiles" ? $.value?.open() : B.value?.open();
    }
    return (S, m) => (l(), s("div", Pl, [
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
      }, null, 8, ["count", "action", "query", "placeholder"])) : k("", !0),
      !Q.value && !U.value ? (l(), s("div", Nl, [
        e("nav", Ol, [
          (l(), s(G, null, Z(E, (y) => e("button", {
            key: y.id,
            type: "button",
            class: se(["ac-tab kx-focus-outline", { active: _.value === y.id }]),
            "aria-pressed": _.value === y.id,
            onClick: (ee) => {
              _.value !== y.id && (_.value = y.id, w.value = "", h.value = 0);
            }
          }, [
            x(u(P), {
              icon: y.icon
            }, null, 8, ["icon"]),
            D(" " + r(y.label), 1)
          ], 10, Dl)), 64))
        ]),
        u(V)?.settings_path && (u(V).can_images || u(V).can_workspaces || u(V).can_prune) ? (l(), s("a", {
          key: 0,
          class: "ac-link kx-focus-outline",
          href: u(V).settings_path,
          onClick: m[1] || (m[1] = Ie((y) => u(we).navigate(u(V).settings_path), ["prevent"]))
        }, "Images, workspaces and Docker", 8, Ml)) : k("", !0)
      ])) : k("", !0),
      u(L) && !u(V) ? (l(), s("p", Wl, [
        D(r(u(L)) + " ", 1),
        e("button", {
          class: "ac-link kx-focus-outline",
          type: "button",
          onClick: m[2] || (m[2] = //@ts-ignore
          (...y) => u(J) && u(J)(...y))
        }, "Retry")
      ])) : u(V) ? (l(), s("main", {
        key: 4,
        class: se(["ac-body", { "ac-detail-page": Q.value || U.value }])
      }, [
        U.value ? (l(), s("div", Bl, [
          m[11] || (m[11] = e("h1", null, "Run not found", -1)),
          e("button", {
            type: "button",
            class: "ac-btn kx-focus-halo",
            onClick: m[3] || (m[3] = (y) => b(""))
          }, "Back to tasks")
        ])) : Q.value || _.value === "tasks" ? (l(), le(Ka, {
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
        }, null, 8, ["query", "run-id"])) : _.value === "profiles" ? (l(), le(Sl, {
          key: 2,
          ref_key: "profiles",
          ref: $,
          query: w.value,
          onCount: m[8] || (m[8] = (y) => h.value = y)
        }, null, 8, ["query"])) : (l(), le(Qe, {
          key: 3,
          ref_key: "accounts",
          ref: B,
          query: w.value,
          "selected-agent": T.value,
          onCount: m[9] || (m[9] = (y) => h.value = y)
        }, null, 8, ["query", "selected-agent"]))
      ], 2)) : (l(), s("div", Jl, [
        x(u(P), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        m[10] || (m[10] = D(" Loading…", -1))
      ]))
    ]));
  }
}), Yl = {
  rootComponent: Hl,
  plugins: [He]
};
export {
  Yl as mountConfig
};
