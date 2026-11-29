import Icon from './Icon';
import { whyChooseUs } from '../data/siteData';

export default function WhyChooseUs() {
  return (
    <section id="why" className="why-section section-white">
      <div className="wrap">
        <div className="rv" style={{ maxWidth: 580, marginBottom: 56 }}>
          <div className="gold-rule" />
          <span className="eyebrow" style={{ color: 'var(--gold)' }}>Why Choose Us</span>
          <h2 className="section-title">What you can expect<br />from us.</h2>
          <p className="section-lead" style={{ marginBottom: 0 }}>
            We built our reputation on showing up, being presentable, and doing exactly what we
            agreed to do — every single day.
          </p>
        </div>

        <div className="why-grid rv-stagger">
          {whyChooseUs.map((item) => (
            <div className="why-card rv" key={item.title}>
              <div className="why-card-icon">
                <Icon name={item.icon} size={22} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
