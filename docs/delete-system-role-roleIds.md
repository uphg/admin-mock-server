# 删除角色

- **描述**: 删除角色
- **URL**: `/api/system/role/:roleIds`
- **请求类型**: `DELETE`

## 路径参数

| 参数名     | 类型     | 必填 | 说明           |
| ------- | ------ | -- | ------------ |
| roleIds | string | 是  | 路径参数 roleIds |

## 响应示例

```json
{
  "code": 200,
  "msg": "Success",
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
