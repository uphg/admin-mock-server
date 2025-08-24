# /users/:id

- **描述**: 获取用户详情
- **URL**: `/api/v1/users/:id`
- **请求类型**: `GET`

## 路径参数

| 参数名 | 类型     | 必填 | 说明      |
| --- | ------ | -- | ------- |
| id  | string | 是  | 路径参数 id |

## 响应示例

```json
{
  "id": "123",
  "name": "用户123",
  "email": "user123@example.com",
  "profile": {
    "age": 25,
    "city": "北京"
  }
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
