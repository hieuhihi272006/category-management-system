import HeaderSearch from "../../components/home/HeaderSearch";
import Banner from "../../components/home/Banner.jsx";
import Products from "../../components/home/Products.jsx";
import Statistic from "../../components/home/Statistic.jsx";
import Footer from "../../components/home/Footer.jsx";
export default function Home() {
  return (
    <>
      <HeaderSearch />
      <Banner />
      <Products />
      <Statistic />
      <Footer/>
    </>
  );
}
