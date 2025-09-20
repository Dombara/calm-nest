## MongoDB Atlas IP Whitelisting Guide

### Your Current Public IP: **152.59.13.250**

### Step-by-Step IP Whitelisting:

1. **Go to MongoDB Atlas Dashboard**
   - Visit: https://cloud.mongodb.com
   - Log in with your account

2. **Navigate to Network Access**
   - Click on "Network Access" in the left sidebar
   - This is where you manage IP whitelist

3. **Add Your IP Address**
   - Click "Add IP Address" button
   - You'll see options:
     - **Add Current IP Address** (recommended)
     - **Add IP Address** (manual entry)
     - **Allow Access from Anywhere** (0.0.0.0/0 - NOT recommended for production)

4. **Option A: Add Current IP (Recommended)**
   - Click "Add Current IP Address"
   - It should auto-detect: 152.59.13.250
   - Add description: "Development Machine"
   - Click "Confirm"

5. **Option B: Manual Entry**
   - Click "Add IP Address"
   - Enter: 152.59.13.250/32
   - Add description: "Development Machine"
   - Click "Confirm"

6. **Option C: Allow All (Development Only)**
   - Click "Add IP Address" 
   - Enter: 0.0.0.0/0
   - Add description: "Development - Allow All"
   - Click "Confirm"
   - ⚠️ **WARNING**: Only use this for development, never in production!

### After Adding IP:
- Wait 1-2 minutes for changes to propagate
- Your nodemon server will automatically reconnect
- You should see: "✅ MongoDB Connected" message

### Alternative: Test Connection
```powershell
cd backend
node test-connection.js
```

### If Still Having Issues:
- Check if you're behind a corporate firewall
- Try connecting from a different network
- Verify the MongoDB Atlas cluster is active
- Double-check username/password in connection string