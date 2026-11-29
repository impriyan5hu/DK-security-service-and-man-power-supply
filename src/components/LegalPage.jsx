import { legalContent } from '../data/siteData';

export default function LegalPage({ page, onBack }) {
  const content = legalContent[page];
  if (!content) return null;

  return (
    <div className="wrap legal-page">
      <h1>{content.title}</h1>
      <p>Last updated: {content.updated}</p>
      {content.sections.map((s) => (
        <div key={s.heading}>
          <h2>{s.heading}</h2>
          <p>{s.body}</p>
        </div>
      ))}
      <button
        className="btn btn-gold"
        onClick={onBack}
        style={{ marginTop: 24 }}
      >
        ← Back to home
      </button>
    </div>
  );
}

