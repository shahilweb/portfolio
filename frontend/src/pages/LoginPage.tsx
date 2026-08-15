import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, User, ArrowLeft, Loader2, KeyRound } from 'lucide-react';
import { authService } from '../services/api';
import { GlassCard } from '../components/ui/GlassCard';

interface LoginPageProps {
  onSuccess: () => void;
  onBack: () => void;
  onToast: (type: 'success' | 'error' | 'info', title: string, message: string) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onSuccess, onBack, onToast }) => {
  const [usernameOrEmail, setUsernameOrEmail] = useState('admin');
  const [password, setPassword] = useState('Admin@12345');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await authService.login({ usernameOrEmail, password });
      onToast('success', 'Authenticated', 'Welcome back, Shahil!');
      onSuccess();
    } catch (err: any) {
      onToast('error', 'Authentication Failed', err?.message || 'Invalid username or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden bg-transparent">
      
      {/* Glow Effects */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        <GlassCard className="p-8 sm:p-10 shadow-2xl" glow glowColor="violet">
          
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 hover:text-slate-900 dark:hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Portfolio</span>
          </button>

          <div className="text-center space-y-2 mb-8">
            <div className="w-14 h-14 rounded-2xl bg-violet-500/10 dark:bg-violet-500/15 text-violet-700 dark:text-violet-200 border border-violet-500/25 dark:border-violet-400/30 flex items-center justify-center mx-auto shadow-lg">
              <Shield className="w-7 h-7" />
            </div>
            <h2 className="text-2xl font-display font-extrabold text-slate-900 dark:text-white">
              Admin CMS Portal
            </h2>
            <p className="text-xs font-mono text-slate-500 dark:text-violet-300/70">
              JWT-Protected Management Dashboard
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-mono font-semibold text-violet-200">
                Username or Email
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={usernameOrEmail}
                  onChange={(e) => setUsernameOrEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.045] border border-violet-500/20 text-white text-sm focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-400/25 transition-all"
                  placeholder="admin"
                />
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono font-semibold text-violet-200">
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.045] border border-violet-500/20 text-white text-sm focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-400/25 transition-all"
                  placeholder="••••••••••••"
                />
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              </div>
            </div>

            <div className="p-3 rounded-xl bg-violet-500/10 border border-violet-500/20 text-[11px] font-mono text-violet-200">
              <div className="flex items-center gap-1.5 font-bold mb-0.5">
                <KeyRound className="w-3.5 h-3.5 text-violet-400" />
                <span>Default Credentials:</span>
              </div>
              <div>User: <code className="font-bold text-white">admin</code> | Pass: <code className="font-bold text-white">Admin@12345</code></div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-violet-600 via-purple-600 to-violet-500 text-white hover:from-violet-500 hover:to-purple-500 shadow-lg shadow-violet-500/25 transition-all flex items-center justify-center gap-2 border border-violet-400/30 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Verifying Session...</span>
                </>
              ) : (
                <span>Authenticate Session</span>
              )}
            </button>
          </form>

        </GlassCard>
      </motion.div>
    </div>
  );
};



