import React, { useState } from 'react';
import { Database, ArrowLeftRight } from 'lucide-react';

export const DatabaseCompareCard: React.FC = () => {
  const [selected, setSelected] = useState<'both' | 'postgres' | 'mysql'>('both');

  return (
    <div className="mt-6 rounded-lg border border-[#21262D] bg-[#0D1117] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-[#21262D] bg-[#161B22]">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#E6EDF3]">
          <Database className="w-4 h-4 text-[#00ADD8]" />
          <span>PostgreSQL (psql) နှင့် MySQL နှိုင်းယှဉ်ချက်</span>
        </div>
        <div className="flex items-center gap-1 bg-[#0B0F14] p-0.5 rounded border border-[#21262D] text-xs">
          <button
            onClick={() => setSelected('both')}
            className={`px-2.5 py-1 rounded transition-colors ${
              selected === 'both'
                ? 'bg-[#21262D] text-white'
                : 'text-[#8B949E] hover:text-white'
            }`}
          >
            ၂ ခုလုံး
          </button>
          <button
            onClick={() => setSelected('postgres')}
            className={`px-2.5 py-1 rounded transition-colors ${
              selected === 'postgres'
                ? 'bg-[#00ADD8]/20 text-[#00ADD8]'
                : 'text-[#8B949E] hover:text-white'
            }`}
          >
            PostgreSQL
          </button>
          <button
            onClick={() => setSelected('mysql')}
            className={`px-2.5 py-1 rounded transition-colors ${
              selected === 'mysql'
                ? 'bg-amber-500/20 text-amber-400'
                : 'text-[#8B949E] hover:text-white'
            }`}
          >
            MySQL
          </button>
        </div>
      </div>

      <div
        className={`grid gap-px bg-[#21262D] ${
          selected === 'both' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
        }`}
      >
        {(selected === 'both' || selected === 'postgres') && (
          <div className="bg-[#0D1117] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[#00ADD8]/15 text-[#00ADD8] border border-[#00ADD8]/30">
                7.golang_auth_postgres
              </span>
              <span className="text-xs font-mono text-[#8B949E]">Port: 5432</span>
            </div>
            <ul className="space-y-2 text-xs text-[#C9D1D9]">
              <li>
                <span className="text-[#8B949E]">Driver:</span>{' '}
                <code className="text-[#79C0FF]">gorm.io/driver/postgres</code> (pgx/v5)
              </li>
              <li>
                <span className="text-[#8B949E]">DSN ပုံစံ:</span>
                <pre className="mt-1 p-2 rounded bg-[#0B0F14] border border-[#21262D] text-[11px] text-[#A5D6FF] overflow-x-auto">
                  host=localhost user=postgres password=... dbname=auth_db port=5432 sslmode=disable
                </pre>
              </li>
              <li className="text-[#8B949E]">
                • JSONB, Full-Text Search နဲ့ Complex Queries တွေအတွက် အထူးသင့်တော်ပါတယ်။
              </li>
            </ul>
          </div>
        )}

        {(selected === 'both' || selected === 'mysql') && (
          <div className="bg-[#0D1117] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-amber-500/15 text-amber-400 border border-amber-500/30">
                8.golang_auth_mysql
              </span>
              <span className="text-xs font-mono text-[#8B949E]">Port: 3306</span>
            </div>
            <ul className="space-y-2 text-xs text-[#C9D1D9]">
              <li>
                <span className="text-[#8B949E]">Driver:</span>{' '}
                <code className="text-amber-300">gorm.io/driver/mysql</code> (go-sql-driver)
              </li>
              <li>
                <span className="text-[#8B949E]">DSN ပုံစံ:</span>
                <pre className="mt-1 p-2 rounded bg-[#0B0F14] border border-[#21262D] text-[11px] text-[#A5D6FF] overflow-x-auto">
                  user:pass@tcp(127.0.0.1:3306)/auth_db?charset=utf8mb4&amp;parseTime=True&amp;loc=Local
                </pre>
              </li>
              <li className="text-[#8B949E]">
                • မြန်မာစာ Unicode အတွက် <code className="text-amber-300">charset=utf8mb4</code> နှင့် Time scan အတွက် <code className="text-amber-300">parseTime=True</code> မဖြစ်မနေ ထည့်ရပါမယ်။
              </li>
            </ul>
          </div>
        )}
      </div>

      <div className="px-4 py-2.5 bg-[#161B22]/60 border-t border-[#21262D] flex items-center gap-2 text-xs text-[#8B949E]">
        <ArrowLeftRight className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
        <span>
          Clean Architecture ကြောင့် <code className="text-[#E6EDF3]">users_handler.go</code> နှင့်{' '}
          <code className="text-[#E6EDF3]">users_service.go</code> တို့ကို မပြင်ဘဲ DB Driver တစ်ခုတည်းသာ ပြောင်းလဲနိုင်ပါတယ်။
        </span>
      </div>
    </div>
  );
};
