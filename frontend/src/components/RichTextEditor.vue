<template>
  <div class="rich-text-editor">
    <Toolbar
      :editor="editorRef"
      :defaultConfig="toolbarConfig"
      mode="default"
    />
    <Editor
      v-model="html"
      :defaultConfig="editorConfig"
      mode="default"
      @onCreated="handleCreated"
      @onChange="handleChange"
    />
  </div>
</template>

<script setup>
import { ref, watch, onUnmounted } from 'vue'
import { Editor, Toolbar } from '@wangeditor/editor-for-vue'
import '@wangeditor/editor/dist/css/style.css'

const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['update:modelValue'])

const editorRef = ref(null)
const html = ref(props.modelValue)

const toolbarConfig = {}
const editorConfig = {
  placeholder: '请输入内容...',
  height: 350,
  MENU_CONF: {
    uploadImage: {
      server: 'http://localhost:3000/api/admin/upload',
      fieldName: 'file',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('adminToken')}`
      },
      customInsert(res, insertFn) {
        const { success, filePath } = res
        if (success && filePath) {
          const url = `http://localhost:3000${filePath}`
          insertFn(url)
        }
      }
    }
  }
}

const handleCreated = (editor) => {
  editorRef.value = editor
  if (props.modelValue) {
    editor.setHtml(props.modelValue)
  }
}

const handleChange = () => {
  emit('update:modelValue', html.value)
}

watch(() => props.modelValue, (newVal) => {
  if (newVal !== html.value) {
    html.value = newVal
  }
})

onUnmounted(() => {
  if (editorRef.value) {
    editorRef.value.destroy()
  }
})
</script>

<style scoped>
.rich-text-editor {
  width: 100%;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid #ccc;
}

.rich-text-editor :deep(.w-e-scroll) {
  min-height: 350px !important;
  height: 350px !important;
}
</style>
