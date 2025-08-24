# Migration from npm to pnpm

This project has been migrated to use pnpm as the package manager. This document explains the benefits and how to migrate.

## Why pnpm?

- **Faster**: pnpm is significantly faster than npm and yarn
- **Disk Efficient**: Uses hard links and symlinks to save disk space
- **Strict**: Better dependency resolution and prevents phantom dependencies
- **Monorepo Support**: Excellent support for monorepos and workspaces
- **Compatible**: Drop-in replacement for npm with the same API

## Quick Migration

### Automatic Migration (Recommended)

Run the migration script:

**Linux/macOS:**
```bash
./scripts/migrate-to-pnpm.sh
```

**Windows:**
```cmd
scripts\migrate-to-pnpm.bat
```

### Manual Migration

1. **Install pnpm globally:**
   ```bash
   npm install -g pnpm
   ```

2. **Remove existing dependencies:**
   ```bash
   rm -rf node_modules package-lock.json yarn.lock
   ```

3. **Install with pnpm:**
   ```bash
   pnpm install
   ```

## Command Mapping

| npm command | pnpm equivalent |
|-------------|-----------------|
| `npm install` | `pnpm install` |
| `npm install <pkg>` | `pnpm add <pkg>` |
| `npm install -D <pkg>` | `pnpm add -D <pkg>` |
| `npm install -g <pkg>` | `pnpm add -g <pkg>` |
| `npm uninstall <pkg>` | `pnpm remove <pkg>` |
| `npm run <script>` | `pnpm run <script>` or `pnpm <script>` |
| `npm start` | `pnpm start` |
| `npm test` | `pnpm test` |
| `npm run build` | `pnpm build` |
| `npx <command>` | `pnpm exec <command>` or `pnpm dlx <command>` |

## Project-Specific Commands

After migration, use these commands:

```bash
# Install dependencies
pnpm install

# Start the mock server
pnpm start

# Development mode with hot reload
pnpm run dev

# Start admin mock server
pnpm run admin

# Admin development mode
pnpm run admin:dev

# Run tests
pnpm test

# Watch tests
pnpm run test:watch

# Generate documentation
pnpm run docs:generate

# Watch documentation generation
pnpm run docs:generate:watch
```

## Configuration Files

The following files have been added/updated for pnpm:

- `.npmrc` - pnpm configuration
- `pnpm-workspace.yaml` - workspace configuration
- `package.json` - added `packageManager` and `engines` fields

## Benefits After Migration

1. **Faster installs**: Dependencies install much faster
2. **Disk space savings**: Shared dependencies across projects
3. **Better security**: Strict dependency resolution
4. **Improved CI/CD**: Faster builds in continuous integration
5. **Better monorepo support**: If you expand to multiple packages

## Troubleshooting

### Common Issues

1. **pnpm not found**
   ```bash
   npm install -g pnpm
   ```

2. **Permission issues on Linux/macOS**
   ```bash
   sudo npm install -g pnpm
   ```

3. **Clear pnpm cache if needed**
   ```bash
   pnpm store prune
   ```

4. **Reinstall dependencies**
   ```bash
   rm -rf node_modules pnpm-lock.yaml
   pnpm install
   ```

### IDE Configuration

**VS Code**: Install the "pnpm" extension for better integration

**WebStorm/IntelliJ**: Go to Settings → Languages & Frameworks → Node.js and NPM → Package manager and select "pnpm"

## Rollback (if needed)

If you need to rollback to npm:

```bash
# Remove pnpm files
rm -rf node_modules pnpm-lock.yaml .npmrc pnpm-workspace.yaml

# Install with npm
npm install
```

## Performance Comparison

Typical performance improvements after migration:

- **Install time**: 2-3x faster
- **Disk usage**: 30-50% less space
- **CI/CD builds**: 40-60% faster

## Additional Resources

- [pnpm Documentation](https://pnpm.io/)
- [pnpm CLI Reference](https://pnpm.io/cli/add)
- [Migrating from npm](https://pnpm.io/installation#using-npm)
- [pnpm Workspaces](https://pnpm.io/workspaces)