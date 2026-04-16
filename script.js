// State: array untuk menyimpan sekumpulan data peserta di dalam variabel (memori sementara)
const participants = [];

// Warna avatar yang di-rotasi untuk tiap peserta baru
const AVATAR_COLORS = ["#4285f4", "#ea4335", "#fbbc05", "#34a853", "#9b59b6", "#e67e22"];

// DOM Elements
const form            = document.getElementById("registration-form");
const nameInput       = document.getElementById("name");
const emailInput      = document.getElementById("email");
const levelSelect     = document.getElementById("level");
const waCheckbox      = document.getElementById("join-wa");
const participantsList = document.getElementById("participants-list");
const errorEl         = document.getElementById("error-message");
const successEl       = document.getElementById("success-message");

// Mengambil inisial dari nama untuk ditampilkan di avatar
function getInitials(name) {
    return name.trim().split(" ")
        .slice(0, 2)
        .map(w => w[0].toUpperCase())
        .join("");
}

// Fungsi pembantu untuk me-refresh dan menampilkan data peserta ke layar website
function renderParticipants() {
    participantsList.innerHTML = "";

    if (participants.length === 0) {
        const li = document.createElement("li");
        li.className = "empty-state";
        li.textContent = "No participants yet. Be the first!";
        participantsList.appendChild(li);
        return;
    }

    for (let i = 0; i < participants.length; i++) {
        const p = participants[i];
        const li = document.createElement("li");

        // Avatar dengan warna berbeda tiap peserta
        const color = AVATAR_COLORS[i % AVATAR_COLORS.length];
        const avatarDiv = document.createElement("div");
        avatarDiv.className = "participant-avatar";
        avatarDiv.style.background = color;
        avatarDiv.textContent = getInitials(p.name);

        const infoDiv = document.createElement("div");
        infoDiv.className = "participant-info";
        infoDiv.innerHTML = `<strong>${p.name}</strong><span>${p.level}</span>`;

        li.appendChild(avatarDiv);
        li.appendChild(infoDiv);

        // Tampilkan tag WA jika centang
        if (p.joinWA) {
            const waTag = document.createElement("span");
            waTag.className = "wa-tag";
            waTag.textContent = "WA";
            li.appendChild(waTag);
        }

        participantsList.appendChild(li);
    }
}

// Fungsi bantu untuk menambahkan peserta baru ke array dan update ke DOM
function addParticipant(participant) {
    participants.push(participant);
    renderParticipants();
}

// Event Listener untuk event 'submit' pada formulir
form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name   = nameInput.value.trim();
    const email  = emailInput.value.trim();
    const level  = levelSelect.value;
    const joinWA = waCheckbox.checked;

    // Validasi: nama dan email tidak boleh kosong
    if (!name || !email) {
        errorEl.textContent = "Name and email are required.";
        successEl.textContent = "";
        return;
    }

    // Validasi format email sederhana
    if (!email.includes("@")) {
        errorEl.textContent = "Please enter a valid email address.";
        successEl.textContent = "";
        return;
    }

    // Cek duplikat email
    const isDuplicate = participants.some(p => p.email.toLowerCase() === email.toLowerCase());
    if (isDuplicate) {
        errorEl.textContent = "This email is already registered.";
        successEl.textContent = "";
        return;
    }

    errorEl.textContent = "";
    addParticipant({ name, email, level, joinWA });
    form.reset();

    successEl.textContent = `✓ Welcome, ${name}! You're registered.`;
    setTimeout(() => { successEl.textContent = ""; }, 4000);
});

// Render awal saat halaman pertama kali dibuka
renderParticipants();

// Form login hanya UI demo — tidak mengirim data ke server
const loginForm = document.querySelector(".form-login");
if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
        event.preventDefault();
    });
}
