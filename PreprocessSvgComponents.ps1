# PreprocessSvgComponents.ps1
# This script injects SVG content from res/schemas/mmd_processed into Vue components in components/schemas
# The association between SVG files and Vue components is hardcoded below

# Define the mapping between Vue component files and SVG file prefixes
$associations = @{
    'TauriAsyncLongTaskSvg.vue' = 'tauri_async_long_task'
    'TauriInvokeSyncSvg.vue'    = 'tauri_invoke_sync'
    'IPCOverviewSvg.vue'       = 'ipc_overview'
}

$componentsDir = Join-Path $PSScriptRoot "components/schemas/sequence"
$svgDir = Join-Path $PSScriptRoot "res/schemas/mmd_processed"

function InjectSvgAfterComment {
    param (
        [string]$vueContent,
        [string]$commentTag,   # e.g. 'svg-header' or 'svg-body'
        [string]$svgContent
    )
    $pattern = "(<!--\s*@${commentTag}\s*-->\s*)(<svg[\s\S]*?</svg>)?"
    if ([regex]::IsMatch($vueContent, $pattern)) {
        return [regex]::Replace(
            $vueContent,
            $pattern,
            { param($m) $m.Groups[1].Value + $svgContent },
            1
        )
    } else {
        Write-Warning "No <!-- @$commentTag --> comment found"
        return $vueContent
    }
}

foreach ($component in $associations.Keys) {
    $componentPath = Join-Path $componentsDir $component
    $svgPrefix = $associations[$component]
    $svgHeaderPath = Join-Path $svgDir ("$svgPrefix.mmd.header.styleless.svg")
    $svgBodyPath = Join-Path $svgDir ("$svgPrefix.mmd.styleless.svg")

    if ((Test-Path -LiteralPath $componentPath) -and (Test-Path -LiteralPath $svgHeaderPath) -and (Test-Path -LiteralPath $svgBodyPath)) {
        $svgHeaderContent = Get-Content $svgHeaderPath -Raw
        $svgBodyContent = Get-Content $svgBodyPath -Raw
        $vueContent = Get-Content $componentPath -Raw

        $vueContent = InjectSvgAfterComment $vueContent 'svg-header' $svgHeaderContent
        $vueContent = InjectSvgAfterComment $vueContent 'svg-body' $svgBodyContent

        Set-Content $componentPath $vueContent
        Write-Host "Injected SVG header and body into $component"
    } else {
        Write-Warning "Missing file: $componentPath or $svgHeaderPath or $svgBodyPath"
    }
}
