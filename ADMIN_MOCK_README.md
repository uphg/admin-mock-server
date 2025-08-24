# Admin Mock Server

This project provides mock data for a backend management system based on the API documentation in `admin-interface-docs-en.md`.

## Quick Start

### Using the Admin Configuration

To start the mock server with admin interface data:

```bash
# Install dependencies
pnpm install

# Start with admin configuration
node src/index.js admin-mock.config.json
```

The server will start on `http://localhost:3001` with the `/api` base URL.

### Available Endpoints

#### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh access token
- `DELETE /api/auth/logout` - User logout

#### User Management
- `GET /api/system/user/list` - Get user list (paginated)
- `GET /api/system/user/:userId` - Get user details
- `POST /api/system/user` - Create new user
- `PUT /api/system/user` - Update user
- `DELETE /api/system/user/:userIds` - Delete user(s)

#### Menu Management
- `GET /api/system/menu/treelist` - Get menu tree structure
- `POST /api/system/menu` - Create menu
- `PUT /api/system/menu` - Update menu
- `DELETE /api/system/menu/:menuId` - Delete menu

#### Role Management
- `GET /api/system/role/list` - Get role list (paginated)
- `GET /api/system/role/:roleId` - Get role details
- `POST /api/system/role` - Create role
- `PUT /api/system/role` - Update role
- `DELETE /api/system/role/:roleIds` - Delete role(s)

#### Dictionary Management
- `GET /api/system/dict/type/list` - Get dictionary type list
- `GET /api/system/dict/data/type/:dictType` - Get dictionary data by type
- `POST /api/system/dict/data` - Create dictionary data
- `PUT /api/system/dict/type` - Update dictionary type

#### System Monitoring
- `GET /api/monitor/operlog/list` - Get operation logs
- `GET /api/monitor/logininfor/list` - Get login logs

## Sample Login

Use the following credentials to test the login endpoint:

```json
{
  \"username\": \"admin\",
  \"password\": \"admin123\"
}
```

The login will return a mock JWT token and user information.

## Response Format

All API responses follow this unified format:

```json
{
  \"code\": 200,
  \"msg\": \"Success\",
  \"data\": { ... }
}
```

## Mock Data Structure

The mock data is organized in the following structure:

```
data/
├── auth/
│   ├── login.json          # Login response data
│   └── refresh.json        # Token refresh response
├── system/
│   ├── user-list.json      # User list with pagination
│   ├── user-detail.json    # User detail information
│   ├── menu-tree.json      # Menu tree structure
│   ├── role-list.json      # Role list with pagination
│   ├── role-detail.json    # Role detail with permissions
│   ├── dict-type-list.json # Dictionary type list
│   └── dict-data.json      # Dictionary data entries
└── monitor/
    ├── operlog-list.json   # Operation log entries
    └── logininfor-list.json # Login log entries
```

## Features

- **Complete Admin API Coverage**: Implements all endpoints from the API documentation
- **Realistic Mock Data**: Includes sample users, roles, menus, and logs
- **Proper Response Format**: Follows the unified response structure
- **Authentication Flow**: Mock JWT tokens and user sessions
- **Pagination Support**: List endpoints include pagination metadata
- **Error Scenarios**: Includes examples of both success and error responses

## Customization

You can modify the mock data by editing the JSON files in the `data/` directory. The server will automatically reload when files change (if using `--watch` mode).

To add new endpoints, update the `admin-mock.config.json` file and add corresponding data files as needed.

## Development

```bash
# Start with file watching for development
pnpm run dev admin-mock.config.json

# Generate API documentation
pnpm run docs:generate
```

This mock server is perfect for frontend development and testing of admin interfaces without requiring a real backend server.