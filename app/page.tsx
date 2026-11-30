import Image from "next/image";
import { QuoteForm } from "./quote-form";
import { SiteHeader } from "./site-header";
import { jsonLd, services, steps } from "@/lib/site";

export default function HomePage() {
  return (
    <div id="top">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <section className="hero" aria-label="Amir Construction Group">
          <Image
            src="/cover.jpg"
            alt="Amir Construction Group banner: a finished house and a building under construction against the mountains of Gilgit, with the ACG mark."
            width={960}
            height={384}
            preload
            sizes="100vw"
          />
        </section>

        <div className="rail">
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

        <section className="intro" id="about">
          <div className="intro-copy">
            <p className="eyebrow">Gilgit-Baltistan</p>
            <h1>From the drawing to the last coat of paint.</h1>
            <p className="urdu" dir="rtl" lang="ur">
              تعمیر، ٹھیکہ، پراپرٹی اور فنشنگ — گلگت میں ایک ہی ٹیم۔
            </p>
            <p>
              Amir Construction Group is a construction company in Jutial, Gilgit. The work runs from new buildings
              and theka contracts to plans, property, plumbing, electrical, paint, ceilings and repair.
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

        <section className="steps" aria-labelledby="steps-title">
          <h2 id="steps-title">How a job starts</h2>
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
        <p>Amir Construction Group · Near Public Chowk, Jutial, Gilgit</p>
        <p>
          <a href="https://www.facebook.com/amirconstructiongroup/" target="_blank" rel="noopener noreferrer">
            Facebook
          </a>
          {" · "}
          <a href="https://www.instagram.com/amirconstructiongroup1/" target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
        </p>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
