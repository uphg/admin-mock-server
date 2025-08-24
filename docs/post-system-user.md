# 创建用户

- **描述**: 创建新用户
- **URL**: `/api/system/user`
- **请求类型**: `POST`
- **状态码**: `201`

## 请求体参数

| 参数名      | 类型     | 必填 | 说明             |
| -------- | ------ | -- | -------------- |
| username | string | 否  | 请求体参数 username |
| nickname | string | 否  | 请求体参数 nickname |
| email    | string | 否  | 请求体参数 email    |

## 请求示例

```json
{
  "username": "示例名称",
  "nickname": "示例名称",
  "email": "example@example.com"
}
```

## 响应示例

```json
{
  "userId": 123,
  "username": "示例值",
  "nickname": "示例值",
  "email": "zhangsan@example.com",
  "status": "0",
  "createTime": "2024-01-20 10:30:00"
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
