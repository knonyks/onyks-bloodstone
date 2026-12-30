<script setup>
    import ThemeSelector from 'onyks-shared-ui/components/selectors/ThemeSelector.vue';
    import LanguageSelector from 'onyks-shared-ui/components/selectors/LanguageSelector.vue';
    import { useI18n } from 'vue-i18n';
    import { useRouter } from 'vue-router';
    import AboutServiceDialog from 'onyks-shared-ui/components/dialogs/AboutServiceDialog.vue'
    import { ref } from 'vue';
    import { definitions } from '@/utils/definitions';

    const { t } = useI18n();
    const router = useRouter()
    const aboutServiceDialog = ref(null)

    const handleNext = () =>
    {
        localStorage.setItem(definitions.INIT_SHOWN_KEY, 'true')
        router.push({name: 'profiles-list'})
    }
</script>

<template>
    <onyks-container type="stack" gap="m" class="selectors-container">
        <onyks-container gap="m" type="grid" cols="2" class="selectors-subcontainer">
            <onyks-container gap="m"  >
                <onyks-header size="l">{{ t('common.theme') }}</onyks-header>
                <theme-selector></theme-selector>
            </onyks-container>
            <onyks-container gap="m">
                <onyks-header size="l">{{ t('common.language') }}</onyks-header>
                <language-selector></language-selector>
            </onyks-container>
        </onyks-container>
        <onyks-container gap="m" type="group" justify="end" class="btns">
            <onyks-button>{{ t('common.actions.license') }}</onyks-button>
            <onyks-button background="indigo" @click="aboutServiceDialog.show()">{{ t('common.actions.aboutProgramme') }}</onyks-button>
            <onyks-button background="green" @click="handleNext">{{ t('common.actions.next') }}</onyks-button>
        </onyks-container>
        <about-service-dialog ref="aboutServiceDialog"></about-service-dialog>
    </onyks-container>
</template>

<style lang="css" scoped>
    .selectors-container
    {
        height: 100%;
    }

    .selectors-subcontainer
    {
        flex: 1;
    }
</style>