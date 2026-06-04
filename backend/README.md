# 后端API服务

苏州汇达云翼航空科技官网后端API服务

## 技术栈

- Node.js + Express
- PostgreSQL数据库
- Prisma ORM

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置数据库

在 `.env` 文件中配置数据库连接：

```
DATABASE_URL="postgresql://username:password@localhost:5432/hdyysky?schema=public"
```

### 3. 初始化数据库

```bash
# 生成Prisma客户端
npm run prisma:generate

# 运行数据库迁移
npm run prisma:migrate

# 或者直接初始化数据（如果数据库已存在）
npm run seed
```

### 4. 启动服务

```bash
# 开发模式
npm run dev

# 生产模式
npm start
```

服务将在 http://localhost:3000 启动

## API接口

### 健康检查
- `GET /api/health` - API健康状态

### 产品相关
- `GET /api/products` - 获取产品列表
- `GET /api/products/:id` - 获取产品详情

### 应用领域
- `GET /api/applications` - 获取应用领域列表

### 新闻资讯
- `GET /api/news` - 获取新闻列表（支持分页）
- `GET /api/news/:id` - 获取新闻详情

### 轮播图
- `GET /api/carousels` - 获取轮播图列表

### 留言
- `POST /api/messages` - 提交留言

### 公司信息
- `GET /api/company-info` - 获取公司信息

## 数据管理

查看数据库（需要先启动服务）：
```bash
npm run prisma:studio
```

## 项目结构

```
backend/
├── prisma/
│   └── schema.prisma    # 数据模型定义
├── src/
│   ├── index.js         # 主入口文件
│   └── seed.js          # 数据库初始化脚本
├── .env                 # 环境变量配置
└── package.json
```
