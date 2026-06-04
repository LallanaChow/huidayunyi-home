import { ref } from 'vue'
import { messageApi } from '@/api'

const unreadCount = ref(0)
let pollTimer = null
let audioContext = null

export function useMessageStore() {
  const playNotificationSound = () => {
    try {
      if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)()
      }
      
      const oscillator = audioContext.createOscillator()
      const gainNode = audioContext.createGain()
      
      oscillator.connect(gainNode)
      gainNode.connect(audioContext.destination)
      
      oscillator.frequency.value = 800
      oscillator.type = 'sine'
      
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3)
      
      oscillator.start(audioContext.currentTime)
      oscillator.stop(audioContext.currentTime + 0.3)
      
      setTimeout(() => {
        const osc2 = audioContext.createOscillator()
        const gain2 = audioContext.createGain()
        
        osc2.connect(gain2)
        gain2.connect(audioContext.destination)
        
        osc2.frequency.value = 1000
        osc2.type = 'sine'
        
        gain2.gain.setValueAtTime(0.3, audioContext.currentTime)
        gain2.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3)
        
        osc2.start(audioContext.currentTime)
        osc2.stop(audioContext.currentTime + 0.3)
      }, 150)
    } catch (error) {
      console.error('播放提示音失败:', error)
    }
  }

  const fetchUnreadCount = async () => {
    try {
      const token = localStorage.getItem('adminToken')
      if (!token) return
      
      const previousCount = unreadCount.value
      const data = await messageApi.getUnreadCount()
      const newCount = data.count || 0
      
      if (newCount > previousCount) {
        playNotificationSound()
      }
      
      unreadCount.value = newCount
    } catch (error) {
      console.error('获取未读留言数量失败:', error)
    }
  }

  const startPolling = () => {
    if (pollTimer) return
    fetchUnreadCount()
    pollTimer = setInterval(fetchUnreadCount, 30000)
  }

  const stopPolling = () => {
    if (pollTimer) {
      clearInterval(pollTimer)
      pollTimer = null
    }
  }

  const decreaseUnreadCount = (count = 1) => {
    unreadCount.value = Math.max(0, unreadCount.value - count)
  }

  const resetUnreadCount = () => {
    unreadCount.value = 0
  }

  return {
    unreadCount,
    fetchUnreadCount,
    startPolling,
    stopPolling,
    decreaseUnreadCount,
    resetUnreadCount,
    playNotificationSound
  }
}
