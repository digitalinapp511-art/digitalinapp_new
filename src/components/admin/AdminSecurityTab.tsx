"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  KeyRound,
  Lock,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import type { SecurityAuditEntry } from "@/server/security/adminSecurity";

interface SecurityStatus {
  email: string;
  totpEnabled: boolean;
  totpSecret: string;
  otpauthUri: string;
  tokenVersion: number;
  auditLogs: SecurityAuditEntry[];
}

export default function AdminSecurityTab({
  onToast,
}: {
  onToast: (msg: string) => void;
}) {
  const router = useRouter();
  const [status, setStatus] = useState<SecurityStatus | null>(null);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [totpCode, setTotpCode] = useState("");

  const fetchSecurity = async () => {
    const res = await fetch("/api/admin/security");
    if (res.ok) {
      return (await res.json()) as SecurityStatus;
    }
    return null;
  };

  useEffect(() => {
    let active = true;
    fetch("/api/admin/security")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data) setStatus(data);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  async function refreshSecurity() {
    const data = await fetchSecurity();
    if (data) setStatus(data);
  }

  async function handleChangePassword(e: FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/security", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "change-password",
        currentPassword,
        newPassword,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      onToast(data.error || "Failed to update password");
      return;
    }
    setCurrentPassword("");
    setNewPassword("");
    onToast("Password rotated and old tokens invalidated");
    void refreshSecurity();
  }

  async function handleEnableTotp(e: FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/security", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "enable-totp", code: totpCode }),
    });
    const data = await res.json();
    if (!res.ok) {
      onToast(data.error || "Invalid 2FA code");
      return;
    }
    setTotpCode("");
    onToast("Google Authenticator 2FA is now active");
    void refreshSecurity();
  }

  async function handleDisableTotp() {
    const res = await fetch("/api/admin/security", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "disable-totp" }),
    });
    if (res.ok) {
      onToast("Reverted to Security PIN 2nd factor");
      void refreshSecurity();
    }
  }

  async function handleRotateSecret() {
    const res = await fetch("/api/admin/security", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "rotate-totp" }),
    });
    if (res.ok) {
      onToast("Generated a fresh 2FA secret key");
      void refreshSecurity();
    }
  }

  async function handleRevokeAll() {
    const res = await fetch("/api/admin/security", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "revoke-sessions" }),
    });
    if (res.ok) {
      router.push("/admin/login");
      router.refresh();
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Password Rotation */}
        <form
          onSubmit={handleChangePassword}
          className="glass-panel space-y-4 rounded-2xl p-6"
        >
          <div className="flex items-center gap-2.5 border-b border-white/10 pb-3">
            <Lock className="h-5 w-5 text-fuchsia-300" />
            <div>
              <h3 className="font-display text-lg font-bold text-white">
                Rotate Admin Password
              </h3>
              <p className="text-xs text-slate-400">
                Requires 12+ characters with uppercase, lowercase, number, and symbol.
              </p>
            </div>
          </div>

          <input
            type="password"
            required
            placeholder="Current Password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full rounded-xl border border-white/12 bg-[#070314] px-3.5 py-2.5 text-sm text-white"
          />
          <input
            type="password"
            required
            placeholder="New Strong Password (12+ chars)"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full rounded-xl border border-white/12 bg-[#070314] px-3.5 py-2.5 text-sm text-white"
          />

          <button
            type="submit"
            className="btn-logo-gradient rounded-xl px-5 py-2.5 text-xs font-bold"
          >
            Update Password &amp; Invalidate Old Tokens
          </button>
        </form>

        {/* TOTP 2FA */}
        <div className="glass-panel space-y-4 rounded-2xl p-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2.5">
              <KeyRound className="h-5 w-5 text-fuchsia-300" />
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  Google Authenticator (TOTP 2FA)
                </h3>
                <p className="text-xs text-slate-400">
                  {status?.totpEnabled
                    ? "Active: Rolling 30-second Authenticator code required on login."
                    : "Currently using static Security PIN. Bind Authenticator for rolling codes."}
                </p>
              </div>
            </div>
            <span
              className={`rounded-full border px-2.5 py-1 font-mono text-[10px] font-bold uppercase ${
                status?.totpEnabled
                  ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
                  : "border-amber-400/40 bg-amber-400/15 text-amber-200"
              }`}
            >
              {status?.totpEnabled ? "2FA Active" : "PIN Mode"}
            </span>
          </div>

          {status && (
            <div className="rounded-xl border border-white/10 bg-black/40 p-3.5 text-xs">
              <div className="font-mono text-[10px] text-slate-400 uppercase">
                Manual Setup Key (Base32)
              </div>
              <div className="mt-1 font-mono text-sm font-bold break-all text-fuchsia-300">
                {status.totpSecret}
              </div>
              <div className="mt-2 truncate font-mono text-[10px] text-slate-500">
                {status.otpauthUri}
              </div>
            </div>
          )}

          {!status?.totpEnabled ? (
            <form onSubmit={handleEnableTotp} className="flex flex-wrap gap-2">
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                required
                placeholder="Enter 6-digit app code"
                value={totpCode}
                onChange={(e) =>
                  setTotpCode(e.target.value.replace(/\D/g, "").slice(0, 6))
                }
                className="flex-1 rounded-xl border border-white/12 bg-[#070314] px-3.5 py-2.5 font-mono text-sm text-white"
              />
              <button
                type="submit"
                className="rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-bold text-slate-950"
              >
                Verify &amp; Activate 2FA
              </button>
              <button
                type="button"
                onClick={handleRotateSecret}
                className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-xs text-slate-300"
              >
                <RefreshCw className="h-3.5 w-3.5" /> New Secret
              </button>
            </form>
          ) : (
            <button
              type="button"
              onClick={handleDisableTotp}
              className="rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-2.5 text-xs font-semibold text-amber-200"
            >
              Switch Back to Static Security PIN
            </button>
          )}
        </div>
      </div>

      {/* Session Panic Revoke */}
      <div className="glass-panel flex flex-col items-start justify-between gap-4 rounded-2xl border border-rose-500/30 p-6 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-rose-400" />
          <div>
            <h3 className="font-display text-base font-bold text-white">
              Global Session Kill-Switch (Token Version #{status?.tokenVersion ?? 1})
            </h3>
            <p className="text-xs text-slate-400">
              Immediately invalidates all active admin cookies across every browser and device.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleRevokeAll}
          className="shrink-0 rounded-xl border border-rose-500/50 bg-rose-500/15 px-4 py-2.5 text-xs font-bold text-rose-200 hover:bg-rose-500/25"
        >
          Revoke All Sessions &amp; Sign Out
        </button>
      </div>

      {/* Security Audit Log */}
      <div className="glass-panel rounded-2xl p-6">
        <div className="mb-4 flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-fuchsia-300" />
          <h3 className="font-display text-lg font-bold text-white">
            Authentication &amp; Security Audit Log
          </h3>
        </div>
        {!status?.auditLogs.length ? (
          <p className="text-xs text-slate-400">No security events recorded in this server cycle yet.</p>
        ) : (
          <div className="divide-y divide-white/10 text-xs">
            {status.auditLogs.slice(0, 15).map((log) => (
              <div
                key={log.id}
                className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row sm:items-center"
              >
                <div>
                  <span className="font-mono font-bold text-fuchsia-300">
                    [{log.event}]
                  </span>{" "}
                  <span className="text-white">{log.email}</span> —{" "}
                  <span className="text-slate-300">{log.detail}</span>
                </div>
                <div className="font-mono text-[11px] text-slate-400">
                  {log.ip} • {new Date(log.timestamp).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
