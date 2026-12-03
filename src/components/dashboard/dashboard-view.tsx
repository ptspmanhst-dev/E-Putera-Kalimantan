"use client";

import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  Building2,
  Banknote,
  MoreVertical,
  School2,
  Users,
  GraduationCap,
  Calendar,
  ClipboardCheck,
  TrendingUp,
  Clock,
  BookOpen,
} from 'lucide-react';
import { useState, useEffect } from 'react';
import type { WorkerMetrics } from '@/lib/worker';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

type TrendPoint = {
  label: string;
  schools: number;
  revenue: number;
};

type DashboardViewProps = {
  role: string;
  metrics: WorkerMetrics;
  trend: TrendPoint[];
  recentSchools: Array<{
    id: string;
    name: string;
    location: string | null;
    is_active: boolean;
  }>;
};

const statColors = {
  purple: { bg: 'stat-card-purple', icon: '#6a5ae0' },
  blue: { bg: 'stat-card-blue', icon: '#3b82f6' },
  orange: { bg: 'stat-card-orange', icon: '#f97316' },
  green: { bg: 'stat-card-green', icon: '#22c55e' },
  rose: { bg: 'bg-rose-50 text-rose-600', icon: '#e11d48' },
  amber: { bg: 'bg-amber-50 text-amber-600', icon: '#d97706' },
};

export function DashboardView({ role, metrics, trend, recentSchools }: DashboardViewProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const isSuperAdmin = role === 'super_admin';
  const isAdmin = role === 'school_admin';
  const isTeacher = role === 'teacher';
  const isStudent = role === 'student';
  const isParent = role === 'parent';

  // Render Super Admin Dashboard (Ecosystem Level)
  if (isSuperAdmin) {
    const systemData = (metrics.system_distribution ?? []).map((item) => ({
      name: item.name,
      value: item.value,
      color: item.name === 'Trimester' ? '#6a5ae0' : '#3b82f6',
    }));

    const cards = [
      {
        label: 'Onboarded Schools',
        value: metrics.total_schools ?? 0,
        icon: School2,
        color: 'purple',
      },
      {
        label: 'Active Hubs',
        value: metrics.active_schools ?? 0,
        icon: Building2,
        color: 'green',
      },
      {
        label: 'Suspended Schools',
        value: metrics.suspended_schools ?? 0,
        icon: MoreVertical,
        color: 'orange',
      },
      {
        label: 'Total Ecosystem Revenue',
        value: `Rp ${(metrics.total_revenue ?? 0).toLocaleString('id-ID')}`,
        icon: Banknote,
        color: 'blue',
      },
    ];

    return (
      <div className="space-y-8 overflow-x-hidden">
        <div>
          <h2 className="text-2xl font-bold text-[#1a1c21]">Ecosystem Control Center</h2>
          <p className="text-sm font-medium text-[#7c8b9a]">Global Overview of YFT School Management System</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-6">
          {cards.map((card) => {
            const Icon = card.icon;
            const tone = statColors[card.color as keyof typeof statColors];
            return (
              <div
                key={card.label}
                className={cn(
                  'group flex items-center justify-between rounded-[2rem] p-6 transition-transform hover:scale-[1.02] sm:rounded-[2.5rem] sm:p-8',
                  tone.bg
                )}
              >
                <div>
                  <p className="text-xs font-semibold opacity-70 sm:text-sm">{card.label}</p>
                  <p className="font-[var(--font-space-grotesk)] text-2xl font-bold tracking-tight sm:text-3xl">
                    {typeof card.value === 'number' ? card.value.toLocaleString('en-US') : card.value}
                  </p>
                </div>
                <div className="flex size-12 items-center justify-center rounded-xl bg-white/60 shadow-sm backdrop-blur-md sm:size-14 sm:rounded-2xl">
                  <Icon className="size-6 sm:size-7" style={{ color: tone.icon }} />
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr] lg:gap-8">
          <div className="min-w-0 rounded-[2rem] bg-white p-6 premium-shadow sm:rounded-[2.5rem] sm:p-8 overflow-hidden">
            <h3 className="text-lg font-bold text-[#1a1c21] sm:text-xl mb-6">Tenant Onboarding Trends</h3>
            <div className="h-64 w-full sm:h-80">
              {isMounted && (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="purpleGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#6a5ae0" stopOpacity={0.2} />
                        <stop offset="100%" stopColor="#6a5ae0" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: '#7c8b9a', fontSize: 10 }} dy={10} />
                    <YAxis hide />
                    <Tooltip />
                    <Area type="monotone" dataKey="schools" stroke="#6a5ae0" strokeWidth={3} fill="url(#purpleGradient)" />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          <div className="min-w-0 rounded-[2rem] bg-white p-6 premium-shadow sm:rounded-[2.5rem] sm:p-8">
            <h3 className="text-lg font-bold text-[#1a1c21] sm:text-xl mb-6">Onboarding Systems</h3>
            <div className="relative mx-auto h-52 w-full sm:h-64">
              {isMounted && (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={systemData} cx="50%" cy="50%" innerRadius={60} outerRadius={85} paddingAngle={5} dataKey="value" stroke="none">
                      {systemData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              )}
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <p className="text-[10px] font-bold text-[#7c8b9a] uppercase">Total</p>
                <p className="text-2xl font-black text-[#1a1c21]">{metrics.total_schools}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <div className="rounded-[2.5rem] bg-white p-8 premium-shadow">
            <h3 className="text-xl font-bold text-[#1a1c21] mb-8">Recent Onboarded Schools</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-slate-50 text-[10px] font-bold uppercase tracking-widest text-[#7c8b9a]">
                    <th className="pb-4">Name</th>
                    <th className="pb-4">Location</th>
                    <th className="pb-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {recentSchools.map((school) => (
                    <tr key={school.id} className="group transition-colors hover:bg-slate-50/50">
                      <td className="py-5 flex items-center gap-3">
                        <School2 className="size-5 text-slate-400" />
                        <span className="font-bold text-[#1a1c21]">{school.name}</span>
                      </td>
                      <td className="py-5 text-sm text-[#7c8b9a]">{school.location ?? 'Global'}</td>
                      <td className="py-5">
                        <span className={cn("inline-flex rounded-lg px-2 py-1 text-[10px] font-black uppercase", school.is_active ? "bg-emerald-100 text-emerald-600" : "bg-rose-100 text-rose-600")}>
                          {school.is_active ? 'Active' : 'Suspended'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-[2.5rem] bg-white p-8 premium-shadow">
            <h3 className="text-xl font-bold text-[#1a1c21] mb-8">System Activity</h3>
            <div className="space-y-6">
              {[
                { title: 'New Onboarding', desc: 'SMA Unggul Pradita joined.', time: '2m ago', icon: School2 },
                { title: 'Payment Success', desc: 'Batch billing completed.', time: '1h ago', icon: Banknote },
                { title: 'D1 Sync', desc: 'Database migration successful.', time: '4h ago', icon: Building2 },
              ].map((log, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-slate-400">
                    <log.icon className="size-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="font-bold text-sm text-[#1a1c21]">{log.title}</p>
                      <p className="text-[10px] font-bold text-[#7c8b9a]">{log.time}</p>
                    </div>
                    <p className="text-xs text-[#7c8b9a]">{log.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Render School Admin Dashboard
  if (isAdmin) {
    const adminCards = [
      { label: 'Total Siswa', value: '1,240', icon: GraduationCap, color: 'blue' },
      { label: 'Total Guru', value: '48', icon: Users, color: 'purple' },
      { label: 'Kehadiran Hari Ini', value: '94%', icon: ClipboardCheck, color: 'green' },
      { label: 'SPP Terkumpul', value: 'Rp 42.5M', icon: Banknote, color: 'orange' },
    ];

    return (
      <div className="space-y-8">
        <div>
          <h2 className="text-2xl font-bold text-[#1a1c21]">Dashboard Madrasah</h2>
          <p className="text-sm font-medium text-[#7c8b9a]">Selamat datang di Panel Kendali Admin Sekolah</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {adminCards.map((card) => {
            const Icon = card.icon;
            const tone = statColors[card.color as keyof typeof statColors];
            return (
              <div key={card.label} className={cn('rounded-[2.5rem] p-8 premium-shadow bg-white flex items-center justify-between')}>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#7c8b9a] mb-2">{card.label}</p>
                  <p className="text-3xl font-black text-[#1a1c21]">{card.value}</p>
                </div>
                <div className={cn("flex size-14 items-center justify-center rounded-2xl", tone.bg)}>
                   <Icon className="size-7" />
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-[2.5rem] bg-white p-8 premium-shadow">
            <h3 className="text-xl font-bold text-[#1a1c21] mb-6">Tren Keuangan (SPP)</h3>
            <div className="h-64">
               {isMounted && (
                 <ResponsiveContainer width="100%" height="100%">
                   <AreaChart data={[{l: 'Jan', v: 10}, {l: 'Feb', v: 25}, {l: 'Mar', v: 40}, {l: 'Apr', v: 35}]}>
                     <XAxis dataKey="l" hide />
                     <Area type="monotone" dataKey="v" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.1} />
                   </AreaChart>
                 </ResponsiveContainer>
               )}
            </div>
          </div>
          <div className="rounded-[2.5rem] bg-white p-8 premium-shadow">
            <h3 className="text-xl font-bold text-[#1a1c21] mb-6">Aktivitas Terbaru</h3>
            <div className="space-y-4">
               {[
                 'Pembayaran SPP Budi Santoso berhasil.',
                 'Data Guru Siti Rahma diperbarui.',
                 'Jadwal ujian semester ganjil dirilis.',
               ].map((item, i) => (
                 <div key={i} className="p-4 rounded-2xl bg-slate-50 text-sm font-medium text-[#1a1c21]">
                   {item}
                 </div>
               ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Render Teacher Dashboard
  if (isTeacher) {
     return (
       <div className="space-y-8">
         <div className="flex items-center justify-between">
           <div>
             <h2 className="text-2xl font-bold text-[#1a1c21]">Beranda Guru</h2>
             <p className="text-sm font-medium text-[#7c8b9a]">Ringkasan tugas mengajar dan kelas Anda</p>
           </div>
           <Button className="coral-btn rounded-2xl h-12">Input Nilai</Button>
         </div>

         <div className="grid gap-6 lg:grid-cols-3">
           <div className="lg:col-span-2 space-y-6">
             <div className="rounded-[2.5rem] bg-white p-8 premium-shadow">
                <h3 className="text-xl font-bold text-[#1a1c21] mb-6 flex items-center gap-2">
                  <Calendar className="size-5 text-primary" /> Jadwal Hari Ini
                </h3>
                <div className="space-y-4">
                  {[
                    { class: 'Kelas X-A', subject: 'Matematika', time: '08:00 - 09:30' },
                    { class: 'Kelas XI-B', subject: 'Fisika', time: '10:00 - 11:30' },
                    { class: 'Kelas X-C', subject: 'Matematika', time: '13:00 - 14:30' },
                  ].map((j, i) => (
                    <div key={i} className="flex items-center justify-between p-5 rounded-3xl bg-slate-50 border border-slate-100">
                       <div>
                         <p className="font-bold text-[#1a1c21]">{j.subject}</p>
                         <p className="text-xs text-[#7c8b9a]">{j.class}</p>
                       </div>
                       <div className="text-right">
                         <p className="text-sm font-black text-primary">{j.time}</p>
                         <p className="text-[10px] font-bold text-emerald-600 uppercase">Ruang 102</p>
                       </div>
                    </div>
                  ))}
                </div>
             </div>
           </div>

           <div className="space-y-6">
             <div className="rounded-[2.5rem] bg-[#f4f2ff] p-8 text-[#6a5ae0]">
                <Clock className="size-10 mb-4" />
                <h4 className="text-lg font-bold">Tugas Menunggu</h4>
                <p className="text-sm font-medium opacity-80 mt-1">Ada 12 tugas siswa yang belum dinilai untuk pekan ini.</p>
                <button className="mt-6 font-bold text-sm underline">Periksa Sekarang</button>
             </div>
             <div className="rounded-[2.5rem] bg-white p-8 premium-shadow">
                <h4 className="text-lg font-bold text-[#1a1c21] mb-4">Statistik Kelas</h4>
                <div className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-[#7c8b9a]">Rata-rata Nilai</span>
                    <span className="font-bold">84.2</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 w-[84%]" />
                  </div>
                </div>
             </div>
           </div>
         </div>
       </div>
     );
  }

  // Render Student / Parent Dashboard
  if (isStudent || isParent) {
    return (
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#1a1c21]">
              {isStudent ? 'Halo, Budi Santoso!' : 'Halo, Pak Rahmat!'}
            </h2>
            <p className="text-sm font-medium text-[#7c8b9a]">
              {isStudent ? 'Ayo lihat progres belajar kamu hari ini.' : 'Pantau perkembangan akademis anak Anda.'}
            </p>
          </div>
          <div className="flex items-center gap-3 bg-white p-2 rounded-2xl premium-shadow">
             <div className="size-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center font-black">X-A</div>
             <div className="pr-4">
                <p className="text-[10px] font-bold text-[#7c8b9a] uppercase tracking-wider">Kelas Aktif</p>
                <p className="text-sm font-bold text-[#1a1c21]">Semester Ganjil</p>
             </div>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'IPK / Rerata', value: '3.85', icon: BookOpen, color: 'blue' },
            { label: 'Kehadiran', value: '98%', icon: ClipboardCheck, color: 'green' },
            { label: 'Tugas Selesai', value: '24/26', icon: ClipboardCheck, color: 'purple' },
            { label: 'Poin / Pelanggaran', value: '0', icon: TrendingUp, color: 'rose' },
          ].map((item, i) => (
            <div key={i} className="rounded-[2.5rem] bg-white p-6 premium-shadow flex items-center gap-4">
               <div className={cn("size-12 rounded-2xl flex items-center justify-center", statColors[item.color as keyof typeof statColors].bg)}>
                 <item.icon className="size-6" />
               </div>
               <div>
                  <p className="text-[10px] font-bold text-[#7c8b9a] uppercase tracking-widest">{item.label}</p>
                  <p className="text-xl font-black text-[#1a1c21]">{item.value}</p>
               </div>
            </div>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-[2.5rem] bg-white p-8 premium-shadow">
             <div className="flex items-center justify-between mb-8">
               <h3 className="text-xl font-bold text-[#1a1c21]">Mata Pelajaran</h3>
               <button className="text-xs font-bold text-primary">Lihat Semua</button>
             </div>
             <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { name: 'Matematika', grade: 'A', teacher: 'Ibu Siti' },
                  { name: 'Bahasa Indonesia', grade: 'A-', teacher: 'Bpk. Ali' },
                  { name: 'Fisika', grade: 'B+', teacher: 'Ibu Ani' },
                  { name: 'Agama Islam', grade: 'A', teacher: 'Ustadz Umar' },
                ].map((s, i) => (
                  <div key={i} className="p-5 rounded-3xl bg-slate-50 flex items-center justify-between border border-slate-100 transition-all hover:border-primary/20">
                     <div className="flex items-center gap-3">
                        <div className="size-10 rounded-xl bg-white flex items-center justify-center text-primary font-bold shadow-sm">{s.name[0]}</div>
                        <div>
                           <p className="text-sm font-bold text-[#1a1c21]">{s.name}</p>
                           <p className="text-[10px] text-[#7c8b9a]">{s.teacher}</p>
                        </div>
                     </div>
                     <div className="text-2xl font-black text-primary">{s.grade}</div>
                  </div>
                ))}
             </div>
          </div>

          <div className="rounded-[2.5rem] bg-white p-8 premium-shadow">
             <h3 className="text-xl font-bold text-[#1a1c21] mb-6">Pengumuman Sekolah</h3>
             <div className="space-y-6">
                {[
                  { title: 'Libur Maulid Nabi', date: '29 Sep 2026', type: 'Libur' },
                  { title: 'Pembagian Raport', date: '15 Okt 2026', type: 'Akademik' },
                  { title: 'Lomba Puisi', date: '20 Okt 2026', type: 'Kegiatan' },
                ].map((n, i) => (
                  <div key={i} className="relative pl-6 before:absolute before:left-0 before:top-1 before:bottom-1 before:w-1 before:bg-primary/20 before:rounded-full">
                     <p className="text-[10px] font-bold text-primary uppercase tracking-wider">{n.type}</p>
                     <p className="text-sm font-bold text-[#1a1c21] mt-0.5">{n.title}</p>
                     <p className="text-[10px] text-[#7c8b9a] mt-1">{n.date}</p>
                  </div>
                ))}
             </div>
             <Button className="w-full mt-8 rounded-2xl bg-slate-900 text-white hover:bg-slate-800">
               Lihat Kuitansi SPP
             </Button>
          </div>
        </div>
      </div>
    );
  }

  // Default Fallback
  return (
    <div className="p-8 text-center bg-white rounded-[2.5rem] premium-shadow">
      <Users className="size-12 mx-auto text-slate-300 mb-4" />
      <h2 className="text-xl font-bold text-[#1a1c21]">Dashboard Tidak Ditemukan</h2>
      <p className="text-[#7c8b9a] mt-2">Peran Anda ({role}) belum memiliki layout dashboard khusus.</p>
    </div>
  );
}
