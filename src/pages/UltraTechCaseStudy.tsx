import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import rs1Before from '/assets/img/rs 1 before.png'
import rsr1After from '/assets/img/rsr 1 after.png'
import rsr2Before from '/assets/img/rsr2 before.png'
import rsr2After from '/assets/img/rsr 2 after.png'
import rsr5Before from '/assets/img/rsr 5 before.png'
import rsr6Before from '/assets/img/rsr 6 before.png'

const activities = [
  {
    title: 'Complete Internal Reservoir Cleaning',
    description: 'Systematic cleaning of the accessible internal reservoir areas.',
  },
  {
    title: 'Sludge & Sediment Removal',
    description: 'Removal of accumulated sludge, dirt and settled deposits.',
  },
  {
    title: 'Floor & Surface Cleaning',
    description: 'Thorough cleaning of reservoir floors and internal surfaces.',
  },
  {
    title: 'Detailed Cleaning Operations',
    description: 'Attention to difficult-to-reach areas and accumulated deposits.',
  },
  {
    title: 'Final Cleaning & Inspection',
    description: 'Visual verification of the completed cleaning work.',
  },
  {
    title: 'Professional Manpower Deployment',
    description: 'Dedicated team coordination and systematic execution throughout the activity.',
  },
]

const highlights = [
  ['Client', 'UltraTech'],
  ['Project', 'Industrial Water Reservoir Cleaning'],
  ['Service Category', 'Industrial & Facility Cleaning'],
  ['Project Status', 'Successfully Completed'],
  ['Executed By', 'Sneha and Prahar Consultancy Services'],
]

export default function UltraTechCaseStudy() {
  return (
    <>
      <SEO
        title="UltraTech Water Reservoir Cleaning Case Study"
        description="Major industrial water reservoir cleaning project executed by Sneha and Prahar Consultancy Services at UltraTech."
        canonical="/projects/ultratech-water-reservoir-cleaning"
      />

      <section className="page-hero ultratech-case-hero">
        <div className="grid-overlay" style={{ position: 'absolute', inset: 0 }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 ultratech-case-hero-inner" style={{ position: 'relative', zIndex: 1 }}>
          <div className="ultratech-case-hero-grid">
            <div>
              <div className="section-label mb-4 sm:mb-5">ULTRATECH · PROJECT SPOTLIGHT</div>
              <h1 className="section-heading mb-4 sm:mb-6" style={{ fontSize: 'clamp(32px, 5vw, 72px)', maxWidth: '100%' }}>
                Transforming Industrial Water Reservoirs
                <br />
                <span className="gradient-text">Through Excellence in Cleaning.</span>
              </h1>
              <p className="body-text" style={{ fontSize: 'clamp(14px, 2.5vw, 18px)', maxWidth: '100%' }}>
                A Major Industrial Water Reservoir Cleaning Project Successfully Executed by Sneha and Prahar Consultancy Services
              </p>
            </div>
            <figure className="ultratech-case-hero-image">
              <img src={rsr1After} alt="UltraTech water reservoir after cleaning" />
            </figure>
          </div>
        </div>
      </section>

      <section className="section ultratech-case-story">
        <div className="shell">
          <Link className="ultratech-back-link" to="/projects">← Back to Projects</Link>

          <div className="case-story-layout">
            <article className="case-story-content">
              <section className="case-story-block">
                <div className="section-label">PROJECT SPOTLIGHT | INDUSTRIAL CLEANING EXCELLENCE</div>
                <h2>Engineering excellence for critical infrastructure</h2>
                <p>
                  At Sneha and Prahar Consultancy Services, we believe that maintaining critical industrial infrastructure requires more than routine cleaning — it demands precision, planning, technical expertise, and an uncompromising commitment to quality.
                </p>
                <p>
                  We are proud to showcase the successful execution of a <strong>Major Water Reservoir Cleaning Activity at UltraTech</strong>, demonstrating our capabilities in handling large-scale industrial cleaning requirements with professionalism, systematic execution, and dedicated manpower.
                </p>
              </section>

              <section className="case-story-block">
                <div className="section-label">THE CHALLENGE</div>
                <h2>Maintaining a critical industrial asset</h2>
                <p>
                  Water reservoirs are critical components of industrial infrastructure. Over time, the accumulation of sludge, sediment, dirt, and deposits can make thorough internal cleaning essential for effective maintenance.
                </p>
                <p>
                  The project demanded a systematic cleaning approach, attention to internal reservoir conditions, and dedicated execution to achieve a clean and well-maintained storage environment.
                </p>
              </section>

              <section className="case-story-block">
                <div className="section-label">OUR EXECUTION</div>
                <h2>Major cleaning activities performed</h2>
                <div className="case-story-steps">
                  {activities.map((activity, index) => (
                    <article className="case-story-step" key={activity.title}>
                      <span className="case-story-step-number">{String(index + 1).padStart(2, '0')}</span>
                      <div>
                        <div className="case-story-step-heading">
                          <h3>{activity.title}</h3>
                        </div>
                        <p>{activity.description}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <section className="case-story-block">
                <div className="section-label">PROJECT GALLERY</div>
                <h2>Project photographs</h2>
                <div className="case-story-comparison">
                  <figure>
                    <img src={rsr5Before} alt="UltraTech reservoir — on-site project view" loading="lazy" />
                    <figcaption><span>Reservoir condition</span> Internal reservoir view captured during project execution</figcaption>
                  </figure>
                  <figure>
                    <img src={rsr6Before} alt="UltraTech reservoir — on-site project view" loading="lazy" />
                    <figcaption><span>Operational view</span> Internal reservoir area captured during project execution</figcaption>
                  </figure>
                </div>
                <div className="case-story-comparison ultratech-gallery-row">
                  <figure>
                    <img src={rs1Before} alt="UltraTech water reservoir — before cleaning" loading="lazy" />
                    <figcaption><span>Before</span> Reservoir condition before cleaning</figcaption>
                  </figure>
                  <figure>
                    <img src={rsr1After} alt="UltraTech water reservoir — after cleaning" loading="lazy" />
                    <figcaption><span>After</span> Reservoir view after cleaning</figcaption>
                  </figure>
                </div>
                <div className="case-story-comparison ultratech-gallery-row">
                  <figure>
                    <img src={rsr2Before} alt="UltraTech reservoir — before cleaning" loading="lazy" />
                    <figcaption><span>Before</span> Internal reservoir area before cleaning</figcaption>
                  </figure>
                  <figure>
                    <img src={rsr2After} alt="UltraTech reservoir — after cleaning" loading="lazy" />
                    <figcaption><span>After</span> Internal reservoir area after cleaning</figcaption>
                  </figure>
                </div>
              </section>

              <section className="case-story-block">
                <div className="section-label">THE RESULT</div>
                <h2>A cleaner, well-maintained reservoir</h2>
                <p>
                  Through coordinated execution and focused cleaning efforts, our team successfully completed this major reservoir cleaning activity.
                </p>
                <p>
                  The completed work reflects our commitment to delivering dependable industrial cleaning services while supporting the maintenance and upkeep of essential facility infrastructure.
                </p>
                <blockquote className="case-story-quote">
                  <p>“Our focus was clear: deliver a thoroughly cleaned reservoir through disciplined execution, skilled manpower, and attention to detail.”</p>
                </blockquote>
              </section>

              <section className="case-story-block">
                <div className="section-label">BEHIND THE SUCCESS</div>
                <h2>Our commitment</h2>
                <p>
                  Every industrial cleaning project represents an opportunity to demonstrate our capabilities, strengthen client confidence, and deliver meaningful results.
                </p>
                <p>
                  At Sneha and Prahar Consultancy Services, we take pride in undertaking challenging cleaning assignments and executing them with dedication, responsibility, and a results-driven approach.
                </p>
                <p>
                  From large-scale industrial facilities to critical infrastructure maintenance, we are committed to setting higher standards in professional cleaning and facility management.
                </p>
              </section>

              <section className="ultratech-case-enquiry">
                <div className="section-label">SNEHA AND PRAHAR CONSULTANCY SERVICES</div>
                <h2>Engineering Excellence. Industrial Precision. Professional Execution.</h2>
                <p>
                  We don't just clean facilities. We help maintain the infrastructure that keeps industries moving.
                </p>
                <h3>Have a large-scale industrial cleaning requirement?</h3>
                <p>
                  Partner with us for professional industrial cleaning, reservoir maintenance, and comprehensive facility management solutions.
                </p>
              </section>
            </article>

            <aside className="case-story-aside">
              <span className="case-story-aside-label">Project Highlights</span>
              <dl>
                {highlights.map(([label, value]) => (
                  <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                ))}
              </dl>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
