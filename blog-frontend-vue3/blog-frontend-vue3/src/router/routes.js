const routes = [
  {
    path: '/',
    component: () => import('@/layouts/DefaultLayout.vue'),
    children: [
      { path: '', component: () => import('@/views/Home.vue') },
      { path: 'blogs', component: () => import('@/views/BlogList.vue') },
      { path: 'blogs/create', component: () => import('@/views/BlogCreate.vue') },
      { path: 'blogs/:id/edit', component: () => import('@/views/BlogEdit.vue') },
    ]
  },
  {
    path: '/auth',
    component: () => import('@/layouts/AuthLayout.vue'),
    children: [
      { path: 'login', component: () => import('@/views/Login.vue') },
    ]
  }
]

export default routes