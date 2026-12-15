import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

/** "Back" pill. Goes to the previous page, or Home when the visitor landed directly on this page. */
export default function BackButton({ className = '' }) {
  const navigate = useNavigate();
  const goBack = () => (window.history.state?.idx > 0 ? navigate(-1) : navigate('/'));
  return (
    <button type="button" className={`back-link ${className}`} onClick={goBack} aria-label="Go back" title="Back"><ArrowLeft size={17} /></button>
  );
}
