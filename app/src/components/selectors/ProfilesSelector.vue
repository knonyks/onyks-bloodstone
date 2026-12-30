<script setup>
    const model = defineModel()
</script>

<template>
    <onyks-select @change="model.handleChange" class="selector" deselectable required>
        <onyks-select-option v-for="(item, index) in model.items" :key="index" :value="String(index)">
            <onyks-container type="group" gap="m" align="center" padding="s">
                <onyks-avatar :emoji="item.avatar"></onyks-avatar>
                <onyks-header size="l">{{ item.name }}</onyks-header>
            </onyks-container>
        </onyks-select-option>
    </onyks-select>
</template>

<style lang="css" scoped>
    .selector
    {
        height: 100%;
    }
</style>