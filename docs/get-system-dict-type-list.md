# 获取字典类型列表

- **描述**: 获取字典类型列表
- **URL**: `/api/system/dict/type/list`
- **请求类型**: `GET`

## 响应示例

```json
{
  "rows": [
    {
      "dictId": 1,
      "dictName": "User Gender",
      "dictType": "sys_user_sex",
      "status": "0",
      "createTime": "2023-10-01 12:00:00",
      "updateTime": "2023-11-01 10:30:00",
      "remark": "User gender dictionary"
    },
    {
      "dictId": 2,
      "dictName": "Menu Status",
      "dictType": "sys_show_hide",
      "status": "0",
      "createTime": "2023-10-01 12:05:00",
      "updateTime": "2023-11-01 10:35:00",
      "remark": "Menu display status"
    },
    {
      "dictId": 3,
      "dictName": "System Status",
      "dictType": "sys_normal_disable",
      "status": "0",
      "createTime": "2023-10-01 12:10:00",
      "updateTime": "2023-11-01 10:40:00",
      "remark": "System normal/disabled status"
    },
    {
      "dictId": 4,
      "dictName": "Task Status",
      "dictType": "sys_job_status",
      "status": "0",
      "createTime": "2023-10-01 12:15:00",
      "updateTime": "2023-11-01 10:45:00",
      "remark": "Scheduled task status"
    },
    {
      "dictId": 5,
      "dictName": "System Yes/No",
      "dictType": "sys_yes_no",
      "status": "0",
      "createTime": "2023-10-01 12:20:00",
      "updateTime": "2023-11-01 10:50:00",
      "remark": "System yes/no options"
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
