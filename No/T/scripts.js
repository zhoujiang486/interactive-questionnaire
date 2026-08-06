// scripts.js
let currentQuestion = 1;
const legacyQuestionPages = {
    1: '生活状态问卷兼容入口.html',
    2: '拥抱次数.html',
    3: '日落意愿.html',
    4: '是否只是程序.html'
};

function selectOption(option) {
    const options = option.parentElement.querySelectorAll('.option');
    options.forEach(opt => opt.classList.remove('selected'));
    option.classList.add('selected');
}

function nextQuestion() {
    const currentContainer = document.getElementById(`question${currentQuestion}`);
    const selectedOption = currentContainer.querySelector('.option.selected');

    if (!selectedOption) {
        alert("请选择一个选项！");
        return;
    }

    if (currentQuestion === 1 && selectedOption.textContent.includes("20-24")) {
        window.location.href = '多陪陪我.html'; // 跳转到隐藏题目
    } else if (currentQuestion === 1) {
        localStorage.setItem('sleepTime', selectedOption.textContent);
        window.location.href = '生活状态问卷兼容入口.html'; // 跳转到第二题
    } else if (currentQuestion === 2) {
        localStorage.setItem('deviceUsage', selectedOption.textContent);

        const sleepTime = localStorage.getItem('sleepTime');
        const deviceUsage = selectedOption.textContent;

        if (
            (sleepTime.includes("12-16") || sleepTime.includes("16-20")) &&
            (deviceUsage.includes("12-16") || deviceUsage.includes("16-20") || deviceUsage.includes("20-24"))
        ) {
            window.location.href = '填写质疑.html'; // 跳转到隐藏题目
        } else {
            window.location.href = '拥抱次数.html'; // 跳转到第三题
        }
    } else if (currentQuestion === 3 && selectedOption.textContent.includes("不是")) {
        window.location.href = '我是谁.html'; // 跳转到新问题
    } else {
        currentQuestion++;
        if (currentQuestion <= 4) {
            window.location.href = legacyQuestionPages[currentQuestion];
        }
    }
}

function prevQuestion() {
    if (currentQuestion > 1) {
        currentQuestion--;
        window.location.href = legacyQuestionPages[currentQuestion];
    }
}

function handleHiddenQuestionButton() {
    const selectedOption = document.querySelector('#hiddenQuestion .option.selected');
    if (!selectedOption) {
        alert("请选择一个选项！");
        return;
    }
    window.location.href = '生活状态问卷兼容入口.html'; // 跳转到第二题
}
