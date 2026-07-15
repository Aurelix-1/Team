import Navbar from './components/navbar/Navbar'
import Banner from './components/banner/Banner'
import Products from './components/products/products'
import About from './components/about/About'
import Services from './components/services/services'
import Footer from './components/footer/Footer'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Banner/>
      <Products/>
      <About/>
      <Services/>
      <Footer/>
    </div>
  )
}

export default App