<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();
const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();
const error = ref('');

onMounted(async () => {
    const code = route.query.code as string;
    if (!code) {
        error.value = t('auth.no_code');
        return;
    }

    try {
        const redirectUri = `${location.protocol}//${location.host}${location.pathname}`;
        console.log(redirectUri);
        await authStore.keycloakLogin(code, redirectUri);
        await router.replace('/');
    } catch (e: any) {
        console.error('keycloakLogin error:', e);
        error.value = t('auth.failed');
    }
});
</script>

<template>
    <div class="flex min-h-screen items-center justify-center">
        <div v-if="error" class="text-destructive text-center">
            <p class="text-lg font-semibold">{{ error }}</p>
            <a href="/" class="mt-4 text-sm text-muted-foreground hover:underline">{{ t('actions.back') }}</a>
        </div>
        <div v-else class="flex flex-col items-center gap-4">
            <p class="text-muted-foreground">{{ t('auth.authenticating') }}</p>
        </div>
    </div>
</template>
