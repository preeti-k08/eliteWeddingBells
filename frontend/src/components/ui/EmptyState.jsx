import Button from './Button';

export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="empty-state">
      {Icon && <Icon size={34} strokeWidth={1.2} className="mx-auto text-primary" />}
      <h3>{title}</h3>
      {description && <p className="mx-auto max-w-md text-xs leading-relaxed">{description}</p>}
      {action && <Button to={action.to} variant="outline" className="mt-5">{action.label}</Button>}
    </div>
  );
}
