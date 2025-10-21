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
              max-h-[30vh] sm:max-h-[28vh] md:max-h-[25vh] overflow-auto
              md:fix-scroll
            `}
          >
            <p className="text-base sm:text-lg md:text-lg leading-relaxed">
              Somos la <strong>Liga de Radios Escolares Bonaerenses</strong>, una plataforma digital para las
              voces de las y los protagonistas de las emisoras escolares de toda la provincia. Las producciones que suenan en nuestra
              programación surgen gracias al aporte de las y los estudiantes de distintos años junto a sus docentes.
            </p>
          </div>
        </div>
      </div>

      {/* 🔧 Corrección del scroll solo entre 770 px y 805 px */}
      <style jsx>{`
        @media (min-width: 770px) and (max-width: 805px) {
          .fix-scroll {
            max-height: 25vh !important;
          }
        }
      `}</style>
    </>
  );
}

export default Fondo;
