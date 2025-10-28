# How to push this project to your GitHub repository

This repo includes a helper PowerShell script `push-to-github.ps1` that will init the repo (if needed), create a commit, add your remote, and push to `main`.

Preconditions
- Install Git for Windows (https://git-scm.com/downloads) or via winget:

```powershell
winget install --id Git.Git -e --source winget
```

Steps (manual)
1. Open PowerShell and change to the project directory:

```powershell
cd "C:\Users\chakr\OneDrive\Desktop\Telephone billing sys"
```

2. Initialize, commit and push (replace the URL with your repository's HTTPS remote):

```powershell
git init
git add .
git commit -m "Initial commit: Telephone Billing System"
git branch -M main
git remote add origin https://github.com/chakrabortyriparna-max/Telephone-billingSaas.git
git push -u origin main
```

Steps (helper script)
1. After installing Git, run the helper script and pass your repo URL:

```powershell
cd "C:\Users\chakr\OneDrive\Desktop\Telephone billing sys"
.\push-to-github.ps1 -RemoteUrl "https://github.com/chakrabortyriparna-max/Telephone-billingSaas.git"
```

Notes
- If your repo already exists and has commits, you may need to pull or force push depending on the current history — be careful with force pushing.
- The helper script will prompt for authentication on the push; credentials are handled locally by Git (or OS credential manager).
- If you'd prefer to use the GitHub CLI (`gh`), install it and run `gh auth login` then `gh repo create --source=. --remote=origin --push` to create and push in one flow.

If you want, after you install Git and run the helper script I can check the remote status here and update the todo list to mark the push as completed.
