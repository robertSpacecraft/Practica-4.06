import { Routes, Route, BrowserRouter } from 'react-router-dom';
import Navbar from './components/Navbar';
import EstadoConArray from './views/EstadoConArray';
import JugandoEuromillon from './views/JugandoEuromillon';


function PaginaInicio() {
  return (
    <div className='pagina-inicio'>
      <h1>Estado con array y Jugando al euromillón</h1>
      <p>Selecciona el ejercicio en el menú</p>
      <ul>
        <li><strong>Ejercicio 1 - Estados con Array: </strong>Genera números aleatorios y elimínalos</li>
        <li><strong>Ejercicio 2 - Juega al Euromillón: </strong>Comprueba combinaciones del juego Euromillón</li>
      </ul>
    </div>
  );
}

function App() {
  return (
    <div>
      <BrowserRouter>
      <Navbar />
      <div className='container'>
        <Routes>
          <Route path='/' element={<PaginaInicio/>} />
          <Route path='/estado-con-array' element={<EstadoConArray/>} />
          <Route path='/jugando-al-euromillon' element={<JugandoEuromillon/>} />
        </Routes>
        </div>
      </BrowserRouter>
    </div>

  )
}

export default App;
