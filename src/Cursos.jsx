import F15 from '../public/F15.jpg'
import F10 from '../public/F10.jpg'
import imagen from '../public/img1.jpg'
function Cursos() {
  
  return (
    <>    
          <div id="carouselExampleIndicators" className="carousel slide">
            <div className="carousel-indicators">
                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="3" aria-label="Slide 4"></button>
                  <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="4" aria-label="Slide 5"></button>
                                  <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="5" aria-label="Slide 6"></button>

              </div>
            <div className="carousel-inner">
                <div className="carousel-item active">
                    <img src="https://plus.unsplash.com/premium_photo-1668024966086-bd66ba04262f?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGFpc2FqZXN8ZW58MHx8MHx8fDA%3D" className="d-block w-100" alt="..." />
                  </div>
                <div className="carousel-item">
                <img src={F10} className="d-block w-100" alt="..."/>
                </div>
                <div className="carousel-item">
                <img src="../public/F15.jpg" className="d-block w-100" alt="..."/>
                  </div>
                  
                  <div className="carousel-item">
                    <img src="../public/img1.jpg" className="d-block w-100" alt="..."/>
                  </div>
                
                  <div className="carousel-item">
                    <img src="../public/F15.jpg" className="d-block w-100" alt="..."/>
                  </div>
                  <div className="carousel-item">
                    <img src="../public/F15.jpg" className="d-block w-100" alt="..."/>
                </div>
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
            </button>
            </div>
    </>
  )
}

export default Cursos