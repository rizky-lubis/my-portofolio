import React, { useState } from 'react';
import { Baby, Activity, Info, TrendingUp } from 'lucide-react';

interface InteractiveStuntingWidgetProps {
  lang: 'en' | 'id';
}

export default function InteractiveStuntingWidget({ lang }: InteractiveStuntingWidgetProps) {
  const [gender, setGender] = useState<'boy' | 'girl'>('boy');
  const [ageMonths, setAgeMonths] = useState<number>(12);
  const [heightCm, setHeightCm] = useState<number>(75);

  const calculateAssessment = (g: 'boy' | 'girl', age: number, h: number) => {
    // simplified WHO growth chart standards calculation
    // Boys: median starts at 50.5 cm, grows ~2.1cm/month in year 1, ~1.0cm/month in year 2.
    // Girls: median starts at 49.8 cm, grows ~2.0cm/month in year 1, ~0.95cm/month in year 2.
    const baseMedian = g === 'boy' ? 50.5 : 49.8;
    const medianGrowth = age <= 12 ? age * 2.1 : 12 * 2.1 + (age - 12) * 1.05;
    const median = baseMedian + medianGrowth;
    const sd = 2.4 + (age * 0.08); // standard deviation expands as they grow

    const zScore = (h - median) / sd;

    let status: 'Severely Stunted' | 'Stunted' | 'Normal' | 'Tall';
    let labelEn: string;
    let labelId: string;
    let colorClass: string;
    let ringColor: string;
    let descId: string;
    let descEn: string;

    if (zScore < -3) {
      status = 'Severely Stunted';
      labelEn = 'Severely Stunted';
      labelId = 'Sangat Pendek';
      colorClass = 'text-red-400 bg-red-950/60 border-red-500/45';
      ringColor = 'bg-red-500';
      descId = 'Status gizi Sangat Pendek. Membutuhkan intervensi gizi terpadu, pemantauan asupan energi, dan rujukan ke fasilitas medis spesialis anak segera.';
      descEn = 'Severely Stunted. Requires immediate medical reference, integrated micronutrient interventions, and professional child development care.';
    } else if (zScore < -2) {
      status = 'Stunted';
      labelEn = 'Stunted';
      labelId = 'Pendek';
      colorClass = 'text-orange-400 bg-orange-950/60 border-orange-500/45';
      ringColor = 'bg-orange-500';
      descId = 'Status gizi Pendek (Berisiko Stunting). Disarankan peningkatan kualitas makanan pendamping ASI (MP-ASI), pemeriksaan sanitasi lingkungan, dan stimulasi motorik.';
      descEn = 'Stunted. Growth deceleration detected. Recommended review of weaning food diversity, water/sanitation hygiene, and regular tracking.';
    } else if (zScore > 2) {
      status = 'Tall';
      labelEn = 'Tall';
      labelId = 'Tinggi';
      colorClass = 'text-cyan-400 bg-cyan-950/60 border-cyan-500/45';
      ringColor = 'bg-cyan-500';
      descId = 'Tinggi badan di atas median kelompok usia standar WHO. Tumbuh kembang fisik sangat baik, pastikan asupan gizi makro dan mikro tetap seimbang.';
      descEn = 'Tall. Height lies significantly above average. Optimal skeletal development; maintain well-balanced general caloric and vitamin ratios.';
    } else {
      status = 'Normal';
      labelEn = 'Normal Height';
      labelId = 'Tinggi Normal';
      colorClass = 'text-emerald-400 bg-emerald-950/60 border-emerald-500/45';
      ringColor = 'bg-emerald-500';
      descId = 'Tinggi badan Ideal & Normal. Pertumbuhan anak sejalan dengan standar referensi internasional WHO. Lanjutkan pola makan bernutrisi tinggi.';
      descEn = 'Optimal Normal growth. Height aligns perfectly with international WHO benchmarks. Keep practicing supportive nutrition and monitoring.';
    }

    return { zScore, status, labelEn, labelId, colorClass, ringColor, descId, descEn, median, sd };
  };

  const { zScore, labelEn, labelId, colorClass, ringColor, descId, descEn, median, sd } = calculateAssessment(gender, ageMonths, heightCm);

  // Growth thresholds for visual chart
  const minus3SD = median - (3 * sd);
  const minus2SD = median - (2 * sd);
  const plus2SD = median + (2 * sd);

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 md:p-6 text-gray-200" id="stunting-assessment-tool">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-blue-600/20 text-blue-400 rounded-lg">
          <Baby className="w-5 h-5" />
        </div>
        <div>
          <h4 className="text-md font-semibold text-white font-sans">
            {lang === 'en' ? 'Stunting Risk Calculator (WHO-Standard)' : 'Kalkulator Risiko Stunting (Standar WHO)'}
          </h4>
          <p className="text-xs text-gray-400">
            {lang === 'en' ? 'Simulated core patient evaluation model' : 'Simulasi model analisis inti rekam medis'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-400 mb-1.5 uppercase tracking-wider">
              {lang === 'en' ? 'Child Gender' : 'Jenis Kelamin Anak'}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setGender('boy')}
                className={`py-2 px-3 rounded-lg text-xs font-semibold border transition-all flex items-center justify-center gap-2 ${
                  gender === 'boy'
                    ? 'bg-blue-600/30 border-blue-500 text-blue-300'
                    : 'bg-slate-950/40 border-slate-800 text-gray-400 hover:text-white'
                }`}
              >
                <div className={`w-2 h-2 rounded-full ${gender === 'boy' ? 'bg-blue-400 animate-ping' : 'bg-gray-600'}`}></div>
                {lang === 'en' ? 'Boy (Laki-laki)' : 'Laki-laki'}
              </button>
              <button
                type="button"
                onClick={() => setGender('girl')}
                className={`py-2 px-3 rounded-lg text-xs font-semibold border transition-all flex items-center justify-center gap-2 ${
                  gender === 'girl'
                    ? 'bg-pink-600/20 border-pink-500 text-pink-300'
                    : 'bg-slate-950/40 border-slate-800 text-gray-400 hover:text-white'
                }`}
              >
                <div className={`w-2 h-2 rounded-full ${gender === 'girl' ? 'bg-pink-400 animate-ping' : 'bg-gray-600'}`}></div>
                {lang === 'en' ? 'Girl (Perempuan)' : 'Perempuan'}
              </button>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-medium text-gray-400 mb-1">
              <span>{lang === 'en' ? 'Child Age' : 'Usia Anak'}</span>
              <span className="text-blue-400 font-bold">{ageMonths} {lang === 'en' ? 'months' : 'bulan'}</span>
            </div>
            <input
              type="range"
              min="0"
              max="24"
              value={ageMonths}
              onChange={(e) => {
                const age = Number(e.target.value);
                setAgeMonths(age);
                // Adjust height dynamically to follow range
                const approxMed = (gender === 'boy' ? 50.5 : 49.8) + (age <= 12 ? age * 2.1 : 12 * 2.1 + (age - 12) * 1.05);
                setHeightCm(Math.round(approxMed));
              }}
              className="w-full accent-blue-500 h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-gray-500 mt-1 font-mono">
              <span>0M (Newborn)</span>
              <span>12M (1 Year)</span>
              <span>24M (2 Years)</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-medium text-gray-400 mb-1">
              <span>{lang === 'en' ? 'Measured Height' : 'Tinggi Badan'}</span>
              <span className="text-blue-400 font-bold">{heightCm} cm</span>
            </div>
            <input
              type="range"
              min="40"
              max="110"
              value={heightCm}
              onChange={(e) => setHeightCm(Number(e.target.value))}
              className="w-full accent-blue-500 h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-gray-500 mt-1 font-mono">
              <span>40 cm</span>
              <span>75 cm</span>
              <span>110 cm</span>
            </div>
          </div>
        </div>

        {/* Diagnosis & Visualization */}
        <div className="flex flex-col justify-between bg-slate-950/50 rounded-xl p-4 border border-slate-800/60">
          <div>
            <div className="flex justify-between items-start mb-2.5">
              <span className="text-[10px] uppercase font-bold tracking-wider text-gray-500">
                {lang === 'en' ? 'Diagnosis Outcome' : 'Hasil Klasifikasi'}
              </span>
              <span className="text-[10px] text-gray-400 font-mono">
                Z-Score: <span className="font-bold text-gray-200">{zScore.toFixed(2)} SD</span>
              </span>
            </div>

            <div className={`p-3 rounded-lg border flex items-center gap-3 ${colorClass}`}>
              <div className={`w-3 h-3 rounded-full ${ringColor} shrink-0 animate-pulse`}></div>
              <div>
                <div className="text-sm font-extrabold uppercase tracking-wide">
                  {lang === 'en' ? labelEn : labelId}
                </div>
                <div className="text-[10px] text-gray-300 font-mono mt-0.5">
                  WHO standard median: {median.toFixed(1)} cm
                </div>
              </div>
            </div>

            <div className="mt-3 text-xs leading-relaxed text-gray-400">
              <p className="flex gap-2">
                <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>{lang === 'en' ? descEn : descId}</span>
              </p>
            </div>
          </div>

          {/* Inline growth chart visual indicator */}
          <div className="mt-4 pt-4 border-t border-slate-800/80">
            <div className="flex justify-between text-[10px] text-gray-500 font-mono mb-1.5">
              <span>{lang === 'en' ? 'Stunting Boundary' : 'Batas Stunting (-2 SD)'}</span>
              <span className="text-red-400">{minus2SD.toFixed(1)} cm</span>
            </div>

            {/* Simulated bar chart representation */}
            <div className="relative h-6 bg-slate-950 rounded-lg border border-slate-800/80 overflow-hidden flex">
              <div 
                className="bg-red-500/25 border-r border-red-500/40 h-full flex items-center justify-end pr-1 text-[8px] text-red-400 font-mono"
                style={{ width: `${((minus2SD - 38) / (110 - 38)) * 100}%` }}
              >
                Severely Stunted / Stunted
              </div>
              <div className="bg-emerald-500/10 h-full flex-1"></div>

              {/* Slider cursor indicating child current position */}
              <div 
                className="absolute top-0 bottom-0 w-1 bg-white border-x border-slate-900 shadow-lg cursor-default flex items-center justify-center"
                style={{ left: `${((heightCm - 38) / (110 - 38)) * 100}%` }}
              >
                <div className="w-2.5 h-2.5 rounded-full bg-blue-400 border border-white absolute -top-1 shadow"></div>
              </div>
            </div>

            <div className="flex justify-between text-[9px] text-gray-500 font-mono mt-1">
              <span>38 cm</span>
              <span className="text-blue-400 font-bold">{lang === 'en' ? `You are here: ${heightCm}cm` : `Tinggi Anak: ${heightCm}cm`}</span>
              <span>110 cm</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
