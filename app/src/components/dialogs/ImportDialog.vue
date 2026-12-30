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
    const title = computed(() => t('common.dialogs.import.title'))
</script>

<template>
    <onyks-dialog :heading="title" ref="dialog" persistent>
        <onyks-container>
            <onyks-textarea></onyks-textarea>
        </onyks-container>
        <onyks-button slot="footer">Import</onyks-button>
    </onyks-dialog>
</template>

<style scoped>
</style>