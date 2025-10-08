import { defineComponent as g, computed as y, resolveComponent as h, createBlock as a, openBlock as o, resolveDynamicComponent as u, mergeProps as n, withCtx as m, createElementBlock as d, createCommentVNode as k, Fragment as i, renderList as f } from "vue";
const V = /* @__PURE__ */ g({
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
    const l = e, p = y(() => {
      switch (l.tag) {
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
    return (v, c) => {
      const r = h("lkt-polymorphic-element", !0);
      return p.value ? (o(), a(u(e.tag), n({
        key: 0,
        class: l.class
      }, l.props, {
        modelValue: e.vModels.modelValue,
        "onUpdate:modelValue": c[0] || (c[0] = (t) => e.vModels.modelValue = t)
      }), {
        default: m(() => {
          var t;
          return [
            ((t = e.content) == null ? void 0 : t.length) > 0 ? (o(!0), d(i, { key: 0 }, f(e.content, (s) => (o(), a(r, n({ ref_for: !0 }, s), null, 16))), 256)) : k("", !0)
          ];
        }),
        _: 1
      }, 16, ["class", "modelValue"])) : (o(), a(u(e.tag), n({
        key: 1,
        class: l.class
      }, l.props), {
        default: m(() => {
          var t;
          return [
            ((t = e.content) == null ? void 0 : t.length) > 0 ? (o(!0), d(i, { key: 0 }, f(e.content, (s) => (o(), a(r, n({ ref_for: !0 }, s), null, 16))), 256)) : k("", !0)
          ];
        }),
        _: 1
      }, 16, ["class"]));
    };
  }
}), x = {
  install: (e, l) => {
    e.component("lkt-polymorphic-element", V);
  }
};
export {
  x as default
};
