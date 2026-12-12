import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const required = [
  "app/api/nexora/[...path]/route.ts",
  "app/register/page.tsx",
  "app/login/page.tsx",
  "app/profile/page.tsx",
  "components/account-forms.tsx",
  "components/account-access-pending.tsx",
  "components/registration-pending.tsx",
  "components/profile-panel.tsx",
  "components/social-community.tsx",
];
for (const file of required) {
  if (!existsSync(join(process.cwd(), file))) throw new Error(`Missing ${file}`);
}

const read = (file) => readFileSync(join(process.cwd(), file), "utf8");
const bff = read(required[0]);
const forms = read("components/account-forms.tsx");
const loginPage = read("app/login/page.tsx");
const registerPage = read("app/register/page.tsx");

for (const item of [
  "NEXORA_CLOUD_URL",
  "NEXORA_LIBRARY_INTEGRATION_KEY",
  "httpOnly",
  "originAllowed",
  "arifi_library_session",
  "sessionToken",
  "safePayload",
  "NEXORA_PUBLIC_REGISTRATION_ENABLED",
]) {
  if (!bff.includes(item)) throw new Error(`Missing BFF security contract: ${item}`);
}

for (const item of [
  "register-progress",
  "register-step-panel",
  "passwordRules",
  "confirmPassword",
  "avatarDataUrl",
  "whatsapp: form.whatsapp.startsWith",
  "replace(/[^0-9]/g",
  "Masuk ke Library",
]) {
  if (!forms.includes(item)) throw new Error(`Missing member form behavior: ${item}`);
}

if (!loginPage.includes('dynamic = "force-dynamic"')) {
  throw new Error("Login page must evaluate backend configuration at request time.");
}
if (!registerPage.includes('dynamic = "force-dynamic"')) {
  throw new Error("Registration page must evaluate backend configuration at request time.");
}
if (!registerPage.includes("<RegisterForm/>")) {
  throw new Error("Registration page must render the member form.");
}
if (registerPage.includes("NEXORA_PUBLIC_REGISTRATION_ENABLED")) {
  throw new Error("Registration page must not hide the form behind a server feature flag.");
}
for (const item of ["Nama lengkap", "Tanggal lahir", "Nomor WhatsApp", "Password", "Konfirmasi password"]) {
  if (!forms.includes(item)) throw new Error("Missing visible registration field: " + item);
}

console.log("PASS: member login/signup UI, two-step validation, E.164 phone formatting, and Nexora BFF safeguards.");
console.log("NOTE: This checks source contracts; it does not simulate the remote Nexora API or WhatsApp OTP delivery.");
