import { describe, expect, test } from "vitest";
import { assertValidPassword, validatePassword } from "./validatePassword";

describe("validatePassword", () => {
  test("returns an empty array for a valid password", () => {
    // TODO: use the password "Secret123"
    const errors = validatePassword("Secret123");
    expect(errors).toEqual([]);
  });

  test("reports a password that is too short", () => {
    const errors = validatePassword("Ab1");

    expect(errors).toEqual(["Password must have at least 8 characters"]);
  });

  test("accepts a password with exactly 8 characters", () => {
    // TODO: boundary case, use the password "Abcdef12"
    const errors = validatePassword("Abcdef12");
    expect(errors).toEqual([]);
  });

  test("reports a password without a digit", () => {
    // TODO
    const errors = validatePassword("AbcdefghiJk");
    expect(errors).toEqual(["Password must contain a digit"]);
  });

  test("reports a password without an uppercase letter", () => {
    // TODO
    const errors = validatePassword("abcdefg1234");
    expect(errors).toEqual(["Password must contain an uppercase letter"]);
  });

  test("reports a password with a space", () => {
    // TODO
    const errors = validatePassword("js Jk123 45676787");
    expect(errors).toEqual(["Password must not contain spaces"]);
  });

  test("returns all errors at once for a password that breaks every rule", () => {
    // TODO: use the password "a b"
    const errors = validatePassword("a b");
    expect(errors).toEqual([
      "Password must have at least 8 characters",
      "Password must contain a digit",
      "Password must contain an uppercase letter",
      "Password must not contain spaces",
    ]);
  });
});

describe("assertValidPassword", () => {
  test("does not throw for a valid password", () => {
    // TODO

    expect(() => assertValidPassword("Agdsjdfj234")).not.toThrow();
  });

  test("throws an error that lists the broken rules", () => {
    // TODO
    expect(() => assertValidPassword("ag ds")).toThrow(
      "Password must have at least 8",
    );
  });
});
