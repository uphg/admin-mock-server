# 获取用户列表

- **描述**: 获取系统用户列表
- **URL**: `/api/system/user/list`
- **请求类型**: `GET`

## 响应示例

```json
{
  "rows": [
    {
      "userId": 1,
      "username": "admin",
      "nickname": "Super Administrator",
      "email": "admin@example.com",
      "phonenumber": "13800138000",
      "status": "0",
      "createTime": "2023-10-01 12:00:00",
      "roleIds": [
        1
      ],
      "roles": [
        {
          "roleId": 1,
          "roleName": "Super Administrator"
        }
      ]
    },
    {
      "userId": 2,
      "username": "editor",
      "nickname": "Content Editor",
      "email": "editor@example.com",
      "phonenumber": "13800138001",
      "status": "0",
      "createTime": "2023-10-02 10:30:00",
      "roleIds": [
        2
      ],
      "roles": [
        {
          "roleId": 2,
          "roleName": "Editor"
        }
      ]
    },
    {
      "userId": 3,
      "username": "viewer",
      "nickname": "Content Viewer",
      "email": "viewer@example.com",
      "phonenumber": "13800138002",
      "status": "0",
      "createTime": "2023-10-03 14:15:00",
      "roleIds": [
        3
      ],
      "roles": [
        {
          "roleId": 3,
          "roleName": "Viewer"
        }
      ]
    },
    {
      "userId": 4,
      "username": "manager",
      "nickname": "Department Manager",
      "email": "manager@example.com",
      "phonenumber": "13800138003",
      "status": "0",
      "createTime": "2023-10-04 09:20:00",
      "roleIds": [
        2,
        4
      ],
      "roles": [
        {
          "roleId": 2,
          "roleName": "Editor"
        },
        {
          "roleId": 4,
          "roleName": "Manager"
        }
      ]
    },
    {
      "userId": 5,
      "username": "guest",
      "nickname": "Guest User",
      "email": "guest@example.com",
      "phonenumber": "13800138004",
      "status": "1",
      "createTime": "2023-10-05 16:45:00",
      "roleIds": [
        3
      ],
      "roles": [
        {
          "roleId": 3,
          "roleName": "Viewer"
        }
      ]
    }
  ],
  "total": 5,
  "pageNum": 1,
  "pageSize": 10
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
