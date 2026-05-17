import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { motion } from 'framer-motion'
import { Float, OrbitControls, MeshTransmissionMaterial, Environment } from '@react-three/drei'
import * as THREE from 'three'

function JadeModel() {
  const meshRef = useRef()

  useFrame((state) => {
    if (!meshRef.current) return

    meshRef.current.rotation.y = state.clock.elapsedTime * 0.4
    meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.6) * 0.15
  })

  return (
    <Float speed={2} rotationIntensity={1.2} floatIntensity={2}>
      <mesh ref={meshRef} castShadow receiveShadow>
        <octahedronGeometry args={[2.2, 1]} />
        <MeshTransmissionMaterial
          thickness={1.2}
          roughness={0.08}
          transmission={1}
          ior={2.4}
          chromaticAberration={0.06}
          backside
        />
      </mesh>
    </Float>
  )
}

export default function OryzoInspiredLandingPage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 30
      const y = (e.clientY / window.innerHeight - 0.5) * 30

      setMousePosition({ x, y })
    }

    window.addEventListener('mousemove', handleMouseMove)

    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* Background */}
      {/* Animated Particle Background */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(40)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white/10 backdrop-blur-xl"
            style={{
              width: Math.random() * 6 + 2,
              height: Math.random() * 6 + 2,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, 20, 0],
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.8, 1],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-black to-zinc-950 opacity-100" />

      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-emerald-300/10 blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-white/5 blur-3xl" />

      {/* Liquid Aurora Background */}
      <motion.div
        className="absolute top-[-10%] left-[-10%] w-[700px] h-[700px] rounded-full bg-emerald-400/10 blur-[120px]"
        animate={{
          x: [0, 120, -80, 0],
          y: [0, 80, -60, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="absolute bottom-[-20%] right-[-10%] w-[800px] h-[800px] rounded-full bg-cyan-300/10 blur-[140px]"
        animate={{
          x: [0, -120, 60, 0],
          y: [0, -80, 100, 0],
          scale: [1, 0.85, 1.15, 1],
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="absolute inset-0 opacity-30 mix-blend-screen"
        animate={{
          opacity: [0.15, 0.35, 0.15],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] rounded-full bg-white/10 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] rounded-full bg-emerald-200/10 blur-[100px]" />
      </motion.div>

      {/* Navbar */}
      <header className="relative z-10 flex items-center justify-between px-8 py-6 border-b border-white/10 backdrop-blur-md">
        <div className="text-2xl font-bold tracking-wide">JADEORA</div>
        <nav className="hidden md:flex gap-8 text-sm text-zinc-300">
          <a href="#features" className="hover:text-white transition">Features</a>
          <a href="#solutions" className="hover:text-white transition">Solutions</a>
          <a href="#pricing" className="hover:text-white transition">Pricing</a>
          <a href="#contact" className="hover:text-white transition">Contact</a>
        </nav>
        <button className="px-5 py-2 rounded-full bg-white text-black font-medium hover:scale-105 transition">
          Get Started
        </button>
      </header>

      {/* Hero */}
      <section className="relative z-10 px-8 lg:px-20 pt-24 pb-32">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm text-zinc-300 mb-6">
              Next Generation AI Platform
            </div>

            <h1 className="text-5xl lg:text-7xl font-black leading-tight tracking-tight">
              Premium Jade
              <span className="block text-zinc-400">Export & Collection</span>
            </h1>

            <p className="mt-8 text-lg text-zinc-400 leading-relaxed max-w-xl">
              A luxury jade export platform showcasing premium jade stones, carved jade pendants, and collectible jade art for international buyers and high-end collectors.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <button className="px-7 py-4 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition">
                Start Free Trial
              </button>
              <button className="px-7 py-4 rounded-2xl border border-white/20 bg-white/5 hover:bg-white/10 transition">
                Watch Demo
              </button>
            </div>

            <div className="flex items-center gap-10 mt-12 text-zinc-400 text-sm">
              <div>
                <div className="text-2xl text-white font-bold">50K+</div>
                Active Users
              </div>
              <div>
                <div className="text-2xl text-white font-bold">99.9%</div>
                Uptime
              </div>
              <div>
                <div className="text-2xl text-white font-bold">120+</div>
                Integrations
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 blur-3xl bg-white/10 rounded-full" />
            <div className="relative bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl p-6 shadow-2xl">
              <div className="aspect-video rounded-2xl bg-gradient-to-br from-zinc-800 to-zinc-900 border border-white/10 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">✦</div>
                  <div className="text-xl font-semibold">Luxury Jade Collection</div>
                  <div className="text-zinc-400 mt-2">Premium gemstone showcase experience</div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
                  <div className="text-zinc-400 text-sm">Grade</div>
                  <div className="mt-2 text-2xl font-bold">AAA+</div>
                </div>
                <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
                  <div className="text-zinc-400 text-sm">Purity</div>
                  <div className="mt-2 text-2xl font-bold">99.8%</div>
                </div>
                <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
                  <div className="text-zinc-400 text-sm">Collections</div>
                  <div className="mt-2 text-2xl font-bold">250+</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="relative z-10 px-8 lg:px-20 py-24 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-16">
            <h2 className="text-4xl lg:text-5xl font-black">Premium Jade Services</h2>
            <p className="mt-6 text-zinc-400 text-lg">
              Professional jade export services for wholesalers, luxury collectors, and international distributors.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Natural Jade Selection',
                desc: 'Hand-selected premium jade stones with verified grading and authenticity.',
              },
              {
                title: 'Global Export Logistics',
                desc: 'Fast and secure international shipping with professional export handling.',
              },
              {
                title: 'Custom Jade Carving',
                desc: 'Exclusive handcrafted jade pendants and artistic jade carvings.',
              },
              {
                title: 'Luxury Packaging',
                desc: 'Premium gift packaging designed for luxury presentation and collectors.',
              },
              {
                title: 'Authenticity Certification',
                desc: 'Certified natural jade with transparent origin and quality documentation.',
              },
              {
                title: 'Wholesale Supply',
                desc: 'Stable supply chain for large-scale jade export and private labeling.',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="group p-8 rounded-3xl border border-white/10 bg-white/5 hover:bg-white/10 transition duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition">
                  ✦
                </div>
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section id="solutions" className="relative z-10 px-8 lg:px-20 py-24 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-16">
            <div>
              <h2 className="text-4xl lg:text-5xl font-black">Featured Jade Collection</h2>
              <p className="mt-5 text-zinc-400 max-w-2xl text-lg">
                Rare jade stones and luxury jade pendants selected for collectors, investors, and premium jewelry markets.
              </p>
            </div>

            <button className="px-6 py-3 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition">
              View Full Catalog
            </button>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
            {[
              {
                name: 'Imperial Green Jade',
                type: 'Collector Grade',
                price: '$12,800',
              },
              {
                name: 'Dragon Jade Pendant',
                type: 'Handcrafted Artwork',
                price: '$4,600',
              },
              {
                name: 'White Nephrite Jade',
                type: 'Luxury Material',
                price: '$8,200',
              },
              {
                name: 'Ancient Jade Token',
                type: 'Rare Collection',
                price: '$15,400',
              },
            ].map((product, index) => (
              <div
                key={index}
                className="group rounded-[32px] overflow-hidden border border-white/10 bg-white/5 hover:bg-white/10 transition duration-500"
              >
                <div className="aspect-square relative overflow-hidden bg-gradient-to-br from-zinc-800 to-black flex items-center justify-center">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.12),transparent_70%)]" />
                  <div className="text-7xl group-hover:scale-110 transition duration-500">◈</div>
                </div>

                <div className="p-6">
                  <div className="text-sm text-zinc-500">{product.type}</div>
                  <h3 className="text-2xl font-bold mt-2">{product.name}</h3>

                  <div className="flex items-center justify-between mt-6">
                    <div className="text-2xl font-black">{product.price}</div>
                    <button className="px-4 py-2 rounded-xl bg-white text-black text-sm font-semibold hover:scale-105 transition">
                      Inquiry
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Experience */}
      <section className="relative z-10 px-8 lg:px-20 py-28 border-t border-white/10 overflow-hidden">
        <div className="absolute inset-0 opacity-30 blur-3xl bg-gradient-to-r from-white/5 via-transparent to-white/5" />

        <div className="relative max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm text-zinc-300 mb-6">
              Luxury Interactive Experience
            </div>

            <h2 className="text-4xl lg:text-6xl font-black leading-tight">
              3D Jade Presentation
            </h2>

            <p className="mt-8 text-zinc-400 text-lg leading-relaxed">
              Showcase jade products with immersive cinematic visuals, luxury animations, and premium collector-focused storytelling.
            </p>

            <div className="grid grid-cols-2 gap-6 mt-10">
              <div className="p-6 rounded-3xl border border-white/10 bg-white/5">
                <div className="text-4xl font-black">4K</div>
                <div className="mt-2 text-zinc-400">Product Visualization</div>
              </div>

              <div className="p-6 rounded-3xl border border-white/10 bg-white/5">
                <div className="text-4xl font-black">360°</div>
                <div className="mt-2 text-zinc-400">Interactive Rotation</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-square rounded-[40px] border border-white/10 bg-gradient-to-br from-zinc-900 to-black overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.12),transparent_60%)] animate-pulse" />

              <div
                className="absolute inset-0 opacity-40 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at ${50 + mousePosition.x}% ${50 + mousePosition.y}%, rgba(255,255,255,0.18), transparent 45%)`
                }}
              />

              <Canvas camera={{ position: [0, 0, 7], fov: 45 }} shadows>
                <ambientLight intensity={1.5} />
                <directionalLight position={[5, 5, 5]} intensity={3} castShadow />
                <spotLight position={[-5, 8, 5]} intensity={2} />

                <Environment preset="city" />

                <JadeModel />

                <OrbitControls
                  enableZoom={false}
                  autoRotate
                  autoRotateSpeed={1.2}
                />
              </Canvas>

              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl px-5 py-4">
                <div>
                  <div className="text-sm text-zinc-500">Three.js Interactive Jade</div>
                  <div className="font-semibold mt-1">Realtime 3D Luxury Render</div>
                </div>

                <button className="px-4 py-2 rounded-xl bg-white text-black text-sm font-semibold hover:scale-105 transition">
                  Inspect
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative z-10 px-8 lg:px-20 py-24 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl lg:text-5xl font-black">Trusted By Global Buyers</h2>
            <p className="mt-6 text-zinc-400 text-lg">
              Luxury retailers, collectors, and international gemstone distributors trust our premium jade collections.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              'Exceptional jade quality with professional export service and luxury packaging.',
              'The craftsmanship of the jade pendants exceeded our expectations.',
              'Reliable supplier for premium jade collections and wholesale gemstone distribution.'
            ].map((quote, index) => (
              <div key={index} className="p-8 rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-xl">
                <div className="text-5xl opacity-40">"</div>
                <p className="mt-4 text-zinc-300 leading-relaxed text-lg">{quote}</p>

                <div className="flex items-center gap-4 mt-8">
                  <div className="w-12 h-12 rounded-full bg-white/10" />
                  <div>
                    <div className="font-semibold">International Client</div>
                    <div className="text-sm text-zinc-500">Luxury Jewelry Brand</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 px-8 lg:px-20 py-28">
        <div className="max-w-5xl mx-auto rounded-[40px] border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-12 lg:p-20 text-center backdrop-blur-2xl">
          <h2 className="text-4xl lg:text-6xl font-black leading-tight">
            Discover Rare Jade Masterpieces
          </h2>
          <p className="mt-8 text-zinc-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Explore a curated collection of premium jade stones, jade pendants, and luxury jade artwork crafted for global markets.
          </p>

          <div className="flex justify-center gap-4 mt-10 flex-wrap">
            <button className="px-8 py-4 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition">
              Get Started
            </button>
            <button className="px-8 py-4 rounded-2xl border border-white/20 bg-white/5 hover:bg-white/10 transition">
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 px-8 lg:px-20 py-10 text-zinc-500 text-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div>© 2026 JADEORA. All rights reserved.</div>
        <div className="flex gap-6">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Support</a>
        </div>
      </footer>

      {/* Floating Contact */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
        <button className="w-14 h-14 rounded-full bg-white text-black shadow-2xl hover:scale-110 transition flex items-center justify-center text-xl font-bold">
          ✦
        </button>

        <button className="px-5 py-3 rounded-2xl border border-white/10 bg-black/60 backdrop-blur-2xl text-sm hover:bg-white/10 transition">
          WhatsApp Inquiry
        </button>
      </div>

      {/* Luxury Loading Overlay */}
      <div className="pointer-events-none fixed inset-0 z-[1] opacity-[0.03] bg-[linear-gradient(rgba(255,255,255,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.2)_1px,transparent_1px)] bg-[size:80px_80px]" />
    </div>
  )
}
