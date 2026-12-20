<script lang="js" setup>
    import { useThemeSelector } from '../../composables/dialogs/useThemeSelector';
    import { useTemplateRef, computed } from 'vue'
    import { useI18n } from 'vue-i18n'

    const dialogRef = useTemplateRef('dialog')
    const themeSelector = useThemeSelector()

    const show = () =>
    {
        dialogRef.value.show()
    }

    defineExpose(
    {
        show
    })

    const { t } = useI18n()
    const title = computed(() => t('common.dialogs.theme.title'))
</script>

<template>
    <onyks-dialog :heading="title" ref="dialog" persistent class="dialog">
        <onyks-select @change="themeSelector.change">
            <onyks-select-option
                v-for="item in themeSelector.themes"
                :key="item"
                :value="item"
                :selected="themeSelector.theme?.value === item"
            >{{ t('theme.' + item) }} </onyks-select-option>
        </onyks-select>
    </onyks-dialog>     
</template>

<style lang="css" scoped>
    .dialog::part(dialog) 
    { 
        max-width: 400px;
    }
</style>