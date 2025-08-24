# 获取菜单树

- **描述**: 获取菜单树结构
- **URL**: `/api/system/menu/treelist`
- **请求类型**: `GET`

## 响应示例

```json
{
  "code": 200,
  "msg": "Success",
  "data": [
    {
      "menuId": 1,
      "menuName": "System Management",
      "parentId": 0,
      "orderNum": 1,
      "path": "/system",
      "component": "Layout",
      "perms": null,
      "icon": "system",
      "menuType": "M",
      "visible": "0",
      "status": "0",
      "children": [
        {
          "menuId": 2,
          "menuName": "User Management",
          "parentId": 1,
          "orderNum": 1,
          "path": "user",
          "component": "system/user/index",
          "perms": "system:user:list",
          "icon": "user",
          "menuType": "C",
          "visible": "0",
          "status": "0",
          "children": [
            {
              "menuId": 3,
              "menuName": "Add User",
              "parentId": 2,
              "orderNum": 1,
              "path": "",
              "component": "",
              "perms": "system:user:add",
              "icon": "",
              "menuType": "F",
              "visible": "0",
              "status": "0"
            },
            {
              "menuId": 4,
              "menuName": "Edit User",
              "parentId": 2,
              "orderNum": 2,
              "path": "",
              "component": "",
              "perms": "system:user:edit",
              "icon": "",
              "menuType": "F",
              "visible": "0",
              "status": "0"
            },
            {
              "menuId": 5,
              "menuName": "Delete User",
              "parentId": 2,
              "orderNum": 3,
              "path": "",
              "component": "",
              "perms": "system:user:delete",
              "icon": "",
              "menuType": "F",
              "visible": "0",
              "status": "0"
            }
          ]
        },
        {
          "menuId": 6,
          "menuName": "Role Management",
          "parentId": 1,
          "orderNum": 2,
          "path": "role",
          "component": "system/role/index",
          "perms": "system:role:list",
          "icon": "peoples",
          "menuType": "C",
          "visible": "0",
          "status": "0",
          "children": [
            {
              "menuId": 7,
              "menuName": "Add Role",
              "parentId": 6,
              "orderNum": 1,
              "path": "",
              "component": "",
              "perms": "system:role:add",
              "icon": "",
              "menuType": "F",
              "visible": "0",
              "status": "0"
            },
            {
              "menuId": 8,
              "menuName": "Edit Role",
              "parentId": 6,
              "orderNum": 2,
              "path": "",
              "component": "",
              "perms": "system:role:edit",
              "icon": "",
              "menuType": "F",
              "visible": "0",
              "status": "0"
            },
            {
              "menuId": 9,
              "menuName": "Delete Role",
              "parentId": 6,
              "orderNum": 3,
              "path": "",
              "component": "",
              "perms": "system:role:delete",
              "icon": "",
              "menuType": "F",
              "visible": "0",
              "status": "0"
            }
          ]
        },
        {
          "menuId": 10,
          "menuName": "Menu Management",
          "parentId": 1,
          "orderNum": 3,
          "path": "menu",
          "component": "system/menu/index",
          "perms": "system:menu:list",
          "icon": "tree-table",
          "menuType": "C",
          "visible": "0",
          "status": "0",
          "children": [
            {
              "menuId": 11,
              "menuName": "Add Menu",
              "parentId": 10,
              "orderNum": 1,
              "path": "",
              "component": "",
              "perms": "system:menu:add",
              "icon": "",
              "menuType": "F",
              "visible": "0",
              "status": "0"
            },
            {
              "menuId": 12,
              "menuName": "Edit Menu",
              "parentId": 10,
              "orderNum": 2,
              "path": "",
              "component": "",
              "perms": "system:menu:edit",
              "icon": "",
              "menuType": "F",
              "visible": "0",
              "status": "0"
            },
            {
              "menuId": 13,
              "menuName": "Delete Menu",
              "parentId": 10,
              "orderNum": 3,
              "path": "",
              "component": "",
              "perms": "system:menu:delete",
              "icon": "",
              "menuType": "F",
              "visible": "0",
              "status": "0"
            }
          ]
        },
        {
          "menuId": 14,
          "menuName": "Dictionary Management",
          "parentId": 1,
          "orderNum": 4,
          "path": "dict",
          "component": "system/dict/index",
          "perms": "system:dict:list",
          "icon": "dict",
          "menuType": "C",
          "visible": "0",
          "status": "0",
          "children": [
            {
              "menuId": 15,
              "menuName": "Add Dictionary",
              "parentId": 14,
              "orderNum": 1,
              "path": "",
              "component": "",
              "perms": "system:dict:add",
              "icon": "",
              "menuType": "F",
              "visible": "0",
              "status": "0"
            },
            {
              "menuId": 16,
              "menuName": "Edit Dictionary",
              "parentId": 14,
              "orderNum": 2,
              "path": "",
              "component": "",
              "perms": "system:dict:edit",
              "icon": "",
              "menuType": "F",
              "visible": "0",
              "status": "0"
            },
            {
              "menuId": 17,
              "menuName": "Delete Dictionary",
              "parentId": 14,
              "orderNum": 3,
              "path": "",
              "component": "",
              "perms": "system:dict:delete",
              "icon": "",
              "menuType": "F",
              "visible": "0",
              "status": "0"
            }
          ]
        }
      ]
    },
    {
      "menuId": 100,
      "menuName": "System Monitoring",
      "parentId": 0,
      "orderNum": 2,
      "path": "/monitor",
      "component": "Layout",
      "perms": null,
      "icon": "monitor",
      "menuType": "M",
      "visible": "0",
      "status": "0",
      "children": [
        {
          "menuId": 101,
          "menuName": "Operation Log",
          "parentId": 100,
          "orderNum": 1,
          "path": "operlog",
          "component": "monitor/operlog/index",
          "perms": "monitor:operlog:list",
          "icon": "form",
          "menuType": "C",
          "visible": "0",
          "status": "0"
        },
        {
          "menuId": 102,
          "menuName": "Login Log",
          "parentId": 100,
          "orderNum": 2,
          "path": "logininfor",
          "component": "monitor/logininfor/index",
          "perms": "monitor:logininfor:list",
          "icon": "logininfor",
          "menuType": "C",
          "visible": "0",
          "status": "0"
        }
      ]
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
