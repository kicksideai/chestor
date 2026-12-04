import { defineComponent as se, computed as b, ref as y, onUnmounted as ne, watch as D, openBlock as s, createElementBlock as n, Fragment as E, toDisplayString as v, createCommentVNode as d, createElementVNode as o, withDirectives as w, renderList as G, vModelSelect as Q, createVNode as J, unref as q, createTextVNode as C, withModifiers as W, normalizeClass as oe, vModelText as O } from "vue";
import { Icon as B } from "@iconify/vue";
import { u as ue, a as ie } from "./wc-runtime-CvWl7e3g.js";
import { d as de } from "./driver-account-types-Db5jK_TT.js";
const re = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, ve = {
  key: 1,
  class: "da"
}, ce = {
  key: 0,
  class: "kx-card-head"
}, pe = { class: "kx-card-name" }, fe = { class: "da-field" }, be = ["disabled"], me = ["value"], ye = {
  key: 1,
  class: "da-notice",
  role: "note"
}, ke = { key: 0 }, _e = ["disabled"], he = { key: 1 }, ge = {
  key: 3,
  class: "da-field"
}, xe = { class: "da-lbl" }, we = {
  key: 0,
  class: "da-opt"
}, Ce = ["disabled", "placeholder"], Se = ["disabled", "placeholder"], Ae = {
  key: 4,
  class: "kx-err",
  role: "alert"
}, De = { class: "da-field" }, Ue = ["disabled"], Ve = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, Ee = {
  key: 0,
  class: "da-pair"
}, Oe = {
  key: 0,
  class: "da-field"
}, Ne = ["disabled"], Te = ["value"], $e = { class: "da-field" }, je = ["disabled"], Le = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, Pe = { class: "da-field" }, Ie = ["disabled"], Ke = {
  key: 6,
  class: "kx-err",
  role: "alert"
}, Me = { class: "da-foot" }, Je = ["disabled"], qe = {
  key: 7,
  class: "kx-err inline",
  role: "alert"
}, Ge = /* @__PURE__ */ se({
  __name: "driver-account",
  setup(Be) {
    const z = ue(), X = ie(), P = b(() => de.safeParse(z.value.config)), t = b(() => P.value.success ? P.value.data : null), R = b(() => z.value.config && !P.value.success ? "Account form configuration is invalid." : ""), u = b(() => t.value?.driver ?? null), r = b(() => t.value?.account), N = b(() => u.value?.id === "claude"), I = b(() => !r.value || p.value !== r.value.credential_kind), p = y(""), _ = y(""), T = y(!1), c = y(""), k = y(""), g = y(""), U = y(""), S = y(""), V = y(!1), f = y("");
    let h = 0;
    ne(() => {
      h++;
    });
    const i = b(() => u.value?.credentials.find((a) => a.id === p.value) ?? null);
    function F() {
      const a = u.value?.credentials, e = t.value?.initialKind;
      return a?.find((l) => l.id === e)?.id ?? a?.find((l) => !l.subscription && !l.file)?.id ?? a?.[0]?.id ?? "";
    }
    const Y = b(() => u.value?.credentials.some((a) => !a.file && !a.subscription) === !0), K = b(() => !!i.value && !i.value.file && !i.value.subscription && (u.value?.endpoints.length ?? 0) > 0), $ = (a) => new TextEncoder().encode(a).length, m = b(() => {
      const a = {}, e = t.value?.limits;
      e && $(_.value.trim()) > e.label_bytes && (a.label = `Label exceeds ${e.label_bytes} bytes.`);
      const l = c.value.trim();
      if (e && $(l) > e.secret_bytes) a.secret = `Credential exceeds ${e.secret_bytes} bytes.`;
      else if (l && i.value?.format === "single_line" && /[\r\n]/.test(l)) a.secret = "Credential must be a single line.";
      else if (l && i.value?.format === "json_object")
        try {
          const A = JSON.parse(l);
          (!A || typeof A != "object" || Array.isArray(A)) && (a.secret = "Credential must be a JSON object.");
        } catch {
          a.secret = "Credential must be a JSON object.";
        }
      const x = g.value.trim();
      return K.value && x && (e && $(x) > e.endpoint_url_bytes && (a.endpoint = `Endpoint URL exceeds ${e.endpoint_url_bytes} bytes.`), e && $(U.value.trim()) > e.endpoint_model_bytes && (a.model = `Model exceeds ${e.endpoint_model_bytes} bytes.`)), a;
    });
    D(() => u.value?.id, () => {
      const a = u.value;
      p.value = F(), S.value = a?.endpoints[0] ?? "", j(!0);
    }, { immediate: !0 }), D(p, () => {
      S.value = u.value?.endpoints[0] ?? "", j();
    }, { flush: "sync" }), D(() => t.value?.busy, (a) => {
      a && h++;
    }, { flush: "sync" }), D(() => JSON.stringify(t.value?.account), () => {
      p.value = r.value?.credential_kind ?? F(), j();
    }, { immediate: !0 }), D(() => t.value?.saved, (a, e) => {
      a !== e && j();
    });
    function j(a = !1) {
      h++, V.value = !1, (!a || !T.value) && (T.value = !1, _.value = r.value?.label ?? H()), c.value = "", k.value = "";
      const e = p.value === r.value?.credential_kind ? r.value.endpoint : void 0;
      g.value = e?.base_url ?? "", U.value = e?.model ?? "", S.value = e?.protocol ?? u.value?.endpoints[0] ?? "", f.value = "";
    }
    function H() {
      return [u.value?.title, i.value?.label].filter(Boolean).join(" ");
    }
    D(() => [u.value?.title, i.value?.label], () => {
      T.value || (_.value = r.value?.label ?? H());
    });
    function Z(a) {
      return a.split("/").pop() ?? a;
    }
    async function ee(a) {
      if (V.value = !1, t.value?.busy) return;
      const e = a.dataTransfer?.files?.[0];
      if (!e) return;
      const l = t.value?.limits?.secret_bytes;
      if (l && e.size > l) {
        f.value = `${e.name} exceeds the ${l}-byte credential limit.`;
        return;
      }
      const x = u.value?.credentials.find((L) => L.file && Z(L.file) === e.name);
      if (r.value && !N.value && x && x.id !== r.value.credential_kind) {
        f.value = "A different credential kind requires a new account.";
        return;
      }
      x && (p.value = x.id);
      const A = ++h;
      try {
        const L = await e.text();
        if (A !== h || t.value?.busy) return;
        c.value = L.trim(), k.value = e.name, f.value = "";
      } catch {
        A === h && (f.value = "Could not read the credential file. Try dropping it again.");
      }
    }
    function le(a) {
      a.clipboardData && (a.preventDefault(), c.value = a.clipboardData.getData("text"), M());
    }
    function M() {
      h++, k.value = "", f.value = "";
    }
    function ae() {
      h++, c.value = "", k.value = "", f.value = "";
    }
    function te() {
      f.value = "";
      const a = u.value, e = i.value;
      if (r.value && !N.value && p.value !== r.value.credential_kind) {
        f.value = "A different credential kind requires a new account.";
        return;
      }
      if (!a || !e || t.value?.busy || Object.keys(m.value).length || !_.value.trim() || I.value && !c.value.trim()) return;
      const l = K.value && g.value.trim() ? { protocol: S.value, base_url: g.value.trim(), model: U.value.trim() || void 0 } : void 0;
      X("submit", { agent: a.id, credential_kind: e.id, label: _.value.trim(), secret: c.value.trim(), endpoint: l });
    }
    return (a, e) => (s(), n(E, null, [
      R.value ? (s(), n("p", re, v(R.value), 1)) : d("", !0),
      u.value ? (s(), n("section", ve, [
        t.value?.guided ? d("", !0) : (s(), n("div", ce, [
          o("div", pe, v(r.value ? "Edit" : "Add a") + " " + v(u.value.title) + " account", 1)
        ])),
        o("label", fe, [
          e[10] || (e[10] = o("span", { class: "da-lbl" }, "Credential", -1)),
          w(o("select", {
            disabled: t.value?.busy || !!r.value && !N.value,
            "onUpdate:modelValue": e[0] || (e[0] = (l) => p.value = l),
            class: "da-input kx-focus-halo"
          }, [
            (s(!0), n(E, null, G(u.value.credentials, (l) => (s(), n("option", {
              key: l.id,
              value: l.id
            }, v(l.label), 9, me))), 128))
          ], 8, be), [
            [Q, p.value]
          ])
        ]),
        i.value?.subscription && !t.value?.guided ? (s(), n("p", ye, [
          J(q(B), { icon: "tabler:alert-triangle" }),
          o("span", null, [
            e[11] || (e[11] = o("strong", null, "Personal use only.", -1)),
            e[12] || (e[12] = C(" A subscription login is for your own personal use. Running it through this tool for anyone else is not compliant with the provider's terms, and the provider may restrict or suspend the account. Only you run on it. ", -1)),
            Y.value ? (s(), n(E, { key: 0 }, [
              C("Use an official API key or your own endpoint for production or multiple users.")
            ], 64)) : d("", !0)
          ])
        ])) : d("", !0),
        !t.value?.guided || i.value?.file ? (s(), n("div", {
          key: 2,
          class: oe(["da-drop", { over: V.value, filled: !!k.value }]),
          onDragover: e[1] || (e[1] = W((l) => V.value = !t.value?.busy, ["prevent"])),
          onDragleave: e[2] || (e[2] = (l) => V.value = !1),
          onDrop: W(ee, ["prevent"])
        }, [
          J(q(B), {
            icon: k.value ? "tabler:file-check" : "tabler:file-upload"
          }, null, 8, ["icon"]),
          k.value ? (s(), n("span", ke, [
            C(v(k.value) + " loaded. ", 1),
            o("button", {
              type: "button",
              class: "da-link kx-focus-outline",
              onClick: ae,
              disabled: t.value?.busy
            }, "Clear", 8, _e)
          ])) : (s(), n("span", he, "Drop " + v(i.value?.file ? "~/" + i.value.file : "a file with the value") + " here, or paste below.", 1))
        ], 34)) : d("", !0),
        k.value ? d("", !0) : (s(), n("label", ge, [
          o("span", xe, [
            C(v(i.value?.file ? "Login file content" : t.value?.guided ? i.value?.label : "Value"), 1),
            r.value && !I.value ? (s(), n("span", we, " · leave empty to keep the credential")) : d("", !0)
          ]),
          t.value?.guided || N.value && p.value === "env:CLAUDE_CODE_OAUTH_TOKEN" ? w((s(), n("input", {
            key: 0,
            disabled: t.value?.busy,
            "onUpdate:modelValue": e[3] || (e[3] = (l) => c.value = l),
            onPaste: le,
            onInput: M,
            type: "password",
            autocomplete: "new-password",
            spellcheck: "false",
            class: "da-input kx-focus-halo",
            placeholder: i.value?.hint
          }, null, 40, Ce)), [
            [O, c.value]
          ]) : w((s(), n("textarea", {
            key: 1,
            disabled: t.value?.busy,
            "onUpdate:modelValue": e[4] || (e[4] = (l) => c.value = l),
            onInput: M,
            rows: "4",
            class: "da-input da-mono kx-focus-halo",
            placeholder: i.value?.hint
          }, null, 40, Se)), [
            [O, c.value]
          ])
        ])),
        m.value.secret ? (s(), n("small", Ae, v(m.value.secret), 1)) : d("", !0),
        K.value ? (s(), n(E, { key: 5 }, [
          o("label", De, [
            e[13] || (e[13] = o("span", { class: "da-lbl" }, [
              C("Custom endpoint "),
              o("span", { class: "da-opt" }, "optional")
            ], -1)),
            w(o("input", {
              disabled: t.value?.busy,
              "onUpdate:modelValue": e[5] || (e[5] = (l) => g.value = l),
              class: "da-input da-mono kx-focus-halo",
              placeholder: "http://api.example.com:8000/v1 - empty uses the vendor's API"
            }, null, 8, Ue), [
              [O, g.value]
            ]),
            m.value.endpoint ? (s(), n("small", Ve, v(m.value.endpoint), 1)) : d("", !0),
            e[14] || (e[14] = o("small", { class: "da-hint" }, "Send this account's tasks to a gateway or a model server you operate; the key authenticates to it.", -1))
          ]),
          g.value.trim() ? (s(), n("div", Ee, [
            u.value.endpoints.length > 1 ? (s(), n("label", Oe, [
              e[15] || (e[15] = o("span", { class: "da-lbl" }, "Protocol", -1)),
              w(o("select", {
                disabled: t.value?.busy,
                "onUpdate:modelValue": e[6] || (e[6] = (l) => S.value = l),
                class: "da-input kx-focus-halo"
              }, [
                (s(!0), n(E, null, G(u.value.endpoints, (l) => (s(), n("option", {
                  key: l,
                  value: l
                }, v(l), 9, Te))), 128))
              ], 8, Ne), [
                [Q, S.value]
              ])
            ])) : d("", !0),
            o("label", $e, [
              e[16] || (e[16] = o("span", { class: "da-lbl" }, [
                C("Model "),
                o("span", { class: "da-opt" }, "when the endpoint serves several")
              ], -1)),
              w(o("input", {
                disabled: t.value?.busy,
                "onUpdate:modelValue": e[7] || (e[7] = (l) => U.value = l),
                class: "da-input da-mono kx-focus-halo",
                placeholder: "qwen3-coder"
              }, null, 8, je), [
                [O, U.value]
              ]),
              m.value.model ? (s(), n("small", Le, v(m.value.model), 1)) : d("", !0)
            ])
          ])) : d("", !0)
        ], 64)) : d("", !0),
        o("label", Pe, [
          e[17] || (e[17] = o("span", { class: "da-lbl" }, "Label", -1)),
          w(o("input", {
            disabled: t.value?.busy,
            "onUpdate:modelValue": e[8] || (e[8] = (l) => _.value = l),
            class: "da-input kx-focus-halo",
            onInput: e[9] || (e[9] = (l) => T.value = !0)
          }, null, 40, Ie), [
            [O, _.value]
          ])
        ]),
        m.value.label ? (s(), n("small", Ke, v(m.value.label), 1)) : d("", !0),
        o("div", Me, [
          e[18] || (e[18] = o("small", { class: "da-hint" }, "Checked against the credential's format, kept in the account's private context, never shown again.", -1)),
          o("button", {
            type: "button",
            class: "da-btn kx-focus-halo",
            disabled: t.value?.busy || Object.keys(m.value).length > 0 || !i.value || !_.value.trim() || I.value && !c.value.trim(),
            onClick: te
          }, [
            J(q(B), { icon: "tabler:key" }),
            C(" " + v(t.value?.guided && !r.value ? t.value.busy ? "Testing credential…" : "Test and save" : t.value?.busy ? "Saving…" : "Save account"), 1)
          ], 8, Je)
        ]),
        f.value || t.value?.error ? (s(), n("p", qe, v(f.value || t.value?.error), 1)) : d("", !0)
      ])) : d("", !0)
    ], 64));
  }
});
export {
  Ge as default
};
