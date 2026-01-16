export function isValidEmail(email: string): boolean {
  email = email.trim();
  const parts = email.split("@");
  const [before, after] = parts;

  if (email.includes(" ")) {
    return false;
  }

  if (parts.length !== 2) {
    return false;
  }

  if (!before || !after) {
    return false;
  }

  if (!after.includes(".") || after.endsWith(".")) {
    return false;
  }

  return true;
}
