<template>
  <div class="karaoke-lyrics" ref="wrap">
    <div v-for="(line,idx) in parsed" :key="idx" class="line" :class="{ active: idx===active.lineIndex }" :ref="el => cache[idx]=el">
      <template v-if="line.words.length">
        <span v-for="(w,i) in line.words" :key="i" class="word" :class="{ on: idx===active.lineIndex && i===active.wordIndex }">{{ w.text }}</span>
      </template>
      <template v-else>{{ line.text }}</template>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick } from 'vue'
import { useLrcParser } from '@/composables/useLrcParser'
const props = defineProps({ lyrics: { type: String, default: '' }, currentTime: { type: Number, default: 0 } })
const { parse, activeIndices } = useLrcParser()
const parsed = computed(() => parse(props.lyrics))
const active = computed(() => activeIndices(parsed.value, props.currentTime))
const wrap = ref(null)
const cache = ref([])
watch(active, async (a) => {
  if (a.lineIndex < 0) return
  await nextTick()
  const el = cache.value[a.lineIndex]
  const container = wrap.value
  if (el && container) container.scrollTo({ top: el.offsetTop - container.clientHeight/2 + el.clientHeight/2, behavior: 'smooth' })
})
</script>

<style scoped lang="scss">
.karaoke-lyrics { height: 100%; overflow-y: auto; padding: 20px; text-align: center }
.line { padding: 10px 0; font-size: 18px; color: rgba(255,255,255,.7); transition: all .2s }
.line.active { color: #fff; font-size: 22px; font-weight: 700 }
.word { display: inline-block; padding: 0 2px; transition: transform .2s, color .2s }
.word.on { color: #fff; transform: scale(1.08) }
</style>
