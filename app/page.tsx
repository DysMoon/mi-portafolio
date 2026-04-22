import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white">
      {/* HERO */}
      <section className="min-h-screen flex flex-col justify-center px-8 md:px-20 py-24">
        <p className="text-violet-400 text-sm font-mono tracking-widest uppercase mb-6">
          Ingeniería de Sistemas · Portfolio 2026
        </p>

        <h1 className="text-6xl md:text-8xl font-black leading-none tracking-tight">
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-violet-400 to-cyan-400">
            Diana
          </span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-violet-400 to-cyan-400">
            Huamán
          </span>
        </h1>

        <p className="mt-6 text-gray-400 font-mono text-base max-w-lg leading-relaxed">
          Ingeniera de Sistemas, especialista en implementación de sistemas con
          Odoo.
        </p>

        <div className="flex flex-wrap gap-3 mt-8">
          <span className="px-4 py-2 rounded-full border border-violet-500/30 text-violet-300 text-xs font-mono">
            Mobile · Android & iOS
          </span>
          <span className="px-4 py-2 rounded-full border border-cyan-500/30 text-cyan-300 text-xs font-mono">
            Web Full Stack
          </span>
          <span className="px-4 py-2 rounded-full border border-pink-500/30 text-pink-300 text-xs font-mono">
            Docente
          </span>
          <span className="px-4 py-2 rounded-full border border-amber-500/30 text-amber-300 text-xs font-mono">
            Emprendedora
          </span>
        </div>

        <div className="flex gap-6 mt-10">
          <button className="px-7 py-3 bg-violet-600 hover:bg-violet-700 rounded-lg text-sm font-bold transition-all">
            Ver proyectos
          </button>
          <button className="text-sm font-mono text-gray-400 hover:text-white transition-all">
            Contacto →
          </button>
        </div>
      </section>

      {/* STATS */}
      <section className="px-8 md:px-20 pb-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden">
          <div className="bg-[#0a0a0f] p-8 flex flex-col gap-2">
            <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-violet-400">
              8+
            </span>
            <span className="text-xs font-mono text-gray-500">
              Proyectos entregados
            </span>
          </div>
          <div className="bg-[#0a0a0f] p-8 flex flex-col gap-2">
            <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-cyan-400">
              3
            </span>
            <span className="text-xs font-mono text-gray-500">
              Proyectos terminados
            </span>
          </div>
          <div className="bg-[#0a0a0f] p-8 flex flex-col gap-2">
            <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-pink-400">
              1 mes+
            </span>
            <span className="text-xs font-mono text-gray-500">
              Años enseñando programación
            </span>
          </div>
          <div className="bg-[#0a0a0f] p-8 flex flex-col gap-2">
            <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-amber-400">
              40+
            </span>
            <span className="text-xs font-mono text-gray-500">
              Clientes satisfechos
            </span>
          </div>
        </div>
      </section>
      {/* PROYECTOS */}
      <section className="px-8 md:px-20 pb-24">
        <p className="text-xs font-mono text-gray-600 uppercase tracking-widest mb-10 flex items-center gap-4">
          Proyectos destacados <span className="flex-1 h-px bg-white/5"></span>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-[#111118] border border-white/5 rounded-2xl p-6 hover:border-violet-500/30 hover:-translate-y-1 transition-all">
            <p className="text-violet-400 text-xs font-mono uppercase tracking-wider mb-3">
              Mobile · Android
            </p>
            <h3 className="font-bold text-lg mb-2">MediTrack App</h3>
            <p className="text-gray-500 text-xs font-mono leading-relaxed mb-4">
              App de gestión de citas médicas con sincronización offline.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="text-xs font-mono px-2 py-1 bg-white/5 text-gray-400 rounded">
                Kotlin
              </span>
              <span className="text-xs font-mono px-2 py-1 bg-white/5 text-gray-400 rounded">
                Jetpack Compose
              </span>
              <span className="text-xs font-mono px-2 py-1 bg-white/5 text-gray-400 rounded">
                Firebase
              </span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-[#111118] border border-white/5 rounded-2xl p-6 hover:border-cyan-500/30 hover:-translate-y-1 transition-all">
            <p className="text-cyan-400 text-xs font-mono uppercase tracking-wider mb-3">
              Web · Full Stack
            </p>
            <h3 className="font-bold text-lg mb-2">EduPanel Dashboard</h3>
            <p className="text-gray-500 text-xs font-mono leading-relaxed mb-4">
              Plataforma de seguimiento académico con alertas de deserción.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="text-xs font-mono px-2 py-1 bg-white/5 text-gray-400 rounded">
                React
              </span>
              <span className="text-xs font-mono px-2 py-1 bg-white/5 text-gray-400 rounded">
                Node.js
              </span>
              <span className="text-xs font-mono px-2 py-1 bg-white/5 text-gray-400 rounded">
                PostgreSQL
              </span>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-[#111118] border border-white/5 rounded-2xl p-6 hover:border-pink-500/30 hover:-translate-y-1 transition-all">
            <p className="text-pink-400 text-xs font-mono uppercase tracking-wider mb-3">
              Sist. Información
            </p>
            <h3 className="font-bold text-lg mb-2">InventaSoft ERP</h3>
            <p className="text-gray-500 text-xs font-mono leading-relaxed mb-4">
              ERP para PYME con módulos de inventario y facturación.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="text-xs font-mono px-2 py-1 bg-white/5 text-gray-400 rounded">
                Spring Boot
              </span>
              <span className="text-xs font-mono px-2 py-1 bg-white/5 text-gray-400 rounded">
                MySQL
              </span>
              <span className="text-xs font-mono px-2 py-1 bg-white/5 text-gray-400 rounded">
                Docker
              </span>
            </div>
          </div>

          {/* Card 4 */}
          <div className="bg-[#111118] border border-white/5 rounded-2xl p-6 hover:border-violet-500/30 hover:-translate-y-1 transition-all">
            <p className="text-violet-400 text-xs font-mono uppercase tracking-wider mb-3">
              Mobile · Flutter
            </p>
            <h3 className="font-bold text-lg mb-2">AgroSmart</h3>
            <p className="text-gray-500 text-xs font-mono leading-relaxed mb-4">
              App IoT para monitoreo de sensores en cultivos en tiempo real.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="text-xs font-mono px-2 py-1 bg-white/5 text-gray-400 rounded">
                Flutter
              </span>
              <span className="text-xs font-mono px-2 py-1 bg-white/5 text-gray-400 rounded">
                Dart
              </span>
              <span className="text-xs font-mono px-2 py-1 bg-white/5 text-gray-400 rounded">
                MQTT
              </span>
            </div>
          </div>

          {/* Card 5 */}
          <div className="bg-[#111118] border border-white/5 rounded-2xl p-6 hover:border-cyan-500/30 hover:-translate-y-1 transition-all">
            <p className="text-cyan-400 text-xs font-mono uppercase tracking-wider mb-3">
              Web · Frontend
            </p>
            <h3 className="font-bold text-lg mb-2">LexAI Portal</h3>
            <p className="text-gray-500 text-xs font-mono leading-relaxed mb-4">
              Portal legal con búsqueda semántica e integración con LLMs.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="text-xs font-mono px-2 py-1 bg-white/5 text-gray-400 rounded">
                Next.js
              </span>
              <span className="text-xs font-mono px-2 py-1 bg-white/5 text-gray-400 rounded">
                TypeScript
              </span>
              <span className="text-xs font-mono px-2 py-1 bg-white/5 text-gray-400 rounded">
                OpenAI API
              </span>
            </div>
          </div>

          {/* Card 6 */}
          <div className="bg-[#111118] border border-white/5 rounded-2xl p-6 hover:border-pink-500/30 hover:-translate-y-1 transition-all">
            <p className="text-pink-400 text-xs font-mono uppercase tracking-wider mb-3">
              Sist. Información
            </p>
            <h3 className="font-bold text-lg mb-2">ClinicaCore</h3>
            <p className="text-gray-500 text-xs font-mono leading-relaxed mb-4">
              Historia clínica electrónica con migración de registros físicos.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="text-xs font-mono px-2 py-1 bg-white/5 text-gray-400 rounded">
                Angular
              </span>
              <span className="text-xs font-mono px-2 py-1 bg-white/5 text-gray-400 rounded">
                .NET Core
              </span>
              <span className="text-xs font-mono px-2 py-1 bg-white/5 text-gray-400 rounded">
                Azure
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCIA */}
      <section className="px-8 md:px-20 pb-24">
        <p className="text-xs font-mono text-gray-600 uppercase tracking-widest mb-10 flex items-center gap-4">
          Experiencia & Docencia{" "}
          <span className="flex-1 h-px bg-white/5"></span>
        </p>

        <div className="flex flex-col divide-y divide-white/5">
          <div className="grid grid-cols-1 md:grid-cols-[140px_1fr] gap-4 py-8">
            <span className="text-xs font-mono text-gray-600 pt-1">
              2024 — hoy
            </span>
            <div>
              <h3 className="font-bold text-base mb-1">
                Docente de Programación Móvil
              </h3>
              <p className="text-violet-400 text-xs font-mono mb-3">
                Universidad del Valle · Cátedra
              </p>
              <p className="text-gray-500 text-xs font-mono leading-relaxed">
                Diseño y dictado de cursos de desarrollo Android con Kotlin.
                Guía de proyectos finales. Más de 80 estudiantes por semestre.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[140px_1fr] gap-4 py-8">
            <span className="text-xs font-mono text-gray-600 pt-1">
              2023 — 2024
            </span>
            <div>
              <h3 className="font-bold text-base mb-1">
                Implementadora de SI · Consultora Jr.
              </h3>
              <p className="text-violet-400 text-xs font-mono mb-3">
                TechSoluciones S.A.S
              </p>
              <p className="text-gray-500 text-xs font-mono leading-relaxed">
                Levantamiento de requerimientos, parametrización e
                implementación de ERP/CRM para clientes del sector salud y
                manufactura.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[140px_1fr] gap-4 py-8">
            <span className="text-xs font-mono text-gray-600 pt-1">
              2022 — 2023
            </span>
            <div>
              <h3 className="font-bold text-base mb-1">
                Monitora Académica — Bases de Datos
              </h3>
              <p className="text-violet-400 text-xs font-mono mb-3">
                Universidad del Valle · Pregrado
              </p>
              <p className="text-gray-500 text-xs font-mono leading-relaxed">
                Apoyo docente en asignaturas de BD relacionales y NoSQL.
                Talleres prácticos con PostgreSQL y MongoDB.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HACKATHONES */}
      <section className="px-8 md:px-20 pb-24">
        <p className="text-xs font-mono text-gray-600 uppercase tracking-widest mb-10 flex items-center gap-4">
          Hackathones <span className="flex-1 h-px bg-white/5"></span>
        </p>

        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-4 p-5 bg-[#111118] border border-white/5 rounded-xl hover:border-amber-500/30 transition-all">
            <div className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center text-lg flex-shrink-0">
              ⚡
            </div>
            <div className="flex-1">
              <p className="font-bold text-sm mb-1">
                HackBogotá 2024 — Fintech
              </p>
              <p className="text-xs font-mono text-gray-500">
                72 hs · Equipo de 4 · Inclusión financiera
              </p>
            </div>
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-amber-400/10 text-amber-300 border border-amber-400/20 flex-shrink-0">
              🥇 1er puesto
            </span>
          </div>

          <div className="flex items-center gap-4 p-5 bg-[#111118] border border-white/5 rounded-xl hover:border-amber-500/30 transition-all">
            <div className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center text-lg flex-shrink-0">
              🌱
            </div>
            <div className="flex-1">
              <p className="font-bold text-sm mb-1">
                NASA Space Apps Challenge 2023
              </p>
              <p className="text-xs font-mono text-gray-500">
                48 hs · Equipo de 5 · Clima y agricultura
              </p>
            </div>
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-amber-400/10 text-amber-300 border border-amber-400/20 flex-shrink-0">
              🏅 Top 10 local
            </span>
          </div>

          <div className="flex items-center gap-4 p-5 bg-[#111118] border border-white/5 rounded-xl hover:border-amber-500/30 transition-all">
            <div className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center text-lg flex-shrink-0">
              🏥
            </div>
            <div className="flex-1">
              <p className="font-bold text-sm mb-1">HackSalud Colombia 2023</p>
              <p className="text-xs font-mono text-gray-500">
                36 hs · Equipo de 3 · Telemedicina rural
              </p>
            </div>
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-amber-400/10 text-amber-300 border border-amber-400/20 flex-shrink-0">
              ✨ Participante
            </span>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="px-8 md:px-20 pb-24">
        <p className="text-xs font-mono text-gray-600 uppercase tracking-widest mb-10 flex items-center gap-4">
          Stack tecnológico <span className="flex-1 h-px bg-white/5"></span>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <p className="text-xs font-mono text-gray-600 uppercase tracking-wider mb-4">
              Mobile
            </p>
            <div className="flex flex-col gap-4">
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-gray-300">Kotlin</span>
                  <span className="text-gray-600">90%</span>
                </div>
                <div className="h-0.5 bg-white/5 rounded-full">
                  <div className="h-full w-[90%] bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-gray-300">Flutter</span>
                  <span className="text-gray-600">75%</span>
                </div>
                <div className="h-0.5 bg-white/5 rounded-full">
                  <div className="h-full w-[75%] bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-gray-300">Swift</span>
                  <span className="text-gray-600">55%</span>
                </div>
                <div className="h-0.5 bg-white/5 rounded-full">
                  <div className="h-full w-[55%] bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs font-mono text-gray-600 uppercase tracking-wider mb-4">
              Frontend
            </p>
            <div className="flex flex-col gap-4">
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-gray-300">Next.js</span>
                  <span className="text-gray-600">85%</span>
                </div>
                <div className="h-0.5 bg-white/5 rounded-full">
                  <div className="h-full w-[85%] bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-gray-300">TypeScript</span>
                  <span className="text-gray-600">80%</span>
                </div>
                <div className="h-0.5 bg-white/5 rounded-full">
                  <div className="h-full w-[80%] bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-gray-300">Tailwind</span>
                  <span className="text-gray-600">90%</span>
                </div>
                <div className="h-0.5 bg-white/5 rounded-full">
                  <div className="h-full w-[90%] bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs font-mono text-gray-600 uppercase tracking-wider mb-4">
              Backend
            </p>
            <div className="flex flex-col gap-4">
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-gray-300">Node.js</span>
                  <span className="text-gray-600">80%</span>
                </div>
                <div className="h-0.5 bg-white/5 rounded-full">
                  <div className="h-full w-[80%] bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-gray-300">FastAPI</span>
                  <span className="text-gray-600">65%</span>
                </div>
                <div className="h-0.5 bg-white/5 rounded-full">
                  <div className="h-full w-[65%] bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-gray-300">Spring Boot</span>
                  <span className="text-gray-600">70%</span>
                </div>
                <div className="h-0.5 bg-white/5 rounded-full">
                  <div className="h-full w-[70%] bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs font-mono text-gray-600 uppercase tracking-wider mb-4">
              Cloud & DevOps
            </p>
            <div className="flex flex-col gap-4">
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-gray-300">Docker</span>
                  <span className="text-gray-600">65%</span>
                </div>
                <div className="h-0.5 bg-white/5 rounded-full">
                  <div className="h-full w-[65%] bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-gray-300">Firebase</span>
                  <span className="text-gray-600">80%</span>
                </div>
                <div className="h-0.5 bg-white/5 rounded-full">
                  <div className="h-full w-[80%] bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-gray-300">AWS</span>
                  <span className="text-gray-600">55%</span>
                </div>
                <div className="h-0.5 bg-white/5 rounded-full">
                  <div className="h-full w-[55%] bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* CONTACTO */}
      <section className="px-8 md:px-20 pb-24">
        <div className="relative bg-[#111118] border border-white/5 rounded-2xl p-12 text-center overflow-hidden">
          <div className="absolute inset-0 bg-radial-[ellipse_at_top] from-violet-500/10 to-transparent pointer-events-none"></div>
          <h2 className="text-3xl font-black mb-3">Hablemos</h2>
          <p className="text-gray-500 font-mono text-sm mb-8">
            Abierta a proyectos freelance, investigación y colaboraciones
            académicas.
          </p>
          <div className="flex justify-center flex-wrap gap-3">
            <a
              href="mailto:tu@email.com"
              className="px-5 py-2.5 border border-white/10 rounded-lg text-xs font-mono text-gray-300 hover:border-violet-500/50 hover:text-violet-300 transition-all"
            >
              ✉ Email
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              className="px-5 py-2.5 border border-white/10 rounded-lg text-xs font-mono text-gray-300 hover:border-violet-500/50 hover:text-violet-300 transition-all"
            >
              in LinkedIn
            </a>
            <a
              href="https://github.com"
              target="_blank"
              className="px-5 py-2.5 border border-white/10 rounded-lg text-xs font-mono text-gray-300 hover:border-violet-500/50 hover:text-violet-300 transition-all"
            >
              ⌥ GitHub
            </a>
            <a
              href="/cv.pdf"
              target="_blank"
              className="px-5 py-2.5 border border-white/10 rounded-lg text-xs font-mono text-gray-300 hover:border-violet-500/50 hover:text-violet-300 transition-all"
            >
              ↓ Descargar CV
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-8 md:px-20 py-8 border-t border-white/5 text-center">
        <p className="text-xs font-mono text-gray-700 tracking-widest uppercase">
          © 2025 · Valentina Ríos · Ingeniería de Sistemas
        </p>
      </footer>
    </main>
  );
}
