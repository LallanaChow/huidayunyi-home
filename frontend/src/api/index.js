import axios from 'axios'

const baseURL = process.env.NODE_ENV === 'production' 
  ? 'https://api.hdyysky.com' 
  : 'http://localhost:3000'

const api = axios.create({
  baseURL,
  timeout: 10000,
})

api.interceptors.request.use(
  config => {
    const token = localStorage.getItem('adminToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  error => Promise.reject(error)
)

api.interceptors.response.use(
  response => response.data,
  error => {
    console.error('API Error:', error)
    return Promise.reject(error)
  }
)

export const productApi = {
  getProducts(params) {
    return api.get('/api/products', { params })
  },
  getProductById(id) {
    return api.get(`/api/products/${id}`)
  },
  searchProducts(query) {
    return api.get('/api/products', { params: { search: query } })
  },
}

export const applicationApi = {
  getApplications() {
    return api.get('/api/applications')
  },
}

export const newsApi = {
  getNews(params) {
    return api.get('/api/news', { params })
  },
  getNewsById(id) {
    return api.get(`/api/news/${id}`)
  },
  searchNews(query) {
    return api.get('/api/news', { params: { search: query, limit: 5 } })
  },
}

export const carouselApi = {
  getCarousels() {
    return api.get('/api/carousels')
  },
}

export const messageApi = {
  submitMessage(data) {
    return api.post('/api/messages', data)
  },
  getMessages(params) {
    return api.get('/api/admin/messages', { params })
  },
  markAsRead(id) {
    return api.put(`/api/admin/messages/${id}/read`)
  },
  deleteMessage(id) {
    return api.delete(`/api/admin/messages/${id}`)
  },
  getUnreadCount() {
    return api.get('/api/admin/messages/unread-count')
  },
}

export const companyApi = {
  getCompanyInfo() {
    return api.get('/api/company-info')
  },
}

export const capabilitiesApi = {
  getCapabilities() {
    return api.get('/api/capabilities')
  },
}

export const statsApi = {
  getStats() {
    return api.get('/api/stats')
  },
}

export const processStepsApi = {
  getProcessSteps() {
    return api.get('/api/process-steps')
  },
}

export const certificationsApi = {
  getCertifications() {
    return api.get('/api/certifications')
  },
}

export const newsCategoriesApi = {
  getCategories() {
    return api.get('/api/news-categories')
  },
}

export const newsTagsApi = {
  getTags() {
    return api.get('/api/news-tags')
  },
}

export default api
