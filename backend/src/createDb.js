const { Client } = require('pg')

async function createDatabase() {
  const client = new Client({
    host: 'localhost',
    port: 5432,
    user: 'postgres',
    password: 'rogger780504',
    database: 'postgres'
  })

  try {
    await client.connect()
    
    const res = await client.query(
      "SELECT 1 FROM pg_database WHERE datname = 'hdydb'"
    )
    
    if (res.rows.length === 0) {
      await client.query('CREATE DATABASE hdydb')
      console.log('数据库 hdydb 创建成功！')
    } else {
      console.log('数据库 hdydb 已存在')
    }
  } catch (error) {
    console.error('创建数据库失败:', error.message)
    process.exit(1)
  } finally {
    await client.end()
  }
}

createDatabase()
