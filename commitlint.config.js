/**
 * =============================================================================
 * Commitlint 配置文件
 * =============================================================================
 * 官方文档: https://commitlint.js.org/
 * 作用: 检查 Git commit 信息是否符合规范，确保提交信息清晰、一致
 *
 * 使用方式:
 *   1. 安装依赖: npm install --save-dev @commitlint/cli @commitlint/config-conventional
 *   2. 配合 Husky 使用，在提交前自动检查
 *
 * Commit 信息格式:
 *   <type>(<scope>): <subject>
 *   <body>
 *   <footer>
 *
 * 示例:
 *   feat(user): 添加用户登录功能
 *   fix(api): 修复接口请求超时问题
 *   docs(readme): 更新安装说明
 * =============================================================================
 */

/**
 * 导入 Commitlint 配置
 * @see https://commitlint.js.org/reference/configuration
 */
export default {
  /**
   * ---------------------------------------------------------------------------
   * 继承配置
   * ---------------------------------------------------------------------------
   * 使用 @commitlint/config-conventional 遵循 Angular 提交规范
   * 这是业界最常用的提交规范，清晰且易于理解
   */
  extends: ['@commitlint/config-conventional'],

  /**
   * ---------------------------------------------------------------------------
   * 自定义规则
   * ---------------------------------------------------------------------------
   * 规则格式: [level, applicable, value]
   *   - level: 0=禁用, 1=警告, 2=错误
   *   - applicable: 'always'=必须遵守, 'never'=不能遵守
   *   - value: 规则的具体值
   */
  rules: {
    /**
     * ==================== Type 类型规则 ====================
     * commit 类型必须是以下之一
     */
    'type-enum': [
      2,
      'always',
      [
        /**
         * 新功能: 新增功能、特性
         * 示例: feat(user): 添加用户注册功能
         */
        'feat',

        /**
         * 修复 Bug: 修复已存在的问题
         * 示例: fix(login): 修复登录验证码失效问题
         */
        'fix',

        /**
         * 文档更新: 修改文档、README
         * 示例: docs: 更新 API 文档
         */
        'docs',

        /**
         * 代码格式: 不影响代码逻辑的格式修改
         * 示例: style: 统一代码缩进格式
         */
        'style',

        /**
         * 重构: 不新增功能也不修复 Bug 的代码重构
         * 示例: refactor(utils): 重构日期处理函数
         */
        'refactor',

        /**
         * 性能优化: 提升性能的代码修改
         * 示例: perf(list): 优化列表渲染性能
         */
        'perf',

        /**
         * 测试: 添加或修改测试用例
         * 示例: test(user): 添加用户模块单元测试
         */
        'test',

        /**
         * 构建/工具: 构建系统或依赖更新
         * 示例: build: 升级 webpack 到 5.x 版本
         */
        'build',

        /**
         * CI/CD: 持续集成配置修改
         * 示例: ci: 添加 GitHub Actions 工作流
         */
        'ci',

        /**
         * 杂项: 其他不修改 src 或测试的修改
         * 示例: chore: 更新 .gitignore 文件
         */
        'chore',

        /**
         * 回滚: 回滚之前的提交
         * 示例: revert: 回滚用户登录功能
         */
        'revert',

        /**
         * WIP: 进行中的工作 (Work In Progress)
         * 示例: wip: 正在开发支付模块
         */
        'wip',
      ],
    ],

    /**
     * ==================== Subject 主题规则 ====================
     */
    // subject 不能为空
    'subject-empty': [2, 'never'],

    // subject 不能以句号结尾
    'subject-full-stop': [2, 'never', '.'],

    // subject 大小写规则 (不强制)
    'subject-case': [0],

    /**
     * ==================== Header 头部规则 ====================
     */
    // header 最大长度 100 字符
    // 原因: 过长的提交信息难以阅读，GitHub/GitLab 也会截断
    'header-max-length': [2, 'always', 100],

    /**
     * ==================== Type 类型格式规则 ====================
     */
    // type 必须小写
    'type-case': [2, 'always', 'lower-case'],

    // type 不能为空
    'type-empty': [2, 'never'],

    /**
     * ==================== Scope 范围规则 ====================
     */
    // scope 小写 (可选)
    'scope-case': [2, 'always', 'lower-case'],

    // scope 可以为空
    'scope-empty': [0],

    /**
     * ==================== Body 正文规则 ====================
     */
    // body 每行最大长度
    'body-max-line-length': [2, 'always', 200],

    /**
     * ==================== Footer 页脚规则 ====================
     */
    // footer 每行最大长度
    'footer-max-line-length': [2, 'always', 200],
  },

  /**
   * ---------------------------------------------------------------------------
   * 帮助信息
   * ---------------------------------------------------------------------------
   * 当提交信息不符合规范时，显示帮助信息
   */
  helpUrl: 'https://commitlint.js.org/reference/rules',
};
