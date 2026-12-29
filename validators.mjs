export function isPasswordValid(password) {
  const length = password.trim().length;
    return length >= 8 && length <=20 ;
}

export function isAgeValid(age) {
  return age >= 18 && age <= 65;
}