<#
.SYNOPSIS
	Haven Food on Windows: builds www\zips.js (ZIP code -> USDA hardiness zone). Safe to re-run.  Author: kultrshok
.DESCRIPTION
	Does the same job as install.sh, for a Windows PC without bash or Docker.
	Uses the CSV files in data\ when they're there, otherwise downloads the 2023 USDA Plant Hardiness
	Zone Map ZIP listings (PRISM Climate Group, Oregon State University). Needs the internet this once,
	unless you pass -Offline with the CSVs already in data\.
	Then open www\index.html in Firefox, Chrome or Edge. No server needed.
.EXAMPLE
	powershell -ExecutionPolicy Bypass -File .\build-zips.ps1
.EXAMPLE
	powershell -ExecutionPolicy Bypass -File .\build-zips.ps1 -Offline
#>
[CmdletBinding()]
param(
	# use only the CSV files in data\, never the internet
	[switch]$Offline
)
$ErrorActionPreference = 'Stop'
Set-StrictMode -Version 2

$kitDir = $PSScriptRoot
$dataDir = Join-Path $kitDir 'data'
$zipsFile = Join-Path $kitDir 'www\zips.js'
$prismBaseUrl = 'https://prism.oregonstate.edu/phzm/data/2023'
# fixed names only: nothing from outside picks a path or a URL
$listings = @(
	@{ Name = 'phzm_us_zipcode_2023.csv'; Label = 'US'; Required = $true },
	@{ Name = 'phzm_hi_zipcode_2023.csv'; Label = 'Hawaii'; Required = $false },
	@{ Name = 'phzm_ak_zipcode_2023.csv'; Label = 'Alaska'; Required = $false }
)
$zipPattern = '^[0-9]{5}$'
$zonePattern = '^[0-9]{1,2}[ab]$'

# older Windows PowerShell defaults to old TLS versions that the download site refuses
[Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12

$workDir = Join-Path ([IO.Path]::GetTempPath()) ("haven-food-" + [guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $workDir | Out-Null

# Returns the path of one listing (from data\ or downloaded), or $null when there isn't one.
function Get-Listing([string]$listingName) {
	$localCopy = Join-Path $dataDir $listingName
	if ((Test-Path -LiteralPath $localCopy -PathType Leaf) -and ((Get-Item -LiteralPath $localCopy).Length -gt 0)) {
		return $localCopy
	}
	if ($Offline) { return $null }
	$downloadPath = Join-Path $workDir $listingName
	try {
		Invoke-WebRequest -Uri "$prismBaseUrl/$listingName" -OutFile $downloadPath -UseBasicParsing -TimeoutSec 120
		return $downloadPath
	} catch {
		return $null
	}
}

try {
	Write-Host '== ZIP zone table'
	$zoneByZip = [ordered]@{}
	$haveUsListing = $false
	foreach ($listing in $listings) {
		$listingPath = Get-Listing $listing.Name
		if (-not $listingPath) {
			if ($listing.Required) { break }
			Write-Warning "No $($listing.Label) listing. $($listing.Label) ZIPs will ask for a zone by hand."
			continue
		}
		if ($listing.Required) { $haveUsListing = $true }
		$rows = Import-Csv -LiteralPath $listingPath
		$columns = @($rows | Select-Object -First 1 | ForEach-Object { $_.PSObject.Properties.Name })
		$zipColumn = $columns | Where-Object { $_.Trim().ToLower() -in @('zipcode', 'zip') } | Select-Object -First 1
		$zoneColumn = $columns | Where-Object { $_.Trim().ToLower() -eq 'zone' } | Select-Object -First 1
		if (-not $zipColumn -or -not $zoneColumn) { throw "Header not recognised in $($listing.Name): $($columns -join ',')" }
		foreach ($row in $rows) {
			$zip = ([string]$row.$zipColumn).Trim().PadLeft(5, '0')
			$zone = ([string]$row.$zoneColumn).Trim()
			# only 5-digit ZIPs and zones like 9b get through, so nothing odd in a CSV can reach the page
			if ($zip -match $zipPattern -and $zone -match $zonePattern) { $zoneByZip[$zip] = $zone }
		}
	}

	if ($haveUsListing) {
		$builder = New-Object System.Text.StringBuilder
		[void]$builder.Append('window.HF_ZIPS={')
		$first = $true
		foreach ($zip in $zoneByZip.Keys) {
			if (-not $first) { [void]$builder.Append(',') }
			[void]$builder.Append('"').Append($zip).Append('":"').Append($zoneByZip[$zip]).Append('"')
			$first = $false
		}
		[void]$builder.Append("};`n")
		# UTF-8 without a byte-order mark, the same bytes install.sh writes
		[IO.File]::WriteAllText($zipsFile, $builder.ToString(), (New-Object System.Text.UTF8Encoding($false)))
		Write-Host "$($zoneByZip.Count) ZIP codes kept"
		Write-Host "Built www\zips.js"
	} else {
		Write-Warning 'Could not get the US ZIP listing. ZIP lookup will find the state only; the zone picker still works.'
		if (-not (Test-Path -LiteralPath $zipsFile)) {
			[IO.File]::WriteAllText($zipsFile, "window.HF_ZIPS=null;`n", (New-Object System.Text.UTF8Encoding($false)))
		}
	}
	Write-Host ''
	Write-Host "Next: open $(Join-Path $kitDir 'www\index.html') in Firefox, Chrome or Edge."
} finally {
	Remove-Item -LiteralPath $workDir -Recurse -Force -ErrorAction SilentlyContinue
}
