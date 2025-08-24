# 获取操作日志

- **描述**: 获取系统操作日志列表
- **URL**: `/api/monitor/operlog/list`
- **请求类型**: `GET`

## 响应示例

```json
{
  "rows": [
    {
      "operId": 1,
      "title": "User Management",
      "businessType": 1,
      "method": "com.example.system.controller.SysUserController.add()",
      "requestMethod": "POST",
      "operatorType": 1,
      "operName": "admin",
      "deptName": "Technology Department",
      "operUrl": "/system/user",
      "operIp": "127.0.0.1",
      "operLocation": "Local",
      "operParam": "{\"username\":\"testuser\",\"nickname\":\"Test User\",\"email\":\"test@example.com\"}",
      "jsonResult": "{\"code\":200,\"msg\":\"Success\"}",
      "status": 0,
      "errorMsg": "",
      "operTime": "2023-12-01 10:30:00",
      "costTime": 125
    },
    {
      "operId": 2,
      "title": "Role Management",
      "businessType": 2,
      "method": "com.example.system.controller.SysRoleController.edit()",
      "requestMethod": "PUT",
      "operatorType": 1,
      "operName": "admin",
      "deptName": "Technology Department",
      "operUrl": "/system/role",
      "operIp": "192.168.1.100",
      "operLocation": "Local Network",
      "operParam": "{\"roleId\":2,\"roleName\":\"Editor\",\"status\":\"0\"}",
      "jsonResult": "{\"code\":200,\"msg\":\"Success\"}",
      "status": 0,
      "errorMsg": "",
      "operTime": "2023-12-01 09:15:00",
      "costTime": 89
    },
    {
      "operId": 3,
      "title": "Menu Management",
      "businessType": 3,
      "method": "com.example.system.controller.SysMenuController.remove()",
      "requestMethod": "DELETE",
      "operatorType": 1,
      "operName": "admin",
      "deptName": "Technology Department",
      "operUrl": "/system/menu/15",
      "operIp": "192.168.1.100",
      "operLocation": "Local Network",
      "operParam": "{\"menuId\":15}",
      "jsonResult": "{\"code\":200,\"msg\":\"Success\"}",
      "status": 0,
      "errorMsg": "",
      "operTime": "2023-12-01 08:45:00",
      "costTime": 67
    },
    {
      "operId": 4,
      "title": "Dictionary Management",
      "businessType": 1,
      "method": "com.example.system.controller.SysDictDataController.add()",
      "requestMethod": "POST",
      "operatorType": 1,
      "operName": "editor",
      "deptName": "Content Department",
      "operUrl": "/system/dict/data",
      "operIp": "192.168.1.101",
      "operLocation": "Local Network",
      "operParam": "{\"dictLabel\":\"Test\",\"dictValue\":\"test\",\"dictType\":\"sys_test\"}",
      "jsonResult": "{\"code\":500,\"msg\":\"Internal Server Error\"}",
      "status": 1,
      "errorMsg": "Dictionary type does not exist",
      "operTime": "2023-12-01 07:20:00",
      "costTime": 234
    },
    {
      "operId": 5,
      "title": "User Management",
      "businessType": 0,
      "method": "com.example.system.controller.SysUserController.list()",
      "requestMethod": "GET",
      "operatorType": 1,
      "operName": "viewer",
      "deptName": "Content Department",
      "operUrl": "/system/user/list",
      "operIp": "192.168.1.102",
      "operLocation": "Local Network",
      "operParam": "{\"pageNum\":1,\"pageSize\":10}",
      "jsonResult": "{\"code\":200,\"msg\":\"Success\"}",
      "status": 0,
      "errorMsg": "",
      "operTime": "2023-12-01 06:55:00",
      "costTime": 45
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
