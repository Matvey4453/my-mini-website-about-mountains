"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  return (
    <div>
      <Main/>
    </div>
  );
}

function Main(){
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const imageRef = useRef(null);
  const textRef = useRef(null);
  const sectionRef = useRef(null);
  const backgroundOverlayRef = useRef(null);
  const contentSectionRef = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    const image = imageRef.current;
    const text = textRef.current;
    const section = sectionRef.current;
    const backgroundOverlay = backgroundOverlayRef.current;
    const contentSection = contentSectionRef.current;
    const header = headerRef.current;

    if (!image || !text || !section || !backgroundOverlay || !contentSection || !header) return;

    // Изначально скрываем header полностью (не виден на горы.jpg)
    // Header начинается выше экрана (y: -100) и полностью прозрачен
    gsap.set(header, {
      y: -100,
      opacity: 0,
      visibility: 'hidden'
    });

    // Параллакс эффект для изображения - плавный вниз, резкий вверх
    // На секции с горы.jpg header должен быть полностью скрыт
    ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom top",
      onEnter: () => {
        // Убеждаемся, что header скрыт на горы.jpg
        gsap.set(header, {
          y: -100,
          opacity: 0,
          visibility: 'hidden'
        });
      },
      onUpdate: (self) => {
        if (self.direction === 1) {
          // Скролл вниз - плавно
          gsap.to(image, {
            y: -200 * self.progress,
            scale: 1 - 0.2 * self.progress,
            opacity: 1 - 0.3 * self.progress,
            duration: 0.5,
            ease: "power2.out"
          });
        } else {
          // Скролл вверх - резко
          gsap.to(image, {
            y: -200 * self.progress,
            scale: 1 - 0.2 * self.progress,
            opacity: 1 - 0.3 * self.progress,
            duration: 0.05,
            ease: "none"
          });
        }
      },
      onLeaveBack: () => {
        // Мгновенный возврат при выходе из секции вверх
        gsap.set(image, {
          y: 0,
          scale: 1,
          opacity: 1
        });
        // Убеждаемся, что header скрыт при возврате на горы.jpg
        gsap.set(header, {
          y: -100,
          opacity: 0,
          visibility: 'hidden'
        });
      }
    });

    // Параллакс эффект для текста - плавный вниз, резкий вверх
    ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "center top",
      onUpdate: (self) => {
        if (self.direction === 1) {
          // Скролл вниз - плавно
          gsap.to(text, {
            y: -100 * self.progress,
            opacity: 1 - self.progress,
            duration: 0.5,
            ease: "power2.out"
          });
        } else {
          // Скролл вверх - резко
          gsap.to(text, {
            y: -100 * self.progress,
            opacity: 1 - self.progress,
            duration: 0.05,
            ease: "none"
          });
        }
      },
      onLeaveBack: () => {
        // Мгновенный возврат при выходе из секции вверх
        gsap.set(text, {
          y: 0,
          opacity: 1
        });
      }
    });

    // Анимация смены фона и появления header на rrrty.jpg
    ScrollTrigger.create({
      trigger: contentSection,
      start: "top bottom",
      end: "top center",
      onEnter: () => {
        // Плавное появление фона rrrty.jpg при скролле вниз
        gsap.to(backgroundOverlay, {
          opacity: 1,
          duration: 1,
          ease: "power2.inOut"
        });
        // Анимация выпадения header сверху вниз только когда rrrty.jpg появляется
        gsap.set(header, { visibility: 'visible' });
        gsap.fromTo(header, 
          {
            y: -100,  // Начинается выше экрана
            opacity: 0
          },
          {
            y: 0,     // Выпадает вниз до нормальной позиции
            opacity: 1,
            duration: 0.8,
            ease: "back.out(1.7)"
          }
        );
      },
      onLeaveBack: () => {
        // Резкое исчезновение при скролле вверх
        gsap.to(backgroundOverlay, {
          opacity: 0,
          duration: 0.05,
          ease: "none"
        });
        // Резкое скрытие header вверх (убирается с горы.jpg)
        gsap.to(header, {
          y: -100,
          opacity: 0,
          duration: 0.1,
          ease: "none",
          onComplete: () => {
            gsap.set(header, { visibility: 'hidden' });
          }
        });
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return(
    <>
      {/* Hero секция с параллакс эффектом */}
      <section 
        ref={sectionRef}
        className="min-h-screen w-full bg-cover bg-center bg-no-repeat bg-fixed relative overflow-hidden" 
        style={{ backgroundImage: "url('/горы.jpg')" }}
      >
        {/* Основное изображение - уменьшенное и стилизованное */}
        <div className="absolute inset-0 flex items-center justify-center z-0">
          <div 
            ref={imageRef}
            className="bg-contain bg-center bg-no-repeat rounded-2xl shadow-2xl border-4 border-white/30 backdrop-blur-sm"
            style={{ 
              backgroundImage: "url('/гора и чел.png')",
              width: '60%',
              maxWidth: '800px',
              aspectRatio: '4/3',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
              filter: 'drop-shadow(0 20px 40px rgba(0, 0, 0, 0.3))',
            }}
          ></div>
        </div>
        
        {/* Текст с brushstroke шрифтом */}
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <h1 
            ref={textRef}
            className="text-white text-7xl md:text-9xl"
            style={{
              fontFamily: 'var(--font-permanent-marker), "Brush Script MT", "Brush Script", cursive',
              textShadow: '3px 3px 8px rgba(0,0,0,0.6), 0 0 30px rgba(0,0,0,0.4), 2px 2px 4px rgba(0,0,0,0.5)',
              letterSpacing: '0.02em',
              transform: 'translateY(-10%)',
              fontWeight: '400',
            }}
          >
            Welcome to the mountains
          </h1>
        </div>
      </section>

      {/* Фон-оверлей, который появляется при скролле */}
      <div 
        ref={backgroundOverlayRef}
        className="fixed inset-0 bg-cover bg-center bg-no-repeat bg-fixed z-0 opacity-0 transition-opacity duration-1000"
        style={{ backgroundImage: "url('/rrrty.jpg')" }}
      ></div>

      {/* Header с выпадающим меню - появляется при скролле */}
      <header 
        ref={headerRef}
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg bg-white/10 border-b border-white"
      >
        <div className="container mx-auto px-4 md:px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Логотип или название */}
            <div className="text-white text-xl font-light tracking-wider">
              MOUNTAINS
            </div>

            {/* Кнопка меню для мобильных */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-gray-900 p-2 focus:outline-none transition-all duration-300 hover:text-white hover:scale-110"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>

            {/* Навигационное меню */}
            <nav className={`${isMenuOpen ? 'flex' : 'hidden'} md:flex flex-col md:flex-row items-center gap-4 md:gap-6 absolute md:relative top-full md:top-0 left-0 right-0 md:left-auto md:right-auto bg-white/10 backdrop-blur-lg md:bg-transparent md:backdrop-blur-none border-t md:border-t-0 border-white/20 md:border-0 py-4 md:py-0 px-4 md:px-0`}>
              <a 
                href="#" 
                className="nav-link text-gray-900 text-sm font-light tracking-wider uppercase px-3 py-2 relative group"
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="relative z-10 transition-all duration-300 group-hover:text-white group-hover:scale-105">Главная</span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a 
                href="#" 
                className="nav-link text-gray-900 text-sm font-light tracking-wider uppercase px-3 py-2 relative group"
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="relative z-10 transition-all duration-300 group-hover:text-white group-hover:scale-105">Перейти</span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a 
                href="#" 
                className="nav-link text-gray-900 text-sm font-light tracking-wider uppercase px-3 py-2 relative group"
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="relative z-10 transition-all duration-300 group-hover:text-white group-hover:scale-105">Купить</span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a 
                href="#" 
                className="nav-link text-gray-900 text-sm font-light tracking-wider uppercase border border-gray-900/50 px-6 py-2 relative group overflow-hidden"
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="relative z-10 transition-all duration-300 group-hover:text-white group-hover:scale-105">Зарегистрироваться</span>
                <span className="absolute inset-0 bg-white/10 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                <span className="absolute inset-0 border-2 border-white/50 transform scale-105 opacity-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300"></span>
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Контент для скролла */}
      <section 
        ref={contentSectionRef}
        className="relative min-h-screen bg-gradient-to-b from-transparent to-gray-900/90 text-white py-20 px-8 z-10"
      >
        <div className="max-w-6xl mx-auto">
          {/* Галерея */}
          <div className="mt-16">
            <div className="backdrop-blur-xl bg-white/10 rounded-3xl p-8 md:p-12 border border-white/20 shadow-2xl">
              <h2 className="text-5xl font-bold mb-4 text-center text-white drop-shadow-lg">Gallery</h2>
              <p className="text-center text-white/80 mb-12 text-lg">Discover the beauty of mountain landscapes</p>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {/* Блок галереи 1 */}
              <div className="group relative overflow-hidden rounded-2xl shadow-2xl backdrop-blur-md bg-white/10 border border-white/30 hover:border-white/60 transition-all duration-500 hover:shadow-white/20 hover:scale-[1.02]">
                <div className="aspect-[4/3] relative overflow-hidden rounded-t-2xl">
                  <img 
                    src="/orig.jpg" 
                    alt="Mountain landscape" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-2xl font-semibold text-white mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 drop-shadow-lg">
                    Majestic Peaks
                  </h3>
                  <p className="text-white/90 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200 drop-shadow-lg">
                    Discover the beauty of mountain landscapes
                  </p>
                </div>
              </div>

              {/* Блок галереи 2 */}
              <div className="group relative overflow-hidden rounded-2xl shadow-2xl backdrop-blur-md bg-white/10 border border-white/30 hover:border-white/60 transition-all duration-500 hover:shadow-white/20 hover:scale-[1.02]">
                <div className="aspect-[4/3] relative overflow-hidden rounded-t-2xl">
                  <img 
                    src="/evrestemoutains.jpg" 
                    alt="Everest mountains" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-2xl font-semibold text-white mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 drop-shadow-lg">
                    Everest Range
                  </h3>
                  <p className="text-white/90 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200 drop-shadow-lg">
                    Experience the grandeur of the world's highest peaks
                  </p>
                </div>
              </div>

              {/* Блок галереи 3 */}
              <div className="group relative overflow-hidden rounded-2xl shadow-2xl backdrop-blur-md bg-white/10 border border-white/30 hover:border-white/60 transition-all duration-500 hover:shadow-white/20 hover:scale-[1.02]">
                <div className="aspect-[4/3] relative overflow-hidden rounded-t-2xl">
                  <img 
                    src="/maxresdefault (2).jpg" 
                    alt="Mountain landscape" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-2xl font-semibold text-white mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 drop-shadow-lg">
                    Alpine Vista
                  </h3>
                  <p className="text-white/90 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200 drop-shadow-lg">
                    Breathtaking views of mountain ranges
                  </p>
                </div>
              </div>

              {/* Блок галереи 4 */}
              <div className="group relative overflow-hidden rounded-2xl shadow-2xl backdrop-blur-md bg-white/10 border border-white/30 hover:border-white/60 transition-all duration-500 hover:shadow-white/20 hover:scale-[1.02]">
                <div className="aspect-[4/3] relative overflow-hidden rounded-t-2xl">
                  <img 
                    src="/beautiful-mountain-lake-gg1e9ngo2taft5nx.jpg" 
                    alt="Mountain lake" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-2xl font-semibold text-white mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 drop-shadow-lg">
                    Mountain Lake
                  </h3>
                  <p className="text-white/90 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200 drop-shadow-lg">
                    Serene beauty of alpine lakes
                  </p>
                </div>
              </div>

              {/* Блок галереи 5 */}
              <div className="group relative overflow-hidden rounded-2xl shadow-2xl backdrop-blur-md bg-white/10 border border-white/30 hover:border-white/60 transition-all duration-500 hover:shadow-white/20 hover:scale-[1.02]">
                <div className="aspect-[4/3] relative overflow-hidden rounded-t-2xl">
                  <img 
                    src="/maxresdefault (3).jpg" 
                    alt="Mountain landscape" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-2xl font-semibold text-white mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 drop-shadow-lg">
                    Majestic Range
                  </h3>
                  <p className="text-white/90 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200 drop-shadow-lg">
                    The grandeur of natural landscapes
                  </p>
                </div>
              </div>

              {/* Блок галереи 6 */}
              <div className="group relative overflow-hidden rounded-2xl shadow-2xl backdrop-blur-md bg-white/10 border border-white/30 hover:border-white/60 transition-all duration-500 hover:shadow-white/20 hover:scale-[1.02]">
                <div className="aspect-[4/3] relative overflow-hidden rounded-t-2xl">
                  <img 
                    src="/beautiful-landscape-tree-on-grassland-ev0ekwp5n1ov1xa6.jpg" 
                    alt="Beautiful landscape with tree" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-2xl font-semibold text-white mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 drop-shadow-lg">
                    Serene Landscape
                  </h3>
                  <p className="text-white/90 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200 drop-shadow-lg">
                    Peaceful meadows and majestic mountains
                  </p>
                </div>
              </div>
            </div>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}