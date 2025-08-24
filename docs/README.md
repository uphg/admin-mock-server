# API 接口文档

本文档由 Mock Server 自动生成，包含所有可用的 API 接口信息。

## 服务器信息

- **端口**: 3002
- **基础路径**: /api
- **CORS**: 启用
- **全局延迟**: 0ms

## 接口列表

- **POST /api/auth/login** - 用户登录接口 ([详细文档](post-auth-login.md))
- **POST /api/auth/login-error** - 登录失败错误示例 ([详细文档](post-auth-login-error.md))
- **POST /api/auth/refresh** - 刷新访问令牌 ([详细文档](post-auth-refresh.md))
- **GET /api/auth/unauthorized** - 未授权访问错误示例 ([详细文档](get-auth-unauthorized.md))
- **GET /api/system/user/list** - 获取系统用户列表 ([详细文档](get-system-user-list.md))
- **GET /api/system/user/:id** - 根据ID获取用户详情 ([详细文档](get-system-user-id.md))
- **GET /api/system/user/999** - 用户不存在错误示例 ([详细文档](get-system-user-999.md))
- **POST /api/system/user** - 创建新用户 ([详细文档](post-system-user.md))
- **POST /api/system/user/validation-error** - 参数验证错误示例 ([详细文档](post-system-user-validation-error.md))
- **GET /api/system/role/list** - 获取系统角色列表 ([详细文档](get-system-role-list.md))
- **GET /api/system/role/:id** - 根据ID获取角色详情 ([详细文档](get-system-role-id.md))
- **DELETE /api/system/role/forbidden** - 权限不足错误示例 ([详细文档](delete-system-role-forbidden.md))
- **GET /api/system/menu/tree** - 获取系统菜单树结构 ([详细文档](get-system-menu-tree.md))
- **GET /api/system/dict/data/:type** - 根据类型获取字典数据 ([详细文档](get-system-dict-data-type.md))
- **GET /api/system/dict/type/list** - 获取字典类型列表 ([详细文档](get-system-dict-type-list.md))
- **GET /api/monitor/operlog/list** - 获取系统操作日志列表 ([详细文档](get-monitor-operlog-list.md))
- **GET /api/monitor/logininfor/list** - 获取用户登录日志列表 ([详细文档](get-monitor-logininfor-list.md))
- **GET /api/products** - 获取产品列表 ([详细文档](get-products.md))
- **GET /api/products/:id** - 根据ID获取产品详情 ([详细文档](get-products-id.md))
- **GET /api/users** - 获取用户列表（简单版本） ([详细文档](get-users.md))
- **GET /api/health** - 服务健康检查 ([详细文档](get-health.md))
- **GET /api/error/server** - 服务器内部错误示例 ([详细文档](get-error-server.md))

## 通用说明

- 所有接口返回的数据格式为 JSON

- 请求头需要包含 Content-Type: application/json

- 参数中的模板变量会根据实际请求动态替换
