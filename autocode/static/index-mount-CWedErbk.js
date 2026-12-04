import { b as xe, u as Je, a as Be, P as He } from "./wc-runtime-CvWl7e3g.js";
import { defineComponent as pe, openBlock as l, createElementBlock as o, createElementVNode as e, createVNode as x, unref as u, toDisplayString as r, createCommentVNode as k, renderSlot as je, createBlock as oe, withCtx as ve, ref as v, computed as j, onMounted as Ve, watch as fe, withDirectives as O, vModelText as te, Fragment as G, renderList as Z, vModelSelect as ae, createTextVNode as D, isRef as me, vModelCheckbox as Ge, onUnmounted as he, normalizeClass as le, nextTick as Re, withModifiers as Ie } from "vue";
import { Icon as P } from "@iconify/vue";
import { host as we, config as Fe } from "@wippy-fe/proxy";
import { s as $e, u as ye, j as ze, a as Le, f as Ke, e as Qe } from "./accounts.vue_vue_type_script_setup_true_lang-Cm45R4hj.js";
import { a as K, e as ne, _ as Te, f as Xe, g as Ce, d as qe, l as Ae, b as Se, h as Ee, i as Pe, t as Ye, s as Ue, A as Ze, c as Ne, u as Oe, r as De } from "./Disclosure.vue_vue_type_script_setup_true_lang-BBb3t6fP.js";
import { d as et, e as tt, u as at, _ as Me, a as We } from "./trait-tools.vue_vue_type_script_setup_true_lang-jA3UQGmn.js";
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
    return (A, M) => (l(), o("header", lt, [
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
        I.count ? (l(), o("span", rt, r(I.count), 1)) : k("", !0),
        I.placeholder ? (l(), o("div", ct, [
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
            onInput: M[0] || (M[0] = (n) => A.$emit("update:query", n.target.value))
          }, null, 40, dt),
          I.query ? (l(), o("button", {
            key: 0,
            type: "button",
            class: "kx-search-clear kx-focus-outline",
            "aria-label": "Clear search",
            onClick: M[1] || (M[1] = (n) => A.$emit("update:query", ""))
          }, [
            x(u(P), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ])) : k("", !0)
        ])) : k("", !0),
        je(A.$slots, "actions"),
        I.action ? (l(), oe(u($e), {
          key: 2,
          label: I.action,
          onClick: M[2] || (M[2] = (n) => A.$emit("create"))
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
}), pt = ["disabled"], kt = { class: "ac-field ac-composer" }, mt = { class: "ac-field" }, ft = ["value"], yt = { class: "ac-field" }, gt = {
  key: 0,
  class: "ac-muted"
}, bt = {
  key: 1,
  class: "ac-muted"
}, _t = { class: "ac-picker-row" }, ht = { class: "ac-field" }, $t = ["value"], xt = { value: "" }, wt = ["value"], Ct = { class: "ac-field" }, Ut = ["value"], Vt = ["value"], Rt = { class: "ac-field" }, It = ["value"], Lt = ["value"], Tt = { class: "ac-form" }, qt = { class: "ac-field" }, At = { class: "ac-field" }, St = { class: "ac-field" }, Et = {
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
  setup(I, { emit: A }) {
    const M = I, n = A, C = ye(), Q = v(null), U = v([]), b = v(""), S = v({}), _ = j(() => U.value.find((g) => g.id === b.value));
    Ve(async () => {
      try {
        U.value = await K.profiles();
      } catch (g) {
        re.value = ne(g, "Could not load profiles.");
      }
    });
    function V() {
      S.value = {};
    }
    function L(g) {
      b.value ? S.value = { ...S.value, ...g } : w.value = { ...w.value, ...g };
    }
    function W() {
      const g = C.value.settings_path;
      g && Q.value?.dispatchEvent(new CustomEvent("navigate", { detail: { path: g }, bubbles: !0, composed: !0 }));
    }
    const w = v({ agent: et(C.value, M.accounts), account_id: "", image_id: "", workspace_id: "", repo_url: "" }), h = j(() => tt(b.value ? S.value : w.value, _.value)), { now: R, driver: $, agentAccounts: J, ready: T, agentImages: p, invalidOptions: X, optionValues: E, invalidImage: f, invalidAccount: y, invalidWorkspace: ee, selectAgent: z } = at(h, {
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
    const F = Y("account_id"), B = Y("image_id"), m = Y("workspace_id"), s = Y("repo_url"), t = Y("repo_ref"), d = j({ get: () => h.value.run_timeout ?? "", set: (g) => L({ run_timeout: g }) }), c = v(""), H = j({ get: () => E.value, set: (g) => L({ options: g }) }), ue = j({ get: () => h.value.unattended ?? !!$.value?.unattended, set: (g) => L({ unattended: g }) }), de = j({ get: () => h.value.tools, set: (g) => L({ tools: g }) }), ke = v(!1), ie = v(!1), re = v("");
    function ge(g) {
      return Xe(g, R.value) === "cooling" ? `${g.label} (cooling down${g.cooldown_until ? " until " + Ce(g.cooldown_until) : ""})` : g.label;
    }
    fe(N, (g) => n("agentChanged", g), { immediate: !0 });
    let se;
    fe([b, N, F, B, m, s, t, d, c, H, ue, de], () => {
      se = void 0;
    }, { deep: !0, flush: "sync" });
    async function be() {
      if (!(ie.value || ke.value)) {
        re.value = "", ie.value = !0, n("busy", !0);
        try {
          const g = {
            tools: de.value,
            agent: N.value,
            account_id: F.value,
            image_id: B.value,
            workspace_id: m.value,
            repo_url: s.value,
            repo_ref: t.value.trim() || void 0,
            timeout: d.value.trim() || void 0,
            prompt: c.value,
            options: h.value.options ?? {},
            unattended: ue.value
          }, { run_timeout: a, ...i } = S.value, q = b.value ? {
            profile_id: b.value,
            prompt: c.value,
            options: h.value.options ?? {},
            ...i,
            ...a !== void 0 ? { timeout: a } : {}
          } : g, ce = JSON.stringify(q);
          (!se || se.snapshot !== ce) && (se = { snapshot: ce, key: crypto.randomUUID(), body: { ...q, options: JSON.parse(JSON.stringify(q.options)) } });
          const { run_id: _e } = await K.startRun({ ...se.body, idempotency_key: se.key });
          se = void 0, c.value = "", n("started", _e);
        } catch (g) {
          re.value = ne(g, "Could not start the task.");
        } finally {
          ie.value = !1, n("busy", !1);
        }
      }
    }
    return (g, a) => (l(), o("fieldset", {
      ref_key: "root",
      ref: Q,
      class: "ac-form ac-new",
      disabled: ie.value
    }, [
      e("label", kt, [
        a[16] || (a[16] = e("span", null, "Prompt", -1)),
        O(e("textarea", {
          "onUpdate:modelValue": a[0] || (a[0] = (i) => c.value = i),
          autofocus: "",
          rows: "8",
          class: "kx-focus-halo",
          placeholder: "What should the agent do?"
        }, null, 512), [
          [te, c.value]
        ])
      ]),
      e("label", mt, [
        a[18] || (a[18] = e("span", null, "Profile", -1)),
        O(e("select", {
          "onUpdate:modelValue": a[1] || (a[1] = (i) => b.value = i),
          "aria-label": "Profile",
          class: "kx-focus-halo",
          onChange: V
        }, [
          a[17] || (a[17] = e("option", { value: "" }, "Custom task", -1)),
          (l(!0), o(G, null, Z(U.value, (i) => (l(), o("option", {
            key: i.id,
            value: i.id
          }, r(i.title), 9, ft))), 128))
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
      N.value && !u(J).length ? (l(), o("p", gt, [
        D(" No " + r(u($)?.title) + " accounts you can run on. ", 1),
        e("button", {
          class: "ac-link kx-focus-outline",
          type: "button",
          onClick: a[3] || (a[3] = (i) => n("goto", "accounts", N.value))
        }, "Add an account")
      ])) : k("", !0),
      u(p).length ? k("", !0) : (l(), o("p", bt, [
        D(" No usable image with " + r(u($)?.title ?? N.value) + ". " + r(u(C).can_images ? "Prepare an image in Autocode management." : "Ask an administrator to prepare and share an image.") + " ", 1),
        u(C).can_images && u(C).settings_path ? (l(), o("button", {
          key: 0,
          class: "ac-link kx-focus-outline",
          type: "button",
          onClick: W
        }, "Manage images")) : k("", !0)
      ])),
      e("div", _t, [
        e("label", ht, [
          a[20] || (a[20] = e("span", null, "Account", -1)),
          O(e("select", {
            "onUpdate:modelValue": a[4] || (a[4] = (i) => me(F) ? F.value = i : null),
            class: "kx-focus-halo"
          }, [
            b.value && u(y) ? (l(), o("option", {
              key: 0,
              value: u(F)
            }, r(u(F)) + " (unavailable)", 9, $t)) : k("", !0),
            e("option", xt, "Auto (" + r(u(T).length) + " ready)", 1),
            (l(!0), o(G, null, Z(u(J), (i) => (l(), o("option", {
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
            "onUpdate:modelValue": a[5] || (a[5] = (i) => me(B) ? B.value = i : null),
            class: "kx-focus-halo"
          }, [
            b.value && u(f) && u(B) ? (l(), o("option", {
              key: 0,
              value: u(B)
            }, r(u(B)) + " (unavailable)", 9, Ut)) : k("", !0),
            (l(!0), o(G, null, Z(u(p), (i) => (l(), o("option", {
              key: i.id,
              value: i.id
            }, r(i.label), 9, Vt))), 128))
          ], 512), [
            [ae, u(B)]
          ])
        ]),
        e("label", Rt, [
          a[23] || (a[23] = e("span", null, "Workspace", -1)),
          O(e("select", {
            "onUpdate:modelValue": a[6] || (a[6] = (i) => me(m) ? m.value = i : null),
            class: "kx-focus-halo"
          }, [
            a[22] || (a[22] = e("option", { value: "" }, "Scratch directory", -1)),
            b.value && u(ee) ? (l(), o("option", {
              key: 0,
              value: u(m)
            }, r(u(m)) + " (unavailable)", 9, It)) : k("", !0),
            (l(!0), o(G, null, Z(I.workspaces, (i) => (l(), o("option", {
              key: i.id,
              value: i.id
            }, r(i.name) + r(i.writable ? "" : " (read-only)"), 9, Lt))), 128))
          ], 512), [
            [ae, u(m)]
          ])
        ])
      ]),
      x(Te, {
        class: "ac-advanced",
        label: "Advanced"
      }, {
        default: ve(() => [
          e("div", Tt, [
            e("label", qt, [
              a[24] || (a[24] = e("span", null, "Git repository", -1)),
              O(e("input", {
                "onUpdate:modelValue": a[7] || (a[7] = (i) => me(s) ? s.value = i : null),
                class: "ac-mono kx-focus-halo",
                placeholder: "Optional: https://github.com/org/repo.git"
              }, null, 512), [
                [te, u(s)]
              ])
            ]),
            e("label", At, [
              a[25] || (a[25] = e("span", null, "Repository ref", -1)),
              O(e("input", {
                "onUpdate:modelValue": a[8] || (a[8] = (i) => me(t) ? t.value = i : null),
                "aria-label": "Repository ref",
                class: "ac-mono kx-focus-halo",
                placeholder: "Default branch"
              }, null, 512), [
                [te, u(t)]
              ])
            ]),
            e("label", St, [
              a[26] || (a[26] = e("span", null, "Run timeout", -1)),
              O(e("input", {
                "onUpdate:modelValue": a[9] || (a[9] = (i) => d.value = i),
                maxlength: "64",
                class: "ac-mono kx-focus-halo",
                placeholder: "Use configured timeout"
              }, null, 512), [
                [te, d.value]
              ])
            ]),
            u($)?.unattended ? (l(), o("label", Et, [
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
            u($) ? (l(), oe(We, {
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
      re.value ? (l(), o("p", Pt, r(re.value), 1)) : k("", !0),
      e("footer", Nt, [
        e("button", {
          type: "button",
          class: "ac-btn kx-focus-halo",
          onClick: a[15] || (a[15] = (i) => n("cancel"))
        }, "Cancel"),
        e("button", {
          type: "button",
          class: "ac-btn primary kx-focus-halo",
          disabled: ie.value || ke.value || u(X) > 0 || !b.value && (!N.value || !(u(F) || u(T).length) || !u(B)) || !c.value.trim(),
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
}, Bt = { class: "ac-detail-head" }, Ht = { class: "ac-card-head" }, jt = { class: "ac-detail-badges" }, Gt = { key: 0 }, Ft = {
  key: 0,
  class: "ac-muted ac-outcome-reason"
}, zt = ["disabled"], Kt = { class: "ac-detail-title" }, Qt = { class: "ac-run-meta ac-detail-meta" }, Xt = ["title"], Yt = { key: 0 }, Zt = { key: 1 }, ea = { key: 2 }, ta = { key: 3 }, aa = { key: 4 }, la = { key: 5 }, oa = { class: "ac-pre" }, sa = {
  key: 0,
  class: "ac-muted"
}, na = {
  key: 0,
  class: "ac-detail-section",
  "aria-label": "Usage by model"
}, ua = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, ia = {
  class: "ac-detail-section",
  "aria-labelledby": "ac-prompt-heading"
}, ra = { class: "ac-section-head" }, ca = ["aria-expanded"], da = {
  key: 2,
  class: "ac-detail-section ac-result",
  "aria-labelledby": "ac-result-heading"
}, va = { class: "ac-section-head" }, pa = { id: "ac-result-heading" }, ka = { class: "ac-row-actions" }, ma = ["aria-expanded"], fa = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, ya = ["role"], ga = { key: 0 }, ba = {
  class: "ac-detail-section",
  "aria-labelledby": "ac-log-heading"
}, _a = { class: "ac-section-head" }, ha = { class: "ac-muted" }, $a = ["disabled"], xa = ["disabled"], wa = {
  class: "ac-stream",
  tabindex: "0",
  "aria-label": "Task log"
}, Ca = { class: "ac-event-kind" }, Ua = { class: "ac-event-text" }, Va = {
  key: 0,
  class: "ac-muted ac-pulse"
}, Ra = {
  key: 1,
  class: "ac-muted"
}, Ia = 500, La = /* @__PURE__ */ pe({
  __name: "run-detail",
  props: {
    runId: {},
    accounts: {},
    images: {},
    workspaces: {}
  },
  setup(I) {
    const A = I, M = ye(), n = v(null), C = v([]), Q = v(0), U = v(!1), b = v(!1);
    let S;
    const _ = v(!1), V = v(""), L = v(!1), W = v(null), w = v(!1), h = v("");
    let R = null;
    const $ = v(!1), J = v(!1), T = v(!1), p = v(""), X = qe(), E = j(() => (n.value?.prompt.length ?? 0) > 500 || (n.value?.prompt.split(`
`).length ?? 0) > 5), f = j(() => (n.value?.result.length ?? 0) > 1800 || (n.value?.result.split(`
`).length ?? 0) > 10), y = j(() => {
      const a = n.value?.error_native?.details?.code;
      return typeof a == "string" ? a : "";
    }), ee = j(() => n.value?.status === "queued" && y.value === "autocode.docker_unavailable");
    let z = !0, N = !0, Y, F;
    const B = (a) => a.status === "queued" || a.status === "running";
    function m() {
      R && (N = R.scrollHeight - R.scrollTop - R.clientHeight < 40);
    }
    Ve(() => {
      R = W.value?.closest(".ac") ?? null, R?.addEventListener("scroll", m, { passive: !0 });
    }), he(() => {
      R?.removeEventListener("scroll", m), R = null;
    });
    const s = Ue(async () => {
      try {
        const a = S ?? (n.value ? void 0 : 0);
        S = void 0;
        let i = await K.run(A.runId, a === void 0 ? Q.value : void 0, a);
        if (!z) return;
        if (a === void 0 && (i.more || _.value && i.events.length)) {
          if (i = await K.run(A.runId, void 0, 0), !z) return;
          C.value = i.events, U.value = i.more, _.value = !1;
        } else if (a !== void 0)
          C.value = i.events, U.value = i.more, _.value = a !== 0;
        else if (i.events.length) {
          const q = Math.max(0, C.value.length + i.events.length - Ia);
          q && C.value.splice(0, q), C.value.push(...i.events), U.value = U.value || q > 0;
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
      b.value || !C.value.length || (N = !1, b.value = !0, S = C.value[0].seq, s());
    }
    function d() {
      b.value || (N = !0, b.value = !0, S = 0, s());
    }
    const c = Ae.run(A.runId, () => {
      s();
    });
    xe(s), he(() => {
      z = !1, c(), clearTimeout(F), clearTimeout(Y);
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
        await K.cancelRun(A.runId), await s();
      } catch (a) {
        V.value = ne(a, "Could not cancel the task.");
      }
    }
    async function ue(a) {
      try {
        await navigator.clipboard.writeText(a);
      } catch {
        const i = document.createElement("textarea"), q = W.value?.getRootNode(), ce = q instanceof ShadowRoot || q instanceof Document ? q.activeElement : null, _e = ce instanceof HTMLElement ? ce : null;
        i.value = a, i.readOnly = !0, i.style.cssText = "position:fixed;opacity:0;pointer-events:none;", W.value?.append(i);
        try {
          if (i.select(), !document.execCommand("copy")) throw new Error("Copy failed");
        } finally {
          i.remove(), _e?.focus({ preventScroll: !0 });
        }
      }
    }
    async function de() {
      try {
        await ue(n.value?.result ?? ""), T.value = !0, p.value = "", clearTimeout(F), F = setTimeout(() => {
          T.value = !1;
        }, 2e3);
      } catch {
        p.value = "Could not copy. Select the result text to copy it.";
      }
    }
    async function ke() {
      try {
        const a = new URL(Fe.env.APP_API_URL || "/", window.location.href);
        await ue(new URL(`/autocode/runs/${encodeURIComponent(A.runId)}`, a).href), w.value = !0, h.value = "", clearTimeout(Y), Y = setTimeout(() => {
          w.value = !1;
        }, 2e3);
      } catch {
        h.value = "Could not copy the link. Try again.";
      }
    }
    function ie() {
      J.value = !J.value;
    }
    function re(a) {
      return typeof a.options?.model == "string" ? a.options.model : "";
    }
    function ge(a) {
      return A.accounts.find((i) => i.id === a)?.label ?? "Unlisted account";
    }
    function se(a) {
      return A.workspaces.find((i) => i.id === a)?.name ?? "Unlisted workspace";
    }
    function be(a) {
      return A.images.find((i) => i.id === a)?.label ?? "Unlisted image";
    }
    function g(a) {
      const i = [];
      return a.input_tokens !== void 0 && i.push(`${a.input_tokens} input`), a.output_tokens !== void 0 && i.push(`${a.output_tokens} output`), a.cached_tokens !== void 0 && i.push(`${a.cached_tokens} cached`), a.cache_write_tokens !== void 0 && i.push(`${a.cache_write_tokens} cache write`), a.reasoning_tokens !== void 0 && i.push(`${a.reasoning_tokens} reasoning`), a.cost_decimal !== void 0 && a.currency ? i.push(`${a.cost_decimal} ${a.currency}`) : a.cost_usd !== void 0 && i.push(`$${a.cost_usd}`), i.join(" · ");
    }
    return (a, i) => (l(), o("section", {
      ref_key: "detail",
      ref: W,
      class: "ac-form ac-detail"
    }, [
      L.value ? (l(), o("div", Mt, [...i[2] || (i[2] = [
        e("h1", null, "Run not found", -1),
        e("p", null, "This run does not exist or you do not have access to it.", -1)
      ])])) : k("", !0),
      V.value ? (l(), o("p", Wt, [
        D(r(V.value) + " ", 1),
        e("button", {
          type: "button",
          class: "ac-link kx-focus-outline",
          onClick: i[0] || (i[0] = //@ts-ignore
          (...q) => u(s) && u(s)(...q))
        }, "Retry")
      ])) : k("", !0),
      !n.value && !V.value && !L.value ? (l(), o("div", Jt, [
        x(u(P), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        i[3] || (i[3] = D(" Loading the task…", -1))
      ])) : n.value ? (l(), o(G, { key: 3 }, [
        e("header", Bt, [
          e("div", Ht, [
            e("div", jt, [
              e("span", {
                class: le(["kx-tag-sm ac-tone", n.value.status])
              }, "Session " + r(n.value.status), 3),
              n.value.options.report_outcome === !0 && !B(n.value) ? (l(), o("div", Gt, [
                e("span", {
                  class: le(["kx-tag-sm ac-tone", n.value.outcome])
                }, "Outcome: " + r(n.value.outcome ?? "no verdict"), 3),
                n.value.outcome_reason ? (l(), o("p", Ft, r(n.value.outcome_reason), 1)) : k("", !0)
              ])) : k("", !0)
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
            B(n.value) ? (l(), o("button", {
              key: 0,
              type: "button",
              class: "ac-btn danger kx-focus-halo",
              disabled: n.value.cancel_requested,
              onClick: H
            }, [
              x(u(P), { icon: "tabler:player-stop" }),
              D(" " + r(n.value.cancel_requested ? "Cancelling…" : "Cancel"), 1)
            ], 8, zt)) : k("", !0)
          ]),
          e("h1", Kt, r(n.value.prompt.split(`
`)[0]), 1),
          e("div", Qt, [
            e("span", null, [
              x(u(P), {
                icon: u(Se)(n.value.agent, u(M).agents)
              }, null, 8, ["icon"]),
              D(r(u(M).agents.find((q) => q.id === n.value?.agent)?.title ?? n.value.agent), 1)
            ]),
            e("span", null, r(ge(n.value.account_id)), 1),
            e("span", null, r(be(n.value.image_id)), 1),
            e("span", {
              title: u(Ce)(n.value.started_at || n.value.created_at)
            }, r(n.value.started_at ? "Started" : "Queued") + " " + r(u(Ee)(n.value.started_at || n.value.created_at, u(X))), 9, Xt),
            n.value.started_at ? (l(), o("span", Yt, r(u(Pe)(n.value, u(X))) + " " + r(B(n.value) ? "elapsed" : "duration"), 1)) : k("", !0),
            n.value.timeout_ms ? (l(), o("span", Zt, r(u(Ye)(n.value.timeout_ms)), 1)) : k("", !0),
            e("span", null, r(n.value.unattended ? "Unattended" : "Attended"), 1),
            n.value.workflow ? (l(), o("span", ea, "Workflow")) : k("", !0),
            n.value.workspace_id ? (l(), o("span", ta, r(se(n.value.workspace_id)), 1)) : k("", !0),
            re(n.value) ? (l(), o("span", aa, r(re(n.value)), 1)) : k("", !0),
            g(n.value.usage) ? (l(), o("span", la, r(g(n.value.usage)), 1)) : k("", !0)
          ])
        ]),
        x(Te, {
          class: "ac-detail-section",
          label: "Effective options"
        }, {
          default: ve(() => [
            e("pre", oa, r(JSON.stringify(n.value.options, null, 2)), 1),
            n.value.endpoint ? (l(), o("p", sa, r(n.value.endpoint.protocol) + " · " + r(n.value.endpoint.base_url) + " · " + r(n.value.endpoint.model), 1)) : k("", !0)
          ]),
          _: 1
        }),
        n.value.usage.models ? (l(), o("section", na, [
          i[4] || (i[4] = e("h3", null, "Usage by model", -1)),
          (l(!0), o(G, null, Z(n.value.usage.models, (q, ce) => (l(), o("p", {
            key: ce,
            class: "ac-muted"
          }, r(ce) + " · " + r(g(q)), 1))), 128))
        ])) : k("", !0),
        h.value ? (l(), o("p", ua, r(h.value), 1)) : k("", !0),
        e("section", ia, [
          e("div", ra, [
            i[5] || (i[5] = e("h3", { id: "ac-prompt-heading" }, "Prompt", -1)),
            E.value ? (l(), o("button", {
              key: 0,
              type: "button",
              class: "ac-link kx-focus-outline",
              "aria-expanded": $.value,
              "aria-controls": "ac-prompt-text",
              onClick: i[1] || (i[1] = (q) => $.value = !$.value)
            }, r($.value ? "Collapse prompt" : "Expand prompt"), 9, ca)) : k("", !0)
          ]),
          e("pre", {
            id: "ac-prompt-text",
            class: le(["ac-pre ac-prompt", { expanded: $.value || !E.value }])
          }, [
            e("span", null, r(n.value.prompt), 1)
          ], 2)
        ]),
        n.value.result ? (l(), o("section", da, [
          e("div", va, [
            e("h3", pa, r(n.value.status === "succeeded" ? "Result" : "Partial result"), 1),
            e("div", ka, [
              f.value ? (l(), o("button", {
                key: 0,
                type: "button",
                class: "ac-link kx-focus-outline",
                "aria-expanded": J.value,
                "aria-controls": "ac-result-text",
                onClick: ie
              }, r(J.value ? "Collapse result" : "Expand result"), 9, ma)) : k("", !0),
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
          p.value ? (l(), o("p", fa, r(p.value), 1)) : k("", !0),
          e("pre", {
            id: "ac-result-text",
            class: le(["ac-pre ac-result-text", { expanded: J.value }]),
            tabindex: "0",
            "aria-label": "Result"
          }, r(n.value.result), 3)
        ])) : k("", !0),
        n.value.error ? (l(), o("p", {
          key: 3,
          class: le({ "kx-err": !ee.value }),
          role: ee.value ? "status" : "alert"
        }, [
          D(r(n.value.error) + " ", 1),
          y.value ? (l(), o("small", ga, [
            e("code", null, r(y.value), 1)
          ])) : k("", !0)
        ], 10, ya)) : k("", !0),
        e("section", ba, [
          e("div", _a, [
            i[6] || (i[6] = e("h3", { id: "ac-log-heading" }, "Log", -1)),
            e("span", ha, r(C.value.length) + " events", 1)
          ]),
          U.value ? (l(), o("button", {
            key: 0,
            type: "button",
            class: "ac-link kx-focus-outline",
            disabled: b.value,
            onClick: t
          }, r(b.value ? "Loading…" : "Load earlier"), 9, $a)) : k("", !0),
          _.value ? (l(), o("button", {
            key: 1,
            type: "button",
            class: "ac-link kx-focus-outline",
            disabled: b.value,
            onClick: d
          }, "Latest", 8, xa)) : k("", !0),
          e("div", wa, [
            (l(!0), o(G, null, Z(C.value, (q) => (l(), o("div", {
              key: q.seq,
              class: le(["ac-event", q.kind])
            }, [
              e("span", Ca, r(q.kind), 1),
              e("pre", Ua, r(q.text), 1)
            ], 2))), 128)),
            B(n.value) && (n.value.status !== "queued" || !n.value.error) ? (l(), o("div", Va, r(n.value.status === "queued" ? "Waiting to start…" : "Working…"), 1)) : !ee.value && !C.value.length ? (l(), o("div", Ra, "No log events.")) : k("", !0)
          ])
        ])
      ], 64)) : k("", !0)
    ], 512));
  }
}), Ta = {
  key: 0,
  "aria-label": "Task details"
}, qa = { class: "ac-detail-back" }, Aa = {
  key: 1,
  class: "kx-loading"
}, Sa = { key: 2 }, Ea = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, Pa = {
  key: 1,
  class: "kx-empty"
}, Na = { class: "kx-empty-ico" }, Oa = { class: "kx-empty-sub" }, Da = {
  key: 2,
  class: "kx-empty"
}, Ma = {
  key: 3,
  class: "ac-run-list"
}, Wa = ["onClick"], Ja = { class: "ac-run-copy" }, Ba = { class: "ac-run-title-row" }, Ha = { class: "ac-run-title" }, ja = {
  key: 1,
  class: "kx-tag-sm ac-tone"
}, Ga = { class: "ac-run-meta" }, Fa = ["title"], za = { key: 0 }, Ka = {
  key: 4,
  class: "ac-load-more"
}, Qa = /* @__PURE__ */ pe({
  __name: "tasks",
  props: {
    query: {},
    runId: {}
  },
  emits: ["goto", "agentChanged", "count", "open", "close"],
  setup(I, { expose: A, emit: M }) {
    const n = Ne(), C = v([]), Q = I, U = M, b = ye(), S = v(!1), _ = v(!1);
    A({ open: () => {
      S.value = !0;
    } });
    const V = v([]), L = v([]), W = v([]), w = v([]), h = v(), R = v(!1), $ = v(""), J = qe(), T = v(!1);
    let p = 0, X = 1;
    async function E() {
      const t = [];
      let d;
      for (let c = 0; c < X; c++) {
        const H = await K.runs(d);
        if (!n() || (t.push(...H.runs), d = H.next_cursor, !d)) break;
      }
      return { runs: t, next_cursor: d };
    }
    const f = Ue(async () => {
      p++, T.value = !0;
      try {
        await De(
          () => Promise.all([K.accounts(), K.images(), E(), K.workspaces()]),
          ([t, d, , c]) => [...t, ...d, ...c.workspaces].map((H) => H.id),
          C,
          n,
          ([t, d, c, H]) => {
            V.value = t, L.value = d, w.value = c.runs, h.value = c.next_cursor, W.value = H.workspaces, R.value = !0, $.value = "";
          },
          () => {
            f();
          }
        );
      } catch (t) {
        n() && ($.value = ne(t, "Could not load tasks."));
      } finally {
        n() && (T.value = !1);
      }
    }, n), y = Ae.runs(() => {
      f();
    });
    Oe(() => C.value, () => {
      f();
    }), xe(f), he(y);
    const ee = v(!1);
    async function z() {
      if (!(!h.value || ee.value || T.value)) {
        ee.value = !0;
        try {
          const t = p, d = await K.runs(h.value);
          if (!n() || p !== t) return;
          const c = new Set(w.value.map((H) => H.id));
          w.value.push(...d.runs.filter((H) => !c.has(H.id))), h.value = d.next_cursor, X++;
        } catch (t) {
          n() && ($.value = ne(t, "Could not load more tasks."));
        } finally {
          n() && (ee.value = !1);
        }
      }
    }
    function N(t) {
      S.value = !1, U("open", t);
    }
    const Y = j(() => V.value.some((t) => t.usable && t.enabled)), F = j(() => w.value.filter((t) => [t.prompt_summary, t.status, t.agent, B(t.agent), s(t.account_id)].join(" ").toLowerCase().includes(Q.query.trim().toLowerCase())));
    fe(() => w.value.length, (t) => U("count", t));
    function B(t) {
      return b.value.agents.find((d) => d.id === t)?.title ?? t;
    }
    function m(t) {
      return L.value.find((d) => d.id === t)?.label ?? "Unlisted image";
    }
    function s(t) {
      return V.value.find((d) => d.id === t)?.label ?? "Unlisted account";
    }
    return (t, d) => I.runId ? (l(), o("section", Ta, [
      e("div", qa, [
        e("button", {
          type: "button",
          class: "ac-btn kx-focus-halo",
          onClick: d[0] || (d[0] = (c) => U("close"))
        }, [
          x(u(P), { icon: "tabler:arrow-left" }),
          d[9] || (d[9] = D(" Back to tasks", -1))
        ])
      ]),
      (l(), oe(La, {
        key: I.runId,
        "run-id": I.runId,
        accounts: V.value,
        images: L.value,
        workspaces: W.value
      }, null, 8, ["run-id", "accounts", "images", "workspaces"]))
    ])) : R.value ? (l(), o("div", Sa, [
      $.value ? (l(), o("p", Ea, [
        D(r($.value) + " ", 1),
        e("button", {
          class: "ac-link kx-focus-outline",
          type: "button",
          onClick: d[2] || (d[2] = //@ts-ignore
          (...c) => u(f) && u(f)(...c))
        }, "Retry")
      ])) : k("", !0),
      w.value.length ? F.value.length ? k("", !0) : (l(), o("div", Da, [...d[12] || (d[12] = [
        e("div", { class: "kx-empty-title" }, "No matches", -1),
        e("div", { class: "kx-empty-sub" }, "Try another task, agent or account.", -1)
      ])])) : (l(), o("div", Pa, [
        e("div", Na, [
          x(u(P), { icon: "tabler:terminal-2" })
        ]),
        d[11] || (d[11] = e("div", { class: "kx-empty-title" }, "No tasks yet", -1)),
        e("div", Oa, r(Y.value ? "Give a coding agent a task and follow its progress here." : "Add an account to give your coding agent a place to start."), 1),
        x(u($e), {
          label: Y.value ? "New task" : "Add account",
          onClick: d[3] || (d[3] = (c) => Y.value ? S.value = !0 : U("goto"))
        }, {
          icon: ve(() => [
            x(u(P), { icon: "tabler:plus" })
          ]),
          _: 1
        }, 8, ["label"])
      ])),
      F.value.length ? (l(), o("ul", Ma, [
        (l(!0), o(G, null, Z(F.value, (c) => (l(), o("li", {
          key: c.id,
          class: "ac-run"
        }, [
          e("button", {
            type: "button",
            class: "ac-run-main kx-focus-halo",
            onClick: (H) => U("open", c.id)
          }, [
            e("span", Ja, [
              e("span", Ba, [
                e("span", Ha, r(c.prompt_summary.split(`
`)[0]), 1),
                e("span", {
                  class: le(["kx-tag-sm ac-tone", c.status])
                }, "Session " + r(c.status), 3),
                c.outcome ? (l(), o("span", {
                  key: 0,
                  class: le(["kx-tag-sm ac-tone", c.outcome])
                }, "Outcome: " + r(c.outcome), 3)) : k("", !0),
                c.workflow ? (l(), o("span", ja, "Workflow")) : k("", !0)
              ]),
              e("span", Ga, [
                e("span", null, [
                  x(u(P), {
                    icon: u(Se)(c.agent, u(b).agents)
                  }, null, 8, ["icon"]),
                  D(r(B(c.agent)), 1)
                ]),
                e("span", null, r(s(c.account_id)), 1),
                e("span", null, r(m(c.image_id)), 1),
                e("span", {
                  title: u(Ce)(c.started_at || c.created_at)
                }, r(u(Ee)(c.started_at || c.created_at, u(J))), 9, Fa),
                c.started_at ? (l(), o("span", za, r(u(Pe)(c, u(J))) + " " + r(c.status === "running" ? "elapsed" : "duration"), 1)) : k("", !0)
              ])
            ]),
            x(u(P), {
              icon: "tabler:chevron-right",
              class: "ac-run-chevron ac-muted"
            })
          ], 8, Wa)
        ]))), 128))
      ])) : k("", !0),
      h.value ? (l(), o("div", Ka, [
        x(u($e), {
          label: "Load more",
          loading: ee.value,
          disabled: T.value,
          onClick: z
        }, null, 8, ["loading", "disabled"])
      ])) : k("", !0),
      S.value ? (l(), oe(Le, {
        key: 5,
        title: "New task",
        busy: _.value,
        wide: "",
        onClose: d[8] || (d[8] = (c) => S.value = !1)
      }, {
        default: ve(() => [
          x(Dt, {
            onBusy: d[4] || (d[4] = (c) => _.value = c),
            accounts: V.value,
            images: L.value,
            workspaces: W.value,
            onStarted: N,
            onCancel: d[5] || (d[5] = (c) => S.value = !1),
            onAgentChanged: d[6] || (d[6] = (c) => U("agentChanged", c)),
            onGoto: d[7] || (d[7] = (c, H) => U("goto", H))
          }, null, 8, ["accounts", "images", "workspaces"])
        ]),
        _: 1
      }, 8, ["busy"])) : k("", !0)
    ])) : (l(), o("div", Aa, [
      $.value ? (l(), o(G, { key: 0 }, [
        D(r($.value) + " ", 1),
        e("button", {
          class: "ac-link kx-focus-outline",
          type: "button",
          onClick: d[1] || (d[1] = //@ts-ignore
          (...c) => u(f) && u(f)(...c))
        }, "Retry")
      ], 64)) : (l(), o(G, { key: 1 }, [
        x(u(P), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        d[10] || (d[10] = D(" Loading tasks…", -1))
      ], 64))
    ]));
  }
}), Xa = ["aria-busy"], Ya = {
  key: 0,
  class: "kx-empty",
  role: "status"
}, Za = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, el = {
  key: 2,
  class: "kx-empty"
}, tl = {
  key: 3,
  class: "kx-empty"
}, al = {
  key: 4,
  class: "ac-list"
}, ll = { class: "ac-account-main" }, ol = { class: "ac-row-title" }, sl = { class: "ac-row-name" }, nl = { class: "ac-muted" }, ul = {
  key: 0,
  class: "ac-muted ac-mono"
}, il = { class: "ac-row-actions" }, rl = ["onClick"], cl = ["onClick"], dl = ["onClick"], vl = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, pl = ["disabled"], kl = { class: "ac-field" }, ml = { class: "ac-field" }, fl = ["value"], yl = { class: "ac-field" }, gl = ["value"], bl = {
  key: 0,
  class: "ac-field"
}, _l = ["value"], hl = { class: "ac-field" }, $l = ["value"], xl = { class: "ac-field" }, wl = ["value"], Cl = { class: "ac-field" }, Ul = ["value"], Vl = { class: "ac-field" }, Rl = { class: "ac-field" }, Il = { class: "ac-field" }, Ll = { class: "ac-field" }, Tl = { class: "ac-field" }, ql = {
  key: 2,
  class: "ac-check"
}, Al = ["checked"], Sl = { class: "ac-dialog-foot" }, El = ["disabled"], Pl = /* @__PURE__ */ pe({
  __name: "profiles",
  props: {
    query: {}
  },
  emits: ["count"],
  setup(I, { expose: A, emit: M }) {
    const n = Ne(), C = I, Q = M, U = ye(), b = v([]), S = v([]), _ = v([]), V = v([]), L = v([]), W = v(""), w = v(""), h = v(!0), R = v(!1), $ = v(0), J = v(!1), T = v(null), p = v(null), X = v(""), E = v(""), f = v(""), y = j(() => U.value.agents.find((m) => m.id === p.value?.agent)), ee = j(() => b.value.filter((m) => `${m.title} ${m.agent}`.toLowerCase().includes(C.query.toLowerCase()))), z = Ue(async () => {
      try {
        await De(
          () => Promise.all([K.profiles(), K.accounts(), K.images(), K.workspaces()]),
          ([m, s, t, d]) => [...m.map((c) => c.id), ...s.map((c) => c.id), ...t.map((c) => c.id), ...d.workspaces.map((c) => c.id)],
          S,
          n,
          ([m, s, t, d]) => {
            b.value = m, _.value = s, V.value = t, L.value = d.workspaces, Q("count", m.length), W.value = "";
          },
          () => {
            z();
          }
        );
      } catch (m) {
        n() && (W.value = ne(m, "Could not load profiles."));
      } finally {
        n() && (h.value = !1);
      }
    }, n);
    Oe(() => S.value, z), xe(z);
    function N(m, s = !1) {
      T.value = m && !s ? m.id : null, p.value = m ? {
        title: m.title + (s ? " copy" : ""),
        agent: m.agent,
        account_id: m.account_id ?? "",
        account_pool: [...m.account_pool ?? []],
        image_id: m.image_id,
        workspace_id: m.workspace_id ?? "",
        tools: m.tools ? JSON.parse(JSON.stringify(m.tools)) : void 0,
        repo_url: m.repo_url,
        repo_ref: m.repo_ref,
        run_timeout: m.run_timeout,
        options: JSON.parse(JSON.stringify(m.options)),
        unattended: m.unattended
      } : { title: "", agent: U.value.agents[0]?.id ?? "", image_id: "", options: {}, account_pool: [], account_id: "", workspace_id: "" }, X.value = m?.endpoint?.protocol ?? y.value?.endpoints[0] ?? "", E.value = m?.endpoint?.base_url ?? "", f.value = m?.endpoint?.model ?? "", $.value = 0, w.value = "";
    }
    function Y() {
      p.value && (p.value.account_id = "", p.value.account_pool = [], p.value.options = {}, X.value = y.value?.endpoints[0] ?? "", E.value = "", f.value = "");
    }
    async function F() {
      if (!(!p.value || R.value || $.value || J.value)) {
        R.value = !0, w.value = "";
        try {
          const m = { ...p.value, account_pool: p.value.account_id ? [] : p.value.account_pool };
          if (y.value?.endpoints.length ? m.endpoint = { protocol: X.value, base_url: E.value.trim(), model: f.value.trim() || void 0 } : T.value && b.value.some((s) => s.id === T.value && s.endpoint?.base_url) && (m.endpoint = { protocol: "", base_url: "" }), T.value ? await K.updateProfile(T.value, m) : await K.createProfile(m), !n()) return;
          p.value = null, await z();
        } catch (m) {
          n() && (w.value = ne(m, "Could not save the profile."));
        } finally {
          n() && (R.value = !1);
        }
      }
    }
    async function B(m) {
      if (await we.confirm({ header: "Delete profile", message: `Delete ${m.title}?`, acceptLabel: "Delete" }))
        try {
          await K.deleteProfile(m.id), await z();
        } catch (s) {
          n() && (W.value = ne(s, "Could not delete the profile."));
        }
    }
    return A({ open: N }), (m, s) => (l(), o("section", { "aria-busy": h.value }, [
      h.value ? (l(), o("p", Ya, "Loading profiles…")) : W.value ? (l(), o("div", Za, [
        D(r(W.value) + " ", 1),
        e("button", {
          type: "button",
          class: "ac-btn kx-focus-halo",
          "aria-label": "Retry profiles",
          onClick: s[0] || (s[0] = //@ts-ignore
          (...t) => u(z) && u(z)(...t))
        }, "Retry")
      ])) : b.value.length ? ee.value.length ? (l(), o("ul", al, [
        (l(!0), o(G, null, Z(ee.value, (t) => (l(), o("li", {
          key: t.id,
          class: "ac-row ac-account ac-hover-actions"
        }, [
          e("div", ll, [
            e("div", ol, [
              x(u(P), { icon: "tabler:robot" }),
              e("span", sl, r(t.title), 1)
            ]),
            e("p", nl, r(u(U).agents.find((d) => d.id === t.agent)?.title ?? t.agent) + " · " + r(t.endpoint?.model ?? t.options.model ?? "CLI default model"), 1),
            t.endpoint ? (l(), o("p", ul, r(t.endpoint.base_url), 1)) : k("", !0)
          ]),
          e("div", il, [
            e("button", {
              type: "button",
              class: "ac-icon-btn kx-focus-outline",
              "aria-label": "Duplicate profile",
              onClick: (d) => N(t, !0)
            }, [
              x(u(P), { icon: "tabler:copy" })
            ], 8, rl),
            t.writable ? (l(), o("button", {
              key: 0,
              type: "button",
              class: "ac-icon-btn kx-focus-outline",
              "aria-label": "Edit profile",
              onClick: (d) => N(t)
            }, [
              x(u(P), { icon: "tabler:pencil" })
            ], 8, cl)) : k("", !0),
            t.deletable ? (l(), o("button", {
              key: 1,
              type: "button",
              class: "ac-icon-btn kx-focus-outline",
              "aria-label": "Delete profile",
              onClick: (d) => B(t)
            }, [
              x(u(P), { icon: "tabler:trash" })
            ], 8, dl)) : k("", !0)
          ])
        ]))), 128))
      ])) : (l(), o("p", tl, "No matches.")) : (l(), o("p", el, "Create a profile to reuse agent and task settings.")),
      p.value ? (l(), oe(Le, {
        key: 5,
        title: T.value ? "Edit profile" : "Create profile",
        busy: R.value,
        onClose: s[19] || (s[19] = (t) => p.value = null)
      }, {
        default: ve(() => [
          e("form", {
            class: "ac-form",
            onSubmit: Ie(F, ["prevent"])
          }, [
            w.value ? (l(), o("p", vl, r(w.value), 1)) : k("", !0),
            e("fieldset", {
              class: "ac-form",
              disabled: R.value
            }, [
              e("label", kl, [
                s[20] || (s[20] = e("span", null, "Title", -1)),
                O(e("input", {
                  "onUpdate:modelValue": s[1] || (s[1] = (t) => p.value.title = t),
                  "aria-label": "Profile title",
                  class: "kx-focus-halo",
                  required: "",
                  maxlength: "200"
                }, null, 512), [
                  [te, p.value.title]
                ])
              ]),
              e("label", ml, [
                s[21] || (s[21] = e("span", null, "Agent", -1)),
                O(e("select", {
                  "onUpdate:modelValue": s[2] || (s[2] = (t) => p.value.agent = t),
                  class: "kx-focus-halo",
                  onChange: Y
                }, [
                  (l(!0), o(G, null, Z(u(U).agents, (t) => (l(), o("option", {
                    key: t.id,
                    value: t.id
                  }, r(t.title), 9, fl))), 128))
                ], 544), [
                  [ae, p.value.agent]
                ])
              ]),
              e("label", yl, [
                s[23] || (s[23] = e("span", null, "Account", -1)),
                O(e("select", {
                  "onUpdate:modelValue": s[3] || (s[3] = (t) => p.value.account_id = t),
                  class: "kx-focus-halo"
                }, [
                  s[22] || (s[22] = e("option", { value: "" }, "Auto balance", -1)),
                  (l(!0), o(G, null, Z(_.value.filter((t) => t.agent === p.value?.agent), (t) => (l(), o("option", {
                    key: t.id,
                    value: t.id
                  }, r(t.label), 9, gl))), 128))
                ], 512), [
                  [ae, p.value.account_id]
                ])
              ]),
              p.value.account_id ? k("", !0) : (l(), o("label", bl, [
                s[24] || (s[24] = e("span", null, "Account pool (empty uses all usable accounts)", -1)),
                O(e("select", {
                  "onUpdate:modelValue": s[4] || (s[4] = (t) => p.value.account_pool = t),
                  multiple: "",
                  class: "kx-focus-halo"
                }, [
                  (l(!0), o(G, null, Z(_.value.filter((t) => t.agent === p.value?.agent), (t) => (l(), o("option", {
                    key: t.id,
                    value: t.id
                  }, r(t.label), 9, _l))), 128))
                ], 512), [
                  [ae, p.value.account_pool]
                ])
              ])),
              e("label", hl, [
                s[26] || (s[26] = e("span", null, "Image", -1)),
                O(e("select", {
                  "onUpdate:modelValue": s[5] || (s[5] = (t) => p.value.image_id = t),
                  required: "",
                  class: "kx-focus-halo"
                }, [
                  s[25] || (s[25] = e("option", { value: "" }, "Choose an image", -1)),
                  (l(!0), o(G, null, Z(V.value.filter((t) => t.agents.includes(p.value?.agent ?? "")), (t) => (l(), o("option", {
                    key: t.id,
                    value: t.id
                  }, r(t.label), 9, $l))), 128))
                ], 512), [
                  [ae, p.value.image_id]
                ])
              ]),
              e("label", xl, [
                s[28] || (s[28] = e("span", null, "Workspace", -1)),
                O(e("select", {
                  "onUpdate:modelValue": s[6] || (s[6] = (t) => p.value.workspace_id = t),
                  class: "kx-focus-halo"
                }, [
                  s[27] || (s[27] = e("option", { value: "" }, "Scratch directory", -1)),
                  (l(!0), o(G, null, Z(L.value, (t) => (l(), o("option", {
                    key: t.id,
                    value: t.id
                  }, r(t.name), 9, wl))), 128))
                ], 512), [
                  [ae, p.value.workspace_id]
                ])
              ]),
              y.value?.endpoints.length ? (l(), o(G, { key: 1 }, [
                e("label", Cl, [
                  s[29] || (s[29] = e("span", null, "Endpoint protocol", -1)),
                  O(e("select", {
                    "onUpdate:modelValue": s[7] || (s[7] = (t) => X.value = t),
                    class: "kx-focus-halo"
                  }, [
                    (l(!0), o(G, null, Z(y.value.endpoints, (t) => (l(), o("option", {
                      key: t,
                      value: t
                    }, r(t), 9, Ul))), 128))
                  ], 512), [
                    [ae, X.value]
                  ])
                ]),
                e("label", Vl, [
                  s[30] || (s[30] = e("span", null, "Endpoint URL", -1)),
                  O(e("input", {
                    "onUpdate:modelValue": s[8] || (s[8] = (t) => E.value = t),
                    class: "kx-focus-halo",
                    placeholder: "Use account endpoint",
                    maxlength: "512"
                  }, null, 512), [
                    [te, E.value]
                  ])
                ]),
                e("label", Rl, [
                  s[31] || (s[31] = e("span", null, "Endpoint model", -1)),
                  O(e("input", {
                    "onUpdate:modelValue": s[9] || (s[9] = (t) => f.value = t),
                    class: "kx-focus-halo",
                    maxlength: "200"
                  }, null, 512), [
                    [te, f.value]
                  ])
                ])
              ], 64)) : k("", !0),
              e("label", Il, [
                s[32] || (s[32] = e("span", null, "Repository URL", -1)),
                O(e("input", {
                  "onUpdate:modelValue": s[10] || (s[10] = (t) => p.value.repo_url = t),
                  class: "kx-focus-halo",
                  maxlength: "2000"
                }, null, 512), [
                  [te, p.value.repo_url]
                ])
              ]),
              e("label", Ll, [
                s[33] || (s[33] = e("span", null, "Repository ref", -1)),
                O(e("input", {
                  "onUpdate:modelValue": s[11] || (s[11] = (t) => p.value.repo_ref = t),
                  class: "kx-focus-halo",
                  maxlength: "200"
                }, null, 512), [
                  [te, p.value.repo_ref]
                ])
              ]),
              e("label", Tl, [
                s[34] || (s[34] = e("span", null, "Run timeout", -1)),
                O(e("input", {
                  "onUpdate:modelValue": s[12] || (s[12] = (t) => p.value.run_timeout = t),
                  class: "kx-focus-halo",
                  placeholder: "Use configured timeout",
                  maxlength: "64"
                }, null, 512), [
                  [te, p.value.run_timeout]
                ])
              ]),
              y.value?.unattended ? (l(), o("label", ql, [
                e("input", {
                  checked: p.value.unattended !== !1,
                  onChange: s[13] || (s[13] = (t) => p.value.unattended = t.target.checked),
                  type: "checkbox",
                  class: "kx-focus-outline"
                }, null, 40, Al),
                s[35] || (s[35] = D("Unattended · skip permission prompts when the image allows it", -1))
              ])) : k("", !0),
              x(Me, {
                modelValue: p.value.tools,
                "onUpdate:modelValue": s[14] || (s[14] = (t) => p.value.tools = t),
                agent: p.value.agent,
                onInvalid: s[15] || (s[15] = (t) => J.value = t)
              }, null, 8, ["modelValue", "agent"]),
              y.value ? (l(), oe(We, {
                key: y.value.id,
                modelValue: p.value.options,
                "onUpdate:modelValue": s[16] || (s[16] = (t) => p.value.options = t),
                options: y.value.options,
                defaults: p.value.unattended !== !1 ? y.value.unattended : {},
                onInvalid: s[17] || (s[17] = (t) => $.value = t)
              }, null, 8, ["modelValue", "options", "defaults"])) : k("", !0),
              e("footer", Sl, [
                e("button", {
                  type: "button",
                  class: "ac-btn kx-focus-halo",
                  onClick: s[18] || (s[18] = (t) => p.value = null)
                }, "Cancel"),
                e("button", {
                  type: "submit",
                  class: "ac-btn primary kx-focus-halo",
                  disabled: R.value || !!$.value || J.value
                }, "Save", 8, El)
              ])
            ], 8, pl)
          ], 32)
        ]),
        _: 1
      }, 8, ["title", "busy"])) : k("", !0)
    ], 8, Xa));
  }
}), Nl = { class: "ac" }, Ol = {
  key: 1,
  class: "ac-bar"
}, Dl = {
  class: "ac-tabs",
  "aria-label": "Autocode views"
}, Ml = ["aria-pressed", "onClick"], Wl = ["href"], Jl = {
  key: 2,
  class: "kx-err"
}, Bl = {
  key: 3,
  class: "kx-loading"
}, Hl = {
  key: 0,
  class: "kx-empty"
}, jl = /* @__PURE__ */ pe({
  __name: "autocode",
  setup(I) {
    const A = Je(), M = Be(), n = v(null);
    fe(() => A.value?.route, () => {
      n.value = null;
    });
    const C = j(() => n.value ?? A.value?.route ?? ""), Q = j(() => {
      const E = /^\/?runs\/([^/]+)\/?$/.exec(C.value);
      try {
        return E ? decodeURIComponent(E[1]) : "";
      } catch {
        return "";
      }
    }), U = j(() => !!C.value && C.value !== "/" && !Q.value);
    function b(E) {
      _.value = "tasks", n.value = E, M("navigate", { path: E });
    }
    const S = [
      { id: "tasks", label: "Tasks", icon: "tabler:player-play" },
      { id: "profiles", label: "Profiles", icon: "tabler:robot" },
      { id: "accounts", label: "Accounts", icon: "tabler:key" }
    ], _ = v("tasks"), { catalog: V, error: L, load: W } = Ke(), w = v(""), h = v(0), R = v(null), $ = v(null), J = v(null), T = v("");
    async function p(E) {
      E && (T.value = E), _.value = "accounts", w.value = "", await Re(), J.value?.open();
    }
    function X() {
      _.value === "tasks" ? R.value?.open() : _.value === "profiles" ? $.value?.open() : J.value?.open();
    }
    return (E, f) => (l(), o("div", Nl, [
      !Q.value && !U.value ? (l(), oe(vt, {
        key: 0,
        title: "Autocode",
        subtitle: "Run coding agents with your accounts and workspaces.",
        count: `${h.value} ${_.value === "tasks" ? "task" : _.value === "profiles" ? "profile" : "account"}${h.value === 1 ? "" : "s"}`,
        action: _.value === "tasks" ? "New task" : _.value === "profiles" ? "Create profile" : "Add account",
        query: w.value,
        "onUpdate:query": f[0] || (f[0] = (y) => w.value = y),
        placeholder: _.value === "tasks" ? "Search tasks…" : _.value === "profiles" ? "Search profiles…" : "Search accounts…",
        onCreate: X
      }, null, 8, ["count", "action", "query", "placeholder"])) : k("", !0),
      !Q.value && !U.value ? (l(), o("div", Ol, [
        e("nav", Dl, [
          (l(), o(G, null, Z(S, (y) => e("button", {
            key: y.id,
            type: "button",
            class: le(["ac-tab kx-focus-outline", { active: _.value === y.id }]),
            "aria-pressed": _.value === y.id,
            onClick: (ee) => {
              _.value !== y.id && (_.value = y.id, w.value = "", h.value = 0);
            }
          }, [
            x(u(P), {
              icon: y.icon
            }, null, 8, ["icon"]),
            D(" " + r(y.label), 1)
          ], 10, Ml)), 64))
        ]),
        u(V)?.settings_path && (u(V).can_images || u(V).can_workspaces || u(V).can_prune) ? (l(), o("a", {
          key: 0,
          class: "ac-link kx-focus-outline",
          href: u(V).settings_path,
          onClick: f[1] || (f[1] = Ie((y) => u(we).navigate(u(V).settings_path), ["prevent"]))
        }, "Images, workspaces and Docker", 8, Wl)) : k("", !0)
      ])) : k("", !0),
      u(L) && !u(V) ? (l(), o("p", Jl, [
        D(r(u(L)) + " ", 1),
        e("button", {
          class: "ac-link kx-focus-outline",
          type: "button",
          onClick: f[2] || (f[2] = //@ts-ignore
          (...y) => u(W) && u(W)(...y))
        }, "Retry")
      ])) : u(V) ? (l(), o("main", {
        key: 4,
        class: le(["ac-body", { "ac-detail-page": Q.value || U.value }])
      }, [
        U.value ? (l(), o("div", Hl, [
          f[11] || (f[11] = e("h1", null, "Run not found", -1)),
          e("button", {
            type: "button",
            class: "ac-btn kx-focus-halo",
            onClick: f[3] || (f[3] = (y) => b(""))
          }, "Back to tasks")
        ])) : Q.value || _.value === "tasks" ? (l(), oe(Qa, {
          key: 1,
          ref_key: "tasks",
          ref: R,
          query: w.value,
          "run-id": Q.value,
          onOpen: f[4] || (f[4] = (y) => b("runs/" + encodeURIComponent(y))),
          onClose: f[5] || (f[5] = (y) => b("")),
          onCount: f[6] || (f[6] = (y) => h.value = y),
          onAgentChanged: f[7] || (f[7] = (y) => T.value = y),
          onGoto: p
        }, null, 8, ["query", "run-id"])) : _.value === "profiles" ? (l(), oe(Pl, {
          key: 2,
          ref_key: "profiles",
          ref: $,
          query: w.value,
          onCount: f[8] || (f[8] = (y) => h.value = y)
        }, null, 8, ["query"])) : (l(), oe(Qe, {
          key: 3,
          ref_key: "accounts",
          ref: J,
          query: w.value,
          "selected-agent": T.value,
          onCount: f[9] || (f[9] = (y) => h.value = y)
        }, null, 8, ["query", "selected-agent"]))
      ], 2)) : (l(), o("div", Bl, [
        x(u(P), {
          icon: "tabler:loader-2",
          class: "spin"
        }),
        f[10] || (f[10] = D(" Loading…", -1))
      ]))
    ]));
  }
}), Zl = {
  rootComponent: jl,
  plugins: [He]
};
export {
  Zl as mountConfig
};
