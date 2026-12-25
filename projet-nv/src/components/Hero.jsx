const stats = [
  { value: 7, label: 'sprints' },
  { value: 5, label: 'jours / sprint' },
  { value: 2, label: 'groupes' },
]

export default function Hero() {
  return (
    <section className="container hero">
      <div>
        <p className="eyebrow">Formation web · 2026–2027</p>
        <h1>Une semaine.<br />Un sprint. Un projet.</h1>
        <p className="lead">Apprenez en construisant. Chaque semaine, un nouveau défi pour passer du JavaScript à une application React complète.</p>
        <div className="actions">
          <a href="#programme" className="btn btn-dark">Découvrir le programme</a>
          <a href="#projet" className="btn btn-light">Voir le projet React</a>
        </div>
        <p className="next">Prochain sprint : React Fundamentals · 21 décembre 2026</p>
      </div>
      <aside className="stats">
        <div className="row"><span>LE PROGRAMME EN CHIFFRES</span><span className="pill">G1 &amp; G2</span></div>
        <ul>
          {stats.map((s) => (
            <li key={s.label}><b>{s.value}</b>{s.label}</li>
          ))}
        </ul>
        <div className="row foot"><span>Projet du sprint 02</span><strong>Landing page React</strong></div>
      </aside>
    </section>
  )
}
