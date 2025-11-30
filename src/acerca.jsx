import Targeta from "./Targeta"

function Acerca() {
  
  return (
    <>
          <div>
              <h1>
                  Hola desde Acerca de
              </h1>
          </div>
          <div className="contenedor1">
              <Targeta ruta="../public/F10.jpg" titulo="Targeta de Prueba" contenido="ojala haya contenido" id_targeta="1"></Targeta>
              <Targeta ruta="../public/F10.jpg" titulo="Targeta de Prueba" contenido="ojala haya contenido" id_targeta="2"></Targeta>
              <Targeta ruta="../public/F10.jpg" titulo="Targeta de Prueba" contenido="ojala haya contenido" id_targeta="3"></Targeta>
              <Targeta ruta="../public/F10.jpg" titulo="Targeta de Prueba" contenido="ojala haya contenido" id_targeta="4"></Targeta>
              <Targeta ruta="../public/F15.jpg" titulo="Targeta Final" contenido="si tuviera contenido estaría aquí" id_targeta="5"></Targeta>

          </div>
          
    </>
  )
}

export default Acerca