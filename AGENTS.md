# AGENTS.md

## 适用范围
本文件定义了在当前仓库内协作时的实现规则。除非用户明确覆盖，否则所有代码变更都应遵循本规范。

## 项目基线
- 运行时：Electron + React（electron-vite）。
- 包管理器：pnpm。
- 样式体系：Tailwind CSS v4。
- UI 原子组件：Radix UI。

## 核心工作流
1. 直接实现用户请求，不只停留在方案描述。
2. 优先进行最小、聚焦的改动。
3. 修改后执行：
   - `pnpm run lint`
   - `pnpm run build`
4. 汇报改动内容和残余风险。

## Electron 构建最佳实践
- 保持严格的进程边界：
  - `src/main`：应用生命周期、窗口管理、系统能力。
  - `src/preload`：安全桥接层。
  - `src/renderer`：界面与展示逻辑。
- 安全默认项：
  - 保持 `contextIsolation: true`。
  - 渲染进程保持 `nodeIntegration: false`。
  - 仅通过 preload 的 `contextBridge` 暴露最小 API。
  - 不向渲染进程直接暴露 Node.js 或 Electron 原生对象。
- IPC 规范：
  - 采用白名单 channel。
  - 处理前校验 payload 结构。
  - 返回稳定且可预期的成功/错误结构。
- 稳定性与性能：
  - 不在主进程执行长时间阻塞任务。
  - 重计算任务放到 worker/后台流程。
  - 窗口销毁时清理监听器和定时器。
- 打包要求：
  - 平台差异逻辑显式处理。
  - 确保 `build:win`、`build:mac`、`build:linux` 可用。

## Radix UI 使用规则
- 交互型 UI（Dialog、Popover、Dropdown、Tabs、Tooltip 等）优先使用 Radix primitives，保证可访问性一致性。
- 采用“按组件包引入”：
  - 示例：`import * as Dialog from '@radix-ui/react-dialog'`
- Radix primitives 的视觉层统一用 Tailwind 工具类完成。
- 与现有 Button/Link 组合时优先使用 `asChild`。

## UI 依赖必备策略
- 构建或修改界面时，必须补齐所需组件依赖。
- 若缺失 Radix 包，必须立即安装，不保留 TODO。
- 运行时 UI 依赖安装方式：
  - `pnpm add @radix-ui/react-<component>`
- 常见示例：
  - `pnpm add @radix-ui/react-dialog`
  - `pnpm add @radix-ui/react-popover`
  - `pnpm add @radix-ui/react-dropdown-menu`
  - `pnpm add @radix-ui/react-tabs`
  - `pnpm add @radix-ui/react-tooltip`

## Tailwind 与 Renderer 约定
- 保持 Tailwind 在 renderer 构建链中始终启用。
- 组件内优先使用 utility-first 风格。
- 全局 CSS 仅保留基础与重置类定义。
- 非必要情况下避免并行引入多套样式系统。

## DRY / KISS / YAGNI 实施规范
- DRY（不要重复自己）：
  - 出现 2 次及以上同构逻辑时，优先抽取为公共函数、Hook、组件或模块。
  - 仅抽取“稳定重复”的部分，避免为了复用而制造过度抽象。
  - 公共能力必须放在清晰位置（如 `shared`/`utils`/`features`），禁止复制粘贴修 bug。
- KISS（保持简单）：
  - 优先选择依赖更少、层级更浅、调用链更短的方案。
  - 单个函数/组件保持单一职责；复杂分支拆分为小函数。
  - 未证明必要前，不引入复杂状态机、元编程或重型框架。
- YAGNI（你不会需要它）：
  - 只实现当前明确需求，不为“可能会用到”预建接口、配置或扩展点。
  - 禁止预置未被使用的 props、IPC channel、环境变量和构建脚本。
  - 需求变更时再增量扩展，而不是一次性设计全套能力。
- 冲突处理：
  - 安全性与正确性优先于 DRY/KISS/YAGNI。
  - 在可满足需求前提下，默认选择更简单、可验证、可回滚的实现。

## Electron 模块化开发最佳实践
- 模块边界与职责：
  - `main` 负责系统能力与编排，不承载 UI 逻辑。
  - `preload` 负责 API 桥接与权限收口，不写业务状态。
  - `renderer` 负责交互与展示，通过桥接 API 调用能力。
- 推荐目录组织（按业务域拆分）：
  - `src/main/modules/<domain>/`：窗口、服务、IPC 处理。
  - `src/preload/apis/<domain>.ts|js`：暴露给 renderer 的最小 API。
  - `src/renderer/src/features/<domain>/`：页面、组件、状态与调用封装。
- IPC 模块化约定：
  - channel 命名统一为 `<domain>:<action>`，如 `timer:start`。
  - 每个 domain 维护独立的 `handlers` 注册函数，集中在 main 启动阶段挂载。
  - preload 只暴露白名单方法，renderer 不直接触达 `ipcRenderer`。
  - 参数与返回值需做结构校验（可用 `zod` 或等价校验方案）。
- 依赖方向与解耦：
  - 禁止 renderer 反向依赖 main/preload 文件。
  - 跨模块通信通过显式接口（函数签名/DTO），避免隐式共享状态。
  - 禁止循环依赖；公共类型放在稳定共享层（如 `src/shared`）。
- 可测试与可维护性：
  - 模块导出应包含可单测的纯函数层（业务计算与转换逻辑）。
  - 关键 IPC 路径至少具备最小冒烟验证（调用成功/失败分支）。
  - 删除模块时需同步清理注册入口、桥接 API 与无用依赖。

## 变更质量检查清单
- 新增 UI 支持键盘操作且焦点可见。
- 不引入不安全的渲染层 API 暴露。
- 新增依赖同步体现在 `package.json` 与 lockfile。
- 代码实现符合 DRY / KISS / YAGNI，且无过度抽象。
- Electron 代码符合模块边界，无跨进程层级越界依赖。
- `pnpm run lint` 通过。
- `pnpm run build` 通过。
