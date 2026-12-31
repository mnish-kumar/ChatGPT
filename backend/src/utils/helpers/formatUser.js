function formateUserData(user) {
    return {
        id: user._id,
        fullname: user.fullname,
        email: user.email,
        username: user.username,
        role: user.role,
        isEmailVerified: user.isEmailVerified,
        isActive: user.isActive,
        plan: {
          type: user.plan.type,
          expiry: user.plan.expiry,
        },
        twoFactorEnabled: user.twoFactorAuth.enabled,
        emailOtpEnabled: user.loginSecurity.emailOtpEnabled,
    }
}

module.exports = formateUserData;