import type { Metadata } from 'next';import { LoginForm } from '@/components/account-forms';
export const metadata:Metadata={title:'Masuk akun'};
export default function LoginPage(){return <main className="account-page shell"><section className="account-card"><span className="eyebrow">MEMBER ACCESS</span><h1>Selamat datang kembali.</h1><p>Masuk menggunakan username dan password akun Library.</p><LoginForm/></section></main>}
