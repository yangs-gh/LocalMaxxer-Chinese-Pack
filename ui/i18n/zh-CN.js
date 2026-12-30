/*
 * LocalMaxxer 简体中文界面覆盖层（第一阶段）
 * 只处理界面文本、按钮、标题、占位符和工具状态；不修改代码、路径、参数、日志、聊天正文和代码块。
 * 若官方后续提供语言包或更新覆盖此文件，可从 i18n-backup 恢复入口后重新安装本脚本。
 */
(() => {
  'use strict';

  if (window.__LMX_ZH_I18N__) return;
  window.__LMX_ZH_I18N__ = { version: 1, translatedNodes: 0, translatedAttrs: 0 };

  const EXACT = {
    'LocalMaxxer': 'LocalMaxxer',
    'Settings': '设置',
    'Back to chat': '返回聊天',
    'Search chats': '搜索聊天记录',
    'New chat': '新建聊天',
    'New job': '新建任务',
    'New video': '新建视频',
    'New image': '新建图像',
    'Jobs': '任务',
    'Videos': '视频',
    'Images': '图像',
    'Chats': '聊天',
    'Actions': '操作',
    'Open the side panel': '打开侧边栏',
    'Open the Videos folder': '打开视频文件夹',
    'Open the Images folder': '打开图像文件夹',

    'Send': '发送',
    'Stop': '停止',
    'Cancel': '取消',
    'Close': '关闭',
    'Confirm': '确认',
    'Delete': '删除',
    'Delete chat': '删除聊天',
    'Delete video': '删除视频',
    'Delete image': '删除图像',
    'Click again to delete the video and its files': '再次点击以删除视频及其文件',
    'Click again to delete these pictures': '再次点击以删除这些图片',
    'Copy': '复制',
    'Edit': '编辑',
    'Retry': '重试',
    'Regenerate': '重新生成',
    'Save': '保存',
    'Change': '更改',
    'Resume': '继续',
    'Download': '下载',
    'Downloading': '下载中',
    'Checking': '检查中',
    'Try again': '再试一次',
    'Check for updates': '检查更新',
    'Check again': '重新检查',
    'Re-scan': '重新扫描',
    'Scan again': '重新扫描',
    'Not available': '不可用',
    'Loading…': '加载中…',
    'Loading...': '加载中...',
    'Working': '工作中',
    'Running now': '正在运行',
    'Paused': '已暂停',
    'Done': '已完成',
    'Error': '错误',
    'Stopped': '已停止',
    'Cancelled': '已取消',
    'Canceled': '已取消',
    'On': '开启',
    'Off': '关闭',
    'Auto': '自动',
    'Custom': '自定义',
    'Custom…': '自定义…',
    'Never': '从不',
    'Dark': '深色',
    'Light': '浅色',
    'Chinese': '中文',
    'English': '英语',
    'Auto-detect': '自动检测',

    'Thinking': '思考中',
    'Thoughts': '思考过程',
    'First token': '首个 Token',
    'Speed': '速度',
    'Warming up': '预热中',
    'Thought for': '思考用时',
    'Earlier messages were compacted into a summary': '更早的消息已压缩为摘要',
    'This answer was stopped': '此回答已停止',
    'Video not rendered': '视频未渲染',
    'No output.': '无输出。',
    'Working…': '处理中…',
    'You declined this action.': '你已拒绝此操作。',
    'No output files at all': '完全没有输出文件',

    'Writing a file…': '正在写入文件…',
    'Writing a file...': '正在写入文件...',
    'Editing a file…': '正在编辑文件…',
    'Editing a file...': '正在编辑文件...',
    'Reading a file…': '正在读取文件…',
    'Reading a file...': '正在读取文件...',
    'Running a command…': '正在运行命令…',
    'Running commands…': '正在运行命令…',
    'Searching the web…': '正在联网搜索…',
    'Opening browser…': '正在打开浏览器…',
    'Making a video': '正在制作视频',
    'Making an image': '正在生成图像',
    'Making…': '生成中…',
    'Making...': '生成中...',
    'Rewrite': '重写',
    'Rewrote': '已重写',
    'Edited': '已编辑',
    'Read': '已读取',
    'Ran': '运行了',
    'commands': '条命令',
    'command': '条命令',
    'skill:': '技能：',

    'Model & memory': '模型与内存',
    'Model files folder': '模型文件目录',
    'Model': '模型',
    'Memory': '内存',
    'RAM': '内存',
    'Graphics memory': '显存',
    'VRAM': '显存',
    'Maximum speed': '最高速度',
    'Turn the model off when idle': '空闲时关闭模型',
    'After 5 min': '5 分钟后',
    'After 15 min': '15 分钟后',
    'After 30 min': '30 分钟后',
    'After 1 hour': '1 小时后',
    'No model loaded': '尚未加载模型',
    'Loads automatically when you send a message.': '发送消息时会自动加载。',
    'Model layers and the expert cache on the GPU': 'GPU 上的模型层和专家缓存',
    'Model files and working memory used by the engine': '引擎使用的模型文件和工作内存',
    'The engine is not using the GPU.': '引擎未使用 GPU。',
    'Not used:': '未使用：',
    'No GPU': '无 GPU',
    'CPU only': '仅 CPU',
    'cores': '核',
    'GB RAM': 'GB 内存',
    'GB graphics': 'GB 显存',
    'Shared memory': '共享内存',

    'Models': '模型',
    'Download model': '下载模型',
    'Downloaded': '已下载',
    'downloaded': '已下载',
    'download': '下载',
    'resume': '继续',
    'retry': '重试',
    'Needs': '需要',
    'GB free, you have': 'GB 可用，当前有',
    'Download stopped': '下载已停止',
    'In chat': '聊天中',
    'Use in chat': '用于聊天',
    'Use for images': '用于图像',
    'In Image tab': '在图像页签中',
    'Unload and free the memory': '卸载并释放内存',
    'Load the model now': '立即加载模型',
    'Turn off and free the memory': '关闭并释放内存',
    'Turn on now': '立即开启',
    'Loaded · click to switch or unload': '已加载 · 点击切换或卸载',
    'Not loaded · loads on first message': '未加载 · 首次发送消息时加载',
    'Not downloaded yet': '尚未下载',
    'Loading…': '加载中…',

    'Version & Updates': '版本与更新',
    'Version': '版本',
    'Update': '更新',
    'Update now': '立即更新',
    'Check for updates': '检查更新',
    'This is the latest version.': '当前已是最新版本。',
    'Update failed.': '更新失败。',
    'Update downloaded. Restart to install.': '更新已下载，重启后安装。',

    'Voice': '语音',
    'Voice typing': '语音输入',
    'Which microphone voice typing listens to.': '语音输入使用的麦克风。',
    'Microphone': '麦克风',
    'Language': '语言',
    'Auto-detect works for most speech. Pick your language if it guesses wrong.': '大多数语音可自动检测；识别错误时可手动选择语言。',
    'Press the mic in the chat box to talk, and press it again to stop. Speech is turned into text on this PC and never leaves it.': '点击聊天框中的麦克风开始说话，再次点击停止。语音会在本机转成文字，不会离开电脑。',
    'Looking for microphones…': '正在查找麦克风…',
    'No microphone found on this PC': '未在这台电脑上找到麦克风',
    'Whisper Base': 'Whisper 基础模型',
    'Whisper Small': 'Whisper 小型模型',
    'Whisper Large v3 Turbo': 'Whisper Large v3 Turbo',
    'fastest, good for clear speech': '最快，适合清晰语音',
    'more accurate, still quick': '更准确，速度仍较快',
    'most accurate': '最准确',
    'Narrator voices': '旁白语音',

    'Tools': '工具',
    'Let the AI use tools': '允许 AI 使用工具',
    'The AI can read and edit files in each chat’s folder, run commands and use the web when a question needs it, and just answers when it does not.': 'AI 可以读取和编辑每个聊天文件夹中的文件、运行命令，并在需要时联网；不需要时只回答问题。',
    'Tools in this chat': '此聊天中的工具',
    'On': '开启',
    'Off': '关闭',
    'The AI can work with files, run commands and use the web for agentic tasks.': 'AI 可以处理文件、运行命令并使用网络完成智能体任务。',
    'Runs faster, but the AI can only chat. It cannot do agentic tasks.': '运行更快，但 AI 只能聊天，不能执行智能体任务。',
    'Working folder': '工作目录',
    'Change folder…': '更改文件夹…',
    'Choose a folder…': '选择文件夹…',
    'Folder': '文件夹',

    'Thinking': '思考',
    'Thinks step by step first. Slower, smarter.': '先逐步思考，更慢但更聪明。',
    'Answers right away.': '立即回答。',
    'Maximum speed': '最高速度',
    'Quick · 4 lookups, about 1½ min': '快速 · 4 次检索，约 1.5 分钟',
    'Balanced · 8 lookups, about 4 min': '均衡 · 8 次检索，约 4 分钟',
    'Deep · 16 lookups, about 10 min': '深入 · 16 次检索，约 10 分钟',
    'Short · 1,000 tokens': '简短 · 1,000 Tokens',
    'Medium · 3,000 tokens': '中等 · 3,000 Tokens',
    'Long · 12,000 tokens': '较长 · 12,000 Tokens',
    'No limit': '无限制',
    'How much of the conversation the model can see': '模型可查看的对话量',
    'Does not fit in this PC’s memory': '无法放入这台电脑的内存',
    'Too small for videos: the video guide and script need about 20K': '视频任务的上下文过小：视频指南和脚本约需 20K',

    'Permissions': '权限',
    'Ask first': '先询问',
    'The AI asks before editing files, running commands or typing into web pages.': 'AI 在编辑文件、运行命令或向网页输入内容前会询问。',
    'Bypass permissions': '跳过权限确认',
    'The AI acts without asking. File uploads still ask.': 'AI 将直接执行操作；文件上传仍会询问。',
    'Permission denied': '权限被拒绝',
    'Allowed': '已允许',
    'Allow': '允许',
    'Deny': '拒绝',

    'Privacy & security': '隐私与安全',
    'App lock': '应用锁',
    'Ask for a PIN when LocalMaxxer opens and keep chats and jobs encrypted on disk. Three wrong PINs erase everything.': '打开 LocalMaxxer 时要求输入 PIN，并在磁盘上加密聊天和任务。连续输错 3 次将清除全部数据。',
    'On. LocalMaxxer asks for your PIN when it opens. Chats and jobs are stored encrypted (AES-256, key made from your PIN with scrypt). Three wrong PINs erase everything.': '已开启。打开 LocalMaxxer 时需要 PIN；聊天和任务使用 AES-256 加密，密钥由 PIN 通过 scrypt 生成。连续输错 3 次将清除全部数据。',
    'Lock now': '立即锁定',
    'Closes your chats until the PIN is entered again.': '在重新输入 PIN 前关闭聊天界面。',
    'Panic: erase everything': '紧急清除全部数据',
    'Deletes every downloaded model, all chats and jobs, the agent browser profile, settings and caches from this PC, then restarts LocalMaxxer like new. Files made by AI models in your folders stay.': '删除本机所有已下载模型、聊天、任务、智能体浏览器配置、设置和缓存，然后像新安装一样重启 LocalMaxxer。AI 在你的文件夹中生成的文件会保留。',
    'Erase everything': '全部删除',
    'Are you sure? This cannot be undone.': '确定吗？此操作无法撤销。',
    'Chats never leave this computer.': '聊天内容不会离开这台电脑。',
    'saved on this PC': '已保存在本机',
    'Chats': '聊天',

    'Appearance': '外观',
    'Theme': '主题',

    'Storage': '存储',
    'Model files folder': '模型文件目录',
    'Choose a folder': '选择文件夹',
    'Model files and generated media stay on this drive.': '模型文件和生成的媒体保留在该磁盘。',

    'This PC': '这台电脑',
    'Scan again': '重新扫描',
    'Re-check the hardware after an upgrade or driver update.': '升级硬件或更新驱动后重新检测硬件。',
    'No GPU': '无 GPU',

    'PC Maxxer (Text)': '电脑助手（文本）',
    'PC Maxxer (Voice)': '电脑助手（语音）',
    'Qwen 4 uses your computer: it reads the screen, clicks, types and opens apps while you watch. Esc stops it.': 'Qwen 4 可操作你的电脑：在你观看时读取屏幕、点击、输入并打开应用。按 Esc 停止。',
    'A normal chat. Tools and files work as usual.': '普通聊天模式，工具和文件功能正常。',
    'Let PC Maxxer use your Mac': '允许电脑助手使用你的 Mac',
    'macOS asks you to allow this once. Everything stays on your Mac.': 'macOS 会请求一次授权。所有内容都保留在你的 Mac 上。',

    'Video length': '视频时长',
    'Video length in seconds (1 to 300)': '视频时长（秒，1 到 300）',
    'Length: auto': '时长：自动',
    'exactly 5 seconds (video.duration = 5): one or two quick shots': '恰好 5 秒（video.duration = 5）：一到两个快速镜头',
    'exactly 10 seconds (video.duration = 10)': '恰好 10 秒（video.duration = 10）',
    'exactly 15 seconds (video.duration = 15)': '恰好 15 秒（video.duration = 15）',
    'exactly 30 seconds (video.duration = 30)': '恰好 30 秒（video.duration = 30）',
    'exactly 60 seconds (video.duration = 60)': '恰好 60 秒（video.duration = 60）',
    'Type any length up to 5 minutes': '可输入最长 5 分钟的任意时长',
    'Make video': '生成视频',
    'Sound': '声音',
    'Muted': '静音',
    'Music and sound effects are on': '音乐和音效已开启',
    'Music and sound effects are off': '音乐和音效已关闭',
    'Show the side panel: tasks, terminal, browser and context': '显示侧边栏：任务、终端、浏览器和上下文',
    'Hide sidebar': '隐藏侧边栏',
    'Show or hide the side panel': '显示或隐藏侧边栏',
    'Earlier files': '之前的文件',
    'More files': '更多文件',
    'Attach files': '添加文件',
    'Voice typing': '语音输入',
    'Talk instead of typing': '用语音代替打字',
    'Send (Enter)': '发送（回车）',
    'Enter a message…': '输入消息…',
    'Ask LocalMaxxer to write, edit, research or make media…': '让 LocalMaxxer 写作、编辑、查询资料或生成媒体…',

    'First token': '首个 Token',
    'Speed': '速度',
    'Replies speed up once this finishes': '该任务完成后回复速度会提升',
    'token/s': 'Token/秒',
    'tokens': 'Tokens',
    'Skills': '技能',
    'skill': '技能',
    'Actions': '操作',
    'files changed': '个文件已更改',
    'file changed': '个文件已更改',
    'stopped': '已停止',

    'Download Qwen-Image-2.1 Turbo to make videos': '下载 Qwen-Image-2.1 Turbo 以制作视频',
    'Download the model to start chatting': '下载模型以开始聊天',
    'It is saved on this PC and checked for integrity before it is used.': '文件保存在本机，并在使用前校验完整性。',
    'Image generation': '图像生成',
    'Only one model runs at a time: this offloads the chat model': '同一时间只能运行一个模型：这会卸载聊天模型',
    'Qwen-Image-2.1 Turbo': 'Qwen-Image-2.1 Turbo',

    'Version & Updates': '版本与更新',
    'Check for updates': '检查更新',
    'Downloading update…': '正在下载更新…',
    'Install and restart': '安装并重启',
    'Restart to install': '重启以安装',

    'Close': '关闭',
    'Back': '返回',
    'Next': '下一步',
    'Previous': '上一步',
    'Finish': '完成',
    'Done': '完成',
    'Yes': '是',
    'No': '否',
    'OK': '确定',
    'Search': '搜索',
    'Clear': '清除',
    'Open': '打开',
    'Show in folder': '在文件夹中显示',
    'Copy path': '复制路径',
    'Copy text': '复制文本',
    'More actions': '更多操作',
    'Drag files here': '将文件拖到此处',
    'Choose files': '选择文件',
    'No files': '暂无文件',
    'No results': '没有结果',
    'Loading': '加载中',
    'Please wait': '请稍候',
    'Something went wrong': '出现问题',
    'Try again': '请重试',
    'Network error': '网络错误',
    'Model not found': '未找到模型',
    'Not enough memory': '内存不足',
    'Not enough VRAM': '显存不足'
  };

  const PATTERNS = [
    [/^Ran (\d+) commands?$/i, (m) => `已运行 ${m[1]} 条命令`],
    [/^Ran (\d+) files?$/i, (m) => `已处理 ${m[1]} 个文件`],
    [/^Writing a file\.{0,3}$/i, '正在写入文件…'],
    [/^Editing a file\.{0,3}$/i, '正在编辑文件…'],
    [/^Reading a file\.{0,3}$/i, '正在读取文件…'],
    [/^Running (?:a )?command\.{0,3}$/i, '正在运行命令…'],
    [/^Searching the web\.{0,3}$/i, '正在联网搜索…'],
    [/^Opening (?:the )?browser\.{0,3}$/i, '正在打开浏览器…'],
    [/^Making a video\.{0,3}$/i, '正在制作视频…'],
    [/^Making an image\.{0,3}$/i, '正在生成图像…'],
    [/^Video not rendered$/i, '视频未渲染'],
    [/^Rendering stopped responding\.?$/i, '渲染器无响应'],
    [/^Thought for ([\d.]+) s$/i, (m) => `思考用时 ${m[1]} 秒`],
    [/^First token ([\d.]+) ms$/i, (m) => `首个 Token：${m[1]} 毫秒`],
    [/^([\d.]+) tok\/s$/i, (m) => `${m[1]} Token/秒`],
    [/^(\d+) actions?$/i, (m) => `${m[1]} 个操作`],
    [/^(\d+) files changed$/i, (m) => `${m[1]} 个文件已更改`],
    [/^(\d+) file changed$/i, (m) => `${m[1]} 个文件已更改`],
    [/^\+(\d+)\s+−?(\d+)$/, (m) => `+${m[1]} -${m[2]}`],
    [/^skill: (.+)$/i, (m) => `技能：${m[1]}`],
    [/^Download (.+?) to (?:start chatting|make videos)$/i, (m) => (
      /video/i.test(m[0]) ? `下载 ${m[1]} 以制作视频` : `下载 ${m[1]} 以开始聊天`
    )],
    [/^Version (.+?) is here$/i, (m) => `新版本 ${m[1]} 已发布`],
    [/^Update · (.+?) MB$/i, (m) => `更新 · ${m[1]} MB`],
    [/^Needs ([\d.]+) GB free, you have ([\d.]+) GB$/i, (m) => (
      `需要至少 ${m[1]} GB 可用空间，当前有 ${m[2]} GB`
    )],
    [/^(\d+) chats? saved on this PC$/i, (m) => `${m[1]} 个聊天已保存在本机`],
    [/^No saved chats$/i, '暂无已保存聊天'],
    [/^This (.+)$/, (m) => `这台${m[1]}`],
    [/^After (\d+) min$/i, (m) => `${m[1]} 分钟后`],
    [/^(\d+) s$/i, (m) => `${m[1]} 秒`],
    [/^([\d.]+) GB$/i, (m) => `${m[1]} GB`],
    [/^([\d.]+) MB$/i, (m) => `${m[1]} MB`],
    [/^(\d+)%$/, (m) => `${m[1]}%`]
  ];

  const SKIP_SELECTOR = [
    'code', 'pre', 'script', 'style', 'textarea',
    '.mono', '.code', '.code-block', '.json', '.path', '.cmd', '.terminal',
    '.log', '.diff', '.tool-body', '.tool-detail', '.tool-output',
    '.md', '.bubble', '.think-body', '.user-col .bubble',
    '.chat-title', '.model-name', '.tier-name', '.pc-name', '.job-name', '.vid-name'
  ].join(',');

  const ATTRS = ['placeholder', 'title', 'aria-label', 'data-tip', 'data-label'];
  const CODE_LIKE = /(?:=>|\bfunction\b|\bconst\b|\blet\b|\bvar\b|https?:|file:|[A-Za-z]:\\|\.(?:gguf|safetensors|json|js|mjs|ps1|py|mp4|webm|png|jpg|jpeg|log|db|sqlite)\b|[\[{}\\]`;])/;

  function normalize(value) {
    return value.replace(/\s+/g, ' ').trim();
  }

  function hasChinese(value) {
    return /[㐀-鿿豈-﫿]/.test(value);
  }

  function translateText(raw) {
    if (typeof raw !== 'string' || !raw.trim()) return raw;
    if (hasChinese(raw)) return raw;

    const leading = /^\s*/.exec(raw)[0];
    const trailing = /\s*$/.exec(raw)[0];
    const text = raw.trim();

    if (CODE_LIKE.test(text)) return raw;
    if (/^[\d\s.,:%+\-–—\/()\[\]{}_=]+$/.test(text)) return raw;

    const key = normalize(text);
    if (EXACT[key]) return leading + EXACT[key] + trailing;

    for (const [pattern, replacement] of PATTERNS) {
      const match = text.match(pattern);
      if (match) {
        const out = typeof replacement === 'function' ? replacement(match) : replacement;
        return leading + out + trailing;
      }
    }
    return raw;
  }

  function isSkipped(node) {
    if (!node || node.nodeType !== 1) return false;
    if (node.closest && node.closest(SKIP_SELECTOR)) return true;
    return false;
  }

  function translateAttributes(el) {
    if (!el || el.nodeType !== 1 || !el.attributes) return;
    for (const attr of ATTRS) {
      if (!el.hasAttribute(attr)) continue;
      const oldValue = el.getAttribute(attr);
      const newValue = translateText(oldValue);
      if (newValue !== oldValue) {
        el.setAttribute(attr, newValue);
        window.__LMX_ZH_I18N__.translatedAttrs++;
      }
    }
  }

  function translateTextNode(node) {
    if (!node || node.nodeType !== Node.TEXT_NODE) return;
    const parent = node.parentElement;
    if (!parent || isSkipped(parent)) return;
    const oldValue = node.nodeValue;
    const newValue = translateText(oldValue);
    if (newValue !== oldValue) {
      node.nodeValue = newValue;
      window.__LMX_ZH_I18N__.translatedNodes++;
    }
  }

  function scanTree(root) {
    if (!root) return;
    if (root.nodeType === Node.TEXT_NODE) {
      translateTextNode(root);
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE) return;
    if (root.tagName === 'SCRIPT' || root.tagName === 'STYLE') return;

    translateAttributes(root);
    if (root.nodeType === Node.ELEMENT_NODE) {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode: (n) => {
          if (!n.nodeValue || !n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
          return isSkipped(n.parentElement) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
        }
      });
      let current = walker.nextNode();
      while (current) {
        translateTextNode(current);
        current = walker.nextNode();
      }
      root.querySelectorAll('*').forEach(translateAttributes);
    }
  }

  function scanAll() {
    scanTree(document.documentElement);
    if (document.title) {
      const title = translateText(document.title);
      if (title !== document.title) document.title = title;
    }
  }

  let queued = false;
  function scheduleScan() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      scanAll();
    });
  }

  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type === 'characterData') {
        translateTextNode(mutation.target);
      } else if (mutation.type === 'attributes') {
        translateAttributes(mutation.target);
      } else if (mutation.type === 'childList') {
        mutation.addedNodes.forEach(scanTree);
      }
    }
  });

  function start() {
    scanAll();
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRS
    });
    [300, 1000, 2500, 5000, 10000].forEach((ms) => setTimeout(scanAll, ms));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }

  window.LMX_ZH_I18N = { scan: scanAll, translate: translateText };
})();
