# 刷新Token

- **描述**: 刷新访问令牌
- **URL**: `/api/auth/refresh`
- **请求类型**: `POST`

## 响应示例

```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwibmFtZSI6ImFkbWluIiwiaWF0IjoxNjk4NzQ4ODAwLCJleHAiOjE2OTg3NTYwMDB9.new_mock_token_signature",
  "token_type": "Bearer",
  "expires_in": 7200,
  "user_info": {
    "user_id": 1,
    "username": "admin",
    "nickname": "Super Administrator",
    "email": "admin@example.com",
    "phonenumber": "13800138000",
    "avatar": "https://avatars.githubusercontent.com/u/1?v=4",
    "status": "0",
    "createTime": "2023-10-01 12:00:00"
  }
}
```

## 响应头

- **Content-Type**: application/json
- **X-API-Version**: v1
- **X-Response-Time**: {{responseTime}}ms

## 错误响应

当请求出现错误时，服务器将返回相应的错误信息：

```json
{
  "error": "Error Type",
  "message": "错误描述信息"
}
```
