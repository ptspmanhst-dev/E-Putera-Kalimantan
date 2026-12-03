"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BarChart3,
  Building2,
  CircleUserRound,
  FileText,
  LogOut,
  Plus,
  Settings2,
  ShieldCheck,
  Menu,
  X,
  School2,
  GraduationCap,
  Users,
  ClipboardCheck,
  BookOpen,
  Banknote,
  Bell,
  Search,
  Zap,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { clearPortalToken } from '@/lib/portal-session';
import { testConnection } from '@/lib/firebase';

import { ImpersonationBanner } from './ImpersonationBanner';

interface NavItem {
  href: string;
  label: string;
  icon: any;
  roles: string[];
  category: 'Utama' | 'Akademik' | 'Administrasi' | 'Sistem';
}

const navigation: NavItem[] = [
  { href: '/dashboard', label: 'Dashboard', icon: BarChart3, roles: ['super_admin', 'school_admin', 'teacher', 'student', 'parent'], category: 'Utama' },
  
  // Akademik
  { href: '/classes', label: 'Data Kelas', icon: School2, roles: ['super_admin', 'school_admin', 'teacher'], category: 'Akademik' },
  { href: '/students', label: 'Data Siswa', icon: GraduationCap, roles: ['super_admin', 'school_admin', 'teacher', 'parent'], category: 'Akademik' },
  { href: '/attendance', label: 'Presensi', icon: ClipboardCheck, roles: ['school_admin', 'teacher', 'student', 'parent'], category: 'Akademik' },
  { href: '/results', label: 'Nilai & Raport', icon: BookOpen, roles: ['school_admin', 'teacher', 'student', 'parent'], category: 'Akademik' },
  
  // Administrasi
  { href: '/teachers', label: 'Data Guru', icon: Users, roles: ['super_admin', 'school_admin'], category: 'Administrasi' },
  { href: '/finance', label: 'Keuangan / SPP', icon: Banknote, roles: ['school_admin', 'student', 'parent'], category: 'Administrasi' },
  { href: '/schools', label: 'Daftar Sekolah', icon: Building2, roles: ['super_admin'], category: 'Administrasi' },
  { href: '/schools/new', label: 'Onboard School', icon: Plus, roles: ['super_admin'], category: 'Administrasi' },
  { href: '/users', label: 'Manajemen User', icon: CircleUserRound, roles: ['super_admin', 'school_admin'], category: 'Administrasi' },
  
  // Sistem
  { href: '/audit-logs', label: 'Log Aktivitas', icon: FileText, roles: ['super_admin'], category: 'Sistem' },
  { href: '/settings', label: 'Pengaturan', icon: Settings2, roles: ['super_admin', 'school_admin', 'teacher', 'student', 'parent'], category: 'Sistem' },
];

export function AppShell({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [impersonation, setImpersonation] = useState<{
    active: boolean;
    operator: string;
    target: string;
  } | null>(null);
  const [activeUser, setActiveUser] = useState({
    name: 'Super Admin',
    role: 'super_admin',
    roleLabel: 'Master Control',
  });

  const filteredNavigation = navigation.filter(item => 
    item.roles.includes(activeUser.role)
  );

  const categories = Array.from(new Set(filteredNavigation.map(item => item.category)));

  const endImpersonation = () => {
    setImpersonation(null);
    setActiveUser({
      name: 'Super Admin',
      role: 'super_admin',
      roleLabel: 'Master Control',
    });
    router.push('/dashboard');
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const impParam = params.get('impersonate');
      const roleParam = params.get('role');
      const nameParam = params.get('name');

      if (impParam) {
        setImpersonation({
          active: true,
          operator: 'Developer / Super Admin',
          target: nameParam || (roleParam ? `Akun ${roleParam}` : 'Pengguna'),
        });
        setActiveUser({
          name: nameParam || 'Akun Impersonasi',
          role: roleParam || 'student',
          roleLabel: roleParam ? `Mode: ${roleParam.toUpperCase()}` : 'Target User',
        });
      } else {
        setImpersonation(null);
        setActiveUser({
          name: 'Super Admin',
          role: 'super_admin',
          roleLabel: 'Master Control',
        });
      }
    }
  }, [pathname]);

  useEffect(() => {
    testConnection();
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  async function handleLogout() {
    await fetch('/api/session/logout', { method: 'POST' });
    await clearPortalToken();
    router.push('/login');
    router.refresh();
  }

  const SidebarContent = () => (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between px-8 py-10">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/25">
            <ShieldCheck className="size-5" />
          </div>
          <h1 className="font-[var(--font-space-grotesk)] text-2xl font-bold tracking-tight text-[#1a1c21]">
            YFT<span className="text-primary font-black">!</span>
          </h1>
        </div>
        <button 
          onClick={() => setIsMobileMenuOpen(false)}
          className="lg:hidden text-[#7c8b9a] hover:text-[#1a1c21]"
        >
          <X className="size-6" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 space-y-8">
        {categories.map((category) => (
          <div key={category} className="space-y-2">
            <p className="px-5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#7c8b9a]/60">
              {category}
            </p>
            <nav className="space-y-1">
              {filteredNavigation
                .filter(item => item.category === category)
                .map((item) => {
                  const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.href}
                      href={item.href as any}
                      className={cn(
                        'group relative flex items-center gap-3 rounded-2xl px-5 py-3 text-sm font-semibold transition-all',
                        active
                          ? 'bg-primary/10 text-primary shadow-sm ring-1 ring-primary/10'
                          : 'text-[#7c8b9a] hover:bg-slate-50 hover:text-[#1a1c21]'
                      )}
                    >
                      {active && (
                        <motion.div
                          layoutId="sidebar-active"
                          className="absolute left-0 h-5 w-1 rounded-r-full bg-primary"
                        />
                      )}
                      <Icon className={cn('size-4.5', active ? 'text-primary' : 'text-[#7c8b9a] group-hover:text-[#1a1c21]')} />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
            </nav>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-100 p-6 space-y-4">
        <div className="rounded-2xl bg-primary/5 p-4 border border-primary/10">
          <div className="flex items-center gap-3">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-white shadow-md">
              <Zap className="size-4" />
            </div>
            <div>
              <p className="text-[11px] font-bold text-primary uppercase tracking-wider">Premium Plan</p>
              <p className="text-xs font-medium text-[#1a1c21]">Sekolah Terverifikasi</p>
            </div>
          </div>
        </div>
        
        <Button
          variant="ghost"
          className="w-full justify-start rounded-xl px-4 text-[#7c8b9a] hover:bg-rose-50 hover:text-rose-600 font-bold text-sm"
          onClick={handleLogout}
        >
          <LogOut className="mr-3 size-4" />
          Keluar Sistem
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f8fafc] selection:bg-primary/10">
      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-72 border-r border-slate-100 bg-white lg:block">
        <SidebarContent />
      </aside>

      <AnimatePresence mode="wait">
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-md"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute left-0 top-0 h-full w-[300px] bg-white shadow-2xl"
            >
              <SidebarContent />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      <main className="transition-all duration-300 lg:pl-72">
        <div className="flex min-h-screen flex-col">
          <header className={cn(
            "sticky top-0 z-30 w-full border-b border-slate-100 bg-white/80 backdrop-blur-xl px-4 sm:px-8 transition-colors duration-300",
            impersonation?.active && "bg-rose-50/80 border-rose-100"
          )}>
            {impersonation?.active && (
              <ImpersonationBanner 
                operatorName={impersonation.operator}
                targetName={impersonation.target}
                onEnd={endImpersonation}
              />
            )}
            <div className="flex h-20 items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setIsMobileMenuOpen(true)}
                  className="group flex size-11 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition-all hover:ring-primary/20 active:scale-90 lg:hidden"
                >
                  <Menu className="size-6 text-[#1a1c21]" />
                </button>
                
                <div className="relative hidden w-full max-w-sm sm:block">
                  <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[#7c8b9a]" />
                  <input
                    type="text"
                    placeholder={activeUser.role === 'super_admin' ? "Cari sekolah atau user..." : "Cari data siswa..."}
                    className="h-11 w-full rounded-2xl border-none bg-slate-50 pl-11 pr-4 text-sm ring-1 ring-slate-100 transition-all focus:bg-white focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 sm:gap-5">
                <div className="hidden sm:flex items-center gap-2">
                  <button className="relative flex size-10 items-center justify-center rounded-xl text-[#7c8b9a] transition-all hover:bg-slate-50 hover:text-[#1a1c21]">
                    <Bell className="size-5" />
                    <span className="absolute right-2 top-2 size-2 rounded-full border-2 border-white bg-rose-500" />
                  </button>
                  <button className="flex size-10 items-center justify-center rounded-xl text-[#7c8b9a] transition-all hover:bg-slate-50 hover:text-[#1a1c21]">
                    <Settings2 className="size-5" />
                  </button>
                </div>

                <div className="h-8 w-px bg-slate-200" />

                <div className="flex items-center gap-3">
                  <div className="hidden text-right min-[480px]:block">
                    <p className="text-sm font-bold text-[#1a1c21] leading-tight">{activeUser.name}</p>
                    <p className="text-[10px] font-bold text-primary uppercase tracking-widest mt-0.5">{activeUser.roleLabel}</p>
                  </div>
                  <div className="flex size-11 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/20 transition-transform hover:scale-105">
                    <CircleUserRound className="size-6" />
                  </div>
                </div>
              </div>
            </div>
          </header>

          <div className="flex-1 px-4 pb-12 pt-6 sm:px-8">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              {children}
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
