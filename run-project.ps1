param (
    [string]$NodePort = "5000",
    [string]$CppPort = "8080",
    [string]$ReactPort = "3000"
)

$env:PORT=$NodePort
$env:MY_CPP_PORT=$CppPort
$env:REACT_PORT=$ReactPort
$env:EXPO_PUBLIC_API_PORT=$NodePort

Set-Location "$PSScriptRoot"

Write-Host "🚀 Starting Docker with Node Port: $env:PORT..." -ForegroundColor Green

docker-compose --profile seed --ansi never up --build