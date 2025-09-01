import "../css/navbar.css"
import logoAssets from "../assets/logo1.png"
import CartWidget from "./cartwidget"

const NavBar = () => {
    return (
        <nav className="nav-container">
            <a href="">
                <img className="logo"
                    alt="logo" 
                    src={logoAssets}
                />
            </a>
            <a href="">Combinados</a>
            <a href="">Sushi</a>
            <a href="">Linea Veggie</a>
            <a href="">Postres y Bebidas</a>
            <CartWidget />
        </nav>
    )
}

export default NavBar