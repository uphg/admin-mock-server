# 服务器错误示例

- **描述**: 服务器内部错误示例
- **URL**: `/api/error/server`
- **请求类型**: `GET`
- **状态码**: `500`

## 响应示例

```json
{
  "error": "INTERNAL_SERVER_ERROR",
  "message": "服务器内部错误"
}
```

## 响应头

- **Content-Type**: application/json
- **X-API-Version**: v1
- **X-Response-Time**: {{responseTime}}ms
