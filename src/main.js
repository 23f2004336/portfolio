import { createApp } from 'vue'
import 'bootstrap/dist/css/bootstrap-reboot.min.css'
import 'bootstrap/dist/css/bootstrap-grid.min.css'
import 'bootstrap/dist/css/bootstrap-utilities.min.css'
import './styles/main.css'
import App from './App.vue'
import { reveal } from './directives/reveal.js'

createApp(App).directive('reveal', reveal).mount('#app')
