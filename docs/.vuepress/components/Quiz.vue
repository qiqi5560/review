<template>
  <section class="quiz-card" v-if="quiz">
    <div class="quiz-topline">
      <span>{{ quiz.title }}</span>
      <span>{{ answeredCount }}/{{ quiz.questions.length }} 已作答</span>
    </div>
    <div v-for="(item, index) in quiz.questions" :key="item.id" class="question-block">
      <h3>{{ index + 1 }}. {{ item.question }}</h3>
      <div v-if="item.type === 'text'" class="text-answer">
        <input v-model="answers[index]" :disabled="submitted" placeholder="输入答案后继续下一题" />
      </div>
      <label v-else v-for="(option, oi) in item.options" :key="oi" class="option" :class="optionClass(index, oi)">
        <input type="radio" :name="item.id" :value="oi" v-model="answers[index]" :disabled="submitted" />
        <span>{{ String.fromCharCode(65 + oi) }}. {{ option }}</span>
      </label>
      <div v-if="submitted" class="explanation" :class="isCorrect(item, answers[index]) ? 'ok' : 'bad'">
        <strong>{{ isCorrect(item, answers[index]) ? '回答正确' : '需要复习' }}</strong>
        <span v-if="item.type === 'text'">正确答案是 {{ item.answer }}</span>
        <span v-else>正确答案是 {{ String.fromCharCode(65 + item.answer) }}. {{ item.options[item.answer] }}</span>
        <small>{{ item.explanation }}</small>
      </div>
    </div>
    <div class="quiz-actions">
      <button v-if="!submitted" class="primary" @click="submit">交卷并核对答案</button>
      <button v-else class="secondary" @click="reset">重新作答</button>
      <button v-if="submitted" class="secondary" @click="randomize">随机刷新题目</button>
      <span v-if="submitted" class="score">得分 {{ score }}/{{ quiz.questions.length }}</span>
    </div>
    <div v-if="submitted && quiz.chapterNote" class="review-note">
      <strong>本章复习提示</strong>
      <p>{{ quiz.chapterNote }}</p>
    </div>
  </section>
  <p v-else class="loading">正在加载题目……</p>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
const props = defineProps({ chapter: { type: String, required: true } })
const quiz = ref(null)
const answers = ref([])
const submitted = ref(false)
const score = ref(0)
const answeredCount = computed(() => answers.value.filter(v => v !== undefined && v !== null).length)
onMounted(async () => {
  const res = await fetch(`${import.meta.env.BASE_URL}questions.json`)
  const all = await res.json()
  quiz.value = all[props.chapter]
  answers.value = Array(quiz.value.questions.length).fill(null)
})
function submit() {
  if (!quiz.value) return
  score.value = quiz.value.questions.reduce((sum, q, i) => sum + (isCorrect(q, answers.value[i]) ? 1 : 0), 0)
  submitted.value = true
}
function reset() {
  answers.value = Array(quiz.value.questions.length).fill(null)
  score.value = 0
  submitted.value = false
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
function randomize() {
  if (!quiz.value) return
  quiz.value.questions = [...quiz.value.questions].sort(() => Math.random() - 0.5)
  reset()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
function optionClass(index, oi) {
  if (!submitted.value) return ''
  const q = quiz.value.questions[index]
  if (oi === q.answer) return 'correct'
  if (answers.value[index] === oi) return 'wrong'
  return ''
}
function isCorrect(item, value) {
  if (item.type === 'text') {
    return String(value ?? '').trim().toLowerCase().replace(/\s+/g, '') === String(item.answer ?? '').trim().toLowerCase().replace(/\s+/g, '')
  }
  return value === item.answer
}
</script>
