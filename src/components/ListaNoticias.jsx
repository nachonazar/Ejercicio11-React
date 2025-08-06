import React from 'react';
import Noticia from "./Noticia";

const ListaNoticias = ({noticias}) => {
    return (
         <div className='row mt-4'>
            {
                noticias.map((item, indice)=>(
                    <div className="col-md-4 mb-4">
                        <Noticia key={indice} noticia={item}></Noticia>
                    </div>
                ))}
        </div>
    );
};

export default ListaNoticias;