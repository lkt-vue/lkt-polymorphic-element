import { defineComponent as v, computed as x, resolveComponent as h, createBlock as o, isRef as M, openBlock as l, resolveDynamicComponent as k, mergeProps as n, withCtx as i, createElementBlock as u, createCommentVNode as s, Fragment as r, createTextVNode as f, toDisplayString as y, renderList as g } from "vue";
const p = /* @__PURE__ */ v({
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
    const a = e, V = x(() => {
      switch (a.tag) {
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
    return (C, d) => {
      const m = h("lkt-polymorphic-element", !0);
      return V.value && M(e.vModels.modelValue) ? (l(), o(k(e.tag), n({
        key: 0,
        class: a.class
      }, a.props, {
        modelValue: e.vModels.modelValue.value,
        "onUpdate:modelValue": d[0] || (d[0] = (t) => e.vModels.modelValue.value = t)
      }), {
        default: i(() => {
          var t;
          return [
            a.text ? (l(), u(r, { key: 0 }, [
              f(y(e.text), 1)
            ], 64)) : s("", !0),
            ((t = e.content) == null ? void 0 : t.length) > 0 ? (l(!0), u(r, { key: 1 }, g(e.content, (c) => (l(), o(m, n({ ref_for: !0 }, c), null, 16))), 256)) : s("", !0)
          ];
        }),
        _: 1
      }, 16, ["class", "modelValue"])) : V.value ? (l(), o(k(e.tag), n({
        key: 1,
        class: a.class
      }, a.props, {
        modelValue: e.vModels.modelValue,
        "onUpdate:modelValue": d[1] || (d[1] = (t) => e.vModels.modelValue = t)
      }), {
        default: i(() => {
          var t;
          return [
            a.text ? (l(), u(r, { key: 0 }, [
              f(y(e.text), 1)
            ], 64)) : s("", !0),
            ((t = e.content) == null ? void 0 : t.length) > 0 ? (l(!0), u(r, { key: 1 }, g(e.content, (c) => (l(), o(m, n({ ref_for: !0 }, c), null, 16))), 256)) : s("", !0)
          ];
        }),
        _: 1
      }, 16, ["class", "modelValue"])) : (l(), o(k(e.tag), n({
        key: 2,
        class: a.class
      }, a.props), {
        default: i(() => {
          var t;
          return [
            a.text ? (l(), u(r, { key: 0 }, [
              f(y(e.text), 1)
            ], 64)) : s("", !0),
            ((t = e.content) == null ? void 0 : t.length) > 0 ? (l(!0), u(r, { key: 1 }, g(e.content, (c) => (l(), o(m, n({ ref_for: !0 }, c), null, 16))), 256)) : s("", !0)
          ];
        }),
        _: 1
      }, 16, ["class"]));
    };
  }
}), E = {
  install: (e, a) => {
    e.component("lkt-polymorphic-element", p);
  }
};
export {
  E as default
};
