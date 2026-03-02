const content = {
    en: {
        title: "Happy New Year",
        hello: "Hello World",
        blessing: "Wishing you a year filled with prosperity and joy!"
    },
    zh: {
        title: "新年快樂",
       
        blessing: "萬事如意，歲歲平安，好運連連！"
    }
};

function changeLang(lang) {
    const card = document.querySelector('.new-year-card');
    const title = document.getElementById('title');
    const hello = document.getElementById('hello-world');
    const blessing = document.getElementById('blessing');
    const btns = document.querySelectorAll('.lang-btn');

    // 切換按鈕狀態
    btns.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    // 切換模式樣式 (為了更換書法字體)
    if(lang === 'zh') {
        card.classList.add('zh-mode');
    } else {
        card.classList.remove('zh-mode');
    }

    // 更新內容
    title.style.opacity = 0;
    blessing.style.opacity = 0;

    setTimeout(() => {
        title.textContent = content[lang].title;
        hello.textContent = content[lang].hello;
        blessing.textContent = content[lang].blessing;
        
        title.style.opacity = 1;
        blessing.style.opacity = 1;
    }, 300);
}

// 製作金色背景粒子效果
function createPetals() {
    const container = document.querySelector('.firework-container');
    const icons = ['✨', '🧧', '🌸', '❄️'];
    
    for (let i = 0; i < 20; i++) {
        let petal = document.createElement('div');
        petal.className = 'petal';
        petal.innerText = icons[Math.floor(Math.random() * icons.length)];
        petal.style.left = Math.random() * 100 + 'vw';
        petal.style.animationDuration = (Math.random() * 3 + 2) + 's';
        petal.style.fontSize = (Math.random() * 10 + 15) + 'px';
        petal.style.opacity = Math.random();
        container.appendChild(petal);
    }
}

createPetals();