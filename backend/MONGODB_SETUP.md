# Sukoon - MongoDB Atlas Setup Guide

## Quick Setup Steps

### 1. IP Address Whitelisting ⚠️ **REQUIRED**

To connect to MongoDB Atlas, you need to whitelist your IP address:

1. **Go to [MongoDB Atlas Dashboard](https://cloud.mongodb.com)**
2. **Log in with your MongoDB Atlas account**
3. **Select your project/cluster**
4. **Click "Network Access" in the left sidebar**
5. **Click "Add IP Address" button**
6. **Click "Add Current IP Address"** (or manually enter your IP)
7. **Add a description** (e.g., "Development Machine")
8. **Click "Confirm"**

> **Note**: If you have a dynamic IP address, you may need to update this periodically, or you can add `0.0.0.0/0` (allows access from anywhere - **NOT recommended for production**).

### 2. Database Configuration

The backend is already configured with your MongoDB Atlas connection string:

```
mongodb+srv://yash13506:yash9999@cluster0.wunlgcz.mongodb.net/sukoon
```

### 3. Environment Variables

Your `.env` file is already configured with:
- MongoDB Atlas connection string
- JWT secret
- CORS settings
- Server configuration

### 4. Test Connection

Run this command to test the MongoDB Atlas connection:

```powershell
cd backend
node test-connection.js
```

### 5. Start the Backend Server

Once IP whitelisting is complete:

```powershell
cd backend
npm start
```

## Troubleshooting

### Common Issues:

1. **IP Whitelist Error**: Add your IP address to MongoDB Atlas Network Access
2. **Authentication Failed**: Double-check username/password in connection string
3. **DNS/Network Error**: Check internet connection and MongoDB Atlas status

### Connection String Format:
```
mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>?options
```

### Your Configuration:
- **Username**: yash13506
- **Password**: yash9999
- **Cluster**: cluster0.wunlgcz.mongodb.net
- **Database**: sukoon

## Next Steps

After successful connection:
1. Start the backend server (`npm start`)
2. Start the frontend server (`npm run dev` in the calm-frontend folder)
3. Test user registration and authentication
4. Verify data is being stored in MongoDB Atlas

## Security Notes

- The connection string includes credentials - keep `.env` file secure
- Never commit actual credentials to version control
- Use environment variables for production deployments
- Consider using MongoDB Atlas App Services for additional security