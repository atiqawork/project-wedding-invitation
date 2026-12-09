import React, { useEffect, useMemo, useRef, useState } from "react";
import "./App.css";

const EVENT_DATE = new Date("2026-12-20T10:00:00+07:00");
const MAP_URL = "https://maps.app.goo.gl/BfbcM4bAnDxDKuSP8";
const ADDRESS = "Rumah Mempelai, Desa Kubang Jaya, Jalan Kesehatan, Gg. Majid Nur Rahman";
const BANK_NAME = "Bank Syariah Indonesia (BSI)";
const BANK_ACCOUNT = "-----";
const BANK_HOLDER = "Meli Rusli";
const QRIS_IMAGE = "/images/qris.png";


function GuestLinkGenerator() {
  const [names, setNames] = useState(() => {
    return localStorage.getItem("guestNames") || "";
  });
  const [guests, setGuests] = useState([]);
  const [copied, setCopied] = useState("");

  useEffect(() => {
    localStorage.setItem("guestNames", names);
  }, [names]);

  const generateLinks = () => {
    const list = names
      .split("\n")
      .map((name) => name.trim())
      .filter(Boolean);

    const uniqueNames = [...new Set(list)];

    const generated = uniqueNames.map((name, index) => {
      const url = new URL(window.location.origin);
      url.searchParams.set("to", name);

      return {
        id: index + 1,
        name,
        url: url.toString(),
      };
    });

    setGuests(generated);
    setCopied("");
  };

  const copyLink = async (url, id) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(String(id));
    } catch {
      window.prompt("Salin link berikut:", url);
    }
  };

  const copyAllLinks = async () => {
    const allLinks = guests
      .map((guest) => `${guest.name}\n${guest.url}`)
      .join("\n\n");

    try {
      await navigator.clipboard.writeText(allLinks);
      setCopied("all");
    } catch {
      window.prompt("Salin semua link:", allLinks);
    }
  };

  const shareWhatsApp = (guest) => {
    const message =
      `Assalamu'alaikum, ${guest.name}.\n\n` +
      `Dengan penuh kebahagiaan, kami mengundang Anda ` +
      `untuk menghadiri pernikahan Meli & Sandi.\n\n` +
      `${guest.url}\n\n` +
      `Merupakan kebahagiaan bagi kami apabila Anda berkenan hadir.`;

    window.open(
      `https://wa.me/?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  const inputStyle = {
    width: "100%",
    padding: "14px",
    border: "1px solid #d2ad62",
    background: "#fffdf6",
    color: "#174c3b",
    font: "14px Arial, sans-serif",
    boxSizing: "border-box",
    outline: "none",
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f3eee3",
        color: "#174c3b",
        padding: "40px 20px",
        boxSizing: "border-box",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div style={{ maxWidth: "750px", margin: "0 auto" }}>
        <p style={{ letterSpacing: "3px", fontSize: "11px" }}>
          MELI & SANDI · WEDDING INVITATION
        </p>

        <h1 style={{ fontSize: "38px", marginBottom: "8px" }}>
          Guest Link Generator.
        </h1>

        <p style={{ color: "#777", lineHeight: 1.6 }}>
          Buat tautan undangan personal untuk setiap tamu.
          Masukkan satu nama pada setiap baris.
        </p>

        <textarea
          value={names}
          onChange={(e) => setNames(e.target.value)}
          placeholder={
            "Bapak Ahmad\nIbu Siti\nKeluarga Bapak Rahmat\nBapak Andi"
          }
          rows={9}
          style={{
            ...inputStyle,
            marginTop: "20px",
            resize: "vertical",
            lineHeight: 1.8,
          }}
        />

        <button
          onClick={generateLinks}
          style={{
            width: "100%",
            padding: "15px",
            marginTop: "12px",
            background: "#174c3b",
            color: "#fffdf6",
            border: "none",
            cursor: "pointer",
            letterSpacing: "1px",
          }}
        >
          GENERATE LINK
        </button>

        {guests.length > 0 && (
          <div style={{ marginTop: "35px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "12px",
                flexWrap: "wrap",
              }}
            >
              <div>
                <h2 style={{ marginBottom: "5px" }}>
                  Hasil Generator
                </h2>
                <p style={{ fontSize: "13px", color: "#777" }}>
                  {guests.length} tautan berhasil dibuat.
                </p>
              </div>

              <button
                onClick={copyAllLinks}
                style={{
                  padding: "11px 15px",
                  background: "#d2ad62",
                  border: "none",
                  color: "#174c3b",
                  cursor: "pointer",
                }}
              >
                {copied === "all" ? "TERSALIN!" : "SALIN SEMUA"}
              </button>
            </div>

            <div style={{ marginTop: "20px" }}>
              {guests.map((guest) => (
                <div
                  key={guest.id}
                  style={{
                    padding: "17px",
                    marginBottom: "12px",
                    background: "#fffdf6",
                    border: "1px solid #e3dac6",
                    overflowWrap: "anywhere",
                  }}
                >
                  <strong>{guest.name}</strong>

                  <p
                    style={{
                      fontSize: "12px",
                      color: "#777",
                      lineHeight: 1.6,
                    }}
                  >
                    {guest.url}
                  </p>

                  <div
                    style={{
                      display: "flex",
                      gap: "8px",
                      flexWrap: "wrap",
                    }}
                  >
                    <button
                      onClick={() => copyLink(guest.url, guest.id)}
                      style={{
                        padding: "9px 13px",
                        background: "#174c3b",
                        color: "white",
                        border: "none",
                        cursor: "pointer",
                      }}
                    >
                      {copied === String(guest.id)
                        ? "TERSALIN!"
                        : "SALIN LINK"}
                    </button>

                    <button
                      onClick={() => shareWhatsApp(guest)}
                      style={{
                        padding: "9px 13px",
                        background: "#d2ad62",
                        color: "#174c3b",
                        border: "none",
                        cursor: "pointer",
                      }}
                    >
                      WHATSAPP ↗
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}


function Ornament({ className = "" }) {
  return (
    <div className={`ornament ${className}`} aria-hidden="true">
      <span>⌁</span><span>❧</span><span>⌁</span><span>❧</span><span>⌁</span>
    </div>
  );
}

function SectionLabel({ number, children }) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span>{children}</span>
      <i />
    </div>
  );
}

function Countdown() {
  const calculate = () => {
    const distance = EVENT_DATE.getTime() - Date.now();
    if (distance <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return {
      days: Math.floor(distance / 86400000),
      hours: Math.floor((distance % 86400000) / 3600000),
      minutes: Math.floor((distance % 3600000) / 60000),
      seconds: Math.floor((distance % 60000) / 1000),
    };
  };

  const [time, setTime] = useState(calculate);

  useEffect(() => {
    const timer = window.setInterval(() => setTime(calculate()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="countdown" aria-label="Hitung mundur menuju pernikahan">
      {[
        ["DAYS", time.days],
        ["HOURS", time.hours],
        ["MINUTES", time.minutes],
        ["SECONDS", time.seconds],
      ].map(([label, value]) => (
        <div className="countdown-unit" key={label}>
          <strong>{String(value).padStart(2, "0")}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

function App() {
  const [opened, setOpened] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activePayment, setActivePayment] = useState("bank");
  const [accountCopied, setAccountCopied] = useState(false);
  const audioRef = useRef(null);

  const guestName = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get("to") || "Bapak/Ibu/Saudara/i";
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
      }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [opened]);

  const openInvitation = async () => {
    setOpened(true);
    window.setTimeout(() => {
      document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });
    }, 150);
    if (audioRef.current) {
      try {
        await audioRef.current.play();
        setMusicOn(true);
      } catch {
        setMusicOn(false);
      }
    }
  };

  const toggleMusic = async () => {
    if (!audioRef.current) return;
    if (musicOn) {
      audioRef.current.pause();
      setMusicOn(false);
    } else {
      try {
        await audioRef.current.play();
        setMusicOn(true);
      } catch {
        alert("Tambahkan file musik terlebih dahulu ke folder public/music/ dengan nama wedding-song.mp3.");
      }
    }
  };

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(ADDRESS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt("Salin alamat berikut:", ADDRESS);
    }
  };

  const copyBankAccount = async () => {
  try {
      await navigator.clipboard.writeText(BANK_ACCOUNT);
      setAccountCopied(true);

      window.setTimeout(() => {
        setAccountCopied(false);
      }, 2000);
    } catch {
      window.prompt("Salin nomor rekening berikut:", BANK_ACCOUNT);
    }
  };

  const addToCalendar = () => {
    const calendar = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Meli and Sandi//Wedding Invitation//ID",
      "BEGIN:VEVENT",
      "UID:meli-sandi-wedding-20261220",
      "DTSTAMP:20261201T000000Z",
      "DTSTART:20261220T030000Z",
      "DTEND:20261220T080000Z",
      "SUMMARY:Akad Nikah & Resepsi Meli dan Sandi",
      `LOCATION:${ADDRESS}`,
      "DESCRIPTION:Undangan pernikahan Meli Rusli dan Sandi Yudianis Putra.",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const blob = new Blob([calendar], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "pernikahan-meli-sandi.ics";
    link.click();
    URL.revokeObjectURL(url);
  };

  const isGenerator =
    new URLSearchParams(window.location.search)
      .get("generator") === "1";

  if (isGenerator) {
    return <GuestLinkGenerator />;
  }

  return (
    <main>
      <audio ref={audioRef} src="/music/wedding-song.mp3" loop preload="none" />

      {!opened && (
        <div className="cover-screen">
          <div className="cover-grain" />
          <Ornament className="cover-ornament top" />
          <div className="cover-inner">
            <p className="eyebrow cover-eyebrow">A WEDDING CELEBRATION · 2026</p>
            <p className="cover-kicker">WALIMATUL ‘URSY</p>
            <h1 className="cover-names">Meli <em>&</em><br />Sandi</h1>
            <div className="cover-rule"><span>✳</span></div>
            <p className="cover-date">MINGGU · 20 · 12 · 2026</p>
            <p className="cover-place">KUBANG JAYA, RIAU</p>
            <div className="guest-card">
              <span>KEPADA YTH.</span>
              <strong>{guestName}</strong>
            </div>
            <button className="open-button" onClick={openInvitation}>
              BUKA UNDANGAN <span>↗</span>
            </button>
          </div>
          <Ornament className="cover-ornament bottom" />
          <span className="cover-index">MS — 001 / INVITATION</span>
        </div>
      )}

      <div className={`invitation ${opened ? "invitation-open" : "invitation-hidden"}`}>
        <header className="topbar">
          <a className="brand-mark" href="#home">M<span>&</span>S.</a>
          <span className="topbar-date">20 DECEMBER 2026 · KUBANG JAYA</span>
          <button className={`music-button ${musicOn ? "playing" : ""}`} onClick={toggleMusic} aria-label="Putar atau jeda musik">
            <span className="music-bars"><i/><i/><i/><i/></span>
            {musicOn ? "SOUND ON" : "SOUND OFF"}
          </button>
        </header>

        <section className="hero section-pad" id="home">
          <div className="hero-side-note">A NEW CHAPTER BEGINS — 20.12.26</div>
          <div className="hero-content reveal">
            <p className="eyebrow">THE WEDDING INVITATION</p>
            <h1 className="hero-title">Meli<span className="ampersand">&</span><br />Sandi<span className="period">.</span></h1>
            <div className="hero-bottom">
              <p>Dua keluarga, satu perayaan.<br />Dengan penuh rasa syukur, kami mengundang</p>
              <div className="hero-date">
                <strong>20</strong>
                <span>DEC<br/>2026</span>
              </div>
            </div>
          </div>
          <div className="hero-pattern" aria-hidden="true"><span>✳</span><span>⌁</span><span>✳</span></div>
          <Ornament className="section-ornament" />
        </section>

        <section className="intro section-pad">
          <SectionLabel number="01">A NOTE FROM THE FAMILIES</SectionLabel>
          <div className="intro-grid reveal">
            <p className="intro-arabic" lang="ar" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
            <div className="intro-copy">
              <p className="eyebrow">ASSALAMU’ALAIKUM WARAHMATULLAHI WABARAKATUH</p>
              <h2>Dengan memohon rahmat dan ridha Allah SWT,</h2>
              <p>kami bermaksud menyelenggarakan pernikahan putra-putri kami. Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu kepada kedua mempelai.</p>
              <span className="small-rule">✳</span>
              <p className="verse">“Dan di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan pasangan-pasangan untukmu ... dan Dia menjadikan di antaramu rasa kasih dan sayang.”</p>
              <span className="verse-source">QS. AR-RUM : 21</span>
            </div>
          </div>
        </section>

        <section className="couple section-pad">
          <SectionLabel number="02">THE PEOPLE WE CELEBRATE</SectionLabel>
          <div className="couple-heading reveal">
            <span className="vertical-note">TWO SOULS · TWO FAMILIES</span>
            <div>
              <p className="eyebrow">INTRODUCING THE COUPLE</p>
              <h2>Meli <em>&</em><br/>Sandi<span>.</span></h2>
            </div>
            <div className="couple-stamp">SAVE<br/>THE<br/>DATE<br/><b>20—12</b></div>
          </div>
          <div className="parents-grid reveal">
            <article className="parent-card">
              <span className="parent-label">THE BRIDE</span>
              <h3>Meli Rusli</h3>
              <p>Putri dari</p>
              <strong>Bapak H. Rusli Djamaludin (Alm)</strong>
              <strong>& Ibu Hj. Ema Neli (Almh)</strong>
            </article>
            <article className="parent-card">
              <span className="parent-label">THE GROOM</span>
              <h3>Sandi Yudianis Putra</h3>
              <p>Putra dari</p>
              <strong>Bapak Muhammad Yani (Alm)</strong>
              <strong>& Ibu Yusmarni</strong>
            </article>
          </div>
        </section>

        <section className="celebration section-pad">
          <SectionLabel number="03">THE CELEBRATION</SectionLabel>
          <div className="celebration-heading reveal">
            <p className="eyebrow">PLEASE JOIN US</p>
            <h2>A DAY TO<br/><em>remember.</em></h2>
            <p className="celebration-date">MINGGU, 20 DESEMBER 2026</p>
          </div>
          <div className="event-grid reveal">
            <article className="event-card akad">
              <span className="event-number">01 / CEREMONY</span>
              <div className="event-symbol">✳</div>
              <h3>Akad<br/>Nikah</h3>
              <p>MINGGU</p>
              <strong>10.00 WIB</strong>
              <span className="event-date">20 DESEMBER 2026</span>
            </article>
            <article className="event-card resepsi">
              <span className="event-number">02 / RECEPTION</span>
              <div className="event-symbol">✳</div>
              <h3>Resepsi</h3>
              <p>MINGGU</p>
              <strong>12.00 WIB – SELESAI</strong>
              <span className="event-date">20 DESEMBER 2026</span>
            </article>
          </div>
          <div className="countdown-wrap reveal">
            <div>
              <p className="eyebrow">THE COUNTDOWN</p>
              <h3>Until we say<br/><em>“I do.”</em></h3>
            </div>
            <Countdown />
          </div>
          <button className="outline-button calendar-button" onClick={addToCalendar}>＋ ADD TO CALENDAR</button>
        </section>

        <section className="venue section-pad">
          <SectionLabel number="04">FIND YOUR WAY</SectionLabel>
          <div className="venue-layout reveal">
            <div className="venue-title">
              <p className="eyebrow">THE WEDDING PLACE</p>
              <h2>Meet us<br/><em>there.</em></h2>
              <div className="venue-pin">⌖</div>
            </div>
            
            <div className="venue-info">
              <span className="venue-index">LOCATION / 001</span>
              <h3>Desa Kubang Jaya</h3>
              <p>Jalan Kesehatan,<br/>Gg. Majid Nur Rahman</p>
              <button className="text-button" onClick={copyAddress} >
                {copied ? "ALAMAT TERSALIN ✓" : "SALIN ALAMAT +"}
              </button>
            </div>
          </div>
          
<a
  className="venue-map-link"
  href={MAP_URL}
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Klik untuk membuka lokasi pernikahan di Google Maps"
>
  <div className="venue-map-preview">
    <iframe
      src={`https://maps.google.com/maps?q=${encodeURIComponent(ADDRESS)}&t=k&z=18&output=embed`}
      title="Peta satelit lokasi pernikahan Meli dan Sandi"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      tabIndex="-1"
    />

    <div className="venue-map-overlay">
      <span className="venue-map-tag">
        <span>⌖</span> WEDDING LOCATION
      </span>

      <span className="venue-map-cta">
        BUKA PETUNJUK ARAH ↗
      </span>
    </div>
  </div>
</a>

        </section>

        <section className="families section-pad">
          <SectionLabel number="05">WITH LOVE FROM OUR FAMILIES</SectionLabel>
          <div className="families-heading reveal">
            <p className="eyebrow">TURUT MENGUNDANG</p>
            <h2>With the<br/><em>blessing</em> of family.</h2>
          </div>
          <div className="families-grid reveal">
            <div>
              <span>PIHAK MEMPELAI WANITA</span>
              <p>Rosmadewi, A.Md Farm / Drs R. Iskandar (Alm) <small>(Kakak / Ipar)</small></p>
              <p>Hendri Miko <small>(Abang)</small> </p>
              <p>Repi, S.T., M.T / Kris Utomo Panca Aji, S.T (Alm) <small>(Kakak / Ipar)</small></p>
              <p>Yuni Rusli, S.T / Adi Parhadi <small>(Kakak / Ipar)</small></p>
              <p>Herik Rusmana <small>(Adik)</small></p>
            </div>
            <div>
              <span>PIHAK MEMPELAI PRIA</span>
              <p>Geri Destriawan / Mutia Wulandari <small>(Adik / Ipar)</small></p>
              <p>apt. Yulianto, S.Farm / Mardalena <small>(Om / Tante)</small></p>
              <p>Mardiansyah <small>(Paman) </small></p>
              <p>Metty Yeni / Adiman <small>(Tante / Paman) </small></p>
              <p>Muhardi / Santi <small>(Paman / Tente) </small></p>
              <p>Marwan <small>(Paman)</small></p>
            </div>
          </div>
        </section>

<section className="digital-gift section-pad">
  <SectionLabel number="06">
    A TOKEN OF LOVE
  </SectionLabel>

  <div className="gift-heading reveal">
    <p className="eyebrow">YOUR KINDNESS MEANS A LOT</p>

    <h2>
      Digital <em>Envelope.</em>
    </h2>

    <p className="gift-description">
      Doa restu dan kehadiran Anda merupakan hadiah
      terindah bagi kami. Namun, apabila berkenan
      memberikan tanda kasih, dapat melalui:
    </p>

    <span className="small-rule">✳</span>
  </div>

  <div className="gift-container reveal">

    {/* PAYMENT TABS */}
    <div className="gift-tabs">
      <button
        className={`gift-tab ${
          activePayment === "bank" ? "active" : ""
        }`}
        onClick={() => setActivePayment("bank")}
      >
        <span>▤</span>
        Transfer Bank
      </button>

      <button
        className={`gift-tab ${
          activePayment === "qris" ? "active" : ""
        }`}
        onClick={() => setActivePayment("qris")}
      >
        <span>▦</span>
        QRIS
      </button>
    </div>

    {/* BANK TRANSFER */}
    {activePayment === "bank" && (
      <div className="gift-card">
        <div className="gift-card-top">
          <span className="gift-card-label">
            TRANSFER REKENING
          </span>
          <span className="gift-card-symbol">✳</span>
        </div>

        <h3>{BANK_NAME}</h3>

        <div className="account-number">
          {BANK_ACCOUNT}
        </div>

        <p className="account-holder">
          A.N. {BANK_HOLDER}
        </p>

        <button
          className="gift-copy-button"
          onClick={copyBankAccount}
        >
          <span>▣</span>
          {accountCopied ? "BERHASIL DISALIN ✓" : "SALIN REKENING"}
        </button>
      </div>
    )}

    {/* QRIS */}
    {activePayment === "qris" && (
      <div className="gift-card qris-card">
        <div className="gift-card-top">
          <span className="gift-card-label">
            SCAN TO SEND YOUR GIFT
          </span>
          <span className="gift-card-symbol">✳</span>
        </div>

        <h3>Scan QRIS</h3>

        <div className="qris-frame">
          <img
            src={QRIS_IMAGE}
            alt="QRIS Meli dan Sandi"
          />
        </div>

        <p className="qris-caption">
          Scan kode QR di atas melalui aplikasi
          pembayaran digital atau mobile banking.
        </p>
      </div>
    )}

  </div>

  <div className="gift-footer reveal">
    <p>WITH LOVE & GRATITUDE</p>
    <span>MELI & SANDI · 20 DECEMBER 2026</span>
  </div>
</section>

        <footer className="closing section-pad">
          <Ornament className="closing-ornament" />
          <p className="eyebrow">UNTIL WE MEET</p>
          <h2>See you<br/><em>there.</em></h2>
          <p className="closing-message">Atas kehadiran dan doa restunya, kami mengucapkan terima kasih.</p>
          <p className="closing-arabic" lang="ar" dir="rtl">وَالسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ</p>
          <span className="closing-family">KELUARGA BESAR H. RUSLI DJAMALUDIN (ALM)<br/>& KELUARGA BESAR MUHAMMAD YANI (ALM)</span>
          <div className="closing-bottom">
            <span>MELI & SANDI</span>
            <span>20 · 12 · 2026</span>
            <span>MADE WITH LOVE</span>
          </div>
        </footer>

        <button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Kembali ke atas">↑</button>
      </div>
    </main>
  );
}

export default App;
