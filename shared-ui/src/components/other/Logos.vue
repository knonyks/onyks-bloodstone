<script setup>
</script>

<template>
    <onyks-container type="group" class="container" gap="m" align="center" justify="center">
        <img src="../../assets/logo.png">
        <img src="../../../../node_modules/onyks-web-ui/dist/assets/logo.png" class="second-logo">
    </onyks-container>
</template>

<style scoped>
    .container
    {
        height: 6rem;
        width: fit-content;
    }

    .container img
    {
        height: 100%;
    }

    [data-onyks-theme="light"], [data-onyks-theme="pink"]
    {
        .second-logo
        {
            filter: invert(1);
        }
    }
</style>