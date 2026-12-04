
'use client'

import { useEffect, useState } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  ChevronDown,
  Flame,
  Heart,
  Menu,
  MessageCircle,
  Truck,
  X
} from 'lucide-react'

const whatsappUrl =
  'https://wa.me/542645401225?text=Hola%20Pizzas%20Armengol%2C%20quiero%20hacer%20un%20pedido.'

const pizzas = [
  {
    name: 'Muzza',
    description: 'Clásica, simple y deliciosa.',
    image: '/img/muzza.png',
    tag: 'La de siempre'
  },
  {
    name: 'Especial con jamón cocido',
    description: 'Muzzarella, jamón cocido y aceitunas.',
    image: '/img/jamoncocido.png',
    tag: 'Bien argentina'
  },
  {
    name: 'Muzza y huevo',
    description: 'Muzzarella y huevo, combinación perfecta.',
    image: '/img/huevo.png',
    tag: 'La favorita'
  },
  {
    name: 'Roquefort',
    description: 'Intensa, cremosa y llena de sabor.',
    image: '/img/roquefort.png',
    tag: 'Para animarse'
  },
  {
    name: 'Salame y Aceitunas',
    description: 'Muzzarella, salame y aceitunas.',
    image: '/img/salame.jpg',
    tag: 'Una sorpresa'
  }
]

function OrderButton({
  children = 'Pedir por WhatsApp',
  className = ''
}: {
  children?: React.ReactNode
  className?: string
}) {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#d9472f] px-6 py-3 text-xs font-black uppercase tracking-[0.14em] text-white transition hover:-translate-y-1 hover:bg-[#ef5838] hover:shadow-[0_12px_30px_rgba(217,71,47,.28)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e8b866] ${className}`}
    >
      <MessageCircle className="size-4" />
      {children}
    </a>
  )
}

export function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="min-h-screen overflow-hidden bg-[#171210] text-[#fff8e9] selection:bg-[#d9472f] selection:text-white">

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || menuOpen
            ? 'bg-[#171210]/95 shadow-[0_8px_30px_rgba(0,0,0,.3)] backdrop-blur-md'
            : 'bg-transparent'
        }`}
      >
        <nav
          className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 lg:px-10"
          aria-label="Navegación principal"
        >
          <a
            href="#inicio"
            onClick={closeMenu}
            className="group flex items-center gap-3"
            aria-label="Pizzas Armengol, inicio"
          >
            <span className="grid size-10 place-items-center rounded-full border border-[#e8b866]/60 bg-[#231915] text-[#e8b866]">
              <Flame className="size-5 transition group-hover:scale-110" />
            </span>
            <span className="font-display text-xl font-bold tracking-tight">
              PIZZAS <span className="text-[#d9472f]">ARMENGOL</span>
            </span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            <a className="nav-link" href="#inicio">Inicio</a>
            <a className="nav-link" href="#pizza">Nuestra pizza</a>
            <a className="nav-link" href="#variedades">Variedades</a>
            <a className="nav-link" href="#promociones">Promociones</a>
            <a className="nav-link" href="#nosotros">Nosotros</a>
            <a className="nav-link" href="#ubicacion">Ubicación</a>
            <a className="nav-link" href="#delivery">Delivery</a>
          </div>

          <div className="hidden md:block">
            <OrderButton />
          </div>

          <button
            className="grid size-11 place-items-center rounded-full border border-white/15 md:hidden"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-white/10 bg-[#171210] px-5 pb-7 pt-3 md:hidden">
            <div className="flex flex-col gap-1">
              <a onClick={closeMenu} className="mobile-link" href="#inicio">Inicio</a>
              <a onClick={closeMenu} className="mobile-link" href="#pizza">Nuestra pizza</a>
              <a onClick={closeMenu} className="mobile-link" href="#variedades">Variedades</a>
              <a onClick={closeMenu} className="mobile-link" href="#promociones">Promociones</a>
              <a onClick={closeMenu} className="mobile-link" href="#nosotros">Nosotros</a>
              <a onClick={closeMenu} className="mobile-link" href="#ubicacion">Ubicación</a>
              <a onClick={closeMenu} className="mobile-link" href="#delivery">Delivery</a>
              <OrderButton className="mt-4 w-full" />
            </div>
          </div>
        )}
      </header>

      <main>

        <section
          id="inicio"
          className="hero-grain relative flex min-h-[760px] items-center overflow-hidden pt-28 lg:min-h-[840px]"
        >
          <div className="ember ember-one" />
          <div className="ember ember-two" />
          <div className="ember ember-three" />

          <div className="mx-auto grid w-full max-w-[1400px] items-center gap-10 px-5 pb-16 lg:grid-cols-[.9fr_1.1fr] lg:px-10 lg:pb-24">
            <div className="relative z-10 max-w-2xl">
              <p className="eyebrow mb-5">
                <span className="eyebrow-line" />
                Pizzería artesanal · Horno de leña
              </p>

              <h1 className="font-display text-[clamp(4.3rem,9vw,9.5rem)] font-black uppercase leading-[.82] tracking-[-.06em] text-[#fff8e9]">
                70 cm<br />
                <span className="text-[#d9472f]">de puro</span><br />
                sabor
              </h1>

              <p className="mt-7 max-w-lg text-lg leading-relaxed text-[#cfc1ad] lg:text-xl">
                Pizzas artesanales hechas al horno de leña, con masa de fermentación lenta y pensadas para compartir.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <OrderButton>Pedir por WhatsApp</OrderButton>
                <a
                  href="#variedades"
                  className="inline-flex items-center gap-2 rounded-full border border-[#cfc1ad]/35 px-6 py-3 text-xs font-black uppercase tracking-[.14em] text-[#fff8e9] transition hover:border-[#e8b866] hover:text-[#e8b866]"
                >
                  Ver variedades <ArrowDown className="size-4" />
                </a>
              </div>

              <div className="mt-12 flex flex-wrap gap-x-6 gap-y-3 text-xs font-bold uppercase tracking-[.12em] text-[#cfc1ad]">
                <span>🔥 Horno a leña</span>
                <span>🍕 Masa artesanal</span>
                <span>♥ Ingredientes de primera</span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[650px] lg:translate-x-6">
              <div className="absolute -inset-6 rounded-full bg-[#d9472f]/15 blur-3xl" />
              <div className="pizza-hero relative aspect-square overflow-hidden rounded-full border-[10px] border-[#261a15] shadow-[0_30px_80px_rgba(0,0,0,.6)]">
                <img
                  src="/img/salame.jpg"
                  alt="Pizza artesanal recién salida del horno de leña"
                  className="size-full object-cover"
                />
              </div>

              <div className="absolute -bottom-3 -left-2 rotate-[-6deg] bg-[#e8b866] px-5 py-3 font-display text-xl font-black uppercase text-[#261a15] shadow-xl lg:bottom-5 lg:left-0">
                70 × 35 cm
              </div>

              <div className="absolute right-0 top-5 grid size-20 place-items-center rounded-full border border-[#e8b866]/60 bg-[#171210] text-center text-[10px] font-black uppercase leading-tight text-[#e8b866] lg:-right-4 lg:top-14">
                Masa<br />lenta<br />♥
              </div>
            </div>
          </div>

          <a
            href="#pizza"
            className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-bold uppercase tracking-[.2em] text-[#cfc1ad] md:flex"
          >
            Descubrí más <ChevronDown className="size-4 animate-bounce" />
          </a>
        </section>

        <section
          id="pizza"
          className="relative border-y border-[#fff8e9]/10 bg-[#f2e4ca] py-20 text-[#241814] lg:py-28"
        >
          <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 lg:grid-cols-[.8fr_1.2fr] lg:px-10">
            <div>
              <p className="eyebrow dark mb-5">
                <span className="eyebrow-line" /> El tamaño importa
              </p>
              <h2 className="font-display text-[clamp(4.5rem,10vw,10rem)] font-black uppercase leading-[.76] tracking-[-.07em]">
                70 cm<br />
                <span className="text-[#c43f2b]">de puro</span><br />
                sabor
              </h2>
              <p className="mt-8 max-w-md text-lg leading-relaxed text-[#59483b]">
                Una pizza pensada para disfrutar en familia, con amigos o en cualquier reunión.
              </p>
            </div>

            <div className="relative">
              <div className="size-feature mx-auto flex aspect-[1.65/1] max-w-3xl items-center justify-center overflow-hidden rounded-[50%] border-[12px] border-[#b9864d] bg-[#d9a35e] shadow-[0_25px_0_#9a603c,0_35px_45px_rgba(78,35,17,.25)]">
                <img
                  src="/img/jamon.png"
                  alt="Pizza grande de 70 centímetros para compartir"
                  className="size-full object-cover"
                />
              </div>

              <div className="absolute -bottom-7 left-1/2 flex -translate-x-1/2 gap-3 whitespace-nowrap">
                <span className="bg-[#241814] px-4 py-2 text-center text-xs font-black uppercase tracking-widest text-[#f2e4ca]">
                  70 cm <small className="block font-normal tracking-normal text-[#e8b866]">de largo</small>
                </span>
                <span className="bg-[#d9472f] px-4 py-2 text-center text-xs font-black uppercase tracking-widest text-white">
                  35 cm <small className="block font-normal tracking-normal text-white/80">de ancho</small>
                </span>
              </div>
            </div>
          </div>
        </section>

        <section
          id="variedades"
          className="bg-[#171210] px-5 py-24 lg:px-10 lg:py-32"
        >
          <div className="mx-auto max-w-[1400px]">
            <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="eyebrow mb-5">
                  <span className="eyebrow-line" /> El menú
                </p>
                <h2 className="font-display text-6xl font-black uppercase leading-none tracking-[-.05em] md:text-8xl">
                  Nuestras<br />
                  <span className="text-[#d9472f]">variedades</span>
                </h2>
              </div>

              <p className="max-w-xs text-[#cfc1ad] md:text-right">
                Elegí tu favorita y disfrutá<br />70 cm de puro sabor.
              </p>
            </div>

            <div className="pizza-grid">
              {pizzas.map((pizza, index) => (
                <article
                  key={pizza.name}
                  className={`pizza-card group ${
                    index === 0 ? 'featured-pizza' : ''
                  }`}
                >
                  <div className="pizza-card-inner">
                    <img
                      src={pizza.image}
                      alt={`Pizza ${pizza.name}`}
                      className="transition duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#171210] via-transparent to-transparent opacity-90" />

                    <span className="absolute left-5 top-5 border border-[#fff8e9]/50 bg-[#171210]/60 px-3 py-1 text-[10px] font-bold uppercase tracking-[.15em] backdrop-blur-sm">
                      {pizza.tag}
                    </span>

                    <div className="absolute inset-x-5 bottom-5">
                      <h3 className="font-display text-3xl font-black uppercase leading-none text-white md:text-4xl">
                        {pizza.name}
                      </h3>

                      <p className="mt-2 max-w-sm text-sm text-[#e7d8c1]">
                        {pizza.description}
                      </p>

                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[#e8b866] transition group-hover:text-white"
                      >
                        Pedir esta pizza <ArrowUpRight className="size-4" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>


        <section
          id="promociones"
          className="relative overflow-hidden border-y border-[#e8b866]/20 bg-[#241814] px-5 py-24 lg:px-10 lg:py-32"
        >
          <div className="pointer-events-none absolute -left-32 top-20 size-80 rounded-full bg-[#d9472f]/15 blur-3xl" />
          <div className="pointer-events-none absolute -right-32 bottom-10 size-80 rounded-full bg-[#e8b866]/10 blur-3xl" />

          <div className="relative mx-auto max-w-[1100px]">
            <div className="mb-12 text-center">
              <p className="eyebrow mb-5 justify-center">
                <span className="eyebrow-line" /> Ofertas para compartir <span className="eyebrow-line" />
              </p>
              <h2 className="font-display text-6xl font-black uppercase leading-none tracking-[-.05em] md:text-8xl">
                Nuestras <span className="text-[#d9472f]">promociones</span>
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-[#cfc1ad]">
                Aprovechá nuestras promos especiales para reuniones, eventos y momentos para compartir.
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl border-[5px] border-[#e8b866] bg-[#f2e4ca] p-2 shadow-[0_25px_80px_rgba(0,0,0,.45)] sm:p-4">
              <img
                src="/img/promociones-navidenas.png"
                alt="Promociones navideñas de Pizzas Armengol: latones de pizza, empanadas y combos para eventos con sus precios"
                className="mx-auto h-auto w-full max-w-[850px] object-contain"
                loading="lazy"
              />
            </div>

            <div className="mt-10 flex justify-center">
              <OrderButton className="px-8 py-4">
                Consultar promociones por WhatsApp
              </OrderButton>
            </div>
          </div>
        </section>

        <section
          id="nosotros"
          className="process-section relative overflow-hidden bg-[#241814] px-5 py-24 lg:px-10 lg:py-32"
        >
          <div className="mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-2">
            <div className="relative order-2 lg:order-1">
              <div className="absolute -inset-10 rounded-full bg-[#d9472f]/20 blur-3xl" />
              <img
                src="/img/tomateyhuevo.png"
                alt="Pizza en horno de leña artesanal"
                className="relative aspect-square w-full max-w-xl rounded-[45%_45%_8%_8%] object-cover shadow-2xl"
              />
              <span className="absolute -bottom-4 -right-2 rotate-3 bg-[#e8b866] px-5 py-3 font-display text-xl font-black uppercase text-[#241814]">
                Hechas con pasión
              </span>
            </div>

            <div className="order-1 lg:order-2">
              <p className="eyebrow mb-5">
                <span className="eyebrow-line" /> El secreto está adentro
              </p>
              <h2 className="font-display text-6xl font-black uppercase leading-[.85] tracking-[-.06em] md:text-8xl">
                El sabor<br />empieza<br />
                <span className="text-[#d9472f]">en la masa</span>
              </h2>
              <p className="mt-8 max-w-md text-lg leading-relaxed text-[#cfc1ad]">
                Sabor que se nota desde el primer bocado. Tiempo, fuego y buenos ingredientes en cada pizza.
              </p>

              <div className="mt-10 grid max-w-lg gap-4 sm:grid-cols-3">
                <div className="process-step">
                  <span>01</span>
                  <strong>Masa<br />artesanal</strong>
                </div>
                <div className="process-step">
                  <span>02</span>
                  <strong>Fermentación<br />lenta</strong>
                </div>
                <div className="process-step">
                  <span>03</span>
                  <strong>Horno<br />a leña</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#f2e4ca] px-5 py-20 text-[#241814] lg:px-10 lg:py-28">
          <div className="mx-auto max-w-[1400px]">
            <div className="mb-12 flex items-end justify-between">
              <div>
                <p className="eyebrow dark mb-5">
                  <span className="eyebrow-line" /> Por qué Armengol
                </p>
                <h2 className="font-display text-6xl font-black uppercase leading-none tracking-[-.05em] md:text-8xl">
                  Hecha para<br />
                  <span className="text-[#c43f2b]">compartir</span>
                </h2>
              </div>
              <Heart className="hidden size-20 fill-[#d9472f] text-[#d9472f] md:block" />
            </div>

            <div className="benefits-grid">
              <div>
                <Flame />
                <h3>Horno a leña</h3>
                <p>Sabor que se nota.</p>
              </div>
              <div>
                <span className="benefit-icon">🍕</span>
                <h3>Masa artesanal</h3>
                <p>Fermentación lenta.</p>
              </div>
              <div>
                <Heart />
                <h3>Ingredientes de primera calidad</h3>
                <p>Elegidos para disfrutar.</p>
              </div>
              <div>
                <span className="benefit-icon">👨‍👩‍👧‍👦</span>
                <h3>Para compartir</h3>
                <p>Ideal para reuniones, familia y amigos.</p>
              </div>
            </div>
          </div>
        </section>

        


        <section
          id="ubicacion"
          className="relative overflow-hidden bg-[#171210] px-5 py-24 lg:px-10 lg:py-32"
        >
          <div className="mx-auto grid max-w-[1400px] items-center gap-12 lg:grid-cols-[.75fr_1.25fr]">
            <div>
              <p className="eyebrow mb-5">
                <span className="eyebrow-line" /> Vení a conocernos
              </p>
              <h2 className="font-display text-6xl font-black uppercase leading-[.85] tracking-[-.06em] md:text-8xl">
                Dónde<br />
                <span className="text-[#d9472f]">estamos</span>
              </h2>
              <p className="mt-7 max-w-md text-lg leading-relaxed text-[#cfc1ad]">
                Encontranos en San Juan. Consultá cómo llegar y planificá tu visita desde Google Maps.
              </p>
              <p className="mt-5 text-sm font-bold uppercase tracking-widest text-[#e8b866]">
                Ubicación GPS · San Juan, Argentina
              </p>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=-31.5576241%2C-68.5388901"
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[#d9472f] px-6 py-3 text-xs font-black uppercase tracking-[.14em] text-white transition hover:-translate-y-1 hover:bg-[#ef5838] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e8b866]"
              >
                Cómo llegar <ArrowUpRight className="size-4" />
              </a>
            </div>

            <div className="overflow-hidden rounded-2xl border-4 border-[#e8b866] bg-[#241814] shadow-[0_25px_80px_rgba(0,0,0,.45)]">
              <iframe
                title="Ubicación de Pizzas Armengol en Google Maps"
                src="https://www.google.com/maps?q=-31.5576241,-68.5388901&z=16&output=embed"
                className="h-[360px] w-full sm:h-[460px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </section>

        <section
          id="delivery"
          className="delivery-section relative overflow-hidden px-5 py-24 lg:px-10 lg:py-32"
        >
          <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-10 md:flex-row">
            <div>
              <p className="eyebrow mb-5">
                <span className="eyebrow-line" /> Que llegue el sabor
              </p>
              <h2 className="font-display text-7xl font-black uppercase leading-[.8] tracking-[-.06em] md:text-9xl">
                Delivery<br />
                <span className="text-[#e8b866]">propio</span>
              </h2>
              <p className="mt-7 text-xl text-[#e7d8c1]">Rápido y seguro.</p>
              <p className="mt-3 max-w-md text-[#cfc1ad]">
                Hacé tu pedido directamente por WhatsApp y disfrutá tu pizza favorita.
              </p>
              <OrderButton className="mt-8">Pedir por WhatsApp</OrderButton>
            </div>

            <div className="relative mr-4 grid size-64 place-items-center rounded-full border border-[#e8b866]/50 bg-[#d9472f] shadow-[0_0_0_18px_rgba(232,184,102,.08),0_0_0_36px_rgba(232,184,102,.04)] md:size-80">
              <Truck className="size-32 text-[#fff8e9]" strokeWidth={1} />
              <span className="absolute -right-5 top-8 rounded-full bg-[#e8b866] px-3 py-2 text-xs font-black uppercase text-[#241814]">
                Directo al horno
              </span>
            </div>
          </div>
        </section>

        <section className="final-cta relative overflow-hidden px-5 py-28 text-center lg:py-40">
          <div className="absolute inset-0 opacity-20">
            <img
              src="/img/tomateyhuevo.png"
              alt=""
              className="size-full object-cover"
            />
          </div>
          <div className="relative mx-auto max-w-3xl">
            <p className="eyebrow justify-center mb-6">
              <span className="eyebrow-line" /> El momento es ahora <span className="eyebrow-line" />
            </p>
            <h2 className="font-display text-6xl font-black uppercase leading-[.82] tracking-[-.06em] md:text-9xl">
              ¿Ya elegiste<br />
              <span className="text-[#d9472f]">tu favorita?</span>
            </h2>
            <p className="mx-auto mt-8 max-w-md text-lg text-[#cfc1ad]">
              Hacé tu pedido y disfrutá 70 cm de puro sabor.
            </p>
            <OrderButton className="mt-9 px-8 py-4">
              Pedir ahora por WhatsApp
            </OrderButton>
          </div>
        </section>

      </main>

      <footer className="border-t border-white/10 bg-[#171210] px-5 py-12 lg:px-10">
        <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="font-display text-3xl font-black">
              PIZZAS <span className="text-[#d9472f]">ARMENGOL</span>
            </div>
            <p className="mt-3 text-[#cfc1ad]">
              Hechas con pasión para vos <span className="text-[#d9472f]">♥</span>
            </p>
          </div>

          <div className="text-sm text-[#cfc1ad] md:text-right">
            <p>
              WhatsApp: <a href={whatsappUrl} className="font-bold text-[#e8b866]">2645401225</a>
            </p>
            <p className="mt-2 text-xs uppercase tracking-widest">
              Horno a leña · Masa artesanal · Grandes para compartir
            </p>
          </div>
        </div>

        <p className="mx-auto mt-10 max-w-[1400px] border-t border-white/10 pt-5 text-[10px] uppercase tracking-widest text-[#84766b]">
          Pizzas Armengol · 70 cm de puro sabor
        </p>
      </footer>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-4 right-4 z-40 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-xl transition hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:bottom-6 md:right-6"
        aria-label="Pedir por WhatsApp"
      >
        <MessageCircle className="size-7" />
      </a>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="fixed inset-x-4 bottom-4 z-30 hidden items-center justify-center gap-2 rounded-full bg-[#d9472f] py-3 text-xs font-black uppercase tracking-widest text-white shadow-2xl max-[600px]:flex"
      >
        🍕 Pedir por WhatsApp
      </a>

    </div>
  )
}
