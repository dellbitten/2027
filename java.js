
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

const intro = document.getElementById("intro");
const mainPage = document.getElementById("mainPage");
const startBtn = document.getElementById("startBtn");
const fireBtn = document.getElementById("fireBtn");
const countdown = document.getElementById("countdown");
const wish = document.querySelector(".wish");
const music = document.getElementById("bgMusic");

// Thử phát nhạc ngay khi mở website.
// Một số trình duyệt chặn autoplay có tiếng; khi đó nhạc sẽ phát
// ngay sau lần nhấn nút BẮT ĐẦU đầu tiên.
if (music) {
    music.muted = false;
    music.volume = 0.5;
    music.play().catch(() => {
        console.log("Trình duyệt đang chờ người dùng nhấn BẮT ĐẦU để phát nhạc.");
    });
}

// Kích thước canvas
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

// Cấu hình pháo hoa
let fireworks = [];
let particles = [];
let running = false;
let hasStarted = false;

let grandFireworks = false;
let grandEndTime = 0;

// Màu sắc pháo hoa
const colors = [
    "#ff004c",
    "#ffcc00",
    "#00eaff",
    "#ff66ff",
    "#ffffff",
    "#00ff88",
    "#ff8800"
];

// Tạo pháo hoa
function createFirework() {
    const x = Math.random() * canvas.width;
    const y = canvas.height * (0.15 + Math.random() * 0.35);

    const color = colors[
        Math.floor(Math.random() * colors.length)
    ];

    const particleCount = grandFireworks
        ? 100
        : 45;

    for (let i = 0; i < particleCount; i++) {
        const angle = Math.PI * 2 * i / particleCount;
        const speed = grandFireworks
            ? Math.random() * 6 + 2
            : Math.random() * 4 + 1;

        particles.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            radius: Math.random() * 2.5 + 1,
            color: color,
            gravity: 0.045
        });
    }
}

// Tạo pháo hoa lớn
function grandFirework() {
    const x = Math.random() * canvas.width;
    const y = canvas.height * (0.12 + Math.random() * 0.4);

    const color = colors[
        Math.floor(Math.random() * colors.length)
    ];

    for (let i = 0; i < 150; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 7 + 2;

        particles.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            radius: Math.random() * 3 + 1,
            color: color,
            gravity: 0.04
        });
    }
}

// Cập nhật và hiển thị pháo hoa
function updateParticles() {
    for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];

        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.alpha -= 0.012;

        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        if (p.alpha <= 0) {
            particles.splice(i, 1);
        }
    }

    ctx.globalAlpha = 1;
}

// Vòng lặp pháo hoa
function animate() {
    if (!running) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Kiểm tra thời gian pháo hoa dày
    if (grandFireworks && Date.now() >= grandEndTime) {
        grandFireworks = false;
    }

    // Tần suất bắn pháo hoa
    const chance = grandFireworks ? 0.22 : 0.055;

    if (Math.random() < chance) {
        createFirework();
    }

    // Thêm pháo hoa lớn khi đang ở giai đoạn cao trào
    if (grandFireworks && Math.random() < 0.035) {
        grandFirework();
    }

    updateParticles();

    requestAnimationFrame(animate);
}

// Bắt đầu pháo hoa
function startFireworks() {
    if (running) return;

    running = true;
    grandFireworks = true;
    grandEndTime = Date.now() + 10000;

    animate();
}

// Bắn pháo hoa dày trở lại trong 10 giây
function restartGrandFireworks() {
    if (!running) return;

    grandFireworks = true;
    grandEndTime = Date.now() + 10000;
}

// Hiệu ứng lời chúc xuất hiện từng chữ
function showWish() {
    if (!wish) return;

    const message =
        "Chúc mọi người  một năm mới an khang thịnh vượng, vạn sự như ý, sức khỏe dồi dào, hạnh phúc và thành công.";

    wish.textContent = "";
    wish.classList.add("show");

    let index = 0;

    const typing = setInterval(() => {
        wish.textContent += message.charAt(index);
        index++;

        if (index >= message.length) {
            clearInterval(typing);
        }
    }, 65);
}

// Nút bắt đầu
if (startBtn) {
    startBtn.addEventListener("click", () => {
        if (hasStarted) return;

        hasStarted = true;

        // Phát nhạc khi người dùng nhấn BẮT ĐẦU
        if (music) {
            music.muted = false;
            music.volume = 0.5;
            music.play().catch(error => {
                console.log("Không thể phát nhạc:", error);
            });
        }

        if (intro) intro.style.display = "none";
        if (mainPage) mainPage.style.display = "block";

        startFireworks();
        showWish();
    });
}

// Nút bắn pháo hoa
if (fireBtn) {
    fireBtn.addEventListener("click", () => {
        restartGrandFireworks();
    });
}

// Đếm ngược đến ngày 06/02/2027
const targetDate = new Date("2027-01-01T00:00:00+07:00").getTime();

function updateCountdown() {
    if (!countdown) return;

    const now = Date.now();
    const distance = targetDate - now;

    if (distance <= 0) {
        countdown.textContent = "CHÚC MỪNG NĂM MỚI 2027!";
        return;
    }

    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (distance / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (distance / 1000) % 60
    );

    countdown.textContent =
        `${days} ngày ${hours} giờ ${minutes} phút ${seconds} giây`;
}

updateCountdown();
setInterval(updateCountdown, 1000);
