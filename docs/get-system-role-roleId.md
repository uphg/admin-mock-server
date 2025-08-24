# 获取角色详情

- **描述**: 获取角色详情
- **URL**: `/api/system/role/:roleId`
- **请求类型**: `GET`

## 路径参数

| 参数名    | 类型     | 必填 | 说明          |
| ------ | ------ | -- | ----------- |
| roleId | string | 是  | 路径参数 roleId |

## 响应示例

```json
{
  "code": 200,
  "msg": "Success",
  "data": {
    "roleId": 1,
    "roleName": "Super Administrator",
    "roleKey": "admin",
    "roleSort": 1,
    "status": "0",
    "delFlag": "0",
    "createTime": "2023-10-01 12:00:00",
    "updateTime": "2023-12-01 10:30:00",
    "remark": "Super administrator with full system access",
    "dataScope": "1",
    "menuCheckStrictly": true,
    "deptCheckStrictly": true,
    "menuIds": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12,
      13,
      14,
      15,
      16,
      17,
      100,
      101,
      102
    ],
    "deptIds": [
      100,
      101,
      102,
      103,
      104,
      105
    ]
  }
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
