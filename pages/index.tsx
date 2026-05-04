export default function Page() {
  return (
    <>
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body {
          font-family: 'Inter', 'Helvetica Neue', Helvetica, Arial, sans-serif;
          color: #1a1a1a;
          background: #ffffff;
          line-height: 1.6;
          -webkit-font-smoothing: antialiased;
        }
        a { color: inherit; text-decoration: none; }
        .container { max-width: 1280px; margin: 0 auto; padding: 0 32px; }

        /* Nav */
        .nav {
          position: sticky;
          top: 0;
          z-index: 100;
          background: rgba(255,255,255,0.85);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(0,0,0,0.04);
        }
        .nav-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 72px;
        }
        .logo {
          font-size: 22px;
          font-weight: 300;
          letter-spacing: -0.02em;
        }
        .logo span {
          background: linear-gradient(90deg, #6366f1, #a855f7);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          font-weight: 500;
        }
        .nav-links {
          display: flex;
          gap: 40px;
          list-style: none;
        }
        .nav-links a {
          font-size: 14px;
          font-weight: 400;
          color: #555;
          transition: color 0.25s ease;
          position: relative;
        }
        .nav-links a:hover { color: #6366f1; }
        .nav-cta {
          padding: 10px 22px;
          font-size: 14px;
          font-weight: 500;
          border: 1px solid #1a1a1a;
          border-radius: 999px;
          background: #1a1a1a;
          color: #fff;
          cursor: pointer;
          transition: all 0.25s ease;
        }
        .nav-cta:hover {
          background: transparent;
          color: #1a1a1a;
        }
        .menu-toggle { display: none; background: none; border: none; cursor: pointer; font-size: 22px; }

        /* Hero */
        .hero {
          padding: 120px 0 100px;
          position: relative;
          overflow: hidden;
        }
        .hero-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }
        .hero-eyebrow {
          font-size: 13px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #6366f1;
          margin-bottom: 24px;
          font-weight: 500;
        }
        .hero h1 {
          font-size: 72px;
          font-weight: 200;
          letter-spacing: -0.03em;
          line-height: 1.05;
          margin-bottom: 28px;
        }
        .hero h1 em {
          font-style: italic;
          font-weight: 300;
          background: linear-gradient(90deg, #6366f1, #a855f7);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .hero p {
          font-size: 18px;
          color: #555;
          margin-bottom: 40px;
          max-width: 480px;
          font-weight: 300;
        }
        .hero-actions {
          display: flex;
          gap: 16px;
          align-items: center;
        }
        .btn-primary {
          padding: 14px 32px;
          background: #1a1a1a;
          color: #fff;
          border: none;
          border-radius: 999px;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
          letter-spacing: 0.02em;
        }
        .btn-primary:hover {
          background: #6366f1;
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(99,102,241,0.25);
        }
        .btn-ghost {
          padding: 14px 24px;
          background: transparent;
          color: #1a1a1a;
          border: none;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: color 0.25s ease;
        }
        .btn-ghost:hover { color: #6366f1; }
        .btn-ghost::after {
          content: ' →';
          transition: transform 0.25s ease;
          display: inline-block;
        }
        .btn-ghost:hover::after { transform: translateX(4px); }

        .hero-image {
          position: relative;
          aspect-ratio: 4/5;
          overflow: hidden;
          border-radius: 4px;
        }
        .hero-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }
        .hero-image:hover img { transform: scale(1.03); }

        /* Fade-in */
        .fade-in {
          opacity: 0;
          transform: translateY(24px);
          animation: fadeIn 0.9s ease forwards;
        }
        .fade-in.delay-1 { animation-delay: 0.1s; }
        .fade-in.delay-2 { animation-delay: 0.25s; }
        .fade-in.delay-3 { animation-delay: 0.4s; }
        @keyframes fadeIn {
          to { opacity: 1; transform: translateY(0); }
        }

        /* Section */
        .section { padding: 120px 0; }
        .section-eyebrow {
          font-size: 13px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #6366f1;
          margin-bottom: 20px;
          font-weight: 500;
        }
        .section-title {
          font-size: 56px;
          font-weight: 200;
          letter-spacing: -0.02em;
          line-height: 1.1;
          margin-bottom: 24px;
          max-width: 720px;
        }
        .section-sub {
          font-size: 18px;
          color: #666;
          max-width: 600px;
          font-weight: 300;
          margin-bottom: 60px;
        }

        /* About */
        .about {
          background: #fafaf8;
        }
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 100px;
          align-items: center;
        }
        .about-image {
          aspect-ratio: 5/6;
          overflow: hidden;
          border-radius: 4px;
        }
        .about-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .about p {
          font-size: 17px;
          color: #555;
          margin-bottom: 20px;
          font-weight: 300;
          line-height: 1.8;
        }
        .stat-row {
          display: flex;
          gap: 60px;
          margin-top: 50px;
          padding-top: 40px;
          border-top: 1px solid rgba(0,0,0,0.08);
        }
        .stat-num {
          font-size: 44px;
          font-weight: 200;
          letter-spacing: -0.02em;
          color: #1a1a1a;
        }
        .stat-label {
          font-size: 13px;
          color: #888;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          margin-top: 4px;
        }

        /* Menu */
        .menu-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 48px;
        }
        .menu-card {
          cursor: pointer;
          transition: transform 0.4s ease;
        }
        .menu-card:hover { transform: translateY(-6px); }
        .menu-card-img {
          aspect-ratio: 1/1;
          overflow: hidden;
          border-radius: 4px;
          margin-bottom: 24px;
        }
        .menu-card-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }
        .menu-card:hover .menu-card-img img { transform: scale(1.06); }
        .menu-card-head {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          margin-bottom: 8px;
        }
        .menu-card-name {
          font-size: 20px;
          font-weight: 400;
          letter-spacing: -0.01em;
        }
        .menu-card-price {
          font-size: 16px;
          color: #6366f1;
          font-weight: 500;
        }
        .menu-card-desc {
          font-size: 14px;
          color: #777;
          font-weight: 300;
        }

        /* Experience strip */
        .experience {
          background: linear-gradient(135deg, #6366f1 0%, #a855f7 100%);
          color: #fff;
          padding: 100px 0;
          text-align: center;
        }
        .experience h2 {
          font-size: 48px;
          font-weight: 200;
          letter-spacing: -0.02em;
          margin-bottom: 20px;
          max-width: 800px;
          margin-left: auto;
          margin-right: auto;
          line-height: 1.2;
        }
        .experience p {
          font-size: 17px;
          opacity: 0.9;
          max-width: 540px;
          margin: 0 auto;
          font-weight: 300;
        }

        /* Hours */
        .hours-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
        }
        .hours-list {
          list-style: none;
        }
        .hours-list li {
          display: flex;
          justify-content: space-between;
          padding: 18px 0;
          border-bottom: 1px solid rgba(0,0,0,0.06);
          font-size: 15px;
          font-weight: 300;
        }
        .hours-list li span:first-child { color: #1a1a1a; font-weight: 400; }
        .hours-list li span:last-child { color: #666; }
        .info-block { margin-bottom: 32px; }
        .info-block h4 {
          font-size: 13px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #6366f1;
          font-weight: 500;
          margin-bottom: 12px;
        }
        .info-block p {
          font-size: 16px;
          color: #444;
          font-weight: 300;
        }

        /* Contact form */
        .contact {
          background: #fafaf8;
        }
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 100px;
          align-items: start;
        }
        .form-row {
          margin-bottom: 24px;
        }
        .form-row label {
          display: block;
          font-size: 12px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #888;
          margin-bottom: 10px;
          font-weight: 500;
        }
        .form-row input,
        .form-row textarea {
          width: 100%;
          padding: 14px 0;
          border: none;
          border-bottom: 1px solid rgba(0,0,0,0.15);
          background: transparent;
          font-size: 16px;
          font-family: inherit;
          color: #1a1a1a;
          transition: border-color 0.25s ease;
          outline: none;
        }
        .form-row input:focus,
        .form-row textarea:focus {
          border-bottom-color: #6366f1;
        }
        .form-row textarea {
          resize: vertical;
          min-height: 120px;
        }
        .form-submit {
          margin-top: 16px;
          padding: 16px 36px;
          background: #1a1a1a;
          color: #fff;
          border: none;
          border-radius: 999px;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
          letter-spacing: 0.02em;
        }
        .form-submit:hover {
          background: linear-gradient(90deg, #6366f1, #a855f7);
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(99,102,241,0.3);
        }

        /* Footer */
        footer {
          padding: 80px 0 40px;
          background: #1a1a1a;
          color: #ccc;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 60px;
          margin-bottom: 60px;
        }
        .footer-logo {
          font-size: 24px;
          font-weight: 300;
          color: #fff;
          margin-bottom: 16px;
        }
        .footer-logo span {
          background: linear-gradient(90deg, #818cf8, #c084fc);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          font-weight: 500;
        }
        footer h5 {
          font-size: 12px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #fff;
          margin-bottom: 20px;
          font-weight: 500;
        }
        footer ul { list-style: none; }
        footer li {
          font-size: 14px;
          color: #999;
          margin-bottom: 10px;
          font-weight: 300;
          transition: color 0.2s ease;
          cursor: pointer;
        }
        footer li:hover { color: #fff; }
        .socials {
          display: flex;
          gap: 14px;
          margin-top: 20px;
        }
        .social-icon {
          width: 38px;
          height: 38px;
          border: 1px solid rgba(255,255,255,0.15);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.25s ease;
          cursor: pointer;
          color: #ccc;
        }
        .social-icon:hover {
          background: linear-gradient(90deg, #6366f1, #a855f7);
          border-color: transparent;
          color: #fff;
          transform: translateY(-2px);
        }
        .footer-bottom {
          padding-top: 30px;
          border-top: 1px solid rgba(255,255,255,0.08);
          display: flex;
          justify-content: space-between;
          font-size: 13px;
          color: #777;
          font-weight: 300;
        }

        /* Responsive */
        @media (max-width: 960px) {
          .hero-grid, .about-grid, .contact-grid, .hours-grid {
            grid-template-columns: 1fr;
            gap: 60px;
          }
          .hero h1 { font-size: 52px; }
          .section-title { font-size: 40px; }
          .menu-grid { grid-template-columns: repeat(2, 1fr); gap: 32px; }
          .footer-grid { grid-template-columns: 1fr 1fr; gap: 40px; }
          .experience h2 { font-size: 36px; }
        }
        @media (max-width: 640px) {
          .container { padding: 0 20px; }
          .nav-links { display: none; }
          .nav-cta { display: none; }
          .menu-toggle { display: block; }
          .hero { padding: 60px 0 70px; }
          .hero h1 { font-size: 40px; }
          .section { padding: 80px 0; }
          .section-title { font-size: 32px; }
          .menu-grid { grid-template-columns: 1fr; }
          .footer-grid { grid-template-columns: 1fr; gap: 36px; }
          .footer-bottom { flex-direction: column; gap: 8px; }
          .stat-row { flex-wrap: wrap; gap: 32px; }
          .experience h2 { font-size: 28px; }
        }
      `}</style>

      {/* Nav */}
      <header className="nav">
        <div className="container nav-inner">
          <div className="logo">test<span>.</span></div>
          <nav>
            <ul className="nav-links">
              <li><a href="#about">About</a></li>
              <li><a href="#menu">Menu</a></li>
              <li><a href="#hours">Visit</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
          <a href="#contact"><button className="nav-cta">Reserve</button></a>
          <button className="menu-toggle" aria-label="Menu">≡</button>
        </div>
      </header>

      {/* Hero */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="hero-eyebrow fade-in">Seasonal · Local · Crafted</div>
            <h1 className="fade-in delay-1">
              Quiet flavors, <em>thoughtful</em> moments.
            </h1>
            <p className="fade-in delay-2">
              test description here ok — a restaurant built around stillness, simplicity,
              and ingredients that speak for themselves. Open for lunch, dinner, and slow weekends.
            </p>
            <div className="hero-actions fade-in delay-3">
              <a href="#contact"><button className="btn-primary">Book a table</button></a>
              <a href="#menu"><button className="btn-ghost">View the menu</button></a>
            </div>
          </div>
          <div className="hero-image fade-in delay-2">
            <img src="https://picsum.photos/seed/restauranthero/900/1100" alt="Plated dish" />
          </div>
        </div>
      </section>

      {/* About */}
      <section className="section about" id="about">
        <div className="container about-grid">
          <div className="about-image fade-in">
            <img src="https://picsum.photos/seed/chefkitchen/900/1080" alt="Chef at work" />
          </div>
          <div>
            <div className="section-eyebrow fade-in">Our Story</div>
            <h2 className="section-title fade-in delay-1">A small kitchen with a single intention.</h2>
            <p className="fade-in delay-2">
              We opened our doors in 2017 with one idea: cook food that tastes like the place
              it came from. No noise, no shortcuts — just produce from growers we know,
              prepared with patience and served without ceremony.
            </p>
            <p className="fade-in delay-2">
              The menu changes with the seasons because the farms do. Our wine list
              leans toward natural, low-intervention winemakers. Our service is warm,
              direct, and quietly attentive.
            </p>
            <div className="stat-row fade-in delay-3">
              <div>
                <div className="stat-num">8</div>
                <div className="stat-label">Years open</div>
              </div>
              <div>
                <div className="stat-num">26</div>
                <div className="stat-label">Local growers</div>
              </div>
              <div>
                <div className="stat-num">4.9</div>
                <div className="stat-label">Guest rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu */}
      <section className="section" id="menu">
        <div className="container">
          <div className="section-eyebrow fade-in">Selections</div>
          <h2 className="section-title fade-in delay-1">From this week's menu.</h2>
          <p className="section-sub fade-in delay-2">
            A short list, refreshed often. Below are a few of the dishes guests are
            reaching for right now.
          </p>
          <div className="menu-grid">
            {[
              { seed: 'dish1', name: 'Heirloom Tomato', price: '$16', desc: 'Burrata, basil oil, sourdough crumb.' },
              { seed: 'dish2', name: 'Wild Mushroom Risotto', price: '$26', desc: 'Aged parmesan, thyme, brown butter.' },
              { seed: 'dish3', name: 'Pan-Seared Halibut', price: '$34', desc: 'Charred leek, lemon, white wine velouté.' },
              { seed: 'dish4', name: 'Slow Lamb Shoulder', price: '$32', desc: 'Smoked carrot, harissa yogurt, mint.' },
              { seed: 'dish5', name: 'Hand-Cut Tagliatelle', price: '$24', desc: 'Brown butter, sage, hazelnut, parmesan.' },
              { seed: 'dish6', name: 'Olive Oil Cake', price: '$12', desc: 'Crème fraîche, citrus, sea salt.' },
            ].map((item, i) => (
              <div key={i} className="menu-card fade-in" style={{ animationDelay: `${0.1 * (i % 3)}s` }}>
                <div className="menu-card-img">
                  <img src={`https://picsum.photos/seed/${item.seed}/600/600`} alt={item.name} />
                </div>
                <div className="menu-card-head">
                  <div className="menu-card-name">{item.name}</div>
                  <div className="menu-card-price">{item.price}</div>
                </div>
                <div className="menu-card-desc">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience strip */}
      <section className="experience">
        <div className="container">
          <h2 className="fade-in">An evening here is meant to be unhurried.</h2>
          <p className="fade-in delay-1">
            Tables are reserved for the full evening — bring the people who matter and stay as long as you'd like.
          </p>
        </div>
      </section>

      {/* Hours / Visit */}
      <section className="section" id="hours">
        <div className="container hours-grid">
          <div>
            <div className="section-eyebrow fade-in">Visit</div>
            <h2 className="section-title fade-in delay-1">Hours & details.</h2>
            <p className="section-sub fade-in delay-2">
              Reservations recommended on weekends. Walk-ins welcome at the bar.
            </p>
            <div className="info-block fade-in delay-2">
              <h4>Address</h4>
              <p>214 Linden Avenue, Suite 3<br/>Brooklyn, NY 11215</p>
            </div>
            <div className="info-block fade-in delay-2">
              <h4>Reservations</h4>
              <p>hello@test-restaurant.com<br/>(718) 555-0142</p>
            </div>
          </div>
          <div className="fade-in delay-1">
            <ul className="hours-list">
              <li><span>Monday</span><span>Closed</span></li>
              <li><span>Tuesday</span><span>5:30 — 10:00 PM</span></li>
              <li><span>Wednesday</span><span>5:30 — 10:00 PM</span></li>
              <li><span>Thursday</span><span>5:30 — 10:00 PM</span></li>
              <li><span>Friday</span><span>5:30 — 11:00 PM</span></li>
              <li><span>Saturday</span><span>11:00 AM — 11:00 PM</span></li>
              <li><span>Sunday</span><span>11:00 AM — 9:00 PM</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="section contact" id="contact">
        <div className="container contact-grid">
          <div>
            <div className="section-eyebrow fade-in">Get in touch</div>
            <h2 className="section-title fade-in delay-1">Reserve a table or send us a note.</h2>
            <p className="section-sub fade-in delay-2">
              Private events, dietary questions, or just saying hello — we read every message
              and reply within a day.
            </p>
          </div>
          <form className="fade-in delay-2" onSubmit={(e) => e.preventDefault()}>
            <div className="form-row">
              <label htmlFor="name">Your name</label>
              <input id="name" type="text" placeholder="Jane Doe" required />
            </div>
            <div className="form-row">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" placeholder="jane@email.com" required />
            </div>
            <div className="form-row">
              <label htmlFor="message">Message</label>
              <textarea id="message" placeholder="Party of four, Saturday evening..." required></textarea>
            </div>
            <button type="submit" className="form-submit">Send message</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-logo">test<span>.</span></div>
              <p style={{ fontSize: 14, color: '#999', maxWidth: 300, fontWeight: 300 }}>
                A quiet kitchen serving thoughtful, seasonal food in Brooklyn.
              </p>
              <div className="socials">
                <a className="social-icon" aria-label="Instagram">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/></svg>
                </a>
                <a className="social-icon" aria-label="Facebook">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M13 22v-8h3l1-4h-4V7c0-1 .5-2 2-2h2V1h-3c-3 0-5 2-5 5v4H6v4h3v8h4z"/></svg>
                </a>
                <a className="social-icon" aria-label="Twitter">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M22 5.8c-.7.3-1.5.6-2.4.7.9-.5 1.5-1.3 1.8-2.3-.8.5-1.7.8-2.6 1-.7-.8-1.8-1.3-3-1.3-2.3 0-4.1 1.8-4.1 4.1 0 .3 0 .6.1.9-3.4-.2-6.5-1.8-8.5-4.3-.4.6-.6 1.3-.6 2.1 0 1.4.7 2.7 1.8 3.4-.7 0-1.3-.2-1.8-.5 0 2 1.4 3.7 3.3 4.1-.3.1-.7.1-1.1.1-.3 0-.5 0-.8-.1.5 1.7 2.1 2.9 3.9 2.9-1.4 1.1-3.2 1.8-5.2 1.8H2c1.8 1.2 4 1.9 6.3 1.9 7.5 0 11.7-6.3 11.7-11.7v-.5c.8-.6 1.5-1.3 2-2.2z"/></svg>
                </a>
              </div>
            </div>
            <div>
              <h5>Visit</h5>
              <ul>
                <li>Hours</li>
                <li>Reservations</li>
                <li>Private Events</li>
                <li>Gift Cards</li>
              </ul>
            </div>
            <div>
              <h5>About</h5>
              <ul>
                <li>Our Story</li>
                <li>Press</li>
                <li>Careers</li>
                <li>Suppliers</li>
              </ul>
            </div>
            <div>
              <h5>Contact</h5>
              <ul>
                <li>hello@test-restaurant.com</li>
                <li>(718) 555-0142</li>
                <li>214 Linden Ave</li>
                <li>Brooklyn, NY 11215</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <div>© {new Date().getFullYear()} test. All rights reserved.</div>
            <div>Crafted with care in Brooklyn.</div>
          </div>
        </div>
      </footer>
    </>
  );
}