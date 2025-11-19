import '../assets/css/main.css';
import logo from '../assets/logo.png';
import { Link } from "react-router-dom";


const Navbar = () => {
    return (
        <section id="navbar">
            <div className="nav-groups">
                <a href="#" className="nav-links">What do we offer?</a>
                <a href="#" className="nav-links">Pricing</a>
                <a href="#" className="nav-links">Software</a>
            </div>

            <div className="nav-groups"><a href="#"><img src={logo} alt="LOGO" /></a></div>

            <div className="nav-groups">
                <a href="#" className="nav-links">Our Team</a>
                <a href="#" className="nav-links">Contact</a>
                <Link to="/login" className="nav-links">Log In</Link>
            </div>
        </section>
    )
}
export default Navbar