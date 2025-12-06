# Upgrade Node.js to Work with Convex

## Current Issue
- Your Node.js version: v18.18.0
- Convex CLI requires: Node.js v20 or higher
- Error: `ReferenceError: File is not defined`

## Solution: Upgrade Node.js

### Option 1: Direct Install (Easiest)
1. **Download Node.js 20 LTS:**
   - Go to: https://nodejs.org/
   - Download the **LTS version** (v20.x.x)
   - Choose the Windows Installer (.msi)

2. **Install:**
   - Run the installer
   - It will replace your current Node.js v18
   - Follow the installation wizard

3. **Verify:**
   ```powershell
   node --version
   ```
   Should show: `v20.x.x`

4. **Run Convex:**
   ```powershell
   cd C:\Users\Ahmed\Desktop\ProjectCare\frontend
   npx convex dev
   ```

### Option 2: Use nvm-windows (If you want multiple versions)
1. **Download nvm-windows:**
   - Go to: https://github.com/coreybutler/nvm-windows/releases
   - Download `nvm-setup.exe`
   - **Run as Administrator**

2. **Install Node.js 20:**
   ```powershell
   nvm install 20
   nvm use 20
   ```

3. **Verify:**
   ```powershell
   node --version
   ```

4. **Run Convex:**
   ```powershell
   cd C:\Users\Ahmed\Desktop\ProjectCare\frontend
   npx convex dev
   ```

## After Upgrading

Once Node.js 20 is installed, run:
```powershell
cd C:\Users\Ahmed\Desktop\ProjectCare\frontend
npx convex dev
```

This will:
- ✅ Deploy all your functions (messages, nomadcare1, nomadcare2)
- ✅ Regenerate the API file
- ✅ Make your app work with Convex

## Quick Check
After upgrading, verify:
```powershell
node --version  # Should be v20.x.x
cd C:\Users\Ahmed\Desktop\ProjectCare\frontend
npx convex dev  # Should work without errors
```

