<script setup lang="js">
    import { RouterView, useRoute } from 'vue-router'
    import { useAuthStore } from '../stores/auth';
    import { i18n } from '../utils/localization.js';
    import UserDetailsDialog from '../components/dialogs/UserDetailsDialog.vue';
    import { reactive } from 'vue';
    // import LanguageButton from '../components/buttons/LanguageButton.vue';
    // import ThemeButton from '../components/buttons/ThemeButton.vue';
    // import AboutServiceButton from '../components/buttons/AboutServiceButton.vue';
    import AboutServiceDialog from '../components/dialogs/AboutServiceDialog.vue';
    // import LanguageSelectorDialog from '../components/dialogs/LanguageSelectorDialog.vue';
    // import ThemeSelectorDialog from '../components/dialogs/ThemeSelectorDialog.vue';

    const route = useRoute()
    const authStore = useAuthStore()

    const dialogs = reactive({
        userDetails: null,
        language: null,
        about: null,
        theme: null
    })
</script>

<template>
    <onyks-container class="manager-view">
        <onyks-nav class="manager-nav" size="m" mobile-breakpoint="900" style="z-index: 20000;">
            <img src="../../../node_modules/onyks-web-ui/dist/assets/logo.png" class="logo">
            <router-link slot="nav" to="/manager/dashboard" .selected="route.path.endsWith('/dashboard')">{{ $t('nav.dashboard') }}</router-link>
            <router-link slot="nav" to="/manager/management" .selected="route.path.endsWith('/management')">{{ $t('nav.management') }}</router-link>
            <router-link slot="nav" to="/manager/repository" .selected="route.path.endsWith('/repository')">{{ $t('nav.repository') }}</router-link>
            <router-link slot="nav" to="/manager/settings" .selected="route.path.endsWith('/settings')">{{ $t('nav.settings') }}</router-link>
            <router-link v-if="authStore.user?.rank === 'admin'" slot="nav" to="/manager/admin" .selected="route.path.endsWith('/admin')">{{ $t('nav.admin') }}</router-link>
            <onyks-button @click="dialogs.userDetails.show()" size="s" icon="F4DA" slot="persistent"></onyks-button>
        </onyks-nav>

        <onyks-container class="content" gap="m">
            <onyks-container>
                <router-view v-slot="{ Component, route }" >
                    <transition name="fade" mode="out-in">
                        <component :is="Component" :key="route.fullPath"/>
                    </transition>
                </router-view>
            </onyks-container>
            <onyks-container class="footer" align="start" gap="m" padding="m" type="group">
                <onyks-button @click="dialogs.userDetails.show()" size="m" icon="F4DA"></onyks-button>
                <language-button @click="dialogs.language.show()"></language-button>
                <theme-button @click="dialogs.theme.show()"></theme-button>
                <about-service-button @click="dialogs.about.show()"></about-service-button>
            </onyks-container>
        </onyks-container>

        <user-details-dialog :ref="(el) => { if (el) dialogs.userDetails = el }" :username="authStore?.user?.username" :expiration_time="i18n.global.d(authStore?.user?.expiration_time, 'short')" :rank="authStore?.user?.rank"></user-details-dialog>
        <about-service-dialog :ref="(el) => { if (el) dialogs.about = el }"></about-service-dialog>
        <language-selector-dialog :ref="(el) => { if (el) dialogs.language = el }"></language-selector-dialog>
        <theme-selector-dialog :ref="(el) => { if (el) dialogs.theme = el }"></theme-selector-dialog>
    </onyks-container>
</template>

<style lang="css" scoped>
    .manager-view
    {
        width: 100%;
        height: 100%;
        flex-shrink: 0;
    }

    .content
    {
        width: 100%;
        flex: 1;
        box-sizing: border-box;
        overflow-y: auto;
    }

    .logo
    {
        height: 55%;
        box-sizing: border-box;
        position: absolute;
    }

    .footer
    {
        height: 300px;
        width: 100%;
        background-color: var(--onyks-surface-1);
        border: 1px solid var(--onyks-surface-1-border);
        border-width: 1px 0 0 0;
        flex-shrink: 0;
        z-index: 0;
    }
</style>