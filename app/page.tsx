import Image from "next/image";
import { QuoteForm } from "./quote-form";
import { SiteHeader } from "./site-header";
import { areas, jsonLd, services, steps, strengths, trustStats, workItems } from "@/lib/site";

export default function HomePage() {
  return (
    <div id="top">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <section className="hero" aria-label="Amir Construction Group">
          <div className="hero-media">
            <Image
              src="/cover.jpg"
              alt="Amir Construction Group: a finished house and a building under construction against the mountains of Gilgit."
              width={1920}
              height={768}
              priority
              sizes="100vw"
            />
          </div>
          <div className="hero-panel">
            <p className="hero-brand">Amir Construction Group</p>
            <h1>Build. Contract. Finish.</h1>
            <p className="hero-lead">
              Construction, theka and property from Jutial — one team from drawings to the last coat of paint.
            </p>
            <p className="urdu hero-urdu" dir="rtl" lang="ur">
              تعمیر، ٹھیکہ، پراپرٹی اور فنشنگ — گلگت میں ایک ہی ٹیم۔
            </p>
            <div className="hero-actions">
              <a className="btn" href="https://wa.me/923498901846" target="_blank" rel="noopener noreferrer">
                WhatsApp quote
              </a>
              <a className="btn ghost" href="#contact">
                Request a visit
              </a>
            </div>
          </div>
        </section>

        <div className="rail" aria-label="Quick contact">
          <p>Near Public Chowk, Jutial, Gilgit</p>
          <p>
            <a href="https://wa.me/923498901846" target="_blank" rel="noopener noreferrer">
              WhatsApp 0349 8901846
            </a>
          </p>
          <p>
            <a href="tel:+923554266675">Call 0355 4266675</a>
          </p>
        </div>

        <section className="trust" aria-label="At a glance">
          <ul>
            {trustStats.map((stat) => (
              <li key={stat.label}>
                <span className="trust-value">{stat.value}</span>
                <span className="trust-label">{stat.label}</span>
                <span className="urdu trust-urdu" dir="rtl" lang="ur">
                  {stat.urdu}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="intro" id="about">
          <div className="intro-copy">
            <p className="eyebrow">Gilgit-Baltistan</p>
            <h2>A local contractor for the full job</h2>
            <p className="urdu" dir="rtl" lang="ur">
              جوتیال میں مقامی کنسٹرکشن گروپ — نقشے سے لے کر فنش تک۔
            </p>
            <p>
              Amir Construction Group works from Near Public Chowk, Jutial. The path stays simple: tell us the work,
              agree the scope, then build and finish without handing you off to five different crews.
            </p>
          </div>
          <ul className="intro-points">
            <li>Homes, buildings and commercial work</li>
            <li>Plans, supervision and site contracting</li>
            <li>Plots, property sales and rentals in Gilgit</li>
            <li>Plumbing, electrical, paint and interiors</li>
          </ul>
        </section>

        <section className="services" id="services">
          <div className="section-head">
            <p className="eyebrow">Specialities</p>
            <h2>What we take on</h2>
            <p className="urdu section-urdu" dir="rtl" lang="ur">
              ہماری خدمات
            </p>
          </div>
          <ol className="service-list">
            {services.map((service) => (
              <li key={service.title}>
                <h3>{service.title}</h3>
                <p>{service.english}</p>
                <p className="urdu" dir="rtl" lang="ur">
                  {service.urdu}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className="why" id="why" aria-labelledby="why-title">
          <div className="section-head">
            <p className="eyebrow">Why ACG</p>
            <h2 id="why-title">Built the way Gilgit jobs need</h2>
            <p className="urdu section-urdu" dir="rtl" lang="ur">
              ہمیں کیوں منتخب کریں
            </p>
          </div>
          <ul className="why-list">
            {strengths.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <p className="urdu" dir="rtl" lang="ur">
                  {item.urdu}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="work" id="work" aria-labelledby="work-title">
          <div className="section-head">
            <p className="eyebrow">Our work</p>
            <h2 id="work-title">What the jobs look like</h2>
            <p className="urdu section-urdu" dir="rtl" lang="ur">
              ہمارا کام
            </p>
            <p className="section-note">
              From finished homes to active sites and trade finishing — the same cover of mountain work we show on
              Facebook.
            </p>
          </div>
          <ul className="work-grid">
            {workItems.map((item) => (
              <li key={item.title} className={`work-item work-${item.image}`}>
                <div className="work-visual" aria-hidden={item.image === "finish" || item.image === "land"}>
                  {item.image === "home" || item.image === "site" ? (
                    <Image
                      src="/cover.jpg"
                      alt=""
                      width={960}
                      height={640}
                      sizes="(max-width: 860px) 100vw, 50vw"
                    />
                  ) : null}
                </div>
                <div className="work-copy">
                  <h3>{item.title}</h3>
                  <p className="urdu" dir="rtl" lang="ur">
                    {item.urdu}
                  </p>
                  <p>{item.caption}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="areas" aria-labelledby="areas-title">
          <div className="areas-inner">
            <div>
              <p className="eyebrow">Coverage</p>
              <h2 id="areas-title">Where we work</h2>
              <p className="urdu" dir="rtl" lang="ur">
                ہم کہاں کام کرتے ہیں
              </p>
            </div>
            <ul>
              {areas.map((area) => (
                <li key={area.name}>
                  <strong>{area.name}</strong>
                  <span>{area.note}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="steps" id="process" aria-labelledby="steps-title">
          <h2 id="steps-title">How a job moves</h2>
          <p className="urdu steps-urdu" dir="rtl" lang="ur">
            کام کا طریقہ
          </p>
          <ol>
            {steps.map((step) => (
              <li key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="contact" id="contact">
          <div className="contact-info">
            <p className="eyebrow">Contact</p>
            <h2>Reach the team in Jutial</h2>
            <p className="urdu" dir="rtl" lang="ur">
              رابطہ کریں
            </p>
            <address>
              Near Public Chowk, Jutial
              <br />
              Gilgit, Gilgit-Baltistan, Pakistan
            </address>
            <ul className="contact-list">
              <li>
                <a href="https://wa.me/923498901846" target="_blank" rel="noopener noreferrer">
                  WhatsApp +92 349 8901846
                </a>
              </li>
              <li>
                <a href="tel:+923554266675">Phone 0355 4266675</a>
              </li>
              <li>
                <a href="tel:+923498901846">Phone 0349 8901846</a>
              </li>
              <li>
                <a href="mailto:groupamirconstruction@gmail.com">groupamirconstruction@gmail.com</a>
              </li>
              <li>
                <a href="https://www.facebook.com/amirconstructiongroup/" target="_blank" rel="noopener noreferrer">
                  Facebook
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/amirconstructiongroup1/" target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Public+Chowk+Jutial+Gilgit"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Map: Public Chowk, Jutial
                </a>
              </li>
            </ul>
          </div>
          <QuoteForm />
        </section>
      </main>
      <footer className="site-footer">
        <div>
          <p className="footer-brand">Amir Construction Group</p>
          <p>Near Public Chowk, Jutial, Gilgit · Gilgit-Baltistan</p>
        </div>
        <div className="footer-links">
          <a href="tel:+923498901846">0349 8901846</a>
          <a href="https://wa.me/923498901846" target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          <a href="https://www.facebook.com/amirconstructiongroup/" target="_blank" rel="noopener noreferrer">
            Facebook
          </a>
          <a href="https://www.instagram.com/amirconstructiongroup1/" target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
        </div>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
