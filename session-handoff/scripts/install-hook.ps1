# Install context-guard into %USERPROFILE%\.cursor (merge hooks.json).
# Run once per Windows user. Does not modify git config or system proxy.
$ErrorActionPreference = 'Stop'

$skillRoot = Split-Path $PSScriptRoot -Parent
$srcJs = Join-Path $PSScriptRoot 'context-guard.js'
$srcHooks = Join-Path $skillRoot 'assets\hooks.json'

if (-not (Test-Path $srcJs)) { throw "Missing $srcJs" }
if (-not (Test-Path $srcHooks)) { throw "Missing $srcHooks" }

$cursor = Join-Path $env:USERPROFILE '.cursor'
$hooksDir = Join-Path $cursor 'hooks'
$destJs = Join-Path $hooksDir 'context-guard.js'
$destHooks = Join-Path $cursor 'hooks.json'

New-Item -ItemType Directory -Force -Path $hooksDir | Out-Null
Copy-Item -Force $srcJs $destJs
Write-Host "Installed $destJs"

$incoming = Get-Content $srcHooks -Raw -Encoding UTF8 | ConvertFrom-Json

function Get-HookList($root, $name) {
  if ($null -eq $root.hooks) { return @() }
  $v = $root.hooks.$name
  if ($null -eq $v) { return @() }
  if ($v -is [System.Array]) { return @($v) }
  return @($v)
}

if (-not (Test-Path $destHooks)) {
  ($incoming | ConvertTo-Json -Depth 10) | Set-Content -Path $destHooks -Encoding UTF8
  Write-Host "Wrote new $destHooks"
} else {
  $existing = Get-Content $destHooks -Raw -Encoding UTF8 | ConvertFrom-Json
  if ($null -eq $existing.hooks) {
    $existing = [pscustomobject]@{ version = 1; hooks = [pscustomobject]@{} }
  }
  $hookObj = $existing.hooks
  $events = @('postToolUse', 'afterAgentResponse', 'stop', 'preCompact')
  foreach ($ev in $events) {
    $cur = [System.Collections.ArrayList]@(Get-HookList $existing $ev)
    foreach ($item in @(Get-HookList $incoming $ev)) {
      $cmd = [string]$item.command
      $dup = $false
      foreach ($c in $cur) {
        if ([string]$c.command -eq $cmd) { $dup = $true; break }
      }
      if (-not $dup) { [void]$cur.Add($item) }
    }
    $hookObj | Add-Member -NotePropertyName $ev -NotePropertyValue @($cur.ToArray()) -Force
  }
  if (-not $existing.version) {
    $existing | Add-Member -NotePropertyName version -NotePropertyValue 1 -Force
  }
  ($existing | ConvertTo-Json -Depth 10) | Set-Content -Path $destHooks -Encoding UTF8
  Write-Host "Merged into $destHooks"
}

Write-Host "Done. Restart Cursor or reload Hooks, then open a new chat."
Write-Host "Docs: references\install.md , references\calibration.md"
