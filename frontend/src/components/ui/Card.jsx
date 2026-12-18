export default function Card({ className = '', children, as: Tag = 'div' }) {
  return <Tag className={`rounded-sm border border-ink-line bg-white p-6 shadow-soft ${className}`}>{children}</Tag>;
}
