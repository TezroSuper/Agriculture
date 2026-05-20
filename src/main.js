import { renderHome } from './components/home.js';
import { renderServices } from './components/services.js';

const loadAgriApp = (state = 'home', categoryId = '') => {
    const root = document.getElementById('app-root');
    if (!root) return;

    const wrapLayout = (content) => `
        <header class="w-full bg-green-700 text-white p-3 flex items-center justify-between sticky top-0 z-40">
            <button onclick="window.location.href='http://localhost:5173'" class="p-1 text-white active:scale-90 transition-transform">
                <span class="material-icons text-xl block">arrow_forward</span>
            </button>
            <h1 class="text-xs font-black">ٹیزرو زراعت</h1>
        </header>
        <div class="flex-grow overflow-y-auto">${content}</div>
    `;

    if (state === 'home') root.innerHTML = wrapLayout(renderHome());
    else if (state === 'services') root.innerHTML = wrapLayout(renderServices(categoryId));
};

window.loadAgriTab = (state, id) => loadAgriApp(state, id);

// 💸 فکسڈ ہک: کھاد، بیج یا ٹریکٹر بکنگ کا فلو ڈائریکٹ بینک پر
window.triggerAgriCheckout = (itemName, price) => {
    window.location.href = `http://localhost:5174?item=${encodeURIComponent(itemName)}&amount=${encodeURIComponent(price)}&ref=agriculture`;
};

document.addEventListener('DOMContentLoaded', () => loadAgriApp('home'));
