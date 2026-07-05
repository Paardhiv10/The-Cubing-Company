import { ArrowUpRight } from 'lucide-react';
import { tools } from '../data/tools.js';

export default function Tools() {
  return (
    <section className="section tools" id="tools">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow eyebrow-sm">The toolkit</p>
          <h2 className="section-title">Explore the tools</h2>
          <p className="section-lead">
            A focused suite covering every part of your cubing journey — from your first
            solve to the podium.
          </p>
        </header>

        <div className="tools-grid">
          {tools.map((tool) => (
            <a
              key={tool.href}
              href={tool.href}
              className="tool-card"
              target="_blank"
              rel="noopener"
              style={{ '--card-bg': tool.bg }}
            >
              <div className="tool-image">
                <img src={tool.img} alt={tool.alt} loading="lazy" />
              </div>
              <div className="tool-content">
                <h3>{tool.title} <ArrowUpRight size={17} /></h3>
                <p>{tool.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
