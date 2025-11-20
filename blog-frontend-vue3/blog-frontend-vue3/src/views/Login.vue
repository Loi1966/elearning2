<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="bg-white p-8 rounded-lg shadow-lg w-96">
      <h2 class="text-2xl font-bold text-center mb-6">Đăng nhập</h2>
      <form @submit.prevent="handleLogin">
        <Input label="Email" v-model="form.email" type="email" />
        <Input label="Mật khẩu" v-model="form.password" type="password" class="mt-4" />
        <Button type="submit" class="w-full mt-6">Đăng nhập</Button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '@/store/auth'
import { useRouter } from 'vue-router'
import Input from '@/components/ui/Input.vue'
import Button from '@/components/ui/Button.vue'

const form = ref({ email: '', password: '' })
const authStore = useAuthStore()
const router = useRouter()

const handleLogin = async () => {
  try {
    await authStore.login(form.value)
    router.push('/blogs')
  } catch (err) {
    alert('Đăng nhập thất bại!')
  }
}
</script>