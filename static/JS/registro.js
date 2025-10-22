document.addEventListener("DOMContentLoaded", () => {
  const togglePassword = document.getElementById("togglePassword");
  const toggleConfirmPassword = document.getElementById("toggleConfirmPassword");
  const passwordField = document.getElementById("password");
  const confirmPasswordField = document.getElementById("confirmPassword");

  togglePassword.addEventListener("click", () => {
    const isPassword = passwordField.type === "password";
    passwordField.type = isPassword ? "text" : "password";
    togglePassword.textContent = isPassword ? "🙈" : "👁";
  });

  toggleConfirmPassword.addEventListener("click", () => {
    const isPassword = confirmPasswordField.type === "password";
    confirmPasswordField.type = isPassword ? "text" : "password";
    toggleConfirmPassword.textContent = isPassword ? "🙈" : "👁";
  });
});
