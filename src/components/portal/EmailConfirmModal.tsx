import React from 'react';
import { Mail, AlertCircle, X, Send, Loader2, ShieldCheck } from 'lucide-react';

interface EmailConfirmModalProps {
  isOpen: boolean;
  projectTitle: string;
  subject: string;
  phaseTitle: string;
  message: string;
  recipients: { name: string; email: string }[];
  gmailConnected: boolean;
  isSending: boolean;
  onConnectGmail: () => Promise<void>;
  onConfirmSend: () => Promise<void>;
  onCancel: () => void;
}

export default function EmailConfirmModal({
  isOpen,
  projectTitle,
  subject,
  phaseTitle,
  message,
  recipients,
  gmailConnected,
  isSending,
  onConnectGmail,
  onConfirmSend,
  onCancel,
}: EmailConfirmModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="email-confirm-title"
    >
      <div className="bg-white border border-[#E5E8EB] rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-[#1E3A5F] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Mail className="h-5 w-5 text-[#4FA3D1]" />
            <h3 id="email-confirm-title" className="font-serif font-bold text-lg">
              Confirm Email Notification
            </h3>
          </div>
          <button
            type="button"
            onClick={onCancel}
            disabled={isSending}
            className="text-white/70 hover:text-white transition-colors cursor-pointer"
            aria-label="Close confirmation dialog"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          <p className="text-sm text-[#2D3436] leading-relaxed">
            You are about to send an email notification from your Gmail account to{' '}
            <strong className="text-[#1E3A5F]">{recipients.length}</strong>{' '}
            {recipients.length === 1 ? 'participant' : 'participants'} of{' '}
            <strong className="text-[#1E3A5F]">{projectTitle}</strong>.
          </p>

          <div className="bg-[#FAFBFC] border border-[#E5E8EB] rounded-xl p-4 space-y-2 text-xs">
            <div>
              <span className="font-bold uppercase tracking-wider text-[#7A8A99]">Subject:</span>{' '}
              <span className="font-semibold text-[#1E3A5F]">{subject}</span>
            </div>
            {phaseTitle && (
              <div>
                <span className="font-bold uppercase tracking-wider text-[#7A8A99]">Phase:</span>{' '}
                <span className="font-semibold text-[#3D9A9E]">{phaseTitle}</span>
              </div>
            )}
            <div>
              <span className="font-bold uppercase tracking-wider text-[#7A8A99] block mb-1">
                Message Preview:
              </span>
              <p className="text-[#2D3436] whitespace-pre-wrap bg-white border border-[#E5E8EB] rounded-lg p-3 max-h-32 overflow-y-auto">
                {message}
              </p>
            </div>
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#7A8A99] block mb-2">
              Recipients ({recipients.length})
            </span>
            <div className="max-h-36 overflow-y-auto border border-[#E5E8EB] rounded-xl divide-y divide-[#E5E8EB]">
              {recipients.map((r) => (
                <div key={r.email} className="px-3 py-2 flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#2D3436]">{r.name}</span>
                  <span className="text-[#7A8A99]">{r.email}</span>
                </div>
              ))}
            </div>
          </div>

          {!gmailConnected && (
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-2.5 text-xs text-amber-900">
              <AlertCircle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
              <div className="space-y-2">
                <p>
                  Gmail sending authorization is required for this browser session before sending emails.
                </p>
                <button
                  type="button"
                  onClick={onConnectGmail}
                  disabled={isSending}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold uppercase tracking-wider text-[11px] transition-colors cursor-pointer"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Authorize Gmail Sending
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#FAFBFC] border-t border-[#E5E8EB] flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSending}
            className="px-4 py-2 rounded-lg border border-[#E5E8EB] bg-white hover:bg-[#F0F2F5] text-xs font-bold uppercase tracking-wider text-[#2D3436] transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirmSend}
            disabled={isSending || !gmailConnected || recipients.length === 0}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#3D9A9E] hover:bg-[#2F7D80] disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            {isSending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                Confirm & Send Emails
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
