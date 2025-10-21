import logo from '/logoliga.png';

function Fondo() {
  return (
    <>
      <div className="fixed inset-0 bg-gradient-to-b from-black to-violet-800 overflow-hidden -z-10">
        <div className="w-full h-full flex flex-col items-center justify-center transform -translate-y-6 sm:-translate-y-10 pb-10">
          <a
            href="https://giss.tv:666/radiosescolares.mp3"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Abrir stream radios escolares"
            className={`
              inline-flex items-center justify-center
              focus:outline-none
              transform-gpu transition-transform duration-200
              hover:scale-105 active:scale-95
              select-none pointer-events-auto
              h-[40vh] sm:h-[50vh] md:h-[60vh] lg:h-[70vh] xl:h-[75vh]
              w-auto
            `}
          >
            <img
              src={logo}
              alt="logo"
              className="h-full w-auto object-contain draggable:false pointer-events-none select-none"
              draggable={false}
            />
          </a>

          <div
            className={`
              bg-white/95 text-gray-900
              max-w-2xl w-[92%] sm:w-[80%] md:w-[70%]
              px-5 py-4 md:px-6 md:py-5
              rounded-2xl shadow-lg text-center
              -mt-14 sm:-mt-16 md:-mt-20
              flex items-center justify-center
              text-box
            `}
          >
            <p className="leading-relaxed dynamic-text">
              Somos la <strong>Liga de Radios Escolares Bonaerenses</strong>, una plataforma digital para las
              voces de las y los protagonistas de las emisoras escolares de toda la provincia. Las producciones que suenan en nuestra
              programación surgen gracias al aporte de las y los estudiantes de distintos años junto a sus docentes.
            </p>
          </div>
        </div>
      </div>

      {/* 🔧 Estilos dinámicos para ajustar el texto al contenedor */}
      <style jsx>{`
        .text-box {
          /* mismo comportamiento que antes, sin scroll */
          max-height: 30vh;
          overflow: hidden;
        }

        /* Texto que se adapta automáticamente a la altura disponible */
        .dynamic-text {
          font-size: clamp(0.8rem, 1.8vw, 1.2rem); /* escala fluida */
          line-height: 1.3;
        }

        /* Ajuste fino por breakpoints */
        @media (max-width: 640px) {
          .dynamic-text {
            font-size: clamp(0.75rem, 3vw, 1rem);
          }
        }

        @media (min-width: 1024px) {
          .text-box {
            max-height: 22vh;
          }
        }
      `}</style>
    </>
  );
}

export default Fondo;
