'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import type * as THREE from 'three'
import {
  ArrowUpRight,
  Bot,
  Briefcase,
  LayoutGrid,
  Mail,
  Rocket,
  Search,
  X,
} from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { cn } from '@/lib/utils'

const WHATSAPP_URL = 'https://wa.me/51958077827'

const BUBBLES: { text: string; href: string; external?: boolean }[] = [
  { text: '¿Necesitas una web que venda?', href: '/services/web' },
  {
    text: 'Hablemos por WhatsApp',
    href: WHATSAPP_URL,
    external: true,
  },
  { text: '¿Y si tu marca destacara más?', href: '/services/branding' },
  { text: 'Puedo ayudarte a cotizar', href: '/contact' },
  { text: '¿Buscas posicionarte en Google?', href: '/services/seo' },
]

const SUGGESTIONS = [
  {
    icon: FaWhatsapp,
    label: 'Hablar por WhatsApp',
    hint: 'Respuesta directa de nuestro equipo',
    href: WHATSAPP_URL,
    external: true,
  },
  {
    icon: Rocket,
    label: 'Ver servicios',
    hint: 'Web, SEO, branding, IA y más',
    href: '/services',
  },
  {
    icon: LayoutGrid,
    label: 'Ver portfolio',
    hint: 'Proyectos reales de clientes',
    href: '/portfolio',
  },
  {
    icon: Mail,
    label: 'Contacto directo',
    hint: 'Escríbenos y te respondemos',
    href: '/contact',
  },
]

const CONVINCE_BUBBLES = [
  '¿Te llegamos a convencer?',
  '¿Qué te pareció?',
  '¿Te animas a dar el siguiente paso?',
  '¿Hablamos de tu proyecto?',
  '¿Qué opinas de lo que viste?',
]

const SERVICE_ICONS = [Rocket, Search, Briefcase, Bot]

// Mallas de la cabeza (mismo set que el visor de referencia): solo estas
// siguen al cursor; el cuerpo no se mueve.
const HEAD_PARTS = new Set(
  'Nuca Nariz Ajuste Ojo Mechon Auricular Rostro Pupila Flequillo Ceja Montura Puente Cabello Patilla Sonrisa Gafas Luz Parpado Diadema Iris'.split(
    ' '
  )
)

export function StudioAssistant() {
  const pathname = usePathname()
  const mountRef = useRef<HTMLDivElement>(null)
  const btnRef = useRef<HTMLButtonElement>(null)
  const jumpRef = useRef<() => void>(() => {})
  const waveAfterStand = useRef<() => void>(() => {})
  const [open, setOpen] = useState(false)
  const [bubble, setBubble] = useState<{
    text: string
    href: string | null
    external?: boolean
  } | null>(null)
  const [tapId, setTapId] = useState(0)
  const [serviceIconIndex, setServiceIconIndex] = useState(0)
  const specialBubbleUntil = useRef(0)
  const convincedShownFor = useRef<string | null>(null)

  const isExcluded = pathname.startsWith('/admin')

  // Ícono rotativo para el ítem de servicios
  useEffect(() => {
    const timer = setInterval(
      () => setServiceIconIndex((i) => (i + 1) % SERVICE_ICONS.length),
      2200
    )
    return () => clearInterval(timer)
  }, [])

  // Cierra el panel al navegar
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // Burbuja ambiental cuando el chat está cerrado
  useEffect(() => {
    if (isExcluded || open) return
    let index = 0
    const show = () => {
      // No pisar una burbuja especial (ej. la de "¿te convencimos?")
      if (Date.now() < specialBubbleUntil.current) return
      setBubble(BUBBLES[index % BUBBLES.length])
      index += 1
      window.setTimeout(() => setBubble(null), 6000)
      // A veces reacciona con la mano al soltar su comentario
      if (Math.random() < 0.5) {
        window.setTimeout(() => jumpRef.current(), 500)
      }
    }
    const first = window.setTimeout(show, 9000)
    const interval = window.setInterval(show, 15000)
    return () => {
      window.clearTimeout(first)
      window.clearInterval(interval)
    }
  }, [isExcluded, open])

  // Saludos espontáneos: cada ~26s detiene lo que hace y saluda.
  useEffect(() => {
    if (isExcluded) return
    const timer = window.setInterval(() => jumpRef.current(), 26000)
    return () => window.clearInterval(timer)
  }, [isExcluded])

  // Al scrollear suficiente, pregunta si la página convenció (una vez por página).
  useEffect(() => {
    if (isExcluded) return
    const onScroll = () => {
      if (convincedShownFor.current === pathname || open) return
      const max =
        document.documentElement.scrollHeight - window.innerHeight
      if (max > 400 && window.scrollY > max * 0.6) {
        convincedShownFor.current = pathname
        specialBubbleUntil.current = Date.now() + 7000
        const frase = CONVINCE_BUBBLES[
          Math.floor(Math.random() * CONVINCE_BUBBLES.length)
        ]
        setBubble({ text: frase, href: null })
        window.setTimeout(() => setBubble(null), 7000)
        window.setTimeout(() => jumpRef.current(), 400)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [isExcluded, pathname, open])

  // Escena 3D del personaje
  useEffect(() => {
    if (isExcluded) return
    const mount = mountRef.current
    if (!mount) return

    let disposed = false
    let cleanup: (() => void) | undefined

    void (async () => {
      // Espera ~1.5s para no competir con la carga inicial.
      await new Promise<void>((resolve) => window.setTimeout(resolve, 1500))
      if (disposed) return

      const THREE = await import('three')
      const { GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js')
      const { RoomEnvironment } = await import(
        'three/addons/environments/RoomEnvironment.js'
      )
      if (disposed || !mountRef.current) return

      const caja = mountRef.current
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      renderer.toneMappingExposure = 1.05
      caja.appendChild(renderer.domElement)

      const scene = new THREE.Scene()
      const pmrem = new THREE.PMREMGenerator(renderer)
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture

      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50)

      const resize = () => {
        const w = caja.clientWidth || 160
        const h = caja.clientHeight || 160
        renderer.setSize(w, h, false)
        camera.aspect = w / h
        camera.updateProjectionMatrix()
      }
      resize()
      const resizeObserver = new ResizeObserver(resize)
      resizeObserver.observe(caja)

      // Head-tracking: objetivo de rotación de la cabeza según el cursor.
      const head = { x: 0, y: 0, tx: 0, ty: 0 }
      let headReturnTimer: number | undefined
      const onPointerMove = (event: PointerEvent) => {
        const rect = btnRef.current?.getBoundingClientRect()
        if (rect) {
          const cx = rect.left + rect.width / 2
          const cy = rect.top + rect.height * 0.45
          const dx = (event.clientX - cx) / 240
          const dy = (event.clientY - cy) / 240
          head.tx = 0.5 * Math.tanh(dx * 1.5)
          head.ty = 0.2 * Math.tanh(dy * 1.5)
        }
        if (event.pointerType === 'touch') {
          window.clearTimeout(headReturnTimer)
          headReturnTimer = window.setTimeout(() => {
            head.tx = 0
            head.ty = 0
          }, 1500)
        }
      }
      const onPointerLeave = () => {
        head.tx = 0
        head.ty = 0
      }
      window.addEventListener('pointermove', onPointerMove, { passive: true })
      window.addEventListener('pointerleave', onPointerLeave)

      const reloj = new THREE.Clock()
      let saltoInicio = -10 // click: pequeño salto de alegría
      let entradaInicio = -10
      let personita: THREE.Object3D | null = null
      let centro = new THREE.Vector3()
      let mixer: THREE.AnimationMixer | null = null
      let waveAction: THREE.AnimationAction | null = null
      let saludoHecho = false

      new GLTFLoader().load(
        '/Sumi-3D/Sumi.glb',
        (gltf) => {
          if (disposed) return
          const modelo = gltf.scene
          personita = new THREE.Group()
          personita.add(modelo)
          scene.add(personita)
          scene.updateMatrixWorld(true)

          // Encuadre del CUERPO: se excluye el subárbol "Saludo" (brazo
          // levantado) para que el personaje llene el marco y no se vea chico.
          const saludoNode = modelo.getObjectByName('Saludo')
          const padreSaludo = saludoNode?.parent ?? null
          if (saludoNode && padreSaludo) padreSaludo.remove(saludoNode)
          scene.updateMatrixWorld(true)
          const caja3 = new THREE.Box3().setFromObject(modelo)
          if (saludoNode && padreSaludo) {
            padreSaludo.add(saludoNode)
            scene.updateMatrixWorld(true)
          }
          const tam = caja3.getSize(new THREE.Vector3())
          centro = caja3.getCenter(new THREE.Vector3())
          const fovRad = (camera.fov * Math.PI) / 180
          // Headroom extra arriba del modelo: la burbuja de texto flota sobre
          // el avatar y necesita espacio visual sin "cortar" al personaje.
          const headroom = tam.y * 0.06
          const distY = ((tam.y + headroom) * 0.5) / Math.tan(fovRad / 2)
          const distX =
            (tam.x * 0.5) / (Math.tan(fovRad / 2) * camera.aspect)
          const distancia = Math.max(distY, distX) * 1.22
          const focoY = centro.y - tam.y * 0.02
          camera.position.set(centro.x, focoY, centro.z + distancia)
          camera.lookAt(centro.x, focoY, centro.z)

          // Head-tracking: reagrupa las mallas de la cabeza bajo un pivote
          // en el cuello (0, 0.963, 0 en coords glTF) para rotar solo la
          // cabeza con el cursor sin mover el cuerpo.
          let cabezaPivot: THREE.Group | null = null
          const cabezaParts: THREE.Object3D[] = []
          modelo.traverse((obj) => {
            // GLTFLoader sanea los nombres: "Ojo.001" llega como "Ojo001".
            const base = obj.name.replace(/\d+$/, '')
            if ((obj as THREE.Mesh).isMesh && HEAD_PARTS.has(base)) {
              cabezaParts.push(obj)
            }
          })
          if (cabezaParts.length > 0) {
            cabezaPivot = new THREE.Group()
            cabezaPivot.rotation.order = 'YXZ'
            cabezaPivot.position
              .set(0, 0.963, 0)
              .applyMatrix4(modelo.matrix)
            personita.add(cabezaPivot)
            scene.updateMatrixWorld(true)
            cabezaParts.forEach((part) => cabezaPivot?.attach(part))
            scene.updateMatrixWorld(true)
          }

          entradaInicio = reloj.elapsedTime

          // Animación "Saludar" incluida en el GLB: saludo al pararse y al hacer clic.
          if (gltf.animations.length > 0) {
            mixer = new THREE.AnimationMixer(modelo)
            waveAction = mixer.clipAction(gltf.animations[0])
            waveAction.setLoop(THREE.LoopOnce, 1)
            waveAction.clampWhenFinished = true
          }
          jumpRef.current = () => {
            waveAction?.reset().play()
          }
          waveAfterStand.current = () => {
            waveAction?.reset().play()
          }

          renderer.setAnimationLoop(() => {
            const delta = reloj.getDelta()
            const t = reloj.elapsedTime
            if (!personita) return
            mixer?.update(delta)

            // Al terminar de pararse, saluda una vez.
            if (!saludoHecho && entradaInicio >= 0 && t - entradaInicio >= 1.9) {
              saludoHecho = true
              waveAfterStand.current()
            }

            // "Se levanta": empieza agachado (como sentado) y se estira
            // hasta pararse, con un pequeño rebote. Luego respira en idle.
            const entrada = Math.min(
              1,
              Math.max(0, (t - entradaInicio) / 1.9)
            )
            const c1 = 1.70158
            const easeBack =
              1 +
              (c1 + 1) * Math.pow(entrada - 1, 3) +
              c1 * Math.pow(entrada - 1, 2)
            const progreso = Math.min(1.15, Math.max(0, easeBack))
            const resp = 1 + Math.sin(t * 2) * 0.008
            personita.scale.set(
              (1.3 - 0.3 * Math.min(1, progreso)) * resp,
              (0.45 + 0.55 * progreso) * resp,
              (1.3 - 0.3 * Math.min(1, progreso)) * resp
            )
            personita.rotation.x = (1 - progreso) * 0.4

            // Flote + balanceo suave (el seguimiento del cursor es solo
            // en la cabeza, ver abajo).
            const salto =
              t - saltoInicio < 0.9
                ? Math.sin(((t - saltoInicio) / 0.9) * Math.PI) * 0.35
                : 0
            personita.position.y = Math.sin(t * 1.6) * 0.05 + salto

            // Balanceo suave del cuerpo (sin seguir al cursor).
            personita.rotation.z +=
              (Math.sin(t * 1.2) * 0.04 - personita.rotation.z) * 0.08
            personita.rotation.y +=
              (Math.sin(t * 0.8) * 0.05 - personita.rotation.y) * 0.05
            personita.rotation.x = (1 - progreso) * 0.4

            // Solo la cabeza sigue al cursor (pivot en el cuello).
            if (cabezaPivot) {
              const k = 1 - Math.exp(-delta / 0.105)
              head.x += (head.tx - head.x) * k
              head.y += (head.ty - head.y) * k
              cabezaPivot.rotation.y = head.x
              cabezaPivot.rotation.x = head.y
            }

            renderer.render(scene, camera)
          })
        },
        undefined,
        () => {
          /* el personaje es decorativo: si falla el GLB no mostramos error */
        }
      )

      cleanup = () => {
        renderer.setAnimationLoop(null)
        resizeObserver.disconnect()
        window.removeEventListener('pointermove', onPointerMove)
        window.removeEventListener('pointerleave', onPointerLeave)
        window.clearTimeout(headReturnTimer)
        renderer.dispose()
        caja.querySelector('canvas')?.remove()
      }
    })()

    return () => {
      disposed = true
      cleanup?.()
    }
  }, [isExcluded])

  function handlePress() {
    setTapId((n) => n + 1)
    btnRef.current?.animate(
      [
        { transform: 'scale(1)' },
        { transform: 'scale(0.9, 0.85)', offset: 0.35 },
        { transform: 'scale(1)' },
      ],
      { duration: 240, easing: 'ease-out' }
    )
  }

  function handleClick() {
    handlePress()
    jumpRef.current()
    setOpen((prev) => !prev)
  }

  if (isExcluded) return null

  const ServiceIcon = SERVICE_ICONS[serviceIconIndex]

  return (
    <div className="fixed bottom-7 right-4 z-[75] flex flex-col items-end gap-3 sm:bottom-10 sm:right-6">
      {/* Panel de ayuda: burbuja de chat sobre la cabeza del avatar */}
      {open && (
        <div className="relative w-[min(20rem,calc(100vw-2rem))] animate-in fade-in slide-in-from-bottom-4 zoom-in-95 duration-200">
          <div className="overflow-hidden rounded-3xl border border-emerald-900/10 bg-white text-slate-800 shadow-[0_30px_70px_-18px_rgba(6,78,59,0.4)]">
            {/* Header tipo chat */}
            <div className="flex items-center gap-3 border-b border-slate-100 bg-gradient-to-r from-emerald-600 to-teal-500 px-4 py-3 text-white">
              <span className="relative grid size-10 shrink-0 place-items-center rounded-2xl bg-white/15 shadow-inner">
                <Bot className="size-5" />
                <span className="absolute -bottom-1 -right-1 grid size-4 place-items-center rounded-full border-2 border-emerald-600 bg-emerald-300">
                  <span className="size-1.5 rounded-full bg-emerald-900" />
                </span>
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-extrabold tracking-tight">Sumi</p>
                <p className="flex items-center gap-1.5 text-[11px] text-emerald-50/90">
                  <span className="relative flex size-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-200 opacity-70" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-emerald-200" />
                  </span>
                  En línea · Asistente SparkTree
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Cerrar asistente"
                className="grid size-8 shrink-0 place-items-center rounded-full bg-white/15 transition hover:bg-white/25"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Sugerencias en grid 2×2 */}
            <div className="grid grid-cols-2 gap-2 p-3">
              {SUGGESTIONS.map((item, i) => {
                const isService = item.label === 'Ver servicios'
                const ItemIcon = isService ? ServiceIcon : item.icon
                const inner = (
                  <>
                    <span className="grid size-9 place-items-center rounded-xl bg-emerald-50 text-emerald-700 transition group-hover:bg-emerald-600 group-hover:text-white">
                      <ItemIcon
                        className={cn(
                          'size-4',
                          isService && 'animate-in zoom-in-50 fade-in duration-300'
                        )}
                      />
                    </span>
                    <span className="text-left">
                      <span className="block text-[12px] font-bold leading-tight">
                        {item.label}
                      </span>
                      <span className="block text-[10px] leading-tight text-slate-400">
                        {item.hint}
                      </span>
                    </span>
                  </>
                )
                const cls =
                  'group flex animate-in fade-in slide-in-from-bottom-2 items-center gap-2.5 rounded-2xl border border-slate-100 bg-slate-50/60 p-2.5 transition duration-200 hover:border-emerald-200 hover:bg-emerald-50/60 active:scale-95'
                const style = { animationDelay: `${i * 70}ms` }
                return item.external ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cls}
                    style={style}
                  >
                    {inner}
                  </a>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={cls}
                    style={style}
                  >
                    {inner}
                  </Link>
                )
              })}
            </div>

            <p className="border-t border-slate-100 px-4 py-2 text-center text-[10px] font-semibold text-slate-400">
              SparkTree Studio · Marketing digital en Lima
            </p>
          </div>

          {/* Cola de la burbuja apuntando a la cabeza */}
          <span
            aria-hidden="true"
            className="absolute -bottom-2 right-9 size-4 rotate-45 rounded-br-lg border-b border-r border-emerald-900/10 bg-white"
          />
        </div>
      )}

      {/* Burbuja ambiental: mensaje de chat sobre la cabeza */}
      {bubble && !open && (
        <div className="relative mb-2 mr-1 w-fit max-w-[17.5rem]">
          <div className="bubble-in">
            <div className="bubble-float relative">
              <div className="flex items-end gap-2">
                <BubbleCard bubble={bubble} />
              </div>
              {/* Cola apuntando hacia la cabeza del avatar */}
              <span
                aria-hidden="true"
                className="absolute -bottom-1.5 right-8 size-3 rotate-45 rounded-br-sm border-b border-r border-slate-200/70 bg-white/95"
              />
            </div>
          </div>
        </div>
      )}

      {/* Personaje 3D */}
      <button
        type="button"
        ref={btnRef}
        onPointerDown={handlePress}
        onClick={handleClick}
        aria-label={open ? 'Cerrar asistente' : 'Abrir asistente SparkTree Studio'}
        aria-expanded={open}
        className={cn(
          'group relative block h-36 w-36 cursor-pointer animate-in fade-in slide-in-from-bottom-6 zoom-in-90 duration-700 sm:h-44 sm:w-44',
        )}
      >
        {/* Sombra de suelo */}
        <span className="pointer-events-none absolute -bottom-1 left-1/2 h-3 w-24 -translate-x-1/2 rounded-full bg-slate-900/15 blur-md" />
        {tapId > 0 && (
          <span
            key={tapId}
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 rounded-full border-2 border-emerald-400/70"
            style={{ animation: 'robot-ripple 420ms ease-out forwards' }}
          />
        )}
        <div
          ref={mountRef}
          className="absolute inset-0 [&>canvas]:h-full [&>canvas]:w-full"
        />
      </button>
    </div>
  )
}

function BubbleCard({
  bubble,
}: {
  bubble: { text: string; href: string | null; external?: boolean }
}) {
  const card = (
    <div
      className={cn(
        'group rounded-2xl rounded-bl-md border border-slate-200/70 bg-white/95 px-3.5 py-2.5 shadow-[0_14px_32px_-14px_rgba(15,23,42,0.4)] backdrop-blur-sm transition',
        bubble.href &&
          'cursor-pointer hover:border-emerald-300 hover:bg-emerald-50/80'
      )}
    >
      <p className="text-[11px] font-bold text-emerald-600">Sumi</p>
      <p className="mt-0.5 flex items-center gap-1 text-[14px] font-medium leading-snug text-slate-700">
        {bubble.text}
        {bubble.href && (
          <ArrowUpRight className="size-3.5 shrink-0 text-emerald-500 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
        )}
      </p>
    </div>
  )
  if (!bubble.href) return card
  return bubble.external ? (
    <a href={bubble.href} target="_blank" rel="noopener noreferrer">
      {card}
    </a>
  ) : (
    <Link href={bubble.href}>{card}</Link>
  )
}
