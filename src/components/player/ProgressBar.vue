<template>
  <div class="progress-bar" @click="handleClick" ref="progressBarRef">
    <div class="progress-bar-bg">
      <div 
        class="progress-bar-fill" 
        :style="{ width: `${progressPercent}%` }"
      ></div>
      <div 
        class="progress-bar-dot" 
        :style="{ left: `${progressPercent}%` }"
        @mousedown="handleMouseDown"
      ></div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  currentTime: {
    type: Number,
    default: 0
  },
  duration: {
    type: Number,
    default: 0
  }
})

const emit = defineEmits(['update:currentTime'])

const progressBarRef = ref(null)
const isDragging = ref(false)

const progressPercent = computed(() => {
  if (props.duration === 0) return 0
  return (props.currentTime / props.duration) * 100
})

const handleClick = (e) => {
  if (isDragging.value) return
  const rect = progressBarRef.value.getBoundingClientRect()
  const percent = (e.clientX - rect.left) / rect.width
  const newTime = percent * props.duration
  emit('update:currentTime', Math.max(0, Math.min(newTime, props.duration)))
}

const handleMouseDown = (e) => {
  e.stopPropagation()
  isDragging.value = true
  document.addEventListener('mousemove', handleMouseMove)
  document.addEventListener('mouseup', handleMouseUp)
}

const handleMouseMove = (e) => {
  if (!isDragging.value || !progressBarRef.value) return
  const rect = progressBarRef.value.getBoundingClientRect()
  const percent = (e.clientX - rect.left) / rect.width
  const newTime = percent * props.duration
  emit('update:currentTime', Math.max(0, Math.min(newTime, props.duration)))
}

const handleMouseUp = () => {
  isDragging.value = false
  document.removeEventListener('mousemove', handleMouseMove)
  document.removeEventListener('mouseup', handleMouseUp)
}

onUnmounted(() => {
  document.removeEventListener('mousemove', handleMouseMove)
  document.removeEventListener('mouseup', handleMouseUp)
})
</script>

<style lang="scss" scoped>
.progress-bar {
  width: 100%;
  height: 6px;
  cursor: pointer;
  position: relative;
  padding: 4px 0;

  .progress-bar-bg {
    width: 100%;
    height: 100%;
    background-color: rgba(255, 255, 255, 0.2);
    border-radius: 3px;
    position: relative;
    overflow: visible;
    box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.5);

    .progress-bar-fill {
      height: 100%;
      background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
      border-radius: 3px;
      transition: width 0.1s linear;
      box-shadow: 0 0 10px rgba(102, 126, 234, 0.5);
      position: relative;
      
      &::after {
        content: '';
        position: absolute;
        top: 0;
        right: 0;
        width: 20px;
        height: 100%;
        background: linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.3) 100%);
      }
    }

    .progress-bar-dot {
      position: absolute;
      top: 50%;
      transform: translate(-50%, -50%);
      width: 14px;
      height: 14px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 50%;
      cursor: grab;
      opacity: 0;
      transition: all 0.2s;
      box-shadow: 0 2px 8px rgba(102, 126, 234, 0.6);
      border: 2px solid rgba(255, 255, 255, 0.8);

      &:hover {
        transform: translate(-50%, -50%) scale(1.2);
        box-shadow: 0 3px 12px rgba(102, 126, 234, 0.8);
      }

      &:active {
        cursor: grabbing;
        transform: translate(-50%, -50%) scale(1.1);
      }
    }
  }

  &:hover {
    .progress-bar-dot {
      opacity: 1;
    }
    
    .progress-bar-bg {
      background-color: rgba(255, 255, 255, 0.25);
    }
  }
}
</style>


