param(
  [Parameter(Mandatory)] [string] $PreviewFolder,
  [Parameter(Mandatory)] [string] $PaidFolder
)

$ErrorActionPreference = 'Stop'
$source = (Resolve-Path -LiteralPath $PreviewFolder).Path
$destination = [IO.Path]::GetFullPath($PaidFolder)
if (Test-Path -LiteralPath $destination) {
  throw 'Choose a new folder for the paid copy.'
}
$html = Get-Content -LiteralPath (Join-Path $source 'public/index.html') -Raw -Encoding UTF8
if ($html -notmatch 'id="extra"[^>]*value="0"') {
  throw 'Use the latest calculator folder, where the extra payment starts at R0.'
}
$null = New-Item -ItemType Directory -Path $destination
Copy-Item -LiteralPath (Join-Path $source 'public') -Destination $destination -Recurse
Copy-Item -LiteralPath (Join-Path $source 'functions') -Destination $destination -Recurse
Remove-Item -LiteralPath (Join-Path $destination 'public/index.html')
Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'index.js') -Destination (Join-Path $destination 'functions/index.js')
Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'New-Buyer-Code.ps1'), (Join-Path $PSScriptRoot 'schema.sql') -Destination $destination
$module = 'export default ' + (ConvertTo-Json -InputObject $html -Compress) + ';'
[IO.File]::WriteAllText((Join-Path $destination 'calculator-page.js'), $module)
Write-Host "Paid copy prepared at $destination"
