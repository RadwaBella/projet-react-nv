export default function FeatureCard({ number, icon, title, text }) {
  return (
    <article className="card">
      <div className="row">
        <span className="num">{number}</span>
        <span className="icon" aria-hidden="true">{icon}</span>
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  )
}
