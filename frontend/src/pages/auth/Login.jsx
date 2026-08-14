import HeaderAuth from "../../components/auth/HeaderAuth";
import Footer from "../../components/home/Footer";
import LoginForm from "../../components/auth/LoginForm";
export default function Login() {
  return (
    <>
      <>
        <HeaderAuth status={"Đăng Nhập"} />
        <LoginForm />
        <Footer />
      </>
    </>
  );
}
