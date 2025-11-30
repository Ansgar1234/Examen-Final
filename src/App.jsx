
import { Link, Route, Routes } from 'react-router-dom'
import './App.css'
import Principal from './Principal'
import Perfil from './Perfil'
import Cursos from './Cursos'
import Acerca from './acerca'

function App() {
  
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <Link className="nav-link active" to="/">Principal</Link>               
              </li>
              <li className="nav-item">
                <a className="nav-link active" href="/cursos">Cursos</a>
              </li>
              <li className="nav-item">
                <a className="nav-link active" href="/perfil">Perfil</a>
              </li>
              <li className="nav-item">
                <a className="nav-link active" href='/acerca_de'>Acerca de</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path='/' element={<Principal></Principal>}></Route>
        <Route path='/cursos' element={<Cursos></Cursos>}></Route>
        <Route path='/perfil' element={<Perfil></Perfil>}></Route>
        <Route path='/acerca_de' element={<Acerca></Acerca>}></Route>
      </Routes>
      <div className="btn-toolbar" role="toolbar" aria-label="Toolbar with button groups">
        <div className="btn-group me-2" role="group" aria-label="First group">
          <Link to="/" className="btn btn-primary" >1</Link>
          <Link className="btn btn-primary" to="/cursos">2</Link>
          <Link className="btn btn-primary" to="/perfil">3</Link>
          <Link className="btn btn-primary" to="/acerca_de">4</Link>
        </div>
      </div>
  
    </>
  )
}

export default App
