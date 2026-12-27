const blessings = [
  { number: "01", title: "A Year of Grace", text: "May the grace of our Lord Jesus Christ guide every step and strengthen every heart." },
  { number: "02", title: "A Year of Hope", text: "May faith renew our hope, even in uncertain moments, and remind us that God is always with us." },
  { number: "03", title: "A Year of Fellowship", text: "May our church family grow in love, prayer, compassion and service to one another." },
];

export default function Home() {
  return (
    <main>
      <header className="siteNav">
        <a className="brand" href="#home" aria-label="Holy Trinity Church Bolarum home">
          <img src="/assets/htc.jpg" alt="Holy Trinity Church Bolarum" />
          <span><strong>Holy Trinity Church</strong><small>Bolarum · CSI</small></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#message">New Year Message</a>
          <a href="#blessings">Our Prayer</a>
          <a href="#visit">Visit Us</a>
        </nav>
        <a className="navLink" href="#visit">Join Us <span>↗</span></a>
      </header>

      <section className="hero" id="home">
        <div className="heroOverlay" />
        <div className="heroContent">
          <div className="churchMark">
            <img src="/assets/csi.png" alt="Church of South India emblem" />
            <span>CSI · Holy Trinity Church · Bolarum</span>
          </div>
          <p className="eyebrow"><span /> A New Year in His Grace <span /></p>
          <h1>Happy New<br /><em>Year 2027</em></h1>
          <p className="heroLead">New beginnings. Renewed faith. Unending grace.</p>
          <p className="heroText">As we step into a new year, may the love of Christ fill our homes, guide our paths and unite us as one church family.</p>
          <a className="goldButton" href="#message">Step into 2027 <span>↓</span></a>
          <div className="verse"><span>“</span>See, I am doing a new thing!<small>ISAIAH 43:19</small></div>
        </div>
        <div className="heroBottom"><span>Faith · Hope · Love</span><span>Hyderabad, Telangana</span></div>
      </section>

      <section className="welcome section" id="message">
        <div className="sectionLabel">A message for the year ahead</div>
        <div className="welcomeGrid">
          <div>
            <h2>Let us begin<br />with <em>thanksgiving.</em></h2>
            <div className="goldRule" />
          </div>
          <div className="welcomeCopy">
            <p className="lead">A new year is a gift from God — a fresh opportunity to walk closer with Him and share His love with the world around us.</p>
            <p>As a church family, let us move forward with grateful hearts, steadfast faith and willing hands. May our worship be sincere, our fellowship be welcoming, and our service bring hope to our neighbourhood.</p>
            <p>May the Lord bless you and your family with peace, good health, wisdom and joy throughout 2027.</p>
            <div className="signature">With prayers and blessings<span>Holy Trinity Church, Bolarum</span></div>
          </div>
        </div>
      </section>

      <section className="scripture">
        <div className="scriptureInner">
          <div className="sectionLabel light">Our promise for 2027</div>
          <p className="scriptureText">“The Lord bless you and keep you; the Lord make his face shine on you and be gracious to you.”</p>
          <div className="scriptureRef">NUMBERS 6:24–25</div>
          <div className="ornament">✦</div>
        </div>
      </section>

      <section className="blessings section" id="blessings">
        <div className="sectionLabel">Our prayer for the year</div>
        <h2>Rooted in faith.<br /><em>Growing in love.</em></h2>
        <div className="blessingGrid">
          {blessings.map((item) => (
            <article className="blessingCard" key={item.number}>
              <span className="cardNumber">{item.number}</span>
              <div className="cardCross">✝</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="prayer">
        <div className="prayerContent">
          <div className="sectionLabel light">A new year prayer</div>
          <h2>Lord, lead us<br /><em>in Your way.</em></h2>
          <p>Heavenly Father, thank You for bringing us into another year. Guide our families, strengthen our church, comfort those who are struggling, and help us become instruments of Your peace. Let everything we do bring glory to Your name. In Jesus’ name, Amen.</p>
          <div className="prayerAmen">AMEN <span>✦</span></div>
        </div>
      </section>

      <section className="visit section" id="visit">
        <div className="visitCard">
          <div className="visitSeal"><img src="/assets/htc.jpg" alt="Holy Trinity Church emblem" /></div>
          <div className="sectionLabel">You are always welcome</div>
          <h2>Worship with us.<br /><em>Grow with us.</em></h2>
          <p>Holy Trinity Church, Bolarum<br />Church of South India · Hyderabad, Telangana</p>
          <a className="darkButton" href="https://www.google.com/maps/search/?api=1&query=Holy+Trinity+Church+Bolarum+Hyderabad" target="_blank" rel="noreferrer">Find the Church <span>↗</span></a>
        </div>
      </section>

      <footer className="footer">
        <div className="footerBrand">
          <img src="/assets/htc.jpg" alt="" />
          <div><strong>Holy Trinity Church, Bolarum</strong><span>Church of South India · Hyderabad</span></div>
        </div>
        <p>May the peace of Christ be with you throughout 2027.</p>
        <small>© {new Date().getFullYear()} Holy Trinity Church, Bolarum</small>
      </footer>
    </main>
  );
}
