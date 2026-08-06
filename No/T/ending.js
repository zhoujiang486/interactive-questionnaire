(function () {
    const script = document.currentScript;
    const endingId = script.dataset.ending;
    const endingName = script.dataset.title || endingId;
    const delay = Number(script.dataset.delay || 5500);
    const storageKey = 'discoveredEndings';

    let endings = [];
    try {
        endings = JSON.parse(localStorage.getItem(storageKey) || '[]');
    } catch (error) {
        endings = [];
    }

    if (!endings.some((ending) => ending.id === endingId)) {
        endings.push({ id: endingId, name: endingName });
        localStorage.setItem(storageKey, JSON.stringify(endings));
    }
    localStorage.setItem('lastEnding', endingId);
    localStorage.removeItem('countdownTime');

    const style = document.createElement('style');
    style.textContent = `
        .ending-controls {
            position: fixed; left: 50%; bottom: 28px; z-index: 9999;
            display: flex; align-items: center; gap: 10px;
            transform: translateX(-50%); opacity: 0;
            transition: opacity 900ms ease; pointer-events: none;
        }
        .ending-controls.visible { opacity: 1; pointer-events: auto; }
        .ending-controls button {
            min-height: 42px; padding: 9px 15px; border: 1px solid rgba(255,255,255,.38);
            border-radius: 4px; background: rgba(10,10,10,.78); color: #fff;
            font: 14px/1.2 Arial, sans-serif; cursor: pointer; backdrop-filter: blur(8px);
        }
        .ending-controls button:hover { background: rgba(120,0,12,.88); }
        .ending-count { padding: 7px 9px; border-radius: 4px; background: rgba(10,10,10,.78); color: #fff; font: 12px Arial,sans-serif; white-space: nowrap; backdrop-filter: blur(8px); }
        @media (max-width: 560px) {
            .ending-controls { width: calc(100% - 28px); justify-content: center; flex-wrap: wrap; bottom: 18px; }
        }
    `;
    document.head.appendChild(style);

    const controls = document.createElement('div');
    controls.className = 'ending-controls';
    controls.innerHTML = `
        <span class="ending-count">已发现 ${endings.length} 个结局</span>
        <button type="button" data-action="restart">再次开始</button>
        <button type="button" data-action="secret">查看秘密</button>
    `;
    document.body.appendChild(controls);

    controls.querySelector('[data-action="restart"]').addEventListener('click', () => {
        window.location.href = '../../welcome.html';
    });
    controls.querySelector('[data-action="secret"]').addEventListener('click', () => {
                    window.location.href = '拥抱次数.html';
    });

    window.setTimeout(() => controls.classList.add('visible'), delay);
}());
