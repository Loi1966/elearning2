import api from './axiosInstance'

export const getBlogs = (params) => 
  api.get('/blogs', { params })

export const getBlog = (id) => 
  api.get(`/blogs/${id}`)

export const createBlog = (data) => 
  api.post('/blogs', data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })

export const updateBlog = (id, data) => 
  api.put(`/blogs/${id}`, data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })

export const deleteBlog = (id) => 
  api.delete(`/blogs/${id}`)

export const uploadImage = (file) => {
  const formData = new FormData()
  formData.append('file', file)
  return api.post('/upload', formData)
}