import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({ nombre: "", email: "", mensaje: "" });
  const [errores, setErrores] = useState({});
  const [enviado, setEnviado] = useState(false);

  const validar = () => {
    const nuevosErrores = {};
    if (!form.nombre.trim()) nuevosErrores.nombre = "El nombre es obligatorio";
    if (!form.email.trim()) {
      nuevosErrores.email = "El email es obligatorio";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nuevosErrores.email = "Ingresa un email válido";
    }
    if (!form.mensaje.trim())
      nuevosErrores.mensaje = "El mensaje es obligatorio";
    else if (form.mensaje.trim().length < 10)
      nuevosErrores.mensaje = "Mínimo 10 caracteres";
    return nuevosErrores;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errores[e.target.name]) {
      setErrores({ ...errores, [e.target.name]: "" });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nuevosErrores = validar();
    if (Object.keys(nuevosErrores).length > 0) {
      setErrores(nuevosErrores);
    } else {
      setEnviado(true);
      setForm({ nombre: "", email: "", mensaje: "" });
    }
  };

  return (
    <section id="contacto" className="contact">
      <h2>Contáctanos</h2>
      <p className="section-subtitle">¿Reservaciones o consultas? Escríbenos</p>
      {enviado ? (
        <div className="success-message">
          ✅ ¡Mensaje enviado! Nos pondremos en contacto pronto.
        </div>
      ) : (
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nombre *</label>
            <input
              type="text"
              name="nombre"
              value={form.nombre}
              onChange={handleChange}
              placeholder="Tu nombre completo"
              className={errores.nombre ? "input-error" : ""}
            />
            {errores.nombre && <span className="error">{errores.nombre}</span>}
          </div>
          <div className="form-group">
            <label>Email *</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="tu@email.com"
              className={errores.email ? "input-error" : ""}
            />
            {errores.email && <span className="error">{errores.email}</span>}
          </div>
          <div className="form-group">
            <label>Mensaje *</label>
            <textarea
              name="mensaje"
              value={form.mensaje}
              onChange={handleChange}
              placeholder="¿En qué podemos ayudarte?"
              rows={5}
              className={errores.mensaje ? "input-error" : ""}
            />
            {errores.mensaje && (
              <span className="error">{errores.mensaje}</span>
            )}
          </div>
          <button type="submit" className="btn-primary">
            Enviar Mensaje
          </button>
        </form>
      )}
    </section>
  );
}

export default Contact;
