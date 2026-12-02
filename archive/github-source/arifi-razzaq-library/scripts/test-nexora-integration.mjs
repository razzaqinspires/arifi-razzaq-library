import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const required=['app/api/nexora/[...path]/route.ts','app/register/page.tsx','app/login/page.tsx','app/profile/page.tsx','components/account-forms.tsx','components/profile-panel.tsx','components/social-community.tsx'];
for(const file of required) if(!existsSync(join(process.cwd(),file))) throw new Error(`Missing ${file}`);
const bff=readFileSync(join(process.cwd(),required[0]),'utf8');
for(const item of ['NEXORA_CLOUD_URL','NEXORA_LIBRARY_INTEGRATION_KEY','httpOnly','originAllowed','arifi_library_session','sessionToken','safePayload']) if(!bff.includes(item)) throw new Error(`Missing BFF security contract: ${item}`);
console.log('PASS: Library signup/login/profile/community pages and secure Nexora BFF contract are present.');
console.log('NOTE: This is a source-contract test, not a live Nexora or WhatsApp integration test.');
