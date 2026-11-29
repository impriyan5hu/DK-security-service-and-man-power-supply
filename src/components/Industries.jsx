import Icon from './Icon';
import { industries } from '../data/siteData';

function onImgError(e) {
  e.target.style.opacity = '0';
}

export default function Industries() {
  return (
    <section id="industries" className="industries-section section-mid">
      <div className="wrap">
        <div className="rv" style={{ maxWidth: 560, marginBottom: 56 }}>
          <div className="gold-rule" />
          <span className="eyebrow">Industries</span>
          <h2 className="section-title" style={{ color: '#fff' }}>Places we protect.</h2>
          <p className="section-lead">
            From corporate towers to residential gates — we tailor our security presence
            to match your environment.
          </p>
        </div>

        <div className="industries-grid rv-stagger">
          {industries.map((ind) => (
            <article className="industry-card rv" key={ind.label}>
              <img
                className="industry-photo"
                src={ind.image}
                alt={ind.imageAlt}
                loading="lazy"
                onError={onImgError}
              />
              <div className="industry-overlay" aria-hidden="true" />
              <div className="industry-label">
                <div className="ic-sm">
                  <Icon name={ind.icon} size={18} />
                </div>
                <span>{ind.label}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
