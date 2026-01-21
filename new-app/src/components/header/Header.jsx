
import logo from "../../images/logo.svg";
import cartIcon from "../../images/icon-cart.svg";
import avatar from "../../images/image-avatar.png";


let Header = () => {
    return (
        <>
            <nav style={{display: "flex", justifyContent: "space-between", width: "80%", margin: "20px auto"}}>
                <a>
                    <img src={logo} alt="logo" />
                </a>

                <ul style={{display: "flex", gap: "20px", listStyleType: "none"}}>
                    <li>Collections</li>
                    <li>Men</li>
                    <li>Women</li>
                    <li>About us</li>
                    <li>Contact</li>
                </ul>
                <div>
                    <img src={cartIcon} alt="cart" />
                    <img src={avatar} style={{height: "30px"}} alt="avatar" />
                </div>
            </nav>
        </>
    )
}

export default Header;
