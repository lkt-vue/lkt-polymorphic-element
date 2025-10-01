<script lang="ts" setup>
import {PolymorphicElementConfig} from "lkt-vue-kernel";
import {Component, computed} from "vue";

const props = withDefaults(defineProps<PolymorphicElementConfig>(), {
    tag: 'div',
    class: '',
    text: '',
    title: '',
    props: () => ({}),
    vModels: () => ({
        modelValue: {}
    })
});

const computedClassName = computed(() => {
    return props.class;
})
</script>


<template>
    <component
        :is="tag"
        :class="computedClassName"
        v-bind="props"
        v-model="vModels.modelValue"
    />
</template>