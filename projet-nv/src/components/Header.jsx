export default function Header() {
  return (
    <header className="container header">
      <a href="#" className="brand">
        <span className="logo">N.</span>
        <span><strong>NAJM / Sprint Hub</strong><small>Formation web · G1 &amp; G2</small></span>
      </a>
      <nav>
        <a href="#programme">Programme</a>
        <a href="#projet">Projet</a>
        <a href="#contact">Contact</a>
        <a href="#rejoindre" className="btn btn-dark">Rejoindre</a>
      </nav>
    </header>
  )
}
