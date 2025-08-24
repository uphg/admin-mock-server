
# Backend Management System API Documentation

## Document Overview

This document defines the backend API specifications for the backend management system, aiming to provide front-end development with a clear and unified interaction protocol. All APIs should follow RESTful conventions and return a unified JSON response format.

### Unified Response Structure

All API responses must follow this format:

```json
{
  "code": 200,
  "msg": "Success",
  "data": { ... } // or other return data
}
```

**Common HTTP Status Code (code) Reference:**
- `200`: Success
- `401`: Unauthorized (Invalid or expired Token)
- `403`: Forbidden (No access permission)
- `500`: Internal Server Error

### Authentication & Request Headers

Except for the Login and Refresh Token endpoints, all other APIs must include the `Authorization` field in the request header for authentication.

Format:
```
Authorization: Bearer <access_token>
```

---

## 1. Authentication (Auth)

### 1.1 User Login

- **Description**: Authenticates user credentials. Returns an access token upon success.
- **HTTP Method**: POST
- **URL**: `/auth/login`
- **Headers**: `Content-Type: application/json`
- **Request Body**:

```json
{
  "username": "admin",
  "password": "admin123",
  "captcha": "abcd", // Optional, CAPTCHA code
  "uuid": "123e4567-e89b-12d3-a456-426655440000" // Optional, CAPTCHA UUID key
}
```

- **Success Response (200)**:

```json
{
  "code": 200,
  "msg": "Success",
  "data": {
    "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "token_type": "Bearer",
    "expires_in": 7200, // Expiration time (seconds)
    "user_info": {
      "user_id": 1,
      "username": "admin",
      "nickname": "Super Administrator"
      // ... other user info
    }
  }
}
```

- **Notes**: Upon successful login, a key such as `login_tokens:<token>` or `login_tokens:<user_id>` should be stored in the cache (e.g., Redis). The value should contain basic user information and permission lists.

### 1.2 Refresh Access Token

- **Description**: Uses a valid (but old) Token to obtain a new one, extending the session.
- **HTTP Method**: POST
- **URL**: `/auth/refresh`
- **Headers**: `Authorization: Bearer <old_access_token>`
- **Request Body**: None
- **Response Data**: Same as the login endpoint, returns a new `access_token`.

### 1.3 User Logout

- **Description**: Invalidates the current user's Token and clears related cache.
- **HTTP Method**: DELETE
- **URL**: `/auth/logout`
- **Headers**: `Authorization: Bearer <access_token>`
- **Success Response (200)**:

```json
{
  "code": 200,
  "msg": "Logout successful",
  "data": null
}
```

- **Notes**: The server must delete the corresponding `login_tokens:xxxxxx` key from the cache.

---

## 2. User Management

### 2.1 Get User List

- **Description**: Retrieves a paginated list of system users.
- **HTTP Method**: GET
- **URL**: `/system/user/list`
- **Query Parameters**:
  - `pageNum`: Page number (Default: 1)
  - `pageSize`: Items per page (Default: 10)
  - `username`: Username (fuzzy search)
  - `status`: User status (0 normal, 1 deactivated)
- **Success Response (200)**:

```json
{
  "code": 200,
  "msg": "Success",
  "data": {
    "rows": [
      {
        "userId": 1,
        "username": "admin",
        "nickname": "Super Administrator",
        "email": "admin@example.com",
        "phonenumber": "13800138000",
        "status": "0",
        "createTime": "2023-10-01 12:00:00",
        "roleIds": [1, 2],
        "roles": [{"roleId": 1, "roleName": "Super Administrator"}]
      }
    ],
    "total": 100,
    "pageNum": 1,
    "pageSize": 10
  }
}
```

### 2.2 Get User Details

- **Description**: Retrieves detailed information for a specific user by their ID.
- **HTTP Method**: GET
- **URL**: `/system/user/{userId}`
- **Response Data**: Returns a single user object with detailed info.

### 2.3 Create User

- **Description**: Creates a new user.
- **HTTP Method**: POST
- **URL**: `/system/user`
- **Headers**: `Content-Type: application/json`
- **Request Body**:

```json
{
  "username": "new_user",
  "password": "password123",
  "nickname": "New User",
  "email": "new@example.com",
  "phonenumber": "13900139000",
  "status": "0",
  "roleIds": [2]
}
```

### 2.4 Update User

- **Description**: Updates an existing user's information.
- **HTTP Method**: PUT
- **URL**: `/system/user`
- **Headers**: `Content-Type: application/json`
- **Request Body**: Same as create, must include `userId`.

### 2.5 Delete User

- **Description**: Deletes a user by ID (supports batch deletion).
- **HTTP Method**: DELETE
- **URL**: `/system/user/{userIds}`
- **Notes**: `userIds` can be a single ID or multiple comma-separated IDs (e.g., `1,2,3`).

---

## 3. Menu Management

### 3.1 Get Menu List (Tree Structure)

- **Description**: Fetches all system menus, returned in a tree structure for building the admin menu.
- **HTTP Method**: GET
- **URL**: `/system/menu/treelist`
- **Success Response (200)**:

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
      "menuType": "M", // M-Directory C-Menu F-Button
      "children": [
        {
          "menuId": 2,
          "menuName": "User Management",
          "parentId": 1,
          "path": "user",
          "component": "system/user/index",
          "perms": "system:user:list",
          "menuType": "C",
          "children": [
            {
              "menuId": 3,
              "menuName": "Add User",
              "parentId": 2,
              "perms": "system:user:add",
              "menuType": "F"
            }
          ]
        }
      ]
    }
  ]
}
```

### 3.2 Create/Update/Delete Menu

- **Interface Definition**: Standard CRUD interfaces similar to User Management.
- **URLs**:
  - Create: POST `/system/menu`
  - Update: PUT `/system/menu`
  - Delete: DELETE `/system/menu/{menuId}`
- **Request Body**: Contains menu properties (menuName, parentId, menuType, perms, path, component, icon, orderNum, etc.).

---

## 4. Role Management

### 4.1 Get Role List

- **Description**: Retrieves a paginated list of roles.
- **HTTP Method**: GET
- **URL**: `/system/role/list`
- **Query Parameters**: Similar to User Management (pageNum, pageSize, roleName, status...)
- **Response Data**: Paginated list format.

### 4.2 Get Role Details

- **Description**: Retrieves role information and its assigned menu IDs by role ID.
- **HTTP Method**: GET
- **URL**: `/system/role/{roleId}`
- **Success Response (200)**:

```json
{
  "code": 200,
  "msg": "Success",
  "data": {
    "roleId": 1,
    "roleName": "Super Administrator",
    "roleKey": "admin",
    "status": "0",
    "menuIds": [1, 2, 3, 100, 101], // All menu IDs assigned to this role (includes buttons)
    "dataScope": "1" // Data permission scope (1-All, 2-Custom, 3-Dept, 4-Dept & Sub, 5-Self)
  }
}
```

### 4.3 Create/Update/Delete Role

- **Interface Definition**: Standard CRUD interfaces.
- **URLs**:
  - Create: POST `/system/role`
  - Update: PUT `/system/role`
  - Delete: DELETE `/system/role/{roleIds}`
- **Request Body (Create/Update)**:
```json
{
  "roleId": 1, // Required for update
  "roleName": "Super Administrator",
  "roleKey": "admin",
  "status": "0",
  "menuIds": [1, 2, 3],
  "dataScope": "1"
}
```

---

## 5. Dictionary Management

### 5.1 Get Dictionary Type List

- **Description**: Retrieves a paginated list of dictionary types.
- **HTTP Method**: GET
- **URL**: `/system/dict/type/list`
- **Query Parameters**: (pageNum, pageSize, dictName, dictType, status...)
- **Response Data**: Paginated list.

### 5.2 Get Dictionary Data by Type

- **Description**: Retrieves all data items for a specific dictionary type (commonly used for front-end dropdowns).
- **HTTP Method**: GET
- **URL**: `/system/dict/data/type/{dictType}`
- **Success Response (200)**:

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
      "cssClass": "",
      "listClass": "success",
      "isDefault": "Y"
    },
    {
      "dictCode": 11,
      "dictSort": 2,
      "dictLabel": "Female",
      "dictValue": "2",
      "cssClass": "",
      "listClass": "danger",
      "isDefault": "N"
    }
  ]
}
```

### 5.3 CRUD for Dictionary Data & Types

- **Interfaces**: Standard CRUD interfaces are provided separately for Dictionary Types (Dict Type) and Dictionary Data (Dict Data).
- **URL Examples**:
  - Create Dict Data: POST `/system/dict/data`
  - Update Dict Type: PUT `/system/dict/type`

---

## 6. Log Management

### 6.1 Operation Log

- **Description**: Retrieves a paginated list of system operation logs.
- **HTTP Method**: GET
- **URL**: `/monitor/operlog/list`
- **Query Parameters**:
  - `pageNum`, `pageSize`
  - `operName`: Operator name
  - `businessType`: Business type (0=Other, 1=Create, 2=Update, 3=Delete...)
  - `status`: Operation status (0=Success, 1=Error)
  - `beginTime`, `endTime`: Operation time range
- **Response Data**: Paginated list containing operation details, IP, location, time cost, request parameters, error message, etc.

### 6.2 Login Log

- **Description**: Retrieves a paginated list of system login logs.
- **HTTP Method**: GET
- **URL**: `/monitor/logininfor/list`
- **Query Parameters**:
  - `pageNum`, `pageSize`
  - `username`: Username
  - `status`: Login status (0=Success, 1=Failure)
  - `beginTime`, `endTime`: Login time range
- **Response Data**: Paginated list containing login user, IP, location, browser, OS, status/message, etc.
