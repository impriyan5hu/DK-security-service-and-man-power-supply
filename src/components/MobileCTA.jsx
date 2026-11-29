import Icon from './Icon';
import { contactInfo } from '../data/siteData';

export default function MobileCTA() {
  return (
    <div className="mobile-cta-bar" aria-label="Quick contact">
      <a className="btn btn-gold" href={contactInfo.phones[0].href}>
        <Icon name="phone" size={18} />
        Call Now
      </a>
      <a
        className="btn btn-outline-white"
        href={contactInfo.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Icon name="message-circle" size={18} />
        WhatsApp
      </a>
    </div>
  );
}
