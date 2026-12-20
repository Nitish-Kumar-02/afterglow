$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
if (!(Test-Path .env)) {
  $bytes = New-Object byte[] 48
  $rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
  $rng.GetBytes($bytes)
  $rng.Dispose()
  $secret = [Convert]::ToBase64String($bytes)
  (Get-Content .env.example -Raw).Replace('replace-with-random-secret',$secret) | Set-Content .env -Encoding ASCII
}
npm.cmd install
if ($LASTEXITCODE -ne 0) { throw 'npm install failed' }
npx.cmd prisma db push
if ($LASTEXITCODE -ne 0) { throw 'Database setup failed' }
npm.cmd run dev
