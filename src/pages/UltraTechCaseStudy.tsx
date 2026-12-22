import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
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

const projectCategories = [
  'All',
  'Engineering Consultancy',
  'Facility Audit Readiness',
  'CSV & Validation',
  'Cleanroom Engineering',
  'HVAC Systems Design',
  'Utility Engineering',
  'Equipment Qualification',
  'Water Systems (WFI/PW)',
  'Automation & BMS',
  'Shutdown Services',
]

const deliveredProjects = [
  {
    title: 'Computer System Validation (CSV) & CQV Services',
    category: 'CSV & Validation',
    location: 'Genome Valley (Shamirpet), Hyderabad • USA • Malaysia • Vietnam',
    desc: 'Successfully completed CSV, CQV, IQ, OQ, and PQ activities for manufacturing, laboratory, utility, and computerized systems for a leading multinational pharmaceutical manufacturing facility.',
    tech: ['GAMP 5', '21 CFR Part 11', 'CSV', 'CQV', 'IQ/OQ/PQ'],
    image: 'https://images.unsplash.com/photo-1669101283516-e608dcf142df?w=700&h=420&fit=crop&auto=format',
  },
  {
    title: 'Facility Audit Readiness & GMP Compliance',
    category: 'Facility Audit Readiness',
    location: 'Visakhapatnam & Pydibhimavaram, Andhra Pradesh',
    desc: 'Successfully delivered GMP Facility Audit Readiness, engineering compliance, qualification review, documentation support, and utility verification for a leading pharmaceutical manufacturing facility.',
    tech: ['GMP Gap Assessment', 'USFDA', 'MHRA', 'WHO-GMP', 'Schedule M'],
    image: 'https://images.unsplash.com/photo-1748000970909-845f4aa144d2?w=700&h=420&fit=crop&auto=format',
  },
  {
    title: 'Cleanroom Engineering & Qualification',
    category: 'Cleanroom Engineering',
    location: 'Genome Valley (Shamirpet), Hyderabad',
    desc: 'Successfully executed cleanroom engineering, HVAC qualification, airflow visualization, environmental monitoring, and cleanroom validation for a sterile pharmaceutical manufacturing facility.',
    tech: ['ISO 14644', 'HVAC Qualification', 'Airflow Visualization', 'Environmental Monitoring', 'GMP'],
    image: 'https://images.unsplash.com/photo-1513828742140-ccaa28f3eda0?w=700&h=420&fit=crop&auto=format',
  },
  {
    title: 'Engineering Consultancy & Facility Development',
    category: 'Engineering Consultancy',
    location: 'Visakhapatnam, Andhra Pradesh',
    desc: 'Delivered engineering consultancy, Greenfield and Brownfield facility development, utility engineering, and GMP-compliant engineering solutions for a leading pharmaceutical company.',
    tech: ['Facility Planning', 'Process Layouts', 'Utility Engineering', 'BOQ Preparation', 'Regulatory Compliance'],
    image: 'https://images.unsplash.com/photo-1622534376374-fe4480328daa?w=700&h=420&fit=crop&auto=format',
  },
  {
    title: 'Pharmaceutical HVAC Engineering',
    category: 'HVAC Systems Design',
    location: 'Hyderabad, Telangana',
    desc: 'Successfully designed and qualified GMP HVAC systems including HEPA filtration, pressure cascade, temperature and humidity control, and cleanroom balancing for a pharmaceutical manufacturing facility.',
    tech: ['HEPA Filtration', 'Pressure Cascade', 'Temperature Control', 'Air Balancing', 'HVAC Qualification'],
    image: 'https://images.unsplash.com/photo-1542274368-443d694d79aa?w=700&h=420&fit=crop&auto=format',
  },
  {
    title: 'Critical Utility Engineering',
    category: 'Utility Engineering',
    location: 'Genome Valley (Shamirpet) • Visakhapatnam • Bachupally, Hyderabad',
    desc: 'Successfully completed utility engineering projects involving chilled water systems, boilers, clean steam, compressed air, nitrogen systems, EMS, and utility monitoring.',
    tech: ['Chilled Water', 'Boilers', 'Clean Steam', 'Compressed Air', 'EMS/BMS'],
    image: 'https://images.unsplash.com/photo-1586057285471-2f78bffaf074?w=700&h=420&fit=crop&auto=format',
  },
  {
    title: 'Equipment Qualification & Commissioning',
    category: 'Equipment Qualification',
    location: 'Visakhapatnam, Andhra Pradesh',
    desc: 'Successfully completed FAT, SAT, commissioning, IQ, OQ, and PQ for manufacturing, laboratory, utility, and packaging equipment while ensuring GMP compliance.',
    tech: ['FAT/SAT', 'IQ/OQ/PQ', 'Commissioning', 'GMP Documentation', 'Regulatory Compliance'],
    image: 'https://images.unsplash.com/photo-1669101283516-e608dcf142df?w=700&h=420&fit=crop&auto=format',
  },
  {
    title: 'PW, WFI & Clean Steam Systems',
    category: 'Water Systems (WFI/PW)',
    location: 'Genome Valley (Shamirpet), Hyderabad',
    desc: 'Successfully completed commissioning, qualification, and validation of Purified Water (PW), Water for Injection (WFI), Clean Steam systems, and distribution loops.',
    tech: ['Purified Water', 'WFI', 'Clean Steam', 'Distribution Loops', 'Performance Verification'],
    image: 'https://images.unsplash.com/photo-1748000970909-845f4aa144d2?w=700&h=420&fit=crop&auto=format',
  },
  {
    title: 'Automation, PLC, SCADA, EMS & BMS',
    category: 'Automation & BMS',
    location: 'Bachupally, Hyderabad',
    desc: 'Successfully implemented PLC, SCADA, BMS, EMS, alarm management, and real-time monitoring solutions for a regulated pharmaceutical manufacturing facility.',
    tech: ['PLC', 'SCADA', 'BMS', 'EMS', 'Historian Integration'],
    image: 'https://images.unsplash.com/photo-1513828742140-ccaa28f3eda0?w=700&h=420&fit=crop&auto=format',
  },
  {
    title: 'Plant Shutdown & Engineering Maintenance',
    category: 'Shutdown Services',
    location: 'Visakhapatnam, Andhra Pradesh',
    desc: 'Successfully executed annual plant shutdown activities including equipment maintenance, utility modifications, recommissioning, validation support, and startup assistance.',
    tech: ['Preventive Maintenance', 'Utility Modifications', 'Recommissioning', 'Qualification Support', 'Startup Assistance'],
    image: 'https://images.unsplash.com/photo-1622534376374-fe4480328daa?w=700&h=420&fit=crop&auto=format',
  },
  {
    title: 'Liquid Nitrogen Monitoring System',
    category: 'Automation & BMS',
    location: 'Visakhapatnam & Hyderabad',
    desc: 'Successfully implemented automated Liquid Nitrogen tank level monitoring system with digital display, real-time alerts, and email notification system for low-level conditions.',
    tech: ['Liquid Nitrogen', 'Level Monitoring', 'Digital Display', 'Email Alerts', 'Real-time Monitoring'],
    image: 'https://images.unsplash.com/photo-1586057285471-2f78bffaf074?w=700&h=420&fit=crop&auto=format',
  },
]

export default function UltraTechCaseStudy() {
  const { search } = useLocation()
  const [activeProjectCategory, setActiveProjectCategory] = useState('All')

  useEffect(() => {
    const category = new URLSearchParams(search).get('category')
    if (category && projectCategories.includes(category)) {
      setActiveProjectCategory(category)
    } else {
      setActiveProjectCategory('All')
    }
  }, [search])

  const filteredProjects = activeProjectCategory === 'All'
    ? deliveredProjects
    : deliveredProjects.filter((project) => project.category === activeProjectCategory)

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
          <Link className="ultratech-back-link" to="/">← Back to Home</Link>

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

      <section id="project-delivered" className="page-hero">
        <div className="grid-overlay" style={{ position: 'absolute', inset: 0 }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-label mb-4 sm:mb-5">Project Delivered</div>
          <h1 className="section-heading mb-6" style={{ fontSize: 'clamp(44px, 5vw, 72px)', maxWidth: '700px' }}>
            100+ Projects.
            <br />
            <span className="gradient-text">100% Delivered.</span>
          </h1>
          <p className="body-text" style={{ fontSize: 'clamp(14px, 2.5vw, 18px)', maxWidth: '900px', textAlign: 'justify' }}>
            Successfully delivered 100+ engineering projects including Facility Audit Readiness, Engineering Consultancy, CQV, CSV, Cleanroom Engineering, Utility Engineering, HVAC, Water Systems, Automation, BMS, MES, Temperature Mapping, Equipment Qualification, and Plant Shutdown Services for leading multinational and Indian pharmaceutical, biotechnology, vaccine, and life sciences companies across Genome Valley (Shamirpet), Hyderabad, Visakhapatnam, Bengaluru, Chennai, Pune, Ahmedabad, Goa and other major pharmaceutical manufacturing hubs in India.
          </p>
        </div>
      </section>

      <section className="mesh-bg" style={{ padding: '40px 0', borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { val: '100+', label: 'Total Projects' },
              { val: '25+', label: 'Industries Covered' },
              { val: '0', label: 'Regulatory Failures' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="stat-number gradient-text" style={{ fontSize: 'clamp(28px, 4vw, 36px)', marginBottom: '6px' }}>{stat.val}</div>
                <div style={{ fontFamily: 'Inter', fontSize: 'clamp(14px, 2.5vw, 18px)', letterSpacing: '0.04em' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mesh-bg-alt" style={{ padding: '40px 0 30px' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap gap-3 mb-12">
            {projectCategories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveProjectCategory(category)}
                style={{
                  padding: '8px 20px',
                  borderRadius: '999px',
                  border: `1px solid ${activeProjectCategory === category ? '#0969E8' : 'rgba(0,0,0,0.12)'}`,
                  background: activeProjectCategory === category ? 'rgba(0,87,255,0.15)' : 'rgba(0,0,0,0.03)',
                  fontFamily: 'Space Grotesk',
                  fontSize: 'clamp(14px, 2.5vw, 18px)',
                  fontWeight: 600,
                  color: activeProjectCategory === category ? '#111827' : '#475569',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <article
                key={project.title}
                style={{
                  borderRadius: '16px',
                  overflow: 'hidden',
                  border: '1px solid rgba(0,0,0,0.08)',
                  background: 'rgba(0,0,0,0.03)',
                  transition: 'all 0.35s cubic-bezier(0.22,1,0.36,1)',
                }}
                onMouseEnter={(event) => {
                  event.currentTarget.style.transform = 'translateY(-6px)'
                  event.currentTarget.style.boxShadow = '0 24px 64px rgba(0,87,255,0.12), 0 8px 24px rgba(0,0,0,0.3)'
                  event.currentTarget.style.borderColor = 'rgba(0,87,255,0.3)'
                }}
                onMouseLeave={(event) => {
                  event.currentTarget.style.transform = ''
                  event.currentTarget.style.boxShadow = ''
                  event.currentTarget.style.borderColor = 'rgba(0,0,0,0.08)'
                }}
              >
                <div style={{ overflow: 'hidden', position: 'relative' }}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="image-hover-effect"
                    style={{ width: '100%', height: '200px', objectFit: 'cover', display: 'block' }}
                    onError={(event) => {
                      event.currentTarget.onerror = null
                      event.currentTarget.src = '/assets/img/Technology.png'
                    }}
                  />
                  <div style={{ position: 'absolute', top: 14, left: 14 }}>
                    <span style={{ padding: '4px 12px', borderRadius: '999px', background: 'rgba(255,255,255,0.9)', border: '1px solid rgba(0,0,0,0.15)', fontFamily: 'Space Grotesk', fontSize: 'clamp(14px, 2.5vw, 18px)', fontWeight: 600, color: '#111827', letterSpacing: '0.1em' }}>
                      {project.category}
                    </span>
                  </div>
                </div>
                <div style={{ padding: '22px' }}>
                  <h3 style={{ fontFamily: 'Satoshi', fontWeight: 700, fontSize: 'clamp(14px, 2.5vw, 18px)', color: '#111827', marginBottom: '8px', lineHeight: 1.3 }}>
                    {project.title}
                  </h3>
                  <p style={{ fontFamily: 'Inter', fontSize: 'clamp(12px, 2vw, 14px)', color: '#0969E8', fontWeight: 500, marginBottom: '10px' }}>
                    {project.location}
                  </p>
                  <p style={{ fontFamily: 'Inter', fontSize: 'clamp(14px, 2.5vw, 18px)', color: '#475569', lineHeight: 1.65, marginBottom: '14px' }}>
                    {project.desc}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-14px">
                    {project.tech.slice(0, 3).map((tech) => (
                      <span key={tech} style={{ padding: '3px 10px', borderRadius: '4px', background: 'rgba(0,87,255,0.1)', border: '1px solid rgba(0,87,255,0.2)', fontFamily: 'Space Grotesk', fontSize: 'clamp(9px, 2vw, 10px)', fontWeight: 500, color: '#475569' }}>
                        {tech}
                      </span>
                    ))}
                    {project.tech.length > 3 && (
                      <span style={{ padding: '3px 10px', borderRadius: '4px', background: 'rgba(0,0,0,0.05)', fontFamily: 'Space Grotesk', fontSize: 'clamp(9px, 2vw, 10px)', color: '#6B7280' }}>
                        +{project.tech.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

    </>
  )
}
