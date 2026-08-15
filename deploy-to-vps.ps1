# ==============================================================================
# Khurram Car Deck - One-Click VPS Deploy Script (From Windows PowerShell)
# ==============================================================================

param(
    [Parameter(Mandatory=$true, HelpMessage="Enter your VPS IP or Hostname (e.g. 123.45.67.89 or vps.example.com)")]
    [string]$VpsHost,
    
    [Parameter(Mandatory=$false)]
    [string]$VpsUser = "root"
)

Write-Host "`n🚀 Deploying Khurram Car Deck to $VpsUser@$VpsHost..." -ForegroundColor Cyan

# 1. Create remote temporary directory
Write-Host "`n[1/3] Creating directory on VPS..." -ForegroundColor Yellow
ssh "$VpsUser@$VpsHost" "mkdir -p ~/khurramcardeck_deploy"

# 2. Upload project files via SCP
Write-Host "`n[2/3] Uploading files to VPS via SCP..." -ForegroundColor Yellow
scp -r index.html css js assets nginx.conf deploy.sh "$VpsUser@$VpsHost:~/khurramcardeck_deploy/"

# 3. Execute deploy.sh on VPS
Write-Host "`n[3/3] Executing automated Nginx & SSL setup on VPS..." -ForegroundColor Yellow
ssh "$VpsUser@$VpsHost" "cd ~/khurramcardeck_deploy && chmod +x deploy.sh && sudo ./deploy.sh"

Write-Host "`n✅ Deployment Complete! Visit: https://khurramcardeck.pk`n" -ForegroundColor Green
