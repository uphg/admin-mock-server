# 创建字典数据

- **描述**: 创建字典数据
- **URL**: `/api/system/dict/data`
- **请求类型**: `POST`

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
