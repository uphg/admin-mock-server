# 获取登录日志

- **描述**: 获取用户登录日志列表
- **URL**: `/api/monitor/logininfor/list`
- **请求类型**: `GET`

## 响应示例

```json
{
  "rows": [
    {
      "infoId": 1,
      "userName": "admin",
      "ipaddr": "127.0.0.1",
      "loginLocation": "Local",
      "browser": "Chrome 119.0.0.0",
      "os": "Windows 10",
      "status": "0",
      "msg": "Login successful",
      "loginTime": "2023-12-01 10:30:00"
    },
    {
      "infoId": 2,
      "userName": "editor",
      "ipaddr": "192.168.1.101",
      "loginLocation": "Local Network",
      "browser": "Firefox 120.0.0",
      "os": "macOS 14.0",
      "status": "0",
      "msg": "Login successful",
      "loginTime": "2023-12-01 09:15:00"
    },
    {
      "infoId": 3,
      "userName": "viewer",
      "ipaddr": "192.168.1.102",
      "loginLocation": "Local Network",
      "browser": "Safari 17.1",
      "os": "macOS 14.0",
      "status": "0",
      "msg": "Login successful",
      "loginTime": "2023-12-01 08:45:00"
    },
    {
      "infoId": 4,
      "userName": "guest",
      "ipaddr": "192.168.1.103",
      "loginLocation": "Local Network",
      "browser": "Edge 119.0.0.0",
      "os": "Windows 11",
      "status": "1",
      "msg": "Account is disabled",
      "loginTime": "2023-12-01 08:20:00"
    },
    {
      "infoId": 5,
      "userName": "unknown",
      "ipaddr": "192.168.1.104",
      "loginLocation": "Local Network",
      "browser": "Chrome 119.0.0.0",
      "os": "Linux Ubuntu 22.04",
      "status": "1",
      "msg": "Invalid username or password",
      "loginTime": "2023-12-01 07:55:00"
    },
    {
      "infoId": 6,
      "userName": "admin",
      "ipaddr": "192.168.1.100",
      "loginLocation": "Local Network",
      "browser": "Chrome 119.0.0.0",
      "os": "Windows 10",
      "status": "0",
      "msg": "Login successful",
      "loginTime": "2023-12-01 07:30:00"
    },
    {
      "infoId": 7,
      "userName": "manager",
      "ipaddr": "192.168.1.105",
      "loginLocation": "Local Network",
      "browser": "Firefox 120.0.0",
      "os": "Windows 11",
      "status": "0",
      "msg": "Login successful",
      "loginTime": "2023-12-01 06:45:00"
    }
  ],
  "total": 7,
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
