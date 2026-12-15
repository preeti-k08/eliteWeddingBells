/** Client EWB crown monogram (glowing gold, transparent PNG). */
export default function BrandMark({ size = 56, className = '' }) {
  return <img src="/media/ewb-logo.png" width={size} height={size} alt="Elite Wedding Bells monogram" className={`ewb-mark ${className}`} />;
}
