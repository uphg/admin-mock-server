#!/usr/bin/env node

import http from 'http'

class APITester {
  constructor(baseUrl = 'http://localhost:3002') {
    this.baseUrl = baseUrl
    this.testResults = []
  }

  async runTests() {
    console.log('🧪 开始测试优化后的 API...')
    console.log(`🌐 测试服务器: ${this.baseUrl}`)
    console.log('')

    const tests = [
      // 成功响应测试
      {
        name: '获取用户列表',
        path: '/api/system/user/list',
        method: 'GET',
        expectedStatus: 200,
        expectedFields: ['rows', 'total', 'pageNum', 'pageSize']
      },
      {
        name: '获取角色列表',
        path: '/api/system/role/list',
        method: 'GET',
        expectedStatus: 200,
        expectedFields: ['rows', 'total', 'pageNum', 'pageSize']
      },
      {
        name: '获取菜单树',
        path: '/api/system/menu/tree',
        method: 'GET',
        expectedStatus: 200,
        expectedType: 'array'
      },
      {
        name: '获取产品列表',
        path: '/api/products',
        method: 'GET',
        expectedStatus: 200,
        expectedType: 'array'
      },
      {
        name: '健康检查',
        path: '/api/health',
        method: 'GET',
        expectedStatus: 200,
        expectedFields: ['status', 'timestamp', 'version']
      },
      
      // 错误响应测试
      {
        name: '用户不存在',
        path: '/api/system/user/999',
        method: 'GET',
        expectedStatus: 404,
        expectedFields: ['error', 'message'],
        expectedError: 'USER_NOT_FOUND'
      },
      {
        name: '未授权访问',
        path: '/api/auth/unauthorized',
        method: 'GET',
        expectedStatus: 401,
        expectedFields: ['error', 'message'],
        expectedError: 'UNAUTHORIZED'
      },
      {
        name: '权限不足',
        path: '/api/system/role/forbidden',
        method: 'DELETE',
        expectedStatus: 403,
        expectedFields: ['error', 'message'],
        expectedError: 'FORBIDDEN'
      },
      {
        name: '参数验证错误',
        path: '/api/system/user/validation-error',
        method: 'POST',
        expectedStatus: 400,
        expectedFields: ['error', 'message'],
        expectedError: 'VALIDATION_ERROR'
      },
      {
        name: '服务器错误',
        path: '/api/error/server',
        method: 'GET',
        expectedStatus: 500,
        expectedFields: ['error', 'message'],
        expectedError: 'INTERNAL_SERVER_ERROR'
      }
    ]

    for (const test of tests) {
      await this.runSingleTest(test)
    }

    this.printResults()
  }

  async runSingleTest(test) {
    try {
      console.log(`🔍 测试: ${test.name}`)
      
      const response = await this.makeRequest(test.path, test.method)
      const result = {
        name: test.name,
        path: test.path,
        method: test.method,
        success: true,
        details: []
      }

      // 检查状态码
      if (response.statusCode === test.expectedStatus) {
        result.details.push(`✅ 状态码: ${response.statusCode}`)
      } else {
        result.success = false
        result.details.push(`❌ 状态码: 期望 ${test.expectedStatus}, 实际 ${response.statusCode}`)
      }

      // 解析响应体
      let data
      try {
        data = JSON.parse(response.body)
      } catch (error) {
        result.success = false
        result.details.push(`❌ 响应体不是有效的 JSON`)
        this.testResults.push(result)
        return
      }

      // 检查响应类型
      if (test.expectedType) {
        const actualType = Array.isArray(data) ? 'array' : typeof data
        if (actualType === test.expectedType) {
          result.details.push(`✅ 响应类型: ${actualType}`)
        } else {
          result.success = false
          result.details.push(`❌ 响应类型: 期望 ${test.expectedType}, 实际 ${actualType}`)
        }
      }

      // 检查必需字段
      if (test.expectedFields) {
        for (const field of test.expectedFields) {
          if (data.hasOwnProperty(field)) {
            result.details.push(`✅ 包含字段: ${field}`)
          } else {
            result.success = false
            result.details.push(`❌ 缺少字段: ${field}`)
          }
        }
      }

      // 检查错误代码
      if (test.expectedError) {
        if (data.error === test.expectedError) {
          result.details.push(`✅ 错误代码: ${data.error}`)
        } else {
          result.success = false
          result.details.push(`❌ 错误代码: 期望 ${test.expectedError}, 实际 ${data.error}`)
        }
      }

      // 检查是否没有旧的包装层
      if (data.hasOwnProperty('code') || data.hasOwnProperty('msg')) {
        result.success = false
        result.details.push(`❌ 仍包含旧的包装层 (code/msg)`)
      } else {
        result.details.push(`✅ 已移除旧的包装层`)
      }

      this.testResults.push(result)
      
      if (result.success) {
        console.log(`  ✅ 通过`)
      } else {
        console.log(`  ❌ 失败`)
      }

    } catch (error) {
      console.log(`  ❌ 请求失败: ${error.message}`)
      this.testResults.push({
        name: test.name,
        path: test.path,
        method: test.method,
        success: false,
        details: [`❌ 请求失败: ${error.message}`]
      })
    }
  }

  makeRequest(path, method = 'GET') {
    return new Promise((resolve, reject) => {
      const url = new URL(path, this.baseUrl)
      const options = {
        hostname: url.hostname,
        port: url.port,
        path: url.pathname + url.search,
        method: method,
        headers: {
          'Content-Type': 'application/json'
        }
      }

      const req = http.request(options, (res) => {
        let body = ''
        res.on('data', (chunk) => {
          body += chunk
        })
        res.on('end', () => {
          resolve({
            statusCode: res.statusCode,
            headers: res.headers,
            body: body
          })
        })
      })

      req.on('error', (error) => {
        reject(error)
      })

      req.setTimeout(5000, () => {
        req.destroy()
        reject(new Error('请求超时'))
      })

      req.end()
    })
  }

  printResults() {
    console.log('')
    console.log('='.repeat(60))
    console.log('📊 测试结果详情')
    console.log('='.repeat(60))

    this.testResults.forEach(result => {
      console.log(`\\n📋 ${result.name} (${result.method} ${result.path})`)
      result.details.forEach(detail => {
        console.log(`   ${detail}`)
      })
    })

    console.log('')
    console.log('='.repeat(60))
    console.log('📈 测试总结')
    console.log('='.repeat(60))

    const totalTests = this.testResults.length
    const passedTests = this.testResults.filter(r => r.success).length
    const failedTests = totalTests - passedTests

    console.log(`总测试数: ${totalTests}`)
    console.log(`通过: ${passedTests}`)
    console.log(`失败: ${failedTests}`)
    console.log(`成功率: ${((passedTests / totalTests) * 100).toFixed(1)}%`)

    if (failedTests === 0) {
      console.log('')
      console.log('🎉 所有测试通过！Mock 数据优化成功！')
    } else {
      console.log('')
      console.log('⚠️  部分测试失败，请检查服务器状态或配置')
    }
  }
}

// 如果直接运行此脚本
if (import.meta.url === `file://${process.argv[1]}`) {
  const tester = new APITester()
  
  // 等待一下确保服务器启动
  console.log('⏳ 等待服务器启动...')
  setTimeout(() => {
    tester.runTests().catch(error => {
      console.error('测试运行失败:', error)
      process.exit(1)
    })
  }, 2000)
}

export { APITester }