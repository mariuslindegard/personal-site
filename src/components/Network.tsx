import { useEffect, useRef } from 'react'
import type { ProjectId } from '../i18n/translations'

type Point = { x: number; y: number }
type Packet = {
  path: Point[]
  distance: number
  speed: number
  highlight: boolean
  routed: boolean
}

const cell = 36
const random = (n: number) => Math.floor(Math.random() * n)
const snap = (n: number) => Math.round(n / cell) * cell

// A short walk on the same lattice as the background. Move either vertically or
// horizontally at each hop, biasing idle packets to keep travelling straight.
function wander(width: number, height: number): Point[] {
  let x = Math.random() < .5 ? random(6) * cell : snap(width) - random(6) * cell
  let y = random(Math.ceil(height / cell)) * cell
  const path = [{ x, y }]
  let axis = random(2)
  for (let i = 0; i < 9; i++) {
    if (Math.random() < .35) axis = 1 - axis
    if (axis) x += x < width / 2 ? cell : -cell
    else y += path[0].y < height / 2 ? cell : -cell
    path.push({ x, y })
  }
  return path
}

function route(from: Point, to: Point) {
  const path = [from]
  let { x, y } = from
  while (x !== to.x || y !== to.y) {
    const dx = to.x - x
    const dy = to.y - y
    if (Math.random() * (Math.abs(dx) + Math.abs(dy)) < Math.abs(dx)) x += Math.sign(dx) * cell
    else y += Math.sign(dy) * cell
    path.push({ x, y })
  }
  return path
}

function position({ path }: Packet, distance: number) {
  const index = Math.floor(distance)
  const a = path[index]
  const b = path[index + 1] ?? a
  return { x: a.x + (b.x - a.x) * (distance - index), y: a.y + (b.y - a.y) * (distance - index) }
}

function simulate(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let width = 0, height = 0, frame = 0, previous = 0
  let packets: Packet[] = []

  function idle(): Packet {
    return { path: wander(width, height), speed: .55 + Math.random() * .65, distance: 0, highlight: Math.random() < .32, routed: false }
  }

  function send(point: Point) {
    if (document.hidden || reduced.matches) return
    const target = { x: snap(point.x), y: snap(point.y) }
    const distance = (p: Point) => Math.abs(p.x - target.x) + Math.abs(p.y - target.y)
    let start = { x: target.x + (target.x > width / 2 ? 4 : -4) * cell, y: target.y - cell }
    let closest = Infinity
    for (const packet of packets) {
      const node = packet.path[Math.floor(packet.distance)]
      const d = distance(node)
      if (!packet.routed && d >= cell * 2 && d <= 8 * cell && d < closest) {
        start = node
        closest = d
      }
    }
    if (packets.length > 24) return
    const path = route(start, target)
    packets.push({ path, distance: 0, speed: path.length / .82, routed: true, highlight: true })
  }

  function draw(now: number) {
    if (now - previous >= 1000 / 30) {
      const dt = Math.min((now - previous) / 1000, .1)
      previous = now
      ctx.clearRect(0, 0, width, height)
      for (let i = packets.length - 1; i >= 0; i--) {
        const packet = packets[i]
        packet.distance += dt * packet.speed
        const { distance, path, highlight, routed } = packet
        const remaining = path.length - 1 - distance
        if (remaining < 0) {
          if (routed) packets.splice(i, 1)
          else packets[i] = idle()
          continue
        }
        const head = position(packet, distance)
        // Keep the centre of the reading column clear.
        const gutter = Math.min(head.x, width - head.x)
        const opacity = Math.max(.07, Math.min(1, 1 - gutter / Math.max(width * .09, (width - 915) / 2)))
        ctx.globalAlpha = routed ? .85 : opacity * Math.min(1, distance, remaining) * .75
        ctx.fillStyle = ctx.strokeStyle = highlight ? '#ff9d50' : '#5688b6'
        ctx.fillRect(head.x-2, head.y-2, 4, 4)
        ctx.globalAlpha *= .42
        ctx.beginPath()
        ctx.moveTo(head.x, head.y)
        for (let j = 1; j <= 20; j++) {
          const p = position(packet, Math.max(0, distance - j * .12))
          ctx.lineTo(p.x, p.y)
        }
        ctx.stroke()
        if (routed && remaining < 1.5) {
          const end = path[path.length - 1]
          ctx.globalAlpha = remaining / 2
          ctx.beginPath()
          ctx.arc(end.x, end.y, 14 - remaining * 8, 0, Math.PI * 2)
          ctx.stroke()
        }
      }
    }
    frame = requestAnimationFrame(draw)
  }

  function reset() {
    cancelAnimationFrame(frame)
    width = canvas.clientWidth
    height = canvas.clientHeight
    const scale = Math.min(window.devicePixelRatio, 2)
    canvas.width = width * scale
    canvas.height = height * scale
    ctx.scale(scale, scale)
    packets = Array.from({ length: width < 700 ? 5 : 14 }, () => ({ ...idle(), distance: Math.random() * 8 }))
    if (!reduced.matches && !document.hidden) frame = requestAnimationFrame(draw)
  }
  reset()
  document.addEventListener('visibilitychange', reset)
  reduced.addEventListener('change', reset)
  window.addEventListener('resize', reset)
  return {
    send,
    dispose() {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', reset)
      document.removeEventListener('visibilitychange', reset)
      reduced.removeEventListener('change', reset)
      ctx.clearRect(0, 0, width, height)
    },
  }
}

export default function Network({ active, paused }: { active: ProjectId | null; paused: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const network = useRef<ReturnType<typeof simulate> | null>(null)
  useEffect(() => {
    const node = canvas.current
    const ctx = node?.getContext('2d')
    if (!node || !ctx || paused) return
    const sim = simulate(node, ctx)
    network.current = sim
    return () => {
      sim.dispose()
      network.current = null
    }
  }, [paused])

  useEffect(() => {
    if (!active) return
    const timer = window.setTimeout(() => {
      const rect = document.getElementById('toggle-' + active)?.getBoundingClientRect()
      if (rect && rect.bottom > 0 && rect.top < window.innerHeight) {
        network.current?.send({ x: Math.max(cell, rect.left - 12), y: rect.top + rect.height / 2 })
      }
    }, 320)
    return () => clearTimeout(timer)
  }, [active])

  return <canvas className="network" ref={canvas} aria-hidden="true" />
}
