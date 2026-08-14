import HeaderAuth from "../../components/auth/HeaderAuth.jsx";
import RegisterForm from "../../components/auth/RegisterForm.jsx";
import Footer from "../../components/home/Footer.jsx";
export default function Register() {
  return (
    <>
      <HeaderAuth status={"Đăng Ký"} />
      <RegisterForm />
      <Footer />
    </>
  );
}
