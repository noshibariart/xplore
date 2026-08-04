export function FieldApp() {
  return (
    <section className="subapp">
      <p className="subapp__eyebrow">Subapp</p>
      <h1 className="subapp__title">Field</h1>
      <p className="subapp__lead">
        Capturas y notas en movimiento. Pensada para uso offline como PWA
        cuando estés fuera de cobertura.
      </p>
      <div className="subapp__panel" style={{ ['--accent' as string]: '#d96b5f' }}>
        <span>Notas</span>
        <span>Fotos</span>
        <span>Sync</span>
      </div>
    </section>
  )
}
