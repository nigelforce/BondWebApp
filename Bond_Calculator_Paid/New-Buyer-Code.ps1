param([Parameter(Mandatory)] [ValidatePattern('^[A-Za-z0-9-]{1,50}$')] [string] $Reference)

$ErrorActionPreference = 'Stop'
$bytes = New-Object byte[] 32
$random = [Security.Cryptography.RandomNumberGenerator]::Create()
$sha = [Security.Cryptography.SHA256]::Create()
try {
  $random.GetBytes($bytes)
  $code = [BitConverter]::ToString($bytes).Replace('-', '').ToLowerInvariant()
  $hashBytes = $sha.ComputeHash([Text.Encoding]::UTF8.GetBytes($code))
  $hashText = [BitConverter]::ToString($hashBytes).Replace('-', '').ToLowerInvariant()
} finally {
  $random.Dispose()
  $sha.Dispose()
}

$sql = "INSERT INTO buyer_access (code_hash, payment_reference) VALUES ('$hashText', '$Reference');"
& npx.cmd wrangler d1 execute bond-buyer-access --remote --command $sql
if ($LASTEXITCODE -ne 0) { throw 'Code was not issued. Check the Wrangler error above.' }

Write-Host "Access code for ${Reference}: $code"
