import React from 'react';
import { Mail, CheckCircle2, Trash2, Reply, Calendar, User } from 'lucide-react';
import { ContactMessage } from '../../types';
import { GlassCard } from '../../components/ui/GlassCard';
import { contactService } from '../../services/api';

interface ManageMessagesProps {
  messages: ContactMessage[];
  onRefresh: () => void;
  onToast: (type: 'success' | 'error' | 'info', title: string, message: string) => void;
}

export const ManageMessages: React.FC<ManageMessagesProps> = ({ messages, onRefresh, onToast }) => {
  const handleMarkRead = async (id: number) => {
    try {
      await contactService.markMessageRead(id);
      onToast('success', 'Updated', 'Message marked as read.');
      onRefresh();
    } catch (err: any) {
      onToast('error', 'Error', err?.message || 'Could not update status.');
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this message?')) {
      try {
        await contactService.deleteMessage(id);
        onToast('success', 'Deleted', 'Message removed from inbox.');
        onRefresh();
      } catch (err: any) {
        onToast('error', 'Error', err?.message || 'Could not delete message.');
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
            Contact Messages & Inquiries ({messages.length})
          </h2>
          <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
            Inbound communications received from the portfolio contact form.
          </p>
        </div>
      </div>

      {messages.length === 0 ? (
        <GlassCard className="p-12 text-center text-slate-400 font-mono text-xs">
          <Mail className="w-8 h-8 mx-auto mb-3 text-slate-400 opacity-50" />
          <span>No messages in inbox yet. Test the contact form on the home page!</span>
        </GlassCard>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <GlassCard
              key={msg.id}
              className={`p-6 space-y-3 ${
                !msg.isRead ? 'border-l-4 border-l-indigo-500 bg-indigo-500/5' : ''
              }`}
              hoverEffect={false}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-amber-900/10 dark:border-white/10 text-xs font-mono">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold">
                    {msg.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white">{msg.name}</h4>
                    <a href={`mailto:${msg.email}`} className="text-indigo-600 dark:text-indigo-400 hover:underline">
                      {msg.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-slate-500">
                  {msg.createdAt && (
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(msg.createdAt).toLocaleString()}
                    </span>
                  )}
                </div>
              </div>

              {msg.subject && (
                <div className="font-display font-semibold text-sm text-slate-900 dark:text-white">
                  Subject: {msg.subject}
                </div>
              )}

              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
                {msg.message}
              </p>

              <div className="pt-3 border-t border-amber-900/10 dark:border-white/10 flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-2">
                  <a
                    href={`mailto:${msg.email}?subject=Re: ${encodeURIComponent(msg.subject || 'Portfolio Inquiry')}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500"
                  >
                    <Reply className="w-3.5 h-3.5" />
                    <span>Reply via Email</span>
                  </a>

                  {!msg.isRead && msg.id && (
                    <button
                      onClick={() => handleMarkRead(msg.id!)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-white/10 text-slate-800 dark:text-white hover:bg-slate-300"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Mark as Read</span>
                    </button>
                  )}
                </div>

                {msg.id && (
                  <button
                    onClick={() => handleDelete(msg.id!)}
                    className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-500/10"
                    title="Delete Message"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );
};
