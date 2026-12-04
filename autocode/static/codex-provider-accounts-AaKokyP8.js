import { defineComponent as F, ref as y, computed as q, onBeforeUnmount as Y, openBlock as o, createElementBlock as w, Fragment as U, createElementVNode as i, toDisplayString as P, createVNode as s, unref as l, withCtx as r, createTextVNode as G, createBlock as m, createCommentVNode as V, resolveDynamicComponent as j } from "vue";
import { a as S, A as z, _ as H } from "./Disclosure.vue_vue_type_script_setup_true_lang-TdBeipnD.js";
import { _ as J } from "./provider-accounts.vue_vue_type_script_setup_true_lang-Cqwq54d_.js";
import { Icon as N } from "@iconify/vue";
import { s as B, h as A } from "./accounts.vue_vue_type_script_setup_true_lang-CEw4pLe3.js";
import { s as K } from "./index-Cta-bPsz.js";
const L = {
  class: "ac-stack",
  "aria-label": "ChatGPT sign-in"
}, Q = { class: "ac-device-code" }, X = {
  class: "ac-muted",
  role: "status"
}, Z = { class: "ac-setup-actions" }, ee = {
  key: 0,
  class: "ac-field"
}, ae = { class: "ac-setup-actions" }, te = /* @__PURE__ */ F({
  __name: "codex-device-setup",
  props: {
    account: {},
    labelBytes: {}
  },
  emits: ["busy", "saved"],
  setup(b, { emit: _ }) {
    const k = b, f = _, u = y(k.account?.label ?? "Codex"), n = y(), a = y("start"), C = q(() => !!n.value), T = q(() => !!u.value.trim() && new TextEncoder().encode(u.value.trim()).length <= (k.labelBytes ?? 200)), d = y(""), h = y("");
    let g, v = !1, p = !1, D = !1;
    const $ = {
      expired: "The code expired. Start again for a new one.",
      denied: "ChatGPT declined the request. Start again when you are ready to approve it.",
      cancelled: "Sign-in was cancelled. You can start again at any time.",
      unavailable: "Could not reach ChatGPT. Try signing in again shortly.",
      save_failed: "ChatGPT approved the request, but the account could not be saved. Start again.",
      busy: "Another sign-in request is finishing. Try again shortly."
    }, I = q(() => {
      if (h.value) return h.value;
      const e = a.value;
      return e in $ ? $[e] : "";
    });
    function x(e) {
      a.value = e, n.value = void 0, f("busy", !1), e === "ready" && f("saved");
    }
    function E(e) {
      clearTimeout(g), g = setTimeout(() => {
        O();
      }, e * 1e3);
    }
    async function O() {
      const e = n.value;
      if (!e || v || D) return;
      const t = p ? "cancel" : "poll";
      D = !0;
      try {
        const c = await S.codexDevice({ action: t, ticket: e.ticket });
        if (v || n.value !== e) return;
        "retry_after" in c ? (a.value = p ? "cancelling" : c.state, E(p && t === "poll" ? 0 : c.retry_after)) : x(c.state);
      } catch (c) {
        !v && n.value === e && (p && t === "poll" ? E(0) : (h.value = c instanceof z ? c.message : "", x("unavailable")));
      } finally {
        D = !1;
      }
    }
    async function R() {
      if (!(v || !T.value || a.value === "starting" || C.value || a.value === "rate_limited")) {
        p = !1, d.value = "", h.value = "", a.value = "starting", f("busy", !0);
        try {
          const e = await S.codexDevice({ action: "start", label: u.value.trim(), account_id: k.account?.id });
          if (v) {
            "ticket" in e && S.codexDevice({ action: "cancel", ticket: e.ticket }).catch(() => {
            });
            return;
          }
          "ticket" in e ? (n.value = e, a.value = "waiting", E(e.retry_after)) : (x(e.state), e.state === "rate_limited" && (g = setTimeout(() => {
            a.value = "start";
          }, e.retry_after * 1e3)));
        } catch (e) {
          v || (h.value = e instanceof z ? e.message : "", x("unavailable"));
        }
      }
    }
    function W() {
      clearTimeout(g), p = !0, a.value = "cancelling", O();
    }
    async function M() {
      if (n.value)
        try {
          await navigator.clipboard.writeText(n.value.user_code), d.value = "Code copied";
        } catch {
          d.value = "Select the code to copy it.";
        }
    }
    return Y(() => {
      v = !0, clearTimeout(g), n.value && S.codexDevice({ action: "cancel", ticket: n.value.ticket }).catch(() => {
      });
    }), (e, t) => (o(), w("section", L, [
      C.value && n.value ? (o(), w(U, { key: 0 }, [
        t[1] || (t[1] = i("ol", { class: "ac-setup-steps" }, [
          i("li", null, "Open ChatGPT in a new tab and sign in with the account you want to use."),
          i("li", null, "Enter this code to approve access for Codex.")
        ], -1)),
        i("div", Q, [
          i("code", null, P(n.value.user_code), 1),
          s(l(B), {
            label: "Copy code",
            text: "",
            severity: "secondary",
            size: "small",
            onClick: M
          }, {
            icon: r(() => [
              s(l(N), {
                icon: "tabler:copy",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }),
          i("span", X, P(d.value), 1)
        ]),
        i("div", Z, [
          s(l(B), {
            as: "a",
            label: "Open ChatGPT",
            href: n.value.verification_url,
            target: "_blank",
            rel: "noopener noreferrer"
          }, {
            icon: r(() => [
              s(l(N), {
                icon: "tabler:external-link",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["href"]),
          s(l(B), {
            text: "",
            severity: "secondary",
            label: "Cancel sign-in",
            disabled: a.value === "cancelling",
            onClick: W
          }, null, 8, ["disabled"])
        ]),
        s(l(A), {
          severity: "info",
          closable: !1,
          role: "status"
        }, {
          default: r(() => [
            G(P(a.value === "cancelling" ? "Cancelling sign-in…" : a.value === "rate_limited" ? "ChatGPT asked us to slow down. We’ll check again shortly." : "Waiting for approval in ChatGPT…"), 1)
          ]),
          _: 1
        })
      ], 64)) : a.value === "ready" ? (o(), m(l(A), {
        key: 1,
        severity: "success",
        closable: !1,
        role: "status"
      }, {
        default: r(() => [...t[2] || (t[2] = [
          G(" Codex is ready to run tasks with this ChatGPT account. ", -1)
        ])]),
        _: 1
      })) : (o(), w(U, { key: 2 }, [
        t[5] || (t[5] = i("p", { class: "ac-hint" }, "Connect your personal ChatGPT account to run tasks with Codex. Enable device code authorization in ChatGPT security settings if asked.", -1)),
        b.account ? V("", !0) : (o(), w("label", ee, [
          t[3] || (t[3] = i("span", null, "Account name", -1)),
          s(l(K), {
            modelValue: u.value,
            "onUpdate:modelValue": t[0] || (t[0] = (c) => u.value = c),
            disabled: a.value === "starting",
            autocomplete: "off"
          }, null, 8, ["modelValue", "disabled"])
        ])),
        I.value ? (o(), m(l(A), {
          key: 1,
          severity: a.value === "cancelled" ? "secondary" : "warn",
          closable: !1,
          role: "status"
        }, {
          default: r(() => [
            G(P(I.value), 1)
          ]),
          _: 1
        }, 8, ["severity"])) : V("", !0),
        a.value === "rate_limited" ? (o(), m(l(A), {
          key: 2,
          severity: "warn",
          closable: !1,
          role: "status"
        }, {
          default: r(() => [...t[4] || (t[4] = [
            G("ChatGPT asked us to slow down. Try again in a moment.", -1)
          ])]),
          _: 1
        })) : V("", !0),
        i("div", ae, [
          s(l(B), {
            label: b.account ? "Reconnect with ChatGPT" : "Sign in with ChatGPT",
            disabled: !T.value || a.value === "rate_limited",
            loading: a.value === "starting",
            onClick: R
          }, {
            icon: r(() => [
              s(l(N), {
                icon: "tabler:brand-openai",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["label", "disabled", "loading"])
        ])
      ], 64))
    ]));
  }
}), re = /* @__PURE__ */ F({
  __name: "codex-provider-accounts",
  setup(b) {
    const _ = y(!1);
    return (k, f) => (o(), m(J, { provider: "codex" }, {
      setup: r(({ account: u, labelBytes: n, busy: a, saved: C, credential: T }) => [
        s(te, {
          account: u,
          "label-bytes": n,
          onBusy: (d) => {
            _.value = d, a(d);
          },
          onSaved: C
        }, null, 8, ["account", "label-bytes", "onBusy", "onSaved"]),
        _.value ? V("", !0) : (o(), m(H, {
          key: 0,
          class: "ac-advanced-credential",
          label: "Advanced · Paste a credential"
        }, {
          default: r(() => [
            f[0] || (f[0] = i("p", { class: "ac-hint" }, "Use an OpenAI API key or upload the login file from an existing Codex installation.", -1)),
            (o(), m(j(T)))
          ]),
          _: 2
        }, 1024))
      ]),
      _: 1
    }));
  }
});
export {
  re as default
};
