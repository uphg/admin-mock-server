import { test, describe } from 'node:test';
import assert from 'node:assert';
import request from 'supertest';
import express from 'express';
import { loadConfig } from '../src/configLoader.js';
import { RouteGenerator } from '../src/routeGenerator.js';

// Test configuration for admin mock server

describe('Admin Mock Server', () => {
  let app;

  test('should load admin configuration', async () => {
    const config = await loadConfig('admin-mock.config.json');
    assert.strictEqual(config.port, 3001);
    assert.strictEqual(config.baseUrl, '/api');
    assert(Array.isArray(config.routes));
    assert(config.routes.length > 0);
  });

  test('should create express app with admin routes', async () => {
    const config = await loadConfig('admin-mock.config.json');
    app = express();
    app.use(express.json());
    
    const routeGenerator = new RouteGenerator(app);
    routeGenerator.generateRoutes(config);
    
    assert(app);
  });

  test('should handle login endpoint', async () => {
    const config = await loadConfig('admin-mock.config.json');
    app = express();
    app.use(express.json());
    
    const routeGenerator = new RouteGenerator(app);
    routeGenerator.generateRoutes(config);

    const response = await request(app)
      .post('/api/auth/login')
      .send({
        username: 'admin',
        password: 'admin123'
      });

    assert.strictEqual(response.status, 200);
    assert.strictEqual(response.body.code, 200);
    assert.strictEqual(response.body.msg, 'Success');
    assert(response.body.data.access_token);
    assert(response.body.data.user_info);
    assert.strictEqual(response.body.data.user_info.username, 'admin');
  });

  test('should handle user list endpoint', async () => {
    const config = await loadConfig('admin-mock.config.json');
    app = express();
    app.use(express.json());
    
    const routeGenerator = new RouteGenerator(app);
    routeGenerator.generateRoutes(config);

    const response = await request(app)
      .get('/api/system/user/list');

    assert.strictEqual(response.status, 200);
    assert.strictEqual(response.body.code, 200);
    assert.strictEqual(response.body.msg, 'Success');
    assert(response.body.data.rows);
    assert(Array.isArray(response.body.data.rows));
    assert(response.body.data.total);
    assert(response.body.data.pageNum);
    assert(response.body.data.pageSize);
  });

  test('should handle menu tree endpoint', async () => {
    const config = await loadConfig('admin-mock.config.json');
    app = express();
    app.use(express.json());
    
    const routeGenerator = new RouteGenerator(app);
    routeGenerator.generateRoutes(config);

    const response = await request(app)
      .get('/api/system/menu/treelist');

    assert.strictEqual(response.status, 200);
    assert.strictEqual(response.body.code, 200);
    assert.strictEqual(response.body.msg, 'Success');
    assert(Array.isArray(response.body.data));
    
    // Check tree structure
    const firstMenu = response.body.data[0];
    assert(firstMenu.menuId);
    assert(firstMenu.menuName);
    assert(Array.isArray(firstMenu.children));
  });

  test('should handle role list endpoint', async () => {
    const config = await loadConfig('admin-mock.config.json');
    app = express();
    app.use(express.json());
    
    const routeGenerator = new RouteGenerator(app);
    routeGenerator.generateRoutes(config);

    const response = await request(app)
      .get('/api/system/role/list');

    assert.strictEqual(response.status, 200);
    assert.strictEqual(response.body.code, 200);
    assert.strictEqual(response.body.msg, 'Success');
    assert(response.body.data.rows);
    assert(Array.isArray(response.body.data.rows));
    
    // Check role structure
    const firstRole = response.body.data.rows[0];
    assert(firstRole.roleId);
    assert(firstRole.roleName);
    assert(firstRole.roleKey);
  });

  test('should handle logout endpoint', async () => {
    const config = await loadConfig('admin-mock.config.json');
    app = express();
    app.use(express.json());
    
    const routeGenerator = new RouteGenerator(app);
    routeGenerator.generateRoutes(config);

    const response = await request(app)
      .delete('/api/auth/logout');

    assert.strictEqual(response.status, 200);
    assert.strictEqual(response.body.code, 200);
    assert.strictEqual(response.body.msg, 'Logout successful');
    assert.strictEqual(response.body.data, null);
  });
});