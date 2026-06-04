<template>
  <div class="image-upload">
    <div v-if="modelValue" class="image-preview">
      <img :src="previewUrl" alt="预览" />
      <button @click="removeImage" class="remove-btn">×</button>
    </div>
    <div v-else class="upload-area" @click="triggerUpload" @dragover.prevent @drop.prevent="handleDrop">
      <div class="upload-icon">📷</div>
      <p>点击或拖拽上传图片</p>
      <p class="hint">支持 jpg、png、gif，最大5MB</p>
    </div>
    <input 
      ref="fileInput" 
      type="file" 
      accept="image/jpeg,image/jpg,image/png,image/gif" 
      class="hidden-input"
      @change="handleFileChange"
    />
    <div v-if="uploading" class="uploading">上传中...</div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['update:modelValue'])

const fileInput = ref(null)
const uploading = ref(false)

const previewUrl = computed(() => {
  if (!props.modelValue) return ''
  if (props.modelValue.startsWith('http') || props.modelValue.startsWith('/uploads')) {
    return props.modelValue.startsWith('/') 
      ? `http://localhost:3000${props.modelValue}` 
      : props.modelValue
  }
  return props.modelValue
})

const triggerUpload = () => {
  fileInput.value?.click()
}

const handleFileChange = async (e) => {
  const file = e.target.files?.[0]
  if (file) {
    await uploadFile(file)
  }
}

const handleDrop = async (e) => {
  const file = e.dataTransfer?.files?.[0]
  if (file && file.type.startsWith('image/')) {
    await uploadFile(file)
  }
}

const uploadFile = async (file) => {
  if (!file.type.startsWith('image/')) {
    alert('请选择图片文件')
    return
  }
  if (file.size > 5 * 1024 * 1024) {
    alert('图片大小不能超过5MB')
    return
  }

  uploading.value = true
  
  try {
    const formData = new FormData()
    formData.append('file', file)
    
    const token = localStorage.getItem('adminToken')
    const response = await fetch('http://localhost:3000/api/admin/upload', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: formData
    })
    
    const data = await response.json()
    
    if (data.success) {
      emit('update:modelValue', data.filePath)
    } else {
      alert(data.error || '上传失败')
    }
  } catch (error) {
    console.error('上传失败:', error)
    alert('上传失败，请重试')
  } finally {
    uploading.value = false
    if (fileInput.value) {
      fileInput.value.value = ''
    }
  }
}

const removeImage = () => {
  emit('update:modelValue', '')
}

watch(() => props.modelValue, (newVal) => {
  console.log('Image value changed:', newVal)
})
</script>

<style scoped>
.image-upload {
  position: relative;
}

.image-preview {
  position: relative;
  width: 200px;
  height: 150px;
  border-radius: 8px;
  overflow: hidden;
  border: 2px dashed #ddd;
}

.image-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.remove-btn {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 28px;
  height: 28px;
  background: rgba(0, 0, 0, 0.6);
  color: #fff;
  border: none;
  border-radius: 50%;
  font-size: 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.3s;
}

.remove-btn:hover {
  background: rgba(255, 0, 0, 0.8);
}

.upload-area {
  width: 200px;
  height: 150px;
  border: 2px dashed #ddd;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s;
}

.upload-area:hover,
.upload-area.dragover {
  border-color: #1E3A5F;
  background: #f8fafc;
}

.upload-icon {
  font-size: 40px;
  margin-bottom: 12px;
}

.upload-area p {
  margin: 0;
  color: #666;
  font-size: 14px;
}

.upload-area .hint {
  font-size: 12px;
  color: #999;
  margin-top: 4px;
}

.hidden-input {
  display: none;
}

.uploading {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: rgba(0, 0, 0, 0.7);
  color: #fff;
  padding: 8px 16px;
  border-radius: 4px;
  font-size: 14px;
}
</style>
