<script lang="js" setup>
    import { useTemplateRef, computed } from 'vue'
    import { useI18n } from 'vue-i18n'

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
    const title = computed(() => t('common.dialogs.about.title'))
</script>

<template>
    <onyks-dialog :heading="title" ref="dialog" persistent>
        <onyks-container gap="m" class="header">
            <onyks-container type="group" gap="m" align="center" justify="start" class="header-logo">
                <img src="../../assets/logo.png">
                <img src="../../../../node_modules/onyks-web-ui/dist/assets/logo.png">
                <onyks-header size="2xl" class="header-text">Bloodstone</onyks-header>
            </onyks-container>
            <onyks-text class="text">{{ t('common.dialogs.about.text.0') }}</onyks-text>
            <onyks-text class="text">{{ t('common.dialogs.about.text.1') }}</onyks-text>
            <hr style="width: 100%;" />
            <onyks-text><a class="link" href="https://github.com/knonyks/onyks-bloodstone" target="_blank">https://github.com/knonyks/onyks-bloodstone</a></onyks-text>
        </onyks-container>
    </onyks-dialog>
</template>

<style scoped>
    .header-logo
    {
        min-height: 3rem;
        height: fit-content;
        width: 100%;
        flex-wrap: wrap;
    }

    .header img
    {
        height: 3rem;
    }

    .header-text
    {
        flex: 1 1 300px;
        min-width: 0;
        overflow-wrap: anywhere;
    }

    .text
    {
        text-align: justify;
    }

    .link
    {
        color: inherit;
    }
</style>