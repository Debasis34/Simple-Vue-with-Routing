<template>
    <div>
        <h1>Product Detail</h1>
        <div v-if="route.params.productId">
        <p>Product ID: {{ route.params.productId }}</p>
    </div>
    <div v-else >No Product Id Found</div>
    </div>
<div v-if="route.params.categoryId">

        <p>Product ID: {{ route.params.categoryId }}</p>
    </div>

    </template>

    <script setup>
import { useRoute } from 'vue-router';
const route =useRoute();
console.log(route.params);
</script>