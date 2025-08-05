import "bootstrap/dist/css/bootstrap.min.css";
import Titulo from "./components/Titulo";
import Formulario from "./components/Formulario";
import Noticia from "./components/Noticia";
import { useEffect, useState } from "react";

function App() {

  const [noticia, setNoticia] = useState({});

  useEffect(() => {
    obtenerNoticia();
  }, []);

  const obtenerNoticia = async () => {
    const respuesta = await fetch(
      "https://newsdata.io/api/1/news?apikey=pub_d0d757f4c5244283b03bc5ffeffdddec&country=ar&category=sports&language=es"
    );
    console.log(respuesta);
    if (respuesta.status === 200) {
      const datos = await respuesta.json();
      console.log(datos.results[0]);
      //guardar en el state noticia
      setNoticia(datos.results[0]);
    }
  };

  return (
    <>
      <Titulo></Titulo>
      <Formulario></Formulario>
      <Noticia obtenerNoticia={obtenerNoticia} noticia={noticia}></Noticia>
    </>
  );
}

export default App;
