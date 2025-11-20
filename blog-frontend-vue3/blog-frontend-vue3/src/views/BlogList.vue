<template>
  <div class="p-6">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-3xl font-bold">Danh sách Blog</h1>
      <router-link to="/blogs/create">
        <Button>Viết bài mới</Button>
      </router-link>
    </div>

    <div class="flex gap-4 mb-4">
      <input v-model="search" placeholder="Tìm kiếm..." class="px-4 py-2 border rounded" />
      <select v-model="sort" class="px-4 py-2 border rounded">
        <option value="latest">Mới nhất</option>
        <option value="oldest">Cũ nhất</option>
      </select>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="blog in blogs" :key="blog._id" class="bg-white rounded-lg shadow p-4">
        <img :src="blog.image" class="w-full h-48 object-cover rounded" />
        <h3 class="text-xl font-bold mt-3">{{ blog.title }}</h3>
        <p class="text-gray-600 mt-2">{{ blog.excerpt }}</p>
        <div class="flex gap-2 mt-4">
          <router-link :to="`/blogs/${blog._id}/edit`">
            <Button size="sm">Sửa</Button>
          </router-link>
          <Button @click="deleteBlog(blog._id)" size="sm" variant="danger">Xóa</Button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { getBlogs, deleteBlog } from '@/api/blog'
import Button from '@/components/ui/Button.vue'

const blogs = ref([])
const search = ref('')
const sort = ref('latest')
const page = ref(1)

const fetchBlogs = async () => {
  const res = await getBlogs({ search: search.value, sort: sort.value, page: page.value })
  blogs.value = res.data.blogs
}

watch([search, sort], () => {
  page.value = 1
  fetchBlogs()
})

onMounted(fetchBlogs)

const deleteBlog = async (id) => {
  if (confirm('Xóa bài viết?')) {
    await deleteBlog(id)
    fetchBlogs()
  }
}
</script>