import { useState } from 'react'
import './App.css'
import Celular1 from './assets/iphone.png'
import Celular2 from './assets/15.png'
import Celular3 from './assets/13.png'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <main>
      <header>
        <Swiper
        modules={[Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        loop={true}
        className="mySwiper"
        >
        <SwiperSlide>
        <img src={Slider1} alt="Slide1" />
        </SwiperSlide> 
        <SwiperSlide>
          <img src={Slider2} alt="Slide2" />
          </SwiperSlide>  
          <SwiperSlide> 
            <img src={Slider1} alt="Slide3" />
            </SwiperSlide>  
            <SwiperSlide> 
            <img src={Slider2} alt="Slide3" />
            </SwiperSlide>
            
          </Swiper> 
            </header>
      <section className="produtos">

      {/* *Produto 1 * */}
      <div className="card">
        <img src={Celular1} alt=""className="img-card" />
        <h2 className='titulo-card'>Iphone 16 Pro Max </h2>
        <p className='desc'>A excelência deste Apple iPhone 16 Pro Max é completada por uma câmera de 48 megapixels que permite tirar fotos fantásticas com uma resolução de 8000x6000 </p>
        <p className='preco'>R$11.699,10</p>
        <div className="avaliacao"> ★ ★ ★ ★ ★ </div>
        <div className="off">- 10%</div>
      </div>
      {/* *Produto 2 * */}
      <div className="card">
        <img src={Celular2} alt=""className="img-card" />
        <h2 className='titulo-card'>Iphone 14 Pro Max</h2>
        <p className='desc'>O iPhone 14 Pro Max possui tela OLED de 6,7" com ProMotion, chip A16 Bionic, câmeras tripla de 48 MP (principal), 12 MP (ultra-wide) e 12 MP (teleobjetiva), além de um sensor LiDAR. A bateria dura até 29h de uso, e o dispositivo suporta 5G, MagSafe e até 1 TB de armazenamento.</p>
        <p className='preco'>R$9.599,00</p>
        <div className="avaliacao"> ★ ★ ★ ★ ★ </div>
        <div className="off">- 10%</div>
      </div>
      {/* *Produto 3 * */}
      <div className="card">
        <img src={Celular3} alt=""className="img-card" />
        <h2 className='titulo-card'>Iphone 13 Pro Max</h2>
        <p className='desc'>O iPhone 13 Pro Max tem tela OLED de 6,7", chip A15 Bionic, câmeras tripla de 12 MP e bateria com até 28h de uso. Oferece 5G, MagSafe e até 1 TB de armazenamento.</p>
        <p className='preco'> R$3.557,00</p>
        <div className="avaliacao"> ★ ★ ★ ★ ★ </div>
        <div className="off">- 10%</div>
      </div>

      </section>
      <section className="destaque">

        <iframe src="https://www.youtube.com/embed/p7cDN1ofIw0?autoplay=1&mute=1&controls=0&loop=1&playlist=p7cDN1ofIw0&modestbranding=1&showinfo=0&quot" frameborder="0"></iframe>

        </section>
      
      <footer>

        <img src="" alt="logo-footer" />

        <div className="social-icons">
          <div className="icon">
            <img src="" alt="" id="youtube" /></div>
          <div className="icon">
            <img src="" alt="" id="instagram" /></div>
          <div className="icon">
            <img src="" alt=""id="discord" /></div>
          <div className="icon">
            <img src="" alt="" id="whatsapp" /></div>
        </div>
      
      </footer>
     </main>
    </>
  )
}

export default App
