const text = `Happy Valentine's Day 💖\n\nYou are the love of my life.\nEvery moment with you is a treasure.\n\nI love you more than words can say.`;


let i = 0;
function typeWriter() {
if (i < text.length) {
document.getElementById("typingText").innerHTML += text.charAt(i);
i++;
setTimeout(typeWriter, 40);
}
}
typeWriter();


function openLetter() {
document.getElementById("letter").style.display = "block";
}


function sendAnswer(answer) {
const message = answer === 'Yes'
? "Maybe… someday… that would be the happiest surprise of my life."
: "That’s okay. I will still wish you happiness, always.";


document.getElementById("response").innerText = message;


window.location.href = `mailto:dipenshahi2009@gmail.com?subject=Answer%20to%20your%20letter&body=Her%20answer:%20${answer}`;
}


function toggleMusic() {
const music = document.getElementById("music");
music.paused ? music.play() : music.pause();
}


const hearts = document.querySelector('.hearts');
const flowers = document.querySelector('.flowers');


setInterval(() => {
const heart = document.createElement('span');
heart.innerText = '💖';
heart.style.left = Math.random() * 100 + 'vw';
hearts.appendChild(heart);
setTimeout(() => heart.remove(), 8000);
}, 500);


setInterval(() => {
const flower = document.createElement('span');
flower.innerText = '🌸';
flower.style.left = Math.random() * 100 + 'vw';
flowers.appendChild(flower);
setTimeout(() => flower.remove(), 8000);
}, 900);


const targetDate = new Date('Feb 14, 2025 00:00:00').getTime();
setInterval(() => {
const now = new Date().getTime();
const diff = targetDate - now;


const d = Math.floor(diff / (1000*60*60*24));
const h = Math.floor((diff % (1000*60*60*24)) / (1000*60*60));
const m = Math.floor((diff % (1000*60*60)) / (1000*60));
const s = Math.floor((diff % (1000*60)) / 1000);


document.getElementById('countdown').innerText =
diff > 0 ? `${d}d ${h}h ${m}m ${s}s until Valentine\'s Day` : 'Happy Valentine\'s Day!';
}, 1000);
