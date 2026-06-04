const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

const seedData = {
  carousels: [
    {
      tagline: '航空航天管路系统领导者',
      title: '铸就精密品质，助力国之重器',
      description: '苏州汇达云翼航空科技专注于航空、航天、船舶领域管路系统研发，为国家重大装备提供核心零部件支持。',
      buttonText: '探索产品',
      buttonLink: '/products',
      image: 'https://picsum.photos/seed/slide1/1920/1080',
      gradient: 'linear-gradient(135deg, #0A1628 0%, #1E3A5F 50%, #0A1628 100%)',
      order: 1,
      isActive: true
    },
    {
      tagline: '填补国内技术空白',
      title: '第三代航空柔性接头',
      description: '采用先进材料和工艺制造，各项性能指标达到国际先进水平，填补国内技术空白。',
      buttonText: '了解详情',
      buttonLink: '/products',
      image: 'https://picsum.photos/seed/slide2/1920/1080',
      gradient: 'linear-gradient(135deg, #0A1628 0%, #2D4A6F 50%, #0A1628 100%)',
      order: 2,
      isActive: true
    },
    {
      tagline: '专业可靠解决方案',
      title: '轴向永久性挤压接头',
      description: '创新设计的永久性挤压技术，确保管路连接的可靠性和持久性，广泛应用于航空航天领域。',
      buttonText: '了解更多',
      buttonLink: '/products',
      image: 'https://picsum.photos/seed/slide3/1920/1080',
      gradient: 'linear-gradient(135deg, #0A1628 0%, #1E3A5F 50%, #0A1628 100%)',
      order: 3,
      isActive: true
    }
  ],
  products: [
    {
      name: '第三代航空柔性接头',
      category: '核心产品',
      description: '采用新型材料和先进工艺制造，具备优异的柔性连接性能，适用于航空发动机管路系统。',
      image: 'https://picsum.photos/seed/product1/400/300',
      specs: [
        { label: '工作压力', value: '最高35MPa' },
        { label: '工作温度', value: '-55°C ~ 260°C' },
        { label: '弯曲角度', value: '±45°' },
        { label: '疲劳寿命', value: '100万次' }
      ],
      features: ['耐高压', '耐腐蚀', '轻量化', '长寿命'],
      order: 1,
      isActive: true
    },
    {
      name: '轴向永久性挤压接头',
      category: '核心产品',
      description: '创新设计的永久性挤压技术，确保管路连接的可靠性和持久性，无需定期维护。',
      image: 'https://picsum.photos/seed/product2/400/300',
      specs: [
        { label: '工作压力', value: '最高40MPa' },
        { label: '工作温度', value: '-60°C ~ 300°C' },
        { label: '连接方式', value: '永久性挤压' },
        { label: '适用管径', value: '6mm ~ 50mm' }
      ],
      features: ['永久连接', '高强度', '防泄漏', '免维护'],
      order: 2,
      isActive: true
    },
    {
      name: '航空液压管夹',
      category: '管路附件',
      description: '精密设计的航空级管夹，提供可靠的管路固定解决方案，适用于各类航空液压系统。',
      image: 'https://picsum.photos/seed/product3/400/300',
      specs: [
        { label: '材质', value: '铝合金/不锈钢' },
        { label: '表面处理', value: '阳极氧化' },
        { label: '适用管径', value: '4mm ~ 38mm' },
        { label: '承载能力', value: '150kg' }
      ],
      features: ['航空级', '轻量化', '抗震', '防腐'],
      order: 3,
      isActive: true
    },
    {
      name: '高压软管总成',
      category: '管路附件',
      description: '高性能高压软管，满足航空航天领域严苛的液压系统要求，具备优异的耐压性能。',
      image: 'https://picsum.photos/seed/product4/400/300',
      specs: [
        { label: '工作压力', value: '最高60MPa' },
        { label: '工作温度', value: '-40°C ~ 121°C' },
        { label: '内层材料', value: '丁腈橡胶' },
        { label: '外层材料', value: '聚酰胺' }
      ],
      features: ['高压', '耐油', '耐高温', '抗疲劳'],
      order: 4,
      isActive: true
    },
    {
      name: '挤压机设备',
      category: '设备服务',
      description: '自主研发的专业挤压设备，用于永久性挤压接头的安装，操作简便，性能稳定。',
      image: 'https://picsum.photos/seed/equipment1/400/300',
      specs: [
        { label: '型号', value: 'HYJY-EX-50' },
        { label: '最大挤压力', value: '50吨' },
        { label: '适用管径', value: '6mm ~ 50mm' },
        { label: '电源', value: '380V/50Hz' }
      ],
      features: ['高精度', '高效率', '易操作', '稳定性强'],
      order: 5,
      isActive: true
    },
    {
      name: '管路测试台',
      category: '设备服务',
      description: '专业的管路测试设备，用于管路系统的压力测试、泄漏检测等质量检验。',
      image: 'https://picsum.photos/seed/equipment2/400/300',
      specs: [
        { label: '测试压力', value: '0 ~ 100MPa' },
        { label: '精度等级', value: '0.5级' },
        { label: '测试介质', value: '液压油/水' },
        { label: '数据记录', value: '自动记录' }
      ],
      features: ['高精度', '自动化', '数据化', '可靠性高'],
      order: 6,
      isActive: true
    }
  ],
  applications: [
    {
      name: '航空领域',
      icon: 'Plane',
      shortDesc: '为军用和民用航空提供高性能管路系统解决方案',
      description: '为军用和民用航空提供高性能管路系统解决方案，包括飞机发动机管路、液压系统、燃油系统等核心部件。',
      highlights: ['50+机型适配', '1000+装机数量', '主机厂认证', '全生命周期服务'],
      stats: { machines: 50, installed: 1000, partners: 20, projects: 100 },
      image: 'https://picsum.photos/seed/aviation1/800/450',
      order: 1,
      isActive: true
    },
    {
      name: '航天领域',
      icon: 'Rocket',
      shortDesc: '为运载火箭、卫星等航天装备提供精密管路系统',
      description: '为运载火箭、卫星等航天装备提供精密管路系统，确保极端环境下的可靠运行。',
      highlights: ['20+火箭型号', '50+卫星项目', '航天级认证', '高可靠性保障'],
      stats: { rockets: 20, satellites: 50, missions: 80, successRate: '99.8%' },
      image: 'https://picsum.photos/seed/space1/800/450',
      order: 2,
      isActive: true
    },
    {
      name: '船舶领域',
      icon: 'Ship',
      shortDesc: '为各类船舶提供可靠的管路系统解决方案',
      description: '为各类船舶提供可靠的管路系统解决方案，包括动力系统、液压系统、消防系统等。',
      highlights: ['30+船型适配', '200+服务船舶', '船级社认证', '海洋环境设计'],
      stats: { shipTypes: 30, vessels: 200, certifications: 5, regions: 10 },
      image: 'https://picsum.photos/seed/ship1/800/450',
      order: 3,
      isActive: true
    },
    {
      name: '工业领域',
      icon: 'Factory',
      shortDesc: '拓展应用至工业制造领域，提供定制化解决方案',
      description: '拓展应用至轨道交通、新能源等工业领域，提供定制化管路系统解决方案。',
      highlights: ['50+配套企业', '100+产品型号', '定制化服务', '快速响应'],
      stats: { enterprises: 50, products: 100, solutions: 80, responseTime: '24h' },
      image: 'https://picsum.photos/seed/industry1/800/450',
      order: 4,
      isActive: true
    }
  ],
  news: [
    {
      title: '公司成功研发第三代航空柔性接头',
      summary: '经过多年研发，公司成功推出第三代航空柔性接头产品，填补国内技术空白。该产品采用新型材料和先进工艺制造，各项性能指标达到国际先进水平。',
      content: [
        '第三代航空柔性接头是公司自主研发的核心产品，经过三年的技术攻关，成功突破多项关键技术瓶颈。',
        '产品采用特殊合金材料，具备优异的耐腐蚀性和耐高温性能，适用于航空发动机等严苛环境。',
        '该产品已通过多家主机厂的验证测试，即将批量投入使用，有望打破国外技术垄断。'
      ],
      category: '公司动态',
      image: 'https://picsum.photos/seed/news1/400/250',
      author: '汇达云翼',
      tags: ['技术创新', '产品研发'],
      viewCount: 1234,
      isPublished: true
    },
    {
      title: '公司通过AS9100航空航天质量管理体系认证',
      summary: '公司顺利通过AS9100航空航天质量管理体系认证，标志着公司质量管理水平达到国际标准。',
      content: [
        'AS9100是航空航天领域最严格的质量管理体系标准，涵盖了产品设计、生产、检验等全流程。',
        '公司经过半年多的准备和整改，顺利通过认证审核，获得了进入国际航空航天供应链的通行证。',
        '此次认证的通过，将进一步提升公司的市场竞争力，为公司开拓国际市场奠定坚实基础。'
      ],
      category: '荣誉资质',
      image: 'https://picsum.photos/seed/news2/400/250',
      author: '汇达云翼',
      tags: ['认证', '质量'],
      viewCount: 856,
      isPublished: true
    },
    {
      title: '参加2024中国国际航空航天博览会',
      summary: '公司将参加2024年中国国际航空航天博览会，展示最新研发的航空管路系统产品。',
      content: [
        '2024年中国国际航空航天博览会将于11月在珠海举行，这是亚洲规模最大的航空航天展览会。',
        '公司将在展会上展示第三代航空柔性接头、轴向永久性挤压接头等核心产品。',
        '届时，公司技术团队将现场解答客户咨询，欢迎各界朋友莅临参观指导。'
      ],
      category: '展会活动',
      image: 'https://picsum.photos/seed/news3/400/250',
      author: '汇达云翼',
      tags: ['展会', '活动'],
      viewCount: 623,
      isPublished: true
    },
    {
      title: '荣获"江苏省高新技术企业"称号',
      summary: '公司被认定为江苏省高新技术企业，这是对公司科技创新能力的高度认可。',
      content: [
        '经过严格的评审，公司凭借在航空航天领域的技术创新和研发投入，成功获得高新技术企业认定。',
        '高新技术企业称号的获得，将有助于公司享受相关税收优惠政策，进一步加大研发投入。',
        '公司将继续坚持科技创新，不断提升核心竞争力，为航空航天事业发展做出更大贡献。'
      ],
      category: '荣誉资质',
      image: 'https://picsum.photos/seed/news4/400/250',
      author: '汇达云翼',
      tags: ['荣誉', '科技'],
      viewCount: 542,
      isPublished: true
    },
    {
      title: '航空航天管路系统技术研讨会成功举办',
      summary: '公司成功举办航空航天管路系统技术研讨会，业内专家齐聚一堂，共同探讨行业发展趋势。',
      content: [
        '本次研讨会邀请了国内航空航天领域的知名专家和企业代表，就管路系统技术发展进行了深入交流。',
        '公司技术总监在会上分享了第三代航空柔性接头的研发历程和技术特点，获得了与会专家的高度评价。',
        '研讨会的成功举办，加强了行业间的技术交流与合作，为公司技术创新注入了新的动力。'
      ],
      category: '行业新闻',
      image: 'https://picsum.photos/seed/news5/400/250',
      author: '汇达云翼',
      tags: ['研讨会', '技术交流'],
      viewCount: 428,
      isPublished: true
    },
    {
      title: '与XX航空发动机公司签署战略合作协议',
      summary: '公司与XX航空发动机公司签署战略合作协议，双方将在航空管路系统领域开展深度合作。',
      content: [
        '根据协议，公司将为XX航空发动机公司提供第三代航空柔性接头等核心零部件供应服务。',
        '此次合作标志着公司产品成功进入国内主流航空发动机供应链，具有里程碑意义。',
        '双方将在技术研发、产品配套等方面展开深度合作，共同推动航空发动机产业发展。'
      ],
      category: '公司动态',
      image: 'https://picsum.photos/seed/news6/400/250',
      author: '汇达云翼',
      tags: ['合作', '战略'],
      viewCount: 735,
      isPublished: true
    }
  ],
  companyInfo: [
    { key: 'companyName', value: '苏州汇达云翼航空科技有限公司' },
    { key: 'companyShortName', value: '汇达云翼' },
    { key: 'address', value: '江苏省苏州市工业园区金鸡湖大道999号' },
    { key: 'phone', value: '0512-8888-8888' },
    { key: 'phone2', value: '0512-6666-6666' },
    { key: 'email', value: 'contact@hdyysky.com' },
    { key: 'salesEmail', value: 'sales@hdyysky.com' },
    { key: 'workingHours', value: '周一至周五 8:30-17:30' },
    { key: 'workingHoursWeekend', value: '周六 9:00-12:00' },
    { key: 'description', value: '苏州汇达云翼航空科技有限公司专注于航空、航天、船舶领域管路系统及附件的研发、生产、测试和销售。公司拥有完善的柔性接头与永久性挤压接头加工和装配产线，质量检测线以及各类管接头测试台等设施。' }
  ],
  messages: [
    {
      name: '张三',
      company: '航空科技有限公司',
      phone: '13800138000',
      email: 'zhangsan@example.com',
      subject: '产品咨询',
      message: '我想了解贵公司的第三代航空柔性接头产品，请问有详细的技术参数吗？',
      isRead: false
    },
    {
      name: '李四',
      company: '航天研究院',
      phone: '13900139000',
      email: 'lisi@example.com',
      subject: '商务合作',
      message: '我们正在寻找可靠的管路系统供应商，希望能与贵公司合作。',
      isRead: true
    },
    {
      name: '王五',
      company: '',
      phone: '13700137000',
      email: '',
      subject: '售后服务',
      message: '请问轴向永久性挤压接头的使用寿命是多久？',
      isRead: false
    }
  ]
}

async function main() {
  console.log('开始初始化数据库...')

  try {
    await prisma.carousel.deleteMany()
    await prisma.product.deleteMany()
    await prisma.application.deleteMany()
    await prisma.news.deleteMany()
    await prisma.companyInfo.deleteMany()
    await prisma.message.deleteMany()

    console.log('已清除现有数据')

    await prisma.carousel.createMany({
      data: seedData.carousels
    })
    console.log('轮播图数据已导入')

    await prisma.product.createMany({
      data: seedData.products
    })
    console.log('产品数据已导入')

    await prisma.application.createMany({
      data: seedData.applications
    })
    console.log('应用领域数据已导入')

    await prisma.news.createMany({
      data: seedData.news
    })
    console.log('新闻数据已导入')

    await prisma.companyInfo.createMany({
      data: seedData.companyInfo
    })
    console.log('公司信息已导入')

    await prisma.message.createMany({
      data: seedData.messages
    })
    console.log('留言数据已导入')

    console.log('数据库初始化完成！')
  } catch (error) {
    console.error('数据库初始化失败:', error)
    process.exit(1)
  } finally {
    await prisma.$disconnect()
  }
}

main()
