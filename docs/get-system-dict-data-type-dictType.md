# 根据类型获取字典数据

- **描述**: 根据字典类型获取字典数据
- **URL**: `/api/system/dict/data/type/:dictType`
- **请求类型**: `GET`

## 路径参数

| 参数名      | 类型     | 必填 | 说明            |
| -------- | ------ | -- | ------------- |
| dictType | string | 是  | 路径参数 dictType |

## 响应示例

```json
{
  "code": 200,
  "msg": "Success",
  "data": [
    {
      "dictCode": 10,
      "dictSort": 1,
      "dictLabel": "Male",
      "dictValue": "1",
      "dictType": "sys_user_sex",
      "cssClass": "",
      "listClass": "primary",
      "isDefault": "Y",
      "status": "0",
      "createTime": "2023-10-01 12:00:00",
      "updateTime": "2023-11-01 10:30:00",
      "remark": "Male gender"
    },
    {
      "dictCode": 11,
      "dictSort": 2,
      "dictLabel": "Female",
      "dictValue": "2",
      "dictType": "sys_user_sex",
      "cssClass": "",
      "listClass": "danger",
      "isDefault": "N",
      "status": "0",
      "createTime": "2023-10-01 12:01:00",
      "updateTime": "2023-11-01 10:31:00",
      "remark": "Female gender"
    },
    {
      "dictCode": 12,
      "dictSort": 3,
      "dictLabel": "Unknown",
      "dictValue": "0",
      "dictType": "sys_user_sex",
      "cssClass": "",
      "listClass": "info",
      "isDefault": "N",
      "status": "0",
      "createTime": "2023-10-01 12:02:00",
      "updateTime": "2023-11-01 10:32:00",
      "remark": "Unknown gender"
    }
  ]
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
