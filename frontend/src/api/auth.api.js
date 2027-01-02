import api from "../api/axios";

//1. Register
export async function register({ fullname, username, email, password }) {
  try {
    const response = await api.post("/api/auth/register", {
      fullname: {
        firstname: fullname.firstname,
        lastname: fullname.lastname,
      },
      username,
      email,
      password,
    });
    
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Registration failed" };
  }
}

//2. Login
export async function login({ username, email, password }) {
  try {
    const response = await api.post("/api/v1/auth/login", {
      username,
      email,
      password,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Login failed" };
  }
}

//3. Verify email OTP during login
export async function verifyLoginOtp({ email, otp }) {
  try {
    const response = await api.post("/api/v1/auth/verify-login-otp", {
      email,
      otp,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "OTP verification failed" };
  }
}

//4. Get the username from the DB
export async function getUsernameFromDB({ email }) {
  try {
    const response = await api.post("/api/v1/auth/check-username/", { email });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Failed to retrieve username" };
  }
}

//5. Logout
export async function logout() {
  try {
    await api.post("/api/v1/auth/logout");
  } catch (error) {
    throw error.response?.data || { message: "Logout failed" };
  }
}

//6. Check Authentication
export async function getMe() {
  try {
    const response = await api.get("/api/v1/auth/get-me");
    return response.data.data;
  } catch (error) {
    throw error.response?.data || { message: "Failed to fetch user data" };
  }
}

//7. Request Password Reset
export async function requestPasswordReset({ email }) {
  try {
    const response = await api.post("/api/v1/auth/request-password-reset", { email });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Failed to send reset email" };
  }
}

//8. Verify Reset Token
export async function verifyResetToken({ token, id }) {
  try {
    const response = await api.post("/api/v1/auth/verify-reset-token", { token, id });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Invalid or expired token" };
  }
}

//9. Reset Password 
export async function resetPassword({
  token,
  id,
  newPassword,
  confirmPassword,
}) {
  try {
    const response = await api.post("/api/v1/auth/reset-password", {
      token,
      id,
      newPassword,
      confirmPassword,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Failed to reset password" };
  }
}

//10. Send Verification Email 
export async function sendVerificationEmail({ email }) {
  try {
    const response = await api.post("/api/v1/auth/send-verification-email", { email });
    return response.data;
  } catch (error) {
    throw (
      error.response?.data || { message: "Failed to send verification email" }
    );
  }
}

//11. Resend Verification Email
export async function resendVerificationEmail({ email }) {
  try {
    const response = await api.post("/api/v1/auth/resend-verification-email", {
      email,
    });
    return response.data;
  } catch (error) {
    throw (
      error.response?.data || { message: "Failed to resend verification email" }
    );
  }
}

//12. Google Login
export function googleLogin() {
  window.location.href = `${import.meta.env.VITE_BASE_URL}/api/v1/auth/google`;
}

//13. 2FA Setup
export async function setup2FA() {
  try {
    const response = await api.post("/api/v1/auth/2fa/setup");
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Failed to setup 2FA" };
  }
}

//14. 2FA Enable
export async function enable2FA({ otp }) {
  try {
    const response = await api.post("/api/v1/auth/2fa/enable", { otp });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Failed to enable 2FA" };
  }
}

//15. 2FA Verify
export async function verify2FA({ otp, tempToken }) {
  try {
    const response = await api.post("/api/v1/auth/2fa/verify", { otp, tempToken });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Invalid OTP" };
  }
}

//16. 2FA Disable
export async function disable2FA({ otp }) {
  try {
    const response = await api.post("/api/v1/auth/2fa/disable", { otp });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Failed to disable 2FA" };
  }
}
