import type { Metadata } from 'next';import { ProfilePanel } from '@/components/profile-panel';
export const metadata:Metadata={title:'Profil anggota'};
export default function ProfilePage(){return <main className="account-page shell"><section className="account-card account-card-wide"><span className="eyebrow">MEMBER ACCOUNT</span><h1>Profil anggota.</h1><p>Kelola identitas dan verifikasi nomor WhatsApp.</p><ProfilePanel/></section></main>}
