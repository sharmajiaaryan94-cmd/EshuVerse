// PAGE NAVIGATION
function goToPage(number) {
    const pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    const nextPage = document.getElementById("page" + number);

    if (nextPage) {
        nextPage.classList.add("active");
        window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
        console.error("Page not found: page" + number);
    }

    if (number === 3) {
        celebrate();
    }
}

// GIFT OPENING
function openGift() {
    const gift = document.getElementById("gift");
    const giftText = document.getElementById("giftText");
    const message = document.getElementById("giftMessage");

    gift.style.display = "none";
    giftText.style.display = "none";

    message.classList.remove("hidden");
    message.classList.add("show");

    createHearts(30);
}

// FLOATING HEARTS
function createHearts(amount = 10) {
    const container = document.getElementById("hearts");

    for (let i = 0; i < amount; i++) {
        const heart = document.createElement("div");

        heart.className = "floating-heart";
        heart.innerHTML = "❤️";
        heart.style.left = Math.random() * 100 + "%";
        heart.style.animationDuration = (4 + Math.random() * 4) + "s";

        container.appendChild(heart);

        setTimeout(function() {
            heart.remove();
        }, 8000);
    }
}

// FALLING ROSES
function createPetal() {
    const container = document.getElementById("petals");

    const petal = document.createElement("div");
    petal.className = "floating-petal";
    petal.innerHTML = "🌹";
    petal.style.left = Math.random() * 100 + "%";

    container.appendChild(petal);

    setTimeout(function() {
        petal.remove();
    }, 11000);
}

setInterval(createPetal, 900);

// CELEBRATION
function celebrate() {
    createHearts(45);
}

// WEDDING COUNTDOWN
// Placeholder date: 1 January 2034
// Change this date when your actual date is decided.

const weddingDate = new Date("January 1, 2034 00:00:00").getTime();

function updateTimer() {
    const difference = weddingDate - Date.now();

    if (difference <= 0) {
        document.getElementById("days").innerText = "0";
        document.getElementById("hours").innerText = "0";
        document.getElementById("minutes").innerText = "0";
        document.getElementById("seconds").innerText = "0";
        return;
    }

    document.getElementById("days").innerText =
        Math.floor(difference / (1000 * 60 * 60 * 24));

    document.getElementById("hours").innerText =
        Math.floor((difference / (1000 * 60 * 60)) % 24);

    document.getElementById("minutes").innerText =
        Math.floor((difference / (1000 * 60)) % 60);

    document.getElementById("seconds").innerText =
        Math.floor((difference / 1000) % 60);
}

updateTimer();
setInterval(updateTimer, 1000);

// RESTART WEBSITE
function restartWebsite() {
    document.getElementById("gift").style.display = "inline-block";
    document.getElementById("giftText").style.display = "block";

    const message = document.getElementById("giftMessage");
    message.classList.add("hidden");
    message.classList.remove("show");

    goToPage(1);
}

// STARTING ANIMATION
createHearts(15);

console.log("Loveversary Website Loaded Successfully ❤️");