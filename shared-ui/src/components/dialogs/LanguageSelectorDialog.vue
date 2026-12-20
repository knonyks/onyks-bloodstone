<script lang="js" setup>
    import { useTemplateRef, computed } from 'vue'
    import { useI18n } from 'vue-i18n'
    import { useLanguageSelector } from '../../composables/dialogs/useLanguageSelector';

    const dialogRef = useTemplateRef('dialog')
    const languageSelector = useLanguageSelector()

    const show = () =>
    {
        dialogRef.value.show()
    }

    defineExpose(
    {
        show
    })

    const { t } = useI18n()
    const title = computed(() => t('common.dialogs.language.title'))
</script>

<template>
    <onyks-dialog :heading="title" ref="dialog" persistent class="dialog">
        <onyks-select @change="languageSelector.change">
            <onyks-select-option
                v-for="item in languageSelector.languages"
                :key="item[0]"
                :value="item[0]"
                :selected="languageSelector.locale?.value === item[0]"
            >  
            <onyks-container gap="s" type="group" align="center">
                <span v-html="item[2]" class="flag"></span>
                <onyks-text>{{ item[1] }}</onyks-text>
            </onyks-container>
        </onyks-select-option>
        </onyks-select>
    </onyks-dialog>     
</template>

<style lang="css" scoped>
    .dialog::part(dialog) 
    { 
        max-width: 400px;
    }

    .flag :deep(svg)
    {
        width: 1.5em;
        height: 1.5em;
        vertical-align: middle;
    }
</style>