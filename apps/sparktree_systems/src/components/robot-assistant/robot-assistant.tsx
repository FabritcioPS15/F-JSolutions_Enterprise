'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import type * as THREE from 'three'
import {
  AppWindow,
  ArrowRight,
  Bot,
  Code2,
  FileText,
  Globe,
  Mail,
  Server,
  ShoppingCart,
  Wrench,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { FaWhatsapp } from 'react-icons/fa'
import { EMPRESA } from '@/lib/constants'

const serviceIcons = [Globe, AppWindow, ShoppingCart, Code2, Wrench, Server]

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

const BUBBLES = [
  '¿Necesitas una página web?',
  '¿Y si automatizamos tu negocio?',
  'Hablemos por WhatsApp',
  'Puedo ayudarte a cotizar',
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

export function RobotAssistant() {
  const pathname = usePathname()
  const mountRef = useRef<HTMLDivElement>(null)
  const waveRef = useRef<() => void>(() => {})
  const [open, setOpen] = useState(false)
  const [bubble, setBubble] = useState<string | null>(null)

  const isExcluded =
    pathname.startsWith('/portal') ||
    pathname.startsWith('/login') ||
    pathname.startsWith('/registro')

  // Escena 3D: robot flotante con seguimiento de cursor, parpadeo y saludo.
  useEffect(() => {
    if (isExcluded) return
    const mount = mountRef.current
    if (!mount) return

    let disposed = false
    let cleanup: (() => void) | undefined

    void (async () => {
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

      const reloj = new THREE.Clock()
      let saludoHasta = 1.2 // saluda apenas aparece
      let miradaHasta = 0 // al hacer clic, los ojos miran hacia el panel

      new GLTFLoader().load(
        '/robotcito/robot.glb',
        (gltf) => {
          if (disposed) return
          const modelo = gltf.scene
          const robot = new THREE.Group()
          robot.add(modelo)
          scene.add(robot)
          scene.updateMatrixWorld(true)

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
            saludoHasta = reloj.elapsedTime + 2.5
            miradaHasta = reloj.elapsedTime + 1.6
          }

          renderer.setAnimationLoop(() => {
            reloj.getDelta()
            const t = reloj.elapsedTime
            const saluda = t < saludoHasta
            robot.position.y = Math.sin(t * 2) * 0.06
            robot.rotation.y += (mouse.x * 0.25 - robot.rotation.y) * 0.05

            cabeza.rotation.y += (mouse.x * 0.4 - cabeza.rotation.y) * 0.08
            cabeza.rotation.x += (mouse.y * 0.25 - cabeza.rotation.x) * 0.08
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

            const objetivo = saluda ? Math.sin(t * 10) * 0.35 : Math.sin(t * 2) * 0.05
            mano.rotation.z += (objetivo - mano.rotation.z) * 0.2
            otra.rotation.z = Math.sin(t * 2 + 1) * 0.08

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
      cleanup?.()
    }
  }, [isExcluded])

  // Burbuja de sugerencia rotativa cuando el chat está cerrado.
  useEffect(() => {
    if (isExcluded || open) return
    let index = 0
    const show = () => {
      setBubble(BUBBLES[index % BUBBLES.length])
      index += 1
      window.setTimeout(() => setBubble(null), 4200)
    }
    const first = window.setTimeout(show, 6000)
    const interval = window.setInterval(show, 11000)
    return () => {
      window.clearTimeout(first)
      window.clearInterval(interval)
    }
  }, [isExcluded, open])

  if (isExcluded) return null

  function handleRobotClick() {
    waveRef.current()
    setOpen((prev) => !prev)
  }

  return (
    <div className="fixed bottom-4 right-4 z-[75] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {/* Tarjeta de ayuda */}
      {open && (
        <div className="w-[min(19rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-border bg-card text-foreground shadow-[0_36px_80px_-30px_rgba(10,28,46,0.65)] animate-in fade-in slide-in-from-bottom-3 zoom-in-95 duration-200">
          <div className="relative overflow-hidden border-b border-white/10 bg-gradient-to-r from-[#0B3B4A] via-[#0F766E] to-[#14B8A6] px-4 py-3.5 text-white">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-8 -top-10 size-28 rounded-full bg-[#75D7E8]/20 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-12 left-10 size-24 rounded-full bg-[#00B8D9]/20 blur-2xl"
            />
            <div className="relative flex items-center gap-3">
              <span className="relative grid size-11 shrink-0 place-items-center rounded-2xl border border-white/25 bg-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]">
                <Bot className="size-6" />
                <span className="absolute -bottom-1 -right-1 grid size-4 place-items-center rounded-full border-2 border-[#0F766E] bg-emerald-400">
                  <span className="size-1.5 rounded-full bg-[#06251F]" />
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
                  En línea · Respuesta inmediata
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

          <div className="p-3">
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
                  'group/item flex w-full items-center gap-3 rounded-xl border border-border bg-muted/40 px-3 py-3 text-left transition-all duration-200 hover:-translate-y-px hover:border-[#1769AA]/40 hover:bg-card hover:shadow-sm'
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
          </div>
        </div>
      )}

      {/* Robot + burbuja */}
      <div className="relative">
        {!open && bubble && (
          <div className="absolute bottom-full right-0 z-10 mb-2 max-w-[13rem] rounded-2xl rounded-br-md border border-border bg-card px-3.5 py-2.5 text-xs font-semibold text-foreground shadow-lg animate-in fade-in slide-in-from-bottom-2 duration-300">
            {bubble}
            <span className="absolute -bottom-1.5 right-6 size-3 rotate-45 border-b border-r border-border bg-card" />
          </div>
        )}

        <button
          type="button"
          onClick={handleRobotClick}
          aria-label={open ? 'Cerrar asistente' : 'Abrir asistente SparkTree'}
          aria-expanded={open}
          className="group relative block h-32 w-32 cursor-pointer sm:h-40 sm:w-40"
        >
          {/* Halo sutil */}
          <span className="absolute inset-3 rounded-full bg-gradient-to-br from-[#1769AA]/20 to-[#00B8D9]/15 blur-lg transition-opacity group-hover:opacity-100" />
          <div
            ref={mountRef}
            className="absolute inset-0 [&>canvas]:h-full [&>canvas]:w-full"
          />
        </button>
      </div>
    </div>
  )
}
