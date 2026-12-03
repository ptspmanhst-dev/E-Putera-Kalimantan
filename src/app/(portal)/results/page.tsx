"use client";

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookOpen, Search, Download, Plus } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function ResultsPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#1a1c21]">Nilai & Raport</h2>
          <p className="text-sm font-medium text-[#7c8b9a]">Kelola hasil penilaian akademis dan pencetakan raport</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="rounded-xl border-slate-200 bg-white font-bold text-sm">
            <Download className="mr-2 size-4" />
            Ekspor Data
          </Button>
          <Button className="coral-btn rounded-xl px-6 font-bold text-sm">
            <Plus className="mr-2 size-4" />
            Input Nilai
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {[
          { label: 'Rata-rata Sekolah', value: '84.2', desc: 'Naik 2% dr semester lalu' },
          { label: 'Raport Selesai', value: '412', desc: 'Total dari 1,240 siswa' },
          { label: 'Ujian Aktif', value: 'UTS Ganjil', desc: 'Berlangsung s/d 30 Okt' },
        ].map((stat, i) => (
          <Card key={i} className="rounded-3xl border-none premium-shadow bg-white">
            <CardContent className="p-6">
              <p className="text-xs font-bold uppercase tracking-widest text-[#7c8b9a]">{stat.label}</p>
              <p className="mt-2 text-2xl font-black text-[#1a1c21]">{stat.value}</p>
              <p className="mt-1 text-xs text-emerald-600 font-medium">{stat.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="rounded-[2rem] border-none premium-shadow bg-white overflow-hidden">
        <CardContent className="p-8 text-center py-20">
          <div className="flex size-20 items-center justify-center rounded-3xl bg-slate-50 text-slate-300 mb-6 mx-auto">
            <BookOpen className="size-10" />
          </div>
          <h3 className="text-xl font-bold text-[#1a1c21]">Manajemen Nilai Digital</h3>
          <p className="max-w-sm text-[#7c8b9a] mt-2 text-sm mx-auto">
            Sistem pengolahan nilai otomatis. Silakan pilih kelas atau mata pelajaran untuk melihat rincian nilai siswa.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
