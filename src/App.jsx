import "bootstrap/dist/css/bootstrap.min.css";
import Titulo from "./components/Titulo";
import Formulario from "./components/Formulario";
import { useEffect, useState } from "react";
import ListaNoticias from "./components/ListaNoticias";
import { Spinner } from "react-bootstrap";

function App() {
  const [categoria, setCategoria] = useState("sports");
  const [paises, setPaises] = useState("ar")
  const [mostrarSpinner, setmostrarSpinner] = useState(true);
  const [noticia, setNoticia] = useState([]);

  useEffect(() => {
    obtenerNoticia();
  }, [categoria, paises]);

  const obtenerNoticia = async () => {
    setmostrarSpinner(true);
    try {
      const respuesta = await fetch(
        `https://newsdata.io/api/1/news?apikey=pub_d0d757f4c5244283b03bc5ffeffdddec&country=${paises}&category=${categoria}&language=es`
      );
      console.log(respuesta);
      if (respuesta.status === 200) {
        const datos = await respuesta.json();
        //guardar en el state noticia
        setNoticia(datos.results || []);
        //actualizar el spinner
        setmostrarSpinner(false);
      }
    } catch (error) {
      console.error();
    }
  };

  return (
    <>
      <Titulo></Titulo>
      <Formulario setCategoria={setCategoria} setPaises={setPaises}></Formulario>
      {mostrarSpinner ? (
        <div className="text-center mt-4">
          <Spinner animation="grow" variant="info" />
        </div>
      ) : (
        <ListaNoticias noticias={noticia} />
      )}
    </>
  );
}

export default App;
