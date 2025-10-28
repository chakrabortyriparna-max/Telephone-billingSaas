<#
Simple helper to initialize a Git repo, commit all files, add a remote and push to GitHub.

Usage:
  1. Install Git if not already installed (see README or run winget command).
  2. Open PowerShell in the project root and run: .\push-to-github.ps1 -RemoteUrl "https://github.com/USERNAME/REPO.git"

Notes:
  - This script will check for git and abort if it's not available.
  - It will not store or read credentials. You will be prompted for auth on push if needed.
  - It uses the `main` branch name by default.
#>

param(
    [Parameter(Mandatory=$true)]
    [string]$RemoteUrl
)

function Abort([string]$msg){ Write-Host "ERROR: $msg" -ForegroundColor Red; exit 1 }

# Check git
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Abort "Git is not installed or not in PATH. Install Git before running this script."
}

Write-Host "Using remote: $RemoteUrl"

# Initialize repo if needed
if (-not (Test-Path .git)) {
    Write-Host "Initializing new git repository..."
    git init || Abort "git init failed"
} else {
    Write-Host "Repository already initialized."
}

Write-Host "Staging files..."
git add . || Abort "git add failed"

if (-not (git rev-parse --verify HEAD 2>$null)) {
    Write-Host "Creating initial commit..."
    git commit -m "Initial commit: Telephone Billing System" || Abort "git commit failed"
} else {
    Write-Host "Head exists — creating a new commit with current changes..."
    git commit -m "Update: project snapshot" -a || Write-Host "No changes to commit"
}

Write-Host "Setting main branch and adding remote..."
git branch -M main

try {
    git remote add origin $RemoteUrl -ErrorAction Stop
    Write-Host "Added remote origin -> $RemoteUrl"
} catch {
    Write-Host "Remote may already exist. Updating remote URL..."
    git remote set-url origin $RemoteUrl || Abort "Failed to set remote URL"
}

Write-Host "Pushing to origin/main (you may be prompted for credentials)..."
git push -u origin main || Abort "git push failed. Resolve authentication locally and re-run the push."

Write-Host "Push successful." -ForegroundColor Green
