// countdown.js
function startCountdown() {
    // 从 localStorage 中读取剩余时间，如果没有则初始化为 300 秒（5 分钟）
    let timeLeft = localStorage.getItem('countdownTime') ? parseInt(localStorage.getItem('countdownTime')) : 300;

    // 创建倒计时显示元素
    const countdownElement = document.createElement('div');
    countdownElement.id = 'countdown';
    countdownElement.style.position = 'fixed';
    countdownElement.style.top = '20px';
    countdownElement.style.right = '20px';
    countdownElement.style.fontSize = '24px';
    countdownElement.style.color = '#333';
    countdownElement.style.textAlign = 'center';
    countdownElement.style.padding = '10px';
    countdownElement.style.backgroundColor = 'rgba(255, 255, 255, 0.8)';
    countdownElement.style.borderRadius = '5px';
    countdownElement.style.boxShadow = '0 0 10px rgba(0, 0, 0, 0.1)';
    countdownElement.style.zIndex = '1000';
    countdownElement.textContent = `${String(Math.floor(timeLeft / 60)).padStart(2, '0')}:${String(timeLeft % 60).padStart(2, '0')}`;
    document.body.appendChild(countdownElement);

    // 更新倒计时
    function updateCountdown() {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        countdownElement.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

        // 最后 1 分钟变为红色
        if (timeLeft <= 60) {
            countdownElement.style.color = 'red';
        }

        // 倒计时结束
        if (timeLeft <= 0) {
            clearInterval(interval);
            showBlackScreen();
            localStorage.removeItem('countdownTime'); // 清除存储的时间
        } else {
            localStorage.setItem('countdownTime', timeLeft); // 存储剩余时间
        }

        timeLeft--; // 每秒减少 1 秒
    }

    // 显示黑屏
    function showBlackScreen() {
        window.location.href = 'timeout.html';
    }

    // 启动倒计时
    const interval = setInterval(updateCountdown, 1000);
}

// 启动倒计时
startCountdown();
