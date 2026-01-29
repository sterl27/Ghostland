import { useAuth } from '@/contexts/AuthContext';
import { useState } from 'react';
import { AuthModal } from './AuthModal';

/**
 * Simple component to test Supabase Auth connection
 * Add this to your App.tsx to test authentication
 */
export function AuthTest() {
  const { user, session, loading, signOut } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);

  if (loading) {
    return (
      <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
        <p className="text-yellow-400">Loading auth state...</p>
      </div>
    );
  }

  return (
    <div className="p-6 bg-neutral-900 border border-neutral-800 rounded-xl space-y-4">
      <h2 className="text-xl font-bold text-white">🔐 Supabase Auth Test</h2>
      
      {user ? (
        <div className="space-y-3">
          <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
            <p className="text-green-400 font-semibold mb-2">✅ Connected!</p>
            <div className="text-sm text-neutral-300 space-y-1">
              <p><strong>User ID:</strong> {user.id}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Provider:</strong> {user.app_metadata.provider || 'email'}</p>
              <p><strong>Created:</strong> {new Date(user.created_at).toLocaleString()}</p>
            </div>
          </div>
          
          {session && (
            <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
              <p className="text-blue-400 font-semibold mb-2">Session Info</p>
              <div className="text-sm text-neutral-300 space-y-1">
                <p><strong>Expires:</strong> {new Date(session.expires_at! * 1000).toLocaleString()}</p>
                <p><strong>Token Type:</strong> {session.token_type}</p>
              </div>
            </div>
          )}
          
          <button
            onClick={signOut}
            className="w-full px-4 py-2 bg-red-600 hover:bg-red-500 text-white font-medium rounded-lg transition-colors"
          >
            Sign Out
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="p-4 bg-neutral-800 border border-neutral-700 rounded-lg">
            <p className="text-neutral-400">No user signed in</p>
          </div>
          
          <button
            onClick={() => setShowAuthModal(true)}
            className="w-full px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-medium rounded-lg transition-all"
          >
            Sign In / Sign Up
          </button>
        </div>
      )}
      
      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)} 
      />
    </div>
  );
}
