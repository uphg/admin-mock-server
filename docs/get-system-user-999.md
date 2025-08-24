# 用户不存在示例

- **描述**: 用户不存在错误示例
- **URL**: `/api/system/user/999`
- **请求类型**: `GET`
- **状态码**: `404`

## 响应示例

```json
{
  "error": "USER_NOT_FOUND",
  "message": "用户不存在"
}
```

## 响应头

- **Content-Type**: application/json
- **X-API-Version**: v1
- **X-Response-Time**: {{responseTime}}ms
