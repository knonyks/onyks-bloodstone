<script setup>
    import { onMounted } from 'vue';
    import 'onyks-web-ui'
    import 'onyks-web-ui/onyks-web-ui.css'
    
    onMounted(() =>
    {
        if(import.meta.env.PROD)
        {
            document.addEventListener('contextmenu', (e) => 
            {
                e.preventDefault();
            });
        }
    })
</script>

<template>
    <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
            <component :is="Component" />
        </transition>
    </router-view>
</template>

<style>
    body
    {
        margin: 0;
        height: 100vh;
        width: 100vw;
        overflow: hidden;
    }

    onyks-button
    {
        min-width: 125px;
    }

    .fade-enter-active, .fade-leave-active
    {
        transition: opacity 0.25s ease;
    }

    .fade-enter-from, .fade-leave-to
    {
        opacity: 0;
    }
</style>