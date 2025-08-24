# Mock 数据优化说明

## 概述

本次优化移除了 Mock 数据中的最外层包装层（`code`、`msg`、`data` 属性），改为直接返回数据内容，并使用 HTTP 状态码来处理不同的响应状态。

## 优化前后对比

### 优化前的数据格式

```json
{
  "code": 200,
  "msg": "Success",
  "data": {
    "userId": 1,
    "username": "admin",
    "nickname": "Super Administrator"
  }
}
```

### 优化后的数据格式

**成功响应（HTTP 200）：**
```json
{
  "userId": 1,
  "username": "admin",
  "nickname": "Super Administrator"
}
```

**错误响应（HTTP 4xx/5xx）：**
```json
{
  "error": "USER_NOT_FOUND",
  "message": "用户不存在"
}
```

## 已优化的文件

以下文件已成功优化，移除了最外层包装：

1. **认证模块**
   - `data/auth/login.json` - 登录响应
   - `data/auth/refresh.json` - Token 刷新响应

2. **系统管理模块**
   - `data/system/user-list.json` - 用户列表
   - `data/system/user-detail.json` - 用户详情
   - `data/system/role-list.json` - 角色列表
   - `data/system/role-detail.json` - 角色详情
   - `data/system/menu-tree.json` - 菜单树
   - `data/system/dict-data.json` - 字典数据
   - `data/system/dict-type-list.json` - 字典类型列表

3. **监控模块**
   - `data/monitor/operlog-list.json` - 操作日志列表
   - `data/monitor/logininfor-list.json` - 登录日志列表

## 无需优化的文件

以下文件已经是正确格式，无需优化：

- `data/users.json` - 简单用户数组
- `data/products.json` - 产品数组
- `data/product-detail.json` - 产品详情对象

## 错误响应示例

新增了标准化的错误响应文件：

### 1. 用户不存在 (404)
```json
{
  "error": "USER_NOT_FOUND",
  "message": "用户不存在"
}
```

### 2. 未授权访问 (401)
```json
{
  "error": "UNAUTHORIZED",
  "message": "未授权访问"
}
```

### 3. 权限不足 (403)
```json
{
  "error": "FORBIDDEN",
  "message": "权限不足"
}
```

### 4. 参数验证错误 (400)
```json
{
  "error": "VALIDATION_ERROR",
  "message": "请求参数验证失败"
}
```

### 5. 登录失败 (401)
```json
{
  "error": "LOGIN_FAILED",
  "message": "用户名或密码错误"
}
```

## HTTP 状态码使用规范

| 状态码 | 含义 | 使用场景 |
|--------|------|----------|
| 200 | 成功 | 请求成功处理 |
| 201 | 已创建 | 资源创建成功 |
| 400 | 请求错误 | 参数验证失败、格式错误 |
| 401 | 未授权 | 未登录、Token 无效 |
| 403 | 禁止访问 | 权限不足 |
| 404 | 未找到 | 资源不存在 |
| 500 | 服务器错误 | 内部服务器错误 |

## 新的配置文件

创建了专门的管理后台配置文件 `admin-mock.config.json`，包含：

- 完整的 API 路由配置
- 错误响应示例路由
- 标准化的响应头配置
- 不同状态码的使用示例

## 使用方法

### 启动优化后的服务

```bash
# 使用新的管理后台配置启动
npm run admin

# 开发模式（支持热更新）
npm run admin:dev
```

### 数据管理命令

```bash
# 优化 Mock 数据（移除包装层）
npm run optimize:data

# 恢复原始数据（从备份恢复）
npm run restore:data
```

## API 示例

### 成功响应示例

```bash
# 获取用户列表
curl http://localhost:3002/api/system/user/list
# 返回: HTTP 200 + 用户列表数据

# 用户登录
curl -X POST http://localhost:3002/api/auth/login
# 返回: HTTP 200 + Token 和用户信息
```

### 错误响应示例

```bash
# 用户不存在
curl http://localhost:3002/api/system/user/999
# 返回: HTTP 404 + {"error": "USER_NOT_FOUND", "message": "用户不存在"}

# 未授权访问
curl http://localhost:3002/api/auth/unauthorized
# 返回: HTTP 401 + {"error": "UNAUTHORIZED", "message": "未授权访问"}

# 权限不足
curl -X DELETE http://localhost:3002/api/system/role/forbidden
# 返回: HTTP 403 + {"error": "FORBIDDEN", "message": "权限不足"}
```

## 备份说明

- 原始数据已备份到 `data-backup` 目录
- 可以使用 `npm run restore:data` 命令恢复原始数据
- 备份包含优化前的完整数据结构

## 注意事项

1. **前端适配**：前端代码需要相应调整，不再从 `response.data` 获取数据，而是直接使用响应体
2. **错误处理**：错误处理改为基于 HTTP 状态码，错误信息格式统一为 `{error, message}`
3. **向后兼容**：如需恢复原格式，可使用 `npm run restore:data` 命令

## 优势

1. **简化响应结构**：减少不必要的包装层，响应更简洁
2. **标准化错误处理**：使用标准 HTTP 状态码，错误格式统一
3. **更好的 RESTful 设计**：符合 REST API 设计规范
4. **减少数据传输**：去除冗余字段，减少网络传输量
5. **提升开发体验**：前端处理更简单，调试更方便