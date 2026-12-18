import LegalPage from './LegalPage';
import { PRIVACY_SECTIONS } from '../../data/legal';

export default function PrivacyPolicy() { return <LegalPage title="Privacy Policy" sections={PRIVACY_SECTIONS} />; }
