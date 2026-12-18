import Ornament from './Ornament';

export default function SectionHeading({ eyebrow, title, italic, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title} {italic && <em>{italic}</em>}</h2>
      <Ornament />
      {description && <p>{description}</p>}
    </div>
  );
}
