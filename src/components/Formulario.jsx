import React from 'react';
import { Form } from 'react-bootstrap';

const Formulario = () => {
    return (
        <div className='container mt-5'>
            <div className='d-flex gap-4 justify-content-center'>
                <p>Buscar por categoría:</p>
            <Form.Select aria-label="Default select example" style={{width: "50%",}}>
      <option>Options</option>
      <option value="1">One</option>
      <option value="2">Two</option>
      <option value="3">Three</option>
    </Form.Select>
            </div>
        </div>
    );
};

export default Formulario;