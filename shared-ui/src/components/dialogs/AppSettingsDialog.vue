<script lang="js" setup>
    import { useTemplateRef, computed } from 'vue'
    import { useI18n } from 'vue-i18n'
    import ThemeSelector from '../selectors/ThemeSelector.vue';
    import LanguageSelector from '../selectors/LanguageSelector.vue';

    const dialogRef = useTemplateRef('dialog')

    const show = () =>
    {
        dialogRef.value.show()
    }

    defineExpose(
    {
        show
    })

    const { t } = useI18n()
    const title = computed(() => t('common.settings'))
</script>

<template>
    <onyks-dialog :heading="title" ref="dialog" persistent class="dialog">
        <onyks-container gap="m">
            <onyks-header>{{ t('common.theme') }}</onyks-header>
            <theme-selector></theme-selector>
            <onyks-header>{{ t('common.language') }}</onyks-header>
            <language-selector></language-selector>
        </onyks-container>
    </onyks-dialog>     
</template>

<style lang="css" scoped>

</style>