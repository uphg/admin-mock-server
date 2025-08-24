# 权限不足示例

- **描述**: 权限不足错误示例
- **URL**: `/api/system/role/forbidden`
- **请求类型**: `DELETE`
- **状态码**: `403`

## 响应示例

```json
{
  "error": "FORBIDDEN",
  "message": "权限不足"
}
```

## 响应头

- **Content-Type**: application/json
- **X-API-Version**: v1
- **X-Response-Time**: {{responseTime}}ms
