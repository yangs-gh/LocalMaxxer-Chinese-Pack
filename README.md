# LocalMaxxer 简体中文界面与输出增强包

为 [LocalMaxxer](https://github.com/LocalMaxxer/LocalMaxxer) 提供第一阶段的简体中文界面覆盖层，以及让模型优先使用中文输出的 Agent Skill。

## 包含内容

- `ui/i18n/zh-CN.js`：运行时中文界面翻译脚本，覆盖导航、按钮、设置、下载状态、工具状态等常见界面文案。
- `skills/chinese-output/`：中文输出 Skill，让模型的说明、进度、总结、可见思考尽量使用简体中文，同时保留代码、命令、路径、模型名、JSON 字段和原始日志。
- `install.ps1`：自动备份原始 `index.html`、复制汉化脚本并安装中文输出 Skill。
- `uninstall.ps1`：恢复原始 HTML，并可选择移除中文输出 Skill。

## 安装

建议先完全退出 LocalMaxxer，包括托盘进程。

在仓库根目录打开 PowerShell，执行：

```powershell
powershell -ExecutionPolicy Bypass -File .\install.ps1
```

如果程序没有安装在默认位置，可显式指定 LocalMaxxer 安装目录：

```powershell
powershell -ExecutionPolicy Bypass -File .\install.ps1 -AppDir "D:\LocalMaxxer\LocalMaxxer"
```

安装后重新启动 LocalMaxxer。

只安装界面汉化、不安装中文输出 Skill：

```powershell
powershell -ExecutionPolicy Bypass -File .\install.ps1 -NoSkill
```

只安装中文输出 Skill、不修改界面：

```powershell
powershell -ExecutionPolicy Bypass -File .\install.ps1 -NoFrontend
```

## 卸载

```powershell
powershell -ExecutionPolicy Bypass -File .\uninstall.ps1
```

卸载程序会优先恢复最近一次自动备份的 `index.html`，并把已安装的中文 Skill 移动到备份目录，而不是直接删除。

## 工作方式与限制

当前版本没有官方多语言资源文件，因此本项目采用运行时 DOM 翻译：

- 只翻译界面文本、标题、占位符、悬停提示和常见工具状态。
- 不修改模型权重、聊天数据库、模型文件、工具参数或执行逻辑。
- 不自动翻译代码块、命令、文件路径、错误详情、日志、JSON 字段和聊天正文。
- 模型回复是否使用中文，取决于对话中是否启用 `Chinese Output` Skill，以及模型本身的指令遵循能力。
- 某些动态工具标题可能被原程序的实时状态刷新逻辑短暂覆盖；后续可通过精确补丁或官方 i18n 机制继续完善。
- LocalMaxxer 更新后，`index.html` 注入可能被覆盖；重新运行安装脚本即可。更新前建议保留 `ui/i18n-backup` 目录。

## 验证范围

已在 Windows 11、LocalMaxxer `v0.3.0` 上完成基础加载验证。不同版本的界面结构和文案可能变化，未命中的文本会保留英文原文，不会影响程序启动。

## 免责声明

本项目是独立的非官方汉化增强脚本，与 LocalMaxxer 官方无隶属、背书或担保关系。LocalMaxxer 的名称、源代码、模型和相关资源版权归原权利人所有。请遵守原项目许可证及当地法律法规。
