<script lang="js" setup>
    import { useTemplateRef } from 'vue'

    const dialogRef = useTemplateRef('dialog') 

    const show = () =>
    {
        dialogRef.value.show()
    }

    defineExpose(
    {
        show
    })
</script>

<template>
    <onyks-dialog :heading="$t('common.dialogs.accountExpired.title')"" ref="dialog" persistent>
        <onyks-text>{{ $t('common.dialogs.accountExpired.text') }}</onyks-text>
    </onyks-dialog>
</template>

<style scoped>
</style>