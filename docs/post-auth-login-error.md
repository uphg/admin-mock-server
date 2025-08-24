# 登录失败示例

- **描述**: 登录失败错误示例
- **URL**: `/api/auth/login-error`
- **请求类型**: `POST`
- **状态码**: `401`

## 响应示例

```json
{
  "error": "LOGIN_FAILED",
  "message": "用户名或密码错误"
}
```

## 响应头

- **Content-Type**: application/json
- **X-API-Version**: v1
- **X-Response-Time**: {{responseTime}}ms
