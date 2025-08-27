'use client';
import { useState } from "react";
import Image from "next/image";
import { FaCheckCircle, FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { FaBars, FaTimes, FaCalendarAlt } from "react-icons/fa"; 
import { FaComputer, FaScrewdriverWrench, FaChartColumn } from "react-icons/fa6"; 

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-[#000000] min-h-screen text-white font-sans">

      {/* Hero Section */}
      <section className="relative min-h-screen overflow-hidden">
        {/* Background Video */}
        <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover">
          <source src="/img/bg1.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Navbar */}
        <nav className="relative z-20 container mx-auto flex items-center justify-between py-6 px-8">
          <div className="flex items-center space-x-3">
            <Image src="/img/logo2.png" alt="Logo" width={70} height={70} />
            <span className="text-xl font-bold text-yellow-400">Trading Journey</span>
          </div>

          <div className="hidden md:flex space-x-8">
            <a href="#Home" className="hover:text-blue-600">Beranda</a>
            <a href="#About" className="hover:text-red-600">Tentang</a>
            <a href="#Services" className="hover:text-green-600">Strategi</a>
            <a href="#Portofolio" className="hover:text-red-600">Portofolio</a>
            <a href="#Contact" className="hover:text-blue-600">Kontak</a>
          </div>

          {/* Hamburger */}
          <button className="md:hidden text-2xl" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>

          {/* Mobile Menu */}
          {isOpen && (
            <div className="absolute top-20 right-4 bg-black/90 w-[250px] rounded-2xl shadow-lg flex flex-col items-start px-6 py-8 space-y-6 text-lg md:hidden">
              <a href="#Home" onClick={() => setIsOpen(false)} className="hover:text-blue-600">Beranda</a>
              <a href="#About" onClick={() => setIsOpen(false)} className="hover:text-red-600">Tentang</a>
              <a href="#Services" onClick={() => setIsOpen(false)} className="hover:text-green-600">Strategi</a>
              <a href="#Portofolio" onClick={() => setIsOpen(false)} className="hover:text-red-600">Portofolio</a>
              <a href="#Contact" onClick={() => setIsOpen(false)} className="hover:text-blue-600">Kontak</a>
            </div>
          )}
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto flex flex-col md:flex-row items-start justify-between px-8 pt-16">
          <div className="max-w-xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Saya <span className="text-yellow-400">Nadhif Javier Aji Daniswara</span>
            </h1>
            <h2 className="text-2xl text-yellow-400 mb-6">Full-time Trader | Investor</h2>
            <p className="text-gray-300">
              Saya adalah trader yang fokus pada pasar forex, crypto, dan saham. 
              Passion saya adalah menganalisis market, mencari peluang profit, 
              serta membangun strategi trading yang konsisten.
            </p>
            <button className="mt-8 border border-yellow-400 text-yellow-400 px-6 py-2 rounded hover:bg-yellow-400 hover:text-black transition">
            <div>
              <a href="https://wa.me/6285207388733">Hubungi Saya</a>
            </div>
            </button>
          </div>

          {/* Profile Video */}
          <div className="mt-8 md:mt-0 md:ml-20 w-full md:w-[600px] h-[250px] md:h-[400px] rounded-2xl overflow-hidden shadow-lg">
            <video autoPlay loop muted playsInline className="w-full h-full object-cover">
              <source src="/img/profil.mp4" type="video/mp4" />
            </video>
          </div>
        </div>  
      </section>

      {/* Divider Section */}
      <section className="relative h-[300px] flex items-center justify-center text-center text-white overflow-hidden">
        <video src="/img/pmsh.mp4" autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold">
            Trading adalah <span className="text-yellow-400">Perjalanan</span>, bukan tujuan
          </h2>
          <p className="mt-2 text-gray-300">Scroll ke bawah untuk mengenal lebih banyak tentang gaya trading saya</p>
        </div>
      </section>

      {/* About Section */}
      <section id="About" className="relative min-h-screen flex items-center justify-center text-white">
        <video src="/img/bg2.mp4" autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/70" />

        <div className="relative z-10 container mx-auto px-8 py-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="w-[400px] h-[600px] rounded-2xl overflow-hidden shadow-lg">
              <Image src="/img/profil2.jpg" alt="Profil" width={400} height={600} className="w-full h-full object-cover" />
            </div>

            <div className="max-w-xl">
              <p className="text-yellow-400 font-semibold mb-2">Tentang Saya</p>
              <h2 className="text-4xl font-bold mb-4">
                Hidup saya berjalan seiring dengan <span className="text-yellow-400">market</span>
              </h2>
              <p className="text-gray-300 mb-6">
                Saya percaya bahwa disiplin, manajemen risiko, dan konsistensi adalah kunci dalam trading.
                Setiap grafik adalah cerita, dan setiap peluang adalah bagian dari perjalanan finansial saya.
              </p>

              <div className="grid grid-cols-2 gap-2 mb-6 text-gray-300">
                <p className="flex items-center gap-2"><FaCheckCircle className="text-yellow-400" /> Forex Trading</p>
                <p className="flex items-center gap-2"><FaCheckCircle className="text-yellow-400" /> Crypto Trading</p>
                <p className="flex items-center gap-2"><FaCheckCircle className="text-yellow-400" /> Saham & Investasi</p>
                <p className="flex items-center gap-2"><FaCheckCircle className="text-yellow-400" /> Analisis Teknikal</p>
              </div>
            </div>
          </div>

          {/* Contact, Address, Social */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-gray-600 pt-8 text-gray-300">
            <div>
              <h3 className="text-lg font-semibold mb-2">KONTAK</h3>
              <p className="flex items-center gap-2"><FaEnvelope /> emailtrader@example.com</p>
              <p className="flex items-center gap-2"><FaPhone /> +62 812 3456 7890</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">BASE</h3>
              <p className="flex items-center gap-2"><FaMapMarkerAlt /> Jakarta, Indonesia</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">SOSIAL MEDIA</h3>
              <div className="flex gap-4 text-yellow-400">
                <a href="#">Fb</a>
                <a href="#">Tw</a>
                <a href="#">Ig</a>
                <a href="#">Ln</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services / Strategi Section */}
      <section id="Services" className="relative min-h-screen text-white py-20">
        <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover">
          <source src="/img/bg3.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12">Strategi Trading Saya</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-md p-8 rounded-lg shadow-lg hover:shadow-xl transition">
              <FaComputer className="text-yellow-400 text-5xl mx-auto mb-6" />
              <h3 className="text-xl font-semibold mb-4">Analisis Teknikal</h3>
              <p className="text-gray-200 text-sm">
                Menggunakan chart pattern, indikator, dan price action untuk membaca arah market.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-8 rounded-lg shadow-lg hover:shadow-xl transition">
              <FaScrewdriverWrench className="text-yellow-400 text-5xl mx-auto mb-6" />
              <h3 className="text-xl font-semibold mb-4">Risk Management</h3>
              <p className="text-gray-200 text-sm">
                Disiplin dalam mengatur lot, stop loss, dan target profit agar akun tetap bertahan jangka panjang.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-8 rounded-lg shadow-lg hover:shadow-xl transition">
              <FaChartColumn className="text-yellow-400 text-5xl mx-auto mb-6" />
              <h3 className="text-xl font-semibold mb-4">Analisis Fundamental</h3>
              <p className="text-gray-200 text-sm">
                Membaca berita ekonomi, suku bunga, hingga sentimen global untuk mengambil keputusan trading yang tepat.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="Portofolio" className="relative min-h-screen overflow-hidden">
        <video autoPlay loop muted className="absolute top-0 left-0 w-full h-full object-cover">
          <source src="/img/bg4.mp4" type="video/mp4" />
        </video>
        <div className="absolute top-0 left-0 w-full h-full bg-black/60"></div>

        <div className="relative container mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-10 text-white">
          <div>
            <p className="text-yellow-400 uppercase text-sm font-bold">Perjalanan Trading</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Catatan Trading Saya, <br /> 2018 - Sekarang
            </h2>
            <p className="text-gray-300 mb-6">
              Dari awal mencoba forex hingga terjun ke crypto dan saham, perjalanan ini penuh 
              dengan pelajaran berharga. Setiap loss adalah guru, dan setiap profit adalah hadiah.
            </p>

            <div className="flex items-center gap-4 mb-6">
              <img src="img/logo2.png" alt="profile" className="w-12 h-12 rounded-full border-2 border-yellow-400" />
              <div>
                <p className="text-yellow-400 font-bold flex items-center gap-2">
                  <FaCalendarAlt /> Mulai Trading
                </p>
                <p>2018</p>
              </div>
            </div>

            <button
              onClick={() => {
                const link = document.createElement("a");
                link.href = "/img/bg1.mp4";
                link.download = "video.mp4"; // nama file setelah download
                link.click();
              }}
              className="bg-yellow-400 text-black px-6 py-2 font-bold rounded-md hover:bg-yellow-500 transition"
            >
              
            </button>

          </div>

          <div className="space-y-6">
            {[
              { year: 2018, text: "Pertama kali mengenal dunia trading melalui forex." },
              { year: 2019, text: "Mulai serius mempelajari analisis teknikal & fundamental." },
              { year: 2020, text: "Diversifikasi ke cryptocurrency dan saham." },
              { year: 2022, text: "Mencapai konsistensi profit dengan strategi pribadi." },
              { year: 2024, text: "Membangun komunitas trader untuk berbagi ilmu dan pengalaman." },
            ].map((item, index) => (
              <div key={index} className="flex gap-6">
                <p className="text-yellow-400 font-bold w-16">{item.year}</p>
                <p className="text-gray-200">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <div className="relative bg-white/10 backdrop-blur-md mt-16 py-10 px-6 flex flex-col md:flex-row items-center justify-between gap-4 container mx-auto rounded-lg border border-white/20">
          <h3 className="text-xl font-bold text-white">Update Market</h3>
          <div className="flex w-full md:w-auto">
            <input 
              type="email" 
              placeholder="Masukkan email Anda" 
              className="px-4 py-2 rounded-l-md w-full md:w-80 bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white focus:outline-none"
            />
            <button className="bg-yellow-400 text-black px-6 py-2 rounded-r-md font-bold hover:bg-yellow-500">
              Berlangganan
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
