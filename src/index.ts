/* eslint-disable import/prefer-default-export */
import {default as libComponent} from "./lib-components/LktPolymorphicElement.vue";
import {App} from "vue";

const LktPolymorphicElement = {
    install: (app: App, options: any) => {
        app.component('lkt-polymorphic-element', libComponent);
    },
};

export default LktPolymorphicElement;