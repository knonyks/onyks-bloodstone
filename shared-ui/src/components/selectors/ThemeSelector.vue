<script setup>
    import { useThemeSelector } from '../../composables/dialogs/useThemeSelector';
    import { useI18n } from 'vue-i18n'
    const themeSelector = useThemeSelector()
    
    const { t } = useI18n()
</script>

<template>
    <onyks-select @change="themeSelector.change" class="selector">
        <onyks-select-option
            v-for="item in themeSelector.themes"
            :key="item"
            :value="item"
            :selected="themeSelector.theme?.value === item"
        >{{ t('theme.' + item) }} </onyks-select-option>
    </onyks-select>
</template>

<style lang="css" scoped>

    .selector
    {
        height: 100%;
    }
</style>