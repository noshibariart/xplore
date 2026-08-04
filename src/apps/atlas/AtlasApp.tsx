export function AtlasApp() {
  return (
    <section className="subapp">
      <p className="subapp__eyebrow">Subapp</p>
      <h1 className="subapp__title">Atlas</h1>
      <p className="subapp__lead">
        Aquí irá el mapa de exploración. Esta ruta ya está montada y lista
        para crecer como app independiente.
      </p>
      <div className="subapp__panel" style={{ ['--accent' as string]: '#e8a54b' }}>
        <span>Capas</span>
        <span>Rutas</span>
        <span>Marcas</span>
      </div>
    </section>
  )
}
