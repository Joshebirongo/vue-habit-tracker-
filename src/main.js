//Import the Vue.js function to create the application
import { createApp } from 'vue'
//Import the main apllication Vue.js module
import App from './App.vue'
// Import the custom Vue.js apllication router
import router from "./router/index.js";

createApp(App).use(router).mount('#app')
