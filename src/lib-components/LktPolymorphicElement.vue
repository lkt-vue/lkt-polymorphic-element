<script lang="ts" setup>
import {PolymorphicElementConfig} from "lkt-vue-kernel";
import {Component} from "vue";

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
</script>


<template>
    <component
        :is="tag"
        :class="props.class"
        v-bind="props.props"
        v-model="vModels.modelValue"
    />
</template>