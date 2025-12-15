import React from 'react'
import { Link } from 'react-router-dom'

function Servicios() {
  return (
    <>
    <h1>Servicios</h1>
            <hr />
    <div style={{ width: '85%', margin: '0 auto' }}>
        <p>Los instrumentos musicales nacieron con la misma musica en tiempos remotos desde alli han ido perfeccionando la calidad y el sonido. actualmente tenemos fabricas y luthiers en todo el mundo trabajando en esta industria.</p>
        <Link to="/"><button>Volver al Inicio</button></Link>
    </div>
    </>
  )
}

export default Servicios