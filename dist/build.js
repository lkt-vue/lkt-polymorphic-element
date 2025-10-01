import { defineComponent as n, computed as m, createBlock as s, openBlock as d, resolveDynamicComponent as u, mergeProps as c } from "vue";
const p = /* @__PURE__ */ n({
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
    const l = e, o = m(() => l.class);
    return (r, t) => (d(), s(u(e.tag), c({ class: o.value }, l, {
      modelValue: e.vModels.modelValue,
      "onUpdate:modelValue": t[0] || (t[0] = (a) => e.vModels.modelValue = a)
    }), null, 16, ["class", "modelValue"]));
  }
}), f = {
  install: (e, l) => {
    e.component("lkt-polymorphic-element", p);
  }
};
export {
  f as default
};
