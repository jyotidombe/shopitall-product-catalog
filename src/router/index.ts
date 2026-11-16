
import {
  createRouter,
  createWebHistory,
  type RouteRecordRaw,
} from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Catalog',
    component: () => import('../views/CatalogView.vue'),
  },
  {
    path: '/products/:id(\\d+)',
    name: 'ProductDetail',
    component: () => import('../views/ProductDetailView.vue'),
    props: true,
    beforeEnter: (to) => {
      const id = Number(to.params.id)

      if (!Number.isSafeInteger(id) || id <= 0) {
        return { name: 'NotFound' }
      }

      return true
    },
  },
  {
    path: '/favorite',
    name: 'Favorite',
    component: () => import('../views/FavoriteView.vue'),
  },
  {
    path: '/cart',
    name: 'Cart',
    component: () => import('../views/CartView.vue'),
  },
  {
    path: '/404',
    name: 'NotFound',
    component: () => import('../views/NotFoundView.vue'),
    meta: { public: true },
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }

    if (to.path === from.path && to.query !== from.query) {
      return false
    }

    return { top: 0 }
  },
})

export default router
