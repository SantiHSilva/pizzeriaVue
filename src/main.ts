import { createApp } from 'vue'
import './style.css'
import 'vue3-toastify/dist/index.css';
import App from './App.vue'
import Vue3Toastify, { type ToastContainerOptions } from 'vue3-toastify';

createApp(App).use(Vue3Toastify, {
  position: 'bottom-left',
  pauseOnFocusLoss: false,
  pauseOnHover: false,
}as ToastContainerOptions).mount('#app')
