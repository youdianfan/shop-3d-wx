export interface DebugActions {
  jumpToLevel: (level: number) => void;
  instantWin: () => void;
  simulateDeadlock: () => void;
  setLowTime: () => void;
  addStars: (amount: number) => void;
  resetSave: () => void;
}

export class DebugPanel {
  constructor(host: HTMLElement, actions: DebugActions) {
    const toggle = document.createElement('button');
    toggle.className = 'debug-toggle';
    toggle.textContent = '🛠 DEBUG';

    const drawer = document.createElement('div');
    drawer.className = 'debug-drawer hidden';
    drawer.innerHTML = `
      <div style="font-weight:800;color:#FFD54F;">开发调试面板 (?debug=1)</div>
      <div class="debug-row">
        <input type="number" min="1" max="50" value="5" data-role="lvl-input" />
        <button class="debug-btn accent" data-role="jump">跳转关卡</button>
      </div>
      <div class="debug-row">
        <button class="debug-btn" data-quick="1">L1教学</button>
        <button class="debug-btn" data-quick="5">L5冰冻</button>
        <button class="debug-btn" data-quick="12">L12锁链</button>
      </div>
      <div class="debug-row">
        <button class="debug-btn" data-quick="20">L20传送</button>
        <button class="debug-btn" data-quick="30">L30盲盒</button>
      </div>
      <div class="debug-row">
        <button class="debug-btn accent" data-role="win">一键通关</button>
        <button class="debug-btn" data-role="deadlock">模拟死局</button>
      </div>
      <div class="debug-row">
        <button class="debug-btn" data-role="low-time">剩余15秒</button>
        <button class="debug-btn" data-role="add-stars">+50星星</button>
      </div>
      <button class="debug-btn" data-role="reset" style="background:#b71c1c;">重置本地存档</button>
    `;

    toggle.addEventListener('click', () => {
      drawer.classList.toggle('hidden');
    });

    const input = drawer.querySelector<HTMLInputElement>('[data-role="lvl-input"]')!;
    drawer.querySelector('[data-role="jump"]')?.addEventListener('click', () => {
      const lvl = Math.max(1, parseInt(input.value, 10) || 1);
      actions.jumpToLevel(lvl);
    });

    drawer.querySelectorAll<HTMLButtonElement>('[data-quick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lvl = parseInt(btn.dataset.quick || '1', 10);
        input.value = String(lvl);
        actions.jumpToLevel(lvl);
      });
    });

    drawer.querySelector('[data-role="win"]')?.addEventListener('click', () => actions.instantWin());
    drawer
      .querySelector('[data-role="deadlock"]')
      ?.addEventListener('click', () => actions.simulateDeadlock());
    drawer
      .querySelector('[data-role="low-time"]')
      ?.addEventListener('click', () => actions.setLowTime());
    drawer
      .querySelector('[data-role="add-stars"]')
      ?.addEventListener('click', () => actions.addStars(50));
    drawer
      .querySelector('[data-role="reset"]')
      ?.addEventListener('click', () => actions.resetSave());

    host.appendChild(toggle);
    host.appendChild(drawer);
  }
}
