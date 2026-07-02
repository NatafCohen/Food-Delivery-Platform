param (
    [string]$NodePort = "5000",
    [string]$CppPort = "8080",
    [string]$ReactPort = "3000",
    [string]$ReactNativePort = "8081"
)

$LanIP = (Get-NetIPAddress -InterfaceAlias "Wi-Fi" -AddressFamily IPv4 -ErrorAction SilentlyContinue).IPAddress
if (-not $LanIP) {
    $LanIP = (Get-NetIPAddress -InterfaceAlias "Ethernet" -AddressFamily IPv4 -ErrorAction SilentlyContinue).IPAddress
}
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

Write-Host "🚀 Starting Docker with Node Port: $env:PORT..." -ForegroundColor Green

docker-compose --profile seed --ansi never up --build