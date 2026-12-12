import { createRouter, createWebHashHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import SignUpView from '../views/SignUpView.vue';
import LogInView from '../views/LogInView.vue';
import AddPostView from '../views/AddPostView.vue';
import APostView from '../views/APostView.vue';
import ContactUsView from '../views/ContactUsView.vue';

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { requiresAuth: true }
  },
  {
    path: '/contactus',
    name: 'contactus',
    component: ContactUsView
  },
  {
    path: '/signup',
    name: 'signup',
    component: SignUpView
  },
  {
    path: '/login',
    name: 'login',
    component: LogInView
  },
  {
    path: '/addpost',
    name: 'addpost',
    component: AddPostView,
    meta: { requiresAuth: true }
  },
  {
    path: '/apost/:id',
    name: 'apost',
    component: APostView,
    meta: { requiresAuth: true }
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

router.beforeEach(async (to, from, next) => {
  if (!to.meta.requiresAuth) return next();

  try {
    const res = await fetch('http://localhost:3000/auth/authenticate', {
      credentials: 'include',
    });
    const data = await res.json();
    if (data.authenticated) {
      next();
    } else {
      next({ name: 'login' });
    }
  } catch (err) {
    console.error(err);
    next({ name: 'login' });
  }
});

export default router;