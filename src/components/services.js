export const renderAgriServices = () => {
    return `
    <main class="p-4 space-y-4 select-none pb-24">
        <div class="flex items-center justify-between border-b border-gray-100 pb-2">
            <button id="back-to-agri-home" class="p-1.5 bg-gray-100 text-gray-700 rounded-lg active:scale-90 transition-transform">
                <span class="material-icons text-lg block">arrow_forward</span>
            </button>
            <h2 class="text-xs font-black text-gray-900 uppercase tracking-wide">ٹریکٹر و رینٹل سروسز</h2>
            <div class="w-8"></div>
        </div>

        <div class="space-y-2.5">
            <div class="border border-gray-200 rounded-xl p-3 bg-white flex items-center justify-between gap-3">
                <button id="book-now-btn" class="bg-[#0A192F] text-white font-black text-[8.5px] px-3 py-2 rounded-lg active:scale-95 transition-all shrink-0">بک کریں</button>
                <div class="text-right flex-grow min-w-0">
                    <h4 class="text-[10.5px] font-black text-gray-900">میسی فرگوسن 385 (ڈرائیور کے ساتھ)</h4>
                    <p class="text-[8px] font-bold text-gray-400 mt-0.5">ہل چلانے اور لیولنگ کے لیے بہترین ریٹ</p>
                    <span class="text-[10px] font-mono font-black text-gray-700 block mt-1">Rs. 2,500 / گھنٹہ</span>
                </div>
            </div>

            <div class="border border-gray-200 rounded-xl p-3 bg-white flex items-center justify-between gap-3">
                <button class="bg-gray-200 text-gray-500 font-black text-[8.5px] px-3 py-2 rounded-lg shrink-0 cursor-not-allowed">بک ہو چکا</button>
                <div class="text-right flex-grow min-w-0">
                    <h4 class="text-[10.5px] font-black text-gray-400">جدید ہارویسٹر (فصل کٹائی مشین)</h4>
                    <p class="text-[8px] font-bold text-gray-300 mt-0.5">پورے کینٹ ریجن میں ڈلیوری دستیاب ہے</p>
                    <span class="text-[10px] font-mono font-black text-gray-400 block mt-1">Rs. 6,000 / گھنٹہ</span>
                </div>
            </div>
        </div>
    </main>
    `;
};
