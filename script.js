const app = document.querySelector(".container");

document.addEventListener("click", function(e){


    if(e.target.id === "startBtn"){
    playMusic();
    page1();
}


    if(e.target.id === "nextBtn"){
        page2();
    }

    if(e.target.id === "galleryBtn"){
        page3();
    }

});
function page1(){
    app.innerHTML = `
        <h1 class="title">Happy Birthday 💜</h1>

        <p class="subtitle">
            This isn't just a website...<br><br>
            It's a small journey made with love.
        </p>

        <button id="nextBtn">Continue ➜</button>
    `;
}
function page2(){
    app.innerHTML = `
        <h1 class="title">Before We Begin...</h1>

        <p class="subtitle">
            Every memory deserves a place 💜<br><br>
            Are you ready?
        </p>

        <button id="galleryBtn">Begin ✨</button>
    `;
}

function page3(){
    app.innerHTML = `
        <h1 class="title">💌 A Special Message</h1>

        <div class="letter-box" id="letterBox">
            <p id="letterText"></p>
        </div>

        <button id="openLetterBtn">Open Letter ✨</button>
    `;
}
document.addEventListener("click", function(e){

    if(e.target.id === "openLetterBtn"){
        typeLetter();
    }

});
function typeLetter(){

    const text = 
`Dear Vijaya Lakshmi 💜

This is not just a website...

It is a small collection of memories, feelings and care.

Every click you made here...
was made with one thought — you smile.
Happy birthday to the girl who holds my whole heart. 
Every single day, you bring a quiet peace and so much light into my life just by being yourself. 
I honestly don't know what I did to deserve a love as pure and beautiful as yours, but I promise to spend every day making sure you feel just as cherished, protected, and loved as you make me feel.
Happy birthday, my beautiful girl—I love you more than words can ever say.
Happy Birthday 🎂✨`;

    let i = 0;
    const letterText = document.getElementById("letterText");

    letterText.innerHTML = "";

    let interval = setInterval(() => {

        letterText.innerHTML += text[i];
        i++;

        // ✅ WHEN FINISHED
        if(i === text.length){
            clearInterval(interval);

            // small pause then final scene
            setTimeout(() => {
                finalScene();   // 👉 FINAL PAGE CALL
            }, 1200);
        }

    }, 70); // smooth speed
}
function createRain(){
    for(let i=0;i<50;i++){
        let drop = document.createElement("div");
        drop.classList.add("rain-drop");

        drop.style.left = Math.random() * window.innerWidth + "px";
        drop.style.animationDuration = (0.5 + Math.random() * 1.5) + "s";
        drop.style.opacity = Math.random();

        document.body.appendChild(drop);
    }
}

createRain();
function createPetals(){
    for(let i=0;i<20;i++){
        let petal = document.createElement("div");
        petal.innerHTML = "🌸";
        petal.style.position = "fixed";
        petal.style.left = Math.random() * window.innerWidth + "px";
        petal.style.top = "-50px";
        petal.style.fontSize = "20px";
        petal.style.animation = `fall ${3 + Math.random()*5}s linear infinite`;
        petal.style.opacity = Math.random();

        document.body.appendChild(petal);
    }
}

createPetals();
function finalScene(){
    app.innerHTML = `
        <div class="heart">💜</div>

        <h1 class="title">Happy Birthday Vijaya Lakshmi</h1>

        <p class="subtitle">
            You are special ✨
        </p>
    `;
}
function finalScene(){

    app.innerHTML = `
        <div class="final-wrapper">

            <div class="glow-bg"></div>

            <div class="heart">💜</div>

            <h1 class="title">Happy Birthday Vijaya Lakshmi</h1>

            <p class="subtitle">
                This journey was made only for you...<br><br>
                Every click was a memory, every page was a feeling 💜
            </p>

            <h2 class="ending">✨ You are Special ✨</h2>

        </div>
    `;

    createParticles();
}
function createParticles(){

    for(let i=0;i<40;i++){
        let p = document.createElement("div");
        p.classList.add("particle");

        p.style.left = Math.random() * window.innerWidth + "px";
        p.style.top = Math.random() * window.innerHeight + "px";

        p.style.animationDuration = (1 + Math.random()*2) + "s";

        document.body.appendChild(p);
    }
}
function playMusic(){
    const music = document.getElementById("bgm");

    if(music){
        music.volume = 0.5; // optional
        music.play().catch(err => {
            console.log("Music blocked until user click");
        });
    }
}