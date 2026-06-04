const { PrismaClient } = require('@prisma/client');

async function testConnection() {
  const prisma = new PrismaClient();
  try {
    await prisma.$connect();
    console.log('数据库连接成功！');
    await prisma.$disconnect();
    process.exit(0);
  } catch (error) {
    console.error('数据库连接失败:', error.message);
    await prisma.$disconnect();
    process.exit(1);
  }
}

testConnection();