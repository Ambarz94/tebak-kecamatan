// Mengambil data JSON dari file lokal
let desaList = [];

fetch('desa_data.json')
    .then(response => response.json())
    .then(data => {
        desaList = data;  // Menyimpan data desa dan kecamatan ke dalam array desaList
        displayDesa();  // Menampilkan desa setelah data dimuat
    })
    .catch(error => console.error('Error loading data:', error));

// Menampilkan nama desa
let currentDesaIndex;

function displayDesa() {
    if (desaList.length === 0) return; // Cek jika data desa belum dimuat

    currentDesaIndex = Math.floor(Math.random() * desaList.length);
    document.getElementById("desa-name").textContent =
        `Desa: ${desaList[currentDesaIndex].desa}`;
}

// Mengecek jawaban dari pemain
function checkAnswer() {
    const userInput = document.getElementById("user-input").value.trim();
    const correctAnswer = desaList[currentDesaIndex].kecamatan;

    if (userInput.toLowerCase() === correctAnswer.toLowerCase()) {
        document.getElementById("result").textContent = "Jawaban Benar!";
        document.getElementById("result").style.color = "green";
    } else {
        document.getElementById("result").textContent =
            `Jawaban Salah. Jawaban yang benar adalah: ${correctAnswer}`;
        document.getElementById("result").style.color = "red";
    }

    // Menampilkan desa baru setelah 2 detik
    setTimeout(displayDesa, 2000);
    document.getElementById("user-input").value = '';  // Mengosongkan input
}
