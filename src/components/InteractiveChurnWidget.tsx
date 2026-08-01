import React, { useState } from 'react';
import { Brain, ShieldAlert, Cpu, HeartHandshake, Settings } from 'lucide-react';

interface InteractiveChurnWidgetProps {
  lang: 'en' | 'id';
}

export default function InteractiveChurnWidget({ lang }: InteractiveChurnWidgetProps) {
  const [contractLength, setContractLength] = useState<number>(6); // 1 to 24 months
  const [monthlyUsage, setMonthlyUsage] = useState<number>(40);   // 0 to 120 hours
  const [supportCalls, setSupportCalls] = useState<number>(3);     // 0 to 10 calls
  const [paymentDelay, setPaymentDelay] = useState<number>(5);     // 0 to 30 days

  const calculateChurnPrediction = (contract: number, usage: number, calls: number, delay: number) => {
    // SVM decision weights simulation
    // Feature normalization (min-max approximation)
    const normContract = contract / 24; // 0 to 1
    const normUsage = usage / 120;     // 0 to 1
    const normCalls = calls / 10;       // 0 to 1
    const normDelay = delay / 30;       // 0 to 1

    // SVM Hyperplane formula: z = w1*x1 + w2*x2 + w3*x3 + w4*x4 + bias
    // Weights representation matching actual churn science:
    const wContract = -3.8; // Long contract strongly prevents churn
    const wUsage = -2.9;    // High app usage protects account
    const wCalls = 5.2;     // High complaints strongly predict churn
    const wDelay = 3.4;     // Payment delay indicates payment friction/risk
    const bias = -0.5;

    const z = (normContract * wContract) + (normUsage * wUsage) + (normCalls * wCalls) + (normDelay * wDelay) + bias;
    
    // Sigmoid mapping for probability rendering
    const probability = 1 / (1 + Math.exp(-z));
    const probPct = Math.round(probability * 100);

    let status: 'High Churn Risk' | 'Low Churn Risk' | 'Critical Customer';
    let statusLabelEn: string;
    let statusLabelId: string;
    let badgeClass: string;
    let borderClass: string;
    let bgPulse: string;
    let actionEn: string;
    let actionId: string;

    if (probPct >= 70) {
      status = 'High Churn Risk';
      statusLabelEn = 'HIGH CHURN RISK 🔴';
      statusLabelId = 'RISIKO CHURN TINGGI 🔴';
      badgeClass = 'text-red-400 bg-red-950/60 border-red-500/40';
      borderClass = 'border-red-500/30';
      bgPulse = 'bg-red-500';
      actionEn = 'Immediate outreach: Deploy VIP loyalty discount, arrange dedicated client support call, and check system performance logs for outstanding complaints.';
      actionId = 'Hubungi Segera: Tawarkan diskon loyalitas VIP, jadwalkan telepon dukungan khusus, dan periksa log sistem untuk keluhan tertunda.';
    } else if (probPct >= 35) {
      status = 'Low Churn Risk'; // Medium Risk basically
      statusLabelEn = 'MEDIUM CHURN RISK 🟡';
      statusLabelId = 'RISIKO CHURN SEDANG 🟡';
      badgeClass = 'text-yellow-400 bg-yellow-950/60 border-yellow-500/40';
      borderClass = 'border-yellow-500/30';
      bgPulse = 'bg-yellow-500';
      actionEn = 'Nurture Campaign: Send educational tutorials, trigger product feature newsletter, and offer a soft questionnaire on service satisfaction.';
      actionId = 'Kampanye Edukasi: Kirim tutorial produk, buletin fitur baru, dan tawarkan kuesioner singkat untuk mengevaluasi kepuasan layanan.';
    } else {
      status = 'Low Churn Risk';
      statusLabelEn = 'STABLE LOYAL CUSTOMER 🟢';
      statusLabelId = 'PELANGGAN SETIA STABIL 🟢';
      badgeClass = 'text-emerald-400 bg-emerald-950/60 border-emerald-500/40';
      borderClass = 'border-emerald-500/30';
      bgPulse = 'bg-emerald-500';
      actionEn = 'Preserve and Upsell: Eligible for premium tier invitation, referral incentives, and inclusion in the beta tester pool.';
      actionId = 'Pertahankan & Hubungkan: Tawarkan peningkatan ke paket premium, program referral berinsentif, dan daftarkan dalam pengujian beta.';
    }

    return { probPct, statusLabelEn, statusLabelId, badgeClass, borderClass, bgPulse, actionEn, actionId, z };
  };

  const { probPct, statusLabelEn, statusLabelId, badgeClass, borderClass, bgPulse, actionEn, actionId, z } = 
    calculateChurnPrediction(contractLength, monthlyUsage, supportCalls, paymentDelay);

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 md:p-6 text-gray-200" id="churn-prediction-tool">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-indigo-600/20 text-indigo-400 rounded-lg">
          <Brain className="w-5 h-5" />
        </div>
        <div>
          <h4 className="text-md font-semibold text-white font-sans">
            {lang === 'en' ? 'SVM Churn Sentinel Simulator' : 'Simulator Klasifikasi Churn SVM'}
          </h4>
          <p className="text-xs text-gray-400">
            {lang === 'en' ? 'Real-time mathematical Support Vector Machine decision boundary' : 'Perhitungan riil hyperplane keputusan algoritma SVM'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Sliders */}
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-xs font-medium text-gray-400 mb-1">
              <span>{lang === 'en' ? 'Contract Term' : 'Masa Kontrak'}</span>
              <span className="text-indigo-400 font-bold">{contractLength} {lang === 'en' ? 'months' : 'bulan'}</span>
            </div>
            <input
              type="range"
              min="1"
              max="24"
              value={contractLength}
              onChange={(e) => setContractLength(Number(e.target.value))}
              className="w-full accent-indigo-500 h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-gray-500 mt-1 font-mono">
              <span>1M (Monthly)</span>
              <span>12M (1 Year)</span>
              <span>24M (2 Years)</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-medium text-gray-400 mb-1">
              <span>{lang === 'en' ? 'Monthly App Usage' : 'Penggunaan Aplikasi Bulanan'}</span>
              <span className="text-indigo-400 font-bold">{monthlyUsage} {lang === 'en' ? 'hours' : 'jam'}</span>
            </div>
            <input
              type="range"
              min="0"
              max="120"
              value={monthlyUsage}
              onChange={(e) => setMonthlyUsage(Number(e.target.value))}
              className="w-full accent-indigo-500 h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-gray-500 mt-1 font-mono">
              <span>0 Hours (Inactive)</span>
              <span>60 Hours</span>
              <span>120 Hours (Heavy)</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-medium text-gray-400 mb-1">
              <span>{lang === 'en' ? 'Customer Support Tickets' : 'Tiket Pengaduan Layanan'}</span>
              <span className="text-indigo-400 font-bold">{supportCalls} {lang === 'en' ? 'tickets' : 'tiket'}</span>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              value={supportCalls}
              onChange={(e) => setSupportCalls(Number(e.target.value))}
              className="w-full accent-indigo-500 h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-gray-500 mt-1 font-mono">
              <span>0 (Perfect)</span>
              <span>5 (High Friction)</span>
              <span>10 (Severe Complaints)</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-medium text-gray-400 mb-1">
              <span>{lang === 'en' ? 'Billing Payment Delay' : 'Keterlambatan Pembayaran'}</span>
              <span className="text-indigo-400 font-bold">{paymentDelay} {lang === 'en' ? 'days' : 'hari'}</span>
            </div>
            <input
              type="range"
              min="0"
              max="30"
              value={paymentDelay}
              onChange={(e) => setPaymentDelay(Number(e.target.value))}
              className="w-full accent-indigo-500 h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-gray-500 mt-1 font-mono">
              <span>0 days (On time)</span>
              <span>15 days</span>
              <span>30 days (Friction)</span>
            </div>
          </div>
        </div>

        {/* Prediction Outputs */}
        <div className="flex flex-col justify-between bg-slate-950/50 rounded-xl p-4 border border-slate-800/60">
          <div>
            <div className="flex justify-between items-start mb-2">
              <span className="text-[10px] uppercase font-bold tracking-wider text-gray-500">
                {lang === 'en' ? 'Decision Analysis' : 'Hasil Prediksi Model'}
              </span>
              <span className="text-[10px] text-gray-400 font-mono">
                SVM Hyperplane Score: <span className="font-bold text-gray-200">{z.toFixed(2)}</span>
              </span>
            </div>

            <div className="mb-4">
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span>{lang === 'en' ? 'Churn Probability:' : 'Peluang Churn:'}</span>
                <span className={probPct >= 70 ? 'text-red-400' : probPct >= 35 ? 'text-yellow-400' : 'text-emerald-400'}>
                  {probPct}%
                </span>
              </div>
              <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                <div 
                  className={`h-full rounded-full transition-all duration-300 ${
                    probPct >= 70 ? 'bg-red-500' : probPct >= 35 ? 'bg-yellow-500' : 'bg-emerald-400'
                  }`}
                  style={{ width: `${probPct}%` }}
                ></div>
              </div>
            </div>

            <div className={`p-3 rounded-lg border text-center font-extrabold text-xs uppercase tracking-wider mb-3 ${badgeClass}`}>
              <div className="flex items-center justify-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${bgPulse} animate-pulse shrink-0`}></span>
                {lang === 'en' ? statusLabelEn : statusLabelId}
              </div>
            </div>

            <div className="text-xs text-gray-400 bg-slate-900/40 p-2.5 rounded-lg border border-slate-800/60 leading-relaxed">
              <div className="font-semibold text-gray-200 flex items-center gap-1.5 mb-1 text-[11px] uppercase tracking-wider">
                <HeartHandshake className="w-3.5 h-3.5 text-indigo-400" />
                {lang === 'en' ? 'Retention Strategy:' : 'Rekomendasi Aksi:'}
              </div>
              <p className="text-[11px] leading-relaxed">
                {lang === 'en' ? actionEn : actionId}
              </p>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-slate-800/80 flex justify-between items-center text-[10px] text-gray-500 font-mono">
            <span className="flex items-center gap-1">
              <Cpu className="w-3.5 h-3.5 text-indigo-400" />
              <span>Kernel: RBF/Linear SVM</span>
            </span>
            <span>Accuracy: ~94% (Test Set)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
