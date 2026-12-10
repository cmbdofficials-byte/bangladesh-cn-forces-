const services = [
  { n: "01", title: "কমিউনিটি সচেতনতা", text: "নিরাপত্তা সচেতনতা, দায়িত্বশীল আচরণ ও জনসচেতনতামূলক কার্যক্রম।" },
  { n: "02", title: "স্বেচ্ছাসেবী সহায়তা", text: "স্থানীয় পর্যায়ে মানবিক ও সামাজিক সহায়তামূলক উদ্যোগে অংশগ্রহণ।" },
  { n: "03", title: "প্রশিক্ষণ ও নীতিমালা", text: "যোগাযোগ, দলগত কাজ, প্রাথমিক নিরাপত্তা সচেতনতা ও আচরণবিধি।" },
];

export default function Home() {
  return (
    <main>
      <div className="topline">BANGLADESH CN FORCES <span>• COMMUNITY ORGANIZATION</span></div>
      <header className="nav wrap">
        <a className="brand" href="#"><span className="brandmark">CN</span><span>Bangladesh<br/><b>CN Forces</b></span></a>
        <nav><a href="#about">পরিচিতি</a><a href="#services">কার্যক্রম</a><a href="#policy">নীতিমালা</a><a href="#contact">যোগাযোগ</a></nav>
        <a className="navbutton" href="#contact">যোগাযোগ করুন ↗</a>
      </header>

      <section className="hero">
        <div className="hero-grid wrap">
          <div className="hero-copy">
            <div className="eyebrow"><span></span> দায়িত্ব • শৃঙ্খলা • সেবা</div>
            <h1>সচেতনতা ও সেবায়<br/><em>একসাথে</em> এগিয়ে চলি।</h1>
            <p>Bangladesh CN Forces-এর পরিচিতি, সামাজিক উদ্যোগ, দায়িত্বশীল কার্যক্রম এবং যোগাযোগের নির্ভরযোগ্য অনলাইন প্ল্যাটফর্ম।</p>
            <div className="actions"><a className="primary" href="#about">আমাদের সম্পর্কে জানুন <b>→</b></a><a className="secondary" href="#services">কার্যক্রম দেখুন</a></div>
            <div className="hero-note"><span className="dot"></span> স্বচ্ছতা, মানবিকতা ও আইনসম্মত আচরণে অঙ্গীকারবদ্ধ</div>
          </div>
          <div className="hero-art" aria-label="Bangladesh CN Forces পরিচিতি">
            <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
            <div className="crest"><div className="crest-inner">CN</div><small>BANGLADESH</small></div>
            <div className="art-label label-top">EST. COMMUNITY INITIATIVE</div>
            <div className="art-label label-bottom">SERVICE · RESPECT · RESPONSIBILITY</div>
            <div className="flag"><i></i></div>
          </div>
        </div>
      </section>

      <section className="stats wrap">
        <div><b>01</b><span>দায়িত্বশীলতা</span></div><div><b>02</b><span>সামাজিক সচেতনতা</span></div><div><b>03</b><span>মানবিক সহায়তা</span></div><div><b>24/7</b><span>যোগাযোগের তথ্য অনলাইনে</span></div>
      </section>

      <section className="section wrap" id="about">
        <div className="section-tag">01 / পরিচিতি</div>
        <div className="two-col"><h2>আমাদের লক্ষ্য<br/><em>সেবামুখী উদ্যোগ।</em></h2><div><p className="lead">Bangladesh CN Forces-এর এই ওয়েবসাইটটি সংগঠনের পরিচিতি, সামাজিক কার্যক্রম, নীতিমালা এবং যোগাযোগের তথ্য প্রকাশের জন্য তৈরি।</p><p className="muted">আমরা দায়িত্বশীলতা, পারস্পরিক সম্মান, মানবিকতা এবং প্রচলিত আইন মেনে চলার গুরুত্ব তুলে ধরি। এখানে প্রকাশিত তথ্য সংগঠনের নিজস্ব ঘোষণার ভিত্তিতে হালনাগাদ করতে হবে।</p></div></div>
      </section>

      <section className="services"><div className="wrap section" id="services">
        <div className="section-tag">02 / কার্যক্রম</div><div className="service-head"><h2>আমাদের <em>উদ্যোগসমূহ</em></h2><p>সাধারণ মানুষের কল্যাণ ও সচেতনতা বৃদ্ধিতে ইতিবাচক কার্যক্রম।</p></div>
        <div className="cards">{services.map(s => <article className="card" key={s.n}><span>{s.n}</span><h3>{s.title}</h3><p>{s.text}</p><div className="card-line"></div></article>)}</div>
      </div></section>

      <section className="section wrap" id="policy">
        <div className="section-tag">03 / নীতিমালা</div><div className="policy"><div><h2>আইন ও <em>নিরাপত্তা</em><br/>সবার আগে।</h2></div><ul><li>কোনো ব্যক্তি বা প্রতিষ্ঠানকে ভয় দেখানো, হয়রানি বা জবরদস্তি করা যাবে না।</li><li>কোনো আইন প্রয়োগকারী সংস্থার পরিচয়, ক্ষমতা বা সরকারি অনুমোদনের দাবি করা যাবে না, যদি তা সত্য ও প্রমাণিত না হয়।</li><li>জরুরি পরিস্থিতিতে বাংলাদেশে সংশ্লিষ্ট সরকারি জরুরি সেবার সঙ্গে যোগাযোগ করতে হবে।</li><li>ব্যক্তিগত তথ্য সংগ্রহের আগে স্পষ্ট সম্মতি ও নিরাপদ ব্যবস্থাপনা নিশ্চিত করতে হবে।</li></ul></div>
      </section>

      <section className="contact"><div className="wrap contact-inner" id="contact"><div><div className="section-tag light">04 / যোগাযোগ</div><h2>আমাদের সাথে<br/><em>যোগাযোগ করুন।</em></h2><p>প্রশ্ন, মতামত বা সহযোগিতার জন্য নিচের যোগাযোগের তথ্য হালনাগাদ করুন।</p></div><div className="contact-box"><span>OFFICIAL CONTACT</span><h3>যোগাযোগের তথ্য</h3><p>ইমেইল: আপনার প্রতিষ্ঠানের ইমেইল যোগ করুন</p><p>ঠিকানা: আপনার অফিসের ঠিকানা যোগ করুন</p><a href="mailto:contact@example.com">ইমেইল লিখুন ↗</a><small>প্রকাশের আগে placeholder তথ্য পরিবর্তন করুন।</small></div></div></section>

      <footer className="wrap footer"><a className="brand" href="#"><span className="brandmark">CN</span><span>Bangladesh<br/><b>CN Forces</b></span></a><p>© {new Date().getFullYear()} Bangladesh CN Forces. All rights reserved.</p><a href="#policy">নীতিমালা ↑</a></footer>
      <div className="disclaimer">স্বাধীন বেসরকারি/কমিউনিটি উদ্যোগের ওয়েবসাইট। এটি বাংলাদেশ সরকার, সেনাবাহিনী, পুলিশ বা অন্য কোনো সরকারি বাহিনীর অফিসিয়াল ওয়েবসাইট নয়।</div>
    </main>
  );
}
