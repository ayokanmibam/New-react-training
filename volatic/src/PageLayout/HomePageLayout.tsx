import { Outlet } from "react-router-dom";
import { Header } from "../components/block/Header";
import { Footer } from "../components/block/Footer";




export const HomePageLayout = () =>{
    return(
        <div>
        <Header />
        <Outlet />
        <Footer />
        </div>
    )
}

