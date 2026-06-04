const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const { PrismaClient } = require('@prisma/client')
const jwt = require('jsonwebtoken')
const multer = require('multer')
const path = require('path')
const fs = require('fs')

dotenv.config()

const uploadDir = path.join(__dirname, '../uploads')
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true })
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir)
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname)
    const filename = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}${ext}`
    cb(null, filename)
  }
})

const upload = multer({ 
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif']
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true)
    } else {
      cb(new Error('只允许上传图片文件'))
    }
  }
})

const app = express()
const prisma = new PrismaClient()
const JWT_SECRET = process.env.JWT_SECRET || 'hdyysky-secret-key-2024'

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174','http://localhost:5175', process.env.FRONTEND_URL].filter(Boolean),
  credentials: true
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use('/uploads', express.static(uploadDir))

const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.replace('Bearer ', '')
  if (!token) {
    return res.status(401).json({ error: '未授权' })
  }
  try {
    const decoded = jwt.verify(token, JWT_SECRET)
    req.admin = decoded
    next()
  } catch (error) {
    return res.status(401).json({ error: 'Token无效' })
  }
}

app.post('/api/admin/upload', authMiddleware, upload.single('file'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: '请选择要上传的文件' })
    }
    const filePath = `/uploads/${req.file.filename}`
    res.json({ success: true, filePath })
  } catch (error) {
    console.error('上传失败:', error)
    res.status(500).json({ error: '上传失败' })
  }
})

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'API服务运行正常' })
})

app.post('/api/admin/login', async (req, res) => {
  try {
    const { username, password } = req.body
    
    if (username === 'admin' && password === 'admin123') {
      const token = jwt.sign({ id: 1, username: 'admin' }, JWT_SECRET, { expiresIn: '7d' })
      return res.json({
        token,
        user: { id: 1, username: 'admin', role: 'admin' }
      })
    }
    
    res.status(401).json({ error: '用户名或密码错误' })
  } catch (error) {
    console.error('登录失败:', error)
    res.status(500).json({ error: '登录失败' })
  }
})

app.get('/api/products', async (req, res) => {
  try {
    const { category, search } = req.query
    const where = { isActive: true }
    if (category) where.category = category
    if (search) {
      where.name = { contains: search, mode: 'insensitive' }
    }

    const products = await prisma.product.findMany({
      where,
      orderBy: [{ order: 'asc' }, { createdAt: 'desc' }]
    })
    res.json(products)
  } catch (error) {
    console.error('获取产品列表失败:', error)
    res.status(500).json({ error: '获取产品列表失败' })
  }
})

app.get('/api/products/:id', async (req, res) => {
  try {
    const product = await prisma.product.findUnique({
      where: { id: parseInt(req.params.id) }
    })
    if (!product) {
      return res.status(404).json({ error: '产品不存在' })
    }
    res.json(product)
  } catch (error) {
    console.error('获取产品详情失败:', error)
    res.status(500).json({ error: '获取产品详情失败' })
  }
})

app.get('/api/applications', async (req, res) => {
  try {
    const applications = await prisma.application.findMany({
      where: { isActive: true },
      orderBy: [{ order: 'asc' }, { createdAt: 'desc' }]
    })
    res.json(applications)
  } catch (error) {
    console.error('获取应用领域列表失败:', error)
    res.status(500).json({ error: '获取应用领域列表失败' })
  }
})

app.get('/api/news', async (req, res) => {
  try {
    const { category, search, page = 1, limit = 10 } = req.query
    const where = { isPublished: true }
    if (category) where.category = category
    if (search) {
      where.title = { contains: search, mode: 'insensitive' }
    }

    const pageNum = Math.max(1, parseInt(page) || 1)
    const limitNum = Math.max(1, parseInt(limit) || 10)

    const [news, total] = await Promise.all([
      prisma.news.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (pageNum - 1) * limitNum,
        take: limitNum
      }),
      prisma.news.count({ where })
    ])

    res.json({
      data: news,
      total,
      page: pageNum,
      totalPages: Math.ceil(total / limitNum)
    })
  } catch (error) {
    console.error('获取新闻列表失败:', error)
    res.status(500).json({ error: '获取新闻列表失败' })
  }
})

app.get('/api/news/:id', async (req, res) => {
  try {
    const news = await prisma.news.findUnique({
      where: { id: parseInt(req.params.id) }
    })
    if (!news) {
      return res.status(404).json({ error: '新闻不存在' })
    }
    await prisma.news.update({
      where: { id: parseInt(req.params.id) },
      data: { viewCount: { increment: 1 } }
    })
    res.json(news)
  } catch (error) {
    console.error('获取新闻详情失败:', error)
    res.status(500).json({ error: '获取新闻详情失败' })
  }
})

app.get('/api/carousels', async (req, res) => {
  try {
    const carousels = await prisma.carousel.findMany({
      where: { isActive: true },
      orderBy: { order: 'asc' }
    })
    res.json(carousels)
  } catch (error) {
    console.error('获取轮播图列表失败:', error)
    res.status(500).json({ error: '获取轮播图列表失败' })
  }
})

app.post('/api/messages', async (req, res) => {
  try {
    const { name, company, phone, email, subject, message } = req.body

    if (!name || !phone || !message) {
      return res.status(400).json({ error: '姓名、电话和留言内容为必填项' })
    }

    const newMessage = await prisma.message.create({
      data: { name, company, phone, email, subject, message }
    })
    res.status(201).json(newMessage)
  } catch (error) {
    console.error('提交留言失败:', error)
    res.status(500).json({ error: '提交留言失败' })
  }
})

app.get('/api/company-info', async (req, res) => {
  try {
    const info = await prisma.companyInfo.findMany()
    const infoObj = {}
    info.forEach(item => {
      infoObj[item.key] = item.value
    })
    res.json(infoObj)
  } catch (error) {
    console.error('获取公司信息失败:', error)
    res.status(500).json({ error: '获取公司信息失败' })
  }
})

app.get('/api/stats', async (req, res) => {
  try {
    const stats = [
      { value: '50+', label: '专业产线' },
      { value: '20+', label: '专利技术' },
      { value: '100+', label: '检测项目' },
      { value: '500+', label: '服务客户' }
    ]
    res.json(stats)
  } catch (error) {
    console.error('获取统计数据失败:', error)
    res.status(500).json({ error: '获取统计数据失败' })
  }
})

app.get('/api/capabilities', async (req, res) => {
  try {
    const capabilities = [
      {
        icon: 'Cpu',
        title: '研发设计',
        description: '拥有专业的研发团队和先进的设计工具',
        features: ['CAD/CAM设计', '有限元分析', '材料科学研究', '产品优化']
      },
      {
        icon: 'Wrench',
        title: '精密制造',
        description: '配备高精度加工设备和自动化生产线',
        features: ['CNC加工', '自动化装配', '精密检测', '质量控制']
      },
      {
        icon: 'FlaskConical',
        title: '测试验证',
        description: '完善的测试体系确保产品可靠性',
        features: ['压力测试', '环境模拟', '疲劳试验', '性能验证']
      },
      {
        icon: 'FileCheck',
        title: '技术服务',
        description: '提供全方位的技术支持和解决方案',
        features: ['安装指导', '技术培训', '售后支持', '定制服务']
      }
    ]
    res.json(capabilities)
  } catch (error) {
    console.error('获取核心能力数据失败:', error)
    res.status(500).json({ error: '获取核心能力数据失败' })
  }
})

app.get('/api/process-steps', async (req, res) => {
  try {
    const processSteps = [
      { title: '需求沟通', description: '深入了解客户需求，制定个性化解决方案' },
      { title: '方案设计', description: '专业团队进行产品设计和技术方案制定' },
      { title: '生产制造', description: '精密加工制造，严格质量管控' },
      { title: '测试验证', description: '全面测试确保产品性能符合要求' },
      { title: '交付服务', description: '准时交付，提供安装指导和技术支持' }
    ]
    res.json(processSteps)
  } catch (error) {
    console.error('获取服务流程数据失败:', error)
    res.status(500).json({ error: '获取服务流程数据失败' })
  }
})

app.get('/api/certifications', async (req, res) => {
  try {
    const certifications = [
      { name: 'ISO 9001', description: '质量管理体系认证' },
      { name: 'AS9100', description: '航空航天质量管理体系' },
      { name: 'GJB 9001C', description: '国军标质量管理体系' },
      { name: 'ISO 14001', description: '环境管理体系认证' }
    ]
    res.json(certifications)
  } catch (error) {
    console.error('获取资质认证数据失败:', error)
    res.status(500).json({ error: '获取资质认证数据失败' })
  }
})

app.get('/api/news-categories', async (req, res) => {
  try {
    const categoryMap = {
      '公司动态': 'company',
      '行业新闻': 'industry',
      '荣誉资质': 'certification',
      '展会活动': 'exhibition'
    }
    
    const [total, categoryCounts] = await Promise.all([
      prisma.news.count({ where: { isPublished: true } }),
      prisma.news.groupBy({
        by: ['category'],
        where: { isPublished: true },
        _count: true
      })
    ])
    
    const categories = [
      { id: 'all', label: '全部资讯', count: total }
    ]
    
    categoryCounts.forEach(item => {
      const id = categoryMap[item.category]
      if (id) {
        categories.push({
          id,
          label: item.category,
          count: item._count
        })
      }
    })
    
    res.json(categories)
  } catch (error) {
    console.error('获取新闻分类数据失败:', error)
    res.status(500).json({ error: '获取新闻分类数据失败' })
  }
})

app.get('/api/news-tags', async (req, res) => {
  try {
    const tags = ['航空', '航天', '技术创新', '新品发布', '行业展会', '资质认证']
    res.json(tags)
  } catch (error) {
    console.error('获取新闻标签数据失败:', error)
    res.status(500).json({ error: '获取新闻标签数据失败' })
  }
})

app.put('/api/admin/news/:id', authMiddleware, async (req, res) => {
  try {
    const { title, summary, content, category, author, image, tags } = req.body
    const news = await prisma.news.update({
      where: { id: parseInt(req.params.id) },
      data: { title, summary, content, category, author, image, tags }
    })
    res.json(news)
  } catch (error) {
    console.error('更新新闻失败:', error)
    res.status(500).json({ error: '更新新闻失败' })
  }
})

app.post('/api/admin/news', authMiddleware, async (req, res) => {
  try {
    const { title, summary, content, category, author, image, tags } = req.body
    const news = await prisma.news.create({
      data: { title, summary, content, category, author, image, tags }
    })
    res.status(201).json(news)
  } catch (error) {
    console.error('创建新闻失败:', error)
    res.status(500).json({ error: '创建新闻失败' })
  }
})

app.delete('/api/admin/news/:id', authMiddleware, async (req, res) => {
  try {
    await prisma.news.delete({ where: { id: parseInt(req.params.id) } })
    res.json({ success: true })
  } catch (error) {
    console.error('删除新闻失败:', error)
    res.status(500).json({ error: '删除新闻失败' })
  }
})

app.put('/api/admin/products/:id', authMiddleware, async (req, res) => {
  try {
    const { name, category, description, image, specs, features, order, images } = req.body
    const product = await prisma.product.update({
      where: { id: parseInt(req.params.id) },
      data: { name, category, description, image, specs, features, order, images }
    })
    res.json(product)
  } catch (error) {
    console.error('更新产品失败:', error)
    res.status(500).json({ error: '更新产品失败' })
  }
})

app.post('/api/admin/products', authMiddleware, async (req, res) => {
  try {
    const { name, category, description, image, specs, features, order, images } = req.body
    const product = await prisma.product.create({
      data: { name, category, description, image, specs, features, order, images }
    })
    res.status(201).json(product)
  } catch (error) {
    console.error('创建产品失败:', error)
    res.status(500).json({ error: '创建产品失败' })
  }
})

app.delete('/api/admin/products/:id', authMiddleware, async (req, res) => {
  try {
    await prisma.product.delete({ where: { id: parseInt(req.params.id) } })
    res.json({ success: true })
  } catch (error) {
    console.error('删除产品失败:', error)
    res.status(500).json({ error: '删除产品失败' })
  }
})

app.put('/api/admin/carousels/:id', authMiddleware, async (req, res) => {
  try {
    const { tagline, title, description, buttonText, buttonLink, image, gradient, order, isActive } = req.body
    const carousel = await prisma.carousel.update({
      where: { id: parseInt(req.params.id) },
      data: { tagline, title, description, buttonText, buttonLink, image, gradient, order, isActive }
    })
    res.json(carousel)
  } catch (error) {
    console.error('更新轮播图失败:', error)
    res.status(500).json({ error: '更新轮播图失败' })
  }
})

app.post('/api/admin/carousels', authMiddleware, async (req, res) => {
  try {
    const { tagline, title, description, buttonText, buttonLink, image, gradient, order, isActive } = req.body
    const carousel = await prisma.carousel.create({
      data: { tagline, title, description, buttonText, buttonLink, image, gradient, order, isActive }
    })
    res.status(201).json(carousel)
  } catch (error) {
    console.error('创建轮播图失败:', error)
    res.status(500).json({ error: '创建轮播图失败' })
  }
})

app.delete('/api/admin/carousels/:id', authMiddleware, async (req, res) => {
  try {
    await prisma.carousel.delete({ where: { id: parseInt(req.params.id) } })
    res.json({ success: true })
  } catch (error) {
    console.error('删除轮播图失败:', error)
    res.status(500).json({ error: '删除轮播图失败' })
  }
})

app.put('/api/admin/applications/:id', authMiddleware, async (req, res) => {
  try {
    const { name, icon, shortDesc, description, highlights, stats, image, order } = req.body
    const application = await prisma.application.update({
      where: { id: parseInt(req.params.id) },
      data: { name, icon, shortDesc, description, highlights, stats, image, order }
    })
    res.json(application)
  } catch (error) {
    console.error('更新应用领域失败:', error)
    res.status(500).json({ error: '更新应用领域失败' })
  }
})

app.post('/api/admin/applications', authMiddleware, async (req, res) => {
  try {
    const { name, icon, shortDesc, description, highlights, stats, image, order } = req.body
    const application = await prisma.application.create({
      data: { name, icon, shortDesc, description, highlights, stats, image, order }
    })
    res.status(201).json(application)
  } catch (error) {
    console.error('创建应用领域失败:', error)
    res.status(500).json({ error: '创建应用领域失败' })
  }
})

app.delete('/api/admin/applications/:id', authMiddleware, async (req, res) => {
  try {
    await prisma.application.delete({ where: { id: parseInt(req.params.id) } })
    res.json({ success: true })
  } catch (error) {
    console.error('删除应用领域失败:', error)
    res.status(500).json({ error: '删除应用领域失败' })
  }
})

app.get('/api/admin/messages', authMiddleware, async (req, res) => {
  try {
    const { isRead, page = 1, limit = 20 } = req.query
    const where = {}
    if (isRead !== undefined) where.isRead = isRead === 'true'

    const pageNum = Math.max(1, parseInt(page) || 1)
    const limitNum = Math.max(1, parseInt(limit) || 20)

    const [messages, total] = await Promise.all([
      prisma.message.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (pageNum - 1) * limitNum,
        take: limitNum
      }),
      prisma.message.count({ where })
    ])

    console.log('查询到的留言数据:', messages)
    console.log('总数量:', total)

    res.json({
      data: messages,
      total,
      page: pageNum,
      totalPages: Math.ceil(total / limitNum)
    })
  } catch (error) {
    console.error('获取留言列表失败:', error)
    res.status(500).json({ error: '获取留言列表失败' })
  }
})

app.get('/api/admin/messages/unread-count', authMiddleware, async (req, res) => {
  try {
    const count = await prisma.message.count({
      where: { isRead: false }
    })
    res.json({ count })
  } catch (error) {
    console.error('获取未读留言数量失败:', error)
    res.status(500).json({ error: '获取未读留言数量失败' })
  }
})

// 添加一个简单的测试接口，不需要认证
app.get('/api/test/messages', async (req, res) => {
  try {
    const messages = await prisma.message.findMany({
      orderBy: { createdAt: 'desc' }
    })
    console.log('测试接口查询到的留言数据:', messages)
    res.json({ success: true, data: messages, count: messages.length })
  } catch (error) {
    console.error('测试接口失败:', error)
    res.status(500).json({ success: false, error: error.message })
  }
})

app.put('/api/admin/messages/:id/read', authMiddleware, async (req, res) => {
  try {
    const message = await prisma.message.update({
      where: { id: parseInt(req.params.id) },
      data: { isRead: true }
    })
    res.json(message)
  } catch (error) {
    console.error('标记已读失败:', error)
    res.status(500).json({ error: '标记已读失败' })
  }
})

app.delete('/api/admin/messages/:id', authMiddleware, async (req, res) => {
  try {
    await prisma.message.delete({ where: { id: parseInt(req.params.id) } })
    res.json({ success: true })
  } catch (error) {
    console.error('删除留言失败:', error)
    res.status(500).json({ error: '删除留言失败' })
  }
})

app.put('/api/admin/company-info', authMiddleware, async (req, res) => {
  try {
    const data = req.body
    for (const [key, value] of Object.entries(data)) {
      await prisma.companyInfo.upsert({
        where: { key },
        update: { value },
        create: { key, value }
      })
    }
    res.json({ success: true })
  } catch (error) {
    console.error('更新公司信息失败:', error)
    res.status(500).json({ error: '更新公司信息失败' })
  }
})

app.use((err, req, res, next) => {
  console.error('服务器错误:', err)
  res.status(500).json({ error: '服务器内部错误' })
})

const PORT = process.env.PORT || 3003

async function startServer() {
  try {
    console.log('正在连接数据库...')
    await prisma.$connect()
    console.log('数据库连接成功')
    
    app.listen(PORT, () => {
      console.log(`服务器运行在 http://localhost:${PORT}`)
      console.log(`环境: ${process.env.NODE_ENV || 'development'}`)
    })
  } catch (error) {
    console.error('启动服务器失败:', error)
    console.error('错误详情:', error.stack)
    process.exit(1)
  }
}

startServer()

process.on('SIGINT', async () => {
  await prisma.$disconnect()
  console.log('数据库连接已关闭')
  process.exit()
})
