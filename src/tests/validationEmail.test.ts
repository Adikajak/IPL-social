import { isValidEmail } from "../validationEmail";

describe("EmailValidation", () => {
  test("Valid email: ", () => {
    expect(isValidEmail("test@example.com")).toBe(true);
  });

  test("Email sans @", () => {
    expect(isValidEmail("testexample.com")).toBe(false);
  });

  test('Email sans "." apres @', () => {
    expect(isValidEmail("test@examplecom")).toBe(false);
  });

  test('Email qui fini avec "."', () => {
    expect(isValidEmail("test@example.")).toBe(false);
  });

  test("Email avec espace", () => {
    expect(isValidEmail("test@ex ample.com")).toBe(false);
  });

  test("Email sans texte avant @", () => {
    expect(isValidEmail("@example.com")).toBe(false);
  });

  test("Email sans texte apres @", () => {
    expect(isValidEmail("test@")).toBe(false);
  });
});
