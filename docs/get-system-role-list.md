# 获取角色列表

- **描述**: 获取系统角色列表
- **URL**: `/api/system/role/list`
- **请求类型**: `GET`

## 响应示例

```json
{
  "rows": [
    {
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
      "deptCheckStrictly": true
    },
    {
      "roleId": 2,
      "roleName": "Editor",
      "roleKey": "editor",
      "roleSort": 2,
      "status": "0",
      "delFlag": "0",
      "createTime": "2023-10-02 10:30:00",
      "updateTime": "2023-11-15 14:20:00",
      "remark": "Content editor with limited system access",
      "dataScope": "2",
      "menuCheckStrictly": true,
      "deptCheckStrictly": true
    },
    {
      "roleId": 3,
      "roleName": "Viewer",
      "roleKey": "viewer",
      "roleSort": 3,
      "status": "0",
      "delFlag": "0",
      "createTime": "2023-10-03 14:15:00",
      "updateTime": "2023-11-20 09:45:00",
      "remark": "Read-only access to system content",
      "dataScope": "5",
      "menuCheckStrictly": true,
      "deptCheckStrictly": true
    },
    {
      "roleId": 4,
      "roleName": "Manager",
      "roleKey": "manager",
      "roleSort": 4,
      "status": "0",
      "delFlag": "0",
      "createTime": "2023-10-04 09:20:00",
      "updateTime": "2023-11-25 16:10:00",
      "remark": "Department manager with departmental data access",
      "dataScope": "3",
      "menuCheckStrictly": true,
      "deptCheckStrictly": true
    }
  ],
  "total": 4,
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
