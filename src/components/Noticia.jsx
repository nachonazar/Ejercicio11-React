import React from 'react';
import { Card, Button } from 'react-bootstrap';

const Noticia = ({noticia}) => {
    return (
        <div className='mx-5 mt-5'>
            <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={noticia.image_url} />
      <Card.Body>
        <p><strong>{noticia.source_name}</strong></p>
        <Card.Title>{noticia.title}</Card.Title>
        <Card.Text>{noticia.description}</Card.Text>
        <Card.Footer>
        <Button variant="primary" href={noticia.link}>ver noticias completas</Button>
        </Card.Footer>
      </Card.Body>
    </Card>
        </div>
    );
};

export default Noticia;