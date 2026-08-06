(function () {
    const key = 'questionNavigationTrail';
    const current = `${location.pathname.split('/').pop()}${location.search}`;
    let trail = [];
    try { trail = JSON.parse(sessionStorage.getItem(key) || '[]'); } catch (error) { trail = []; }
    if (sessionStorage.getItem('questionNavBack') === 'true') {
        sessionStorage.removeItem('questionNavBack');
    } else if (trail[trail.length - 1] !== current) {
        trail.push(current);
        sessionStorage.setItem(key, JSON.stringify(trail.slice(-30)));
    }

    const container = document.querySelector('.question-container');
    if (!container) return;
    let previous = container.querySelector('button.prev');
    const command = container.querySelector('button.next, button.confirm');
    if (!previous && command) {
        previous = document.createElement('button');
        previous.type = 'button';
        previous.className = 'prev';
        previous.textContent = '上一题';
        command.parentNode.insertBefore(previous, command);
    }
    if (!previous) return;

    previous.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopImmediatePropagation();
        let updated = [];
        try { updated = JSON.parse(sessionStorage.getItem(key) || '[]'); } catch (error) { updated = []; }
        if (updated[updated.length - 1] === current) updated.pop();
        const target = updated.pop() || sessionStorage.getItem('surveyReturnPage') || 'survey.html';
        updated.push(target);
        sessionStorage.setItem(key, JSON.stringify(updated));
        sessionStorage.setItem('questionNavBack', 'true');
        location.href = target;
    }, true);
}());
