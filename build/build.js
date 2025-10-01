import { defineComponent as a, createBlock as n, openBlock as s, resolveDynamicComponent as m, mergeProps as d } from "vue";
const u = /* @__PURE__ */ a({
  __name: "LktPolymorphicElement",
  props: {
    tag: { default: "div" },
    class: { default: "" },
    text: { default: "" },
    title: { default: "" },
    props: { default: () => ({}) },
    vModels: { default: () => ({
      modelValue: {}
    }) }
  },
  setup(e) {
    const l = e;
    return (p, o) => (s(), n(m(e.tag), d({
      class: l.class
    }, l.props, {
      modelValue: e.vModels.modelValue,
      "onUpdate:modelValue": o[0] || (o[0] = (t) => e.vModels.modelValue = t)
    }), null, 16, ["class", "modelValue"]));
  }
}), r = {
  install: (e, l) => {
    e.component("lkt-polymorphic-element", u);
  }
};
export {
  r as default
};
