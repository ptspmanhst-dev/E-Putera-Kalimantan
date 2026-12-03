"use client";

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, Search, Filter, ClipboardCheck } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function AttendancePage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#1a1c21]">Manajemen Presensi</h2>
          <p className="text-sm font-medium text-[#7c8b9a]">Kelola kehadiran harian siswa dan tenaga pendidik</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="rounded-xl border-slate-200 bg-white font-bold text-sm">
            <Calendar className="mr-2 size-4" />
            Pilih Tanggal
          </Button>
          <Button className="coral-btn rounded-xl px-6 font-bold text-sm">
            Ambil Presensi
          </Button>
        </div>
      </div>

      <Card className="rounded-[2rem] border-none premium-shadow bg-white overflow-hidden">
        <CardContent className="p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between mb-8">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[#7c8b9a]" />
              <Input
                placeholder="Cari siswa atau kelas..."
                className="h-12 rounded-xl pl-11 border-slate-100 bg-slate-50/50"
              />
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 items-center gap-2 rounded-xl bg-slate-50 px-4 border border-slate-100">
                <Filter className="size-4 text-[#7c8b9a]" />
                <span className="text-sm font-bold text-[#1a1c21]">Filter Kelas</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="flex size-20 items-center justify-center rounded-3xl bg-slate-50 text-slate-300 mb-6">
              <ClipboardCheck className="size-10" />
            </div>
            <h3 className="text-xl font-bold text-[#1a1c21]">Data Presensi Belum Tersedia</h3>
            <p className="max-w-xs text-[#7c8b9a] mt-2 text-sm">Pilih kelas dan tanggal untuk mulai mengelola kehadiran siswa.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
