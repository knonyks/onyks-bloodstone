<script setup>
</script>

<template>
    <onyks-toast-container></onyks-toast-container>
    <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in" appear>
            <component :is="Component"/>
        </transition>
    </router-view>
</template>

<style lang="css">
    html, body, #app 
    {
        height: 100vh;
        margin: 0;
        padding: 0;
        overflow-y: hidden;
    }
</style>

<style lang="css" scoped>
    .container
    {
        width: 100%;
        height: 100vh;
    }
</style>