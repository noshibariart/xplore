export function StudioApp() {
  return (
    <section className="subapp">
      <p className="subapp__eyebrow">Subapp</p>
      <h1 className="subapp__title">Studio</h1>
      <p className="subapp__lead">
        Lienzo de composición. Usa esta subapp para herramientas creativas
        sin mezclar estado con el resto del hub.
      </p>
      <div className="subapp__panel" style={{ ['--accent' as string]: '#7ec8c3' }}>
        <span>Bocetos</span>
        <span>Secuencias</span>
        <span>Export</span>
      </div>
    </section>
  )
}
