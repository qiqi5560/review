<template>
  <section class="database-study">
    <div class="chapter-picker">
      <button v-for="chapter in chapters" :key="chapter.id" :class="selectedId === chapter.id ? 'active' : ''" @click="selectChapter(chapter.id)">{{ chapter.title }}</button>
    </div>
    <button class="primary submit-chapter" @click="submitChapter">提交本章并查看总结</button>

    <article v-if="submitted && active" class="database-summary">
      <header class="summary-hero">
        <div class="summary-eyebrow">DATABASE REVIEW · CHAPTER {{ chapterNumber }}</div>
        <h2>{{ active.title }}</h2>
        <p class="source-note">对应原始文件 {{ active.source }}</p>
        <div class="summary-stats"><span>{{ active.sections.length }} 个知识模块</span><span>{{ active.checks.length }} 道快速自测</span><span>{{ activeSlides.length }} 页原始 PPT</span></div>
      </header>
      <div class="study-mode-bar">
        <div><strong>{{ practiceMode ? '例题重写模式' : '章节总结模式' }}</strong><span>{{ practiceMode ? '自己写完后按关键点对照批改' : '已整理知识点、例题和代码解析' }}</span></div>
        <button class="practice-toggle" @click="togglePractice">{{ practiceMode ? '返回章节总结' : '进入例题重写' }}</button>
      </div>
      <section v-if="practiceMode" class="practice-panel">
        <div class="practice-intro"><span class="summary-eyebrow dark">WRITE IT YOURSELF</span><h3>把本章例题重新写一遍</h3><p>每题请自己写出 SQL、关系代数或关系模式。提交后按参考答案中的关键结构评分，并显示参考答案和解析。</p></div>
        <article v-for="(exercise, index) in activeExercises" :key="exercise.id" class="rewrite-card">
          <div class="rewrite-meta"><span>例题 {{ String(index + 1).padStart(2, '0') }}</span><span>{{ exercise.heading }}</span></div>
          <h4>{{ exercise.prompt }}</h4>
          <textarea v-model="practiceAnswers[exercise.id]" :disabled="practiceSubmitted" rows="7" placeholder="在这里写下你的解答……"></textarea>
          <div v-if="practiceSubmitted" class="grading-result" :class="gradeExercise(exercise).percent >= 70 ? 'pass' : 'review'">
            <strong>{{ gradeExercise(exercise).percent }}% 关键点匹配</strong>
            <span>{{ gradeExercise(exercise).matched }} / {{ gradeExercise(exercise).total }} 个参考关键项命中</span>
            <small>{{ gradeExercise(exercise).percent >= 70 ? '核心结构基本完整，可以对照解析检查细节。' : '建议补全关键表、字段、条件或推导步骤。' }}</small>
            <div class="reference-answer"><b>参考答案</b><pre><code>{{ exercise.answer }}</code></pre><b>解析</b><p>{{ exercise.explanation }}</p></div>
          </div>
        </article>
        <div class="rewrite-actions">
          <button v-if="!practiceSubmitted" class="primary" @click="practiceSubmitted = true">提交并批改全部例题</button>
          <button v-else class="secondary" @click="resetPractice">重新手写</button>
          <span v-if="practiceSubmitted" class="rewrite-score">{{ passedExerciseCount }} / {{ activeExercises.length }} 题达到 70%</span>
        </div>
      </section>
      <template v-else>
      <section class="detailed-notes">
        <div class="detailed-notes-heading"><span class="summary-eyebrow dark">DEEP REVIEW</span><h3>知识点与例题逐题解析</h3><p>按照课件内容展开，先看概念，再看题目、代码和推导过程。</p></div>
        <div class="detailed-notes-content" v-html="activeNotes"></div>
      </section>

      <section class="self-check">
        <h3>本章快速自测</h3>
        <div v-for="(item, index) in active.checks" :key="index" class="self-check-item">
          <strong>{{ index + 1 }}. {{ item[0] }}</strong>
          <label v-for="(option, oi) in item[1]" :key="oi" class="option" :class="checkClass(index, oi)">
            <input type="radio" :name="`${active.id}-${index}`" :value="oi" v-model="checkAnswers[index]" :disabled="checked" />
            <span>{{ String.fromCharCode(65 + oi) }}. {{ option }}</span>
          </label>
          <small v-if="checked" class="check-explanation">{{ item[3] }}</small>
        </div>
        <button v-if="!checked" class="secondary" @click="checkChapter">核对本章自测</button>
        <button v-else class="secondary" @click="resetCheck">重新自测</button>
      </section>

      <section v-if="activeSlides.length" class="slide-library">
        <div class="slide-library-heading">
          <div><span class="summary-eyebrow dark">SOURCE DECK</span><h3>PPT 逐页知识点与例题</h3></div>
          <span>{{ activeSlides.length }} 页已整理</span>
        </div>
        <details v-for="slide in activeSlides" :key="slide.slide" class="slide-card">
          <summary>
            <span class="slide-number">{{ String(slide.slide).padStart(2, '0') }}</span>
            <span>{{ slideTitle(slide.text, slide.slide) }}</span>
            <em>{{ isExample(slide.text) ? '例题 / 练习' : '知识点' }}</em>
          </summary>
          <div class="slide-body">
            <p class="slide-source">原始 PPT 第 {{ slide.slide }} 页</p>
            <p class="slide-text">{{ cleanText(slide.text) }}</p>
            <div v-if="isExample(slide.text)" class="code-reading"><strong>代码解析</strong><p>{{ explainSlide(slide.text) }}</p></div>
          </div>
        </details>
      </section>
      </template>
    </article>
    <p v-else class="loading">请选择章节并提交，页面会显示对应的详细总结。</p>
  </section>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { databaseChapters } from './databaseSummary.js'
const chapters = databaseChapters
const selectedId = ref(chapters[0].id)
const active = ref(null)
const submitted = ref(false)
const checked = ref(false)
const checkAnswers = ref([])
const slideDeck = ref([])
const activeSlides = ref([])
const noteData = ref({})
const activeNotes = ref('')
const practiceData = ref({})
const activeExercises = ref([])
const practiceMode = ref(false)
const practiceSubmitted = ref(false)
const practiceAnswers = ref({})
const passedExerciseCount = computed(() => activeExercises.value.filter(item => gradeExercise(item).percent >= 70).length)
const chapterNumber = computed(() => ({ ch2: '02', ch3: '03', ch4: '04', ch8: '08 / 10', ch9: '09' }[selectedId.value] || '00'))
onMounted(async () => {
  try {
    const res = await fetch(`${import.meta.env.BASE_URL}database_slides.json`)
    slideDeck.value = await res.json()
    const notesRes = await fetch(`${import.meta.env.BASE_URL}database_notes.json`)
    noteData.value = await notesRes.json()
    const practiceRes = await fetch(`${import.meta.env.BASE_URL}database_practice.json`)
    practiceData.value = await practiceRes.json()
  } catch { slideDeck.value = [] }
})
function selectChapter(id) {
  selectedId.value = id; submitted.value = false; active.value = null; checked.value = false; checkAnswers.value = []; activeSlides.value = []; activeNotes.value = ''; activeExercises.value = []; practiceMode.value = false; practiceSubmitted.value = false
}
function submitChapter() {
  active.value = chapters.find(item => item.id === selectedId.value)
  const source = active.value?.source || ''
  const deck = slideDeck.value.find(item => item.file.includes(source.replace('.pptx', '')))
  activeSlides.value = deck ? deck.slides : []
  activeNotes.value = noteData.value[selectedId.value] || ''
  activeExercises.value = practiceData.value[selectedId.value] || []
  practiceAnswers.value = Object.fromEntries(activeExercises.value.map(item => [item.id, '']))
  practiceMode.value = false; practiceSubmitted.value = false
  submitted.value = true; checked.value = false; checkAnswers.value = Array(active.value.checks.length).fill(null)
}
function checkChapter() { checked.value = true }
function resetCheck() { checked.value = false; checkAnswers.value = Array(active.value.checks.length).fill(null) }
function checkClass(index, oi) {
  if (!checked.value) return ''
  const item = active.value.checks[index]
  if (oi === item[2]) return 'correct'
  if (checkAnswers.value[index] === oi) return 'wrong'
  return ''
}
function togglePractice() {
  practiceMode.value = !practiceMode.value
  practiceSubmitted.value = false
  if (practiceMode.value) practiceAnswers.value = Object.fromEntries(activeExercises.value.map(item => [item.id, '']))
}
function resetPractice() {
  practiceSubmitted.value = false
  practiceAnswers.value = Object.fromEntries(activeExercises.value.map(item => [item.id, '']))
}
function gradeExercise(exercise) {
  const response = String(practiceAnswers.value[exercise.id] || '').toLowerCase()
  const latinTerms = (exercise.answer.match(/[a-z_][a-z0-9_#]*/gi) || []).map(word => word.toLowerCase()).filter(word => word.length > 1)
  const hanTerms = exercise.answer.match(/[\u4e00-\u9fff]{2,}/g) || []
  const terms = [...new Set([...latinTerms, ...hanTerms])]
  if (!terms.length) return { percent: 0, matched: 0, total: 0 }
  const matched = terms.filter(word => response.includes(word)).length
  return { percent: Math.round(matched / terms.length * 100), matched, total: terms.length }
}
function cleanText(text) { return String(text || '').replace(/\s+/g, ' ').trim() }
function isExample(text) { return /例|练习|题目|查询|CREATE|SELECT|INSERT|UPDATE|DELETE|CASE|LOOP|WHILE|REPEAT|函数依赖|候选键|闭包/.test(text || '') }
function slideTitle(text, number) {
  const clean = cleanText(text)
  const match = clean.match(/(例\s*[\w-]+|练习|存储函数|存储过程|函数依赖|候选键|闭包|E-R|关系代数|SELECT|INSERT|UPDATE|删除|查询|循环|异常处理)/i)
  return match ? match[0] : `知识点 ${number}`
}
function explainSlide(text) {
  const clean = cleanText(text)
  if (/CREATE FUNCTION|存储函数/.test(clean)) return '先看函数名、参数和 RETURNS 返回类型，再检查 BEGIN...END 内部是否有 RETURN。调用时使用 SELECT 函数名(参数)，删除函数时使用 DROP FUNCTION 函数名。'
  if (/CREATE PROCEDURE|存储过程/.test(clean)) return '存储过程用 CREATE PROCEDURE 创建，用 CALL 执行。IN 是输入，OUT 是输出，INOUT 同时承担输入和输出。带查询结果时要检查 SELECT...INTO 的变量顺序。'
  if (/LOOP|WHILE|REPEAT|循环/.test(clean)) return '循环题先找退出条件。LOOP 需要 LEAVE，WHILE 先判断后执行，REPEAT 先执行后判断，因此至少运行一次。'
  if (/CASE|IF|条件判断/.test(clean)) return '条件题先区分表达式 CASE 和条件 CASE。IF/ELSEIF 按顺序匹配，范围条件要注意边界是否重叠或遗漏。'
  if (/函数依赖|闭包|候选键|范式/.test(clean)) return '先用函数依赖逐步扩展属性集闭包，再判断是否覆盖全部属性。候选键还要检查最小性，规范化时重点关注部分依赖、传递依赖和分解的无损性。'
  if (/E-R|实体|联系|关系模式/.test(clean)) return '把实体码转换为主键，把联系中的外键和联系属性放入目标关系。1:N 把 1 端主键放到 N 端，M:N 建立独立联系表，弱实体必须带上强实体主键。'
  if (/SELECT|关系代数|查询/.test(clean)) return '先确定输出列，再确定表之间的连接条件，最后处理 WHERE、分组和排序。关系代数中选择 σ 对应 WHERE，投影 π 对应 SELECT 列表。'
  return '先读清本页定义或题目要求，再定位关键术语和代码结构。答题时按照“目标 → 数据来源 → 条件 → 输出”的顺序检查。'
}
</script>
