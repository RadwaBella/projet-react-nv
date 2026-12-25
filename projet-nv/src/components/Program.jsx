import FeatureCard from './FeatureCard.jsx'

const features = [
  { number: '01', icon: '▯', title: 'Apprendre', text: 'Des bases JavaScript jusqu’à React et Express, chaque concept est introduit avec un exemple concret.' },
  { number: '02', icon: '‹›', title: 'Pratiquer', text: 'Un mini-projet par semaine pour manipuler l’environnement, écrire du code et résoudre de vrais problèmes.' },
  { number: '03', icon: '✓', title: 'Livrer', text: 'Tests, README, commits réguliers : vous apprenez à présenter et partager un travail professionnel.' },
]

export default function Program() {
  return (
    <section id="programme" className="container section">
      <p className="eyebrow lime">Le programme</p>
      <h2>Apprendre, pratiquer, livrer.</h2>
      <p className="lead">Trois temps forts, un même objectif : rendre chaque étudiant autonome.</p>
      <div className="cards">
        {features.map((f) => <FeatureCard key={f.number} {...f} />)}
      </div>
    </section>
  )
}
