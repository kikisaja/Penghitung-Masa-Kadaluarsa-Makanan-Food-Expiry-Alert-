// --- AMBIL ELEMEN DOM ---
const foodForm = document.getElementById("food-form");
const foodNameInput = document.getElementById("food-name");
const foodExpiryInput = document.getElementById("food-expiry");
const foodList = document.getElementById("food-list");

// Ambil data dari LocalStorage atau buat array kosong
let foodItems = JSON.parse(localStorage.getItem("foodItems")) || [];

// --- 1. RENDER DAFTAR MAKANAN KE DOM ---
function renderFoodList() {
    foodList.innerHTML = "";

    if (foodItems.length === 0) {
        foodList.innerHTML = `<p style="font-size: 0.75rem; color: #64748b; font-weight: 700; text-align: center; padding: 10px;">Belum ada bahan makanan yang dicatat. ✨</p>`;
        return;
    }

    // Urutkan berdasarkan sisa hari terdekat
    foodItems.sort((a, b) => new Date(a.expiryDate) - new Date(b.expiryDate));

    foodItems.forEach((item, index) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const expiryDate = new Date(item.expiryDate);
        expiryDate.setHours(0, 0, 0, 0);

        // Hitung selisih hari
        const diffTime = expiryDate - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        let statusClass = "safe";
        let statusText = `Sisa ${diffDays} hari`;

        if (diffDays < 0) {
            statusClass = "expired";
            statusText = "Kedaluarsa! ❌";
        } else if (diffDays === 0) {
            statusClass = "warning";
            statusText = "Hari ini! ⚠️";
        } else if (diffDays <= 3) {
            statusClass = "warning";
            statusText = `Sisa ${diffDays} hari ⚠️`;
        }

        const itemCard = document.createElement("div");
        itemCard.className = "food-item";
        itemCard.innerHTML = `
            <div class="food-info">
                <span class="food-title">${item.name}</span>
                <span class="food-date">Exp: ${item.expiryDate}</span>
            </div>
            <div class="food-status-wrap">
                <span class="status-badge ${statusClass}">${statusText}</span>
                <button type="button" class="btn-delete" onclick="deleteFood(${index})">🗑️</button>
            </div>
        `;
        foodList.appendChild(itemCard);
    });
}

// --- 2. TAMBAH MAKANAN BARU ---
foodForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = foodNameInput.value.trim();
    const expiryDate = foodExpiryInput.value;

    if (!name || !expiryDate) return;

    foodItems.push({ name, expiryDate });
    saveAndRender();

    foodNameInput.value = "";
    foodExpiryInput.value = "";
});

// --- 3. HAPUS MAKANAN ---
window.deleteFood = function(index) {
    foodItems.splice(index, 1);
    saveAndRender();
};

// --- 4. SIMPAN KE LOCALSTORAGE & RENDER ULANG ---
function saveAndRender() {
    localStorage.setItem("foodItems", JSON.stringify(foodItems));
    renderFoodList();
}

// Inisialisasi awal saat halaman dimuat
renderFoodList();
