export function getPasswordRules(password: string) {
  return {
    validLength: password.length >= 8 && password.length <= 64,
    hasLetter: /[A-Za-z]/.test(password),
    hasNumber: /\d/.test(password),
    hasSpecial: /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?~`]/.test(password),
  };
}

export function isValidPassword(password: string) {
  return Object.values(getPasswordRules(password)).every(Boolean);
}
