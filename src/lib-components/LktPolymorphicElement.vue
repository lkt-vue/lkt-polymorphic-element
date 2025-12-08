<script lang="ts" setup>
import {PolymorphicElementConfig} from "lkt-vue-kernel";
import {Component, computed, isRef} from "vue";

const props = withDefaults(defineProps<PolymorphicElementConfig>(), {
    tag: 'div',
    class: '',
    text: '',
    title: '',
    props: () => ({}),
    vModels: () => ({
        modelValue: null
    }),
    content: () => [],
});

const isTagWithModelValue = computed(() => {
    switch (props.tag) {
        case 'lkt-accordion':
        case 'lkt-carousel':
        case 'lkt-field':
        case 'lkt-form':
        case 'lkt-menu':
        case 'lkt-paginator':
        case 'lkt-progress':
        case 'lkt-step-progress':
        case 'lkt-table':
        case 'lkt-tabs':
        case 'lkt-tooltip':
            return true;
    }

    return false;
})
</script>


<template>
    <component
        v-if="isTagWithModelValue && isRef(vModels.modelValue)"
        :is="tag"
        :class="props.class"
        v-bind="props.props"
        v-model="vModels.modelValue.value"
    >
        <template v-if="props.text">{{text}}</template>
        <template v-if="content?.length > 0">
            <lkt-polymorphic-element v-for="el in content" v-bind="el"/>
        </template>
    </component>
    <component
        v-else-if="isTagWithModelValue"
        :is="tag"
        :class="props.class"
        v-bind="props.props"
        v-model="vModels.modelValue"
    >
        <template v-if="props.text">{{text}}</template>
        <template v-if="content?.length > 0">
            <lkt-polymorphic-element v-for="el in content" v-bind="el"/>
        </template>
    </component>
    <component
        v-else
        :is="tag"
        :class="props.class"
        v-bind="props.props"
    >
        <template v-if="props.text">{{text}}</template>
        <template v-if="content?.length > 0">
            <lkt-polymorphic-element v-for="el in content" v-bind="el"/>
        </template>
    </component>
</template>