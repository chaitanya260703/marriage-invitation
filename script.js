// Smart Language Engine
const content = {
    en: {
        subtitle: 'A Journey of Love, Law, and Life',
        couple: 'The Royal Couple',
        events: 'Wedding Festivities',
        venue: 'The Grand Venue',
        groom: 'Son of Sau. Padmini & Shri. Dhanajay Balwant Mavale<br>Resident Lonimavala',
        bride: 'Daughter of Sau. Rashmi & Shri. Sharad Ashok Amrute<br>Resident Kalyan',
        footer: 'With Love, Nitin & Harshali'
    },
    mr: {
        subtitle: 'प्रेम, कायदा आणि जीवनाची यात्रा',
        couple: 'राजकीय जोडपे',
        events: 'विवाह उत्सव',
        venue: 'भव्य स्थळ',
        groom: 'सौ. पडमिनी व श्री. धनंजय बळवंत मावळे यांचे पुत्र<br>राहणार लोणीमावळ',
        bride: 'सौ. रश्मी व श्री. शरद अशोक अमृते यांची कन्या<br>राहणार कल्याण',
        footer: 'प्रेमाने, नितीन व हर्षाली'
    }
};

function setLang(lang) {
    document.getElementById('subtitle').innerText = content[lang].subtitle;
    document.getElementById('coupleTitle').innerText = content[lang].couple;
    document.getElementById('eventTitle').innerText = content[lang].events;
    document.getElementById('venueTitle').innerText = content[lang].venue;
    document.getElementById('groomInfo').innerHTML = content[lang].groom;
    document.getElementById('brideInfo').innerHTML = content[lang].bride;
    document.getElementById('footerText').innerText = content[lang].footer;
}

// Music Control Logic
function toggleMusic() {
    const audio = document.getElementById('bgMusic');
    const icon = document.getElementById('musicIcon');
    const text = document.getElementById('musicText');
    if (audio.paused) {
        audio.play();
        icon.className = 'fas fa-pause';
        text.innerText = 'Mute Music';
    } else {
        audio.pause();
        icon.className = 'fas fa-play';
        text.innerText = 'Play Music';
    }
}

// Live Countdown to Wedding
function updateCountdown() {
    const weddingDate = new Date('2026-02-08T19:09:00').getTime();
    const now = new Date().getTime();
    const distance = weddingDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

    document.getElementById('days').textContent = days.toString().padStart(2, '0');
    document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('mins').textContent = minutes.toString().padStart(2, '0');
}

setInterval(updateCountdown, 60000); // Update every minute
updateCountdown(); // Initial call

// Loader Fade Out
window.addEventListener('load', () => {
    document.getElementById('loader').style.opacity = '0';
    setTimeout(() => document.getElementById('loader').style.display = 'none', 500);
});
