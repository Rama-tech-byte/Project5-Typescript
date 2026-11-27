// Mock data harus mengikuti struktur StudentType.
const students = [
    { name: "Andi Saputra", class: "Full Stack A", score: 85 },
    { name: "Budi Santoso", class: "Full Stack A", score: 78 },
    { name: "Citra Lestari", class: "Full Stack B", score: 92 },
    { name: "Dewi Anggraini", class: "Backend Core", score: 88 },
    { name: "Eko Prasetyo", class: "Backend Core", score: 75 },
    { name: "Fina Amelia", class: "Full Stack A", score: 95 },
    { name: "Gilang Ramadhan", class: "Full Stack B", score: 80 },
    { name: "Hani Fitriani", class: "Backend Core", score: 89 },
    { name: "Irfan Hakim", class: "Full Stack B", score: 70 },
    { name: "Joko Susilo", class: "Backend Core", score: 82 }
];
// Mengambil elemen HTML.
const studentTableBody = document.getElementById("studentTableBody");
const averageScore = document.getElementById("averageScore");
const searchInput = document.getElementById("searchInput");
// Mengembalikan nama class CSS sesuai rentang nilai.
function getScoreClass(score) {
    if (score >= 85)
        return "score-high";
    else if (score >= 75)
        return "score-medium";
    else
        return "score-low";
}
// Menampilkan daftar siswa dan menghitung rata-rata.
function renderStudents(studentData, tableBody, averageElement) {
    // map mengubah setiap object siswa menjadi satu baris HTML.
    const tableRows = studentData.map((student, index) => `
      <tr>
        <td class="text-center">${index + 1}</td>
        <td class="student-name">${student.name}</td>
        <td class="text-center">
          <span class="badge class-badge">${student.class}</span>
        </td>
        <td class="text-center">
          <span class="badge ${getScoreClass(student.score)}">${student.score}</span>
        </td>
      </tr>
    `).join("");
    if (studentData.length === 0) {
        tableBody.innerHTML =
            '<tr><td colspan="4" class="empty-row">Nama siswa tidak ditemukan.</td></tr>';
    }
    else {
        tableBody.innerHTML = tableRows;
    }
    // reduce menggabungkan semua score menjadi satu total.
    const totalScore = studentData.reduce((total, student) => total + student.score, 0);
    // Menghindari pembagian dengan nol.
    const average = studentData.length > 0
        ? totalScore / studentData.length
        : 0;
    averageElement.textContent = average.toFixed(1);
}
// Memastikan semua elemen HTML ditemukan sebelum digunakan.
if (studentTableBody &&
    averageScore &&
    searchInput) {
    // Event input berjalan setiap kali isi kotak pencarian berubah.
    searchInput.addEventListener("input", () => {
        const keyword = searchInput.value.toLowerCase().trim();
        // filter menghasilkan array baru berisi nama yang cocok.
        const filteredStudents = students.filter((student) => student.name.toLowerCase().includes(keyword));
        renderStudents(filteredStudents, studentTableBody, averageScore);
    });
    // Render awal: tampilkan semua siswa saat halaman dibuka.
    renderStudents(students, studentTableBody, averageScore);
}
else {
    console.error("Elemen HTML tidak ditemukan.");
}
export {};
//# sourceMappingURL=script.js.map