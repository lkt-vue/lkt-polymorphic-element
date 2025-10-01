import { defineComponent as g, computed as h, resolveComponent as y, createElementBlock as r, openBlock as l, Fragment as c, createBlock as a, createCommentVNode as u, resolveDynamicComponent as i, mergeProps as n, withCtx as k, renderList as f } from "vue";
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
    const o = e, p = h(() => {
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
    return (v, m) => {
      const d = y("lkt-polymorphic-element", !0);
      return l(), r(c, null, [
        p.value ? (l(), a(i(e.tag), n({
          key: 0,
          class: o.class
        }, o.props, {
          modelValue: e.vModels.modelValue,
          "onUpdate:modelValue": m[0] || (m[0] = (t) => e.vModels.modelValue = t)
        }), {
          default: k(() => {
            var t;
            return [
              ((t = e.content) == null ? void 0 : t.length) > 0 ? (l(!0), r(c, { key: 0 }, f(e.content, (s) => (l(), a(d, n({ ref_for: !0 }, s), null, 16))), 256)) : u("", !0)
            ];
          }),
          _: 1
        }, 16, ["class", "modelValue"])) : u("", !0),
        (l(), a(i(e.tag), n({
          class: o.class
        }, o.props), {
          default: k(() => {
            var t;
            return [
              ((t = e.content) == null ? void 0 : t.length) > 0 ? (l(!0), r(c, { key: 0 }, f(e.content, (s) => (l(), a(d, n({ ref_for: !0 }, s), null, 16))), 256)) : u("", !0)
            ];
          }),
          _: 1
        }, 16, ["class"]))
      ], 64);
    };
  }
}), x = {
  install: (e, o) => {
    e.component("lkt-polymorphic-element", V);
  }
};
export {
  x as default
};
