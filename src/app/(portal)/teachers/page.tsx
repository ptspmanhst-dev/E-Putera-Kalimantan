"use client";

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, Search, UserPlus, Phone, Mail, Building2 } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function TeachersPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#1a1c21]">Data Guru</h2>
          <p className="text-sm font-medium text-[#7c8b9a]">Manajemen data profil dan penugasan tenaga pendidik</p>
        </div>
        <Button className="coral-btn rounded-xl px-6 font-bold text-sm">
          <UserPlus className="mr-2 size-4" />
          Daftarkan Guru
        </Button>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { name: 'Dr. H. Ahmad Fauzi, M.Pd', role: 'Kepala Sekolah', email: 'ahmad@sekolah.sch.id', phone: '+62 812 3456 7890' },
          { name: 'Siti Rahma, S.Pd', role: 'Guru Matematika', email: 'siti@sekolah.sch.id', phone: '+62 813 9876 5432' },
          { name: 'Bpk. Ali Mustafa, M.Ag', role: 'Guru Agama', email: 'ali@sekolah.sch.id', phone: '+62 811 2233 4455' },
        ].map((teacher, i) => (
          <Card key={i} className="rounded-[2.5rem] border-none premium-shadow bg-white overflow-hidden group hover:scale-[1.02] transition-transform">
            <CardContent className="p-8">
               <div className="flex items-center gap-4 mb-6">
                 <div className="flex size-14 items-center justify-center rounded-2xl bg-[#f4f2ff] text-primary font-black text-xl">
                   {teacher.name[0]}
                 </div>
                 <div>
                   <h3 className="font-bold text-[#1a1c21] group-hover:text-primary transition-colors">{teacher.name}</h3>
                   <p className="text-xs font-bold text-[#7c8b9a] uppercase tracking-wider">{teacher.role}</p>
                 </div>
               </div>
               
               <div className="space-y-3 border-t border-slate-50 pt-6">
                 <div className="flex items-center gap-3 text-xs text-[#7c8b9a]">
                   <Mail className="size-3.5" />
                   {teacher.email}
                 </div>
                 <div className="flex items-center gap-3 text-xs text-[#7c8b9a]">
                   <Phone className="size-3.5" />
                   {teacher.phone}
                 </div>
               </div>

               <div className="mt-8 flex gap-2">
                 <Button variant="outline" className="flex-1 rounded-xl h-10 text-xs font-bold border-slate-100">
                   Profil
                 </Button>
                 <Button variant="outline" className="flex-1 rounded-xl h-10 text-xs font-bold border-slate-100">
                   Jadwal
                 </Button>
               </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
