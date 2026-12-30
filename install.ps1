[CmdletBinding()]
param(
    [string]$AppDir,
    [switch]$NoFrontend,
    [switch]$NoSkill
)

$ErrorActionPreference = 'Stop'
$ScriptRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$Stamp = Get-Date -Format 'yyyyMMdd-HHmmss'

function Resolve-AppDir {
    param([string]$Explicit)

    if ($Explicit) {
        $resolved = Resolve-Path -LiteralPath $Explicit -ErrorAction Stop
        if (Test-Path (Join-Path $resolved.Path 'LocalMaxxer.exe')) {
            return $resolved.Path
        }
        $nested = Join-Path $resolved.Path 'LocalMaxxer'
        if (Test-Path (Join-Path $nested 'LocalMaxxer.exe')) {
            return $nested
        }
        throw "指定目录中没有找到 LocalMaxxer.exe：$Explicit"
    }

    $process = Get-CimInstance Win32_Process -Filter "Name='LocalMaxxer.exe'" -ErrorAction SilentlyContinue |
        Select-Object -First 1
    if ($process -and $process.ExecutablePath) {
        return Split-Path -Parent $process.ExecutablePath
    }

    $candidates = @(
        'D:\LocalMaxxer\LocalMaxxer',
        (Join-Path $env:LOCALAPPDATA 'Programs\LocalMaxxer'),
        (Join-Path $env:ProgramFiles 'LocalMaxxer'),
        (Join-Path ${env:ProgramFiles(x86)} 'LocalMaxxer')
    )

    foreach ($candidate in $candidates) {
        if ($candidate -and (Test-Path (Join-Path $candidate 'LocalMaxxer.exe'))) {
            return $candidate
        }
    }

    throw '未能自动找到 LocalMaxxer 安装目录，请使用 -AppDir 指定包含 LocalMaxxer.exe 的目录。'
}

function Write-Utf8NoBom {
    param([string]$Path, [string]$Content)
    $encoding = New-Object System.Text.UTF8Encoding($false)
    [System.IO.File]::WriteAllText($Path, $Content, $encoding)
}

function Install-Frontend {
    param([string]$Root, [string]$Stamp)

    $uiDir = Join-Path $Root 'resources\app\ui'
    $indexPath = Join-Path $uiDir 'index.html'
    $i18nDir = Join-Path $uiDir 'i18n'
    $backupDir = Join-Path $uiDir "i18n-backup\$Stamp"
    $sourceScript = Join-Path $ScriptRoot 'ui\i18n\zh-CN.js'

    if (-not (Test-Path -LiteralPath $indexPath)) {
        throw "未找到前端入口：$indexPath"
    }
    if (-not (Test-Path -LiteralPath $sourceScript)) {
        throw "未找到汉化脚本：$sourceScript"
    }

    New-Item -ItemType Directory -Path $backupDir -Force | Out-Null
    New-Item -ItemType Directory -Path $i18nDir -Force | Out-Null

    Copy-Item -LiteralPath $indexPath -Destination (Join-Path $backupDir 'index.html') -Force
    Copy-Item -LiteralPath $sourceScript -Destination (Join-Path $i18nDir 'zh-CN.js') -Force

    $html = [System.IO.File]::ReadAllText($indexPath)
    if ($html -notmatch 'i18n/zh-CN\.js') {
        $scriptTag = '<script src="i18n/zh-CN.js"></script>'
        $modulePattern = '(?m)^(\s*)<script\s+type=["'']module["'']'
        if ([regex]::IsMatch($html, $modulePattern)) {
            $html = [regex]::Replace(
                $html,
                $modulePattern,
                "`${1}$scriptTag`r`n`${1}<script type=`"module`"",
                1
            )
        } else {
            $html = $html -replace '</body>', "$scriptTag`r`n</body>"
        }
    }

    $html = [regex]::Replace($html, '<html\s+lang=["'']en["'']', '<html lang="zh-CN"', 1)
    Write-Utf8NoBom -Path $indexPath -Content $html

    Write-Host "[OK] 前端汉化已安装：$indexPath" -ForegroundColor Green
    Write-Host "[OK] 原始入口已备份：$(Join-Path $backupDir 'index.html')" -ForegroundColor DarkGray
}

function Install-Skill {
    param([string]$Stamp)

    $skillRoot = Join-Path $env:APPDATA 'LocalMaxxer\skills'
    $source = Join-Path $ScriptRoot 'skills\chinese-output'
    $destination = Join-Path $skillRoot 'chinese-output'
    $backupRoot = Join-Path $env:APPDATA "LocalMaxxer\skills-backup\$Stamp"

    if (-not (Test-Path -LiteralPath $source)) {
        throw "未找到中文输出 Skill：$source"
    }

    New-Item -ItemType Directory -Path $skillRoot -Force | Out-Null

    if (Test-Path -LiteralPath $destination) {
        New-Item -ItemType Directory -Path $backupRoot -Force | Out-Null
        Move-Item -LiteralPath $destination -Destination (Join-Path $backupRoot 'chinese-output') -Force
        Write-Host "[OK] 已有 Skill 已备份到：$backupRoot" -ForegroundColor DarkGray
    }

    Copy-Item -LiteralPath $source -Destination $destination -Recurse -Force
    Write-Host "[OK] 中文输出 Skill 已安装：$destination" -ForegroundColor Green
}

Write-Host 'LocalMaxxer 中文增强包安装程序' -ForegroundColor Cyan
$resolvedAppDir = Resolve-AppDir -Explicit $AppDir
Write-Host "安装目录：$resolvedAppDir"

if (-not $NoFrontend) {
    Install-Frontend -Root $resolvedAppDir -Stamp $Stamp
} else {
    Write-Host '[SKIP] 已指定 -NoFrontend，跳过前端汉化。' -ForegroundColor Yellow
}

if (-not $NoSkill) {
    Install-Skill -Stamp $Stamp
} else {
    Write-Host '[SKIP] 已指定 -NoSkill，跳过中文输出 Skill。' -ForegroundColor Yellow
}

Write-Host '安装完成。请完全退出并重新启动 LocalMaxxer。' -ForegroundColor Cyan
