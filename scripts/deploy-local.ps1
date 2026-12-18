# Run on the machine that owns Docker Desktop. No inbound runner is needed.
$ErrorActionPreference = "Stop"
Push-Location (Split-Path $PSScriptRoot -Parent)
try {
    $endpoint = docker context inspect --format '{{.Endpoints.docker.Host}}'
    if ($LASTEXITCODE -ne 0 -or $env:DOCKER_HOST -or $endpoint -notmatch '^(npipe|unix)://') {
        throw "Select a local Docker context and clear DOCKER_HOST first."
    }
    docker compose config --quiet
    if ($LASTEXITCODE -ne 0) { throw "Invalid Compose configuration" }
    docker buildx build --target verify --output type=cacheonly .
    if ($LASTEXITCODE -ne 0) { throw "Container checks failed" }
    docker compose up --build --detach --wait --wait-timeout 120
    if ($LASTEXITCODE -ne 0) { throw "Check docker compose logs" }
    $response = Invoke-WebRequest -Uri "http://127.0.0.1:3210/terms" -UseBasicParsing -TimeoutSec 15
    if ($response.StatusCode -ne 200) { throw "Term gallery health check failed" }
    docker compose ps
    Write-Output "UIlingo is ready at http://localhost:3210"
} finally {
    Pop-Location
}
