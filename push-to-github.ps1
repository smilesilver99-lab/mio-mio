<#
Usage:
  Open PowerShell in the project root and run:
    .\push-to-github.ps1 -Owner "smilesilver99-lab" -Repo "mio" -Public

This script will:
 - check for `git` and `gh` (GitHub CLI)
 - initialize a repo (if needed), create initial commit
 - create the remote repo via `gh` when available and push
 - if `gh` is missing it will print the commands you need to run manually
#>

param(
    [string]$Owner = "smilesilver99-lab",
    [string]$Repo = "mio",
    [switch]$Public
)

function ExitWithMessage($msg){ Write-Host $msg -ForegroundColor Yellow; exit 1 }

Write-Host "Checking for git..."
if (-not (Get-Command git -ErrorAction SilentlyContinue)){
    ExitWithMessage "git is not installed or not on PATH. Install Git for Windows and re-run the script. https://git-scm.com/download/win"
}

$gitVersion = git --version
Write-Host "Found: $gitVersion"

Write-Host "Checking repository state..."
if (-not (Test-Path .git)){
    Write-Host "Initializing git repository..."
    git init
} else {
    Write-Host ".git already exists"
}

Write-Host "Adding files and creating initial commit (if needed)..."
git add .
try{
    git commit -m "Initial commit"
} catch {
    Write-Host "No changes to commit or commit failed (ok to continue)."
}

git branch -M main

if (Get-Command gh -ErrorAction SilentlyContinue){
    Write-Host "GitHub CLI found. Creating repo $Owner/$Repo and pushing..."
    $vis = $Public.IsPresent ? "--public" : "--private"
    gh repo create "$Owner/$Repo" $vis --source=. --remote=origin --push --confirm
    if ($LASTEXITCODE -ne 0){ ExitWithMessage "gh repo create failed. Check GH auth (gh auth login)." }
    Write-Host "Pushed to https://github.com/$Owner/$Repo"
} else {
    Write-Host "GitHub CLI (gh) not found. I'll provide commands to run manually."
    Write-Host "Run these commands to add remote and push:"
    Write-Host "git remote add origin https://github.com/$Owner/$Repo.git"
    Write-Host "git push -u origin main"
    Write-Host "If the remote repo doesn't exist yet, create it at: https://github.com/new (Owner: $Owner, Name: $Repo)"
}

Write-Host "Done. Verify the repo on GitHub."
