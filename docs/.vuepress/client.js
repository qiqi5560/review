import { defineClientConfig } from '@vuepress/client'
import Quiz from './components/Quiz.vue'
import DatabaseSummary from './components/DatabaseSummary.vue'
import './styles/index.css'

export default defineClientConfig({
  enhance({ app }) {
    app.component('Quiz', Quiz)
    app.component('DatabaseSummary', DatabaseSummary)
  }
})
