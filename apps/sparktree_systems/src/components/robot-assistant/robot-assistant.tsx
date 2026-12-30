'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useMemo, useRef, useState } from 'react'
import type * as THREE from 'three'
import {
  AppWindow,
  ArrowRight,
  Bot,
  ClipboardList,
  Code2,
  FileText,
  Globe,
  Mail,
  Server,
  ShoppingCart,
  Wrench,
  X,
} from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { cn } from '@/lib/utils'
import { EMPRESA } from '@/lib/constants'
import { ServiceCategoryIcon } from '@/components/quote/service-category-icon'
import { showcaseProducts } from '@/lib/showcase'
import {
  QUOTE_CART_EVENT,
  readQuoteCart,
  takeQuoteAddition,
  writeQuoteCart,
} from '@/lib/quote-cart'

type AssistantService = {
  slug: string
  title: string
  category: string
}

const serviceIcons = [Globe, AppWindow, ShoppingCart, Code2, Wrench, Server]

const productBySlug = new Map<string, (typeof showcaseProducts)[number]>(
  showcaseProducts.map((p) => [p.slug, p])
)

const PRODUCTS_INDEX_BUBBLES: { text: string; action: BubbleAction }[] = [
  { text: 'Estos son nuestros sistemas. ¿Cuál se ajusta a tu empresa?', action: 'think' },
  { text: 'Cada producto tiene su propia página. Échales un ojo', action: 'point' },
  { text: '¿No sabes cuál elegir? Te ayudo a orientarte', action: 'wave' },
  { text: 'Todos se implementan a la medida de tu operación', action: 'dance' },
]

function productBubblePool(slug: string): { text: string; action: BubbleAction }[] {
  const product = productBySlug.get(slug)
  if (!product) return []
  const feature = product.features[0].charAt(0).toLowerCase() + product.features[0].slice(1)
  const ideal = product.idealFor[0].charAt(0).toLowerCase() + product.idealFor[0].slice(1)
  return [
    { text: `¿Te interesa ${product.name}? Puedo ayudarte a cotizarlo`, action: 'point' },
    { text: `${product.name} incluye ${feature} y mucho más`, action: 'think' },
    { text: `Ideal para ${ideal}`, action: 'dance' },
    { text: `¿Quieres ver cómo ${product.name} encaja en tu operación?`, action: 'point' },
    { text: `¿Qué te parece ${product.name}? Cuéntame si lo necesitas`, action: 'wave' },
  ]
}

function WhatsAppIcon({ className }: { className?: string }) {
  return <FaWhatsapp className={className} aria-hidden="true" />
}

function RotatingServicesIcon({ className }: { className?: string }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(
      () => setIndex((current) => (current + 1) % serviceIcons.length),
      2200
    )
    return () => clearInterval(timer)
  }, [])

  const Icon = serviceIcons[index]
  return (
    <Icon
      key={index}
      className={cn('animate-in zoom-in-50 fade-in duration-300', className)}
    />
  )
}

type BubbleAction = 'wave' | 'think' | 'point' | 'dance'

const BUBBLES: { text: string; action: BubbleAction }[] = [
  { text: '¿Necesitas una página web?', action: 'point' },
  { text: '¿Y si automatizamos tu negocio?', action: 'think' },
  { text: 'Hablemos por WhatsApp', action: 'wave' },
  { text: 'Puedo ayudarte a cotizar', action: 'point' },
  { text: '¿Tienes problemas con tu equipo?', action: 'think' },
  { text: 'Te ayudo con infraestructura TI', action: 'dance' },
  { text: '¿Buscas proteger tu información?', action: 'think' },
  { text: 'Cotiza varios servicios a la vez', action: 'dance' },
]

function getContextComment(
  pathname: string,
  services: AssistantService[],
): { text: string; action: BubbleAction } | null {
  const serviceMatch = pathname.match(/^\/(servicios|sistemas)\/([^/]+)/)
  if (serviceMatch) {
    const service = services.find((item) => item.slug === serviceMatch[2])
    return {
      text: service
        ? `¿Te interesa ${service.title.toLowerCase()}? ¡Puedo ayudarte a cotizarlo!`
        : '¿Te interesa este servicio? ¡Puedo ayudarte a cotizarlo!',
      action: 'point',
    }
  }
  if (pathname === '/cotizador-servicios') {
    const cart = readQuoteCart()
    const count = cart.length
    if (count === 0) {
      return { text: 'Agrega servicios y te ayudo a armar tu cotización', action: 'point' }
    }
    // Sugerir un servicio complementario que aún no esté en el carrito.
    const missing = services.filter((s) => !cart.includes(s.slug))
    if (missing.length > 0 && count < 8) {
      const pick = missing[Math.floor(Math.random() * missing.length)]
      const ideas = [
        `¿Y si agregamos ${pick.title.toLowerCase()}? Podrían combinar muy bien`,
        `Llevas ${count} servicio${count > 1 ? 's' : ''}. ¿Sumamos ${pick.title.toLowerCase()}?`,
        `Tip: ${pick.title.toLowerCase()} suele complementar lo que elegiste`,
        `¿Has pensado en ${pick.title.toLowerCase()}? Podría encajar con tu proyecto`,
      ]
      return { text: ideas[Math.floor(Math.random() * ideas.length)], action: 'think' }
    }
    if (count >= 8) {
      return { text: '¡Lista completa! Ya tienes 8 servicios, el máximo para una cotización', action: 'dance' }
    }
    return {
      text: `¡Vas muy bien! Ya tienes ${count} servicio${count > 1 ? 's' : ''} en tu cotización`,
      action: 'dance',
    }
  }
  if (pathname === '/cotizador' || pathname === '/cotizacion')
    return {
      text: '¿Necesitas una cotización formal? Te guío paso a paso',
      action: 'point',
    }
  if (pathname === '/contacto')
    return { text: '¿Prefieres hablar con una persona? Escríbenos', action: 'wave' }
  if (pathname === '/infraestructura-ti')
    return { text: '¿Tu infraestructura necesita una revisión?', action: 'think' }
  if (pathname === '/sistemas')
    return {
      text: 'Desarrollamos software a medida para tu empresa o negocio',
      action: 'point',
    }
  if (pathname === '/servicios' || pathname === '/soporte-ti')
    return { text: '¿Qué servicio necesitas? Puedo orientarte', action: 'think' }
  const productMatch = pathname.match(/^\/productos\/([^/]+)/)
  if (productMatch) {
    const product = productBySlug.get(productMatch[1])
    return product
      ? { text: `Estás viendo ${product.name}. ¿Te ayudo a cotizarlo?`, action: 'point' }
      : null
  }
  if (pathname === '/productos')
    return { text: 'Estos son nuestros sistemas. ¿Cuál se ajusta a tu empresa?', action: 'think' }
  return null
}

const CART_COMMENTS = [
  '¡Listo! Ya lo agregué a tu cotización',
  '¡Anotado! Está en tu cotización',
  '¡Lo tengo! Ya quedó guardado',
  '¡Perfecto! Lo sumé a tu cotización',
  '¡Genial! Uno más para tu lista',
  '¡Hecho! Ya está en tu cotización',
  '¡Excelente elección! Lo guardé',
  '¡Sumado! Revisa tu cotización',
  '¡Buenísimo! Ya lo anoté',
  '¡Ahí va! Lo agregué a tu lista',
  '¡Listo para cotizar! Lo guardé',
  '¡Perfecto! Sumo uno más a tu cotización',
]

const SUGGESTIONS = [
  {
    label: 'Hablar por WhatsApp',
    hint: 'Respuesta rápida',
    href: EMPRESA.redesSociales.whatsapp,
    icon: WhatsAppIcon,
    external: true,
  },
  {
    label: 'Solicitar cotización',
    hint: 'Presupuesto sin compromiso',
    href: '/cotizacion',
    icon: FileText,
    external: false,
  },
  {
    label: 'Conocer servicios',
    hint: 'Web, tiendas, sistemas y TI',
    href: '/servicios',
    icon: RotatingServicesIcon,
    external: false,
  },
  {
    label: 'Contacto directo',
    hint: 'Escríbenos o llámanos',
    href: '/contacto',
    icon: Mail,
    external: false,
  },
]

export function RobotAssistant({ services }: { services: AssistantService[] }) {
  const pathname = usePathname()
  const mountRef = useRef<HTMLDivElement>(null)
  const btnRef = useRef<HTMLButtonElement>(null)
  const [tapId, setTapId] = useState(0)
  const waveRef = useRef<() => void>(() => { })
  const celebrateRef = useRef<(() => void) | null>(null)
  const pendingCelebration = useRef(0)
  const actionRef = useRef<(action: BubbleAction) => void>(() => { })
  const suppressUntil = useRef(0)
  const lastContextPath = useRef<string | null>(null)
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState<'help' | 'quote'>('help')
  const [bubble, setBubble] = useState<{ text: string; action: BubbleAction } | null>(null)
  const [cartSlugs, setCartSlugs] = useState<string[]>([])
  const [comment, setComment] = useState<string | null>(null)
  const [confirmationId, setConfirmationId] = useState(0)
  const commentTimer = useRef<number | null>(null)

  const isExcluded =
    pathname.startsWith('/portal') ||
    pathname.startsWith('/login') ||
    pathname.startsWith('/registro')

  const servicesBySlug = useMemo(
    () => new Map(services.map((service) => [service.slug, service])),
    [services]
  )

  const cartItems = cartSlugs.map((slug) => {
    const service = servicesBySlug.get(slug)
    return {
      slug,
      title: service?.title ?? slug,
      category: service?.category ?? 'Servicio',
    }
  })

  useEffect(() => {
    const sync = () => {
      const next = readQuoteCart()
      if (takeQuoteAddition(next)) {
        const onQuoter = pathname === '/cotizador-servicios'
        const missing = services.filter((s) => !next.includes(s.slug))
        // En el cotizador sugiere una combinación; fuera, celebra el agregado.
        const phrase =
          onQuoter && missing.length > 0 && next.length < 8
            ? (() => {
              const pick = missing[Math.floor(Math.random() * missing.length)]
              const ideas = [
                `¡Listo! ¿Y si agregamos ${pick.title.toLowerCase()}?`,
                `¡Sumado! ${pick.title} podría combinar muy bien`,
                `¡Anotado! ¿Te animas a sumar ${pick.title.toLowerCase()}?`,
                `¡Va! ¿Y si también cotizamos ${pick.title.toLowerCase()}?`,
              ]
              return ideas[Math.floor(Math.random() * ideas.length)]
            })()
            : onQuoter && next.length >= 8
              ? '¡Listo! Ya tienes 8 servicios, el máximo para cotizar'
              : CART_COMMENTS[Math.floor(Math.random() * CART_COMMENTS.length)]
        setComment(phrase)
        setConfirmationId((id) => id + 1)
        setTapId((id) => id + 1)
        if (celebrateRef.current) celebrateRef.current()
        else pendingCelebration.current = Date.now() + 5500
        if (commentTimer.current) window.clearTimeout(commentTimer.current)
        commentTimer.current = window.setTimeout(() => setComment(null), 5500)
      }
      setCartSlugs(next)
    }
    sync()
    window.addEventListener(QUOTE_CART_EVENT, sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(QUOTE_CART_EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [pathname, services])

  useEffect(() => () => {
    if (commentTimer.current) window.clearTimeout(commentTimer.current)
  }, [])

  const removeFromCart = (slug: string) => {
    writeQuoteCart(cartSlugs.filter((item) => item !== slug))
  }

  // Escena 3D: robot flotante con seguimiento de cursor, parpadeo y saludo.
  useEffect(() => {
    if (isExcluded) return
    const mount = mountRef.current
    if (!mount) return

    let disposed = false
    let cleanup: (() => void) | undefined

    void (async () => {
      // Carga diferida: three.js + robot.glb (~750KB) se descargan al primer
      // gesto del usuario o tras ~8s, lo que ocurra primero, para no competir
      // con el render inicial ni con la interactividad de la página.
      await new Promise<void>((resolve) => {
        const events = ['pointerdown', 'pointermove', 'scroll', 'keydown'] as const
        let done = false
        const finish = () => {
          if (done) return
          done = true
          events.forEach((e) => window.removeEventListener(e, finish))
          window.clearTimeout(fallback)
          const ric = (window as Window & {
            requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => void
          }).requestIdleCallback
          if (ric) ric(() => resolve(), { timeout: 3000 })
          else window.setTimeout(resolve, 800)
        }
        events.forEach((e) => window.addEventListener(e, finish, { once: true, passive: true }))
        const fallback = window.setTimeout(finish, 8000)
      })
      if (disposed) return
      const [THREE, { GLTFLoader }, { RoomEnvironment }] = await Promise.all([
        import('three'),
        import('three/addons/loaders/GLTFLoader.js'),
        import('three/addons/environments/RoomEnvironment.js'),
      ])
      if (disposed || !mountRef.current) return

      const caja = mountRef.current
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      caja.appendChild(renderer.domElement)

      const scene = new THREE.Scene()
      scene.environment = new THREE.PMREMGenerator(renderer)
        .fromScene(new RoomEnvironment())
        .texture
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100)

      const ajustar = () => {
        const w = caja.clientWidth
        const h = caja.clientHeight
        renderer.setSize(w, h)
        camera.aspect = w / h
        camera.position.set(0, 1.5, 6.5 / Math.min(1, camera.aspect))
        camera.updateProjectionMatrix()
      }
      const resizeObserver = new ResizeObserver(ajustar)
      resizeObserver.observe(caja)
      ajustar()

      const mouse = new THREE.Vector2()
      const onPointerMove = (e: PointerEvent) => {
        mouse.x = THREE.MathUtils.clamp(
          (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2),
          -1,
          1
        )
        mouse.y = THREE.MathUtils.clamp(
          (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2),
          -1,
          1
        )
      }
      window.addEventListener('pointermove', onPointerMove, { passive: true })

      const reloj = new THREE.Timer()
      let saludoInicio = -10
      let saludoHasta = -10 // saluda al terminar la entrada
      let miradaHasta = 0 // al hacer clic, los ojos miran hacia el panel
      let fiestaHasta = 0 // celebración al agregar un servicio
      let accionActual: BubbleAction | null = null
      let accionInicio = -10

      new GLTFLoader().load(
        '/robotcito/robot.glb',
        (gltf) => {
          if (disposed) return
          const modelo = gltf.scene
          const robot = new THREE.Group()
          robot.add(modelo)
          scene.add(robot)
          scene.updateMatrixWorld(true)
          const entradaInicio = reloj.getElapsed()
          // Saludo animado cuando termina la entrada (~1.5s) + un respiro.
          saludoInicio = entradaInicio + 1.9
          saludoHasta = entradaInicio + 4.4

          function grupo(
            padre: THREE.Object3D,
            x: number,
            y: number,
            z: number,
            nombres: string[]
          ) {
            const g = new THREE.Group()
            g.position.set(x, y, z)
            padre.add(g)
            g.updateMatrixWorld(true)
            nombres.forEach((n) => {
              const p = modelo.getObjectByName(n)
              if (p) g.attach(p)
            })
            return g
          }

          const cabeza = grupo(robot, -0.06, 1.75, 0, ['cabeza', 'visor'])
          const ojos = ['ojo_izq', 'ojo_der'].map((n) => {
            const objeto = modelo.getObjectByName(n)
            if (!objeto) return null
            const c = new THREE.Box3()
              .setFromObject(objeto)
              .getCenter(new THREE.Vector3())
            const g = grupo(cabeza, 0, 0, 0, [])
            g.position.copy(cabeza.worldToLocal(c.clone()))
            g.updateMatrixWorld(true)
            g.attach(objeto)
            g.userData.base = g.position.clone()
            g.userData.cx = g.position.x
            g.userData.cy = g.position.y
            return g
          })
          const mano = grupo(robot, 0.69, 1.33, 0, [
            'brazo_der',
            'brazo_der_luz',
          ])
          const otra = grupo(robot, -0.46, 0.99, 0, [
            'brazo_izq',
            'brazo_izq_luz',
          ])
          const rayas = grupo(robot, 0.7, 2.48, 0, [
            'destello0',
            'destello1',
          ])
          const aros = ['aro0', 'aro1']
            .map((n) => modelo.getObjectByName(n))
            .filter((a): a is THREE.Object3D => Boolean(a))
          aros.forEach((a) => scene.attach(a))

          waveRef.current = () => {
            saludoInicio = reloj.getElapsed()
            saludoHasta = reloj.getElapsed() + 2.5
            miradaHasta = reloj.getElapsed() + 1.6
          }
          celebrateRef.current = () => {
            fiestaHasta = reloj.getElapsed() + 1.9
            saludoInicio = reloj.getElapsed()
            saludoHasta = reloj.getElapsed() + 1.9
            miradaHasta = reloj.getElapsed() + 1.4
          }
          if (pendingCelebration.current > Date.now()) celebrateRef.current()
          pendingCelebration.current = 0
          actionRef.current = (action: BubbleAction) => {
            accionActual = action
            accionInicio = reloj.getElapsed()
            if (action === 'wave') {
              saludoInicio = reloj.getElapsed()
              saludoHasta = reloj.getElapsed() + 2.2
            }
            if (action === 'point') miradaHasta = reloj.getElapsed() + 5
          }

          renderer.setAnimationLoop(() => {
            reloj.update()
            const t = reloj.getElapsed()
            const saluda = t >= saludoInicio && t < saludoHasta
            const fiesta = t < fiestaHasta
            const accion =
              accionActual && t - accionInicio < 5.5 ? accionActual : null
            // Entrada: el robot sube desde abajo, crece y se endereza.
            const entrada = Math.min(1, Math.max(0, (t - entradaInicio) / 1.5))
            const ease = 1 - Math.pow(1 - entrada, 3)
            robot.scale.setScalar(0.65 + 0.35 * ease)
            robot.rotation.x = (1 - ease) * 0.5
            robot.position.y =
              Math.sin(t * 2) * 0.06 +
              (1 - ease) * -1.6 +
              (fiesta ? Math.abs(Math.sin(t * 9)) * 0.22 : 0) +
              (accion === 'dance' ? Math.abs(Math.sin(t * 6)) * 0.08 : 0)
            const balanceo = fiesta
              ? Math.sin(t * 8) * 0.14
              : accion === 'dance'
                ? Math.sin(t * 6) * 0.12
                : 0
            robot.rotation.z += (balanceo - robot.rotation.z) * 0.2
            robot.rotation.y += (mouse.x * 0.25 - robot.rotation.y) * 0.05

            cabeza.rotation.y += (mouse.x * 0.4 - cabeza.rotation.y) * 0.08
            cabeza.rotation.x += (mouse.y * 0.25 - cabeza.rotation.x) * 0.08
            cabeza.rotation.z += ((accion === 'think' ? 0.18 : 0) - cabeza.rotation.z) * 0.1
            const parpadeo = t % 4 < 0.15 ? 0.1 : 1
            const miraPanel = t < miradaHasta
            ojos.forEach((o) => {
              if (!o) return
              // Al hacer clic mira hacia la izquierda (el panel de ayuda);
              // si no, sigue al cursor con suavizado.
              const tx = miraPanel
                ? o.userData.base.x - 0.045
                : o.userData.base.x + mouse.x * 0.05
              const ty = miraPanel
                ? o.userData.base.y + 0.012
                : o.userData.base.y - mouse.y * 0.03
              o.userData.cx = THREE.MathUtils.lerp(o.userData.cx, tx, 0.16)
              o.userData.cy = THREE.MathUtils.lerp(o.userData.cy, ty, 0.16)
              o.position.x = o.userData.cx
              o.position.y = o.userData.cy
              o.scale.x = saluda ? 1.12 : 1
              o.scale.y = parpadeo
            })

            // Manos según la acción activa
            let objetivo: number
            let objetivoOtra: number
            if (fiesta) {
              objetivo = -1.9 + Math.sin(t * 12) * 0.3
              objetivoOtra = -1.7 + Math.sin(t * 12 + 1) * 0.3
            } else if (accion === 'dance') {
              objetivo = Math.sin(t * 6) * 0.7
              objetivoOtra = Math.sin(t * 6 + Math.PI) * 0.7
            } else if (accion === 'think') {
              objetivo = -1.1 + Math.sin(t * 3) * 0.06
              objetivoOtra = Math.sin(t * 2 + 1) * 0.08
            } else if (accion === 'point') {
              objetivo = -1.45
              objetivoOtra = Math.sin(t * 2 + 1) * 0.08
            } else {
              objetivo = saluda ? Math.sin(t * 12) * 0.55 : Math.sin(t * 2) * 0.05
              objetivoOtra = saluda
                ? Math.sin(t * 12 + 0.7) * 0.45
                : Math.sin(t * 2 + 1) * 0.08
            }
            mano.rotation.z += (objetivo - mano.rotation.z) * 0.2
            otra.rotation.z += (objetivoOtra - otra.rotation.z) * 0.2

            rayas.visible = true
            rayas.scale.setScalar(
              1 + Math.sin(t * (saluda ? 12 : 3)) * (saluda ? 0.18 : 0.06)
            )
            aros.forEach((a, i) => {
              const s = 1 + Math.sin(t * 2 - i) * 0.06
              a.scale.set(s, 1, s)
            })
            renderer.render(scene, camera)
          })
        },
        undefined,
        () => {
          /* el robot es decorativo: si falla el GLB no mostramos error */
        }
      )

      cleanup = () => {
        renderer.setAnimationLoop(null)
        resizeObserver.disconnect()
        window.removeEventListener('pointermove', onPointerMove)
        renderer.dispose()
        caja.querySelector('canvas')?.remove()
      }
    })()

    return () => {
      disposed = true
      celebrateRef.current = null
      cleanup?.()
    }
  }, [isExcluded])

  // Cierra el desplegable al navegar entre páginas.
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // Comentario contextual al entrar a una página relevante.
  useEffect(() => {
    if (isExcluded || open || lastContextPath.current === pathname) return
    lastContextPath.current = pathname
    const comment = getContextComment(pathname, services)
    if (!comment) return
    setBubble(comment)
    actionRef.current(comment.action)
    suppressUntil.current = Date.now() + 9000
    window.setTimeout(
      () => setBubble((current) => (current === comment ? null : current)),
      6000
    )
  }, [pathname, isExcluded, open, services])

  // Burbuja de sugerencia rotativa cuando el chat está cerrado.
  useEffect(() => {
    if (isExcluded || open) return
    let index = 0
    const show = () => {
      if (Date.now() < suppressUntil.current) return
      let next: { text: string; action: BubbleAction }
      if (pathname === '/cotizador-servicios') {
        const cart = readQuoteCart()
        const missing = services.filter((s) => !cart.includes(s.slug))
        if (cart.length === 0) {
          next = { text: 'Marca los servicios que necesitas y te doy un rango al instante', action: 'point' }
        } else if (missing.length > 0 && cart.length < 8) {
          const pick = missing[Math.floor(Math.random() * missing.length)]
          const ideas: { text: string; action: BubbleAction }[] = [
            { text: `¿Y si agregamos ${pick.title.toLowerCase()}? Podrían combinar bien`, action: 'think' },
            { text: `Tip: ${pick.title.toLowerCase()} suele ir muy bien con lo que elegiste`, action: 'point' },
            { text: `¿Te animas a sumar ${pick.title.toLowerCase()} a tu cotización?`, action: 'dance' },
            { text: `Puedes cotizar hasta 8 servicios juntos. ¿Sumamos ${pick.title.toLowerCase()}?`, action: 'point' },
          ]
          next = ideas[index % ideas.length]
        } else {
          next = { text: 'Ya tienes 8 servicios (el máximo). ¡Define el alcance y envíala!', action: 'dance' }
        }
      } else {
        const productMatch = pathname.match(/^\/productos\/([^/]+)/)
        const productPool = productMatch ? productBubblePool(productMatch[1]) : []
        if (productPool.length > 0) {
          next = productPool[index % productPool.length]
        } else if (pathname === '/productos') {
          next = PRODUCTS_INDEX_BUBBLES[index % PRODUCTS_INDEX_BUBBLES.length]
        } else {
          next = BUBBLES[index % BUBBLES.length]
        }
      }
      index += 1
      setBubble(next)
      actionRef.current(next.action)
      window.setTimeout(() => setBubble(null), 6000)
    }
    const first = window.setTimeout(show, 8000)
    const interval = window.setInterval(show, 15000)
    return () => {
      window.clearTimeout(first)
      window.clearInterval(interval)
    }
  }, [isExcluded, open, pathname, services])

  // Al scrollear profundo, el robot suelta un comentario (una vez por sesión,
  // misma clave que usaba el antiguo popup modal).
  useEffect(() => {
    if (isExcluded) return
    let done = false
    try {
      done = sessionStorage.getItem('sparktree:engagement-popup') === '1'
    } catch {
      // Sin sessionStorage se muestra una vez por vista.
    }
    if (done) return

    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      if (scrollable <= 0 || window.scrollY / scrollable < 0.75) return
      try {
        sessionStorage.setItem('sparktree:engagement-popup', '1')
      } catch {
        // ignorar
      }
      window.removeEventListener('scroll', onScroll)
      const text =
        pathname === '/productos'
          ? '¿Ya viste los sistemas? ¿Cuál te llama la atención?'
          : '¿Te convencimos? Si te gustó lo que viste, conversemos'
      setBubble({ text, action: 'wave' })
      actionRef.current('wave')
      suppressUntil.current = Date.now() + 9000
      window.setTimeout(() => setBubble(null), 6000)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [isExcluded, pathname])

  if (isExcluded) return null

  function handleRobotClick() {
    waveRef.current()
    setOpen((prev) => !prev)
  }

  function handleRobotPress() {
    setTapId((n) => n + 1)
    btnRef.current?.animate(
      [
        { transform: 'scale(1)' },
        { transform: 'scale(0.88, 0.8)', offset: 0.35 },
        { transform: 'scale(1)' },
      ],
      { duration: 260, easing: 'ease-out' }
    )
  }

  return (
    <div className="fixed bottom-4 right-4 z-[75] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {/* Tarjeta de ayuda */}
      {open && (
        <div className="flex max-h-[calc(100dvh-11rem)] w-[min(19rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-border bg-card text-foreground shadow-[0_36px_80px_-30px_rgba(9,9,11,0.65)] animate-in fade-in slide-in-from-bottom-3 zoom-in-95 duration-200 sm:max-h-[calc(100dvh-14rem)]">
          <div className="relative overflow-hidden border-b border-white/10 bg-gradient-to-r from-[#1e293b] via-[#475569] to-[#64748b] px-4 py-3.5 text-white">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-8 -top-10 size-28 rounded-full bg-[#cbd5e1]/20 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-12 left-10 size-24 rounded-full bg-[#64748b]/20 blur-2xl"
            />
            <div className="relative flex items-center gap-3">
              <span className="relative grid size-11 shrink-0 place-items-center rounded-2xl border border-white/25 bg-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]">
                <Bot className="size-6" />
                <span className="absolute -bottom-1 -right-1 grid size-4 place-items-center rounded-full border-2 border-[#475569] bg-emerald-400">
                  <span className="size-1.5 rounded-full bg-[#1e293b]" />
                </span>
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-extrabold tracking-tight">
                  Asistente SparkTree
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-[11px] font-medium text-white/85">
                  <span className="relative flex size-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-70" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-emerald-300" />
                  </span>
                  En línea
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Cerrar asistente"
                className="grid size-8 shrink-0 place-items-center rounded-lg border border-white/20 bg-white/10 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
              >
                <X className="size-4" />
              </button>
            </div>
          </div>

          {comment && (
            <p
              key={confirmationId}
              role="status"
              className="shrink-0 bg-[#334155] px-4 py-2.5 text-xs font-semibold leading-5 text-white motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-1"
            >
              {comment}
            </p>
          )}
          <div className="min-h-0 max-h-[70vh] overflow-y-auto p-3">
            {/* Pestañas */}
            <div
              role="tablist"
              aria-label="Secciones del asistente"
              className="mb-3 grid grid-cols-2 gap-1 rounded-xl border border-border bg-muted/60 p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'help'}
                onClick={() => setTab('help')}
                className={cn(
                  'flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-[11px] font-bold transition-all duration-200',
                  tab === 'help'
                    ? 'bg-card text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <Bot className="size-3.5" />
                ¿En qué te ayudo?
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'quote'}
                onClick={() => setTab('quote')}
                className={cn(
                  'flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-[11px] font-bold transition-all duration-200',
                  tab === 'quote'
                    ? 'bg-card text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <ClipboardList className="size-3.5" />
                Mi cotización
                {cartItems.length > 0 && (
                  <span className="grid min-w-4 place-items-center rounded-full bg-red-500 px-1 text-[9px] font-extrabold leading-4 text-white shadow-sm">
                    {cartItems.length}
                  </span>
                )}
              </button>
            </div>

            {tab === 'quote' ? (
              cartItems.length === 0 ? (
                <div className="flex flex-col items-center rounded-xl border border-dashed border-border bg-muted/30 px-4 py-8 text-center">
                  <ClipboardList className="size-8 text-muted-foreground/50" />
                  <p className="mt-2 text-xs font-bold text-foreground">
                    Tu cotización está vacía
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                    Agrega servicios desde cualquier página y aparecerán aquí
                    para cotizarlos juntos.
                  </p>
                </div>
              ) : (
                <div className="overflow-hidden rounded-xl border border-[#334155]/25 bg-gradient-to-br from-[#334155]/[0.07] to-[#64748b]/[0.07]">
                  <ul className="max-h-56 space-y-0.5 overflow-y-auto p-1.5">
                    {cartItems.map((item) => (
                      <li
                        key={item.slug}
                        className="flex items-center gap-2 rounded-lg px-1.5 py-1.5 transition hover:bg-white/70"
                      >
                        <span className="grid size-7 shrink-0 place-items-center rounded-md bg-tint-blue text-blue-ink">
                          <ServiceCategoryIcon category={item.category} className="size-3.5" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[11px] font-bold text-foreground">
                            {item.title}
                          </span>
                          <span className="block truncate text-[10px] text-muted-foreground">
                            {item.category}
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.slug)}
                          aria-label={`Quitar ${item.title}`}
                          className="grid size-6 shrink-0 place-items-center rounded-full text-muted-foreground transition hover:bg-card hover:text-foreground"
                        >
                          <X className="size-3" />
                        </button>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/cotizador-servicios"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-center gap-1.5 border-t border-[#334155]/15 bg-[#334155] px-3 py-2.5 text-[11px] font-extrabold text-white transition hover:bg-[#1e293b]"
                  >
                    Ajustar alcance y cotizar ({cartItems.length}/8)
                    <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              )
            ) : (
              <>
                <p className="px-1 pb-2 text-xs font-semibold text-muted-foreground">
                  ¿En qué te ayudo hoy?
                </p>
                <ul className="space-y-1.5">
                  {SUGGESTIONS.map((item) => {
                    const Icon = item.icon
                    const inner = (
                      <>
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-tint-blue text-blue-ink transition-transform duration-300 group-hover/item:scale-110">
                          <Icon className="size-[18px]" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-xs font-bold text-foreground">
                            {item.label}
                          </span>
                          <span className="block truncate text-[11px] text-muted-foreground">
                            {item.hint}
                          </span>
                        </span>
                        <ArrowRight className="size-4 shrink-0 text-muted-foreground/50 transition-transform duration-300 group-hover/item:translate-x-1" />
                      </>
                    )
                    const className =
                      'group/item flex w-full items-center gap-3 rounded-xl border border-border bg-muted/40 px-3 py-3 text-left transition-all duration-200 hover:-translate-y-px hover:border-[#334155]/40 hover:bg-card hover:shadow-sm'
                    return item.external ? (
                      <li key={item.label}>
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={className}
                        >
                          {inner}
                        </a>
                      </li>
                    ) : (
                      <li key={item.label}>
                        <Link href={item.href} className={className}>
                          {inner}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </>
            )}
          </div>
        </div>
      )}

      {/* Robot + burbuja */}
      <div className="relative">
        {!open && (comment ?? bubble) && (
          <div
            key={confirmationId}
            role="status"
            className={cn(
              'absolute bottom-full right-0 z-10 mb-2 w-max max-w-[min(15rem,calc(100vw-2rem))] rounded-2xl rounded-br-md border px-3.5 py-2.5 text-xs font-semibold shadow-lg motion-safe:animate-in fade-in slide-in-from-bottom-2 duration-300',
              comment
                ? 'border-[#334155]/30 bg-[#334155] text-white'
                : 'border-border bg-card text-foreground'
            )}
          >
            {comment ?? bubble?.text}
            <span
              className={cn(
                'absolute -bottom-1.5 right-6 size-3 rotate-45 border-b border-r',
                comment ? 'border-[#334155]/30 bg-[#334155]' : 'border-border bg-card'
              )}
            />
          </div>
        )}

        <button
          type="button"
          ref={btnRef}
          data-quote-robot=""
          onPointerDown={handleRobotPress}
          onClick={handleRobotClick}
          aria-label={open ? 'Cerrar asistente' : 'Abrir asistente SparkTree'}
          aria-expanded={open}
          className="group relative block h-32 w-32 cursor-pointer animate-in fade-in slide-in-from-bottom-6 zoom-in-90 duration-700 sm:h-40 sm:w-40"
        >
          {/* Halo sutil */}
          <span className="absolute inset-3 rounded-full bg-gradient-to-br from-[#334155]/20 to-[#64748b]/15 blur-lg transition-opacity group-hover:opacity-100" />
          {tapId > 0 && (
            <span
              key={tapId}
              aria-hidden="true"
              className="robot-ripple pointer-events-none absolute inset-1 rounded-full border-2 border-[#64748b]/70 animate-[robot-ripple_420ms_ease-out_forwards]"
            />
          )}
          <div
            ref={mountRef}
            className="absolute inset-0 [&>canvas]:h-full [&>canvas]:w-full"
          />
        </button>
      </div>
    </div>
  )
}
