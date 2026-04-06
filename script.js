// 1. Inisialisasi Variable
let semuaTransaksi = JSON.parse(localStorage.getItem('plkn_data')) || [];
let myChart; 

function tukarPage(pageId) {
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
}

// 2. Fungsi Lukis Carta Pai
function lukisCarta() {
    const canvasElement = document.getElementById('myPieChart');
    if (!canvasElement) return; // Guard clause kalau canvas tak jumpa
    
    const ctx = canvasElement.getContext('2d');
    const expenses = semuaTransaksi.filter(t => t.jenis === 'expense');
    
    const kategoriData = {};
    expenses.forEach(t => {
        kategoriData[t.kategori] = (kategoriData[t.kategori] || 0) + t.jumlah;
    });

    const labels = Object.keys(kategoriData);
    const dataValues = Object.values(kategoriData);

    if (myChart) {
        myChart.destroy();
    }

    if (labels.length === 0) return;

    myChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: labels,
            datasets: [{
                data: dataValues,
                backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF'],
                borderWidth: 1,
                borderColor: '#ffffff'
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: false }
            }
        }
    });
}

// 3. Event Listener Simpan
document.getElementById('simpan-btn').addEventListener('click', function() {
    const jenis = document.getElementById('jenis-transaksi').value;
    const kategori = document.getElementById('kategori-transaksi').value;
    const jumlahInput = document.getElementById('jumlah-transaksi').value;
    const jumlah = parseFloat(jumlahInput);

    if (!kategori || isNaN(jumlah) || jumlah <= 0) {
        alert("❌ Isi info dulu, Sara!");
        return;
    }

    semuaTransaksi.push({ jenis, kategori, jumlah });
    localStorage.setItem('plkn_data', JSON.stringify(semuaTransaksi));
    
    alert("✅ Data berjaya disimpan!");
    
    document.getElementById('kategori-transaksi').value = '';
    document.getElementById('jumlah-transaksi').value = '';

    kemaskiniUI();
    tukarPage('home-page');
});

// 4. Fungsi Kemaskini UI
function kemaskiniUI() {
    let inc = 0, exp = 0, html = '';

    semuaTransaksi.forEach((t, index) => {
        if (t.jenis === 'income') inc += t.jumlah;
        else exp += t.jumlah;

        const prefix = t.jenis === 'income' ? '➕' : '➖';
        
        html += `
            <div class="transaction-item">
                <span>${prefix} ${t.kategori}: RM${t.jumlah.toFixed(2)}</span>
                <button class="delete-btn" onclick="padamTransaksi(${index})">X</button>
            </div>
        `;
    });

    document.getElementById('home-income').innerText = `RM${inc.toFixed(2)}`;
    document.getElementById('home-expense').innerText = `RM${exp.toFixed(2)}`;
    document.getElementById('home-balance').innerText = `RM${(inc - exp).toFixed(2)}`;
    
    const listDiv = document.getElementById('transactions-list');
    listDiv.innerHTML = html || '<i>Sila tambah transaksi pertama anda.</i>';

    lukisCarta();
}

// 5. Fungsi Padam
function padamTransaksi(index) {
    if (confirm("Betul ke nak padam transaksi ni, Sara?")) {
        semuaTransaksi.splice(index, 1);
        localStorage.setItem('plkn_data', JSON.stringify(semuaTransaksi));
        kemaskiniUI();
    }
}

// Jalankan UI masa mula-mula buka
kemaskiniUI();

const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// 1. Semak kalau user pernah pilih Dark Mode sebelum ni (dalam LocalStorage)
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
}

// 2. Event Listener untuk butang 🌙/☀️
themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    // Simpan pilihan user ke LocalStorage
    if (body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }
});