import Icon from './Icon';

// Gradient fallback if photo fails to load
function onImgError(e) {
  e.target.style.opacity = '0';
  e.target.closest('.hero-photo-wrap')?.classList.add('img-error');
}

export default function Hero() {
  return (
    <section className="hero" id="home">
      {/* Background photograph */}
      <div className="hero-photo-wrap">
        <img
          src="https://images.pexels.com/photos/31594272/pexels-photo-31594272.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="Uniformed security guard on duty at a modern building entrance"
          loading="eager"
          onError={onImgError}
        />
      </div>

      {/* Cinematic overlay */}
      <div className="hero-overlay" aria-hidden="true" />

      {/* Content */}
      <div className="wrap hero-content">
        <p className="hero-eyebrow">
          Security &amp; Manpower Services — Lucknow
        </p>

        <h1>
          Your Safety.<br />
          <em>Our Responsibility.</em>
        </h1>

        <p className="hero-lead">
          Disciplined, uniformed security personnel and dependable manpower for
          offices, residential societies, factories, institutions and events across
          Lucknow.
        </p>

        <div className="hero-cta">
          <a className="btn btn-gold" href="#contact">
            Get a Quote
          </a>
          <a className="btn btn-outline-white" href="tel:+919695836820">
            <Icon name="phone" size={18} />
            Call Now
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator" aria-hidden="true">
        <span>Scroll</span>
        <div className="scroll-indicator-dot" />
      </div>
    </section>
  );
}
