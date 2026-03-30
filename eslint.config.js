/**
 * =============================================================================
 * ESLint 配置文件 (Flat Config - ESLint 9.x+)
 * =============================================================================
 * 官方文档: https://eslint.org/docs/latest/use/configure/configuration-files-new
 * 作用: JavaScript/TypeScript/Vue 代码质量检查和风格约束
 * 使用方式: 运行 npx eslint <文件路径> 进行检查
 *
 * 框架支持:
 *   - JavaScript/TypeScript: 基础支持
 *   - Vue 3: 需要安装 eslint-plugin-vue
 *   - uni-app: 使用 Vue 规则，小程序特有 API 需要配置全局变量
 * =============================================================================
 */

// 导入 ESLint 核心模块
import js from '@eslint/js';
import importPlugin from 'eslint-plugin-import';
// Vue 插件 - 需要安装: npm install --save-dev eslint-plugin-vue
// import vuePlugin from 'eslint-plugin-vue';

export default [
  // ---------------------------------------------------------------------------
  // 全局忽略配置
  // ---------------------------------------------------------------------------
  // 这些目录/文件不会被 ESLint 检查，以提高性能并避免检查第三方代码
  {
    ignores: [
      // 依赖目录
      'node_modules/**',
      // 构建输出目录
      'dist/**',
      'build/**',
      'out/**',
      // uni-app 编译输出目录
      'unpackage/**',
      // 缓存目录
      '.cache/**',
      '.temp/**',
      // 配置文件
      'coverage/**',
      // 压缩文件（已经是处理过的，无需检查）
      '**/*.min.js',
      '**/*.min.css',
      // 锁文件
      'package-lock.json',
      'yarn.lock',
      'pnpm-lock.yaml',
      // 自动生成的文件
      '**/*.d.ts',
    ],
  },

  // ---------------------------------------------------------------------------
  // 基础推荐配置
  // ---------------------------------------------------------------------------
  // 使用 ESLint 官方推荐规则集，包含常见的最佳实践
  js.configs.recommended,

  // ---------------------------------------------------------------------------
  // Import 插件推荐配置
  // ---------------------------------------------------------------------------
  // 提供模块导入相关的检查规则
  ...importPlugin.flatConfigs.recommended,

  // ---------------------------------------------------------------------------
  // Vue 配置 (需要安装 eslint-plugin-vue 后取消注释)
  // ---------------------------------------------------------------------------
  // Vue 3 推荐配置
  // ...vuePlugin.configs['flat/recommended'],

  // ---------------------------------------------------------------------------
  // 全局配置 - 适用于所有 JS/TS/Vue 文件
  // ---------------------------------------------------------------------------
  {
    // 文件匹配模式: 匹配所有 .js、.jsx、.ts、.tsx、.vue 文件
    files: ['**/*.{js,jsx,ts,tsx,vue}'],

    // 语言环境配置
    languageOptions: {
      // ECMAScript 版本: 使用最新版本，支持现代语法
      ecmaVersion: 'latest',
      // 模块类型: 使用 ES Modules
      sourceType: 'module',
      // 全局变量配置
      globals: {
        // 浏览器环境全局变量 (window, document, console 等)
        ...js.configs.recommended.languageOptions.globals.browser,
        // Node.js 环境全局变量 (process, __dirname 等)
        ...js.configs.recommended.languageOptions.globals.node,
        // ES2021 新增全局变量 (Promise, Symbol 等)
        ...js.configs.recommended.languageOptions.globals.es2021,

        // -------------------------------------------------------------------------
        // uni-app 全局变量
        // -------------------------------------------------------------------------
        // uni-app 框架提供的全局 API，以 uni 开头
        // 文档: https://uniapp.dcloud.net.cn/api/
        uni: 'readonly',          // uni-app 主入口对象
        getCurrentPages: 'readonly', // 获取当前页面栈
        getApp: 'readonly',       // 获取应用实例

        // -------------------------------------------------------------------------
        // 微信小程序全局变量 (如果使用原生小程序)
        // -------------------------------------------------------------------------
        wx: 'readonly',           // 微信小程序主入口对象
        App: 'readonly',          // App 构造器
        Page: 'readonly',         // Page 构造器
        Component: 'readonly',    // Component 构造器
        Behavior: 'readonly',     // Behavior 构造器
        getApp: 'readonly',       // 获取应用实例
        getCurrentPages: 'readonly', // 获取当前页面栈
      },
    },

    // ---------------------------------------------------------------------------
    // 自定义规则配置
    // ---------------------------------------------------------------------------
    // 规则严重程度: "off" | "warn" | "error"
    rules: {
      // ==================== 代码质量规则 ====================
      // 禁止使用 console
      // 原因: 生产环境应使用专业的日志系统
      // 建议: 开发时可使用，提交前需清理或使用 warn 级别
      'no-console': 'warn',

      // 禁止使用 debugger
      // 原因: debugger 语句会阻断代码执行，不应出现在生产代码中
      'no-debugger': 'warn',

      // 禁止未使用的变量
      // 原因: 未使用的变量增加代码复杂度，可能是遗留代码或错误
      // 例外: 以下划线开头的参数（如 _unused）会被忽略，用于表示故意不使用的参数
      'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],

      // 禁止使用 var
      // 原因: let 和 const 有块级作用域，var 有函数作用域，容易造成变量提升问题
      'no-var': 'error',

      // 优先使用 const
      // 原因: 不会被重新赋值的变量应使用 const，提高代码可读性
      'prefer-const': 'error',

      // 优先使用箭头函数
      // 原因: 箭头函数更简洁，且没有自己的 this 绑定
      'prefer-arrow-callback': 'error',

      // 强制使用严格相等 (=== 和 !==)
      // 原因: == 会进行类型转换，可能导致意外结果
      // 示例: '1' == 1 为 true，'1' === 1 为 false
      'eqeqeq': ['error', 'always'],

      // 强制所有控制语句使用花括号
      // 原因: 避免因添加语句导致的逻辑错误
      // 错误示例: if (x) doSomething(); else doOther(); 添加语句时容易出错
      'curly': ['error', 'all'],

      // ==================== 代码风格规则 ====================
      // 花括号风格: 同一行
      // 原因: K&R 风格，节省行数且可读性好
      'brace-style': ['error', '1tbs'],

      // 缩进: 2 空格
      // 原因: 与项目整体风格保持一致
      'indent': ['error', 2, { SwitchCase: 1 }],

      // 引号: 单引号
      // 原因: 前端项目常用，JSON 除外
      'quotes': ['error', 'single', { avoidEscape: true }],

      // 分号: 必须使用
      // 原因: 避免ASI(自动分号插入)导致的潜在问题
      'semi': ['error', 'always'],

      // 尾随逗号: 多行时必须使用
      // 原因: Git diff 更清晰，添加/删除元素时只修改一行
      'comma-dangle': ['error', 'always-multiline'],

      // 对象花括号内部空格
      // 示例: { name: 'John' } 而非 {name: 'John'}
      'object-curly-spacing': ['error', 'always'],

      // 数组方括号内部无空格
      // 示例: [1, 2, 3] 而非 [ 1, 2, 3 ]
      'array-bracket-spacing': ['error', 'never'],

      // 函数名前的空格
      // 匿名函数: function () 有空格
      // 命名函数: function name() 无空格
      // 异步箭头函数: async () => 有空格
      'space-before-function-paren': ['error', {
        anonymous: 'always',
        named: 'never',
        asyncArrow: 'always',
      }],

      // 关键字前后空格
      // 示例: if (x) 而非 if(x)
      'keyword-spacing': ['error', { before: true, after: true }],

      // 操作符周围空格
      // 示例: a + b 而非 a+b
      'space-infix-ops': 'error',

      // 文件末尾换行符
      // 原因: POSIX 标准
      'eol-last': ['error', 'always'],

      // 空行数量限制
      // 原因: 过多空行降低代码可读性
      'no-multiple-empty-lines': ['error', { max: 1, maxEOF: 0 }],

      // 禁止行尾空白
      'no-trailing-spaces': 'error',

      // ==================== Import 规则 ====================
      // 导入排序
      // 顺序: 内置模块 -> 外部模块 -> 内部模块 -> 父级模块 -> 同级模块 -> 索引文件
      'import/order': ['error', {
        groups: [
          'builtin',   // Node.js 内置模块 (fs, path 等)
          'external',  // 外部依赖 (vue, lodash 等)
          'internal',  // 内部模块 (别名路径)
          'parent',    // 父级目录导入
          'sibling',   // 同级目录导入
          'index',     // 当前目录索引文件
        ],
        // 分组之间添加空行
        newlinesBetween: 'always',
        // 按字母顺序排序
        alphabetize: { order: 'asc' },
      }],

      // 导入语句后添加空行
      'import/newline-after-import': 'error',

      // 禁止重复导入
      'import/no-duplicates': 'error',

      // ==================== Vue 规则 (需要 eslint-plugin-vue) ====================
      // 以下规则需要安装 eslint-plugin-vue 后取消注释

      // Vue 组件名称使用 PascalCase
      // 'vue/component-name-in-template-casing': ['error', 'PascalCase'],

      // Vue 组件 props 定义使用对象形式
      // 'vue/require-prop-types': 'warn',

      // Vue v-for 必须绑定 key
      // 'vue/require-v-for-key': 'error',

      // Vue 模板中不允许使用 this
      // 'vue/this-in-template': 'error',

      // Vue 组件 name 属性必须使用 PascalCase
      // 'vue/name-property-casing': ['error', 'PascalCase'],

      // Vue 自定义事件名称使用 kebab-case
      // 'vue/custom-event-name-casing': ['error', 'kebab-case'],

      // Vue 不允许在 computed 属性中修改 data
      // 'vue/no-side-effects-in-computed-properties': 'error',

      // Vue 不允许在 template 中使用 v-if 和 v-for 同时使用
      // 'vue/no-use-v-if-with-v-for': 'error',
    },

    // Import 插件设置
    settings: {
      'import/resolver': {
        node: {
          // 支持的文件扩展名
          extensions: ['.js', '.jsx', '.ts', '.tsx', '.vue'],
        },
      },
    },
  },

  // ---------------------------------------------------------------------------
  // Vue 文件特殊配置 (需要 eslint-plugin-vue 后取消注释)
  // ---------------------------------------------------------------------------
  // {
  //   files: ['**/*.vue'],
  //   rules: {
  //     // Vue 单文件组件中，<script> 部分的缩进规则
  //     'indent': 'off',
  //     'vue/script-indent': ['error', 2, {
  //       baseIndent: 1,
  //       switchCase: 1,
  //     }],
  //   },
  // },
];
