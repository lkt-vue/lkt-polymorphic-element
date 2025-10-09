import { defineComponent as V, computed as v, resolveComponent as y, createBlock as a, isRef as p, openBlock as l, resolveDynamicComponent as c, mergeProps as n, withCtx as m, createElementBlock as d, createCommentVNode as k, Fragment as f, renderList as i } from "vue";
const h = /* @__PURE__ */ V({
  __name: "LktPolymorphicElement",
  props: {
    tag: { default: "div" },
    class: { default: "" },
    text: { default: "" },
    title: { default: "" },
    props: { default: () => ({}) },
    vModels: { default: () => ({
      modelValue: null
    }) },
    content: { default: () => [] }
  },
  setup(e) {
    const o = e, g = v(() => {
      switch (o.tag) {
        case "lkt-accordion":
        case "lkt-carousel":
        case "lkt-field":
        case "lkt-form":
        case "lkt-menu":
        case "lkt-paginator":
        case "lkt-progress":
        case "lkt-step-progress":
        case "lkt-table":
        case "lkt-tabs":
        case "lkt-tooltip":
          return !0;
      }
      return !1;
    });
    return (M, u) => {
      const r = y("lkt-polymorphic-element", !0);
      return g.value && p(e.vModels.modelValue) ? (l(), a(c(e.tag), n({
        key: 0,
        class: o.class
      }, o.props, {
        modelValue: e.vModels.modelValue.value,
        "onUpdate:modelValue": u[0] || (u[0] = (t) => e.vModels.modelValue.value = t)
      }), {
        default: m(() => {
          var t;
          return [
            ((t = e.content) == null ? void 0 : t.length) > 0 ? (l(!0), d(f, { key: 0 }, i(e.content, (s) => (l(), a(r, n({ ref_for: !0 }, s), null, 16))), 256)) : k("", !0)
          ];
        }),
        _: 1
      }, 16, ["class", "modelValue"])) : g.value ? (l(), a(c(e.tag), n({
        key: 1,
        class: o.class
      }, o.props, {
        modelValue: e.vModels.modelValue,
        "onUpdate:modelValue": u[1] || (u[1] = (t) => e.vModels.modelValue = t)
      }), {
        default: m(() => {
          var t;
          return [
            ((t = e.content) == null ? void 0 : t.length) > 0 ? (l(!0), d(f, { key: 0 }, i(e.content, (s) => (l(), a(r, n({ ref_for: !0 }, s), null, 16))), 256)) : k("", !0)
          ];
        }),
        _: 1
      }, 16, ["class", "modelValue"])) : (l(), a(c(e.tag), n({
        key: 2,
        class: o.class
      }, o.props), {
        default: m(() => {
          var t;
          return [
            ((t = e.content) == null ? void 0 : t.length) > 0 ? (l(!0), d(f, { key: 0 }, i(e.content, (s) => (l(), a(r, n({ ref_for: !0 }, s), null, 16))), 256)) : k("", !0)
          ];
        }),
        _: 1
      }, 16, ["class"]));
    };
  }
}), x = {
  install: (e, o) => {
    e.component("lkt-polymorphic-element", h);
  }
};
export {
  x as default
};
