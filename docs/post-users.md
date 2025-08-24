# /users

- **描述**: 创建用户
- **URL**: `/api/v1/users`
- **请求类型**: `POST`
- **状态码**: `201`

## 请求体参数

| 参数名   | 类型     | 必填 | 说明          |
| ----- | ------ | -- | ----------- |
| id    | string | 否  | 请求体参数 id    |
| name  | string | 否  | 请求体参数 name  |
| email | string | 否  | 请求体参数 email |

## 请求示例

```json
{
  "id": 1,
  "name": "示例名称",
  "email": "example@example.com"
}
```

## 响应示例

```json
{
  "id": "456",
  "name": "张三",
  "email": "zhangsan@example.com",
  "created": true,
  "timestamp": "2024-01-01T00:00:00Z"
}
```

## 错误响应

当请求出现错误时，服务器将返回相应的错误信息：

```json
{
  "error": "Error Type",
  "message": "错误描述信息"
}
```
