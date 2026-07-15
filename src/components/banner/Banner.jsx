import "./Banner.css"
import logo from "../../assets/Image (1).png"
const Banner = () => {
  return (
    <section className="banner">
      <div className="banner-container" >
        <div className="banner-left">
            <p className="banner-subtitle">Branding | Image making </p>
            <h2 className="banner-title">My awesome portfolio</h2>
            <p className="banner-description">And I made it myself! Yes. In Figma with Anima</p>
        </div>
        <div className="banner-right">
            <img src={logo} alt="Logo" />
        </div>
      </div>
    </section>

  )
}

export default Banner