[CmdletBinding()]
param(
    [string]$AppDir,
    [switch]$KeepSkill
)

$ErrorActionPreference = 'Stop'
$ScriptRoot = Split-Path -Parent $MyInvocation.MyCommand.Path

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

    throw '未能自动找到 LocalMaxxer 安装目录，请使用 -AppDir 指定。'
}

$appDir = Resolve-AppDir -Explicit $AppDir
$uiDir = Join-Path $appDir 'resources\app\ui'
$indexPath = Join-Path $uiDir 'index.html'
$i18nScript = Join-Path $uiDir 'i18n\zh-CN.js'
$backupRoot = Join-Path $uiDir 'i18n-backup'
$latestBackup = $null

if (Test-Path -LiteralPath $backupRoot) {
    $latestBackup = Get-ChildItem -LiteralPath $backupRoot -Directory |
        Sort-Object Name -Descending |
        Select-Object -First 1
}

if ($latestBackup -and (Test-Path (Join-Path $latestBackup.FullName 'index.html'))) {
    Copy-Item -LiteralPath (Join-Path $latestBackup.FullName 'index.html') -Destination $indexPath -Force
    Write-Host "[OK] 已恢复最近备份：$($latestBackup.FullName)" -ForegroundColor Green
} elseif (Test-Path -LiteralPath $indexPath) {
    $html = [System.IO.File]::ReadAllText($indexPath)
    $html = [regex]::Replace($html, '(?m)^\s*<script\s+src=["'']i18n/zh-CN\.js["'']\s*>\s*\r?\n?', '')
    $html = [regex]::Replace($html, '<html\s+lang=["'']zh-CN["'']', '<html lang="en"', 1)
    $encoding = New-Object System.Text.UTF8Encoding($false)
    [System.IO.File]::WriteAllText($indexPath, $html, $encoding)
    Write-Host '[OK] 未找到备份，已移除注入脚本并恢复英文语言标记。' -ForegroundColor Yellow
}

if (Test-Path -LiteralPath $i18nScript) {
    Remove-Item -LiteralPath $i18nScript -Force
    Write-Host '[OK] 已删除 zh-CN.js。' -ForegroundColor Green
}

$i18nDir = Join-Path $uiDir 'i18n'
if ((Test-Path -LiteralPath $i18nDir) -and -not (Get-ChildItem -LiteralPath $i18nDir -Force)) {
    Remove-Item -LiteralPath $i18nDir -Force
}

if (-not $KeepSkill) {
    $skillPath = Join-Path $env:APPDATA 'LocalMaxxer\skills\chinese-output'
    if (Test-Path -LiteralPath $skillPath) {
        $stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
        $skillBackup = Join-Path $env:APPDATA "LocalMaxxer\skills-backup\$stamp"
        New-Item -ItemType Directory -Path $skillBackup -Force | Out-Null
        Move-Item -LiteralPath $skillPath -Destination (Join-Path $skillBackup 'chinese-output') -Force
        Write-Host "[OK] 中文 Skill 已移动到：$skillBackup" -ForegroundColor Green
    }
} else {
    Write-Host '[SKIP] 已指定 -KeepSkill，保留中文输出 Skill。' -ForegroundColor Yellow
}

Write-Host '卸载完成。请重新启动 LocalMaxxer。' -ForegroundColor Cyan
