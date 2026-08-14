export default function validateRegister(form) {
  const errors = {};

  if (!form.name.trim()) {
    errors.name = "Tên không được để trống";
  }

  if (!form.email.includes("@")) {
    errors.email = "Email không hợp lệ";
  }

  if (!/^\d{10}$/.test(form.phone)) {
    errors.phone = "Số điện thoại không hợp lệ";
  }

  if (form.password.length < 6) {
    errors.password = "Mật khẩu phải từ 6 ký tự";
  }

  if (form.password !== form.rePassword) {
    errors.rePassword = "Mật khẩu xác nhận không khớp";
  }

  return errors;
}