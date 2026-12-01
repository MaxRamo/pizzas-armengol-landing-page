'use client'

import { FormEvent, useEffect, useMemo, useState } from 'react'
import { ArrowRight, Check, Flame, Gift, LockKeyhole, MessageCircle, QrCode, Star } from 'lucide-react'

export type ClubMember = { name: string; whatsapp: string; consent: boolean; points: number }
const STORAGE_KEY = 'armengol-club-member'
const whatsappNumber = '542645401225'

export const rewards = [
  { points: 50, title: 'Beneficio especial', icon: LockKeyhole },
  { points: 100, title: 'Recompensa en tu próxima compra', icon: Star },
  { points: 200, title: 'Beneficio exclusivo Club Armengol', icon: Gift },
]

export function getMember(): ClubMember | null {
  if (typeof window === 'undefined') return null
  const raw = window.localStorage.getItem(STORAGE_KEY)
  return raw ? JSON.parse(raw) : null
}

export function saveMember(member: ClubMember) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(member))
}

export function WhatsAppCTA({ name, className = '' }: { name?: string; className?: string }) {
  const message = name ? `Hola Pizzas Armengol, soy ${name} del Club Armengol y quiero hacer un pedido.` : 'Hola Pizzas Armengol, quiero hacer un pedido.'
  return <a className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#d9472f] px-6 py-4 text-xs font-black uppercase tracking-[.14em] text-white transition hover:-translate-y-1 hover:bg-[#ef5838] ${className}`} href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer"><MessageCircle /> Pedir mi pizza</a>
}

export function LoyaltyCard({ member }: { member: ClubMember }) {
  const progress = Math.min(member.points, 100)
  return <div className="club-card relative overflow-hidden rounded-3xl border border-[#e8b866]/40 bg-[#261a15] p-6 text-[#fff8e9] shadow-2xl"><div className="absolute -right-12 -top-12 size-40 rounded-full bg-[#d9472f]/25 blur-2xl" /><div className="relative"><div className="flex items-center justify-between"><p className="font-display text-lg font-black uppercase"><Flame className="mr-1 inline size-5 text-[#e8b866]" /> Club Armengol</p><span className="text-[10px] font-black uppercase tracking-widest text-[#e8b866]">Mi cuenta</span></div><p className="mt-10 text-sm text-[#cfc1ad]">Miembro</p><h2 className="font-display text-3xl font-black uppercase">{member.name}</h2><div className="mt-8 flex items-end justify-between"><div><p className="text-4xl font-black text-[#e8b866]">{member.points}</p><p className="text-[10px] font-black uppercase tracking-widest text-[#cfc1ad]">Puntos</p></div><p className="text-sm text-[#cfc1ad]">{member.points} / 100</p></div><div className="mt-3 h-3 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-[#e8b866] transition-all" style={{ width: `${progress}%` }} /></div><p className="mt-3 text-sm text-[#cfc1ad]">Te faltan {Math.max(100 - member.points, 0)} puntos para tu próxima recompensa.</p></div></div>
}

export function Rewards({ points }: { points: number }) {
  return <div className="grid gap-3">{rewards.map(({ points: needed, title, icon: Icon }) => <div key={needed} className="flex items-center gap-4 rounded-2xl border border-[#bea889]/35 bg-[#fff8e9]/5 p-4"><div className={`grid size-11 shrink-0 place-items-center rounded-full ${points >= needed ? 'bg-[#e8b866] text-[#241814]' : 'bg-[#241814] text-[#806b58]'}`}><Icon /></div><div className="min-w-0"><p className="text-[10px] font-black uppercase tracking-widest text-[#e8b866]">{needed} puntos</p><p className="mt-1 text-sm font-bold text-[#fff8e9]">{title}</p></div>{points >= needed && <Check className="ml-auto text-[#e8b866]" />}</div>)}</div>
}

export function QRSection() {
  const [url, setUrl] = useState('/club')
  useEffect(() => setUrl(`${window.location.origin}/club`), [])
  return <div className="rounded-3xl bg-[#f2e4ca] p-6 text-center text-[#241814] shadow-xl sm:p-8"><div className="mx-auto grid size-48 place-items-center rounded-2xl bg-white p-3 shadow-inner"><img src={`https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(url)}`} alt="Código QR del Club Armengol" className="size-full" /></div><div className="mt-5 flex items-center justify-center gap-2 text-[#c43f2b]"><QrCode /><p className="font-display text-2xl font-black uppercase">Tu puerta al club</p></div><p className="mt-2 text-sm font-bold">Escaneá. Sumá. Disfrutá.</p></div>
}

export function RegistrationForm({ onRegistered }: { onRegistered: (member: ClubMember) => void }) {
  const [name, setName] = useState(''); const [whatsapp, setWhatsapp] = useState(''); const [consent, setConsent] = useState(false); const [error, setError] = useState('')
  function submit(event: FormEvent) { event.preventDefault(); if (name.trim().length < 2) return setError('Ingresá tu nombre.'); if (!/^[+\d\s()-]{8,}$/.test(whatsapp)) return setError('Ingresá un número de WhatsApp válido.'); const member = { name: name.trim(), whatsapp: whatsapp.trim(), consent, points: 10 }; saveMember(member); onRegistered(member) }
  return <form onSubmit={submit} className="grid gap-5"><label className="grid gap-2 text-xs font-black uppercase tracking-widest">Nombre<input required value={name} onChange={(e) => setName(e.target.value)} className="rounded-xl border border-[#bea889]/50 bg-white/80 px-4 py-4 text-base font-normal tracking-normal text-[#241814] outline-none focus:border-[#d9472f]" placeholder="Tu nombre" /></label><label className="grid gap-2 text-xs font-black uppercase tracking-widest">Número de WhatsApp<input required inputMode="tel" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} className="rounded-xl border border-[#bea889]/50 bg-white/80 px-4 py-4 text-base font-normal tracking-normal text-[#241814] outline-none focus:border-[#d9472f]" placeholder="+54 9 ..." /></label><label className="flex items-start gap-3 text-sm leading-relaxed text-[#59483b]"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 size-4 accent-[#d9472f]" />Acepto recibir novedades y promociones del Club Armengol por WhatsApp.</label>{error && <p role="alert" className="text-sm font-bold text-[#c43f2b]">{error}</p>}<button className="inline-flex items-center justify-center gap-2 rounded-full bg-[#d9472f] px-6 py-4 text-xs font-black uppercase tracking-[.14em] text-white transition hover:bg-[#ef5838]">Unirme al club <ArrowRight /></button></form>
}
