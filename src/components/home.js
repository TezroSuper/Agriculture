export const renderAgriHome = () => {
    return `
    <main class="p-4 space-y-4 select-none pb-24">
        <div class="bg-[#0A192F] text-white p-3 rounded-xl shadow-md border border-white/10">
            <p class="text-[9.5px] font-black text-center">🌾 تیزرو کسان اسکیم: رجسٹرڈ ڈیلرز سے سستا بیج اور آٹو پیمنٹ سہولت! 🌾</p>
        </div>

        <div class="space-y-2">
            <h3 class="text-[9px] font-black text-gray-400 uppercase tracking-wider px-0.5">زرعی سروسز (Agri Services)</h3>
            <div class="grid grid-cols-2 gap-2.5">
                <div id="go-to-services" class="border border-gray-200 p-3 rounded-xl bg-white flex items-center justify-between gap-2 cursor-pointer hover:border-gray-300 active:scale-98 transition-all">
                    <div class="text-right">
                        <span class="text-[10px] font-black text-gray-900 block">ٹریکٹر و آلات</span>
                        <span class="text-[7.5px] font-bold text-gray-400 block mt-0.5">رینٹل سروسز لائیو</span>
                    </div>
                    <img src="/public/butans/egryculter.jpg" class="h-10 w-10 object-contain" alt="Tractor">
                </div>
                <div class="border border-gray-200 p-3 rounded-xl bg-white flex items-center justify-between gap-2 cursor-pointer hover:border-gray-300 active:scale-98 transition-all">
                    <div class="text-right">
                        <span class="text-[10px] font-black text-gray-900 block">لائیو اسٹاک منڈی</span>
                        <span class="text-[7.5px] font-bold text-gray-400 block mt-0.5">مویشی خریدیں و بیچیں</span>
                    </div>
                    <img src="/public/butans/live-stok.jpg" class="h-10 w-10 object-contain" alt="Livestock">
                </div>
            </div>
        </div>

        <div class="space-y-2">
            <h3 class="text-[9px] font-black text-gray-400 uppercase tracking-wider px-0.5">مارکیٹ پلیس (Marketplace)</h3>
            <div class="space-y-2">
                <div class="border border-gray-200 rounded-xl p-3 bg-white flex items-center justify-between gap-3">
                    <button class="bg-[#0D47A1] text-white font-black text-[8.5px] px-3 py-1.5 rounded-lg active:scale-95 transition-transform shrink-0">خریدیں</button>
                    <div class="text-right min-w-0">
                        <h4 class="text-[10.5px] font-black text-gray-900">پریمیم گندم بیج (50 کلو)</h4>
                        <p class="text-[8px] font-bold text-gray-400 mt-0.5">تصدیق شدہ گورنمنٹ ڈیلر • فاسٹ ڈلیوری</p>
                        <span class="text-[10px] font-mono font-black text-[#0D47A1] block mt-1">Rs. 4,200</span>
                    </div>
                </div>
                <div class="border border-gray-200 rounded-xl p-3 bg-white flex items-center justify-between gap-3">
                    <button class="bg-[#0D47A1] text-white font-black text-[8.5px] px-3 py-1.5 rounded-lg active:scale-95 transition-transform shrink-0">خریدیں</button>
                    <div class="text-right min-w-0">
                        <h4 class="text-[10.5px] font-black text-gray-900">سولر ٹیوب ویل پمپ (بڑے فارم کے لیے)</h4>
                        <p class="text-[8px] font-bold text-gray-400 mt-0.5">انسٹالیشن اور 2 سال کی ٹیزرو وارنٹی کے ساتھ</p>
                        <span class="text-[10px] font-mono font-black text-[#0D47A1] block mt-1">Rs. 85,000</span>
                    </div>
                </div>
            </div>
        </div>
    </main>
    `;
};
