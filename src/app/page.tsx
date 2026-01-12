import React from 'react';
import { MessageCircle, Globe, ShieldCheck, Zap } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Hero Section */}
      <header className="max-w-5xl mx-auto pt-20 pb-16 px-6 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight mb-4">
          The <span className="text-blue-600 font-black italic">$1</span> Mentor
        </h1>
        <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
          Kết nối học sinh với chuyên gia hàng đầu thế giới qua Telegram.
        </p>
        <a href="https://t.me/YourBotLink" className="bg-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-700 transition flex items-center justify-center w-fit mx-auto gap-2">
          <MessageCircle size={24} /> Bắt đầu ngay trên Telegram
        </a>
      </header>

      {/* Mission Section */}
      <section className="bg-white py-16 px-6 border-y border-slate-200">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-10">
          <div className="text-center">
            <Globe className="mx-auto text-blue-500 mb-4" size={40} />
            <h3 className="font-bold text-xl mb-2">Giá trị cao - Phí tối thiểu</h3>
            <p className="text-slate-600">1 USD để duy trì hạ tầng. Mentor tham gia vì tinh thần cộng đồng.</p>
          </div>
          <div className="text-center">
            <Zap className="mx-auto text-yellow-500 mb-4" size={40} />
            <h3 className="font-bold text-xl mb-2">Hỗ trợ bởi AI</h3>
            <p className="text-slate-600">AI giúp lọc câu hỏi rác và tối ưu hóa thời gian của chuyên gia.</p>
          </div>
          <div className="text-center">
            <ShieldCheck className="mx-auto text-green-500 mb-4" size={40} />
            <h3 className="font-bold text-xl mb-2">Không rào cản</h3>
            <p className="text-slate-600">Chỉ cần Telegram, không cần cài đặt phức tạp, không cần mạng mạnh.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 text-center text-slate-400 text-sm">
        © 2026 The $1 Mentor Project. Built with Golang & Next.js.
      </footer>
    </div>
  );
}