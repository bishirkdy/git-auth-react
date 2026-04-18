export function validateInput(data, setErrors) {
  const newErrors = {};

  if (!data.name) newErrors.name = "Full name is required";
  if(data.name.length < 2){
    newErrors.name = "Name must be 2 character"
  }
  if (!data.username) newErrors.username = "Username is required";
  // if (!data.profile) newErrors.profile = "Profile is required";
  if (!data.mail) newErrors.mail = "Email is required";
  if (!data.password) newErrors.password = "Password is required";
  if (!data["password-confirm"])
    newErrors.confirm = "Confirm password is required";
  if(data.username.length < 3 || data.username.length > 20){
    newErrors.username = "Username must be between 3 and 20 character"
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (data.mail && !emailRegex.test(data.mail)) {
    newErrors.mail = "Invalid email format";
  }

  const passwordRegex = /^(?=.*[!@#$%^&*]).{8,}$/;
  if (data.password && !passwordRegex.test(data.password)) {
    newErrors.password = "Weak password";
  }

  if (data.password !== data["password-confirm"]) {
    newErrors.confirm = "Passwords do not match";
  }

  if (Object.keys(newErrors).length > 0) {
    setErrors(newErrors);
    return false;
  }

  return true;
}
