export const renderAgriInvoice = () => {
    return `
    <main class="p-4 space-y-4 select-none pb-24">
        <div class="bg-white border border-gray-200 rounded-2xl shadow-xl p-4 space-y-4 relative overflow-hidden">
            <div class="absolute top-0 inset-x-0 h-1.5 bg-green-600"></div>

            <div class="text-center py-2 space-y-1">
                <div class="w-9 h-9 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto border border-green-200">
                    <span class="material-icons text-xl font-black">check_circle</span>
                </div>
                <h2 class="text-xs font-black text-gray-900 uppercase tracking-wide mt-1">آرڈر بک ہو گیا!</h2>
                <p class="text-[7.5px] font-bold text-gray-400">ٹیزرو کسان نیٹ ورک لائیو گیٹ وے</p>
            </div>

            <div class="space-y-1.5 bg-gray-50 border border-gray-100 p-2.5 rounded-xl">
                <div class="flex justify-between items-center text-[9px] font-bold text-gray-600">
                    <span>میسی فرگوسن رینٹل (2 گھنٹے)</span>
                    <span class="font-mono">Rs. 5,000.00</span>
                </div>
                <div class="flex justify-between items-center text-[9px] font-bold text-gray-600">
                    <span>ڈلیوری و فیول چارجز</span>
                    <span class="font-mono">Rs. 300.00</span>
                </div>
                <hr class="border-gray-200 my-1">
                <div class="flex justify-between items-center text-[11px] font-black text-gray-900">
                    <span>کل کٹوتی (Tezro Bank)</span>
                    <span class="font-mono text-green-600">Rs. 5,300.00</span>
                </div>
            </div>

            <div class="border border-green-100 bg-green-50/40 p-2.5 rounded-xl flex items-center justify-between text-right">
                <span class="text-[7.5px] font-black text-green-700 bg-green-100 px-2 py-0.5 rounded border border-green-200/50 uppercase">PAID VIA WALLET</span>
                <div class="min-w-0">
                    <span class="text-[8px] font-black text-gray-800 block">ٹیزرو ڈیجیٹل والٹ کلیئرنس</span>
                    <span class="text-[7px] font-mono font-bold text-gray-400 block mt-0.5">Txn ID: TZ-AGRI-9921</span>
                </div>
            </div>
        </div>

        <button id="go-to-main-home" class="w-full bg-[#0A192F] hover:bg-[#0D47A1] text-white py-3 rounded-xl font-black text-xs tracking-wide uppercase transition-all shadow-md active:scale-[0.99] flex items-center justify-center gap-1.5">
            <span class="material-icons text-sm">home</span> مرکزی ہوم اسکرین پر جائیں
        </button>
    </main>
    `;
};
