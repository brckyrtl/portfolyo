const kok = document.documentElement;
const temaButonu = document.getElementById("tema");

// Kayıtlı tema yoksa cihazın tercihini kullan
let kayitli = null;
try {
  kayitli = localStorage.getItem("tema");
} catch (e) {
  // Tarayıcı depolamaya izin vermiyorsa devam et
}

const koyuTercih = window.matchMedia("(prefers-color-scheme: dark)").matches;
kok.classList.toggle("koyu", kayitli ? kayitli === "koyu" : koyuTercih);

temaButonu.addEventListener("click", () => {
  const koyu = kok.classList.toggle("koyu");
  try {
    localStorage.setItem("tema", koyu ? "koyu" : "acik");
  } catch (e) {
    // Kaydedilemezse tema yalnızca bu ziyarette geçerli olur
  }
});

// Alt bilgideki yılı otomatik yaz
document.getElementById("yil").textContent = new Date().getFullYear();
