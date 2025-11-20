<template>
  <div class="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow">
    <h2 class="text-2xl font-bold mb-6">Viết bài mới</h2>

    <!-- UPLOAD ẢNH -->
    <div class="mb-6">
      <label class="block text-sm font-medium mb-2">Ảnh bìa</label>
      <input 
        type="file" 
        @change="handleFileUpload" 
        accept="image/*"
        class="w-full px-4 py-2 border rounded-lg"
      />
      <!-- Xem trước ảnh -->
      <div v-if="preview" class="mt-4">
        <img :src="preview" class="w-full h-64 object-cover rounded-lg" />
      </div>
    </div>

    <!-- Form -->
    <form @submit.prevent="submitBlog">
      <input 
        v-model="form.title" 
        placeholder="Tiêu đề bài viết" 
        required
        class="w-full px-4 py-2 border rounded-lg mb-4"
      />
      <textarea 
        v-model="form.content" 
        placeholder="Nội dung..." 
        rows="8"
        required
        class="w-full px-4 py-2 border rounded-lg mb-4"
      ></textarea>

      <div class="flex gap-4">
        <button 
          type="submit" 
          class="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          ĐĂNG BÀI
        </button>
        <button 
          type="button" 
          @click="resetForm"
          class="bg-gray-500 text-white px-6 py-3 rounded-lg"
        >
          HỦY
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { createBlog, uploadImage } from '@/api/blog'
import { useRouter } from 'vue-router'

const router = useRouter()
const preview = ref('')
const imageFile = ref(null)

const form = ref({
  title: '',
  content: '',
  image: ''
})

// BƯỚC 1: Khi chọn ảnh → hiện preview + lưu file
const handleFileUpload = async (e) => {
  const file = e.target.files[0]
  if (!file) return

  imageFile.value = file
  preview.value = URL.createObjectURL(file) // Xem trước
}

// BƯỚC 2: Gửi ảnh lên server → nhận URL
const submitBlog = async () => {
  try {
    let imageUrl = ''

    // Nếu có ảnh → upload trước
    if (imageFile.value) {
      const uploadRes = await uploadImage(imageFile.value)
      imageUrl = uploadRes.data.url // URL từ backend
    }

    // Tạo bài viết
    const formData = new FormData()
    formData.append('title', form.value.title)
    formData.append('content', form.value.content)
    if (imageUrl) formData.append('image', imageUrl)

    await createBlog(formData)
    alert('Đăng bài thành công!')
    router.push('/blogs')
  } catch (err) {
    alert('Lỗi: ' + err.response?.data?.message)
  }
}

const resetForm = () => {
  form.value = { title: '', content: '', image: '' }
  preview.value = ''
  imageFile.value = null
}
</script>