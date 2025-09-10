import Contact from "@/Components/Home/Contact.vue";
import HomePage from "@/Components/Home/HomePage.vue";
import ProductDetail from "@/Components/Product/ProductDetail.vue";
import ProductList from "@/Components/Product/ProductList.vue";
import NotFound from "@/Components/Layout/NotFound.vue";
import Login from "@/Components/Authentication/Login.vue";
import NotAccess from "@/Components/Layout/NotAccess.vue";

import { createRouter, createWebHistory } from "vue-router";

// --- Route Guards ---
function isAdmin() {
  const isAdmin = true; // replace with real check
  if (isAdmin) {
    return true;
  }
  return { name: "NotAccess" };
}

function isAuthenticated() {
  const isAuthenticated = true; // replace with real check
  if (isAuthenticated) {
    return true;
  }
  return { name: "login" }; // redirect if not logged in
}

// --- Router ---
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/", component: HomePage, name: "home" },
    { path: "/contact", redirect: { name: "contact" } },
    { path: "/contact-us", component: Contact, name: "contact" },
    { path: "/noaccess", component: NotAccess, name: "NotAccess" },
    {
      path: "/productList",
      component: ProductList,
      name: "productList",
      beforeEnter: [isAdmin, isAuthenticated],
    },
    { path: "/login", component: Login, name: "login" },
    {
      path: "/product/:productId/:categoryId?",
      component: ProductDetail,
      name: "productDetails",
      props: true,
    },
    { path: "/productDetail", component: ProductDetail },
    { path: "/product", component: ProductDetail },
    { path: "/:pathMatch(.*)*", component: NotFound },
  ],
  linkActiveClass:"active btn btn-primary",
});

// --- Global Guard ---
router.beforeEach((to, from) => {
  console.log("Global Before Each");

  const isAuthenticated = true; // replace with real auth check

  // Always allow home
  if (to.name === "home") {
    return true;
  }

  // If not authenticated and not going to login → redirect
  if (!isAuthenticated && to.name !== "login") {
    return { name: "login" };
  }

  // Otherwise allow navigation
  return true;
});

export default router;
