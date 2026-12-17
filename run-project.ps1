param (
    [string]$NodePort = "5000",   
    [string]$CppPort = "8080",
    [string]$ReactPort = "3000",  
    [string]$ReactNativePort = "8081"
)

$LanIP = (Get-NetIPConfiguration | Where-Object { $_.IPv4DefaultGateway -ne $null }).IPv4Address.IPAddress
if (-not $LanIP) {
    $LanIP = "localhost"
}

$env:PORT=$NodePort
$env:MY_CPP_PORT=$CppPort
$env:REACT_PORT=$ReactPort
$env:REACT_NATIVE_PORT=$ReactNativePort

$env:MY_LAN_IP=$LanIP
$env:EXPO_PUBLIC_API_PORT=$NodePort

Set-Location "$PSScriptRoot"

# JWT_SECRET signs login tokens. Use the one from the environment or .env if set,
# otherwise generate a random secret for this run.
$envFileHasSecret = (Test-Path ".env") -and (Select-String -Path ".env" -Pattern '^JWT_SECRET=.+' -Quiet)
if (-not $env:JWT_SECRET -and -not $envFileHasSecret) {
    $bytes = New-Object byte[] 32
    [System.Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
    $env:JWT_SECRET = [Convert]::ToBase64String($bytes)
}

Write-Host "🚀 Starting Docker with Node Port: $env:PORT and LAN IP: $env:MY_LAN_IP..." -ForegroundColor Green

docker-compose --profile seed --ansi never up --build