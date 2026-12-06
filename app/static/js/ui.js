
const emotionStatus = document.querySelector("#emotion-status");
const emotionResult = document.querySelector("#emotion-result");
const emotionDescription = document.querySelector("#emotion-description");

const probabilitiesContainer = document.querySelector("#probabilities");
const loadingMessage = document.querySelector("#loading");
const errorMessage = document.querySelector("#error");
const particleLayer = document.querySelector("#emoji-rain");

const mascotBody = document.querySelector("#mascot-body");
const mascotEyes = document.querySelector("#mascot-eyes");
const mascotMouth = document.querySelector("#mascot-mouth");
const mascotCheeks = document.querySelector("#mascot-cheeks");
const mascotSvg = document.querySelector("#mascot-svg");

const SVG_NS = "http://www.w3.org/2000/svg";

let loadingInterval = null;
let mascotAnimation = null;
let particleAnimations = [];
let activeParticleEmotion = null;

particleLayer.style.overflow = "hidden";
particleLayer.style.pointerEvents = "none";


const emotions = {
    sadness: {
        color: "#60A5FA",
        light: "#BFDBFE",
        description: "A feeling of sadness and emotional pain.",
        eyes: { rx: 8, ry: 13, y: 129 },
        mouth: "M124 171 Q140 155 156 171",
        cheeks: 0.12,
        brows: "sad",
        movement: "sad",
        particle: "drop"
    },

    joy: {
        color: "#FACC15",
        light: "#FEF08A",
        description: "A feeling of happiness, pleasure and excitement.",
        eyes: { rx: 10, ry: 7, y: 126 },
        mouth: "M119 157 Q140 185 161 157",
        cheeks: 0.8,
        brows: "happy",
        movement: "happy",
        particle: "confetti"
    },

    love: {
        color: "#FB7185",
        light: "#FECDD3",
        description: "A feeling of deep affection and connection.",
        eyes: { rx: 11, ry: 8, y: 127 },
        mouth: "M124 160 Q140 180 156 160",
        cheeks: 0.95,
        brows: "soft",
        movement: "love",
        particle: "heart"
    },

    anger: {
        color: "#FB923C",
        light: "#FED7AA",
        description: "A feeling of frustration or strong displeasure.",
        eyes: { rx: 11, ry: 7, y: 130 },
        mouth: "M124 174 Q140 157 156 174",
        cheeks: 0.18,
        brows: "angry",
        movement: "angry",
        particle: "spark"
    },

    fear: {
        color: "#A78BFA",
        light: "#DDD6FE",
        description: "A feeling of worry, danger or uncertainty.",
        eyes: { rx: 10, ry: 15, y: 128 },
        mouth: "M132 159 Q140 155 148 159 Q153 176 140 178 Q127 176 132 159",
        cheeks: 0.25,
        brows: "worried",
        movement: "fear",
        particle: "lightning"
    },

    surprise: {
        color: "#2DD4BF",
        light: "#99F6E4",
        description: "A feeling caused by something unexpected.",
        eyes: { rx: 11, ry: 15, y: 125 },
        mouth: "M132 157 Q140 151 148 157 Q154 177 140 180 Q126 177 132 157",
        cheeks: 0.2,
        brows: "raised",
        movement: "surprise",
        particle: "burst"
    }
};

const loadingEmotions = [
    "joy",
    "surprise",
    "sadness",
    "love",
    "fear",
    "anger"
];


const particleShapes = {
    drop: {
        viewBox: "0 0 24 30",
        path: "M12 1 C9 7 3 14 3 19 A9 9 0 0 0 21 19 C21 14 15 7 12 1Z"
    },

    confetti: {
        viewBox: "0 0 24 24",
        path: "M4 3 L20 6 L16 21 L2 16Z"
    },

    heart: {
        viewBox: "0 0 30 28",
        path: "M15 26 C12 22 2 16 2 9 C2 1 12 0 15 7 C19 0 28 1 28 9 C28 16 18 22 15 26Z"
    },

    spark: {
        viewBox: "0 0 30 30",
        path: "M15 1 L18 10 L28 6 L21 15 L29 21 L18 20 L15 29 L12 20 L1 23 L9 15 L2 8 L12 11Z"
    },

    lightning: {
        viewBox: "0 0 24 32",
        path: "M14 1 L3 18 H11 L8 31 L22 12 H14Z"
    },

    burst: {
        viewBox: "0 0 32 32",
        path: "M16 1 L19 11 L29 5 L23 15 L31 18 L21 21 L26 30 L16 24 L8 31 L11 21 L1 18 L11 15 L5 5 L15 11Z"
    }
};


function stopLoadingAnimation() {
    if (loadingInterval !== null) {
        clearInterval(loadingInterval);
        loadingInterval = null;
    }
}

function stopMascotAnimation() {
    if (mascotAnimation) {
        mascotAnimation.cancel();
        mascotAnimation = null;
    }
}

function clearParticles() {
    activeParticleEmotion = null;

    particleAnimations.forEach(animation => animation.cancel());

    particleAnimations = [];
    particleLayer.replaceChildren();
}


function setRobotColor(color, light) {
    const gradient = document.querySelector("#orb-gradient");

    if (!gradient) return;

    const stops = gradient.querySelectorAll("stop");

    if (stops.length >= 4) {
        stops[0].setAttribute("stop-color", light);
        stops[1].setAttribute("stop-color", color);
        stops[2].setAttribute("stop-color", color);
        stops[3].setAttribute("stop-color", "#071923");
    }

    const antennaLight = mascotSvg.querySelector("#robot-antenna circle");

    if (antennaLight) {
        antennaLight.setAttribute("fill", color);
    }
}


function updateEyebrows(type) {
    mascotSvg.querySelector("#mascot-brows")?.remove();

    const group = document.createElementNS(SVG_NS, "g");

    group.setAttribute("id", "mascot-brows");
    group.setAttribute("fill", "none");
    group.setAttribute("stroke", "#A9FFF0");
    group.setAttribute("stroke-width", "4.5");
    group.setAttribute("stroke-linecap", "round");

    const paths = {
        sad: [
            "M96 108 Q108 99 121 108",
            "M159 108 Q172 99 184 108"
        ],

        happy: [
            "M99 108 Q110 102 121 108",
            "M159 108 Q170 102 181 108"
        ],

        soft: [
            "M98 108 Q110 103 121 108",
            "M159 108 Q170 103 182 108"
        ],

        angry: [
            "M96 105 L121 115",
            "M159 115 L184 105"
        ],

        worried: [
            "M97 104 Q109 91 122 104",
            "M158 104 Q171 91 183 104"
        ],

        raised: [
            "M97 99 Q110 89 123 99",
            "M157 99 Q170 89 183 99"
        ]
    };

    (paths[type] || []).forEach(pathData => {
        const path = document.createElementNS(SVG_NS, "path");

        path.setAttribute("d", pathData);

        group.appendChild(path);
    });

    mascotBody.appendChild(group);
}


function updateRobotFace(emotion) {
    const data = emotions[emotion];

    if (!data) return;

    const eyes = mascotEyes.querySelectorAll("ellipse");

    eyes.forEach(eye => {
        eye.setAttribute("rx", data.eyes.rx);
        eye.setAttribute("ry", data.eyes.ry);
        eye.setAttribute("cy", data.eyes.y);
    });

    mascotMouth.setAttribute("d", data.mouth);

    mascotCheeks.setAttribute("opacity", data.cheeks);

    updateEyebrows(data.brows);

    setRobotColor(data.color, data.light);
}


function animateRobot(emotion) {
    stopMascotAnimation();

    const motion = {
        idle: [
            { transform: "translateY(0) rotate(0deg) scale(1)" },
            { transform: "translateY(-5px) rotate(1deg) scale(1.015)" },
            { transform: "translateY(0) rotate(0deg) scale(1)" }
        ],

        happy: [
            { transform: "translateY(0) rotate(0deg) scale(1)" },
            { transform: "translateY(-12px) rotate(-3deg) scale(1.04)" },
            { transform: "translateY(0) rotate(3deg) scale(1)" }
        ],

        sad: [
            { transform: "translateY(0) rotate(0deg) scale(1)" },
            { transform: "translateY(7px) rotate(-2deg) scale(.98)" },
            { transform: "translateY(0) rotate(0deg) scale(1)" }
        ],

        love: [
            { transform: "rotate(0deg) scale(1)" },
            { transform: "rotate(5deg) scale(1.045)" },
            { transform: "rotate(-5deg) scale(1.045)" },
            { transform: "rotate(0deg) scale(1)" }
        ],

        angry: [
            { transform: "translateX(0) rotate(0deg)" },
            { transform: "translateX(-5px) rotate(-1deg)" },
            { transform: "translateX(5px) rotate(1deg)" },
            { transform: "translateX(0) rotate(0deg)" }
        ],

        fear: [
            { transform: "scale(1) translateY(0)" },
            { transform: "scale(.97) translateY(3px)" },
            { transform: "scale(1.025) translateY(-2px)" },
            { transform: "scale(1) translateY(0)" }
        ],

        surprise: [
            { transform: "scale(1)" },
            { transform: "scale(1.09)" },
            { transform: "scale(1)" }
        ]
    };

    mascotAnimation = mascotBody.animate(
        motion[emotion] || motion.idle,
        {
            duration: emotion === "angry" ? 420 : 1500,
            iterations: Infinity,
            easing: "ease-in-out"
        }
    );
}


function createParticle(emotion, index) {
    const data = emotions[emotion];
    const shape = particleShapes[data.particle];

    const particle = document.createElement("span");

    particle.className = "emotion-particle";
    particle.setAttribute("aria-hidden", "true");

    const svg = document.createElementNS(SVG_NS, "svg");

    svg.setAttribute("viewBox", shape.viewBox);
    svg.setAttribute("width", "100%");
    svg.setAttribute("height", "100%");

    const path = document.createElementNS(SVG_NS, "path");

    path.setAttribute("d", shape.path);
    path.setAttribute(
        "fill",
        index % 2 === 0 ? data.color : data.light
    );

    if (data.particle === "drop" || data.particle === "lightning") {
        path.setAttribute("stroke", data.light);
        path.setAttribute("stroke-width", "1");
    }

    svg.appendChild(path);
    particle.appendChild(svg);

    const size = data.particle === "drop"
        ? 18 + Math.random() * 15
        : 15 + Math.random() * 22;

    const left = Math.random() * 100;
    const drift = (Math.random() - 0.5) * 180;

    particle.style.position = "absolute";
    particle.style.left = `${left}%`;
    particle.style.top = "-55px";
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.opacity = "0";
    particle.style.filter = `drop-shadow(0 0 7px ${data.color})`;

    particleLayer.appendChild(particle);

    const duration = 2600 + Math.random() * 2200;

    const animation = particle.animate(
        [
            {
                transform: "translate3d(0, 0, 0) rotate(0deg) scale(.65)",
                opacity: 0
            },
            {
                transform: `translate3d(${drift * .35}px, 42vh, 0) rotate(100deg) scale(1)`,
                opacity: .95,
                offset: .25
            },
            {
                transform: `translate3d(${drift}px, 112vh, 0) rotate(300deg) scale(.75)`,
                opacity: 0
            }
        ],
        {
            duration,
            delay: Math.random() * 900,
            easing: data.particle === "drop" ? "linear" : "ease-in",
            fill: "forwards"
        }
    );

    particleAnimations.push(animation);

    animation.onfinish = () => {
        particle.remove();

        particleAnimations = particleAnimations.filter(
            item => item !== animation
        );

        if (activeParticleEmotion === emotion) {
            createParticle(emotion, Math.floor(Math.random() * 100));
        }
    };
}

function createEmotionParticles(emotion) {
    clearParticles();

    activeParticleEmotion = emotion;

    for (let i = 0; i < 26; i++) {
        createParticle(emotion, i);
    }
}


export function displayLoading() {
    stopLoadingAnimation();
    stopMascotAnimation();
    clearParticles();

    emotionResult.hidden = true;
    errorMessage.hidden = true;
    loadingMessage.hidden = false;

    emotionStatus.textContent = "Understanding your emotions...";

    emotionDescription.textContent =
        "Our AI is analyzing the meaning behind your words.";

    probabilitiesContainer.innerHTML = `
        <p class="text-slate-500 text-sm col-span-full">
            Waiting for prediction...
        </p>
    `;

    let index = 0;

    updateRobotFace(loadingEmotions[index]);

    animateRobot("idle");

    loadingInterval = setInterval(() => {
        index = (index + 1) % loadingEmotions.length;

        updateRobotFace(loadingEmotions[index]);
    }, 520);
}


export function displayResult(result) {
    stopLoadingAnimation();
    clearParticles();

    const emotion = result.emotion;
    const data = emotions[emotion];

    if (!data) {
        displayError("The model returned an unknown emotion.");
        return;
    }

    loadingMessage.hidden = true;
    errorMessage.hidden = true;
    emotionResult.hidden = false;

    emotionStatus.textContent = "Emotion successfully detected";

    emotionResult.textContent = emotion;

    emotionDescription.textContent = data.description;

    updateRobotFace(emotion);

    animateRobot(data.movement);

    createEmotionParticles(emotion);

    probabilitiesContainer.innerHTML = "";

    for (const [name, probability] of Object.entries(result.probabilities)) {
        const percentage = Math.max(
            0,
            Math.min(100, Number(probability) * 100)
        );

        const item = document.createElement("div");

        item.className = "space-y-2";

        const info = document.createElement("div");

        info.className =
            "flex justify-between items-center text-sm";

        const label = document.createElement("span");

        label.className = "text-slate-300 capitalize";
        label.textContent = name;

        const value = document.createElement("span");

        value.className = "text-teal-300 font-semibold";
        value.textContent = `${percentage.toFixed(2)}%`;

        info.append(label, value);

        const track = document.createElement("div");

        track.className =
            "w-full h-2.5 rounded-full bg-slate-700 overflow-hidden";

        const fill = document.createElement("div");

        fill.className = "h-full rounded-full";
        fill.style.backgroundColor = data.color;
        fill.style.width = "0%";

        track.appendChild(fill);

        item.append(info, track);

        probabilitiesContainer.appendChild(item);

        requestAnimationFrame(() => {
            fill.style.transition = "width 1s ease";
            fill.style.width = `${percentage}%`;
        });
    }
}


export function displayError(message) {
    stopLoadingAnimation();
    stopMascotAnimation();
    clearParticles();

    errorMessage.textContent = message;
    errorMessage.hidden = false;

    loadingMessage.hidden = true;
    emotionResult.hidden = true;

    emotionStatus.textContent = "Something went wrong";

    emotionDescription.textContent =
        "Please try again with another message.";

    updateRobotFace("fear");

    animateRobot("idle");
}
