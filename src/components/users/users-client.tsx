"use client";

import { useState, useMemo } from 'react';
import {
  Search,
  Shield,
  UserCheck,
  UserX,
  Mail,
  Phone,
  Building2,
  Plus,
  LogIn,
  KeyRound,
  UserPlus,
  Lock,
} from 'lucide-react';
import { toast } from 'sonner';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

type School = {
  id: string;
  name: string;
};

type UserItem = {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'super_admin' | 'school_admin' | 'teacher' | 'student' | 'parent';
  schoolName: string;
  status: 'active' | 'suspended';
  createdAt: string;
};

const MOCK_USERS: UserItem[] = [
  {
    id: 'u-1',
    name: 'Dr. H. Ahmad Fauzi, M.Pd',
    email: 'ahmad.fauzi@pradita.sch.id',
    phone: '+62 812 3456 7890',
    role: 'school_admin',
    schoolName: 'SMA Unggul Pradita',
    status: 'active',
    createdAt: '2026-01-15',
  },
  {
    id: 'u-2',
    name: 'Siti Rahma, S.Pd',
    email: 'siti.rahma@pradita.sch.id',
    phone: '+62 813 9876 5432',
    role: 'teacher',
    schoolName: 'SMA Unggul Pradita',
    status: 'active',
    createdAt: '2026-02-01',
  },
  {
    id: 'u-3',
    name: 'Budi Santoso',
    email: 'budi.student@pradita.sch.id',
    phone: '+62 811 2233 4455',
    role: 'student',
    schoolName: 'SMA Unggul Pradita',
    status: 'active',
    createdAt: '2026-02-10',
  },
  {
    id: 'u-4',
    name: 'Super Administrator',
    email: 'ptspmanhst@gmail.com',
    phone: '+62 811 0000 0000',
    role: 'super_admin',
    schoolName: 'Platform Central (System Wide)',
    status: 'active',
    createdAt: '2026-01-01',
  },
  {
    id: 'u-5',
    name: 'Dewi Lestari, M.Sc',
    email: 'dewi.lestari@nusantara.sch.id',
    phone: '+62 815 8899 0011',
    role: 'school_admin',
    schoolName: 'SMP Nusantara Cendekia',
    status: 'active',
    createdAt: '2026-03-01',
  },
  {
    id: 'u-6',
    name: 'H. Rahmat Santoso',
    email: 'orangtua.budi@pradita.sch.id',
    phone: '+62 812 7788 9900',
    role: 'parent',
    schoolName: 'SMA Unggul Pradita',
    status: 'active',
    createdAt: '2026-02-12',
  },
];

export function UsersClient({
  schools,
  initialUsers,
}: {
  schools: School[];
  initialUsers?: UserItem[];
}) {
  const [users, setUsers] = useState<UserItem[]>(
    initialUsers && initialUsers.length > 0 ? initialUsers : MOCK_USERS,
  );
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [schoolFilter, setSchoolFilter] = useState<string>('all');
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);

  // New user form state
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'teacher' as UserItem['role'],
    schoolName: schools[0]?.name || 'SMA Unggul Pradita',
  });

  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const matchSearch =
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase()) ||
        u.phone.includes(search);
      const matchRole = roleFilter === 'all' || u.role === roleFilter;
      const matchSchool = schoolFilter === 'all' || u.schoolName === schoolFilter;
      return matchSearch && matchRole && matchSchool;
    });
  }, [users, search, roleFilter, schoolFilter]);

  const stats = useMemo(() => {
    return {
      total: users.length,
      admins: users.filter((u) => u.role.includes('admin')).length,
      teachers: users.filter((u) => u.role === 'teacher').length,
      students: users.filter((u) => u.role === 'student').length,
      parents: users.filter((u) => u.role === 'parent').length,
    };
  }, [users]);

  function toggleStatus(id: string) {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === id) {
          const nextStatus = u.status === 'active' ? 'suspended' : 'active';
          toast.success(`Status pengguna ${u.name} diubah menjadi ${nextStatus}`);
          return { ...u, status: nextStatus };
        }
        return u;
      }),
    );
  }

  function handleResetPassword(email: string) {
    toast.success(`Instruksi pengaturan ulang kata sandi dikirim ke ${email}`);
  }

  async function handleImpersonate(user: UserItem) {
    try {
      const res = await fetch('/api/super-admin/impersonate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          target_uid: user.id,
          reason: `Impersonation from Users management for ${user.name}`,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Gagal memulai impersonasi');
      }
      toast.success(`Sesi impersonasi aktif sebagai ${user.name}`);
      setTimeout(() => {
        window.location.href = `/dashboard?impersonate=${user.id}&role=${user.role}&name=${encodeURIComponent(
          user.name,
        )}`;
      }, 600);
    } catch (err: any) {
      toast.error(err.message || 'Terjadi kesalahan saat memulai impersonasi');
    }
  }

  function handleAddUserSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!newUser.name.trim() || !newUser.email.trim()) {
      toast.error('Nama lengkap dan email wajib diisi!');
      return;
    }

    const created: UserItem = {
      id: 'u-' + Date.now(),
      name: newUser.name.trim(),
      email: newUser.email.trim(),
      phone: newUser.phone.trim() || '+62 812 0000 0000',
      role: newUser.role,
      schoolName:
        newUser.role === 'super_admin'
          ? 'Platform Central (System Wide)'
          : newUser.schoolName,
      status: 'active',
      createdAt: new Date().toISOString().split('T')[0],
    };

    setUsers((prev) => [created, ...prev]);
    toast.success(`Pengguna baru ${created.name} berhasil ditambahkan!`);
    setIsAddUserOpen(false);
    setNewUser({
      name: '',
      email: '',
      phone: '',
      role: 'teacher',
      schoolName: schools[0]?.name || 'SMA Unggul Pradita',
    });
  }

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="rounded-2xl border-slate-100 shadow-sm">
          <CardContent className="p-6">
            <p className="text-xs font-bold uppercase tracking-widest text-[#7c8b9a]">
              Total Pengguna
            </p>
            <p className="mt-2 text-3xl font-extrabold text-[#1a1c21]">{stats.total}</p>
          </CardContent>
        </Card>
        <Card className="rounded-2xl border-slate-100 shadow-sm">
          <CardContent className="p-6">
            <p className="text-xs font-bold uppercase tracking-widest text-[#7c8b9a]">
              Administrator
            </p>
            <p className="mt-2 text-3xl font-extrabold text-[#1a1c21]">{stats.admins}</p>
          </CardContent>
        </Card>
        <Card className="rounded-2xl border-slate-100 shadow-sm">
          <CardContent className="p-6">
            <p className="text-xs font-bold uppercase tracking-widest text-[#7c8b9a]">
              Guru Pengampu
            </p>
            <p className="mt-2 text-3xl font-extrabold text-[#1a1c21]">{stats.teachers}</p>
          </CardContent>
        </Card>
        <Card className="rounded-2xl border-slate-100 shadow-sm">
          <CardContent className="p-6">
            <p className="text-xs font-bold uppercase tracking-widest text-[#7c8b9a]">
              Siswa &amp; Orang Tua
            </p>
            <p className="mt-2 text-3xl font-extrabold text-[#1a1c21]">
              {stats.students + stats.parents}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filter and Search Bar */}
      <Card className="rounded-2xl border-slate-100 shadow-sm">
        <CardContent className="p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[#7c8b9a]" />
              <Input
                placeholder="Cari berdasarkan nama, email, atau nomor telepon..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-12 rounded-xl pl-11 border-slate-200"
              />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="h-12 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-[#1a1c21] focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                <option value="all">Semua Peran</option>
                <option value="super_admin">Super Admin</option>
                <option value="school_admin">Admin Sekolah</option>
                <option value="teacher">Guru</option>
                <option value="student">Siswa</option>
                <option value="parent">Orang Tua</option>
              </select>

              <select
                value={schoolFilter}
                onChange={(e) => setSchoolFilter(e.target.value)}
                className="h-12 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-[#1a1c21] focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                <option value="all">Semua Sekolah</option>
                <option value="System Wide">System Wide</option>
                {schools.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>

              <Button
                onClick={() => setIsAddUserOpen(true)}
                className="h-12 rounded-xl px-5 text-sm font-semibold coral-btn flex items-center gap-2"
              >
                <Plus className="size-4" />
                <span>Tambah Pengguna</span>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card className="overflow-hidden rounded-2xl border-slate-100 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/75 text-[11px] font-bold uppercase tracking-wider text-[#7c8b9a]">
                <th className="py-4 pl-6 pr-4">Pengguna</th>
                <th className="py-4 px-4">Peran</th>
                <th className="py-4 px-4">Sekolah / Instansi</th>
                <th className="py-4 px-4">Kontak</th>
                <th className="py-4 px-4">Status</th>
                <th className="py-4 pl-4 pr-6 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-sm text-[#7c8b9a]">
                    Tidak ada pengguna yang cocok dengan filter pencarian Anda.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((u) => (
                  <tr key={u.id} className="transition-colors hover:bg-slate-50/50">
                    <td className="py-4 pl-6 pr-4">
                      <div className="font-bold text-[#1a1c21]">{u.name}</div>
                      <div className="text-xs text-[#7c8b9a]">Bergabung {u.createdAt}</div>
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold capitalize ${
                          u.role === 'super_admin'
                            ? 'bg-purple-100 text-purple-800'
                            : u.role === 'school_admin'
                            ? 'bg-blue-100 text-blue-800'
                            : u.role === 'teacher'
                            ? 'bg-emerald-100 text-emerald-800'
                            : u.role === 'student'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        <Shield className="size-3" />
                        {u.role.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2 text-sm text-[#1a1c21]">
                        <Building2 className="size-4 text-[#7c8b9a]" />
                        {u.schoolName}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex flex-col gap-1 text-xs text-[#7c8b9a]">
                        <span className="flex items-center gap-1.5">
                          <Mail className="size-3" /> {u.email}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Phone className="size-3" /> {u.phone}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase ${
                          u.status === 'active'
                            ? 'bg-emerald-50 text-emerald-600'
                            : 'bg-rose-50 text-rose-600'
                        }`}
                      >
                        {u.status === 'active' ? (
                          <UserCheck className="size-3" />
                        ) : (
                          <UserX className="size-3" />
                        )}
                        {u.status}
                      </span>
                    </td>
                    <td className="py-4 pl-4 pr-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleImpersonate(u)}
                          className="h-9 rounded-lg text-xs font-semibold bg-rose-50/70 text-rose-700 hover:bg-rose-100 border-rose-200"
                        >
                          <LogIn className="mr-1.5 size-3" />
                          Impersonate
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleResetPassword(u.email)}
                          className="h-9 rounded-lg text-xs font-semibold"
                        >
                          Reset Sandi
                        </Button>
                        <Button
                          size="sm"
                          variant={u.status === 'active' ? 'destructive' : 'default'}
                          onClick={() => toggleStatus(u.id)}
                          className="h-9 rounded-lg text-xs font-semibold"
                        >
                          {u.status === 'active' ? 'Suspend' : 'Aktifkan'}
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Modal Tambah Pengguna */}
      <Dialog open={isAddUserOpen} onOpenChange={setIsAddUserOpen}>
        <DialogContent className="w-[min(94vw,34rem)] rounded-3xl border border-slate-200 bg-white p-7 text-[#1a1c21] shadow-2xl">
          <DialogHeader className="mb-4">
            <div className="flex items-center gap-2.5 text-primary mb-1">
              <UserPlus className="size-5" />
              <DialogTitle className="text-xl font-bold text-[#1a1c21]">
                Tambah Pengguna Baru
              </DialogTitle>
            </div>
            <DialogDescription className="text-xs text-[#7c8b9a]">
              Daftarkan pengguna baru ke dalam ekosistem sekolah dengan peran dan hak akses yang sesuai.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleAddUserSubmit} className="space-y-4">
            <div className="space-y-1.5 text-left">
              <Label className="text-xs font-semibold text-[#1a1c21]">
                Nama Lengkap
              </Label>
              <Input
                required
                placeholder="Contoh: Ahmad Dahlan, S.Pd"
                value={newUser.name}
                onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                className="h-11 rounded-xl border-slate-200 bg-white text-sm"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1.5 text-left">
                <Label className="text-xs font-semibold text-[#1a1c21]">
                  Email Resmi
                </Label>
                <Input
                  required
                  type="email"
                  placeholder="nama@sekolah.sch.id"
                  value={newUser.email}
                  onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                  className="h-11 rounded-xl border-slate-200 bg-white text-sm"
                />
              </div>

              <div className="space-y-1.5 text-left">
                <Label className="text-xs font-semibold text-[#1a1c21]">
                  Nomor Telepon
                </Label>
                <Input
                  placeholder="+62 812..."
                  value={newUser.phone}
                  onChange={(e) => setNewUser({ ...newUser, phone: e.target.value })}
                  className="h-11 rounded-xl border-slate-200 bg-white text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1.5 text-left">
                <Label className="text-xs font-semibold text-[#1a1c21]">
                  Peran Pengguna
                </Label>
                <select
                  value={newUser.role}
                  onChange={(e) =>
                    setNewUser({
                      ...newUser,
                      role: e.target.value as UserItem['role'],
                    })
                  }
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-[#1a1c21] focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <option value="school_admin">Admin Madrasah / Sekolah</option>
                  <option value="teacher">Guru Pengampu</option>
                  <option value="student">Siswa / Peserta Didik</option>
                  <option value="parent">Orang Tua / Wali Murid</option>
                  <option value="super_admin">Super Administrator</option>
                </select>
              </div>

              <div className="space-y-1.5 text-left">
                <Label className="text-xs font-semibold text-[#1a1c21]">
                  Sekolah / Asal Instansi
                </Label>
                <select
                  disabled={newUser.role === 'super_admin'}
                  value={newUser.schoolName}
                  onChange={(e) =>
                    setNewUser({ ...newUser, schoolName: e.target.value })
                  }
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-[#1a1c21] focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:bg-slate-100 disabled:text-slate-400"
                >
                  {schools.map((s) => (
                    <option key={s.id} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                  <option value="SMA Unggul Pradita">SMA Unggul Pradita</option>
                  <option value="SMP Nusantara Cendekia">SMP Nusantara Cendekia</option>
                </select>
              </div>
            </div>

            <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs text-[#7c8b9a] flex items-center gap-2">
              <Lock className="size-4 shrink-0 text-slate-400" />
              <span>
                Kata sandi default untuk akun baru adalah{' '}
                <strong className="text-slate-700">Password123!</strong> (dapat diubah oleh pengguna saat pertama login).
              </span>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsAddUserOpen(false)}
                className="h-10 rounded-xl px-4 text-xs font-semibold"
              >
                Batal
              </Button>
              <Button
                type="submit"
                className="coral-btn h-10 rounded-xl px-5 text-xs font-semibold"
              >
                Simpan Pengguna
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
