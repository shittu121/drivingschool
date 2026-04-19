import { useEffect, useRef, useState } from 'react';

const BOOKING_URL = 'https://www.scheduva.com/book/1st-choice-driving-school-sjjon';

const packages = [
  {
    id: 'pkg1',
    label: 'Package A',
    name: 'Starter Lesson',
    price: '$100',
    priceDetail: '/ session',
    desc: 'Perfect for getting a feel for the road. One focused 2-hour session with pickup and dropoff.',
    features: [
      '2-hour driving lesson',
      'Door-to-door pickup & dropoff',
      'State-certified instructor',
      'Progress feedback report'
    ],
    featured: false,
    buttonClass: 'btn-ghost'
  },
  {
    id: 'pkg2',
    label: 'Package B',
    name: 'Full Course',
    price: '$280',
    priceDetail: '/ 3 lessons',
    desc: 'Three lessons totaling 6 hours plus insurance discount certification upon completion.',
    features: [
      '3 driving lessons (6 hrs total)',
      'Door-to-door pickup & dropoff',
      'Insurance discount certificate',
      'Road test preparation',
      'All traffic laws covered'
    ],
    featured: true,
    buttonClass: 'btn-primary'
  },
  {
    id: 'pkg3',
    label: 'Package C',
    name: 'Parallel Park',
    price: '$80',
    priceDetail: '/ session',
    desc: 'Targeted 1-hour parallel parking session at the nearest state testing center.',
    features: [
      '1-hour parallel parking lesson',
      'At state testing center location',
      'Test-format practice',
      'Confidence building focus'
    ],
    featured: false,
    buttonClass: 'btn-ghost'
  }
];

const instructors = [
  {
    id: 'instr1',
    name: 'Mike Johnson',
    initials: 'M',
    bg: 'var(--red)',
    meta: 'Lead Instructor · 12+ years · Toronto',
    tags: ['Teen Driver', 'Defensive', 'Road Test Prep']
  },
  {
    id: 'instr2',
    name: 'Sarah Williams',
    initials: 'S',
    bg: '#1a4480',
    meta: 'Senior Instructor · 8+ years · North York',
    tags: ['Adult Learner', 'Anxious Drivers', 'Highway']
  },
  {
    id: 'instr3',
    name: 'David Torres',
    initials: 'D',
    bg: '#4a1a6e',
    meta: 'Instructor · 10+ years · Scarborough',
    tags: ['Parallel Parking', 'First-Time', 'Night Driving']
  }
];

const tickerItems = [
  'M.T.O. & D.S.A.O. Approved',
  'Pick Up & Drop Off Included',
  'Insurance Discount Certificate',
  'Teens & Adults Welcome',
  'Mon–Sun 7am–5:30pm',
  'Toronto & Greater Ontario Area',
  'Ministry-Certified Instructors'
];

const roadTestPackages = [
  {
    id: 'rt1',
    label: 'Road Test A',
    name: 'Basic Exam',
    price: 'Call for Price',
    desc: 'We meet you at the DriveTest centre and provide our certified school vehicle for your official road exam.',
    features: [
      'Meet at DriveTest centre',
      'School car for your exam',
      'Ministry-certified vehicle',
      'Instructor present'
    ],
    featured: false,
    buttonClass: 'btn-ghost'
  },
  {
    id: 'rt2',
    label: 'Road Test B',
    name: 'Warm-Up + Exam',
    price: 'Call for Price',
    desc: '30-minute practice session at the DriveTest centre, then use our vehicle for the official road exam.',
    features: [
      '30-min warm-up at test site',
      'School car for your exam',
      'Last-minute tips & coaching',
      'Confidence-building focus',
      'Instructor with you throughout'
    ],
    featured: true,
    badge: 'Best Value',
    buttonClass: 'btn-primary'
  },
  {
    id: 'rt3',
    label: 'Road Test C',
    name: 'Full Prep + Exam',
    price: 'Call for Price',
    desc: 'Full 1-hour practice session at the DriveTest centre, then take your official road test in our school vehicle.',
    features: [
      '1-hour practice at test site',
      'School car for your exam',
      'Complete route walkthrough',
      'Expert pre-test coaching'
    ],
    featured: false,
    buttonClass: 'btn-ghost'
  }
];

const galleryImages = [
  {
    id: 'gal1',
    src: 'https://1stchoicedrivingschoolpa.com/wp-content/uploads/2021/08/received_1074183363118058.jpeg',
    alt: 'Toronto Central Driving School',
    className: 'gallery-item gallery-tall'
  },
  {
    id: 'gal2',
    src: 'https://1stchoicedrivingschoolpa.com/wp-content/uploads/2021/08/received_517762466184350.jpeg',
    alt: 'Driving lesson in Toronto',
    className: 'gallery-item'
  },
  {
    id: 'gal3',
    src: 'https://1stchoicedrivingschoolpa.com/wp-content/uploads/2021/07/6-2.jpg',
    alt: 'Student driving lesson',
    className: 'gallery-item'
  },
  {
    id: 'gal4',
    src: 'https://1stchoicedrivingschoolpa.com/wp-content/uploads/2021/08/received_577649850261520-2.jpeg',
    alt: 'Driving school vehicle',
    className: 'gallery-item gallery-wide'
  },
  {
    id: 'gal5',
    src: 'https://1stchoicedrivingschoolpa.com/wp-content/uploads/2021/07/6-1.jpg',
    alt: 'Driving instruction',
    className: 'gallery-item'
  },
  {
    id: 'gal6',
    src: 'https://1stchoicedrivingschoolpa.com/wp-content/uploads/2021/08/received_1313033089099750.jpeg',
    alt: 'Toronto driving school',
    className: 'gallery-item'
  }
];

const testimonials = [
  {
    id: 'test1',
    quote: 'Mike was absolutely amazing. After only 3 lessons, I felt completely prepared and passed my road test on the first attempt. His patience and attention to detail made all the difference.',
    author: 'Ashley R.',
    meta: 'First-time driver · Toronto',
    initial: 'A',
    color: 'var(--red)'
  },
  {
    id: 'test2',
    quote: 'I was terrified to drive at 28 years old. Sarah was so calm and patient. No judgment, just genuine teaching. I passed in two sessions and now drive on the expressway daily!',
    author: 'Nicole E.',
    meta: 'Adult learner · North York',
    initial: 'N',
    color: '#1a4480'
  },
  {
    id: 'test3',
    quote: 'Every dollar spent was worth it. Mike taught me everything — traffic rules, defensive driving, the works. I was fully confident for my test. 10/10, would recommend to everyone!',
    author: 'James T.',
    meta: 'Teen driver · Scarborough',
    initial: 'J',
    color: '#4a1a6e'
  }
];

const faqs = [
  {
    id: 'faq1',
    question: 'Do you offer pickup and dropoff?',
    answer:
      'Yes! All packages include door-to-door pickup and dropoff from your home or any preferred address in the Toronto area.'
  },
  {
    id: 'faq2',
    question: 'How old do I need to be to start lessons?',
    answer:
      "We accept students of all ages. Teens need a valid Ontario G1 learner's licence. Adults can start at any age — many of our students are in their 20s, 30s, and even 50s."
  },
  {
    id: 'faq3',
    question: 'What does the insurance discount certificate cover?',
    answer:
      'Completing Package B earns you an MTO-recognized certificate that most major insurance companies in Ontario accept for a discount on your premium. Savings vary by insurer but are typically 5–15%.'
  },
  {
    id: 'faq4',
    question: 'Can I reschedule or cancel a booked lesson?',
    answer:
      "Yes. Cancel or reschedule up to 24 hours in advance with no penalty. Late cancellations (under 24 hours) may incur a small fee. Contact us directly and we'll take care of you."
  },
  {
    id: 'faq5',
    question: 'Do you help with the DriveTest road test itself?',
    answer:
      'Absolutely. We can use our school vehicle for your actual DriveTest road test (additional fee applies), and we offer a 30-minute or 1-hour warm-up practice session at the DriveTest centre before your test.'
  }
];


function App() {
  const [faqOpen, setFaqOpen] = useState({});
  const cursorRef = useRef(null);
  const followerRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;
    if (!cursor || !follower) return;

    let mx = 0;
    let my = 0;
    let fx = 0;
    let fy = 0;
    let frameId;

    const handleMouseMove = (event) => {
      mx = event.clientX;
      my = event.clientY;
    };

    const animate = () => {
      cursor.style.left = `${mx}px`;
      cursor.style.top = `${my}px`;
      fx += (mx - fx) * 0.12;
      fy += (my - fy) * 0.12;
      follower.style.left = `${fx}px`;
      follower.style.top = `${fy}px`;
      frameId = requestAnimationFrame(animate);
    };

    const highlightOn = () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
      follower.style.width = '60px';
      follower.style.height = '60px';
    };

    const highlightOff = () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1)';
      follower.style.width = '36px';
      follower.style.height = '36px';
    };

    const handlePointerOver = (event) => {
      if (event.target.closest('a, button, .faq-q')) {
        highlightOn();
      }
    };

    const handlePointerOut = (event) => {
      if (event.target.closest('a, button, .faq-q')) {
        highlightOff();
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('pointerover', handlePointerOver);
    document.addEventListener('pointerout', handlePointerOut);
    frameId = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('pointerover', handlePointerOver);
      document.removeEventListener('pointerout', handlePointerOut);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div>
      <div className="cursor" ref={cursorRef} />
      <div className="cursor-follower" ref={followerRef} />

      <nav id="nav">
        <a href="#" className="nav-logo">
          TORONTO <span>CENTRAL</span>
        </a>
        <ul className="nav-links">
          <li>
            <a href="#packages">Packages</a>
          </li>
          <li>
            <a href="#roadtest">Road Test</a>
          </li>
          <li>
            <a href="#instructors">Instructors</a>
          </li>
          <li>
            <a href="#booking">Book Now</a>
          </li>
          <li>
            <a href="#reviews">Reviews</a>
          </li>
          <li>
            <a href="#booking" className="nav-cta">
              Reserve a Slot
            </a>
          </li>
        </ul>
      </nav>

      <section className="hero" id="hero">
        <div className="hero-bg" />
        <div className="hero-grid-lines" />
        <div className="hero-content">
          <div className="hero-badge">
            <span className="dot" />
            Toronto, Ontario, Canada
          </div>
          <h1 className="hero-title">
            <span className="italic-line">Toronto&apos;s</span>
            CENTRAL
            <br />
            <span className="accent">DRIVING</span>
            <br />
            SCHOOL
          </h1>
          <p className="hero-sub">
            Approved by the M.T.O. & D.S.A.O. — ministry-certified instruction for teens and adults. Real-time scheduling, pickup & drop-off, and insurance discount certification.
          </p>
          <div className="hero-actions">
            <a href="#booking" className="btn-primary">
              Book a Lesson
            </a>
            <a href="#packages" className="btn-ghost">
              View Packages
            </a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-visual-inner">
          <div className="hero-photo">
            <img
              src="https://1stchoicedrivingschoolpa.com/wp-content/uploads/2021/08/received_892403168031473.jpeg"
              alt="Toronto Central Driving School — On the road in Toronto"
            />
            <div className="hero-photo-badge">✦ M.T.O. & D.S.A.O. Approved</div>
          </div>
          <div className="hero-car-card">
            <div className="stat-grid">
              <div className="stat-item">
                <div className="stat-num">
                  10<span>+</span>
                </div>
                <div className="stat-label">Years Experience</div>
              </div>
              <div className="stat-item">
                <div className="stat-num">
                  500<span>+</span>
                </div>
                <div className="stat-label">Students Passed</div>
              </div>
              <div className="stat-item">
                <div className="stat-num">
                  5<span>★</span>
                </div>
                <div className="stat-label">Average Rating</div>
              </div>
              <div className="stat-item">
                <div className="stat-num">7</div>
                <div className="stat-label">Days a Week</div>
              </div>
            </div>
            <div className="hero-rating">
              <div className="stars">★★★★★</div>
              <div className="rating-text">
                <strong>5.0 rating</strong> · M.T.O. & D.S.A.O. Approved
              </div>
            </div>
          </div>
          </div>{/* /hero-visual-inner */}
        </div>
      </section>

      <div className="ticker">
        <div className="ticker-inner">
          {tickerItems.concat(tickerItems).map((item, index) => (
            <span key={`${item}-${index}`} className="ticker-item">
              {item}
            </span>
          ))}
        </div>
      </div>

      <section id="packages">
        <div className="section-label">What We Offer</div>
        <h2 className="section-title">CHOOSE YOUR<br />PACKAGE</h2>
        <p className="section-copy">
          Every lesson includes pickup and dropoff from your home. Our M.T.O.-certified instructors adapt to your skill level — first-timer or nervous returner.
        </p>
        <div className="packages-grid">
          {packages.map((pkg) => (
            <div key={pkg.id} className={`package-card ${pkg.featured ? 'featured' : ''}`}>
              {pkg.featured && <div className="pkg-badge">Most Popular</div>}
              <div className="pkg-label">{pkg.label}</div>
              <div className="pkg-name">{pkg.name}</div>
              <div className="pkg-price">
                {pkg.price} <span>{pkg.priceDetail}</span>
              </div>
              <div className="pkg-desc">{pkg.desc}</div>
              <ul className="pkg-features">
                {pkg.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <a href="#booking" className={`${pkg.buttonClass} w-full`}>
                Book Now
              </a>
            </div>
          ))}
        </div>
      </section>

      <section id="roadtest" style={{ paddingTop: 0 }}>
        <div className="section-label">DriveTest Ready</div>
        <h2 className="section-title">ROAD TEST<br />SERVICES</h2>
        <p className="section-copy">
          We&apos;ll meet you at the DriveTest centre with our school vehicle. Available warm-up sessions to calm your nerves before you test.
        </p>
        <div className="packages-grid" style={{ marginTop: '3rem' }}>
          {roadTestPackages.map((pkg) => (
            <div key={pkg.id} className={`package-card ${pkg.featured ? 'featured' : ''}`}>
              {pkg.featured && <div className="pkg-badge">{pkg.badge}</div>}
              <div className="pkg-label">{pkg.label}</div>
              <div className="pkg-name">{pkg.name}</div>
              <div className="pkg-price" style={{ fontSize: '1.8rem' }}>{pkg.price}</div>
              <div className="pkg-desc">{pkg.desc}</div>
              <ul className="pkg-features">
                {pkg.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <a href="#booking" className={`${pkg.buttonClass} w-full`}>
                Book Now
              </a>
            </div>
          ))}
        </div>
      </section>

      <section id="instructors" style={{ paddingTop: 0 }}>
        <div className="section-label">Meet the Team</div>
        <h2 className="section-title">YOUR INSTRUCTORS</h2>
        <div className="instructors-grid">
          {instructors.map((instructor) => (
            <div key={instructor.id} className="instructor-card">
              <div className="instructor-avatar" style={{ background: instructor.bg }}>
                {instructor.initials}
                <div className="instructor-status" />
              </div>
              <div className="instructor-name">{instructor.name}</div>
              <div className="instructor-exp">{instructor.meta}</div>
              <div className="instructor-tags">
                {instructor.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="booking">
        <div className="section-label">Smart Scheduling</div>
        <h2 className="section-title">BOOK YOUR<br />LESSON ONLINE</h2>
        <div className="booking-layout">
          <div className="booking-info">
            <p className="section-copy" style={{ marginBottom: '2rem' }}>
              No more phone tag, double bookings, or waiting. Pick your time, confirm your details — all in under 2 minutes via our live booking system.
            </p>
            <div className="booking-steps">
              {[
                { title: 'Pick Your Package', text: 'Choose from Starter (2hr), Full Course (6hr), or Parallel Parking.' },
                { title: 'Choose Your Instructor', text: 'See real-time availability for each instructor.' },
                { title: 'Pick a Date & Time', text: 'Live calendar shows exactly which slots are open — no guessing.' },
                { title: 'Confirm & Pay', text: 'Secure payment. Instant confirmation. We handle the rest.' }
              ].map((step, index) => (
                <div key={step.title} className="b-step">
                  <div className="b-step-num">0{index + 1}</div>
                  <div className="b-step-content">
                    <h4>{step.title}</h4>
                    <p>{step.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ marginTop: '2rem', display: 'inline-flex' }}
            >
              Open Full Booking Page →
            </a>
          </div>

          <div className="booking-widget" style={{ padding: 0, overflow: 'hidden' }}>
            <iframe
              src={BOOKING_URL}
              title="Book a lesson — Toronto Central Driving School"
              width="100%"
              height="700"
              style={{ border: 'none', display: 'block', borderRadius: '12px' }}
              allow="payment"
            />
          </div>
        </div>
      </section>

      <section id="gallery" style={{ paddingTop: 0, paddingBottom: '5rem' }}>
        <div className="section-label">Real Students, Real Roads</div>
        <h2 className="section-title">ON THE ROAD</h2>
        <div className="gallery-grid">
          {galleryImages.map((img) => (
            <div key={img.id} className={img.className}>
              <img src={img.src} alt={img.alt} />
            </div>
          ))}
        </div>
      </section>

      <section id="reviews">
        <div className="section-label">What Students Say</div>
        <h2 className="section-title">REAL RESULTS,<br />REAL REVIEWS</h2>
        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="t-quote">"</div>
              <p className="t-text">{testimonial.quote}</p>
              <div className="t-author">
                <div className="t-ava" style={{ background: testimonial.color }}>
                  {testimonial.initial}
                </div>
                <div>
                  <div className="t-stars">★★★★★</div>
                  <div className="t-name">{testimonial.author}</div>
                  <div className="t-meta">{testimonial.meta}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="text-center" style={{ marginBottom: 0 }}>
          <div className="section-label" style={{ justifyContent: 'center' }}>
            Questions
          </div>
          <h2 className="section-title">FREQUENTLY<br />ASKED</h2>
        </div>
        <div className="faq-grid">
          {faqs.map((item, index) => (
            <div key={item.id} className={`faq-item ${faqOpen[item.id] ? 'open' : ''}`}>
              <div
                className="faq-q"
                onClick={() => setFaqOpen((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setFaqOpen((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
              >
                {item.question}
                <div className="faq-toggle">+</div>
              </div>
              <div className="faq-a">{item.answer}</div>
            </div>
          ))}
        </div>
      </section>

      <footer>
        <div className="footer-top">
          <div className="footer-brand">
            <h2>
              TORONTO <span>CENTRAL</span>
            </h2>
            <p>
              Approved by the M.T.O. & D.S.A.O. — Toronto&apos;s premier driving school serving the Toronto and Greater Ontario area. Mon–Sun, 7am–5:30pm.
            </p>
            <div className="footer-contact-item">📍 222 Spadina Ave, Unit 233, Toronto, ON, Canada</div>
            <div className="footer-contact-item">📞 +1 416-977-6329</div>
            <div className="footer-contact-item">✉ tcdsdriving@hotmail.com</div>
            <div className="footer-contact-item">🌐 web.facebook.com/tcdsdriving</div>
            <div style={{ marginTop: '1rem' }}>
              <span className="footer-cert">✦ M.T.O. & D.S.A.O. Approved</span>
            </div>
          </div>
          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li>
                <a href="#booking">Starter Lesson (2hr)</a>
              </li>
              <li>
                <a href="#booking">Full Course (6hr)</a>
              </li>
              <li>
                <a href="#booking">Parallel Parking</a>
              </li>
              <li>
                <a href="#roadtest">Road Test (Basic)</a>
              </li>
              <li>
                <a href="#roadtest">Road Test + Warm-Up</a>
              </li>
              <li>
                <a href="#roadtest">Road Test + Full Prep</a>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li>
                <a href="#instructors">Our Instructors</a>
              </li>
              <li>
                <a href="#reviews">Student Reviews</a>
              </li>
              <li>
                <a href="#gallery">Photo Gallery</a>
              </li>
              <li>
                <a href="#">Insurance Certificate</a>
              </li>
              <li>
                <a href="#">Service Areas</a>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Hours</h4>
            <ul>
              <li>
                <a href="#">Mon–Fri: 7am–5:30pm</a>
              </li>
              <li>
                <a href="#">Saturday: 7am–5:30pm</a>
              </li>
              <li>
                <a href="#">Sunday: 7am–5:30pm</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2025 Toronto Central Driving School · Toronto, ON</span>
          <span>All rights reserved · Powered by smart booking</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
