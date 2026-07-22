/* ===================================
   WEDDING INVITATION
   script.js
=================================== */


/* ---------- LOADER ---------- */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.classList.add("hide");

    }, 1200);

});


/* ---------- COUNTDOWN ---------- */

const weddingDate = new Date("September 19, 2026 12:00:00").getTime();

const days = document.getElementById("days");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");

function updateTimer(){

    const now = new Date().getTime();

    const distance = weddingDate - now;

    if(distance <= 0){

        days.innerHTML = "0";
        hours.innerHTML = "0";
        minutes.innerHTML = "0";
        seconds.innerHTML = "0";

        return;

    }

    const d = Math.floor(distance / (1000 * 60 * 60 * 24));

    const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

    const s = Math.floor((distance % (1000 * 60)) / 1000);

    days.innerHTML = d;
    hours.innerHTML = h;
    minutes.innerHTML = m;
    seconds.innerHTML = s;

}

updateTimer();

setInterval(updateTimer,1000);


/* ---------- SCROLL ANIMATION ---------- */

const sections = document.querySelectorAll(".section");

function reveal(){

    sections.forEach(section=>{

        const top = section.getBoundingClientRect().top;

        const trigger = window.innerHeight - 120;

        if(top < trigger){

            section.classList.add("show");

        }

    });

}

window.addEventListener("scroll",reveal);

reveal();


/* ---------- TOP BUTTON ---------- */

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 500){

        topBtn.style.display="block";

    }else{

        topBtn.style.display="none";

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});


/* ---------- SMOOTH LINKS ---------- */

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        const target=document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});


/* ---------- HOVER EFFECT ---------- */

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="translateY(-12px) scale(1.02)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateY(0) scale(1)";

    });

});


/* ---------- GALLERY EFFECT ---------- */

const images=document.querySelectorAll(".gallery-grid img");

images.forEach(img=>{

    img.addEventListener("click",()=>{

        window.open(img.src);

    });

});
/* ===================================
   script.js
   Part 2
=================================== */


/* ---------- HERO PARALLAX ---------- */

const hero = document.querySelector(".hero");

window.addEventListener("scroll", () => {

    const offset = window.pageYOffset;

    if(hero){

        hero.style.backgroundPositionY = offset * 0.45 + "px";

    }

});


/* ---------- TIMER ANIMATION ---------- */

const timerBoxes = document.querySelectorAll(".box");

function animateTimer(){

    timerBoxes.forEach(box=>{

        box.animate(

        [

            {

                transform:"translateY(0px)"

            },

            {

                transform:"translateY(-6px)"

            },

            {

                transform:"translateY(0px)"

            }

        ],

        {

            duration:600,

            easing:"ease"

        });

    });

}

setInterval(animateTimer,1000);


/* ---------- HERO TEXT ANIMATION ---------- */

const heroContent=document.querySelector(".hero-content");

if(heroContent){

    heroContent.animate(

    [

        {

            opacity:0,

            transform:"translateY(80px)"

        },

        {

            opacity:1,

            transform:"translateY(0)"

        }

    ],

    {

        duration:1800,

        easing:"ease"

    });

}


/* ---------- FLOATING HEARTS ---------- */

function createHeart(){

    const heart=document.createElement("div");

    heart.innerHTML="❤";

    heart.className="floating-heart";

    heart.style.left=Math.random()*100+"vw";

    heart.style.fontSize=(12+Math.random()*20)+"px";

    heart.style.animationDuration=(5+Math.random()*6)+"s";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },11000);

}



/* ---------- GOLD PARTICLES ---------- */

function particle(){

    const dot=document.createElement("span");

    dot.className="gold-dot";

    dot.style.left=Math.random()*100+"vw";

    dot.style.animationDuration=(6+Math.random()*5)+"s";

    document.body.appendChild(dot);

    setTimeout(()=>{

        dot.remove();

    },12000);

}



/* ---------- ACTIVE MENU (на майбутнє) ---------- */

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("visible");

}

});

},

{

threshold:0.2

});

document.querySelectorAll(".section").forEach(section=>{

observer.observe(section);

});


/* ---------- IMAGE HOVER ---------- */

document.querySelectorAll(".gallery-grid img").forEach(img=>{

img.addEventListener("mousemove",(e)=>{

const rect=img.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

img.style.transformOrigin=`${x}px ${y}px`;

});

});


/* ---------- FOOTER FADE ---------- */

const footer=document.querySelector("footer");

window.addEventListener("scroll",()=>{

if(!footer) return;

const footerTop=footer.getBoundingClientRect().top;

if(footerTop<window.innerHeight){

footer.style.opacity="1";

footer.style.transform="translateY(0)";

}

});


/* ---------- CONSOLE ---------- */

console.log("%c❤ Wedding Invitation Ready ❤",
"color:#b9975b;font-size:20px;font-weight:bold;");