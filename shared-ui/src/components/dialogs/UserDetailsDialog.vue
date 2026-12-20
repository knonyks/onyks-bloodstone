<script lang="js" setup>
    import { useTemplateRef, computed } from 'vue'
    import { useI18n } from 'vue-i18n'
    import { useAuthStore } from '../../stores/auth';
    import { useRouter } from 'vue-router';

    const router = useRouter();
    const authStore = useAuthStore();
    const dialogRef = useTemplateRef('dialog') 

    const props = defineProps(
    {
        username: String,
        expiration_time: String,
        rank: String
    })

    const show = () =>
    {
        dialogRef.value.show()
    }

    defineExpose(
    {
        show
    })

    const { t } = useI18n()
    const title = computed(() => t('common.dialogs.userDetails.title'))
</script>

<template>
    <onyks-dialog ref="dialog" persistent :heading="title">
        <onyks-container gap="m">
            <onyks-container type="grid" cols="2" gap="m" align="center" mobile-breakpoint="450">
                <onyks-header>{{ t('common.dialogs.userDetails.youLoggedAs') }}:</onyks-header>
                <onyks-tag background="cyan" size="l">{{ props.username }}:</onyks-tag>
                <onyks-header>{{ t('common.dialogs.userDetails.accountIsValidUntil') }}:</onyks-header>
                <onyks-tag background="cyan" size="l">{{ props.expiration_time }}</onyks-tag>
                <onyks-header>{{ t('common.dialogs.userDetails.yourRank') }}:</onyks-header>
                <onyks-tag background="cyan" size="l">{{ t('common.dialogs.userDetails.ranks.' + props.rank) }}</onyks-tag>
            </onyks-container>
            <onyks-container @click="authStore.logout(); router.push('/login')" align="end" justify="end">
                <onyks-button background="red">{{ t('common.dialogs.userDetails.submit') }}</onyks-button>
            </onyks-container>
        </onyks-container>
    </onyks-dialog>
</template>

<style scoped>
</style>