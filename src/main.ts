import { createApp } from 'vue'
// import { createRouter, createWebHistory } from "vue-router";
import './style.css'
import App from './App2.vue'

const application = createApp(App);

// Maybe we do not need the router
// const router = createRouter({
//     history: createWebHistory(),
//     routes:[]
// })
//application.use(router);
application.mount('#app');
