import type { Metadata } from 'next';import { RegisterForm } from '@/components/account-forms';
export const metadata:Metadata={title:'Daftar akun'};
export default function RegisterPage(){return <main className="account-page shell"><section className="account-card"><span className="eyebrow">ARIFI RAZZAQ LIBRARY · MEMBER</span><h1>Buat akun.</h1><p>Daftarkan identitas untuk ikut berkontribusi, memposting, berkomentar, dan berinteraksi di komunitas.</p><RegisterForm/></section></main>}
