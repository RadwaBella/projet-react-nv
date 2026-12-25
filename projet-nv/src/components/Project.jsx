const skills = ['Vite + React', 'JSX & props', 'CSS responsive', 'Livraison GitHub']

const code = `<Header />
<main>
  <Hero />
  <Program />
  <Project />
  <CTA />
</main>
<Footer />`

export default function Project() {
  return (
    <section id="projet" className="project">
      <div className="container grid">
        <div>
          <p className="eyebrow">Projet du sprint 02</p>
          <h2>Une landing page en React.</h2>
          <p>Composez une page responsive à partir de composants réutilisables : Header, Hero, FeatureCard, CTA et Footer.</p>
          <ul className="skills">
            {skills.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>
        <div className="editor">
          <div className="row"><span>APP.JSX</span><span aria-hidden="true">● ● ●</span></div>
          <pre><code><em>{'// Une page, des composants'}</em>{'\n' + code}</code></pre>
        </div>
      </div>
    </section>
  )
}
