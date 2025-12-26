function unlock() {
    const pass = document.getElementById('passwordField').value;
    
    // كلمة السر هنا هي 2026 تقدر تغيرها
    if (pass === "01007989965") {
        document.getElementById('login-page').classList.remove('active');
        document.getElementById('main-content').classList.add('active');
        startSnowing();
    } else {
        alert("كلمة السر مش صح.. جربي تاني يا قمر ✨");
    }
}

function startSnowing() {
    const container = document.getElementById('snow-wrapper');
    setInterval(() => {
        const snowflake = document.createElement('div');
        snowflake.innerHTML = "❄";
        snowflake.style.position = "fixed";
        snowflake.style.top = "-20px";
        snowflake.style.left = Math.random() * 100 + "vw";
        snowflake.style.fontSize = Math.random() * 20 + 10 + "px";
        snowflake.style.color = "white";
        snowflake.style.opacity = Math.random();
        snowflake.style.transition = "transform 5s linear";
        
        container.appendChild(snowflake);

        setTimeout(() => {
            snowflake.style.transform = `translateY(110vh) rotate(${Math.random() * 360}deg)`;
        }, 100);

        setTimeout(() => { snowflake.remove(); }, 6000);
    }, 200);
}
