import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Terminal, ShieldAlert, Cpu } from 'lucide-react';
import { playHoverSound, playClickSound } from '../utils/audio';
import { DICTIONARY } from '../utils/translations';

interface ContactHUDProps {
  lang?: 'en' | 'fa';
}

export default function ContactHUD({ lang = 'en' }: ContactHUDProps) {
  const t = DICTIONARY[lang];

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [txState, setTxState] = useState<'idle' | 'packaging' | 'transmitting' | 'complete'>('idle');
  const [consoleLogs, setConsoleLogs] = useState<string[]>([
    'STANDBY PROTOCOLS ACTIVE ON CHANNEL SECURE_SMTP',
    'READY FOR COORDINATE INJECTION.'
  ]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleTransmit = (e: React.FormEvent) => {
    e.preventDefault();
    playClickSound();
    if (!formData.name || !formData.email || !formData.message) {
      setConsoleLogs((prev) => [...prev, lang === 'fa' ? 'خطا در ارسال: تمام بخش‌ها باید پر شوند.' : 'TRANSMISSION ERROR: ALL SEGMENTS MUST BE COMPLETE.']);
      return;
    }

    // Trigger simulation sequence
    setTxState('packaging');
    const packLog = lang === 'fa' ? 
      ['درحال بسته‌بندی داده‌های پیام...', `شناسه فرستنده: [${formData.name}]`, `مسیر: [${formData.email}]`] :
      ['PACKAGING PAYLOAD CORE DATA...', `SENDER SPEC: [${formData.name}]`, `ROUTE: [${formData.email}]`];

    setConsoleLogs((prev) => [...prev, ...packLog]);

    setTimeout(() => {
      setTxState('transmitting');
      setConsoleLogs((prev) => [...prev, lang === 'fa' ? 'در حال ارسال و تزریق اطلاعات به میزبان...' : 'INJECTING PAYLOAD TO LAB PROXY MESH... TRANSMITTING...']);

      setTimeout(() => {
        setTxState('complete');
        setConsoleLogs((prev) => [...prev, lang === 'fa' ? 'موفقیت: بسته داده به طور ایمن در سرور ثبت شد.' : 'SUCCESS: METADATA CAPTURED. PACKET HAS SECURELY INJECTED.']);
        setFormData({ name: '', email: '', message: '' });
      }, 1500);
    }, 1000);
  };

  return (
    <div className="bg-white/5 border border-white/10 p-6 sm:p-8 rounded-3xl relative backdrop-blur-lg shadow-2xl shadow-[#00E5FF]/5" id="contact-terminal">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Dynamic Interactive Transmission Form Grid */}
        <form onSubmit={handleTransmit} className="flex-1 space-y-5">
          <div className="border-b border-white/5 pb-3 select-none">
            <h3 className="text-base font-bold font-display text-white tracking-widest">{t.contactTitle}</h3>
            <p className="text-[9px] text-slate-500 font-mono uppercase mt-1">TRANSMIT TO: Guest_Aether@Host_Mobin_B</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[8px] font-mono text-slate-400 uppercase tracking-widest block font-medium">{t.contactFieldName}</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                onFocus={playClickSound}
                disabled={txState !== 'idle' && txState !== 'complete'}
                className="w-full bg-black/25 border border-white/5 rounded-xl px-4 py-2.5 font-mono text-xs text-white focus:outline-none focus:border-[#00E5FF]/40 transition-all placeholder:text-slate-600"
                placeholder={lang === 'fa' ? 'نام یا شناسه شما...' : 'ENTERPRISE COLDROUTE'}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[8px] font-mono text-slate-400 uppercase tracking-widest block font-medium">{t.contactFieldEmail}</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                onFocus={playClickSound}
                disabled={txState !== 'idle' && txState !== 'complete'}
                className="w-full bg-black/25 border border-white/5 rounded-xl px-4 py-2.5 font-mono text-xs text-white focus:outline-none focus:border-[#00E5FF]/40 transition-all placeholder:text-slate-600"
                placeholder="node@network.org"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[8px] font-mono text-slate-400 uppercase tracking-widest block font-medium">{t.contactFieldMessage}</label>
            <textarea
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleInputChange}
              onFocus={playClickSound}
              disabled={txState !== 'idle' && txState !== 'complete'}
              className="w-full bg-black/25 border border-white/5 rounded-xl px-4 py-2.5 font-mono text-xs text-white focus:outline-none focus:border-[#00E5FF]/40 transition-all resize-none leading-relaxed placeholder:text-slate-600"
              placeholder={lang === 'fa' ? 'جزئیات پیام خود را اینجا وارد کنید...' : 'Enter details and metrics you wish to relay to Mobin...'}
            />
          </div>

          <button
            type="submit"
            onMouseEnter={playHoverSound}
            disabled={txState !== 'idle' && txState !== 'complete'}
            className="w-full font-mono text-xs py-3 rounded-lg bg-[#00E5FF] hover:brightness-110 font-bold text-[#0B0F14] shadow-lg shadow-[#00E5FF]/20 flex items-center justify-center gap-2 cursor-pointer transition-all uppercase tracking-widest"
          >
            {txState === 'idle' && (
              <>
                <Send size={13} className="text-[#0B0F14]" /> {t.contactBtnTransmit}
              </>
            )}
            {txState === 'packaging' && (
              <>
                <Cpu size={13} className="animate-spin text-[#0B0F14]" /> {lang === 'fa' ? 'در حال کامپایل و مرتب‌سازی داده‌ها...' : 'COMPILING CORE METADATA'}
              </>
            )}
            {txState === 'transmitting' && (
              <>
                <Terminal size={13} className="animate-pulse text-[#0B0F14]" /> {lang === 'fa' ? 'در حال برقراری ارتباط با پورت آزمایشگاه...' : 'RELAYING DATA STREAM'}
              </>
            )}
            {txState === 'complete' && (
              <>
                {lang === 'fa' ? 'ارسال با موفقیت انجام شد // دوباره بفرستید' : 'PACKET INJECT COMPLIANT // SEND MORE'}
              </>
            )}
          </button>
        </form>

        {/* Diagnostic log monitor readout frame */}
        <div className="w-full lg:w-[350px] bg-black/30 rounded-2xl border border-white/5 p-4 font-mono text-[9px] text-slate-400 flex flex-col justify-between h-[300px] lg:h-auto">
          <div className="space-y-3 flex-1 overflow-y-auto cyber-scrollbar pr-1 pb-3">
            <div className="flex items-center gap-1.5 text-[#00E5FF] font-bold border-b border-white/5 pb-2 select-none text-[10px]">
              <Terminal size={12} /> // TRANS_DIAG_CONSOLE
            </div>
            {consoleLogs.map((log, idx) => (
              <div key={idx} className="flex gap-1.5 leading-normal">
                <span className="text-[#3B82F6]">{`>`}</span>
                <p className={log.includes('SUCCESS') || log.includes('موفقیت') ? 'text-[#00E5FF]' : log.includes('ERROR') || log.includes('خطا') ? 'text-red-405 font-medium' : ''}>{log}</p>
              </div>
            ))}
          </div>

          {/* Micro Status Bar Details */}
          <div className="border-t border-white/5 pt-3 mt-4 flex justify-between items-center text-slate-500 select-none">
            <div>GATEWAY: STABLE</div>
            <div className="flex items-center gap-1.5 text-[#00E5FF] font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] shadow-[0_0_8px_#00E5FF]" /> ONLINE
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

