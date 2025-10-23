// Animasi looping icon skills & tools
function animate(containerId) {
  const icons = document.querySelectorAll(`#${containerId} .icon`);
  let index = 0;

  setInterval(() => {
    icons.forEach((icon, i) => {
      icon.classList.remove('show');
      icon.classList.add('hide');
    });

    icons[index].classList.remove('hide');
    icons[index].classList.add('show');

    index = (index + 1) % icons.length;
  }, 900);
}

animate('icon-container1');
animate('icon-container2');

// Notif saat mengisi form
document.getElementById("send").addEventListener("click", function (event) {
  event.preventDefault();

  const name = document.querySelector("input[placeholder='Name']").value.trim();
  const email = document.querySelector("input[placeholder='Email']").value.trim();
  const message = document.querySelector("textarea[placeholder='Message']").value.trim();

  const emptyFields = [];

  if (!name) emptyFields.push("Name");
  if (!email) emptyFields.push("Email");
  if (!message) emptyFields.push("Message");

  if (emptyFields.length === 0) {
    alert("Pesan berhasil dikirim");
  } else if (emptyFields.length === 3) {
    alert("Pesan belum diisi");
  } else {
    alert("Kolom berikut belum diisi: " + emptyFields.join(", "));
  }
});


// Tombol Dropdown
function toggleMenu() {
  const navLinks = document.getElementById('navLinks');
  navLinks.classList.toggle('active');
}

// Merubah bahasa
const langData = {
  id: {
      title1: "HALO, SAYA SEORANG",
      title2: "MAHASISWA",
      title3: "DATA",
      title4: ["BERANDA",
                "TENTANG",
                "KETERAMPILAN",
                "PROYEK",
                "KONTAK"],
      title5: "TENTANG SAYA",
      title6: "KETERAMPILAN & ALAT",
      title7: "PROYEK",
      title8: "Anime O Miru",
      title9: "Halaman Login",
      title10: "Portofolio Pertama",
      title11: "Daftar harga",
      title12: "ToDo List",
      title13: "KONTAK",
      title14: "Tentang saya",
      title15: "Navigasi",
      title16: "Menghubungkan",
      title17: "SAINS",
      desc1: "Hai, saya Zidane. Saya mahasiswa program studi Sains Data di Institut Teknologi Sumatra.",
      desc2: "Saya Zidane, mahasiswa program studi Sains Data dengan minat yang kuat di bidang teknologi. Selain mengembangkan aplikasi web, saya juga antusias dengan pengembangan game, keamanan siber, dan kecerdasan buatan.",
      desc3: "HTML CSS JAVASCRIPT",
      desc4: "Github",
      desc5: "HTML CSS",
      desc6: "Github",
      desc7: "HTML CSS",
      desc8: "Github",
      desc9: "HTML CSS JAVASCRIPT",
      desc10: "Github",
      desc11: "HTML CSS",
      desc12: "Github",
      desc13: "Ada pertanyaan atau butuh bantuan? Jangan ragu untuk menghubungi kami melalui telepon, email, atau formulir di bawah ini.",
      desc14: "Nama",
      desc15: "Email",
      desc17: "Kirim",
      desc18: "Saya Ahmad Zidane Rabbaanee, mahasiswa Sains Data di Institut Teknologi Sumatera.",
      desc19: ["BERANDA",
                "TENTANG",
                "KETERAMPILAN",
                "PROYEK",
                "KONTAK"],
      desc20: "GitHub",
      desc21: "LinkedIn",
      desc22: "Email",
      desc23: "© 2025 Zidane. Dibuat dengan ide dan kode.",
  },
  en: {
      title1: "HELLO, I'M",
      title2: "STUDENT",
      title3: "DATA",
      title4: ["HOME",
                "ABOUT",
                "SKILL",
                "PROJECT",
                "CONTACT"],
      title5: "ABOUT ME",
      title6: "SKILLS & TOOLS",
      title7: "PROJECT",
      title8: "Anime O Miru",
      title9: "Login Page",
      title10: "First Portfolio",
      title11: "Price List",
      title12: "ToDo List",
      title13: "CONTACT",
      title14: "About me",
      title15: "Navigation",
      title16: "Connect",
      title17: "SCIENCE",
      desc1: "Hi, I'm Zidane. I am a student in the data science study program at the Sumatra Institute of Technology.",
      desc2: "I'm Zidane, a Data Science student with a strong interest in technology. Besides developing web applications, I'm also passionate about game development, cybersecurity, and artificial intelligence.",
      desc4: "Github",
      desc5: "HTML CSS",
      desc6: "Github",
      desc7: "HTML CSS",
      desc8: "Github",
      desc9: "HTML CSS JAVASCRIPT",
      desc10: "Github",
      desc11: "HTML CSS",
      desc12: "Github",
      desc13: "Have a question or need assistance? Feel free to contact us by phone, email, or through the form below.",
      desc14: "Name",
      desc15: "Email",
      desc17: "Send",
      desc18: "I am Ahmad Zidane Rabbaanee, data science students at the Sumatra Institute of Technology",
      desc19: ["HOME",
                "ABOUT",
                "SKILL",
                "PROJECT",
                "CONTACT"],
      desc20: "GitHub",
      desc21: "LinkedIn",
      desc22: "Email",
      desc23: "© 2025 Zidane. Made with idea and code.",
  }
};

let currentLang = 'en'; // default

document.getElementById('toggleLang').addEventListener('click', function () {
  currentLang = currentLang === 'id' ? 'en' : 'id';

  document.querySelectorAll('[data-key]').forEach(element => {
    const key = element.getAttribute('data-key');
    const value = langData[currentLang][key];

    if (Array.isArray(value)) {
      const anchors = element.querySelectorAll('li a');
      anchors.forEach((aTag, index) => {
        if (value[index]) {
          aTag.innerHTML = value[index];
        }
      });
    } else {
      element.innerHTML = value || element.innerHTML;
    }
  });

  this.innerHTML = currentLang === 'en' ? 'Translate' : 'Terjemahkan';
});