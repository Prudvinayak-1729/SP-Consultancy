import SEO from '../components/SEO'
import summitStage from '/assets/img/tel2.jpeg'
import summitVisit from '/assets/img/tel3.jpeg'
import summitTeam from '/assets/img/tel4.jpeg'
import futureCity from '/assets/img/tel5.jpeg'
import telanganaTalli from '/assets/img/tel6.jpeg'
import summitGathering from '/assets/img/telangana talli.jpeg'

const focusAreas = [
  'Pharmaceutical Engineering and Consultancy',
  'Commissioning, Qualification & Validation (CQV)',
  'Computer System Validation (CSV)',
  'GMP Compliance and Facility Audit Readiness',
  'Engineering Projects and Utility Systems',
  'AI, Digital Transformation and IT Solutions',
]

const eventPhotos = [
  { src: summitGathering, alt: 'Summit attendees gathered at the event venue' },
  { src: summitStage, alt: 'Stage at the Telangana Rising Global Summit' },
  { src: summitVisit, alt: 'Visitors at the Telangana Rising Global Summit' },
  { src: summitTeam, alt: 'SP Consultancies team at the summit' },
  { src: futureCity, alt: 'Bharat Future City summit venue' },
  { src: telanganaTalli, alt: 'Telangana Talli statue at the summit venue' },
]

export default function NewsAndEvents() {
  return (
    <>
      <SEO
        title="News and Events - SP Consultancies"
        description="News, events and industry participation by Sneha and Prahar Consultancy Services, including the Invest Telangana Global Summit 2026."
        canonical="/news-and-events"
        keywords="SP Consultancies news, pharmaceutical events, Invest Telangana Global Summit 2026, Bharat Future City Hyderabad"
      />
      <div>
        <section className="page-hero">
          <div className="grid-overlay" style={{ position: 'absolute', inset: 0 }} />
          <div className="max-w-7xl mx-auto px-4 sm:px-6" style={{ position: 'relative', zIndex: 1 }}>
            <div className="section-label mb-4 sm:mb-5">News &amp; Events</div>
            <h1 className="section-heading mb-6" style={{ fontSize: 'clamp(44px, 5vw, 72px)', maxWidth: '900px' }}>
              Sneha and Prahar Consultancy Services at
              <br />
              <span className="gradient-text">Invest Telangana Global Summit 2026</span>
            </h1>
            <p className="body-text" style={{ fontSize: 'clamp(16px, 2.5vw, 20px)', maxWidth: '760px', fontWeight: 600 }}>
              Building Connections. Exploring Opportunities. Engineering the Future.
            </p>
          </div>
        </section>

        <section className="mesh-bg-alt" style={{ padding: 'clamp(48px, 7vw, 80px) 0' }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
              <div>
                <div className="gradient-border-card" style={{ padding: 'clamp(24px, 4vw, 40px)' }}>
                  <div className="section-label mb-4">Event Highlights</div>
                  <h2 className="section-heading mb-5" style={{ fontSize: 'clamp(28px, 4vw, 42px)' }}>
                    Participation in Telangana&apos;s Growth Story
                  </h2>
                  <p className="body-text mb-4" style={{ fontSize: 'clamp(14px, 2.5vw, 18px)', textAlign: 'justify' }}>
                    Sneha and Prahar Consultancy Services was pleased to participate in the Invest Telangana Global Summit 2026, held from 7-9 December 2026 at Bharat Future City, Hyderabad.
                  </p>
                  <p className="body-text mb-4" style={{ fontSize: 'clamp(14px, 2.5vw, 18px)', textAlign: 'justify' }}>
                    The summit brought together global business leaders, investors, policymakers, industry representatives and innovators to explore opportunities for Telangana&apos;s economic and industrial growth.
                  </p>
                  <p className="body-text" style={{ fontSize: 'clamp(14px, 2.5vw, 18px)', textAlign: 'justify' }}>
                    Our participation provided an excellent opportunity to connect with industry stakeholders, explore strategic partnerships and understand emerging opportunities across the pharmaceutical, life sciences, engineering and technology sectors.
                  </p>
                </div>
              </div>

              <div className="gradient-border-card" style={{ padding: 'clamp(24px, 4vw, 40px)' }}>
                <div className="section-label mb-5">Our Focus Areas</div>
                <div className="grid grid-cols-1 gap-3">
                  {focusAreas.map(area => (
                    <div key={area} className="glass-card" style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#008C86', flexShrink: 0 }} />
                      <span style={{ fontFamily: 'Inter', fontSize: 'clamp(14px, 2.5vw, 17px)', color: '#334155', lineHeight: 1.5 }}>{area}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <section aria-labelledby="summit-gallery-title" style={{ marginTop: 'clamp(48px, 7vw, 80px)' }}>
              <div className="text-center mb-8 sm:mb-12">
                <div className="section-label mb-5" style={{ justifyContent: 'center' }}>Event Gallery</div>
                <h2 id="summit-gallery-title" className="section-heading" style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}>
                  Invest Telangana Global Summit 2026
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {eventPhotos.map(photo => (
                  <figure key={photo.src} className="gradient-border-card" style={{ margin: 0, padding: 8, overflow: 'hidden' }}>
                    <div className="glass-card" style={{ height: 'clamp(220px, 28vw, 320px)', overflow: 'hidden', background: '#F1F5F9' }}>
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        style={{ display: 'block', width: '100%', height: '100%', objectFit: 'contain' }}
                      />
                    </div>
                    <figcaption className="body-text" style={{ padding: '12px 8px 6px', fontSize: '14px' }}>
                      {photo.alt}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>

            <div className="text-center mt-12 sm:mt-16">
              <div className="section-label mb-5" style={{ justifyContent: 'center' }}>Looking Ahead</div>
              <h2 className="section-heading mb-5" style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}>
                Let&apos;s Connect and <span className="gradient-text">Build Together</span>
              </h2>
              <p className="body-text mx-auto mb-6" style={{ maxWidth: '820px', fontSize: 'clamp(14px, 2.5vw, 18px)', textAlign: 'center' }}>
                At SP Consultancies, we believe in building meaningful industry relationships and contributing to the growth of Telangana&apos;s pharmaceutical, life sciences and technology ecosystem.
                We look forward to developing new partnerships, exploring business opportunities and delivering innovative engineering and technology solutions to our customers.
              </p>
              <a className="btn-primary" href="https://spconsultancies.in/">Visit Our Website</a>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
