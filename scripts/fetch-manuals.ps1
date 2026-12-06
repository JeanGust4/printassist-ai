$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$target = Join-Path $root 'data/manuals'
New-Item -ItemType Directory -Path $target -Force | Out-Null
foreach ($source in (Get-Content -Raw -LiteralPath (Join-Path $root 'data/sources.json') | ConvertFrom-Json)) {
    $destination = Join-Path $target $source.file
    $temporary = "$destination.tmp"
    Invoke-WebRequest -Uri $source.url -OutFile $temporary -TimeoutSec 60
    Move-Item -LiteralPath $temporary -Destination $destination -Force
}
