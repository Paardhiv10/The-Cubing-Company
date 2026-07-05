import { BarChart3, BadgeCheck, GraduationCap } from 'lucide-react';

export default function FeatureStrip() {
  return (
    <section className="strip">
      <div className="container strip-inner">
        <div className="strip-item"><BarChart3 size={18} /><span>WCA-powered analytics</span></div>
        <div className="strip-item"><BadgeCheck size={18} /><span>Free to use</span></div>
        <div className="strip-item"><GraduationCap size={18} /><span>Guided coaching</span></div>
      </div>
    </section>
  );
}
