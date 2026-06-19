/**
 * Validates registration form fields and returns an array of string messages 
 * completely compatible with Register.jsx's errors rendering framework.
 */
export const validateRegisterForm = (data) => {
  const { username, password, email, phonenumber, confirmPassword, profileImage } = data;
  const errorsMap = {};

  // 1. Core Field Presence Requirements
  if (!username) errorsMap.username = "Username is required";
  if (!password) errorsMap.password = "Password is required";
  
  // Either email or phone number must be present
  if (!email && !phonenumber) {
    errorsMap.emailOrPhone = "Either email or phone number is required";
  }

  // 2. Username Constraints
  if (username) {
    if (username.length < 3 || username.length > 30) {
      errorsMap.username = "Username must be between 3 and 30 characters";
    } else if (!/^(?=.*[a-zA-Z])[a-zA-Z0-9](?!.*[._-]{2})[a-zA-Z0-9._-]*[a-zA-Z0-9]$/.test(username)) {
      errorsMap.username = "Invalid username!";
    }
  }

  // 3. Email Format Checks
  if (email && !/^(?![.-])[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
    errorsMap.email = "Invalid email!";
  }

  // 4. Phone Number Format Checks
  if (phonenumber && !/^\+?[0-9]\d{1,14}$/.test(phonenumber)) {
    errorsMap.phonenumber = "Invalid phone number!";
  }

  // 5. Password Matching Check
  if (password && confirmPassword && password !== confirmPassword) {
    errorsMap.confirmPassword = "Passwords do not match";
  }

  // 6. Profile Image Extension Check (handles File object or raw name string safely)
  const filename = profileImage?.name || profileImage;
  if (filename && !/\.(jpg|jpeg|png|webp|gif)$/i.test(filename)) {
    errorsMap.profileImage = "Invalid file type. Only JPG, PNG, WEBP, and GIF are allowed!";
  }

  // 7. Password Complexity Rules
  if (password) {
    if (password.length < 8) {
      errorsMap.password = "Password must be at least 8 characters long";
    } else if (!/[a-z]/.test(password)) {
      errorsMap.password = "Password must contain at least one lowercase letter";
    } else if (!/[A-Z]/.test(password)) {
      errorsMap.password = "Password must contain at least one uppercase letter";
    } else if (!/[0-9]/.test(password)) {
      errorsMap.password = "Password must contain at least one number";
    } else if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      errorsMap.password = "Password must contain at least one special character";
    }
  }

  // Convert the object map values into a clean array of strings for your component template
  return Object.values(errorsMap);
};

// Add this at the bottom of your utility file

/**
 * Validates login form fields and returns an array of string messages.
 */
export const validateLoginForm = (data) => {
  const { username, password } = data;
  const errorsMap = {};

  if (!username) {
    errorsMap.username = 'Username is required';
  }

  if (!password) {
    errorsMap.password = 'Password is required';
  }

  return Object.values(errorsMap);
};