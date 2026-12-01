'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowLeft, Flame, Star } from 'lucide-react'
import { ClubMember, LoyaltyCard, Rewards, WhatsAppCTA, getMember } from '@/components/club-armengol'

export default function ProfilePage() {
  const [member, setMember] = useState<ClubMember | null>(null)
  useEffect(() => setMember(getMember()), [])
  return <main className="min-h-screen bg-[#171210] px-5 py-6 text-[#fff8e9] sm:px-8"><div className="mx-auto max-w-xl"><div className="flex items-center justify-between"><Link href="/club" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#cfc1ad] hover:text-[#e8b866]"><ArrowLeft /> Club Armengol</Link><Flame className="text-[#e8b866]" /></div>{member ? <><section className="pb-8 pt-12"><p className="eyebrow"><span className="eyebrow-line" /> Mi perfil</p><h1 className="mt-4 font-display text-5xl font-black uppercase leading-none">Hola, <span className="text-[#d9472f]">{member.name}</span></h1></section><LoyaltyCard member={member} /><section className="mt-10"><h2 className="font-display text-3xl font-black uppercase">Mis recompensas</h2><p className="mt-2 text-sm text-[#cfc1ad]">Beneficios configurables del Club Armengol.</p><div className="mt-5"><Rewards points={member.points} /></div></section><section className="mt-10 rounded-3xl border border-[#e8b866]/30 bg-[#241814] p-6"><p className="eyebrow"><span className="eyebrow-line" /> Seguí sumando</p><h2 className="mt-4 font-display text-3xl font-black uppercase">Tu próxima pizza te espera</h2><WhatsAppCTA name={member.name} className="mt-6 w-full" /></section><div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-[#806b58]"><p>Registro +10 · Compra +10 · 2 pizzas +25 · Recomendación +20</p><p className="mt-2">Los puntos se acreditarán manualmente hasta conectar el backend.</p></div></> : <section className="py-24 text-center"><Star className="mx-auto size-12 text-[#e8b866]" /><h1 className="mt-6 font-display text-4xl font-black uppercase">Todavía no tenés una cuenta</h1><p className="mt-4 text-[#cfc1ad]">Unite gratis al club para ver tu perfil.</p><Link href="/club" className="mt-7 inline-flex rounded-full bg-[#d9472f] px-6 py-4 text-xs font-black uppercase tracking-widest">Crear mi cuenta</Link></section>}</div></main>
}
