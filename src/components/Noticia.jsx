import React from 'react';
import { Card, Button } from 'react-bootstrap';

const Noticia = ({obtenerNoticia, noticia}) => {
    return (
        <div className='mx-5 mt-5'>
            <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={noticia.image_url} />
      <Card.Body>
        <Card.Title>{noticia.title}</Card.Title>
        <Card.Text>{noticia.description}</Card.Text>
        <Card.Footer>
        <Button variant="primary" onClick={obtenerNoticia}>ver noticias completas</Button>
        </Card.Footer>
      </Card.Body>
    </Card>
        </div>
    );
};

export default Noticia;