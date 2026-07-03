const options = document.querySelectorAll(".option_image");
const resultField = document.querySelector(".result_field");
const resultText = document.querySelector(".result");
const userImage = document.querySelector(".user_result .hand-icon");
const cpuImage = document.querySelector(".cpu_result .hand-icon");
const musicBtn = document.getElementById("musicBtn");
const audio = new Audio("sounds/backsound.mp3");
audio.loop = true;

let isMusicPlaying = false;

musicBtn.addEventListener("click", () => {
    if (isMusicPlaying) {
        audio.pause();
        musicBtn.textContent = "🔇 Musik";
    } else {
        audio.play().catch(() => {});
        musicBtn.textContent = "🔊 Musik";
    }
    isMusicPlaying = !isMusicPlaying;
});

const images = {
    Rock: {
        left: "images/rock-left.png",
        right: "images/rock-right.png"
    },
    Paper: {
        left: "images/paper-left.png",
        right: "images/paper-right.png"
    },
    Scissors: {
        left: "images/scissors-left.png",
        right: "images/scissors-right.png"
    }
};

const choices = ["Rock", "Paper", "Scissors"];

function getCpuChoice() {
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

let playerScore = 0;
let cpuScore = 0;

function getWinner(user, cpu) {
    if (user === cpu) {
        return "Seri!";
    }

    if (
        (user === "Rock" && cpu === "Scissors") ||
        (user === "Paper" && cpu === "Rock") ||
        (user === "Scissors" && cpu === "Paper")
    ) {
        playerScore++;
        document.getElementById("playerScore").textContent = playerScore;
        return "Kamu Menang!";
    }

    cpuScore++;
    document.getElementById("cpuScore").textContent = cpuScore;
    return "CPU Menang!";
}

document.getElementById("resetScore").addEventListener("click", () => {
    playerScore = 0;
    cpuScore = 0;
    document.getElementById("playerScore").textContent = playerScore;
    document.getElementById("cpuScore").textContent = cpuScore;
});

function setActiveOption(selectedOption) {
    options.forEach(option => {
        option.classList.remove("active");
    });

    selectedOption.classList.add("active");
}

options.forEach(option => {
    option.addEventListener("click", () => {
        const userChoice = option.dataset.choice;
        const cpuChoice = getCpuChoice();

        setActiveOption(option);

        resultText.textContent = "Suit...";

        userImage.src = images.Rock.left;
        cpuImage.src = images.Rock.right;

        resultField.classList.add("shake");

        setTimeout(() => {
            userImage.src = images[userChoice].left;
            cpuImage.src = images[cpuChoice].right;

            resultText.textContent = getWinner(userChoice, cpuChoice);

            resultField.classList.remove("shake");
        }, 500);
    });
});

const openCharacterModalBtn = document.getElementById("openCharacterModal");
const characterModal = document.getElementById("characterModal");
const closeModalButtons = document.querySelectorAll("[data-close-modal]");
const characterCards = document.querySelectorAll(".character-card");
const playerCharacter = document.querySelector(".player-side");

function openCharacterModal() {
    characterModal.classList.add("show");
    characterModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
}

function closeCharacterModal() {
    characterModal.classList.remove("show");
    characterModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
}

function setSelectedCharacterCard(characterSrc) {
    characterCards.forEach(card => {
        card.classList.remove("selected");

        if (card.dataset.character === characterSrc) {
            card.classList.add("selected");
        }
    });
}

function changePlayerCharacter(characterSrc) {
    playerCharacter.src = characterSrc;
    localStorage.setItem("selectedCharacter", characterSrc);
    setSelectedCharacterCard(characterSrc);
    closeCharacterModal();
}

openCharacterModalBtn.addEventListener("click", openCharacterModal);

/* Karakter kiri juga bisa diklik untuk membuka modal */
playerCharacter.addEventListener("click", openCharacterModal);

closeModalButtons.forEach(button => {
    button.addEventListener("click", closeCharacterModal);
});

characterCards.forEach(card => {
    card.addEventListener("click", () => {
        const selectedCharacter = card.dataset.character;
        changePlayerCharacter(selectedCharacter);
    });
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeCharacterModal();
    }
});

/* Menyimpan karakter terakhir yang dipilih */
const savedCharacter = localStorage.getItem("selectedCharacter");

if (savedCharacter) {
    playerCharacter.src = savedCharacter;
    setSelectedCharacterCard(savedCharacter);
}