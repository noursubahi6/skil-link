import Header from "../components/shared/Header";
import Footer from "../components/shared/Footer";
import { Outlet } from "react-router-dom";
function MainLayout() {
  return (
    <>
      <Header />
      <main>

        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default MainLayout;