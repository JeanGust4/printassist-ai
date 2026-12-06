$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$runtime = Join-Path $root 'runtime/ollama'
$cli = Join-Path $runtime 'bin/ollama.exe'
if (!(Test-Path -LiteralPath $cli)) {
    throw 'O Ollama portátil não está presente. Use o Ollama local conforme o README.'
}
$env:OLLAMA_MODELS = Join-Path $runtime 'models'
$env:OLLAMA_NO_CLOUD = '1'
$env:OLLAMA_HOST = '127.0.0.1:11434'
$env:OLLAMA_MAX_LOADED_MODELS = '1'
$env:OLLAMA_NUM_PARALLEL = '1'
$env:OLLAMA_CONTEXT_LENGTH = '2048'
$version = 'http://127.0.0.1:11434/api/version'
try {
    $null = Invoke-RestMethod -Uri $version -TimeoutSec 2
    Write-Output 'Já existe um serviço Ollama na porta 11434. Confira se ele usa os modelos locais.'
    exit 0
} catch {
    $service = Start-Process -FilePath $cli -ArgumentList 'serve' -WindowStyle Hidden -PassThru
}
try {
    for ($attempt = 0; $attempt -lt 12; $attempt++) {
        if ($service.HasExited) { throw 'O processo do Ollama encerrou.' }
        try { $null = Invoke-RestMethod -Uri $version -TimeoutSec 2; Write-Output 'Ollama pronto em localhost:11434.'; exit 0 }
        catch { Start-Sleep -Milliseconds 500 }
    }
    throw 'O Ollama não respondeu em localhost:11434.'
} catch {
    if (!$service.HasExited) { Stop-Process -Id $service.Id }
    throw
}
