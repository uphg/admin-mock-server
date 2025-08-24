# 获取用户详情

- **描述**: 根据ID获取用户详情
- **URL**: `/api/system/user/:userId`
- **请求类型**: `GET`

## 路径参数

| 参数名    | 类型     | 必填 | 说明          |
| ------ | ------ | -- | ----------- |
| userId | string | 是  | 路径参数 userId |

## 响应示例

```json
{
  "code": 200,
  "msg": "Success",
  "data": {
    "userId": 1,
    "username": "admin",
    "nickname": "Super Administrator",
    "email": "admin@example.com",
    "phonenumber": "13800138000",
    "avatar": "https://avatars.githubusercontent.com/u/1?v=4",
    "status": "0",
    "createTime": "2023-10-01 12:00:00",
    "updateTime": "2023-12-01 10:30:00",
    "remark": "System administrator with full access",
    "roleIds": [
      1
    ],
    "roles": [
      {
        "roleId": 1,
        "roleName": "Super Administrator",
        "roleKey": "admin",
        "status": "0"
      }
    ],
    "deptId": 100,
    "dept": {
      "deptId": 100,
      "deptName": "Technology Department",
      "parentId": 0,
      "orderNum": 1,
      "leader": "admin",
      "phone": "13800138000",
      "email": "tech@example.com",
      "status": "0"
    }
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
