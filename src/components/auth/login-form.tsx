"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { toast } from 'sonner';
import {
  Loader2,
  ShieldCheck,
  ArrowRight,
  School,
  GraduationCap,
  User,
  HeartHandshake,
  KeyRound,
  Sparkles,
  Check,
} from 'lucide-react';
import { getFirebaseAuth, getFirebaseConfigDiagnostics } from '@/lib/firebase';
import { storePortalToken } from '@/lib/portal-session';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface DemoAccount {
  id: string;
  name: string;
  roleLabel: string;
  roleTag: string;
  email: string;
  defaultPassword: string;
  bypassToken: string;
  icon: typeof ShieldCheck;
  themeColor: string;
  badgeClass: string;
  avatarClass: string;
}

const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    id: 'super-admin',
    name: 'Super Administrator',
    roleLabel: 'Super Admin',
    roleTag: 'Pusat / Kemenag',
    email: 'ptspmanhst@gmail.com',
    defaultPassword: 'Password123!',
    bypassToken: 'dev-bypass-token-ptspmanhst',
    icon: ShieldCheck,
    themeColor: 'purple',
    badgeClass: 'bg-purple-100 text-purple-800 border-purple-200',
    avatarClass: 'bg-purple-600 text-white',
  },
  {
    id: 'school-admin',
    name: 'Dr. H. Ahmad Fauzi, M.Pd',
    roleLabel: 'Admin Madrasah',
    roleTag: 'Kepala Sekolah',
    email: 'ahmad.fauzi@pradita.sch.id',
    defaultPassword: 'Password123!',
    bypassToken: 'dev-bypass-token-admin',
    icon: School,
    themeColor: 'blue',
    badgeClass: 'bg-blue-100 text-blue-800 border-blue-200',
    avatarClass: 'bg-blue-600 text-white',
  },
  {
    id: 'teacher',
    name: 'Siti Rahma, S.Pd',
    roleLabel: 'Guru Pengampu',
    roleTag: 'Tenaga Pendidik',
    email: 'siti.rahma@pradita.sch.id',
    defaultPassword: 'Password123!',
    bypassToken: 'dev-bypass-token-teacher',
    icon: GraduationCap,
    themeColor: 'emerald',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    avatarClass: 'bg-emerald-600 text-white',
  },
  {
    id: 'student',
    name: 'Budi Santoso',
    roleLabel: 'Siswa / Murid',
    roleTag: 'Kelas X-A',
    email: 'budi.student@pradita.sch.id',
    defaultPassword: 'Password123!',
    bypassToken: 'dev-bypass-token-student',
    icon: User,
    themeColor: 'amber',
    badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
    avatarClass: 'bg-amber-600 text-white',
  },
  {
    id: 'parent',
    name: 'H. Rahmat Santoso',
    roleLabel: 'Orang Tua / Wali',
    roleTag: 'Wali Murid Budi',
    email: 'orangtua.budi@pradita.sch.id',
    defaultPassword: 'Password123!',
    bypassToken: 'dev-bypass-token-parent',
    icon: HeartHandshake,
    themeColor: 'rose',
    badgeClass: 'bg-rose-100 text-rose-800 border-rose-200',
    avatarClass: 'bg-rose-600 text-white',
  },
];

export function LoginForm() {
  const router = useRouter();
  const [selectedAccount, setSelectedAccount] = useState<string>('super-admin');
  const [email, setEmail] = useState('ptspmanhst@gmail.com');
  const [password, setPassword] = useState('Password123!');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'quick' | 'manual'>('quick');

  const diagnostics = getFirebaseConfigDiagnostics();
  const firebaseReady = diagnostics.isConfigured;

  // Perform backend session creation
  async function performSessionLogin(tokenToUse: string, displayName: string) {
    setLoading(true);
    try {
      const response = await fetch('/api/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: tokenToUse }),
      });

      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(body?.error ?? 'Gagal membuat sesi login');
      }

      const data: any = await response.json();
      const sessionJwt = data.token;
      await storePortalToken(sessionJwt || tokenToUse);
      toast.success(`Selamat datang kembali, ${displayName}!`);
      const targetUrl = sessionJwt
        ? `/dashboard?session=${encodeURIComponent(sessionJwt)}`
        : '/dashboard';
      window.location.href = targetUrl;
    } catch (err: any) {
      toast.error(err.message || 'Gagal masuk ke dashboard');
      setLoading(false);
    }
  }

  // 1-Click Instant Login for a specific demo account
  function handleInstantLogin(account: DemoAccount) {
    setSelectedAccount(account.id);
    setEmail(account.email);
    setPassword(account.defaultPassword);
    performSessionLogin(account.bypassToken, account.name);
  }

  // Click to autofill credentials
  function handleSelectAccount(account: DemoAccount) {
    setSelectedAccount(account.id);
    setEmail(account.email);
    setPassword(account.defaultPassword);
    toast.info(`Akun ${account.name} dipilih. Kredensial terisi otomatis!`);
  }

  // Standard form submission
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);

    try {
      const cleanEmail = email.trim().toLowerCase();
      // Check if email matches any demo account for instant bypass fallback
      const matchingDemo = DEMO_ACCOUNTS.find(
        (acc) => acc.email.toLowerCase() === cleanEmail,
      );

      let token = '';

      if (matchingDemo && (!firebaseReady || cleanEmail === 'ptspmanhst@gmail.com')) {
        token = matchingDemo.bypassToken;
      } else {
        if (!firebaseReady) {
          const details = diagnostics.missingVariables.length
            ? diagnostics.missingVariables.join(', ')
            : diagnostics.placeholderVariables.join(', ');
          throw new Error(
            `Konfigurasi Firebase belum lengkap (${details}). Silakan gunakan pilihan akun demo cepat untuk masuk.`,
          );
        }

        const auth = getFirebaseAuth();
        const credential = await signInWithEmailAndPassword(
          auth,
          email.trim(),
          password,
        );
        const tokenResult = await credential.user.getIdTokenResult(true);
        token = tokenResult.token;
      }

      const accountName = matchingDemo?.name || email;
      await performSessionLogin(token, accountName);
    } catch (error) {
      let message = error instanceof Error ? error.message : 'Login gagal';
      if (
        message.includes('auth/api-key-not-valid') ||
        message.includes('api-key-not-valid') ||
        message.includes('please-pass-a-valid-api-key')
      ) {
        message =
          'Firebase API Key belum diatur. Gunakan opsi akun demo cepat untuk masuk langsung.';
      } else if (
        message.includes('auth/invalid-credential') ||
        message.includes('auth/user-not-found') ||
        message.includes('auth/wrong-password')
      ) {
        message = 'Email atau kata sandi tidak sesuai.';
      } else if (
        message.includes('auth/operation-not-allowed') ||
        message.includes('operation-not-allowed')
      ) {
        message = 'Provider Email/Password belum diaktifkan di Firebase Console.';
      } else if (message.includes('auth/network-request-failed')) {
        message = 'Gagal terhubung ke layanan Firebase. Periksa koneksi internet Anda.';
      }
      toast.error(message, { duration: 6000 });
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-[540px]">
      <div className="mb-6 text-left">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200 mb-3">
          <Sparkles className="size-3.5" />
          Akses Masuk Cepat Tersedia
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-[#1a2b3b]">
          Portal Masuk Sistem
        </h1>
        <p className="mt-2 text-sm text-[#7c8b9a]">
          Pilih salah satu peran pengguna di bawah untuk masuk langsung tanpa harus mengetik email &amp; kata sandi.
        </p>
      </div>

      {/* Mode Selector Tabs */}
      <div className="mb-5 flex rounded-xl bg-slate-100 p-1">
        <button
          type="button"
          onClick={() => setActiveTab('quick')}
          className={`flex-1 rounded-lg py-2 text-xs font-bold transition-all ${
            activeTab === 'quick'
              ? 'bg-white text-[#1a2b3b] shadow-sm'
              : 'text-[#7c8b9a] hover:text-[#1a2b3b]'
          }`}
        >
          ⚡ Pilih Akun Cepat (1-Klik)
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('manual')}
          className={`flex-1 rounded-lg py-2 text-xs font-bold transition-all ${
            activeTab === 'manual'
              ? 'bg-white text-[#1a2b3b] shadow-sm'
              : 'text-[#7c8b9a] hover:text-[#1a2b3b]'
          }`}
        >
          📝 Form Input Manual
        </button>
      </div>

      {activeTab === 'quick' && (
        <div className="mb-6 space-y-2.5">
          <div className="flex items-center justify-between px-1 text-xs text-[#7c8b9a]">
            <span className="font-medium">Daftar Akun Pengguna:</span>
            <span>Klik kartu untuk isi / tombol untuk masuk</span>
          </div>

          <div className="grid gap-2.5">
            {DEMO_ACCOUNTS.map((account) => {
              const Icon = account.icon;
              const isSelected = selectedAccount === account.id;

              return (
                <div
                  key={account.id}
                  onClick={() => handleSelectAccount(account)}
                  className={`group relative flex items-center justify-between rounded-2xl border p-3.5 transition-all cursor-pointer ${
                    isSelected
                      ? 'border-primary/50 bg-primary/5 shadow-sm ring-1 ring-primary/20'
                      : 'border-slate-200/80 bg-white hover:border-slate-300 hover:bg-slate-50/70'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex size-10 shrink-0 items-center justify-center rounded-xl font-bold shadow-sm ${account.avatarClass}`}
                    >
                      <Icon className="size-5" />
                    </div>

                    <div className="text-left">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-[#1a2b3b]">
                          {account.name}
                        </span>
                        <span
                          className={`rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider border ${account.badgeClass}`}
                        >
                          {account.roleLabel}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-[#7c8b9a] mt-0.5">
                        <span>{account.email}</span>
                        <span>•</span>
                        <span className="font-medium text-slate-500">
                          {account.roleTag}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pl-2">
                    <Button
                      type="button"
                      size="sm"
                      disabled={loading}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleInstantLogin(account);
                      }}
                      className="h-8 rounded-lg px-3 text-xs font-semibold shadow-sm bg-[#1a2b3b] text-white hover:bg-primary transition-colors"
                    >
                      {loading && selectedAccount === account.id ? (
                        <Loader2 className="size-3.5 animate-spin" />
                      ) : (
                        <>
                          <span>Masuk</span>
                          <ArrowRight className="ml-1 size-3" />
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Manual Input Form */}
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="space-y-1.5 text-left">
          <Label
            htmlFor="email"
            className="text-[11px] font-semibold uppercase tracking-wider text-[#7c8b9a]"
          >
            Alamat Email
          </Label>
          <Input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nama@sekolah.sch.id"
            className="h-11 rounded-xl border-[#eef1f5] bg-white px-4 text-sm text-[#1a2b3b] shadow-none placeholder:text-[#a0aec0] focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary"
          />
        </div>

        <div className="space-y-1.5 text-left">
          <div className="flex items-center justify-between">
            <Label
              htmlFor="password"
              className="text-[11px] font-semibold uppercase tracking-wider text-[#7c8b9a]"
            >
              Kata Sandi
            </Label>
            <span className="text-[11px] text-[#7c8b9a]">
              Default: <code className="font-mono text-slate-600">Password123!</code>
            </span>
          </div>
          <Input
            id="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="h-11 rounded-xl border-[#eef1f5] bg-white px-4 text-sm text-[#1a2b3b] shadow-none placeholder:text-[#a0aec0] focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary"
          />
        </div>

        <Button
          type="submit"
          className="coral-btn h-12 w-full rounded-xl text-base font-semibold shadow-none flex items-center justify-center gap-2"
          disabled={loading}
        >
          {loading ? (
            <Loader2 className="size-5 animate-spin" />
          ) : (
            <>
              <KeyRound className="size-4" />
              <span>Masuk dengan Kredensial Ini</span>
            </>
          )}
        </Button>
      </form>
    </div>
  );
}
