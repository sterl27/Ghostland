# Supabase Authentication Setup - Ghostland

## ✅ Connection Status: CONNECTED

Your Ghostland application is now successfully connected to Supabase Auth!

---

## 🔑 Configuration Details

### Environment Variables (`.env.local`)
```bash
VITE_SUPABASE_URL=https://xexzplnyzblflucfvbwt.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Supabase Project
- **Project Name**: Integrate React UI Deployment
- **Project ID**: xexzplnyzblflucfvbwt
- **Region**: us-east-2
- **Status**: ACTIVE_HEALTHY
- **Database Version**: PostgreSQL 17.6.1

---

## 🎯 What's Already Set Up

### 1. **Supabase Client** (`src/lib/supabase.ts`)
- ✅ Configured with environment variables
- ✅ Error handling for missing credentials
- ✅ Ready to use across the application

### 2. **Authentication Context** (`src/contexts/AuthContext.tsx`)
Provides the following features:
- ✅ User state management
- ✅ Session handling
- ✅ Email/Password authentication
- ✅ Google OAuth integration
- ✅ GitHub OAuth integration
- ✅ Auto-refresh on auth state changes

### 3. **Auth Modal Component** (`src/app/components/AuthModal.tsx`)
A beautiful, fully-featured authentication UI with:
- ✅ Sign in / Sign up toggle
- ✅ Email & password forms
- ✅ Google OAuth button
- ✅ GitHub OAuth button
- ✅ Form validation
- ✅ Error handling
- ✅ Loading states
- ✅ Smooth animations (Framer Motion)
- ✅ Dark theme styling

### 4. **App Integration** (`src/main.tsx`)
- ✅ AuthProvider wraps the entire application
- ✅ Auth state available throughout the app

---

## 🚀 Authentication Features Enabled

### Email Authentication
```typescript
// Sign up
const { error } = await signUp(email, password);

// Sign in
const { error } = await signIn(email, password);

// Sign out
await signOut();
```

### OAuth Providers
```typescript
// Google Sign In
const { error } = await signInWithGoogle();

// GitHub Sign In
const { error } = await signInWithGitHub();
```

### Configuration (from `supabase/config.toml`)
- ✅ Email signup enabled
- ✅ Email confirmations disabled (for development)
- ✅ Google OAuth configured
- ✅ GitHub OAuth configured
- ✅ JWT expiry: 1 hour
- ✅ Site URL: http://localhost:5173

---

## 📝 How to Use Auth in Your Components

### 1. Import the Auth Hook
```typescript
import { useAuth } from '@/contexts/AuthContext';
```

### 2. Access Auth State and Methods
```typescript
function MyComponent() {
  const { user, session, loading, signIn, signOut } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (user) {
    return (
      <div>
        <p>Welcome, {user.email}!</p>
        <button onClick={signOut}>Sign Out</button>
      </div>
    );
  }

  return <div>Please sign in</div>;
}
```

### 3. Show the Auth Modal
```typescript
import { AuthModal } from '@/app/components/AuthModal';
import { useState } from 'react';

function App() {
  const [showAuthModal, setShowAuthModal] = useState(false);

  return (
    <>
      <button onClick={() => setShowAuthModal(true)}>
        Sign In
      </button>
      
      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)} 
      />
    </>
  );
}
```

---

## 🔐 Setting Up OAuth Providers (Production)

### Google OAuth
1. Go to [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
2. Create OAuth 2.0 Client ID (Web application)
3. Add authorized redirect URI:
   ```
   https://xexzplnyzblflucfvbwt.supabase.co/auth/v1/callback
   ```
4. Set in Supabase Dashboard > Authentication > Providers

### GitHub OAuth
1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Create a new OAuth App
3. Set callback URL:
   ```
   https://xexzplnyzblflucfvbwt.supabase.co/auth/v1/callback
   ```
4. Set in Supabase Dashboard > Authentication > Providers

---

## 🧪 Testing Authentication

### Local Development
1. **Dev server is running**: http://localhost:5173
2. **Test email auth**:
   - Click "Sign Up" in your auth modal
   - Enter email and password
   - User will be created immediately (confirmations disabled for dev)

3. **Test OAuth** (requires provider setup):
   - Click "Continue with Google" or "Continue with GitHub"
   - Complete OAuth flow
   - User will be redirected back to your app

### Check Auth State
Open browser console and run:
```javascript
// Get current session
const { data } = await window.supabase.auth.getSession();
console.log(data.session);

// Get current user
const { data: { user } } = await window.supabase.auth.getUser();
console.log(user);
```

---

## 📊 Database Tables

Supabase Auth automatically creates these tables in the `auth` schema:
- `auth.users` - User accounts
- `auth.sessions` - Active sessions
- `auth.identities` - OAuth provider identities
- `auth.refresh_tokens` - Refresh tokens

You can query user data in your app:
```typescript
// Get current user
const { data: { user } } = await supabase.auth.getUser();

// User object contains:
// - id (UUID)
// - email
// - created_at
// - user_metadata (custom data)
// - app_metadata
```

---

## 🛠️ Common Tasks

### Add User Metadata
```typescript
const { error } = await supabase.auth.updateUser({
  data: { 
    display_name: 'John Doe',
    avatar_url: 'https://...'
  }
});
```

### Password Reset
```typescript
const { error } = await supabase.auth.resetPasswordForEmail(email, {
  redirectTo: 'http://localhost:5173/reset-password'
});
```

### Email Verification
```typescript
const { error } = await supabase.auth.resend({
  type: 'signup',
  email: 'user@example.com'
});
```

---

## 🔍 Debugging

### Check Environment Variables
```bash
# In your terminal
echo $VITE_SUPABASE_URL
echo $VITE_SUPABASE_ANON_KEY
```

### View Auth Logs
1. Go to [Supabase Dashboard](https://supabase.com/dashboard/project/xexzplnyzblflucfvbwt)
2. Navigate to Authentication > Logs
3. See all auth events in real-time

### Common Issues
1. **"Invalid API key"**: Check `.env.local` is loaded (restart dev server)
2. **OAuth redirect fails**: Verify callback URLs match exactly
3. **Email not sending**: Check Inbucket at http://localhost:54324 (local dev)

---

## 📚 Next Steps

1. **Customize the Auth Modal**: Edit `src/app/components/AuthModal.tsx`
2. **Add Protected Routes**: Create a route guard component
3. **User Profiles**: Create a `profiles` table linked to `auth.users`
4. **Row Level Security**: Add RLS policies to protect user data
5. **Social Providers**: Add more OAuth providers (Twitter, Discord, etc.)

---

## 🔗 Useful Links

- [Supabase Dashboard](https://supabase.com/dashboard/project/xexzplnyzblflucfvbwt)
- [Supabase Auth Docs](https://supabase.com/docs/guides/auth)
- [Supabase JS Client Docs](https://supabase.com/docs/reference/javascript/auth-signup)
- [Row Level Security Guide](https://supabase.com/docs/guides/auth/row-level-security)

---

## ✨ You're All Set!

Your Ghostland app is now connected to Supabase Auth. Users can:
- ✅ Sign up with email/password
- ✅ Sign in with email/password
- ✅ Sign in with Google (when configured)
- ✅ Sign in with GitHub (when configured)
- ✅ Sign out
- ✅ Maintain persistent sessions

Happy coding! 🚀
