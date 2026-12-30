<script setup>
    import { useLanguageSelector } from '../../composables/dialogs/useLanguageSelector';
    const languageSelector = useLanguageSelector()
</script>

<template>
    <onyks-select @change="languageSelector.change" class="selector">
        <onyks-select-option
            v-for="item in languageSelector.languages"
            :key="item[0]"
            :value="item[0]"
            :selected="languageSelector.locale?.value === item[0]"
        >  
            <onyks-container gap="s" type="group" align="center">
                <span class="flag" v-html="item[2]"></span>
                <onyks-text>{{ item[1] }}</onyks-text>
            </onyks-container>
        </onyks-select-option>
    </onyks-select>
</template>

<style lang="css" scoped>
    .flag :deep(svg)
    {
        width: 1.5em;
        height: 1.5em;
        vertical-align: middle;
    }

    .selector
    {
        height: 100%;
    }
</style>