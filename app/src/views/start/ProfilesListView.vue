<script setup lang="js">
    import ProfileSelector from '@/components/selectors/ProfilesSelector.vue';
    import { reactive } from 'vue';
    import { useI18n } from 'vue-i18n';
    import AboutServiceDialog from 'onyks-shared-ui/components/dialogs/AboutServiceDialog.vue';
    import AppSettingsDialog from 'onyks-shared-ui/components/dialogs/AppSettingsDialog.vue';
    import { useProfileSelector } from '@/composables/useProfileSelector';
    import { useProfileStore } from '@/stores/profile';
    import { onMounted } from 'vue';
    import { useRouter } from 'vue-router';
    

    const { t } = useI18n();

    const dialogs = reactive({
        about: null,
        settings: null
    })
    
    const profileSelector = reactive(useProfileSelector())
    const profileStore = useProfileStore()
    const router = useRouter()

    onMounted(async () => 
    {
        profileSelector.items = await profileStore.load_profiles()
    })

    const handleClickBtn = (btn) =>
    {
        switch(btn)
        {
            case 'open':
                break;
            case 'add':
                router.push({name: 'profile-create'})
                break;
            case 'edit':
                break;
            case 'delete':
                break;
            case 'settings':
                dialogs.settings.show()
                break;
            case 'about':
                dialogs.about.show()
                break;
        }
    }
</script>

<script setup>

</script>

<template>
    <onyks-container gap="m" type="group" class="profiles-container">
        <profile-selector class="profile-selector" v-model="profileSelector"></profile-selector>
        <onyks-container class="btns-container" gap="m" type="stack">
            <!-- <onyks-button block background="green" @click="handleClickBtn('open')" :disabled="!(profileSelector.currentIndex > -1)">{{ t('common.actions.open') }}</onyks-button> -->
            <onyks-button block background="blue" @click="handleClickBtn('add')">{{ t('common.actions.add') }}</onyks-button>
            <onyks-button block background="yellow" @click="handleClickBtn('edit')" :disabled="!(profileSelector.currentIndex > -1)">{{ t('common.actions.edit') }}</onyks-button>
            <!-- <onyks-button block background="error" @click="handleClickBtn('delete')" :disabled="!(profileSelector.currentIndex > -1)">{{ t('common.actions.delete') }}</onyks-button> -->
            <onyks-button block background="indigo" @click="handleClickBtn('settings')">{{ t('common.actions.settings') }}</onyks-button>
            <onyks-button block background="cyan" @click="handleClickBtn('about')">{{ t('common.actions.aboutProgramme') }}</onyks-button>
        </onyks-container>
        <app-settings-dialog :ref="(el) => {if (el) dialogs.settings = el}"></app-settings-dialog>
        <about-service-dialog :ref="(el) => {if (el) dialogs.about = el}"></about-service-dialog>
    </onyks-container>
</template>

<style lang="css" scoped>
    .profiles-container
    {
        height: 100%;
    }

    .profile-selector
    {
        flex: 1;
    }

    .btns-container
    {
        width: 125px;
    }
</style>