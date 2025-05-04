<script setup lang="ts">
const supabase = useSupabaseClient();
const loading = ref(false);
const email = ref("");

const handleLogin = async () => {
  try {
    loading.value = true;
    const { error } = await supabase.auth.signInWithOtp({
      email: email.value,
      options: {
        shouldCreateUser: false,
      },
    });

    if (error) throw error;

    alert("Check your email for the login link!");
  } catch (error) {
    // @ts-expect-error - AuthError not exported as type from Nuxt dependency
    alert(error.error_description || error.message);
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <form class="flex justify-center" @submit.prevent="handleLogin">
    <div>
      <p>Sign in via magic link</p>
      <div>
        <Input
          v-model="email"
          class="input"
          type="email"
          placeholder="Your email"
        />
      </div>
      <div>
        <Button
          type="submit"
          class="button block"
          :value="loading ? 'Loading' : 'Send magic link'"
          :disabled="loading"
          >Submit</Button
        >
      </div>
    </div>
  </form>
</template>
