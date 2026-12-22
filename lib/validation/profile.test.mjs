import test, { beforeEach } from "node:test";
import assert from "node:assert/strict";
import { password } from "../../services/auth-fixture.mjs";

const { signIn, currentUser, saveProfile } = await import("../../services/authService.ts");
const profile = { name: " Ana Pérez ", phone: "351 555-0101", address: " Colón 123 " };

beforeEach(async () => {
  assert.equal((await signIn("cliente", password)).ok, true);
});

for (const field of ["name", "phone", "address", "email"]) {
  test(`invalid ${field} cannot overwrite a profile`, async () => {
    const original = structuredClone(await currentUser());
    for (const value of field === "email" ? ["invalid"] : [undefined, "   "]) {
      const result = await saveProfile({ ...profile, [field]: value }, "cliente");
      assert.equal(result.ok, false);
      assert.deepEqual(await currentUser(), original);
    }
  });
}

for (const email of ["ana@example.org", undefined, "   "]) {
  test(`save maps and normalizes profile with ${email === undefined ? "omitted" : email.trim() ? "valid" : "blank"} email`, async () => {
    const input = { ...profile, role: "admin", id: "admin" };
    if (email !== undefined) input.email = email;
    const result = await saveProfile(input, "cliente");
    const user = {
      id: "cliente", role: "customer", name: "Ana Pérez", phone: "3515550101",
      address: "Colón 123", email: email?.trim() || undefined,
    };
    assert.deepEqual(result, { ok: true, user });
    assert.deepEqual(await currentUser(), user);
  });
}

test("an old profile form cannot update a different signed-in account", async () => {
  await signIn("admin", process.env.MOCK_ADMIN_PASSWORD);
  const original = structuredClone(await currentUser());
  assert.equal((await saveProfile(profile, "cliente")).ok, false);
  assert.deepEqual(await currentUser(), original);
});
