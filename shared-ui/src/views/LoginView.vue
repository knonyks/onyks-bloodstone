<script setup lang="js">
    import { reactive } from 'vue';
    import Logos from '../components/other/Logos.vue';
    import AboutServiceDialog from '../components/dialogs/AboutServiceDialog.vue';
    import AppSettingsDialog from '../components/dialogs/AppSettingsDialog.vue';
    import { useLoaderStore } from '../stores/loader';
    import { ref } from 'vue'
    import { useRouter, useRoute } from 'vue-router'
    import { useAuthStore } from '../stores/auth';
    import { OnyksToastContainer } from 'onyks-web-ui';
    import { i18n } from "../utils/localization.js"
    import ExpiredAccountDialog from '../components/dialogs/ExpiredAccountDialog.vue';
    import AboutServiceButton from '../components/buttons/AboutServiceButton.vue';

    const dialogs = reactive(
    {
        about: null,
        settings: null,
        expiredAccount: null
    })

    const auth = useAuthStore()   
    const loaderStore = useLoaderStore()
    const router = useRouter()
    const route = useRoute()
    const username = ref('')
    const password = ref('')

    loaderStore.globalHide()

    const handle_login = async () =>
    {
        try
        {
            if(username.value == '' || password.value == '')
            {
                OnyksToastContainer.error(i18n.global.t('errors.' + 'USERNAME_PASSWORD_NOT_EMPTY'))
                return
            }
            await auth.login(username.value, password.value)
            router.push(route.query.redirect || '/')
        }
        catch (error)
        {
            if(error.response.data.detail.error_code === "INVALID_CREDENTIALS")
            {
                OnyksToastContainer.error(i18n.global.t('errors.' + error.response.data.detail.error_code))
            }
            else if(error.response.data.detail.error_code === "ACCOUNT_EXPIRED")
            {
                dialogs.expiredAccount.show()
            }
            else
            {
                OnyksToastContainer.error(i18n.global.t('errors.UNEXPECTED_ERROR'))
            }
        }
    }
</script>

<script setup>
</script>

<template>
    <onyks-container padding="">
        <logos class="logos" padding="l"></logos>

        <onyks-container class="login-container" justify="center" gap="m" padding="l">
            <onyks-header size="3xl">{{ $t('login.title') }}</onyks-header>
            <onyks-header minlength="1" level="6">{{ $t('login.loginLabel') }}</onyks-header>
            <onyks-textfield class="textfield" type="text" v-model="username" @keyup.enter="handle_login"></onyks-textfield>
            <onyks-header level="6">{{ $t('login.passwordLabel') }}</onyks-header>
            <onyks-textfield class="textfield" type="password" v-model="password" @keyup.enter="handle_login"></onyks-textfield>
            <onyks-button animated block background="green" @click="handle_login">{{ $t('login.submit') }}</onyks-button>
        </onyks-container>

        <onyks-container class="settings-btns" gap="m" type="group" padding="l">
            <about-service-button @click="dialogs.about?.show()"></about-service-button>
        </onyks-container>

        <about-service-dialog :ref="(el) => { if (el) dialogs.about = el }"></about-service-dialog>
        <app-settings-dialog :ref="(el) => { if (el) dialogs.settings = el }"></app-settings-dialog>
        <expired-account-dialog :ref="(el) => { if (el) dialogs.expiredAccount = el }"></expired-account-dialog>
    </onyks-container>
</template>

<style lang="css" scoped>
    .logos
    {
        position: absolute;
    }

    .login-container
    {
        max-width: 380px;
        width: 100%;
        height: 100vh;
        margin: 0 auto;
    }

    .textfield
    {
        width: 100%;
    }

    .settings-btns
    {
        bottom: 0;
        position: absolute;
    }

    .settings-btn
    {
        width: fit-content;
    }
</style>