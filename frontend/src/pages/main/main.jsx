import { Outlet } from "react-router-dom";

import Header from "../../components/header/header";
import Footer from "../../components/footer/footer";

export default function Main() {
    return (
        <main>
            <Header />
            <Outlet />
            <Footer />
        </main>
    )
}