# =============================================================================
# 前端项目配置模板
# =============================================================================
# 作用: 提供统一的前端项目配置，新项目可直接复制使用
# =============================================================================

## 文件说明

| 文件 | 作用 |
|------|------|
| `.editorconfig` | 跨编辑器代码风格统一配置 |
| `.nvmrc` | Node.js 版本锁定 |
| `.prettierrc.js` | Prettier 代码格式化配置 |
| `.prettierignore` | Prettier 忽略文件 |
| `.gitignore` | Git 忽略文件 |
| `eslint.config.js` | ESLint 代码质量检查配置 |
| `commitlint.config.js` | Git commit 信息规范配置 |
| `.vscode/settings.json` | VS Code 项目配置 |
| `.vscode/extensions.json` | VS Code 推荐插件 |
| `.husky/pre-commit` | Git 提交前检查 |
| `.husky/commit-msg` | Git 提交信息检查 |
| `package.json` | 项目依赖和脚本配置 |

## 使用方式

### 方式一：手动复制

```bash
# 复制所有配置文件到新项目
cp -r frontend-config-template/* your-new-project/
cp -r frontend-config-template/.husky your-new-project/
cp -r frontend-config-template/.vscode your-new-project/
```

### 方式二：选择性复制

根据项目需要，选择需要的配置文件复制。

## 初始化步骤

```bash
# 1. 进入新项目目录
cd your-new-project

# 2. 安装依赖
npm install

# 3. 初始化 Husky
npm run prepare

# 4. 开始开发
```

## VS Code 推荐插件

打开 VS Code 后会提示安装以下插件：

- **ESLint** - 代码质量检查
- **Prettier** - 代码格式化
- **EditorConfig** - 编辑器配置同步
- **Vue - Official** - Vue 语法支持
- **uni-helper** - uni-app 开发支持

## Commit 信息格式

```
<type>(<scope>): <subject>
```

| type | 说明 |
|------|------|
| feat | 新功能 |
| fix | 修复 Bug |
| docs | 文档更新 |
| style | 代码格式 |
| refactor | 代码重构 |
| perf | 性能优化 |
| test | 测试相关 |
| build | 构建相关 |
| ci | CI/CD 配置 |
| chore | 杂项 |
| revert | 回滚提交 |

## 常用命令

```bash
# 检查代码质量
npm run lint

# 自动修复代码问题
npm run lint:fix

# 格式化所有代码
npm run format

# 检查代码格式
npm run format:check
```
