export default function Home() {
  return (
    <main className="foundation-shell">
      <div className="foundation-mark" aria-hidden="true">E</div>
      <p className="eyebrow">ExpatComm · Mexico City</p>
      <h1>Feel at home, anywhere.</h1>
      <p className="intro">
        The application foundation is ready. The first release will help expats find trusted local services, practical guides, and community recommendations in English and Spanish.
      </p>
      <div className="actions">
        <a className="primary-action" href="/docs/mockups/index.html">View Home V2 mockup</a>
        <a className="secondary-action" href="https://github.com/jayaprakasamJaganathan/ExpatComm">View project repository</a>
      </div>
      <section className="status-card" aria-labelledby="status-title">
        <p className="eyebrow">R1 Foundation</p>
        <h2 id="status-title">Implementation begins with a clean shell.</h2>
        <ul>
          <li>Next.js App Router and TypeScript</li>
          <li>Responsive PWA direction</li>
          <li>Documentation-led vertical slice</li>
        </ul>
      </section>
    </main>
  );
}
