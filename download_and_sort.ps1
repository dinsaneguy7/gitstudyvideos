param(
  [string]$RunId = ""
)

$Repo = "dinsaneguy7/gitstudyvideos"
$OutputRoot = "G:\My Drive\supoclip_output"
$QueuePath = "G:\My Drive\supoclip_colab\render_queue.json"
$TempDir = Join-Path $env:TEMP "gh_reel_artifacts_$(Get-Date -Format 'yyyyMMdd_HHmmss')"

if (-not $RunId) {
  $RunId = (gh run list -R $Repo -L 1 --json databaseId -q ".[0].databaseId")
}

$artifacts = @(gh api "repos/$Repo/actions/runs/$RunId/artifacts" --paginate --jq ".artifacts[].name")
$total = $artifacts.Count
Write-Host "Found $total artifacts in run $RunId"

$queueMap = @{}
if (Test-Path $QueuePath) {
  $q = Get-Content $QueuePath -Raw | ConvertFrom-Json
  foreach ($item in $q) {
    $queueMap[$item.compId] = $item.outputRelPath
  }
}

New-Item -ItemType Directory -Force -Path $TempDir | Out-Null

$i = 0
foreach ($name in $artifacts) {
  $i++
  if ($queueMap.ContainsKey($name)) {
    $expectedDest = Join-Path $OutputRoot ($queueMap[$name] -replace '/', '\')
    if (Test-Path $expectedDest) {
      Write-Host "[$i/$total] $name already in Drive, skipping."
      continue
    }
  }
  Write-Host "[$i/$total] Downloading $name..." -NoNewline
  $subDir = Join-Path $TempDir $name
  New-Item -ItemType Directory -Force -Path $subDir | Out-Null

  Push-Location $subDir
  try {
    gh run download $RunId -R $Repo -n $name
  } finally {
    Pop-Location
  }

  $mp4 = Get-ChildItem $subDir -Recurse -Filter "*.mp4" | Select-Object -First 1
  if ($mp4) {
    $mb = [math]::Round($mp4.Length / 1MB, 2)
    $compId = [System.IO.Path]::GetFileNameWithoutExtension($mp4.Name)
    if ($queueMap.ContainsKey($compId)) {
      $dest = Join-Path $OutputRoot ($queueMap[$compId] -replace '/', '\')
    } else {
      $dest = Join-Path $OutputRoot "IT248_IT_Entrepreneurship_and_Management\$($mp4.Name)"
    }
    New-Item -ItemType Directory -Force -Path (Split-Path $dest -Parent) | Out-Null
    Move-Item $mp4.FullName -Destination $dest -Force
    Write-Host " Done ($mb MB) -> $dest"
  } else {
    Write-Host " (no .mp4 found)"
  }
}

Remove-Item $TempDir -Recurse -Force -ErrorAction SilentlyContinue
Write-Host "All $total artifacts downloaded and sorted!"
