import Icon from './Icon';
import { services } from '../data/siteData';

function onImgError(e) {
  e.target.style.opacity = '0';
}

export default function Services() {
  return (
    <section id="services" className="services-section">
      <div className="wrap">
        <div className="services-header rv">
          <div className="gold-rule" />
          <span className="eyebrow">Our Services</span>
          <h2 className="section-title">Security and workforce,<br />handled properly.</h2>
          <p className="section-lead">
            Choose the cover your premises need. We discuss your site and requirements in full before we quote.
          </p>
        </div>

        <div className="services-grid rv-stagger">
          {services.map((s) => (
            <article className="service-card rv" key={s.id}>
              <div className="service-card-img-wrap">
                <img
                  src={s.image}
                  alt={s.imageAlt}
                  loading="lazy"
                  onError={onImgError}
                />
              </div>
              <div className="service-card-body">
                <div className="service-card-icon">
                  <Icon name={s.icon} size={20} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
