import { defineStore } from 'pinia'
import { login } from '@/api/auth'
import { useRouter } from 'vue-router'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: localStorage.getItem('access_token') || null,
  }),
  getters: {
    isLoggedIn: (state) => !!state.token,
    currentUser: (state) => state.user,
  },
  actions: {
    async login(credentials) {
      const res = await login(credentials)
      this.token = res.data.access_token
      this.user = res.data.user
      localStorage.setItem('access_token', this.token)
    },
    logout() {
      this.user = null
      this.token = null
      localStorage.removeItem('access_token')
    }
  }
})