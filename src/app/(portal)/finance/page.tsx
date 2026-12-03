"use client";

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Banknote, Search, TrendingUp, History, ArrowUpRight } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function FinancePage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#1a1c21]">Keuangan & SPP</h2>
          <p className="text-sm font-medium text-[#7c8b9a]">Pantau status pembayaran dan riwayat transaksi</p>
        </div>
        <div className="flex items-center gap-3">
          <Button className="coral-btn rounded-xl px-6 font-bold text-sm">
            Log Pembayaran
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 rounded-[2rem] border-none premium-shadow bg-white overflow-hidden">
          <CardContent className="p-8">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-bold text-[#1a1c21]">Status Penagihan</h3>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-bold uppercase">
                <TrendingUp className="size-3" /> Terkendali
              </div>
            </div>
            
            <div className="grid gap-8 sm:grid-cols-2">
              <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100">
                <p className="text-[10px] font-bold text-[#7c8b9a] uppercase tracking-widest">SPP Terkumpul (Bulan Ini)</p>
                <p className="mt-2 text-3xl font-black text-[#1a1c21]">Rp 142,5M</p>
                <div className="mt-4 flex items-center gap-2 text-xs font-bold text-emerald-600">
                  <ArrowUpRight className="size-3" /> +12.4% dari bulan lalu
                </div>
              </div>
              <div className="p-6 rounded-3xl bg-rose-50 border border-rose-100">
                <p className="text-[10px] font-bold text-rose-800/60 uppercase tracking-widest">Tunggakan Siswa</p>
                <p className="mt-2 text-3xl font-black text-rose-700">Rp 8,2M</p>
                <p className="mt-4 text-xs font-bold text-rose-600/80">Membutuhkan tindak lanjut segera</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-[2rem] border-none premium-shadow bg-[#1a1c21] text-white overflow-hidden">
          <CardContent className="p-8 h-full flex flex-col justify-between">
            <div>
              <div className="size-12 rounded-2xl bg-white/10 flex items-center justify-center mb-6 text-primary">
                <Banknote className="size-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">Dompet Digital Sekolah</h3>
              <p className="text-sm text-white/60">Saldo tersedia untuk operasional dan penggajian guru.</p>
            </div>
            <div className="mt-12">
               <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">Total Saldo</p>
               <p className="text-4xl font-black">Rp 2.4B</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="rounded-[2rem] border-none premium-shadow bg-white overflow-hidden">
        <CardContent className="p-8">
           <div className="flex items-center gap-2 mb-6">
             <History className="size-5 text-[#7c8b9a]" />
             <h3 className="font-bold text-[#1a1c21]">Riwayat Transaksi Terakhir</h3>
           </div>
           <div className="flex flex-col items-center justify-center py-12 text-center border-2 border-dashed border-slate-100 rounded-3xl">
              <p className="text-sm text-[#7c8b9a]">Belum ada riwayat transaksi untuk periode ini.</p>
           </div>
        </CardContent>
      </Card>
    </div>
  );
}
