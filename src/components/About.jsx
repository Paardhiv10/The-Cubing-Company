export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container about-inner">
        <div className="about-copy">
          <p className="eyebrow eyebrow-sm">Why us</p>
          <h2 className="section-title">Built by cubers who<br />obsess over the details</h2>
          <p className="section-lead">
            We make the tools we always wished existed - fast, focused and genuinely
            useful. No clutter, no fluff. Just software that helps you understand your
            cubing and get faster.
          </p>
          <ul className="feature-list">
            <li>
              <span className="feat-dot" style={{ '--dot': 'var(--cube-red)' }}></span>
              <div>
                <strong>Data you can trust</strong>
                <p>Powered directly by official WCA results and history.</p>
              </div>
            </li>
            <li>
              <span className="feat-dot" style={{ '--dot': 'var(--cube-blue)' }}></span>
              <div>
                <strong>Designed to be fast</strong>
                <p>Lightweight, responsive and a joy to use on any device.</p>
              </div>
            </li>
            <li>
              <span className="feat-dot" style={{ '--dot': 'var(--cube-green)' }}></span>
              <div>
                <strong>For everyone</strong>
                <p>From your very first solve to sub-10 - there's a tool for you.</p>
              </div>
            </li>
          </ul>
        </div>
        <div className="about-visual">
          <img
            src="/images/whyUs-removebg-preview.png"
            alt="A crowned Rubik's cube on a classical column"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
