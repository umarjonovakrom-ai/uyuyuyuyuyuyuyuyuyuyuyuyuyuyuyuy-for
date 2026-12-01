let mahsulotlar = ["Keyboard", "Mouse", "Monitor", "Headphones", "USB"];

let narxlar = [150000, 80000, 1200000, 200000, 50000];

// 1. MAHSULOTLAR royhatlariiiiiiii
console.log("===== MAHSULOTLAR =====");

for (let i = 0; i < mahsulotlar.length; i++) {
    console.log(i + 1 + ". " + mahsulotlar[i] + " - " + narxlar[i] + " so'm");
}

// 2. MAHSULOT qidirish9090
let qidir = prompt("Qaysi mahsulotni qidirmoqchisiz?");
let topildi = false;

for (let i = 0; i < mahsulotlar.length; i++) {
    if (mahsulotlar[i].toLowerCase() == qidir.toLowerCase()) {
        alert("Mahsulot topildi: " + mahsulotlar[i]);
        alert("Narxi: " + narxlar[i] + " so'm");
        topildi = true;
    }
}

if (topildi == false) {
    alert("Mahsulot topilmadi!");
}

// 3. YANGI MAHSULOT qoshhhh
let javob = confirm("Yangi mahsulot qo'shmoqchimisiz?");

if (javob == true) {
    let yangiMahsulot = prompt("Mahsulot nomini kiriting:");
    let yangiNarx = Number(prompt("Mahsulot narxini kiriting:"));

    if (yangiMahsulot != "" && yangiMahsulot != null && yangiNarx > 0) {
        mahsulotlar.push(yangiMahsulot);
        narxlar.push(yangiNarx);

        alert("Mahsulot qo'shildi!");
    } else {
        alert("Ma'lumot noto'g'ri!");
    }
}

// 4. YANGILANGAN RO'YXAT chhh
console.log("===== YANGILANGAN RO'YXAT =====");

for (let i = 0; i < mahsulotlar.length; i++) {
    console.log(i + 1 + ". " + mahsulotlar[i] + " - " + narxlar[i] + " so'm");
}