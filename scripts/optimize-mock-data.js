#!/usr/bin/env node

import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

class MockDataOptimizer {
  constructor() {
    this.dataDir = path.resolve(__dirname, '../data')
    this.backupDir = path.resolve(__dirname, '../data-backup')
    this.processedFiles = []
    this.skippedFiles = []
    this.errorFiles = []
  }

  async optimize() {
    console.log('🚀 开始优化 Mock 数据...')
    console.log(`📁 数据目录: ${this.dataDir}`)
    
    try {
      // 创建备份
      await this.createBackup()
      
      // 扫描并处理所有 JSON 文件
      await this.processDirectory(this.dataDir)
      
      // 生成报告
      this.generateReport()
      
      console.log('✅ Mock 数据优化完成！')
    } catch (error) {
      console.error('❌ 优化过程中出现错误:', error.message)
      process.exit(1)
    }
  }

  async createBackup() {
    console.log('📦 创建数据备份...')
    
    try {
      // 删除旧备份（如果存在）
      try {
        await fs.rm(this.backupDir, { recursive: true, force: true })
      } catch (error) {
        // 忽略删除错误
      }
      
      // 复制数据目录到备份目录
      await this.copyDirectory(this.dataDir, this.backupDir)
      console.log(`✅ 备份创建成功: ${this.backupDir}`)
    } catch (error) {
      throw new Error(`创建备份失败: ${error.message}`)
    }
  }

  async copyDirectory(src, dest) {
    await fs.mkdir(dest, { recursive: true })
    const entries = await fs.readdir(src, { withFileTypes: true })
    
    for (const entry of entries) {
      const srcPath = path.join(src, entry.name)
      const destPath = path.join(dest, entry.name)
      
      if (entry.isDirectory()) {
        await this.copyDirectory(srcPath, destPath)
      } else {
        await fs.copyFile(srcPath, destPath)
      }
    }
  }

  async processDirectory(dirPath) {
    const entries = await fs.readdir(dirPath, { withFileTypes: true })
    
    for (const entry of entries) {
      const fullPath = path.join(dirPath, entry.name)
      
      if (entry.isDirectory()) {
        await this.processDirectory(fullPath)
      } else if (entry.isFile() && entry.name.endsWith('.json')) {
        await this.processJsonFile(fullPath)
      }
    }
  }

  async processJsonFile(filePath) {
    const relativePath = path.relative(this.dataDir, filePath)
    
    try {
      console.log(`🔍 检查文件: ${relativePath}`)
      
      const content = await fs.readFile(filePath, 'utf-8')
      const data = JSON.parse(content)
      
      // 检查是否需要优化
      if (this.needsOptimization(data)) {
        const optimizedData = this.optimizeData(data)
        
        // 写入优化后的数据
        await fs.writeFile(filePath, JSON.stringify(optimizedData, null, 2), 'utf-8')
        
        this.processedFiles.push({
          path: relativePath,
          originalStructure: this.getDataStructure(data),
          optimizedStructure: this.getDataStructure(optimizedData)
        })
        
        console.log(`✅ 已优化: ${relativePath}`)
      } else {
        this.skippedFiles.push({
          path: relativePath,
          reason: '已经是优化格式或不需要优化'
        })
        
        console.log(`⏭️  跳过: ${relativePath} (已经是优化格式)`)
      }
    } catch (error) {
      this.errorFiles.push({
        path: relativePath,
        error: error.message
      })
      
      console.error(`❌ 处理失败: ${relativePath} - ${error.message}`)
    }
  }

  needsOptimization(data) {
    // 检查是否有最外层的包装结构 (code, msg, data)
    return (
      typeof data === 'object' &&
      data !== null &&
      'code' in data &&
      'msg' in data &&
      'data' in data &&
      Object.keys(data).length === 3
    )
  }

  optimizeData(data) {
    // 提取 data 字段的内容
    return data.data
  }

  getDataStructure(data) {
    if (Array.isArray(data)) {
      return `Array[${data.length}]`
    } else if (typeof data === 'object' && data !== null) {
      const keys = Object.keys(data)
      if (keys.length <= 5) {
        return `Object{${keys.join(', ')}}`
      } else {
        return `Object{${keys.slice(0, 3).join(', ')}, ...${keys.length - 3} more}`
      }
    } else {
      return typeof data
    }
  }

  generateReport() {
    console.log('\n' + '='.repeat(60))
    console.log('📊 优化报告')
    console.log('='.repeat(60))
    
    console.log(`\n✅ 已处理文件 (${this.processedFiles.length})：`)
    this.processedFiles.forEach(file => {
      console.log(`  📄 ${file.path}`)
      console.log(`     原始: ${file.originalStructure}`)
      console.log(`     优化: ${file.optimizedStructure}`)
    })
    
    console.log(`\n⏭️  跳过文件 (${this.skippedFiles.length})：`)
    this.skippedFiles.forEach(file => {
      console.log(`  📄 ${file.path} - ${file.reason}`)
    })
    
    if (this.errorFiles.length > 0) {
      console.log(`\n❌ 错误文件 (${this.errorFiles.length})：`)
      this.errorFiles.forEach(file => {
        console.log(`  📄 ${file.path} - ${file.error}`)
      })
    }
    
    console.log('\n' + '='.repeat(60))
    console.log('📋 总结')
    console.log('='.repeat(60))
    console.log(`✅ 成功优化: ${this.processedFiles.length} 个文件`)
    console.log(`⏭️  跳过文件: ${this.skippedFiles.length} 个文件`)
    console.log(`❌ 错误文件: ${this.errorFiles.length} 个文件`)
    console.log(`📦 备份位置: ${this.backupDir}`)
    
    if (this.processedFiles.length > 0) {
      console.log('\n🎉 优化完成！现在所有 API 响应都直接返回数据内容，')
      console.log('   错误响应将使用 HTTP 状态码 + 新的错误格式。')
    }
  }
}

// 如果直接运行此脚本
if (import.meta.url === `file://${process.argv[1]}`) {
  const optimizer = new MockDataOptimizer()
  optimizer.optimize()
}

export { MockDataOptimizer }