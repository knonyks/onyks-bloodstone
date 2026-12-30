<script setup>
    import LogosHeader from 'onyks-shared-ui/components/other/LogosHeader.vue';
</script>

<template>
    <onyks-container class="container" align="center" justify="center" type="stack" padding="l">
        <onyks-container gap="m" type="stack" class="subcontainer" align="left">
            <logos-header></logos-header>
            <onyks-container class="content">
                <router-view v-slot="{ Component }">
                    <transition name="fade" mode="out-in">
                        <component :is="Component" />
                    </transition>
                </router-view>
            </onyks-container>
        </onyks-container>
    </onyks-container>
</template>

<style scoped>
    .container
    {
        width: 100vw;
        height: 100vh;
    }

    .subcontainer
    {
        max-width: 600px;
        max-height: 500px;
        width: 100%;
        height: 100%;
    }

    .content
    {
        flex: 1;
    }

    :deep(.fade-enter-active), :deep(.fade-leave-active)
    {
        transition: opacity 0.25s ease;
    }

    :deep(.fade-enter-from), :deep(.fade-leave-to)
    {
        opacity: 0;
    }
</style>