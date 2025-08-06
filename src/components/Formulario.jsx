import React from 'react';
import { Form } from 'react-bootstrap';

const Formulario = ({setCategoria, setPaises}) => {
    return (
        <div className='container mt-5'>
            <div className='d-flex gap-4 justify-content-center'>
                <p>Buscar por categoría:</p>
            <Form.Select onChange={(e) => setCategoria(e.target.value)} aria-label="Options" defaultValue="" style={{width: "25%",}}>
      <option value="" disabled>
              Options
            </option>
            <option value="sports">Deportes</option>
          <option value="entertainment">Entretenimiento</option>
          <option value="technology">Tecnología</option>
    </Form.Select>
    <p>Buscar por País:</p>
    <Form.Select onChange={(e) => setPaises(e.target.value)} aria-label="Seleccione un país" defaultValue="" style={{width: "25%",}}>
      <option value="" disabled>
              Seleccione un país
            </option>
            <option value="ar">Argentina</option>
          <option value="us">Estados Unidos</option>
          <option value="mx">Mexíco</option>
          <option value="es">España</option>
    </Form.Select>
            </div>
        </div>
    );
};

export default Formulario;