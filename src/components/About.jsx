import Icon from './Icon';

function onImgError(e) {
  e.target.style.opacity = '0';
}

export default function About() {
  return (
    <section id="about" className="section-dark about-section">
      <div className="wrap">
        <div className="about-layout">

          {/* Text side */}
          <div className="about-text rv">
            <div className="gold-rule" />
            <span className="eyebrow">About Us</span>
            <h2 className="section-title" style={{ color: '#fff', marginBottom: 24 }}>
              Professional, disciplined<br />and reliable.
            </h2>
            <p>
              D.K. Security Service &amp; Manpower Supply provides security and
              workforce solutions to businesses, housing societies and institutions
              from Chinhat, Lucknow.
            </p>
            <p>
              We focus on three things: well-turned-out personnel, clear
              supervision, and prompt communication with every client we serve.
            </p>

            <div className="about-location">
              <div className="loc-icon">
                <Icon name="map-pin" size={20} />
              </div>
              <div>
                <b>Based in Lucknow</b>
                <span>
                  53, Near Adarsh Enclave, Semra, Ayodhya Road,
                  Chinhat, Lucknow, Uttar Pradesh 226028
                </span>
              </div>
            </div>
          </div>

          {/* Image side */}
          <div className="about-image-wrapper rv">
            <img
              className="about-photo"
              src="https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=1000&q=80"
              alt="D.K. Security Service — disciplined security and surveillance operations"
              loading="lazy"
              onError={onImgError}
            />
          </div>

        </div>
      </div>
    </section>
  );
}
