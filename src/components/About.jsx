function About() {
  return (
    <section id="nosotros" className="about">
      <div className="about-content">
        <div className="about-text">
          <h2>Nuestra Historia</h2>
          <p>
            Fogón & Sabor nació en 2010 con una misión simple: llevar los
            sabores auténticos de la cocina latinoamericana a cada mesa. Fundado
            por la familia Herrera, nuestro restaurante es un espacio donde la
            tradición y el amor por la cocina se unen.
          </p>
          <p>
            Cada receta es un legado familiar, preparado con ingredientes
            frescos seleccionados a diario. Nos enorgullece ofrecer una
            experiencia gastronómica única en un ambiente cálido y acogedor.
          </p>
          <div className="about-stats">
            <div className="stat">
              <strong>14+</strong>
              <span>Años de experiencia</span>
            </div>
            <div className="stat">
              <strong>50+</strong>
              <span>Platillos únicos</span>
            </div>
            <div className="stat">
              <strong>10k+</strong>
              <span>Clientes felices</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
