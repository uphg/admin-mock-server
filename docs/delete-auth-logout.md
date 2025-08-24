# 用户登出

- **描述**: 用户登出
- **URL**: `/api/auth/logout`
- **请求类型**: `DELETE`

## 响应示例

```json
{
  "code": 200,
  "msg": "Logout successful",
  "data": null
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
