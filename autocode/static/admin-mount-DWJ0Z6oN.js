import { b as pe, s as Pe, B as je, f as ze, p as Ke, M as xe, c as Ce, d as _e, u as qe, a as Ge, P as We } from "./wc-runtime-CvWl7e3g.js";
import { defineComponent as X, useId as He, openBlock as l, createElementBlock as d, unref as y, normalizeClass as ae, createElementVNode as r, createTextVNode as O, toDisplayString as C, createCommentVNode as b, renderSlot as H, computed as F, ref as w, watch as ee, createBlock as T, resolveDynamicComponent as re, normalizeProps as Ze, guardReactiveProps as Ye, createSlots as Je, withCtx as te, Fragment as z, renderList as J, createVNode as M, withDirectives as j, vModelText as Q, createStaticVNode as Qe, vModelCheckbox as Xe, onUnmounted as Me, mergeProps as W, resolveComponent as Ie, normalizeStyle as et, toHandlers as ce, withModifiers as tt, vShow as de, nextTick as Se } from "vue";
import { host as le, loadByTagName as nt, config as at, on as it } from "@wippy-fe/proxy";
import { Icon as R } from "@iconify/vue";
import { s as ne, u as ke, _ as Ve, a as he, b as st, c as rt, d as De, p as lt, e as ot, f as ut } from "./accounts.vue_vue_type_script_setup_true_lang-DxbwD_vb.js";
import { a as Z, e as Y, u as Ue, b as ct, s as me, r as Te, p as dt, c as $e, _ as Ee, d as pt } from "./Disclosure.vue_vue_type_script_setup_true_lang-DAOy_bbT.js";
import { s as Re, a as mt } from "./index-8NypO1zb.js";
const ft = ["aria-labelledby"], ht = { class: "kx-railhead" }, vt = ["id"], bt = { key: 0 }, gt = { class: "kx-railhead-acts" }, yt = { class: "kx-rail-body" }, kt = /* @__PURE__ */ X({
  __name: "ListRail",
  props: {
    title: {},
    count: {},
    settings: { type: Boolean }
  },
  setup(t) {
    const e = He();
    return (n, a) => (l(), d("aside", {
      class: ae(["kx-rail", { "kx-settings-list-rail": t.settings }]),
      "aria-labelledby": y(e)
    }, [
      r("div", ht, [
        r("span", {
          id: y(e),
          class: "kx-railhead-title"
        }, [
          O(C(t.title), 1),
          t.count !== void 0 ? (l(), d("b", bt, C(t.count), 1)) : b("", !0)
        ], 8, vt),
        r("div", gt, [
          H(n.$slots, "actions")
        ])
      ]),
      H(n.$slots, "toolbar"),
      r("div", yt, [
        H(n.$slots, "default")
      ])
    ], 10, ft));
  }
}), $t = ["aria-label"], wt = {
  key: 0,
  class: "kx-settings-rail-group"
}, xt = ["aria-current", "onClick"], Ct = { class: "kx-settings-rail-label" }, _t = /* @__PURE__ */ X({
  __name: "SettingsRail",
  props: {
    label: {},
    title: {},
    count: {},
    value: {},
    groups: {},
    leadingItem: {}
  },
  emits: ["update:value"],
  setup(t) {
    const e = t, n = F(() => e.leadingItem ? [{ items: [e.leadingItem] }, ...e.groups] : e.groups), a = w(), u = F(() => n.value.some((s) => s.items.some((p) => p.value === e.value)));
    ee([a, u, () => e.value], () => {
      a.value?.querySelector('[aria-current="true"]')?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }, { flush: "post" });
    function i(s) {
      const p = [...s.currentTarget.querySelectorAll(".kx-settings-rail-item")], v = p.indexOf(s.target);
      if (v < 0) return;
      let k;
      switch (s.key) {
        case "ArrowDown":
        case "ArrowRight":
          k = (v + 1) % p.length;
          break;
        case "ArrowUp":
        case "ArrowLeft":
          k = (v + p.length - 1) % p.length;
          break;
        case "Home":
          k = 0;
          break;
        case "End":
          k = p.length - 1;
          break;
        default:
          return;
      }
      s.preventDefault(), p[k]?.focus();
    }
    return (s, p) => (l(), T(re(t.title ? kt : "div"), Ze(Ye(t.title ? { title: t.title, count: t.count, settings: !0 } : { class: "kx-settings-rail-standalone" })), Je({
      default: te(() => [
        r("nav", {
          ref_key: "rail",
          ref: a,
          class: ae(["kx-settings-rail", { "kx-settings-rail-framed": t.title }]),
          "aria-label": t.label,
          onKeydown: i
        }, [
          (l(!0), d(z, null, J(n.value, (v, k) => (l(), d("div", {
            key: v.items[0]?.value ?? k,
            class: ae(["kx-settings-rail-section", { "kx-settings-rail-leading": t.leadingItem && k === 0 }])
          }, [
            v.heading ? (l(), d("div", wt, C(v.heading), 1)) : b("", !0),
            (l(!0), d(z, null, J(v.items, (_) => (l(), d("button", {
              key: _.value,
              type: "button",
              class: "kx-settings-rail-item",
              "aria-current": _.value === t.value ? "true" : void 0,
              onClick: (B) => s.$emit("update:value", _.value)
            }, [
              _.icon ? (l(), T(y(R), {
                key: 0,
                class: "kx-settings-rail-icon",
                icon: _.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"])) : b("", !0),
              r("span", Ct, C(_.label), 1)
            ], 8, xt))), 128))
          ], 2))), 128))
        ], 42, $t)
      ]),
      _: 2
    }, [
      t.title && s.$slots.actions ? {
        name: "actions",
        fn: te(() => [
          H(s.$slots, "actions")
        ]),
        key: "0"
      } : void 0
    ]), 1040));
  }
}), It = { class: "system-section-head" }, St = { class: "system-section-head-text" }, Dt = { class: "kx-head-actions" }, Bt = {
  key: 0,
  class: "kx-count"
}, At = {
  key: 1,
  class: "kx-search",
  role: "search"
}, Lt = ["value", "placeholder", "aria-label"], oe = /* @__PURE__ */ X({
  __name: "settings-head",
  props: {
    title: {},
    subtitle: {},
    count: {},
    action: {},
    query: { default: "" },
    placeholder: {}
  },
  emits: ["update:query", "create"],
  setup(t) {
    return (e, n) => (l(), d("header", It, [
      r("div", St, [
        r("h1", null, C(t.title), 1),
        r("p", null, C(t.subtitle), 1)
      ]),
      r("div", Dt, [
        t.count ? (l(), d("span", Bt, C(t.count), 1)) : b("", !0),
        t.placeholder ? (l(), d("div", At, [
          M(y(R), {
            icon: "tabler:search",
            "aria-hidden": "true"
          }),
          r("input", {
            type: "search",
            value: t.query,
            class: "kx-search-input kx-focus-halo",
            placeholder: t.placeholder,
            "aria-label": t.placeholder,
            onInput: n[0] || (n[0] = (a) => e.$emit("update:query", a.target.value))
          }, null, 40, Lt),
          t.query ? (l(), d("button", {
            key: 0,
            type: "button",
            class: "kx-search-clear kx-focus-outline",
            "aria-label": "Clear search",
            onClick: n[1] || (n[1] = (a) => e.$emit("update:query", ""))
          }, [
            M(y(R), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ])) : b("", !0)
        ])) : b("", !0),
        H(e.$slots, "actions"),
        t.action ? (l(), T(y(ne), {
          key: 2,
          label: t.action,
          onClick: n[2] || (n[2] = (a) => e.$emit("create"))
        }, {
          icon: te(() => [
            M(y(R), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["label"])) : b("", !0)
      ])
    ]));
  }
}), Pt = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, Mt = ["disabled"], Vt = { class: "ac-card-head" }, Ut = { class: "ac-muted" }, Tt = { class: "ac-field" }, Et = { class: "ac-seg" }, Rt = {
  key: 0,
  class: "ac-field"
}, Nt = {
  key: 1,
  class: "ac-muted"
}, Ft = { class: "ac-field" }, Ot = { class: "ac-field" }, jt = { class: "ac-row-fields" }, zt = { class: "ac-field" }, Kt = ["placeholder"], qt = { class: "ac-field" }, Gt = ["placeholder"], Wt = { class: "ac-field" }, Ht = { class: "ac-row-fields" }, Zt = { class: "ac-field" }, Yt = { class: "ac-field" }, Jt = ["placeholder"], Qt = {
  key: 2,
  class: "ac-field"
}, Xt = { class: "ac-checks" }, en = ["value"], tn = { class: "ac-field" }, nn = { class: "ac-dialog-foot" }, an = ["disabled"], sn = {
  key: 3,
  class: "kx-err"
}, rn = /* @__PURE__ */ X({
  __name: "image-form",
  props: {
    edit: {},
    capabilities: {}
  },
  emits: ["saved", "cancel", "busy"],
  setup(t, { emit: e }) {
    const n = t, a = e, u = ke();
    function i(c = u.value.default_image.settings) {
      return c ? {
        ref: "",
        mode: "pull",
        dockerfile: "",
        label: "",
        home: u.value.default_image.home,
        ...c,
        extra_args: [...c.extra_args],
        allows: [...c.allows],
        extra: ""
      } : null;
    }
    const s = w(i()), p = w(!1);
    ee(() => s.value?.ref, (c) => {
      s.value && !n.edit && !p.value && c !== void 0 && (s.value.label = c);
    });
    const v = w(!1), k = w("");
    ee(() => n.edit, (c) => {
      if (k.value = "", p.value = !!c, !c) {
        s.value = i();
        return;
      }
      if (!c.settings) {
        s.value = null;
        return;
      }
      const o = c.settings;
      s.value = {
        ...o,
        ref: c.image.ref,
        label: c.image.label,
        home: c.image.home,
        mode: c.dockerfile ? "build" : "pull",
        dockerfile: c.dockerfile ?? "",
        extra: o.extra_args.join(`
`),
        allows: [...o.allows]
      };
    }, { immediate: !0 });
    function _() {
      const c = u.value.default_image;
      p.value = !0;
      const o = i();
      s.value = o ? { ...o, ref: c.ref, label: c.label, home: c.home, mode: "build", dockerfile: c.dockerfile } : null;
    }
    function B() {
      const c = s.value;
      if (!c) throw new Error("Image settings are unavailable.");
      return {
        label: c.label,
        home: c.home,
        memory: c.memory,
        cpus: c.cpus,
        pids_limit: Number(c.pids_limit) || 0,
        gpus: c.gpus,
        network: c.network,
        extra_args: c.extra.split(`
`).map((o) => o.trim()).filter(Boolean),
        allows: [...c.allows]
      };
    }
    async function g() {
      if (!(!s.value || v.value)) {
        k.value = "", v.value = !0, a("busy", !0);
        try {
          let c;
          if (n.edit) {
            const o = await Z.updateImage(n.edit.image.id, { ...B(), ref: s.value.ref, dockerfile: s.value.mode === "build" ? s.value.dockerfile : "" });
            o.build_error && (c = `Settings saved. Build preparation has not started: ${o.build_error.message}. Use Prepare image to retry.`);
          } else {
            const o = s.value, m = await Z.createImage({ ...B(), ref: o.ref, dockerfile: o.mode === "build" ? o.dockerfile : "" });
            m.build_error && (c = `Image created. Build preparation has not started: ${m.build_error.message}. Use Prepare image to retry.`), s.value = i();
          }
          a("saved", c);
        } catch (c) {
          k.value = Y(c, "Could not save the image.");
        } finally {
          v.value = !1, a("busy", !1);
        }
      }
    }
    return (c, o) => s.value ? (l(), d("fieldset", {
      key: 1,
      class: "ac-form",
      disabled: v.value
    }, [
      r("div", Vt, [
        r("span", Ut, C(t.edit ? "Container settings" : "Use an image reference or the default agent recipe."), 1),
        t.edit ? b("", !0) : (l(), d("button", {
          key: 0,
          type: "button",
          class: "ac-btn kx-focus-halo",
          onClick: _
        }, [
          M(y(R), { icon: "tabler:sparkles" }),
          o[15] || (o[15] = O(" Default agent image", -1))
        ]))
      ]),
      r("label", Tt, [
        o[16] || (o[16] = r("span", null, "Image reference", -1)),
        j(r("input", {
          "onUpdate:modelValue": o[0] || (o[0] = (m) => s.value.ref = m),
          class: "ac-mono kx-focus-halo",
          placeholder: "registry/name:tag"
        }, null, 512), [
          [Q, s.value.ref]
        ])
      ]),
      r("div", Et, [
        r("button", {
          type: "button",
          class: ae(["kx-focus-outline", { active: s.value.mode === "pull" }]),
          onClick: o[1] || (o[1] = (m) => s.value.mode = "pull")
        }, "Use or pull existing", 2),
        r("button", {
          type: "button",
          class: ae(["kx-focus-outline", { active: s.value.mode === "build" }]),
          onClick: o[2] || (o[2] = (m) => s.value.mode = "build")
        }, "Build from Dockerfile", 2)
      ]),
      s.value.mode === "build" ? (l(), d("label", Rt, [
        o[17] || (o[17] = r("span", null, "Dockerfile", -1)),
        j(r("textarea", {
          "onUpdate:modelValue": o[3] || (o[3] = (m) => s.value.dockerfile = m),
          rows: "9",
          class: "ac-mono kx-focus-halo"
        }, null, 512), [
          [Q, s.value.dockerfile]
        ]),
        o[18] || (o[18] = Qe('<small class="ac-hint">Include <code>sh</code>, <code>git</code>, <code>mkdir</code>, <code>dirname</code>, a <code>timeout</code> that supports <code>-k</code>, and the agent CLIs. The image user needs writable home and work directories.</small>', 1))
      ])) : b("", !0),
      t.edit ? (l(), d("p", Nt, "Saving container settings prepares the image automatically.")) : b("", !0),
      r("label", Ft, [
        o[19] || (o[19] = r("span", null, "Label", -1)),
        j(r("input", {
          "onUpdate:modelValue": o[4] || (o[4] = (m) => s.value.label = m),
          class: "kx-focus-halo",
          onInput: o[5] || (o[5] = (m) => p.value = !0)
        }, null, 544), [
          [Q, s.value.label]
        ])
      ]),
      r("label", Ot, [
        o[20] || (o[20] = r("span", null, "Home directory in the image", -1)),
        j(r("input", {
          "onUpdate:modelValue": o[6] || (o[6] = (m) => s.value.home = m),
          class: "ac-mono kx-focus-halo"
        }, null, 512), [
          [Q, s.value.home]
        ])
      ]),
      r("div", jt, [
        r("label", zt, [
          o[21] || (o[21] = r("span", null, "Memory", -1)),
          j(r("input", {
            "onUpdate:modelValue": o[7] || (o[7] = (m) => s.value.memory = m),
            class: "ac-mono kx-focus-halo",
            placeholder: y(u).default_image.settings?.memory
          }, null, 8, Kt), [
            [Q, s.value.memory]
          ])
        ]),
        r("label", qt, [
          o[22] || (o[22] = r("span", null, "CPUs", -1)),
          j(r("input", {
            "onUpdate:modelValue": o[8] || (o[8] = (m) => s.value.cpus = m),
            class: "ac-mono kx-focus-halo",
            placeholder: y(u).default_image.settings?.cpus
          }, null, 8, Gt), [
            [Q, s.value.cpus]
          ])
        ]),
        r("label", Wt, [
          o[23] || (o[23] = r("span", null, "PIDs limit", -1)),
          j(r("input", {
            "onUpdate:modelValue": o[9] || (o[9] = (m) => s.value.pids_limit = m),
            type: "number",
            min: "0",
            class: "ac-mono kx-focus-halo"
          }, null, 512), [
            [
              Q,
              s.value.pids_limit,
              void 0,
              { number: !0 }
            ]
          ])
        ])
      ]),
      r("div", Ht, [
        r("label", Zt, [
          o[24] || (o[24] = r("span", null, "GPUs", -1)),
          j(r("input", {
            "onUpdate:modelValue": o[10] || (o[10] = (m) => s.value.gpus = m),
            class: "ac-mono kx-focus-halo",
            placeholder: "all, or device=0"
          }, null, 512), [
            [Q, s.value.gpus]
          ])
        ]),
        r("label", Yt, [
          o[25] || (o[25] = r("span", null, "Network", -1)),
          j(r("input", {
            "onUpdate:modelValue": o[11] || (o[11] = (m) => s.value.network = m),
            class: "ac-mono kx-focus-halo",
            placeholder: y(u).default_image.settings?.network
          }, null, 8, Jt), [
            [Q, s.value.network]
          ])
        ])
      ]),
      t.capabilities?.length ? (l(), d("div", Qt, [
        o[26] || (o[26] = r("span", null, "Agents may", -1)),
        r("div", Xt, [
          (l(!0), d(z, null, J(t.capabilities, (m) => (l(), d("label", {
            key: m,
            class: "ac-check ac-mono"
          }, [
            j(r("input", {
              "onUpdate:modelValue": o[12] || (o[12] = (A) => s.value.allows = A),
              type: "checkbox",
              class: "kx-focus-outline",
              value: m
            }, null, 8, en), [
              [Xe, s.value.allows]
            ]),
            O(" " + C(m), 1)
          ]))), 128))
        ])
      ])) : b("", !0),
      r("label", tn, [
        o[27] || (o[27] = r("span", null, "Extra Docker arguments", -1)),
        j(r("textarea", {
          "onUpdate:modelValue": o[13] || (o[13] = (m) => s.value.extra = m),
          rows: "3",
          class: "ac-mono kx-focus-halo",
          placeholder: `One argument per line, e.g.
--add-host
host.docker.internal:host-gateway`
        }, null, 512), [
          [Q, s.value.extra]
        ])
      ]),
      o[28] || (o[28] = r("p", { class: "ac-hint" }, [
        r("a", {
          class: "ac-link kx-focus-outline",
          href: "https://github.com/kicksideai/chestor/blob/main/autocode/docs/docker-options.md#settings-limits-and-docker-warnings",
          target: "_blank",
          rel: "noopener noreferrer"
        }, "Container limits and isolation")
      ], -1)),
      r("footer", nn, [
        r("button", {
          type: "button",
          class: "ac-btn kx-focus-halo",
          onClick: o[14] || (o[14] = (m) => a("cancel"))
        }, "Cancel"),
        r("button", {
          type: "button",
          class: "ac-btn primary kx-focus-halo",
          disabled: v.value || !t.capabilities || !s.value.ref,
          onClick: g
        }, [
          M(y(R), { icon: "tabler:box" }),
          O(" " + C(v.value ? "Saving…" : t.edit ? "Save settings" : s.value.mode === "build" ? "Build image" : "Add image"), 1)
        ], 8, an)
      ]),
      k.value ? (l(), d("p", sn, C(k.value), 1)) : b("", !0)
    ], 8, Mt)) : (l(), d("p", Pt, C(t.edit ? "Image settings are unavailable." : "Image defaults are unavailable.") + " Ask an administrator to update the image configuration.", 1));
  }
}), ln = { class: "ac-stack" }, on = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, un = {
  key: 1,
  class: "kx-loading"
}, cn = {
  key: 2,
  class: "kx-empty"
}, dn = { class: "kx-empty-ico" }, pn = {
  key: 3,
  class: "kx-empty"
}, mn = { class: "ac-list ac-resource-list" }, fn = { class: "ac-resource-icon" }, hn = { class: "ac-account-main" }, vn = { class: "ac-row-title" }, bn = {
  key: 0,
  class: "kx-tag-sm ac-tone ready"
}, gn = { class: "ac-muted ac-mono" }, yn = { class: "ac-chips" }, kn = { class: "ac-muted" }, $n = {
  key: 0,
  class: "kx-err ac-small"
}, wn = { class: "ac-row-actions" }, xn = ["disabled", "onClick"], Cn = ["onClick"], _n = ["onClick"], In = ["onClick"], Sn = { class: "ac-form" }, Dn = { class: "ac-mono" }, Bn = { class: "ac-pre ac-build-log" }, An = /* @__PURE__ */ X({
  __name: "images",
  props: {
    query: {}
  },
  emits: ["count"],
  setup(t, { expose: e, emit: n }) {
    const a = ke(), u = t, i = n, s = w(!1), p = w(!1), v = w({});
    e({ open: L });
    const k = w([]), _ = w([]), B = w(""), g = w(null), c = w(null), o = F(() => [...new Set(a.value.agents.flatMap((P) => P.capabilities))].sort()), m = w(!1);
    let A = !0, $ = 0, U = 0, x = 0;
    Me(() => {
      A = !1, $++, U++;
    });
    async function I(P) {
      const V = $, D = await Z.image(P);
      !A || V !== $ || c.value?.id !== P || (c.value = { id: P, ref: D.image.ref, text: D.build_log || "(empty)" });
    }
    const h = me(async () => {
      try {
        const P = await Te(Z.images, (V) => V.map((D) => D.id), _, () => A, (V) => {
          k.value = V, m.value = !0, B.value = "";
        }, () => {
          h();
        });
        if (!A) return;
        k.value = P, f(P, ++x), c.value && P.some((V) => V.id === c.value?.id) && await I(c.value.id), m.value = !0, B.value = "";
      } catch (P) {
        B.value = Y(P, "Could not load images.");
      }
    });
    async function f(P, V) {
      try {
        const D = await dt([...new Set(P.map((q) => q.owner_user_id))]);
        if (!A || V !== x) return;
        v.value = Object.fromEntries(P.map((q) => [q.id, `Owner: ${D[q.owner_user_id] || q.owner_user_id}`]));
      } catch (D) {
        A && V === x && (B.value = Y(D, "Could not load image owners."));
      }
    }
    Ue(() => _.value, () => {
      h();
    }), pe(h);
    async function S(P, V) {
      B.value = "";
      try {
        await P(), await h();
      } catch (D) {
        B.value = Y(D, V);
      }
    }
    async function K(P) {
      const V = ++U;
      B.value = "";
      try {
        const D = await Z.image(P.id);
        A && V === U && (g.value = D);
      } catch (D) {
        A && V === U && (B.value = Y(D, "Could not load the image settings."));
      }
    }
    function G() {
      U++, s.value = !1, g.value = null;
    }
    function L() {
      G(), s.value = !0;
    }
    const E = (P) => S(() => Z.prepareImage(P.id), "Could not start the image preparation.");
    function N(P) {
      $++, c.value = { id: P.id, ref: P.ref, text: "Loading…" }, h();
    }
    function se() {
      $++, c.value = null;
    }
    async function fe(P) {
      G(), await h(), P && (B.value = P);
    }
    async function ie(P) {
      if (!await le.confirm({
        header: "Delete image",
        message: `Delete image "${P.label}"? Tasks keep their history.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      })) return;
      const D = await le.confirm({
        header: "Docker image",
        message: `Also remove ${P.ref} from Docker on the host? Keeping it lets a later image with the same reference reuse it.`,
        icon: "tabler:brand-docker",
        acceptLabel: "Remove from Docker",
        rejectLabel: "Keep in Docker",
        acceptClass: "p-button-danger"
      });
      U++, g.value?.image.id === P.id && G(), c.value?.id === P.id && se(), B.value = "";
      try {
        await Z.deleteImage(P.id, D), await h();
      } catch (q) {
        B.value = Y(q, "Could not delete the image.");
      }
    }
    const we = F(() => k.value.filter((P) => [P.label, P.ref, ...P.agents].join(" ").toLowerCase().includes(u.query.toLowerCase())));
    return ee(k, (P) => i("count", P.length)), (P, V) => (l(), d("div", ln, [
      V[7] || (V[7] = r("p", { class: "ac-hint" }, "Ready means preparation finished. Usable means you can run tasks with the image. Share ready images to make them available to others.", -1)),
      B.value ? (l(), d("p", on, [
        O(C(B.value) + " ", 1),
        r("button", {
          type: "button",
          class: "ac-link kx-focus-outline",
          onClick: V[0] || (V[0] = //@ts-ignore
          (...D) => y(h) && y(h)(...D))
        }, "Retry")
      ])) : b("", !0),
      !m.value && !B.value ? (l(), d("div", un, "Loading images…")) : b("", !0),
      m.value && !k.value.length ? (l(), d("div", cn, [
        r("div", dn, [
          M(y(R), { icon: "tabler:box" })
        ]),
        V[4] || (V[4] = r("div", { class: "kx-empty-title" }, "No images yet", -1)),
        V[5] || (V[5] = r("div", { class: "kx-empty-sub" }, "Start with the default agent recipe or use an existing image.", -1)),
        r("button", {
          class: "ac-btn primary kx-focus-halo",
          onClick: L
        }, "Add image")
      ])) : m.value && !we.value.length ? (l(), d("div", pn, [...V[6] || (V[6] = [
        r("div", { class: "kx-empty-title" }, "No matches", -1),
        r("div", { class: "kx-empty-sub" }, "Try another image, reference or agent.", -1)
      ])])) : b("", !0),
      r("ul", mn, [
        (l(!0), d(z, null, J(we.value, (D) => (l(), d("li", {
          key: D.id,
          class: "ac-row ac-resource"
        }, [
          r("span", fn, [
            M(y(R), { icon: "tabler:box" })
          ]),
          r("div", hn, [
            r("div", vn, [
              O(C(D.label), 1),
              r("span", {
                class: ae(["kx-tag-sm ac-tone", D.status])
              }, C(D.status === "unprepared" ? "Needs preparation" : D.status.charAt(0).toUpperCase() + D.status.slice(1)), 3),
              D.usable ? (l(), d("span", bn, "Usable")) : b("", !0)
            ]),
            r("div", gn, C(D.ref) + " · " + C(D.home), 1),
            r("div", yn, [
              (l(!0), d(z, null, J(D.agents, (q) => (l(), d("span", {
                key: q,
                class: "kx-tag-sm ac-tone"
              }, [
                M(y(R), {
                  icon: y(ct)(q, y(a).agents)
                }, null, 8, ["icon"]),
                O(C(q), 1)
              ]))), 128))
            ]),
            r("div", kn, C(v.value[D.id]), 1),
            D.last_error ? (l(), d("div", $n, C(D.last_error), 1)) : b("", !0)
          ]),
          r("div", wn, [
            D.shareable ? (l(), T(Ve, {
              key: 0,
              id: D.id,
              title: D.label
            }, null, 8, ["id", "title"])) : b("", !0),
            D.writable ? (l(), d("button", {
              key: 1,
              type: "button",
              class: "ac-icon-btn kx-focus-outline",
              title: "Prepare image",
              "aria-label": "Prepare image",
              disabled: D.status === "preparing",
              onClick: (q) => E(D)
            }, [
              M(y(R), { icon: "tabler:refresh" })
            ], 8, xn)) : b("", !0),
            r("button", {
              type: "button",
              class: "ac-icon-btn kx-focus-outline",
              title: "Build log",
              "aria-label": "Build log",
              onClick: (q) => N(D)
            }, [
              M(y(R), { icon: "tabler:file-text" })
            ], 8, Cn),
            D.writable ? (l(), d("button", {
              key: 2,
              type: "button",
              class: "ac-icon-btn kx-focus-outline",
              title: "Edit settings",
              "aria-label": "Edit settings",
              onClick: (q) => K(D)
            }, [
              M(y(R), { icon: "tabler:pencil" })
            ], 8, _n)) : b("", !0),
            D.deletable ? (l(), d("button", {
              key: 3,
              type: "button",
              class: "ac-icon-btn kx-focus-outline",
              title: "Delete image",
              "aria-label": "Delete image",
              onClick: (q) => ie(D)
            }, [
              M(y(R), { icon: "tabler:trash" })
            ], 8, In)) : b("", !0)
          ])
        ]))), 128))
      ]),
      s.value || g.value ? (l(), T(he, {
        key: 4,
        title: g.value ? "Edit image" : "Add image",
        busy: p.value,
        wide: "",
        onClose: V[3] || (V[3] = (D) => G())
      }, {
        default: te(() => [
          M(rn, {
            onBusy: V[1] || (V[1] = (D) => p.value = D),
            edit: g.value,
            capabilities: o.value,
            onSaved: fe,
            onCancel: V[2] || (V[2] = (D) => G())
          }, null, 8, ["edit", "capabilities"])
        ]),
        _: 1
      }, 8, ["title", "busy"])) : b("", !0),
      c.value ? (l(), T(he, {
        key: 5,
        title: "Build log",
        wide: "",
        onClose: se
      }, {
        default: te(() => [
          r("div", Sn, [
            r("strong", Dn, C(c.value.ref), 1),
            r("pre", Bn, C(c.value.text), 1)
          ])
        ]),
        _: 1
      })) : b("", !0)
    ]));
  }
}), Ln = { class: "ac-stack" }, Pn = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, Mn = {
  key: 1,
  class: "kx-loading"
}, Vn = {
  key: 2,
  class: "ac-chips"
}, Un = {
  key: 3,
  class: "kx-empty"
}, Tn = { class: "kx-empty-ico" }, En = {
  key: 4,
  class: "kx-empty"
}, Rn = { class: "ac-list ac-resource-list" }, Nn = { class: "ac-resource-icon" }, Fn = { class: "ac-account-main" }, On = { class: "ac-row-title" }, jn = { class: "kx-tag-sm ac-tone" }, zn = {
  key: 0,
  class: "ac-muted"
}, Kn = { class: "ac-mono" }, qn = {
  key: 1,
  class: "ac-muted ac-mono"
}, Gn = { class: "ac-row-actions" }, Wn = ["onClick"], Hn = ["disabled"], Zn = {
  key: 0,
  class: "ac-muted"
}, Yn = {
  key: 1,
  class: "ac-field"
}, Jn = { class: "ac-chips" }, Qn = ["onClick"], Xn = { class: "ac-field" }, ea = { class: "ac-field" }, ta = ["placeholder"], na = {
  key: 2,
  class: "kx-err",
  role: "alert"
}, aa = { class: "ac-dialog-foot" }, ia = ["disabled"], sa = ["disabled"], ra = /* @__PURE__ */ X({
  __name: "workspaces",
  props: {
    query: {}
  },
  emits: ["count"],
  setup(t, { expose: e, emit: n }) {
    const a = $e(), u = w([]), i = t, s = n, p = w(!1);
    e({ open: () => {
      p.value = !0;
    } });
    const v = w([]), k = w([]), _ = w(""), B = w(!1), g = w(""), c = w(!1), o = w(""), m = w(!1);
    function A(h) {
      return h.replace(/\/+$/, "") + "/";
    }
    ee([p, k], () => {
      p.value && !o.value && k.value.length && (o.value = A(k.value[0]));
    }), ee(o, (h) => {
      c.value || (g.value = h.trim().split("/").filter(Boolean).pop() ?? "");
    });
    const $ = me(async () => {
      try {
        await Te(Z.workspaces, (h) => h.workspaces.map((f) => f.id), u, a, (h) => {
          v.value = h.workspaces, k.value = h.roots ?? [], m.value = !0, _.value = "";
        }, () => {
          $();
        });
      } catch (h) {
        a() && (_.value = Y(h, "Could not load workspaces."));
      }
    }, a);
    Ue(() => u.value, () => {
      $();
    }), pe($);
    async function U() {
      _.value = "", B.value = !0;
      try {
        if (await Z.createWorkspace({ name: g.value, host_path: o.value }), !a()) return;
        c.value = !1, g.value = "", o.value = "", p.value = !1, await $();
      } catch (h) {
        a() && (_.value = Y(h, "Could not save the workspace."));
      } finally {
        a() && (B.value = !1);
      }
    }
    async function x(h) {
      const f = await le.confirm({
        header: "Delete workspace",
        message: `Delete workspace "${h.name}"? The host directory stays untouched.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      });
      if (!(!a() || !f)) {
        _.value = "";
        try {
          await Z.deleteWorkspace(h.id), await $();
        } catch (S) {
          a() && (_.value = Y(S, "Could not delete the workspace."));
        }
      }
    }
    const I = F(() => v.value.filter((h) => [h.name, h.host_path].join(" ").toLowerCase().includes(i.query.toLowerCase())));
    return ee(v, (h) => {
      s("count", h.length);
    }), (h, f) => (l(), d("div", Ln, [
      f[15] || (f[15] = r("p", { class: "ac-hint" }, "Tasks use shared workspaces with the access you grant.", -1)),
      _.value && !p.value ? (l(), d("p", Pn, [
        O(C(_.value) + " ", 1),
        r("button", {
          type: "button",
          class: "ac-link kx-focus-outline",
          onClick: f[0] || (f[0] = //@ts-ignore
          (...S) => y($) && y($)(...S))
        }, "Retry")
      ])) : b("", !0),
      !m.value && !_.value ? (l(), d("div", Mn, "Loading workspaces…")) : b("", !0),
      k.value.length ? (l(), d("div", Vn, [
        f[7] || (f[7] = r("span", { class: "ac-muted" }, "Allowed roots", -1)),
        (l(!0), d(z, null, J(k.value, (S) => (l(), d("span", {
          key: S,
          class: "ac-hint-chip ac-mono"
        }, C(S), 1))), 128))
      ])) : b("", !0),
      m.value && !v.value.length ? (l(), d("div", Un, [
        r("div", Tn, [
          M(y(R), { icon: "tabler:folder" })
        ]),
        f[8] || (f[8] = r("div", { class: "kx-empty-title" }, "No workspaces yet", -1)),
        f[9] || (f[9] = r("div", { class: "kx-empty-sub" }, "Add a host directory, or let tasks use a scratch directory.", -1)),
        r("button", {
          class: "ac-btn primary kx-focus-halo",
          onClick: f[1] || (f[1] = (S) => p.value = !0)
        }, "Add workspace")
      ])) : m.value && !I.value.length ? (l(), d("div", En, [...f[10] || (f[10] = [
        r("div", { class: "kx-empty-title" }, "No matches", -1),
        r("div", { class: "kx-empty-sub" }, "Try another workspace name or path.", -1)
      ])])) : b("", !0),
      r("ul", Rn, [
        (l(!0), d(z, null, J(I.value, (S) => (l(), d("li", {
          key: S.id,
          class: "ac-row ac-resource"
        }, [
          r("span", Nn, [
            M(y(R), { icon: "tabler:folder" })
          ]),
          r("div", Fn, [
            r("div", On, [
              O(C(S.name), 1),
              r("span", jn, C(S.writable ? "read-write" : "read-only"), 1)
            ]),
            S.unavailable_reason ? (l(), d("div", zn, C(S.unavailable_reason), 1)) : b("", !0),
            (l(!0), d(z, null, J(S.conflicts, (K) => (l(), d("div", {
              key: K.id,
              class: "ac-muted"
            }, [
              O("Conflicts with " + C(K.id) + ": ", 1),
              r("span", Kn, C(K.host_path), 1)
            ]))), 128)),
            S.host_path ? (l(), d("div", qn, C(S.host_path), 1)) : b("", !0)
          ]),
          r("div", Gn, [
            S.shareable ? (l(), T(Ve, {
              key: 0,
              id: S.id,
              title: S.name
            }, null, 8, ["id", "title"])) : b("", !0),
            S.deletable ? (l(), d("button", {
              key: 1,
              type: "button",
              class: "ac-icon-btn kx-focus-outline",
              title: "Delete workspace",
              "aria-label": "Delete workspace",
              onClick: (K) => x(S)
            }, [
              M(y(R), { icon: "tabler:trash" })
            ], 8, Wn)) : b("", !0)
          ])
        ]))), 128))
      ]),
      p.value ? (l(), T(he, {
        key: 5,
        title: "Add workspace",
        busy: B.value,
        onClose: f[6] || (f[6] = (S) => p.value = !1)
      }, {
        default: te(() => [
          r("fieldset", {
            class: "ac-form",
            disabled: B.value
          }, [
            k.value.length ? (l(), d("div", Yn, [
              f[11] || (f[11] = r("span", null, "Allowed roots", -1)),
              r("div", Jn, [
                (l(!0), d(z, null, J(k.value, (S) => (l(), d("button", {
                  key: S,
                  type: "button",
                  class: "ac-chip ac-mono kx-focus-halo",
                  title: "Start from this root",
                  onClick: (K) => o.value = A(S)
                }, C(S), 9, Qn))), 128))
              ])
            ])) : (l(), d("p", Zn, "The host administrator configures allowed workspace roots.")),
            r("label", Xn, [
              f[12] || (f[12] = r("span", null, "Name", -1)),
              j(r("input", {
                "onUpdate:modelValue": f[2] || (f[2] = (S) => g.value = S),
                onInput: f[3] || (f[3] = (S) => c.value = !0),
                autofocus: "",
                class: "kx-focus-halo",
                placeholder: "e.g. Kickside checkout"
              }, null, 544), [
                [Q, g.value]
              ])
            ]),
            r("label", ea, [
              f[13] || (f[13] = r("span", null, "Host directory", -1)),
              j(r("input", {
                "onUpdate:modelValue": f[4] || (f[4] = (S) => o.value = S),
                class: "ac-mono kx-focus-halo",
                placeholder: (k.value[0] ?? "/srv/work") + "/project"
              }, null, 8, ta), [
                [Q, o.value]
              ]),
              f[14] || (f[14] = r("small", { class: "ac-hint" }, [
                O("An existing directory, mounted at "),
                r("code", null, "/workspace"),
                O(".")
              ], -1))
            ]),
            _.value ? (l(), d("p", na, C(_.value), 1)) : b("", !0),
            r("footer", aa, [
              r("button", {
                type: "button",
                class: "ac-btn kx-focus-halo",
                disabled: B.value,
                onClick: f[5] || (f[5] = (S) => p.value = !1)
              }, "Cancel", 8, ia),
              r("button", {
                type: "button",
                class: "ac-btn primary kx-focus-halo",
                disabled: B.value || !g.value.trim() || !o.value.trim(),
                onClick: U
              }, [
                M(y(R), { icon: "tabler:folder-plus" }),
                O(C(B.value ? "Saving…" : "Add workspace"), 1)
              ], 8, sa)
            ])
          ], 8, Hn)
        ]),
        _: 1
      }, 8, ["busy"])) : b("", !0)
    ]));
  }
}), la = { class: "ac-stack" }, oa = { class: "ac-card ac-narrow" }, ua = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, ca = { class: "ac-pre" }, da = /* @__PURE__ */ X({
  __name: "maintenance",
  setup(t) {
    const e = ke(), n = w(!1), a = w(""), u = w("");
    async function i() {
      if (await le.confirm({
        header: "Clean up Docker",
        message: `Prune stopped Autocode containers, unused images and build cache older than ${e.value.build_cache_retention} across this Docker host? Other modules may use the shared image cache.`,
        icon: "tabler:trash-x",
        acceptLabel: "Clean up",
        rejectLabel: "Cancel"
      })) {
        u.value = "", a.value = "", n.value = !0;
        try {
          a.value = await Z.prune();
        } catch (p) {
          u.value = Y(p, "Cleanup failed.");
        } finally {
          n.value = !1;
        }
      }
    }
    return (s, p) => (l(), d("section", la, [
      M(oe, {
        title: "Docker cleanup",
        subtitle: "Reclaim disk space used by finished tasks and old builds.",
        count: `Cache retention · ${y(e).build_cache_retention}`
      }, {
        actions: te(() => [
          M(y(ne), {
            label: "Clean up Docker",
            loading: n.value,
            disabled: n.value,
            onClick: i
          }, {
            icon: te(() => [
              M(y(R), {
                icon: "tabler:trash-x",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["loading", "disabled"])
        ]),
        _: 1
      }, 8, ["count"]),
      r("div", oa, [
        p[1] || (p[1] = r("p", { class: "ac-hint" }, "Remove stopped Autocode containers, dangling images and unused build cache older than the retention window. The cache is shared with other modules. Tagged images stay.", -1)),
        u.value ? (l(), d("p", ua, C(u.value) + " Check the Docker host and try again.", 1)) : b("", !0),
        a.value ? (l(), d(z, { key: 1 }, [
          p[0] || (p[0] = r("p", { role: "status" }, "Cleanup finished.", -1)),
          M(Ee, { label: "Technical details" }, {
            default: te(() => [
              r("pre", ca, C(a.value), 1)
            ]),
            _: 1
          })
        ], 64)) : b("", !0)
      ])
    ]));
  }
});
var Ne = {
  name: "AngleDownIcon",
  extends: Pe
};
function pa(t) {
  return va(t) || ha(t) || fa(t) || ma();
}
function ma() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function fa(t, e) {
  if (t) {
    if (typeof t == "string") return ve(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ve(t, e) : void 0;
  }
}
function ha(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function va(t) {
  if (Array.isArray(t)) return ve(t);
}
function ve(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, a = Array(e); n < e; n++) a[n] = t[n];
  return a;
}
function ba(t, e, n, a, u, i) {
  return l(), d("svg", W({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), pa(e[0] || (e[0] = [r("path", {
    d: "M3.58659 4.5007C3.68513 4.50023 3.78277 4.51945 3.87379 4.55723C3.9648 4.59501 4.04735 4.65058 4.11659 4.7207L7.11659 7.7207L10.1166 4.7207C10.2619 4.65055 10.4259 4.62911 10.5843 4.65956C10.7427 4.69002 10.8871 4.77074 10.996 4.88976C11.1049 5.00877 11.1726 5.15973 11.1889 5.32022C11.2052 5.48072 11.1693 5.6422 11.0866 5.7807L7.58659 9.2807C7.44597 9.42115 7.25534 9.50004 7.05659 9.50004C6.85784 9.50004 6.66722 9.42115 6.52659 9.2807L3.02659 5.7807C2.88614 5.64007 2.80725 5.44945 2.80725 5.2507C2.80725 5.05195 2.88614 4.86132 3.02659 4.7207C3.09932 4.64685 3.18675 4.58911 3.28322 4.55121C3.37969 4.51331 3.48305 4.4961 3.58659 4.5007Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Ne.render = ba;
var Fe = {
  name: "AngleUpIcon",
  extends: Pe
};
function ga(t) {
  return wa(t) || $a(t) || ka(t) || ya();
}
function ya() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ka(t, e) {
  if (t) {
    if (typeof t == "string") return be(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? be(t, e) : void 0;
  }
}
function $a(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function wa(t) {
  if (Array.isArray(t)) return be(t);
}
function be(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, a = Array(e); n < e; n++) a[n] = t[n];
  return a;
}
function xa(t, e, n, a, u, i) {
  return l(), d("svg", W({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), ga(e[0] || (e[0] = [r("path", {
    d: "M10.4134 9.49931C10.3148 9.49977 10.2172 9.48055 10.1262 9.44278C10.0352 9.405 9.95263 9.34942 9.88338 9.27931L6.88338 6.27931L3.88338 9.27931C3.73811 9.34946 3.57409 9.3709 3.41567 9.34044C3.25724 9.30999 3.11286 9.22926 3.00395 9.11025C2.89504 8.99124 2.82741 8.84028 2.8111 8.67978C2.79478 8.51928 2.83065 8.35781 2.91338 8.21931L6.41338 4.71931C6.55401 4.57886 6.74463 4.49997 6.94338 4.49997C7.14213 4.49997 7.33276 4.57886 7.47338 4.71931L10.9734 8.21931C11.1138 8.35994 11.1927 8.55056 11.1927 8.74931C11.1927 8.94806 11.1138 9.13868 10.9734 9.27931C10.9007 9.35315 10.8132 9.41089 10.7168 9.44879C10.6203 9.48669 10.5169 9.5039 10.4134 9.49931Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Fe.render = xa;
var Ca = `
    .p-inputnumber {
        display: inline-flex;
        position: relative;
    }

    .p-inputnumber-button {
        display: flex;
        align-items: center;
        justify-content: center;
        flex: 0 0 auto;
        cursor: pointer;
        background: dt('inputnumber.button.background');
        color: dt('inputnumber.button.color');
        width: dt('inputnumber.button.width');
        transition:
            background dt('inputnumber.transition.duration'),
            color dt('inputnumber.transition.duration'),
            border-color dt('inputnumber.transition.duration'),
            outline-color dt('inputnumber.transition.duration');
    }

    .p-inputnumber-button:disabled {
        cursor: auto;
    }

    .p-inputnumber-button:not(:disabled):hover {
        background: dt('inputnumber.button.hover.background');
        color: dt('inputnumber.button.hover.color');
    }

    .p-inputnumber-button:not(:disabled):active {
        background: dt('inputnumber.button.active.background');
        color: dt('inputnumber.button.active.color');
    }

    .p-inputnumber-stacked .p-inputnumber-button {
        position: relative;
        flex: 1 1 auto;
        border: 0 none;
    }

    .p-inputnumber-stacked .p-inputnumber-button-group {
        display: flex;
        flex-direction: column;
        position: absolute;
        inset-block-start: 1px;
        inset-inline-end: 1px;
        height: calc(100% - 2px);
        z-index: 1;
    }

    .p-inputnumber-stacked .p-inputnumber-increment-button {
        padding: 0;
        border-start-end-radius: calc(dt('inputnumber.button.border.radius') - 1px);
    }

    .p-inputnumber-stacked .p-inputnumber-decrement-button {
        padding: 0;
        border-end-end-radius: calc(dt('inputnumber.button.border.radius') - 1px);
    }

    .p-inputnumber-stacked .p-inputnumber-input {
        padding-inline-end: calc(dt('inputnumber.button.width') + dt('form.field.padding.x'));
    }

    .p-inputnumber-horizontal .p-inputnumber-button {
        border: 1px solid dt('inputnumber.button.border.color');
    }

    .p-inputnumber-horizontal .p-inputnumber-button:hover {
        border-color: dt('inputnumber.button.hover.border.color');
    }

    .p-inputnumber-horizontal .p-inputnumber-button:active {
        border-color: dt('inputnumber.button.active.border.color');
    }

    .p-inputnumber-horizontal .p-inputnumber-increment-button {
        order: 3;
        border-start-end-radius: dt('inputnumber.button.border.radius');
        border-end-end-radius: dt('inputnumber.button.border.radius');
        border-inline-start: 0 none;
    }

    .p-inputnumber-horizontal .p-inputnumber-input {
        order: 2;
        border-radius: 0;
    }

    .p-inputnumber-horizontal .p-inputnumber-decrement-button {
        order: 1;
        border-start-start-radius: dt('inputnumber.button.border.radius');
        border-end-start-radius: dt('inputnumber.button.border.radius');
        border-inline-end: 0 none;
    }

    .p-floatlabel:has(.p-inputnumber-horizontal) label {
        margin-inline-start: dt('inputnumber.button.width');
    }

    .p-inputnumber-vertical {
        flex-direction: column;
    }

    .p-inputnumber-vertical .p-inputnumber-button {
        border: 1px solid dt('inputnumber.button.border.color');
        padding: dt('inputnumber.button.vertical.padding');
    }

    .p-inputnumber-vertical .p-inputnumber-button:hover {
        border-color: dt('inputnumber.button.hover.border.color');
    }

    .p-inputnumber-vertical .p-inputnumber-button:active {
        border-color: dt('inputnumber.button.active.border.color');
    }

    .p-inputnumber-vertical .p-inputnumber-increment-button {
        order: 1;
        border-start-start-radius: dt('inputnumber.button.border.radius');
        border-start-end-radius: dt('inputnumber.button.border.radius');
        width: 100%;
        border-block-end: 0 none;
    }

    .p-inputnumber-vertical .p-inputnumber-input {
        order: 2;
        border-radius: 0;
        text-align: center;
    }

    .p-inputnumber-vertical .p-inputnumber-decrement-button {
        order: 3;
        border-end-start-radius: dt('inputnumber.button.border.radius');
        border-end-end-radius: dt('inputnumber.button.border.radius');
        width: 100%;
        border-block-start: 0 none;
    }

    .p-inputnumber-input {
        flex: 1 1 auto;
    }

    .p-inputnumber-fluid {
        width: 100%;
    }

    .p-inputnumber-fluid .p-inputnumber-input {
        width: 1%;
    }

    .p-inputnumber-fluid.p-inputnumber-vertical .p-inputnumber-input {
        width: 100%;
    }

    .p-inputnumber:has(.p-inputtext-sm) .p-inputnumber-button .p-icon {
        font-size: dt('form.field.sm.font.size');
        width: dt('form.field.sm.font.size');
        height: dt('form.field.sm.font.size');
    }

    .p-inputnumber:has(.p-inputtext-lg) .p-inputnumber-button .p-icon {
        font-size: dt('form.field.lg.font.size');
        width: dt('form.field.lg.font.size');
        height: dt('form.field.lg.font.size');
    }

    .p-inputnumber-clear-icon {
        position: absolute;
        top: 50%;
        margin-top: -0.5rem;
        cursor: pointer;
        inset-inline-end: dt('form.field.padding.x');
        color: dt('form.field.icon.color');
    }

    .p-inputnumber:has(.p-inputnumber-clear-icon) .p-inputnumber-input {
        padding-inline-end: calc((dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .p-inputnumber-stacked .p-inputnumber-clear-icon {
        inset-inline-end: calc(dt('inputnumber.button.width') + dt('form.field.padding.x'));
    }

    .p-inputnumber-stacked:has(.p-inputnumber-clear-icon) .p-inputnumber-input {
        padding-inline-end: calc(dt('inputnumber.button.width') + (dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .p-inputnumber-horizontal .p-inputnumber-clear-icon {
        inset-inline-end: calc(dt('inputnumber.button.width') + dt('form.field.padding.x'));
    }
`, _a = {
  root: function(e) {
    var n = e.instance, a = e.props;
    return ["p-inputnumber p-component p-inputwrapper", {
      "p-invalid": n.$invalid,
      "p-inputwrapper-filled": n.$filled || a.allowEmpty === !1,
      "p-inputwrapper-focus": n.focused,
      "p-inputnumber-stacked": a.showButtons && a.buttonLayout === "stacked",
      "p-inputnumber-horizontal": a.showButtons && a.buttonLayout === "horizontal",
      "p-inputnumber-vertical": a.showButtons && a.buttonLayout === "vertical",
      "p-inputnumber-fluid": n.$fluid
    }];
  },
  pcInputText: "p-inputnumber-input",
  clearIcon: "p-inputnumber-clear-icon",
  buttonGroup: "p-inputnumber-button-group",
  incrementButton: function(e) {
    var n = e.instance, a = e.props;
    return ["p-inputnumber-button p-inputnumber-increment-button", {
      "p-disabled": a.showButtons && a.max !== null && n.maxBoundry()
    }];
  },
  decrementButton: function(e) {
    var n = e.instance, a = e.props;
    return ["p-inputnumber-button p-inputnumber-decrement-button", {
      "p-disabled": a.showButtons && a.min !== null && n.minBoundry()
    }];
  }
}, Ia = je.extend({
  name: "inputnumber",
  style: Ca,
  classes: _a
}), Sa = {
  name: "BaseInputNumber",
  extends: mt,
  props: {
    format: {
      type: Boolean,
      default: !0
    },
    showButtons: {
      type: Boolean,
      default: !1
    },
    buttonLayout: {
      type: String,
      default: "stacked"
    },
    incrementButtonClass: {
      type: String,
      default: null
    },
    decrementButtonClass: {
      type: String,
      default: null
    },
    incrementButtonIcon: {
      type: String,
      default: void 0
    },
    incrementIcon: {
      type: String,
      default: void 0
    },
    decrementButtonIcon: {
      type: String,
      default: void 0
    },
    decrementIcon: {
      type: String,
      default: void 0
    },
    locale: {
      type: String,
      default: void 0
    },
    localeMatcher: {
      type: String,
      default: void 0
    },
    mode: {
      type: String,
      default: "decimal"
    },
    prefix: {
      type: String,
      default: null
    },
    suffix: {
      type: String,
      default: null
    },
    currency: {
      type: String,
      default: void 0
    },
    currencyDisplay: {
      type: String,
      default: void 0
    },
    useGrouping: {
      type: Boolean,
      default: !0
    },
    minFractionDigits: {
      type: Number,
      default: void 0
    },
    maxFractionDigits: {
      type: Number,
      default: void 0
    },
    roundingMode: {
      type: String,
      default: "halfExpand",
      validator: function(e) {
        return ["ceil", "floor", "expand", "trunc", "halfCeil", "halfFloor", "halfExpand", "halfTrunc", "halfEven"].includes(e);
      }
    },
    min: {
      type: Number,
      default: null
    },
    max: {
      type: Number,
      default: null
    },
    step: {
      type: Number,
      default: 1
    },
    allowEmpty: {
      type: Boolean,
      default: !0
    },
    highlightOnFocus: {
      type: Boolean,
      default: !1
    },
    showClear: {
      type: Boolean,
      default: !1
    },
    readonly: {
      type: Boolean,
      default: !1
    },
    placeholder: {
      type: String,
      default: null
    },
    inputId: {
      type: String,
      default: null
    },
    inputClass: {
      type: [String, Object],
      default: null
    },
    inputStyle: {
      type: Object,
      default: null
    },
    ariaLabelledby: {
      type: String,
      default: null
    },
    ariaLabel: {
      type: String,
      default: null
    },
    required: {
      type: Boolean,
      default: !1
    }
  },
  style: Ia,
  provide: function() {
    return {
      $pcInputNumber: this,
      $parentInstance: this
    };
  }
};
function ue(t) {
  "@babel/helpers - typeof";
  return ue = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, ue(t);
}
function Be(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(t);
    e && (a = a.filter(function(u) {
      return Object.getOwnPropertyDescriptor(t, u).enumerable;
    })), n.push.apply(n, a);
  }
  return n;
}
function Ae(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? Be(Object(n), !0).forEach(function(a) {
      ge(t, a, n[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : Be(Object(n)).forEach(function(a) {
      Object.defineProperty(t, a, Object.getOwnPropertyDescriptor(n, a));
    });
  }
  return t;
}
function ge(t, e, n) {
  return (e = Da(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Da(t) {
  var e = Ba(t, "string");
  return ue(e) == "symbol" ? e : e + "";
}
function Ba(t, e) {
  if (ue(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(t, e);
    if (ue(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
function Aa(t) {
  return Va(t) || Ma(t) || Pa(t) || La();
}
function La() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Pa(t, e) {
  if (t) {
    if (typeof t == "string") return ye(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ye(t, e) : void 0;
  }
}
function Ma(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function Va(t) {
  if (Array.isArray(t)) return ye(t);
}
function ye(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, a = Array(e); n < e; n++) a[n] = t[n];
  return a;
}
var Oe = {
  name: "InputNumber",
  extends: Sa,
  inheritAttrs: !1,
  emits: ["input", "focus", "blur"],
  inject: {
    $pcFluid: {
      default: null
    }
  },
  numberFormat: null,
  _numeral: null,
  _decimal: null,
  _group: null,
  _minusSign: null,
  _currency: null,
  _suffix: null,
  _prefix: null,
  _index: null,
  groupChar: "",
  isSpecialChar: null,
  prefixChar: null,
  suffixChar: null,
  timer: null,
  data: function() {
    return {
      // @deprecated
      d_modelValue: this.d_value,
      focused: !1
    };
  },
  watch: {
    d_value: {
      immediate: !0,
      handler: function(e) {
        var n;
        this.d_modelValue = e, (n = this.$refs.clearIcon) !== null && n !== void 0 && (n = n.$el) !== null && n !== void 0 && n.style && (this.$refs.clearIcon.$el.style.display = Ce(e) ? "none" : "block");
      }
    },
    locale: function(e, n) {
      this.updateConstructParser(e, n);
    },
    localeMatcher: function(e, n) {
      this.updateConstructParser(e, n);
    },
    mode: function(e, n) {
      this.updateConstructParser(e, n);
    },
    currency: function(e, n) {
      this.updateConstructParser(e, n);
    },
    currencyDisplay: function(e, n) {
      this.updateConstructParser(e, n);
    },
    useGrouping: function(e, n) {
      this.updateConstructParser(e, n);
    },
    minFractionDigits: function(e, n) {
      this.updateConstructParser(e, n);
    },
    maxFractionDigits: function(e, n) {
      this.updateConstructParser(e, n);
    },
    suffix: function(e, n) {
      this.updateConstructParser(e, n);
    },
    prefix: function(e, n) {
      this.updateConstructParser(e, n);
    }
  },
  created: function() {
    this.constructParser();
  },
  mounted: function() {
    var e;
    (e = this.$refs.clearIcon) !== null && e !== void 0 && (e = e.$el) !== null && e !== void 0 && e.style && (this.$refs.clearIcon.$el.style.display = this.$filled ? "block" : "none");
  },
  methods: {
    getOptions: function() {
      return {
        localeMatcher: this.localeMatcher,
        style: this.mode,
        currency: this.currency,
        currencyDisplay: this.currencyDisplay,
        useGrouping: this.useGrouping,
        minimumFractionDigits: this.minFractionDigits,
        maximumFractionDigits: this.maxFractionDigits,
        roundingMode: this.roundingMode
      };
    },
    constructParser: function() {
      this.numberFormat = new Intl.NumberFormat(this.locale, this.getOptions());
      var e = Aa(new Intl.NumberFormat(this.locale, {
        useGrouping: !1
      }).format(9876543210)).reverse(), n = new Map(e.map(function(a, u) {
        return [a, u];
      }));
      this._numeral = new RegExp("[".concat(e.join(""), "]"), "g"), this._group = this.getGroupingExpression(), this._minusSign = this.getMinusSignExpression(), this._currency = this.getCurrencyExpression(), this._decimal = this.getDecimalExpression(), this._suffix = this.getSuffixExpression(), this._prefix = this.getPrefixExpression(), this._index = function(a) {
        return n.get(a);
      };
    },
    updateConstructParser: function(e, n) {
      e !== n && this.constructParser();
    },
    escapeRegExp: function(e) {
      return e.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&");
    },
    getDecimalExpression: function() {
      var e = new Intl.NumberFormat(this.locale, Ae(Ae({}, this.getOptions()), {}, {
        useGrouping: !1
      })), n = e.format(1.1);
      return n === e.format(1) ? new RegExp("[]", "g") : new RegExp("[".concat(n.replace(this._currency, "").trim().replace(this._numeral, ""), "]"), "g");
    },
    getGroupingExpression: function() {
      var e = new Intl.NumberFormat(this.locale, {
        useGrouping: !0
      });
      return this.groupChar = e.format(1e6).trim().replace(this._numeral, "").charAt(0), new RegExp("[".concat(this.groupChar, "]"), "g");
    },
    getMinusSignExpression: function() {
      var e = new Intl.NumberFormat(this.locale, {
        useGrouping: !1
      });
      return new RegExp("[".concat(e.format(-1).trim().replace(this._numeral, ""), "]"), "g");
    },
    getCurrencyExpression: function() {
      if (this.currency) {
        var e = new Intl.NumberFormat(this.locale, {
          style: "currency",
          currency: this.currency,
          currencyDisplay: this.currencyDisplay,
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
          roundingMode: this.roundingMode
        });
        return new RegExp("[".concat(e.format(1).replace(/\s/g, "").replace(this._numeral, "").replace(this._group, ""), "]"), "g");
      }
      return new RegExp("[]", "g");
    },
    getPrefixExpression: function() {
      if (this.prefix)
        this.prefixChar = this.prefix;
      else {
        var e = new Intl.NumberFormat(this.locale, {
          style: this.mode,
          currency: this.currency,
          currencyDisplay: this.currencyDisplay
        });
        this.prefixChar = e.format(1).split("1")[0];
      }
      return new RegExp("".concat(this.escapeRegExp(this.prefixChar || "")), "g");
    },
    getSuffixExpression: function() {
      if (this.suffix)
        this.suffixChar = this.suffix;
      else {
        var e = new Intl.NumberFormat(this.locale, {
          style: this.mode,
          currency: this.currency,
          currencyDisplay: this.currencyDisplay,
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
          roundingMode: this.roundingMode
        });
        this.suffixChar = e.format(1).split("1")[1];
      }
      return new RegExp("".concat(this.escapeRegExp(this.suffixChar || "")), "g");
    },
    formatValue: function(e) {
      if (e != null) {
        if (e === "-")
          return e;
        if (this.format) {
          var n = new Intl.NumberFormat(this.locale, this.getOptions()), a = n.format(e);
          return this.prefix && (a = this.prefix + a), this.suffix && (a = a + this.suffix), a;
        }
        return e.toString();
      }
      return "";
    },
    parseValue: function(e) {
      var n = e.replace(this._suffix, "").replace(this._prefix, "").trim().replace(/\s/g, "").replace(this._currency, "").replace(this._group, "").replace(this._minusSign, "-").replace(this._decimal, ".").replace(this._numeral, this._index);
      if (n) {
        if (n === "-")
          return n;
        var a = +n;
        return isNaN(a) ? null : a;
      }
      return null;
    },
    repeat: function(e, n, a) {
      var u = this;
      if (!this.readonly) {
        var i = n || 500;
        this.clearTimer(), this.timer = setTimeout(function() {
          u.repeat(e, 40, a);
        }, i), this.spin(e, a);
      }
    },
    addWithPrecision: function(e, n) {
      var a = e.toString(), u = n.toString(), i = a.includes(".") ? a.split(".")[1].length : 0, s = u.includes(".") ? u.split(".")[1].length : 0, p = Math.max(i, s), v = Math.pow(10, p);
      return Math.round((e + n) * v) / v;
    },
    spin: function(e, n) {
      if (this.$refs.input) {
        var a = this.step * n, u = this.parseValue(this.$refs.input.$el.value) || 0, i = this.validateValue(this.addWithPrecision(u, a));
        this.updateInput(i, null, "spin"), this.updateModel(e, i), this.handleOnInput(e, u, i);
      }
    },
    onUpButtonMouseDown: function(e) {
      this.disabled || (this.$refs.input.$el.focus(), this.repeat(e, null, 1), e.preventDefault());
    },
    onUpButtonMouseUp: function() {
      this.disabled || this.clearTimer();
    },
    onUpButtonMouseLeave: function() {
      this.disabled || this.clearTimer();
    },
    onUpButtonKeyUp: function() {
      this.disabled || this.clearTimer();
    },
    onUpButtonKeyDown: function(e) {
      (e.code === "Space" || e.code === "Enter" || e.code === "NumpadEnter") && this.repeat(e, null, 1);
    },
    onDownButtonMouseDown: function(e) {
      this.disabled || (this.$refs.input.$el.focus(), this.repeat(e, null, -1), e.preventDefault());
    },
    onDownButtonMouseUp: function() {
      this.disabled || this.clearTimer();
    },
    onDownButtonMouseLeave: function() {
      this.disabled || this.clearTimer();
    },
    onDownButtonKeyUp: function() {
      this.disabled || this.clearTimer();
    },
    onDownButtonKeyDown: function(e) {
      (e.code === "Space" || e.code === "Enter" || e.code === "NumpadEnter") && this.repeat(e, null, -1);
    },
    onUserInput: function() {
      this.isSpecialChar && (this.$refs.input.$el.value = this.lastValue), this.isSpecialChar = !1;
    },
    onInputKeyDown: function(e) {
      if (!this.readonly && !e.isComposing) {
        if (e.altKey || e.ctrlKey || e.metaKey) {
          this.isSpecialChar = !0, this.lastValue = this.$refs.input.$el.value;
          return;
        }
        this.lastValue = e.target.value;
        var n = e.target.selectionStart, a = e.target.selectionEnd, u = a - n, i = e.target.value, s = null, p = e.code || e.key;
        switch (p) {
          case "ArrowUp":
            this.spin(e, 1), e.preventDefault();
            break;
          case "ArrowDown":
            this.spin(e, -1), e.preventDefault();
            break;
          case "ArrowLeft":
            if (u > 1) {
              var v = this.isNumeralChar(i.charAt(n)) ? n + 1 : n + 2;
              this.$refs.input.$el.setSelectionRange(v, v);
            } else this.isNumeralChar(i.charAt(n - 1)) || e.preventDefault();
            break;
          case "ArrowRight":
            if (u > 1) {
              var k = a - 1;
              this.$refs.input.$el.setSelectionRange(k, k);
            } else this.isNumeralChar(i.charAt(n)) || e.preventDefault();
            break;
          case "Tab":
          case "Enter":
          case "NumpadEnter":
            s = this.validateValue(this.parseValue(i)), this.$refs.input.$el.value = this.formatValue(s), this.$refs.input.$el.setAttribute("aria-valuenow", s), this.updateModel(e, s);
            break;
          case "Backspace": {
            if (e.preventDefault(), n === a) {
              n >= i.length && this.suffixChar !== null && (n = i.length - this.suffixChar.length, this.$refs.input.$el.setSelectionRange(n, n));
              var _ = i.charAt(n - 1), B = this.getDecimalCharIndexes(i), g = B.decimalCharIndex, c = B.decimalCharIndexWithoutPrefix;
              if (this.isNumeralChar(_)) {
                var o = this.getDecimalLength(i);
                if (this._group.test(_))
                  this._group.lastIndex = 0, s = i.slice(0, n - 2) + i.slice(n - 1);
                else if (this._decimal.test(_))
                  this._decimal.lastIndex = 0, o ? this.$refs.input.$el.setSelectionRange(n - 1, n - 1) : s = i.slice(0, n - 1) + i.slice(n);
                else if (g > 0 && n > g) {
                  var m = this.isDecimalMode() && (this.minFractionDigits || 0) < o ? "" : "0";
                  s = i.slice(0, n - 1) + m + i.slice(n);
                } else c === 1 ? (s = i.slice(0, n - 1) + "0" + i.slice(n), s = this.parseValue(s) > 0 ? s : "") : s = i.slice(0, n - 1) + i.slice(n);
              }
              this.updateValue(e, s, null, "delete-single");
            } else
              s = this.deleteRange(i, n, a), this.updateValue(e, s, null, "delete-range");
            break;
          }
          case "Delete":
            if (e.preventDefault(), n === a) {
              var A = i.charAt(n), $ = this.getDecimalCharIndexes(i), U = $.decimalCharIndex, x = $.decimalCharIndexWithoutPrefix;
              if (this.isNumeralChar(A)) {
                var I = this.getDecimalLength(i);
                if (this._group.test(A))
                  this._group.lastIndex = 0, s = i.slice(0, n) + i.slice(n + 2);
                else if (this._decimal.test(A))
                  this._decimal.lastIndex = 0, I ? this.$refs.input.$el.setSelectionRange(n + 1, n + 1) : s = i.slice(0, n) + i.slice(n + 1);
                else if (U > 0 && n > U) {
                  var h = this.isDecimalMode() && (this.minFractionDigits || 0) < I ? "" : "0";
                  s = i.slice(0, n) + h + i.slice(n + 1);
                } else x === 1 ? (s = i.slice(0, n) + "0" + i.slice(n + 1), s = this.parseValue(s) > 0 ? s : "") : s = i.slice(0, n) + i.slice(n + 1);
              }
              this.updateValue(e, s, null, "delete-back-single");
            } else
              s = this.deleteRange(i, n, a), this.updateValue(e, s, null, "delete-range");
            break;
          case "Home":
            e.preventDefault(), _e(this.min) && this.updateModel(e, this.min);
            break;
          case "End":
            e.preventDefault(), _e(this.max) && this.updateModel(e, this.max);
            break;
        }
      }
    },
    onInputKeyPress: function(e) {
      if (!this.readonly) {
        var n = e.key, a = this.isDecimalSign(n), u = this.isMinusSign(n);
        e.code !== "Enter" && e.preventDefault(), (Number(n) >= 0 && Number(n) <= 9 || u || a) && this.insert(e, n, {
          isDecimalSign: a,
          isMinusSign: u
        });
      }
    },
    onPaste: function(e) {
      if (!(this.readonly || this.disabled)) {
        e.preventDefault();
        var n = (e.clipboardData || window.clipboardData).getData("Text");
        if (!(this.inputId === "integeronly" && /[^\d-]/.test(n)) && n) {
          var a = this.parseValue(n);
          a != null && this.insert(e, a.toString());
        }
      }
    },
    onClearClick: function(e) {
      this.updateModel(e, null), this.$refs.input.$el.focus();
    },
    allowMinusSign: function() {
      return this.min === null || this.min < 0;
    },
    isMinusSign: function(e) {
      return this._minusSign.test(e) || e === "-" ? (this._minusSign.lastIndex = 0, !0) : !1;
    },
    isDecimalSign: function(e) {
      var n;
      return (n = this.locale) !== null && n !== void 0 && n.includes("fr") && [".", ","].includes(e) || this._decimal.test(e) ? (this._decimal.lastIndex = 0, !0) : !1;
    },
    isDecimalMode: function() {
      return this.mode === "decimal";
    },
    getDecimalCharIndexes: function(e) {
      var n = e.search(this._decimal);
      this._decimal.lastIndex = 0;
      var a = e.replace(this._prefix, "").trim().replace(/\s/g, "").replace(this._currency, ""), u = a.search(this._decimal);
      return this._decimal.lastIndex = 0, {
        decimalCharIndex: n,
        decimalCharIndexWithoutPrefix: u
      };
    },
    getCharIndexes: function(e) {
      var n = e.search(this._decimal);
      this._decimal.lastIndex = 0;
      var a = e.search(this._minusSign);
      this._minusSign.lastIndex = 0;
      var u = e.search(this._suffix);
      this._suffix.lastIndex = 0;
      var i = e.search(this._currency);
      return this._currency.lastIndex = 0, {
        decimalCharIndex: n,
        minusCharIndex: a,
        suffixCharIndex: u,
        currencyCharIndex: i
      };
    },
    insert: function(e, n) {
      var a = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {
        isDecimalSign: !1,
        isMinusSign: !1
      }, u = n.search(this._minusSign);
      if (this._minusSign.lastIndex = 0, !(!this.allowMinusSign() && u !== -1)) {
        var i = this.$refs.input.$el.selectionStart, s = this.$refs.input.$el.selectionEnd, p = this.$refs.input.$el.value.trim(), v = this.getCharIndexes(p), k = v.decimalCharIndex, _ = v.minusCharIndex, B = v.suffixCharIndex, g = v.currencyCharIndex, c;
        if (a.isMinusSign) {
          var o = _ === -1;
          (i === 0 || i === g + 1) && (c = p, (o || s !== 0) && (c = this.insertText(p, n, 0, s)), this.updateValue(e, c, n, "insert"));
        } else if (a.isDecimalSign)
          k > 0 && i === k ? this.updateValue(e, p, n, "insert") : k > i && k < s ? (c = this.insertText(p, n, i, s), this.updateValue(e, c, n, "insert")) : k === -1 && this.maxFractionDigits && (c = this.insertText(p, n, i, s), this.updateValue(e, c, n, "insert"));
        else {
          var m = this.numberFormat.resolvedOptions().maximumFractionDigits, A = i !== s ? "range-insert" : "insert";
          if (k > 0 && i > k) {
            if (i + n.length - (k + 1) <= m) {
              var $ = g >= i ? g - 1 : B >= i ? B : p.length;
              c = p.slice(0, i) + n + p.slice(i + n.length, $) + p.slice($), this.updateValue(e, c, n, A);
            }
          } else
            c = this.insertText(p, n, i, s), this.updateValue(e, c, n, A);
        }
      }
    },
    insertText: function(e, n, a, u) {
      var i = n === "." ? n : n.split(".");
      if (i.length === 2) {
        var s = e.slice(a, u).search(this._decimal);
        return this._decimal.lastIndex = 0, s > 0 ? e.slice(0, a) + this.formatValue(n) + e.slice(u) : this.formatValue(n) || e;
      } else return u - a === e.length ? this.formatValue(n) : a === 0 ? n + e.slice(u) : u === e.length ? e.slice(0, a) + n : e.slice(0, a) + n + e.slice(u);
    },
    deleteRange: function(e, n, a) {
      var u;
      return a - n === e.length ? u = "" : n === 0 ? u = e.slice(a) : a === e.length ? u = e.slice(0, n) : u = e.slice(0, n) + e.slice(a), u;
    },
    initCursor: function() {
      var e = this.$refs.input.$el.selectionStart, n = this.$refs.input.$el.value, a = n.length, u = null, i = (this.prefixChar || "").length;
      n = n.replace(this._prefix, ""), e = e - i;
      var s = n.charAt(e);
      if (this.isNumeralChar(s))
        return e + i;
      for (var p = e - 1; p >= 0; )
        if (s = n.charAt(p), this.isNumeralChar(s)) {
          u = p + i;
          break;
        } else
          p--;
      if (u !== null)
        this.$refs.input.$el.setSelectionRange(u + 1, u + 1);
      else {
        for (p = e; p < a; )
          if (s = n.charAt(p), this.isNumeralChar(s)) {
            u = p + i;
            break;
          } else
            p++;
        u !== null && this.$refs.input.$el.setSelectionRange(u, u);
      }
      return u || 0;
    },
    onInputClick: function() {
      var e = this.$refs.input.$el.value;
      !this.readonly && e !== xe() && this.initCursor();
    },
    isNumeralChar: function(e) {
      return e.length === 1 && (this._numeral.test(e) || this._decimal.test(e) || this._group.test(e) || this._minusSign.test(e)) ? (this.resetRegex(), !0) : !1;
    },
    resetRegex: function() {
      this._numeral.lastIndex = 0, this._decimal.lastIndex = 0, this._group.lastIndex = 0, this._minusSign.lastIndex = 0;
    },
    updateValue: function(e, n, a, u) {
      var i = this.$refs.input.$el.value, s = null;
      n != null && (s = this.parseValue(n), s = !s && !this.allowEmpty ? 0 : s, this.updateInput(s, a, u, n), this.handleOnInput(e, i, s));
    },
    handleOnInput: function(e, n, a) {
      if (this.isValueChanged(n, a)) {
        var u, i;
        this.$emit("input", {
          originalEvent: e,
          value: a,
          formattedValue: n
        }), (u = (i = this.formField).onInput) === null || u === void 0 || u.call(i, {
          originalEvent: e,
          value: a
        });
      }
    },
    isValueChanged: function(e, n) {
      if (n === null && e !== null)
        return !0;
      if (n != null) {
        var a = typeof e == "string" ? this.parseValue(e) : e;
        return n !== a;
      }
      return !1;
    },
    validateValue: function(e) {
      return e === "-" || e == null ? null : this.min != null && e < this.min ? this.min : this.max != null && e > this.max ? this.max : e;
    },
    updateInput: function(e, n, a, u) {
      var i;
      n = n || "";
      var s = this.$refs.input.$el.value, p = this.formatValue(e), v = s.length;
      if (p !== u && (p = this.concatValues(p, u)), v === 0) {
        this.$refs.input.$el.value = p, this.$refs.input.$el.setSelectionRange(0, 0);
        var k = this.initCursor(), _ = k + n.length;
        this.$refs.input.$el.setSelectionRange(_, _);
      } else {
        var B = this.$refs.input.$el.selectionStart, g = this.$refs.input.$el.selectionEnd;
        this.$refs.input.$el.value = p;
        var c = p.length;
        if (a === "range-insert") {
          var o = this.parseValue((s || "").slice(0, B)), m = o !== null ? o.toString() : "", A = m.split("").join("(".concat(this.groupChar, ")?")), $ = new RegExp(A, "g");
          $.test(p);
          var U = n.split("").join("(".concat(this.groupChar, ")?")), x = new RegExp(U, "g");
          x.test(p.slice($.lastIndex)), g = $.lastIndex + x.lastIndex, this.$refs.input.$el.setSelectionRange(g, g);
        } else if (c === v)
          a === "insert" || a === "delete-back-single" ? this.$refs.input.$el.setSelectionRange(g + 1, g + 1) : a === "delete-single" ? this.$refs.input.$el.setSelectionRange(g - 1, g - 1) : (a === "delete-range" || a === "spin") && this.$refs.input.$el.setSelectionRange(g, g);
        else if (a === "delete-back-single") {
          var I = s.charAt(g - 1), h = s.charAt(g), f = v - c, S = this._group.test(h);
          S && f === 1 ? g += 1 : !S && this.isNumeralChar(I) && (g += -1 * f + 1), this._group.lastIndex = 0, this.$refs.input.$el.setSelectionRange(g, g);
        } else if (s === "-" && a === "insert") {
          this.$refs.input.$el.setSelectionRange(0, 0);
          var K = this.initCursor(), G = K + n.length + 1;
          this.$refs.input.$el.setSelectionRange(G, G);
        } else
          g = g + (c - v), this.$refs.input.$el.setSelectionRange(g, g);
      }
      this.$refs.input.$el.setAttribute("aria-valuenow", e), (i = this.$refs.clearIcon) !== null && i !== void 0 && (i = i.$el) !== null && i !== void 0 && i.style && (this.$refs.clearIcon.$el.style.display = Ce(p) ? "none" : "block");
    },
    concatValues: function(e, n) {
      if (e && n) {
        var a = n.search(this._decimal);
        return this._decimal.lastIndex = 0, this.suffixChar ? a !== -1 ? e.replace(this.suffixChar, "").split(this._decimal)[0] + n.replace(this.suffixChar, "").slice(a) + this.suffixChar : e : a !== -1 ? e.split(this._decimal)[0] + n.slice(a) : e;
      }
      return e;
    },
    getDecimalLength: function(e) {
      if (e) {
        var n = e.split(this._decimal);
        if (n.length === 2)
          return n[1].replace(this._suffix, "").trim().replace(/\s/g, "").replace(this._currency, "").length;
      }
      return 0;
    },
    updateModel: function(e, n) {
      this.writeValue(n, e);
    },
    onInputFocus: function(e) {
      this.focused = !0, !this.disabled && !this.readonly && this.$refs.input.$el.value !== xe() && this.highlightOnFocus && e.target.select(), this.$emit("focus", e);
    },
    onInputBlur: function(e) {
      var n, a;
      this.focused = !1;
      var u = e.target, i = this.validateValue(this.parseValue(u.value));
      this.$emit("blur", {
        originalEvent: e,
        value: u.value
      }), (n = (a = this.formField).onBlur) === null || n === void 0 || n.call(a, e), u.value = this.formatValue(i), u.setAttribute("aria-valuenow", i), this.updateModel(e, i), !this.disabled && !this.readonly && this.highlightOnFocus && Ke();
    },
    clearTimer: function() {
      this.timer && clearTimeout(this.timer);
    },
    maxBoundry: function() {
      return this.d_value >= this.max;
    },
    minBoundry: function() {
      return this.d_value <= this.min;
    }
  },
  computed: {
    upButtonListeners: function() {
      var e = this;
      return {
        mousedown: function(a) {
          return e.onUpButtonMouseDown(a);
        },
        mouseup: function(a) {
          return e.onUpButtonMouseUp(a);
        },
        mouseleave: function(a) {
          return e.onUpButtonMouseLeave(a);
        },
        keydown: function(a) {
          return e.onUpButtonKeyDown(a);
        },
        keyup: function(a) {
          return e.onUpButtonKeyUp(a);
        }
      };
    },
    downButtonListeners: function() {
      var e = this;
      return {
        mousedown: function(a) {
          return e.onDownButtonMouseDown(a);
        },
        mouseup: function(a) {
          return e.onDownButtonMouseUp(a);
        },
        mouseleave: function(a) {
          return e.onDownButtonMouseLeave(a);
        },
        keydown: function(a) {
          return e.onDownButtonKeyDown(a);
        },
        keyup: function(a) {
          return e.onDownButtonKeyUp(a);
        }
      };
    },
    formattedValue: function() {
      var e = !this.d_value && !this.allowEmpty ? 0 : this.d_value;
      return this.formatValue(e);
    },
    getFormatter: function() {
      return this.numberFormat;
    },
    dataP: function() {
      return ze(ge(ge({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size), this.buttonLayout, this.showButtons && this.buttonLayout));
    }
  },
  components: {
    InputText: Re,
    AngleUpIcon: Fe,
    AngleDownIcon: Ne,
    TimesIcon: st
  }
}, Ua = ["data-p"], Ta = ["data-p"], Ea = ["disabled", "data-p"], Ra = ["disabled", "data-p"], Na = ["disabled", "data-p"], Fa = ["disabled", "data-p"];
function Oa(t, e, n, a, u, i) {
  var s = Ie("InputText"), p = Ie("TimesIcon");
  return l(), d("span", W({
    class: t.cx("root")
  }, t.ptmi("root"), {
    "data-p": i.dataP
  }), [M(s, {
    ref: "input",
    id: t.inputId,
    name: t.$formName,
    role: "spinbutton",
    class: ae([t.cx("pcInputText"), t.inputClass]),
    style: et(t.inputStyle),
    defaultValue: i.formattedValue,
    "aria-valuemin": t.min,
    "aria-valuemax": t.max,
    "aria-valuenow": t.d_value,
    inputmode: t.mode === "decimal" && !t.minFractionDigits ? "numeric" : "decimal",
    disabled: t.disabled,
    readonly: t.readonly,
    placeholder: t.placeholder,
    "aria-labelledby": t.ariaLabelledby,
    "aria-label": t.ariaLabel,
    required: t.required,
    size: t.size,
    invalid: t.invalid,
    variant: t.variant,
    onInput: i.onUserInput,
    onKeydown: i.onInputKeyDown,
    onKeypress: i.onInputKeyPress,
    onPaste: i.onPaste,
    onClick: i.onInputClick,
    onFocus: i.onInputFocus,
    onBlur: i.onInputBlur,
    pt: t.ptm("pcInputText"),
    unstyled: t.unstyled,
    "data-p": i.dataP
  }, null, 8, ["id", "name", "class", "style", "defaultValue", "aria-valuemin", "aria-valuemax", "aria-valuenow", "inputmode", "disabled", "readonly", "placeholder", "aria-labelledby", "aria-label", "required", "size", "invalid", "variant", "onInput", "onKeydown", "onKeypress", "onPaste", "onClick", "onFocus", "onBlur", "pt", "unstyled", "data-p"]), t.showClear && t.buttonLayout !== "vertical" ? H(t.$slots, "clearicon", {
    key: 0,
    class: ae(t.cx("clearIcon")),
    clearCallback: i.onClearClick
  }, function() {
    return [M(p, W({
      ref: "clearIcon",
      class: [t.cx("clearIcon")],
      onClick: i.onClearClick
    }, t.ptm("clearIcon")), null, 16, ["class", "onClick"])];
  }) : b("", !0), t.showButtons && t.buttonLayout === "stacked" ? (l(), d("span", W({
    key: 1,
    class: t.cx("buttonGroup")
  }, t.ptm("buttonGroup"), {
    "data-p": i.dataP
  }), [H(t.$slots, "incrementbutton", {
    listeners: i.upButtonListeners
  }, function() {
    return [r("button", W({
      class: [t.cx("incrementButton"), t.incrementButtonClass]
    }, ce(i.upButtonListeners, !0), {
      disabled: t.disabled,
      tabindex: -1,
      "aria-hidden": "true",
      type: "button"
    }, t.ptm("incrementButton"), {
      "data-p": i.dataP
    }), [H(t.$slots, t.$slots.incrementicon ? "incrementicon" : "incrementbuttonicon", {}, function() {
      return [(l(), T(re(t.incrementIcon || t.incrementButtonIcon ? "span" : "AngleUpIcon"), W({
        class: [t.incrementIcon, t.incrementButtonIcon]
      }, t.ptm("incrementIcon"), {
        "data-pc-section": "incrementicon"
      }), null, 16, ["class"]))];
    })], 16, Ea)];
  }), H(t.$slots, "decrementbutton", {
    listeners: i.downButtonListeners
  }, function() {
    return [r("button", W({
      class: [t.cx("decrementButton"), t.decrementButtonClass]
    }, ce(i.downButtonListeners, !0), {
      disabled: t.disabled,
      tabindex: -1,
      "aria-hidden": "true",
      type: "button"
    }, t.ptm("decrementButton"), {
      "data-p": i.dataP
    }), [H(t.$slots, t.$slots.decrementicon ? "decrementicon" : "decrementbuttonicon", {}, function() {
      return [(l(), T(re(t.decrementIcon || t.decrementButtonIcon ? "span" : "AngleDownIcon"), W({
        class: [t.decrementIcon, t.decrementButtonIcon]
      }, t.ptm("decrementIcon"), {
        "data-pc-section": "decrementicon"
      }), null, 16, ["class"]))];
    })], 16, Ra)];
  })], 16, Ta)) : b("", !0), H(t.$slots, "incrementbutton", {
    listeners: i.upButtonListeners
  }, function() {
    return [t.showButtons && t.buttonLayout !== "stacked" ? (l(), d("button", W({
      key: 0,
      class: [t.cx("incrementButton"), t.incrementButtonClass]
    }, ce(i.upButtonListeners, !0), {
      disabled: t.disabled,
      tabindex: -1,
      "aria-hidden": "true",
      type: "button"
    }, t.ptm("incrementButton"), {
      "data-p": i.dataP
    }), [H(t.$slots, t.$slots.incrementicon ? "incrementicon" : "incrementbuttonicon", {}, function() {
      return [(l(), T(re(t.incrementIcon || t.incrementButtonIcon ? "span" : "AngleUpIcon"), W({
        class: [t.incrementIcon, t.incrementButtonIcon]
      }, t.ptm("incrementIcon"), {
        "data-pc-section": "incrementicon"
      }), null, 16, ["class"]))];
    })], 16, Na)) : b("", !0)];
  }), H(t.$slots, "decrementbutton", {
    listeners: i.downButtonListeners
  }, function() {
    return [t.showButtons && t.buttonLayout !== "stacked" ? (l(), d("button", W({
      key: 0,
      class: [t.cx("decrementButton"), t.decrementButtonClass]
    }, ce(i.downButtonListeners, !0), {
      disabled: t.disabled,
      tabindex: -1,
      "aria-hidden": "true",
      type: "button"
    }, t.ptm("decrementButton"), {
      "data-p": i.dataP
    }), [H(t.$slots, t.$slots.decrementicon ? "decrementicon" : "decrementbuttonicon", {}, function() {
      return [(l(), T(re(t.decrementIcon || t.decrementButtonIcon ? "span" : "AngleDownIcon"), W({
        class: [t.decrementIcon, t.decrementButtonIcon]
      }, t.ptm("decrementIcon"), {
        "data-pc-section": "decrementicon"
      }), null, 16, ["class"]))];
    })], 16, Fa)) : b("", !0)];
  })], 16, Ua);
}
Oe.render = Oa;
const ja = {
  class: "ac-stack ac-limits",
  "aria-label": "Limits"
}, za = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, Ka = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, qa = {
  key: 2,
  class: "ac-limit-status",
  role: "status"
}, Ga = { class: "ac-card-title" }, Wa = ["onSubmit"], Ha = ["for"], Za = ["id"], Ya = { class: "ac-limit-control" }, Ja = { class: "ac-hint" }, Qa = { class: "ac-limit-actions" }, Xa = {
  key: 0,
  class: "kx-err ac-limit-error",
  role: "alert"
}, ei = /* @__PURE__ */ X({
  __name: "limits",
  emits: ["saved"],
  setup(t, { emit: e }) {
    const n = e, a = $e(), u = w([]), i = w({}), s = w({}), p = w(""), v = w(""), k = w(!1), _ = w(""), B = F(() => {
      if (!k.value) return;
      const m = u.value.length, A = u.value.filter(($) => $.overridden).length;
      return `${m} ${m === 1 ? "limit" : "limits"} · ${A} overridden`;
    }), g = F(() => {
      const m = /* @__PURE__ */ new Map();
      for (const A of [...u.value].sort(($, U) => $.order - U.order)) {
        const $ = m.get(A.category) ?? [];
        $.push(A), m.set(A.category, $);
      }
      return m;
    }), c = me(async () => {
      try {
        const m = await Z.limits();
        if (!a()) return;
        if (!m.length) throw new Error("No Autocode limits were found.");
        const A = new Map(u.value.map(($) => [$.key, $.value]));
        for (const $ of m) {
          const U = i.value[$.key];
          (U === void 0 || U === A.get($.key) || v.value === $.key) && (i.value[$.key] = $.value);
        }
        u.value = m, k.value = !0, p.value = "";
      } catch (m) {
        a() && (p.value = Y(m, "Could not load limits."));
      }
    }, a);
    pe(c);
    async function o(m, A = !1) {
      const $ = A ? null : i.value[m.key];
      if (!(v.value || !A && ($ == null || $ === "" || $ === m.value))) {
        v.value = m.key, _.value = "", s.value[m.key] = "";
        try {
          if (m.key === "run_retention" && !await le.confirm({
            header: "Change run retention?",
            message: "Shorter retention can delete completed runs and their logs.",
            acceptLabel: "Change retention",
            rejectLabel: "Cancel"
          }) || !a() || (await Z.saveLimit(m.key, $ ?? null), !a()) || (await c(), !a())) return;
          p.value || (_.value = A ? `${m.title} reset to default.` : `${m.title} saved.`), n("saved");
        } catch (U) {
          a() && (s.value[m.key] = Y(U, "Could not save this limit."));
        } finally {
          a() && (v.value = "");
        }
      }
    }
    return (m, A) => (l(), d("section", ja, [
      M(oe, {
        title: "Limits",
        subtitle: "Set task resource defaults and run retention. Enter durations such as 30m or 2h.",
        count: B.value
      }, null, 8, ["count"]),
      !k.value && !p.value ? (l(), d("p", za, "Loading limits…")) : b("", !0),
      p.value ? (l(), d("div", Ka, [
        O(C(p.value) + " ", 1),
        M(y(ne), {
          label: "Retry",
          severity: "secondary",
          text: "",
          size: "small",
          onClick: y(c)
        }, null, 8, ["onClick"])
      ])) : b("", !0),
      _.value ? (l(), d("p", qa, C(_.value), 1)) : b("", !0),
      (l(!0), d(z, null, J(g.value, ([$, U]) => (l(), d("section", {
        key: $,
        class: "ac-card ac-limit-group"
      }, [
        r("h3", Ga, C($), 1),
        (l(!0), d(z, null, J(U, (x) => (l(), d("form", {
          key: x.key,
          class: "ac-limit-row",
          onSubmit: tt((I) => o(x), ["prevent"])
        }, [
          r("div", null, [
            r("label", {
              for: "ac-limit-" + x.key,
              class: "ac-strong"
            }, C(x.title), 9, Ha),
            r("p", {
              id: "ac-limit-help-" + x.key,
              class: "ac-hint"
            }, C(x.description), 9, Za)
          ]),
          r("div", Ya, [
            x.value_type === "int" ? (l(), T(y(Oe), {
              key: 0,
              "input-id": "ac-limit-" + x.key,
              "model-value": typeof i.value[x.key] == "number" ? Number(i.value[x.key]) : null,
              "input-props": { "aria-describedby": "ac-limit-help-" + x.key },
              disabled: !!v.value,
              fluid: "",
              onInput: (I) => i.value[x.key] = typeof I.value == "number" ? I.value : null,
              "onUpdate:modelValue": (I) => i.value[x.key] = I
            }, null, 8, ["input-id", "model-value", "input-props", "disabled", "onInput", "onUpdate:modelValue"])) : (l(), T(y(Re), {
              key: 1,
              id: "ac-limit-" + x.key,
              "model-value": String(i.value[x.key] ?? ""),
              "aria-describedby": "ac-limit-help-" + x.key,
              disabled: !!v.value,
              fluid: "",
              "onUpdate:modelValue": (I) => i.value[x.key] = I ?? ""
            }, null, 8, ["id", "model-value", "aria-describedby", "disabled", "onUpdate:modelValue"])),
            r("p", Ja, C(x.unit) + " · " + C(x.overridden ? `Override · default ${x.default}` : "Default"), 1)
          ]),
          r("div", Qa, [
            i.value[x.key] !== x.value ? (l(), T(y(ne), {
              key: 0,
              type: "submit",
              label: "Save",
              size: "small",
              "aria-label": "Save " + x.title,
              disabled: !!v.value || i.value[x.key] == null || i.value[x.key] === ""
            }, null, 8, ["aria-label", "disabled"])) : b("", !0),
            x.overridden ? (l(), T(y(ne), {
              key: 1,
              type: "button",
              label: "Reset",
              size: "small",
              text: "",
              severity: "secondary",
              "aria-label": "Reset " + x.title + " to default",
              disabled: !!v.value,
              onClick: (I) => o(x, !0)
            }, null, 8, ["aria-label", "disabled", "onClick"])) : b("", !0)
          ]),
          s.value[x.key] ? (l(), d("p", Xa, C(s.value[x.key]), 1)) : b("", !0)
        ], 40, Wa))), 128))
      ]))), 128))
    ]));
  }
}), ti = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, ni = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, ai = /* @__PURE__ */ X({
  __name: "account-provider-mount",
  props: {
    tag: {},
    providerId: {}
  },
  emits: ["changed"],
  setup(t, { emit: e }) {
    const n = t, a = e, u = w(null), i = w(0), s = w(!1), p = w("");
    return ee([u, i], async ([v], k, _) => {
      if (!v) return;
      let B = !0;
      const g = (c) => {
        if (c instanceof CustomEvent && c.detail?.success === !1) {
          p.value = c.detail.error || "Could not complete account setup.";
          return;
        }
        p.value = "", a("changed");
      };
      _(() => {
        B = !1, v.replaceChildren();
      }), s.value = !0, p.value = "";
      try {
        if (await nt(n.tag, { timeoutMs: 8e3 }), !B) return;
        const c = document.createElement(n.tag);
        c.setAttribute("provider-id", n.providerId), c.addEventListener("connection-saved", g), c.addEventListener("oauth-result", g), v.replaceChildren(c);
      } catch (c) {
        B && (p.value = Y(c, "Could not load the provider’s account editor."));
      } finally {
        B && (s.value = !1);
      }
    }), (v, k) => (l(), d(z, null, [
      s.value ? (l(), d("p", ti, "Loading account editor…")) : b("", !0),
      p.value ? (l(), d("div", ni, [
        O(C(p.value) + " ", 1),
        M(y(ne), {
          label: "Retry",
          severity: "secondary",
          text: "",
          size: "small",
          onClick: k[0] || (k[0] = (_) => i.value++)
        })
      ])) : b("", !0),
      r("div", {
        ref_key: "container",
        ref: u
      }, null, 512)
    ], 64));
  }
}), ii = {
  class: "kx-card ac-provider-choice",
  type: "button"
}, si = { class: "kx-card-head" }, ri = { class: "ac-provider-icon" }, li = { class: "kx-card-id" }, oi = { class: "kx-card-name" }, ui = { class: "kx-card-desc" }, ci = { class: "kx-card-meta" }, di = {
  key: 0,
  class: "ac-muted"
}, Le = /* @__PURE__ */ X({
  __name: "provider-choice",
  props: {
    title: {},
    hint: {},
    icon: {},
    status: {},
    count: {},
    severity: {}
  },
  setup(t) {
    return (e, n) => (l(), d("button", ii, [
      r("span", si, [
        r("span", ri, [
          M(y(R), {
            icon: t.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        r("span", li, [
          r("span", oi, C(t.title), 1),
          r("span", ui, C(t.hint), 1)
        ]),
        M(y(R), {
          icon: "tabler:chevron-right",
          class: "ac-provider-arrow",
          "aria-hidden": "true"
        })
      ]),
      r("span", ci, [
        M(y(rt), {
          value: t.status,
          severity: t.severity
        }, null, 8, ["value", "severity"]),
        t.count ? (l(), d("small", di, C(t.count), 1)) : b("", !0)
      ])
    ]));
  }
}), pi = {
  class: "ac-stack ac-provider-page",
  "aria-label": "Accounts"
}, mi = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, fi = {
  key: 1,
  class: "kx-err inline",
  role: "alert"
}, hi = {
  key: 2,
  class: "ac-stack"
}, vi = { class: "ac-hint" }, bi = {
  key: 3,
  class: "ac-stack"
}, gi = {
  key: 0,
  class: "ac-muted"
}, yi = {
  key: 1,
  "aria-label": "Account providers",
  class: "ac-stack"
}, ki = {
  key: 0,
  class: "ac-provider-grid"
}, $i = { class: "ac-provider-grid" }, wi = /* @__PURE__ */ X({
  __name: "account-management",
  props: {
    active: { type: Boolean, default: !0 }
  },
  setup(t) {
    const e = t, n = w([]), a = w([]), u = w(""), i = w(!1), s = w(""), p = w();
    let v;
    const k = pt(), _ = $e(), B = F(() => {
      const I = /* @__PURE__ */ new Map();
      for (const h of a.value) {
        const f = I.get(h.agent) ?? [];
        f.push(h), I.set(h.agent, f);
      }
      return I;
    }), g = F(() => {
      const I = new Set(n.value.map((h) => h.agent));
      return [...n.value, ...Array.from(B.value.keys()).filter((h) => !I.has(h)).map((h) => ({ agent: h, title: h, provider_id: h, icon: "tabler:terminal-off", create_ui_id: void 0 }))].map((h) => {
        const f = B.value.get(h.agent) ?? [], S = f.map((ie) => De(ie, k.value)), K = S.filter((ie) => ie.state === "ready").length, G = S.find((ie) => ie.state === "cooling"), L = lt(h.agent, h.title), E = h.agent === "codex" ? 0 : h.agent === "claude" ? 1 : 2, N = I.has(h.agent), se = N ? K ? "Ready" : G ? G.label : f.length ? "Needs attention" : "Not set up" : "Provider unavailable", fe = K ? "success" : G ? "warn" : f.length ? "danger" : "secondary";
        return {
          ...h,
          ...L,
          rank: E,
          status: se,
          ready: K,
          total: f.length,
          installed: N,
          severity: fe
        };
      }).sort((h, f) => +!!f.total - +!!h.total || h.rank - f.rank || h.name.localeCompare(f.name));
    }), c = F(() => g.value.filter((I) => I.total || I.rank < 2)), o = F(() => g.value.filter((I) => !I.total && I.rank === 2)), m = F(() => g.value.find((I) => I.provider_id === u.value));
    ee(() => e.active, (I) => {
      I || (u.value = "");
    });
    const A = F(() => i.value ? a.value.length ? `${a.value.filter((h) => De(h, k.value).state === "ready").length} of ${a.value.length} ready` : "No accounts yet" : void 0);
    async function $(I, h) {
      h.currentTarget instanceof HTMLElement && (v = h.currentTarget), u.value = I, await Se(), p.value?.focus();
    }
    async function U() {
      u.value = "", await Se(), v?.focus();
    }
    const x = me(async () => {
      try {
        const I = await Z.managedAccounts();
        if (!_()) return;
        n.value = I.providers, a.value = I.accounts, i.value = !0, s.value = "";
      } catch (I) {
        _() && (s.value = Y(I, "Could not load account providers."));
      }
    }, _);
    return pe(x), (I, h) => (l(), d("section", pi, [
      !i.value && !s.value ? (l(), d("p", mi, "Loading account providers…")) : b("", !0),
      s.value ? (l(), d("p", fi, [
        O(C(s.value) + " ", 1),
        M(y(ne), {
          label: "Retry",
          severity: "secondary",
          text: "",
          size: "small",
          onClick: y(x)
        }, null, 8, ["onClick"])
      ])) : b("", !0),
      m.value ? (l(), d("div", hi, [
        r("div", {
          ref_key: "detailHeading",
          ref: p,
          tabindex: "-1"
        }, [
          M(oe, {
            title: m.value.name,
            subtitle: m.value.hint,
            count: m.value.total ? `${m.value.ready} of ${m.value.total} ready` : m.value.status
          }, {
            actions: te(() => [
              M(y(ne), {
                label: "All providers",
                text: "",
                severity: "secondary",
                size: "small",
                onClick: U
              })
            ]),
            _: 1
          }, 8, ["title", "subtitle", "count"])
        ], 512),
        m.value.create_ui_id ? (l(), T(ai, {
          key: m.value.provider_id,
          tag: m.value.create_ui_id,
          "provider-id": m.value.provider_id,
          onChanged: y(x)
        }, null, 8, ["tag", "provider-id", "onChanged"])) : (l(), d(z, { key: 1 }, [
          r("p", vi, C(m.value.installed ? "This provider does not offer account setup." : "This provider is unavailable. You can still manage its existing accounts."), 1),
          m.value.total ? (l(), T(ot, {
            key: m.value.agent,
            query: "",
            "selected-agent": m.value.agent,
            management: "",
            "allow-setup": !1,
            onChanged: y(x)
          }, null, 8, ["selected-agent", "onChanged"])) : b("", !0)
        ], 64))
      ])) : b("", !0),
      i.value ? j((l(), d("div", bi, [
        M(oe, {
          title: "Accounts",
          subtitle: "Connect a provider to run tasks, see usage, and manage access.",
          count: A.value
        }, null, 8, ["count"]),
        g.value.length ? (l(), d("nav", yi, [
          c.value.length ? (l(), d("div", ki, [
            (l(!0), d(z, null, J(c.value, (f) => (l(), T(Le, {
              key: f.provider_id,
              "data-account-provider": f.provider_id,
              title: f.name,
              hint: f.hint,
              icon: f.icon || "tabler:terminal-2",
              status: f.status,
              severity: f.severity,
              count: f.total ? `${f.ready} of ${f.total} ready` : void 0,
              onClick: (S) => $(f.provider_id, S)
            }, null, 8, ["data-account-provider", "title", "hint", "icon", "status", "severity", "count", "onClick"]))), 128))
          ])) : b("", !0),
          o.value.length ? (l(), T(Ee, {
            key: 1,
            label: `More providers · ${o.value.length}`,
            open: !c.value.length
          }, {
            default: te(() => [
              r("div", $i, [
                (l(!0), d(z, null, J(o.value, (f) => (l(), T(Le, {
                  key: f.provider_id,
                  "data-account-provider": f.provider_id,
                  title: f.name,
                  hint: f.hint,
                  icon: f.icon || "tabler:terminal-2",
                  status: f.status,
                  severity: f.severity,
                  onClick: (S) => $(f.provider_id, S)
                }, null, 8, ["data-account-provider", "title", "hint", "icon", "status", "severity", "onClick"]))), 128))
              ])
            ]),
            _: 1
          }, 8, ["label", "open"])) : b("", !0)
        ])) : (l(), d("p", gi, "Install an Autocode provider in System → Modules, then return here to connect an account."))
      ], 512)), [
        [de, !m.value]
      ]) : b("", !0)
    ]));
  }
}), xi = { class: "ac ac-admin" }, Ci = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, _i = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, Ii = {
  key: 2,
  class: "ac-muted"
}, Si = {
  key: 3,
  class: "ac-settings-layout"
}, Di = ["aria-label"], Bi = { class: "ac-settings-content" }, Ai = /* @__PURE__ */ X({
  __name: "admin",
  setup(t) {
    const e = [
      { id: "images", label: "Images", icon: "tabler:box", permission: "can_images" },
      { id: "workspaces", label: "Workspaces", icon: "tabler:folder", permission: "can_workspaces" },
      { id: "docker", label: "Docker", icon: "tabler:brand-docker", permission: "can_prune" },
      { id: "limits", label: "Limits", icon: "tabler:adjustments", permission: "can_limits" },
      { id: "accounts", label: "Accounts", icon: "tabler:key", permission: "can_accounts" }
    ], n = qe(), a = Ge(), { catalog: u, error: i, load: s } = ut(), p = F(() => u.value?.settings_path || "/system/autocode"), v = w(_(n.value.route?.includes("?") ? n.value.route : at.context?.route)), k = it("@history", ({ path: L }) => {
      L.split(/[?#]/, 1)[0] === p.value && (v.value = _(L));
    });
    Me(k), ee(() => n.value.route, (L) => {
      L?.includes("?") && (v.value = _(L));
    });
    function _(L) {
      const E = new URLSearchParams(L?.split("?")[1]?.split("#", 1)[0]).get("section");
      return e.find((N) => N.id === E)?.id;
    }
    function B(L) {
      const E = g.value.find((N) => N.id === L);
      !E || E.id === o.value || (v.value = E.id, a("navigate", { path: p.value + "?section=" + L }));
    }
    const g = F(() => e.filter((L) => u.value?.[L.permission])), c = F(() => g.value.find((L) => L.id === v.value) ?? g.value[0]), o = F(() => c.value?.id), m = F(() => [
      { heading: "Execution", items: g.value.filter((L) => L.id === "images" || L.id === "workspaces" || L.id === "docker") },
      { heading: "Configuration", items: g.value.filter((L) => L.id === "limits" || L.id === "accounts") }
    ].filter((L) => L.items.length).map((L) => ({
      heading: L.heading,
      items: L.items.map(({ id: E, label: N, icon: se }) => ({ value: E, label: N, icon: se }))
    }))), A = w(""), $ = w(), U = w(), x = w(), I = w(null), h = w(null), f = F(() => {
      if (o.value === "images") return { title: "Images", subtitle: "Manage the container images that run tasks.", count: S($.value, "image", "images"), action: $.value ? "Add image" : void 0 };
      if (o.value === "workspaces") return { title: "Workspaces", subtitle: "Manage the host directories that tasks can use.", count: S(U.value, "workspace", "workspaces"), action: U.value ? "Add workspace" : void 0 };
    });
    ee(o, () => {
      A.value = "", x.value && (x.value.scrollTop = 0);
    });
    function S(L, E, N) {
      return L === void 0 ? void 0 : `${L} ${L === 1 ? E : N}`;
    }
    function K() {
      o.value === "images" ? I.value?.open() : o.value === "workspaces" && h.value?.open();
    }
    function G(L) {
      L.button === 0 && L.target instanceof Element && L.target.closest(".kx-settings-rail-item:focus-visible")?.blur();
    }
    return (L, E) => (l(), d("div", xi, [
      y(i) && !y(u) ? (l(), d("p", Ci, [
        O(C(y(i)) + " ", 1),
        r("button", {
          class: "ac-link kx-focus-outline",
          type: "button",
          onClick: E[0] || (E[0] = //@ts-ignore
          (...N) => y(s) && y(s)(...N))
        }, "Retry")
      ])) : y(u) ? o.value ? (l(), d("div", Si, [
        M(_t, {
          label: "Autocode settings",
          value: o.value,
          groups: m.value,
          "onUpdate:value": B,
          onPointerdown: G
        }, null, 8, ["value", "groups"]),
        r("main", {
          ref_key: "content",
          ref: x,
          class: "ac-settings-pane",
          "aria-label": c.value?.label
        }, [
          r("div", Bi, [
            f.value ? (l(), T(oe, W({ key: 0 }, f.value, {
              query: A.value,
              "onUpdate:query": E[1] || (E[1] = (N) => A.value = N),
              placeholder: f.value.count && f.value.action ? `Search ${o.value}…` : void 0,
              onCreate: K
            }), null, 16, ["query", "placeholder"])) : b("", !0),
            y(u).can_images ? j((l(), T(An, {
              key: 1,
              ref_key: "images",
              ref: I,
              query: o.value === "images" ? A.value : "",
              onCount: E[2] || (E[2] = (N) => $.value = N)
            }, null, 8, ["query"])), [
              [de, o.value === "images"]
            ]) : b("", !0),
            y(u).can_workspaces ? j((l(), T(ra, {
              key: 2,
              ref_key: "workspaces",
              ref: h,
              query: o.value === "workspaces" ? A.value : "",
              onCount: E[3] || (E[3] = (N) => U.value = N)
            }, null, 8, ["query"])), [
              [de, o.value === "workspaces"]
            ]) : b("", !0),
            o.value === "docker" ? (l(), T(da, { key: 3 })) : b("", !0),
            o.value === "limits" ? (l(), T(ei, {
              key: 4,
              onSaved: y(s)
            }, null, 8, ["onSaved"])) : b("", !0),
            y(u).can_accounts ? j((l(), T(wi, {
              key: 5,
              active: o.value === "accounts"
            }, null, 8, ["active"])), [
              [de, o.value === "accounts"]
            ]) : b("", !0)
          ])
        ], 8, Di)
      ])) : (l(), d("p", Ii, "Ask an administrator for access to the Autocode settings you need.")) : (l(), d("div", _i, [
        M(y(R), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        E[4] || (E[4] = O(" Loading…", -1))
      ]))
    ]));
  }
}), Ri = {
  rootComponent: Ai,
  plugins: [We]
};
export {
  Ri as mountConfig
};
