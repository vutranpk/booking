// Toast Notification Utility (Vanilla JS + TailwindCSS)
const Toast = {
  container: null,

  init() {
    this.container = document.getElementById('toast-container');
    if (!this.container) {
      this.container = document.createElement('div');
      this.container.id = 'toast-container';
      document.body.appendChild(this.container);
    }
    this.container.className = 'fixed bottom-4 sm:bottom-5 left-3 right-3 sm:left-auto sm:right-5 z-[9999] flex flex-col gap-2 sm:max-w-sm sm:w-full pointer-events-none';
  },

  show(message, type = 'info', title = '') {
    if (!this.container) this.init();

    const types = {
      success: {
        bg: 'bg-white border-emerald-200 text-slate-900',
        iconBg: 'bg-emerald-600 text-white',
        icon: '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>',
        defaultTitle: 'Thành công',
        duration: 2600
      },
      error: {
        bg: 'bg-rose-50 border-rose-200 text-rose-950',
        iconBg: 'bg-rose-600 text-white',
        icon: '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12"/></svg>',
        defaultTitle: 'Lỗi',
        duration: 4200
      },
      warning: {
        bg: 'bg-amber-50 border-amber-200 text-amber-950',
        iconBg: 'bg-amber-500 text-white',
        icon: '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>',
        defaultTitle: 'Chú ý',
        duration: 3600
      },
      info: {
        bg: 'bg-white border-slate-200 text-slate-900',
        iconBg: 'bg-slate-900 text-white',
        icon: '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',
        defaultTitle: 'Thông báo',
        duration: 2600
      }
    };

    const cfg = types[type] || types.info;
    const toast = document.createElement('div');
    toast.className = `pointer-events-auto flex items-start gap-2.5 px-3.5 py-2.5 rounded-xl border shadow-lg ${cfg.bg} transform transition-all duration-200 translate-y-2 opacity-0`;

    toast.innerHTML = `
      <div class="flex-shrink-0 w-7 h-7 rounded-lg ${cfg.iconBg} flex items-center justify-center mt-0.5">
        ${cfg.icon}
      </div>
      <div class="flex-1 min-w-0">
        <p class="text-xs font-bold leading-tight">${title || cfg.defaultTitle}</p>
        <p class="text-[11px] font-medium leading-snug opacity-85 mt-0.5">${message}</p>
      </div>
      <button type="button" class="flex-shrink-0 text-slate-400 hover:text-slate-700 p-1 -mr-1 -mt-0.5 rounded-lg transition-colors cursor-pointer" onclick="this.parentElement.remove()">
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
      </button>
    `;

    while (this.container.children.length >= 2) {
      this.container.removeChild(this.container.firstChild);
    }

    this.container.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.remove('translate-y-2', 'opacity-0');
      toast.classList.add('translate-y-0', 'opacity-100');
    });

    const dismiss = () => {
      if (!toast.parentElement) return;
      toast.classList.add('opacity-0', 'translate-y-2');
      setTimeout(() => toast.remove(), 220);
    };

    let timer = setTimeout(dismiss, cfg.duration);
    toast.addEventListener('mouseenter', () => { clearTimeout(timer); });
    toast.addEventListener('mouseleave', () => { timer = setTimeout(dismiss, 1400); });
  }
};

window.Toast = Toast;
