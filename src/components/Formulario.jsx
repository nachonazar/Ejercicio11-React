import React from 'react';
import { Form } from 'react-bootstrap';

const Formulario = ({setCategoria}) => {
    return (
        <div className='container mt-5'>
            <div className='d-flex gap-4 justify-content-center'>
                <p>Buscar por categoría:</p>
            <Form.Select onChange={(e) => setCategoria(e.target.value)} aria-label="Options" defaultValue="" style={{width: "50%",}}>
      <option value="" disabled>
              Options
            </option>
            <option value="sports">Deportes</option>
          <option value="entertainment">Entretenimiento</option>
          <option value="technology">Tecnología</option>
    </Form.Select>
            </div>
        </div>
    );
};

export default Formulario;