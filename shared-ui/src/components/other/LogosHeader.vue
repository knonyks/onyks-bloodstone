<script setup lang="ts">
import Logos from './Logos.vue';

</script>

<template>
    <onyks-container gap="m" align="center" type="group">
        <logos></logos>
        <onyks-header size="4xl" class="header">Bloodstone</onyks-header>
    </onyks-container>
</template>

<style lang="css" scoped>
    .header
    {
        flex: 1;
        min-width: 0;
        text-align: left;
    }
</style>