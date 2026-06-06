import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Terminal, Cpu, ShieldAlert, Wifi } from 'lucide-react';

interface StartupLoaderProps {
  onComplete: () => void;
  lang?: 'en' | 'fa';
  key?: string;
}

const SYSTEM_LOGS_EN = [
  'INITIALIZING AETHER INTERFACE CLIENT...',
  'CONNECTING TO CENTRAL LABORATORY PROXY... CONNECTED',
  'ESTABLISHING SECURE MEMORY SHELL (128-BIT PARALLEL)...',
  'ALLOCATING SHIELD BLOCK REGISTERS...',
  'TESTING GALAXY ROTATIONAL SPEED COEFFICIENT... OPTIMAL',
  'PROBING CONNECTED MICROCONTROLLERS (PORT_COM_08)... OK',
  'DETERMINING HARDWARE STACK RESISTANCES... VERIFIED',
  'LOADING SCI-FI DESKTOP ENVIRONMENT... GLASSMAPPING V2.1',
  'MOUNTING PYTHON SUITE & DJANGO INTERRUPTS...',
  'CONFIGURING NEURAL NODE GRAPH TOPOLOGIES...',
  'SYSTEM INTEGRITY SECURE. WELCOME MOBIN BARATIAN.'
];

const SYSTEM_LOGS_FA = [
  'در حال راه‌اندازی کلاینت رابط کاربری اثیر...',
  'اتصال به پروکسی آزمایشگاه مرکزی... متصل شد',
  'ایجاد پوسته حافظه امن (۱۲۸ بیت موازی)...',
  'تخصیص ثبات‌های مسدودکننده شیلد...',
  'تست ضریب سرعت دوران کهکشان... بهینه',
  'بررسی میکروکنترلرهای متصل (درگاه COM_08)... تأیید شد',
  'محاسبه مقاومت استک سخت‌افزاری... تأیید شد',
  'بارگذاری محیط دسکتاپ علمی تخیلی... شبیه‌سازی نسخه ۲.۱',
  'راه‌اندازی سرویس‌های پایتون و وقفه‌های جنگو...',
  'پیکربندی توپولوژی نمودار گره‌های عصبی...',
  'امنیت سیستم یکپارچه است. خوش آمدید مبین براتیان.'
];

export default function StartupLoader({ onComplete, lang = 'en' }: StartupLoaderProps) {
  const [logs, setLogs] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  const logsSource = lang === 'fa' ? SYSTEM_LOGS_FA : SYSTEM_LOGS_EN;

  useEffect(() => {
    // Dynamically print system diagnostics
    const logInterval = setInterval(() => {
      if (currentStep < logsSource.length) {
        setLogs((prev) => [...prev, logsSource[currentStep]]);
        setCurrentStep((prev) => prev + 1);
      }
    }, 180); // Tweak speed slightly for slicker feel

    return () => clearInterval(logInterval);
  }, [currentStep, logsSource]);

  useEffect(() => {
    // Progress counter matching
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => {
            onComplete();
          }, 600);
          return 100;
        }
        // Accelerate when diagnostics complete
        const inc = currentStep >= logsSource.length ? 8 : Math.floor(Math.random() * 4) + 1;
        return Math.min(100, prev + inc);
      });
    }, 40);

    return () => clearInterval(progressInterval);
  }, [currentStep, logsSource, onComplete]);

  const isRtl = lang === 'fa';

  return (
    <div className="fixed inset-0 z-50 bg-[#0B0F14] flex flex-col items-center justify-center font-mono text-xs px-6 select-none scanline" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Background neon grid backing */}
      <div className="absolute inset-0 cyber-grid-dense opacity-30 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-lg glass-panel p-6 border border-cyan-400/20 rounded shadow-[0_0_30px_rgba(0,229,255,0.05)] relative"
      >
        {/* Aesthetic Tech UI Accents */}
        <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00E5FF]" />
        <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#00E5FF]" />
        <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[#00E5FF]" />
        <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#00E5FF]" />

        {/* Diagnostic Header */}
        <div className="flex items-center justify-between border-b border-cyan-400/10 pb-3 mb-4 text-[10px]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00E5FF] animate-ping" />
            <p className="text-[#00E5FF] tracking-wider uppercase font-bold font-display">
              {isRtl ? 'ابزار راه‌اندازی اِثیر v۴.۰.۰' : 'AETHER BOOT UTILITY v4.0.0'}
            </p>
          </div>
          <p className="text-gray-500">{isRtl ? 'شناسه: MOBIN_B' : 'CODENAME: MOBIN_B'}</p>
        </div>

        {/* Terminal Logs Sandbox */}
        <div className="h-44 overflow-y-auto pr-2 mb-6 flex flex-col gap-1.5 scrollbar-thin scrollbar-thumb-cyan-500/20 scrollbar-track-transparent">
          {logs.map((log, index) => {
            const isSuccess = log.includes('OK') || log.includes('SECURE') || log.includes('WELCOME') || log.includes('OPTIMAL') || log.includes('تأیید') || log.includes('امنیت') || log.includes('بهینه') || log.includes('خوش آمدید');
            return (
              <div key={index} className="flex gap-2">
                <span className="text-[#00E5FF]">{isRtl ? '«' : '>'}</span>
                <p className={`${isSuccess ? 'text-[#00E5FF] font-semibold' : 'text-gray-400'} leading-relaxed text-[11px]`}>
                  {log}
                </p>
              </div>
            );
          })}
          {currentStep < logsSource.length && (
            <div className="flex items-center gap-1">
              <span className="text-[#00E5FF] animate-pulse">{isRtl ? '«' : '>'}</span>
              <span className="w-1.5 h-3.5 bg-[#00E5FF] animate-pulse" />
            </div>
          )}
        </div>

        {/* Loading progress visualization */}
        <div className="space-y-2">
          <div className="flex justify-between text-[10px]">
            <span className="text-[#3B82F6] flex items-center gap-1">
              <Cpu size={12} className="animate-spin" /> {isRtl ? 'وضعیت اجرای هسته: همگام‌سازی رجیسترها' : 'LOAD STATE: SYNCING REGISTERS'}
            </span>
            <span className="text-[#00E5FF] font-bold">{progress}%</span>
          </div>

          <div className="h-2 bg-gray-900/60 rounded-full border border-cyan-400/10 overflow-hidden p-[1px]">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full rounded-full bg-gradient-to-right from-cyan-400 via-blue-500 to-purple-600 shadow-[0_0_8px_rgba(0,229,255,0.6)]"
            />
          </div>
        </div>

        {/* Extra Laboratory Telemetry Indicators */}
        <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-cyan-400/10 text-center text-[9px] text-gray-500">
          <div className="flex items-center justify-center gap-1 bg-gray-900/40 py-1.5 rounded border border-gray-800">
            <Wifi size={10} className="text-[#00E5FF]" /> {isRtl ? 'شبکه: امن' : 'LNK: SECURE'}
          </div>
          <div className="flex items-center justify-center gap-1 bg-gray-900/40 py-1.5 rounded border border-gray-800">
            <Cpu size={10} className="text-[#3B82F6]" /> {isRtl ? 'فرکانس: ۴.۸۰' : 'FRQ: 4.80 GHz'}
          </div>
          <div className="flex items-center justify-center gap-1 bg-gray-900/40 py-1.5 rounded border border-gray-800">
            <ShieldAlert size={10} className="text-[#8B5CF6]" /> {isRtl ? 'کدگذاری: اِ‌ی‌اس' : 'ENC: AES-256'}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
