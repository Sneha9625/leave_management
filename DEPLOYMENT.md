# Environment Variables for Vercel Deployment

## Required Environment Variables

Set these in your Vercel project settings (Settings → Environment Variables):

### Database
```
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>?retryWrites=true&w=majority
```

### Authentication
```
JWT_SECRET=your-super-secure-jwt-secret-key-here
JWT_EXPIRES_IN=7d
```

### Frontend URL (for CORS)
```
FRONTEND_URL=https://your-app-name.vercel.app
```

### API URL (for client)
```
VITE_API_URL=https://your-app-name.vercel.app/api
```

### Node Environment
```
NODE_ENV=production
```

## How to Set Up

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your project
3. Go to **Settings** → **Environment Variables**
4. Add each variable listed above
5. Make sure to add them for **Production**, **Preview**, and **Development** environments as needed

## MongoDB Atlas Setup

1. Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a database user with read/write permissions
3. Whitelist all IPs (0.0.0.0/0) for Vercel serverless functions
4. Get your connection string and add it as `MONGODB_URI`

## Important Notes

- Never commit `.env` files with real credentials to version control
- Use strong, unique values for `JWT_SECRET` in production
- The `VITE_API_URL` should point to your deployed Vercel URL
