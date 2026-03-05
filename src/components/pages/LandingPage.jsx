import NavBar from "../navBar/NavBar";
import SideBar from "../sideBar/SideBar";
import Footer from "../footer/footer";
import Products from "../products/Products";
import LandingPageStyle from './landingPage.module.css';



const LandingPage = () => {
    return (
        <>
        <div>
            <NavBar />
            </div>
            <div className={LandingPageStyle.sideBarProducts}>
                <SideBar />
                <Products />
            </div>
            <div className="">
                <Footer />
            </div>
        </>
    )
}

export default LandingPage;