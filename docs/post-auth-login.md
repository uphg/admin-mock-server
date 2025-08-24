# 用户登录

- **描述**: 用户登录接口
- **URL**: `/api/auth/login`
- **请求类型**: `POST`

## 响应示例

```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwibmFtZSI6ImFkbWluIiwiaWF0IjoxNjk4NzQ4ODAwLCJleHAiOjE2OTg3NTYwMDB9.mock_token_signature",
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
    "createTime": "2023-10-01 12:00:00",
    "roles": [
      {
        "roleId": 1,
        "roleName": "Super Administrator",
        "roleKey": "admin"
      }
    ],
    "permissions": [
      "system:user:list",
      "system:user:add",
      "system:user:edit",
      "system:user:delete",
      "system:role:list",
      "system:role:add",
      "system:role:edit",
      "system:role:delete",
      "system:menu:list",
      "system:menu:add",
      "system:menu:edit",
      "system:menu:delete",
      "system:dict:list",
      "system:dict:add",
      "system:dict:edit",
      "system:dict:delete",
      "monitor:operlog:list",
      "monitor:logininfor:list"
    ]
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
