import { describe, expect, it } from "vitest";
import {
  applySafeSettingsPatch,
  assertMutationAllowed,
  redactSecrets,
  SecurityViolation,
} from "../src/security.js";

describe("Lucky authentication protection", () => {
  it.each([
    "AdminAccount",
    "AdminPassword",
    "OldPassword",
    "OpenToken",
    "EnableOpenToken",
    "OpenTokenConfirmed",
  ])("rejects mutation of %s", (field) =>
    expect(() =>
      assertMutationAllowed("PUT", "/api/baseconfigure", {
        [field]: "changed",
      }),
    ).toThrow(SecurityViolation),
  );

  it("allows passwords belonging to non-Lucky business services", () => {
    expect(() =>
      assertMutationAllowed("PUT", "/api/webterminal/connections/key", {
        Password: "remote-host-password",
      }),
    ).not.toThrow();
  });

  it("allows 2FA management because only account, password, and OpenToken changes are prohibited", () => {
    expect(() =>
      assertMutationAllowed("PUT", "/api/2fa/setting", { Enable: true }),
    ).not.toThrow();
  });

  it("merges allowed settings without losing protected current fields", () => {
    const current = {
      AdminAccount: "admin",
      OpenToken: "secret",
      Theme: "light",
      Nested: { A: 1, B: 2 },
    };
    expect(
      applySafeSettingsPatch(current, { Theme: "dark", Nested: { A: 3 } }),
    ).toEqual({
      AdminAccount: "admin",
      OpenToken: "secret",
      Theme: "dark",
      Nested: { A: 3, B: 2 },
    });
  });

  it("redacts secrets in nested API responses", () => {
    expect(
      redactSecrets({ token: "a", nested: { Password: "b", value: 1 } }),
    ).toEqual({
      token: "[REDACTED]",
      nested: { Password: "[REDACTED]", value: 1 },
    });
  });
});
