document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Lucide Icons
  lucide.createIcons();

  // Global Assets & Elements
  const photoAssets = [
    'assets/photos/p1.jpg',
    'assets/photos/p2.jpg',
    'assets/photos/p3.jpg',
    'assets/photos/p4.jpg',
    'assets/photos/p5.jpg',
    'assets/photos/p7.jpg',
    'assets/photos/p8.jpg',
    'assets/photos/p9.jpg',
    'assets/photos/p10.jpg'
  ];
  const sections = document.querySelectorAll('section');
  const app = document.getElementById('app');

  // 2. Initialize Lenis Smooth Scroll with Premium Config
  const lenis = new Lenis({
    duration: 1.5,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Custom cinematic easing
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 1.1,
    touchMultiplier: 1.5,
    infinite: false,
  });

  // Integrate Lenis with GSAP ScrollTrigger
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // 3. AOS Initialization
  AOS.init({
    duration: 1000,
    once: true,
    offset: 100,
    easing: 'ease-out-cubic'
  });

  // 4. Loading Screen with Progress Bar
  window.addEventListener('load', () => {
    const loading = document.getElementById('loading');
    const loaderBar = document.getElementById('loader-bar');
    
    // Simulate progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 30;
      if (progress > 100) progress = 100;
      loaderBar.style.width = `${progress}%`;
      
      if (progress === 100) {
        clearInterval(interval);
        setTimeout(() => {
          loading.style.opacity = '0';
          setTimeout(() => {
            loading.style.display = 'none';
            document.body.style.overflow = 'auto';
            // Trigger first reveal
            ScrollTrigger.refresh();
          }, 1000);
        }, 500);
      }
    }, 200);
  });

  // 5. Particles.js Configuration (Gold Dust)
  particlesJS('particles-js', {
    particles: {
      number: { value: 50, density: { enable: true, value_area: 800 } },
      color: { value: '#d4af37' },
      shape: { type: 'circle' },
      opacity: { value: 0.2, random: true },
      size: { value: 1.5, random: true },
      line_linked: { enable: false },
      move: {
        enable: true,
        speed: 0.8,
        direction: 'none',
        random: true,
        straight: false,
        out_mode: 'out',
        bounce: false,
      }
    },
    interactivity: {
      events: {
        onhover: { enable: true, mode: 'bubble' },
      },
      modes: {
        bubble: { distance: 200, size: 4, duration: 2, opacity: 0.6, speed: 3 }
      }
    }
  });

  // 6. Sakura Petals & Bokeh Generator
  const sakuraContainer = document.getElementById('sakura-container');
  const bokehContainer = document.getElementById('bokeh-container');

  function createBokeh() {
    const bokeh = document.createElement('div');
    bokeh.className = 'bokeh';
    const size = Math.random() * 100 + 50;
    const posX = Math.random() * 100;
    const posY = Math.random() * 100;
    const duration = Math.random() * 10 + 10;
    
    bokeh.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${posX}vw;
      top: ${posY}vh;
      animation: floatBokeh ${duration}s ease-in-out infinite;
    `;
    bokehContainer.appendChild(bokeh);
  }

  // Bokeh Animation Keyframes
  const styleBokeh = document.createElement('style');
  styleBokeh.innerHTML = `
    @keyframes floatBokeh {
      0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.2; }
      50% { transform: translate(${Math.random()*50-25}px, ${Math.random()*50-25}px) scale(1.2); opacity: 0.4; }
    }
  `;
  document.head.appendChild(styleBokeh);

  for(let i=0; i<10; i++) createBokeh();

  // 6b. Floating Lanterns
  function createLantern() {
    const lantern = document.createElement('div');
    lantern.className = 'lantern';
    const startX = Math.random() * 100;
    const duration = Math.random() * 15 + 15;
    const size = Math.random() * 20 + 30;
    
    lantern.style.cssText = `
      left: ${startX}vw;
      bottom: -100px;
      width: ${size}px;
      height: ${size * 1.2}px;
      animation: floatLantern ${duration}s linear infinite;
    `;
    document.querySelector('.cinematic-bg').appendChild(lantern);
    setTimeout(() => lantern.remove(), duration * 1000);
  }

  function createSakura() {
    const sakura = document.createElement('div');
    sakura.className = 'sakura';
    
    const startX = Math.random() * 100;
    const size = Math.random() * 10 + 5;
    const duration = Math.random() * 10 + 10;
    const delay = Math.random() * 5;
    const rotation = Math.random() * 360;
    const isGold = Math.random() > 0.7;
    
    sakura.style.cssText = `
      position: absolute;
      top: -20px;
      left: ${startX}vw;
      width: ${size}px;
      height: ${size}px;
      background: ${isGold ? 'var(--accent-gold)' : 'white'};
      opacity: ${isGold ? 0.4 : 0.2};
      transform: rotate(${rotation}deg);
      pointer-events: none;
      animation: fall ${duration}s linear ${delay}s infinite;
      border-radius: 50% 0 50% 0;
    `;
    
    sakuraContainer.appendChild(sakura);
    setTimeout(() => sakura.remove(), (duration + delay) * 1000);
  }

  function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart-float';
    const isGold = Math.random() > 0.6;
    heart.innerHTML = isGold ? '✨' : '❤️';
    const startX = Math.random() * 100;
    const duration = Math.random() * 5 + 7;
    const size = Math.random() * 15 + 10;
    
    heart.style.cssText = `
      position: fixed;
      bottom: -50px;
      left: ${startX}vw;
      font-size: ${size}px;
      opacity: 0.4;
      filter: drop-shadow(0 0 10px ${isGold ? 'var(--accent-gold-glow)' : 'var(--accent-pink-glow)'});
      pointer-events: none;
      z-index: 1;
      animation: floatUp ${duration}s ease-in forwards;
    `;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), duration * 1000);
  }

  // Initial burst and continuous spawn
  for(let i=0; i<30; i++) setTimeout(createSakura, Math.random() * 5000);
  for(let i=0; i<10; i++) setTimeout(createLantern, Math.random() * 8000);
  
  setInterval(createSakura, 800);
  setInterval(createLantern, 4000);
  setInterval(createFloatingHeart, 2500);
  setInterval(createBalloon, 5000);

  // 7. Audio & Spotify Card Handling
  const music = document.getElementById('bg-music');
  const musicToggleMini = document.getElementById('music-toggle-mini');
  const spotifyProgress = document.getElementById('spotify-progress');
  const spotifyIconMini = document.getElementById('music-icon-mini');
  const spotifyIconMain = document.getElementById('spotify-icon-main');
  const visualizerBars = document.querySelectorAll('.visualizer-bar-gold');
  let isPlaying = false;

  // Handle Audio Loading Errors & Debugging
  music.addEventListener('error', (e) => {
    console.error("Audio Error Details:", {
      code: music.error ? music.error.code : 'unknown',
      message: music.error ? music.error.message : 'unknown',
      src: music.src
    });
    
    // Recovery Logic
    if (music.error && (music.error.code === 4 || music.error.code === 3)) {
      console.log("Network error or aborted. Attempting to reload with cache buster...");
      const currentSrc = music.src.split('?')[0];
      music.src = `${currentSrc}?v=${Date.now()}`;
      music.load();
    }
  });

  // Check file availability via fetch
  fetch('assets/bgm.mp4', { method: 'HEAD' })
    .then(response => {
      if (!response.ok) console.error("File bgm.mp4 not found on server (404)!");
      else console.log("File bgm.mp4 exists and is accessible.");
    })
    .catch(err => console.error("Fetch error checking bgm.mp4:", err));

  function updateSpotifyProgress() {
    if (music.duration) {
      const progress = (music.currentTime / music.duration) * 100;
      spotifyProgress.style.width = `${progress}%`;
    }
    
    // Animate visualizer bars
    if (isPlaying) {
      visualizerBars.forEach(bar => {
        bar.classList.add('active');
        bar.style.animationDelay = `${Math.random() * 0.5}s`;
      });
      requestAnimationFrame(updateSpotifyProgress);
    } else {
      visualizerBars.forEach(bar => bar.classList.remove('active'));
    }
  }

  const toggleMusic = () => {
    if (isPlaying) {
      music.pause();
      spotifyIconMini.setAttribute('data-lucide', 'play');
      spotifyIconMain.setAttribute('data-lucide', 'play');
    } else {
      music.play().catch(e => console.log("Audio play blocked", e));
      spotifyIconMini.setAttribute('data-lucide', 'pause');
      spotifyIconMain.setAttribute('data-lucide', 'pause');
      updateSpotifyProgress();
    }
    lucide.createIcons();
    isPlaying = !isPlaying;
  };

  musicToggleMini.addEventListener('click', toggleMusic);
  document.getElementById('spotify-card').querySelector('.spotify-img').addEventListener('click', toggleMusic);

  // 8. Hero Section Navigation
  const startBtn = document.getElementById('start-btn');

  // Start Button Clicked (User Interaction Required for Audio)
  startBtn.addEventListener('click', () => {
    // Scroll to first content section (Gift)
    lenis.scrollTo('#gift');
    
    // Play Music
    if (music.paused) {
      music.play().then(() => {
        isPlaying = true;
        spotifyIconMini.setAttribute('data-lucide', 'pause');
        lucide.createIcons();
        updateSpotifyProgress();
      }).catch(err => console.log("Audio play failed:", err));
    }
  });

  // Cinematic Auto-Scroll Helper
  function cinematicScroll(target, callback) {
    lenis.scrollTo(target, {
      duration: 3,
      easing: (t) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t, // Smooth easeInOut
      onComplete: () => {
        if (callback) callback();
      }
    });
  }

  // 9. Gift Box Interaction
  const openGiftBtn = document.getElementById('open-gift-btn');
  const giftBox = document.querySelector('.gift-box-premium');
  const giftHint = document.querySelector('.hint-premium');

  openGiftBtn.addEventListener('click', () => {
    // Premium Click Feedback
    gsap.to(openGiftBtn, { scale: 0.9, opacity: 0, duration: 0.5, ease: 'power2.in', onComplete: () => {
      openGiftBtn.style.display = 'none';
    }});
    if (giftHint) gsap.to(giftHint, { opacity: 0, y: 10, duration: 0.5 });
    
    giftBox.classList.add('open');
    fireworkBurst(); // Premium Fireworks
    
    // Smooth transition to message
    setTimeout(() => {
      cinematicScroll('#message', () => {
        // Double check initialization
        setTimeout(initTyped, 500);
      });
      
      // Fallback trigger if cinematicScroll's onComplete fails
      setTimeout(() => {
        if (!typedInitialized) {
          console.log("Triggering initTyped via fallback timeout");
          initTyped();
        }
      }, 4000);
    }, 800);
  });

  // 10. Typed.js Initialization with Robust Fallback
  let typedInitialized = false;
  function initTyped() {
    const target = document.getElementById('typed-text');
    if (!target) {
      console.error("Target element #typed-text not found!");
      return;
    }
    
    if (typedInitialized) return;
    
    console.log("Initializing Typed.js...");

    const messageString = "Teruntuk bidadari yang kucintai... ❤️<br><br>" +
                         "Setiap detik bersamamu adalah puisi terindah yang pernah kutulis dalam hidupku. " +
                         "Engkau bukan sekadar teman hidup, melainkan napas dan alasan di balik setiap senyumku.<br><br>" +
                         "Hari ini, di hari kelahiranmu, aku hanya ingin kau tahu bahwa cintaku padamu takkan pernah pudar oleh waktu. " +
                         "Selamat ulang tahun, Sayangku. Selamanya, engkau adalah ratu di hatiku. ❤️✨";

    // Check if library is available
    if (typeof Typed === 'undefined') {
      console.warn("Typed.js library not loaded, using instant reveal.");
      target.innerHTML = messageString;
      typedInitialized = true;
      showHeartAfterText();
      return;
    }

    typedInitialized = true;
    new Typed('#typed-text', {
      strings: [messageString],
      typeSpeed: 40,
      startDelay: 500,
      showCursor: true,
      cursorChar: '|',
      onComplete: (self) => {
        console.log("Typed.js animation finished.");
        showHeartAfterText();
      }
    });
  }

  function showHeartAfterText() {
    const heartContainer = document.getElementById('message-heart-mosaic');
    if (heartContainer) {
      gsap.to(heartContainer, { opacity: 1, duration: 2 });
    }
    setTimeout(createMessageHeart, 500);
  }

  // 10b. Message Photo Heart Animation
  function createMessageHeart() {
    const container = document.getElementById('message-heart-mosaic');
    if (!container) return;
    
    container.innerHTML = ''; // Clear existing
    const numPhotos = 24; // Increased from 18
    const radius = window.innerWidth > 768 ? 10 : 7; 
    
    for (let i = 0; i < numPhotos; i++) {
      const img = document.createElement('img');
      img.src = photoAssets[i % photoAssets.length];
      img.className = 'msg-mosaic-photo';
      container.appendChild(img);

      const t = (i / numPhotos) * Math.PI * 2;
      const x = 16 * Math.pow(Math.sin(t), 3);
      const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));

      gsap.set(img, {
        x: 0,
        y: 0,
        scale: 0,
        opacity: 0,
        rotation: Math.random() * 360
      });

      gsap.to(img, {
        x: x * radius,
        y: y * radius,
        scale: 1,
        opacity: 0.8, // Slightly more transparent for background feel
        rotation: 0,
        duration: 1.5,
        delay: i * 0.08,
        ease: 'back.out(1.7)'
      });

      // Subtle float animation
      gsap.to(img, {
        y: `+=${Math.random() * 15 - 7.5}`,
        x: `+=${Math.random() * 15 - 7.5}`,
        duration: 3 + Math.random() * 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.5 + i * 0.08
      });
    }
  }

  // 11. Countdown Timer (Set to a future date)
  const countdownEl = document.getElementById('countdown');
  const targetDate = new Date('2026-12-31T00:00:00'); 

  function updateCountdown() {
    const now = new Date();
    const diff = targetDate - now;
    
    if (diff <= 0) {
      countdownEl.innerHTML = "Selamat Ulang Tahun Sayang! 🎉";
      return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    countdownEl.innerHTML = `
      <div class="time-box"><span>${d}</span> Hari</div>
      <div class="time-box"><span>${h}</span> Jam</div>
      <div class="time-box"><span>${m}</span> Menit</div>
      <div class="time-box"><span>${s}</span> Detik</div>
    `;
  }
  setInterval(updateCountdown, 1000);
  updateCountdown();

  // 12. Gadisku Premium Swiper Generation
  const swiperWrapperGadisku = document.getElementById('swiper-wrapper-gadisku');
  const gadiskuPhotos = [
    { src: 'assets/photos/p1.jpg', name: 'Your Radiance', quote: 'Engkau adalah cahaya yang menerangi setiap sudut gelap dalam jiwaku. ✨' },
    { src: 'assets/photos/p2.jpg', name: 'The Muse', quote: 'Setiap lekuk wajahmu adalah inspirasi bagi setiap doa yang kupanjatkan. ❤️' },
    { src: 'assets/photos/p3.jpg', name: 'Pure Joy', quote: 'Melihatmu tertawa adalah caraku menemukan surga di dunia ini. 🌸' },
    { src: 'assets/photos/p4.jpg', name: 'Ethereal Beauty', quote: 'Kecantikanmu bukan sekadar apa yang kulihat, tapi apa yang kurasakan saat bersamamu. 💍' },
    { src: 'assets/photos/p5.jpg', name: 'My Forever', quote: 'Aku tak butuh dunia selama aku memilikimu di sisiku selamanya. ❤️' }
  ];

  function createGadiskuSwiper() {
    gadiskuPhotos.forEach((photo) => {
      const slide = document.createElement('div');
      slide.className = 'swiper-slide';
      slide.innerHTML = `<img src="${photo.src}" alt="${photo.name}">`;
      slide.addEventListener('click', () => showQuote(photo.quote));
      swiperWrapperGadisku.appendChild(slide);
    });

    // Initialize Swiper Coverflow
    new Swiper('.premium-swiper', {
      effect: 'coverflow',
      grabCursor: true,
      centeredSlides: true,
      slidesPerView: 'auto',
      coverflowEffect: {
        rotate: 30,
        stretch: 0,
        depth: 100,
        modifier: 1,
        slideShadows: true,
      },
      pagination: { el: '.swiper-pagination', clickable: true },
      navigation: { nextEl: '.swiper-button-next-gold', prevEl: '.swiper-button-prev-gold' },
      autoplay: { delay: 3000, disableOnInteraction: false }
    });
  }

  createGadiskuSwiper();

  // 12c. Interactive Memories Slideshow Logic
  const slideshowData = [
    { src: 'assets/photos/p1.jpg', caption: 'Saat di mana waktu seolah berhenti ketika kau menatapku. ❤️' },
    { src: 'assets/photos/p2.jpg', caption: 'Keindahanmu adalah satu-satunya pemandangan yang tak pernah membosankan. ✨' },
    { src: 'assets/photos/p3.jpg', caption: 'Tawamu adalah simfoni terindah dalam hidupku. 🌸' },
    { src: 'assets/photos/p4.jpg', caption: 'Melangkah bersamamu adalah perjalanan yang tak ingin kuakhiri. 🌍' },
    { src: 'assets/photos/p5.jpg', caption: 'Dalam dekapmu, aku menemukan definisi rumah yang sesungguhnya. ❤️' }
  ];

  let currentSlide = 0;
  let slideInterval;
  let isPaused = false;
  const slideDuration = 5000; // 5 seconds per slide

  const slideImg = document.getElementById('slideshow-img');
  const slideCaption = document.getElementById('slideshow-caption');
  const slideProgress = document.getElementById('slideshow-progress');
  const pausePlayBtn = document.getElementById('pause-play-slide');
  const prevBtn = document.getElementById('prev-slide');
  const nextBtn = document.getElementById('next-slide');

  function updateSlide() {
    const slide = slideshowData[currentSlide];
    
    // Animate transition
    gsap.to(slideImg, {
      opacity: 0,
      scale: 1.1,
      duration: 0.5,
      onComplete: () => {
        slideImg.src = slide.src;
        slideCaption.textContent = slide.caption;
        gsap.to(slideImg, { opacity: 1, scale: 1, duration: 1, ease: 'power2.out' });
        resetProgress();
      }
    });
  }

  function resetProgress() {
    gsap.set(slideProgress, { width: '0%' });
    if (!isPaused) {
      gsap.to(slideProgress, {
        width: '100%',
        duration: slideDuration / 1000,
        ease: 'none',
        onComplete: nextSlide
      });
    }
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % slideshowData.length;
    updateSlide();
  }

  function prevSlide() {
    currentSlide = (currentSlide - 1 + slideshowData.length) % slideshowData.length;
    updateSlide();
  }

  function togglePause() {
    isPaused = !isPaused;
    const icon = pausePlayBtn.querySelector('i');
    if (isPaused) {
      icon.setAttribute('data-lucide', 'play');
      gsap.killTweensOf(slideProgress);
    } else {
      icon.setAttribute('data-lucide', 'pause');
      const currentWidth = parseFloat(slideProgress.style.width) || 0;
      const remainingDuration = (slideDuration * (100 - currentWidth)) / 100000;
      gsap.to(slideProgress, {
        width: '100%',
        duration: remainingDuration,
        ease: 'none',
        onComplete: nextSlide
      });
    }
    lucide.createIcons();
  }

  prevBtn.addEventListener('click', () => {
    gsap.killTweensOf(slideProgress);
    prevSlide();
  });
  nextBtn.addEventListener('click', () => {
    gsap.killTweensOf(slideProgress);
    nextSlide();
  });
  pausePlayBtn.addEventListener('click', togglePause);

  // Start slideshow when it enters view
  ScrollTrigger.create({
    trigger: '#memories-slideshow',
    start: 'top 80%',
    onEnter: () => {
      if (!slideInterval) {
        updateSlide();
        slideInterval = true;
      }
    }
  });

  // 12d. Open When Letters Logic - Fixed Mapping
  const letterData = {
    'sad': { 
      title: 'When the Clouds Gather... ☁️', 
      text: 'Sayang, jika dunia terasa berat dan air mata mulai jatuh, ingatlah bahwa pundakku selalu ada untukmu. Engkau tidak pernah sendirian dalam kegelapan. Aku akan menjadi cahayamu, memelukmu hingga badai berlalu. Aku mencintaimu, lebih dari yang bisa kau bayangkan. ❤️',
      img: 'assets/photos/sedih.jpeg'
    },
    'happy': { 
      title: 'When the Sun Shines... ☀️', 
      text: 'Kebahagiaanmu adalah musik terindah di telingaku. Simpanlah tawa itu, Sayang, karena ia adalah harta karun paling berharga dalam hidupku. Mari kita rayakan setiap detik keajaiban ini bersama. Aku sangat bangga memilikimu! 🎉',
      img: 'assets/photos/bahagia.jpeg'
    },
    'miss': { 
      title: 'When the Distance Whispers... ❤️', 
      text: 'Setiap detik tanpamu terasa seperti selamanya. Namun, dalam kerinduan ini, cintaku tumbuh semakin dalam. Tutup matamu, rasakan detak jantungku yang memanggil namamu. Kita akan segera bertemu, dan aku takkan melepaskanmu lagi. 🌸',
      img: 'assets/photos/kangen.jpeg'
    },
    'tired': { 
      title: 'When the Journey Exhausts... 🔋', 
      text: 'Istirahatlah dalam pelukan cintaku, bidadariku. Engkau telah berjuang dengan luar biasa. Biarkan aku yang menjagamu malam ini. Tidurlah dengan tenang, bermimpilah tentang masa depan indah yang sedang kita bangun bersama. Aku selalu di sini. 🌙',
      img: 'assets/photos/lelah.jpeg'
    }
  };

  window.openLetter = (type) => {
    // Explicitly handle type to prevent mapping errors
    const key = type.trim().toLowerCase();
    const data = letterData[key];
    
    if (!data) return;

    const modal = document.getElementById('letter-modal');
    const titleEl = modal.querySelector('h3');
    const bodyEl = modal.querySelector('.letter-body');
    
    titleEl.textContent = data.title;
    bodyEl.innerHTML = `
      <div class="letter-img-wrapper">
        <img src="${data.img}" alt="${data.title}" class="letter-photo" id="scrolling-photo">
      </div>
      <p class="letter-text-quote">${data.text}</p>
      <p class="letter-footer">Selamanya Milikmu ❤️</p>
    `;
    
    modal.classList.add('active');
    gsap.from('.modal-content', { scale: 0.8, opacity: 0, duration: 0.5, ease: 'back.out(1.7)' });

    // Auto-scroll animation for photo
    const photo = document.getElementById('scrolling-photo');
    photo.onload = () => {
      const wrapperHeight = 400;
      const photoHeight = photo.offsetHeight;
      if (photoHeight > wrapperHeight) {
        gsap.to(photo, {
          top: `-${photoHeight - wrapperHeight}px`,
          duration: 10,
          ease: 'linear',
          repeat: -1,
          yoyo: true,
          delay: 1
        });
      }
    };
  };

  // 12c. Fireworks & Premium Animations
  function fireworkBurst() {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
      return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      // since particles fall down, start a bit higher than random
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  }

  function createBalloon() {
    const balloon = document.createElement('div');
    balloon.className = 'balloon';
    const startX = Math.random() * 100;
    const size = Math.random() * 20 + 30;
    const duration = Math.random() * 10 + 10;
    const colors = ['#d4af37', '#f1d592', '#ffffff', '#e0aaff'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    balloon.style.cssText = `
      left: ${startX}vw;
      width: ${size}px;
      height: ${size * 1.2}px;
      background: ${randomColor};
      box-shadow: inset -5px -5px 15px rgba(0,0,0,0.2), 0 0 15px ${randomColor}66;
      animation: floatBalloon ${duration}s linear forwards;
    `;
    document.body.appendChild(balloon);
    setTimeout(() => balloon.remove(), duration * 1000);
  }

  // 13. Hidden Surprise & Timeline Logic
  window.showSecret = (text) => {
    showQuote(text); // Reuse quote modal for secrets
  };

  // Timeline Cinematic Animations
  const timelineItems = document.querySelectorAll('.timeline-item');
  timelineItems.forEach((item, index) => {
    gsap.from(item.querySelector('.timeline-content'), {
      scrollTrigger: {
        trigger: item,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
      },
      x: index % 2 === 0 ? -100 : 100,
      opacity: 0,
      duration: 1.5,
      ease: 'power4.out'
    });

    gsap.from(item.querySelector('.timeline-dot-gold'), {
      scrollTrigger: {
        trigger: item,
        start: 'top 80%',
      },
      scale: 0,
      duration: 1,
      ease: 'back.out(1.7)'
    });
  });

  // Timeline Glow Animation
  gsap.to('#timeline-glow', {
    height: '100%',
    scrollTrigger: {
      trigger: '.timeline-container',
      start: 'top center',
      end: 'bottom center',
      scrub: true,
      onUpdate: (self) => {
        // Create occasional particles as the line grows
        if (Math.random() > 0.9) createTimelineParticle(self.progress);
      }
    }
  });

  // 13b. Movie Credits Logic
  const creditsBtn = document.getElementById('show-credits-btn');
  const creditsOverlay = document.getElementById('movie-credits');
  const closeCredits = document.querySelector('.close-credits-premium');
  let creditsTween;

  creditsBtn.addEventListener('click', () => {
    creditsOverlay.style.display = 'flex';
    creditsOverlay.classList.add('active');
    lenis.stop(); // Stop scroll

    const content = creditsOverlay.querySelector('.credits-content-premium');
    const duration = 35; // 35 seconds for premium credits

    creditsTween = gsap.to(content, {
      top: `-${content.offsetHeight}`,
      duration: duration,
      ease: 'none',
      onComplete: () => {
        closeCredits.classList.add('show');
      }
    });
  });

  closeCredits.addEventListener('click', () => {
    creditsOverlay.style.display = 'none';
    creditsOverlay.classList.remove('active');
    closeCredits.classList.remove('show');
    if (creditsTween) creditsTween.kill();
    gsap.set('.credits-content-premium', { top: '100%' });
    lenis.start();
  });

   function createTimelineParticle(progress) {
     const particle = document.createElement('div');
     particle.className = 'cursor-trail';
     const timeline = document.querySelector('.timeline-line');
     const rect = timeline.getBoundingClientRect();
     
     particle.style.left = (rect.left + rect.width/2) + 'px';
     particle.style.top = (rect.top + rect.height * progress) + 'px';
     document.body.appendChild(particle);
 
     gsap.to(particle, {
       x: (Math.random() - 0.5) * 100,
       y: (Math.random() - 0.5) * 100,
       opacity: 0,
       scale: 0,
       duration: 2,
       onComplete: () => particle.remove()
     });
   }

   window.hideQuote = () => {
    const overlay = document.getElementById('quote-overlay');
    overlay.classList.remove('active');
    setTimeout(() => {
      overlay.style.display = 'none';
      lenis.start();
    }, 500);
  };

  // 22. Quote Modal Logic
  window.showQuote = (text) => {
    const overlay = document.getElementById('quote-overlay');
    const textEl = document.getElementById('quote-text-large');
    textEl.textContent = text;
    overlay.style.display = 'flex';
    setTimeout(() => overlay.classList.add('active'), 10);
    
    // Disable scroll when quote is open
    lenis.stop();
  };

  // 13. Modal Logic
  const showLetterBtn = document.getElementById('show-letter-btn');
  const letterModal = document.getElementById('letter-modal');
  const closeModal = document.querySelector('.close-modal');
  const toGalleryBtn = document.getElementById('to-gallery-btn');

  showLetterBtn.addEventListener('click', () => {
    letterModal.classList.add('active');
    gsap.from('.modal-content', { scale: 0.8, opacity: 0, duration: 0.5, ease: 'back.out(1.7)' });
  });

  closeModal.addEventListener('click', () => {
    gsap.to('.modal-content', { scale: 0.8, opacity: 0, duration: 0.3, onComplete: () => letterModal.classList.remove('active') });
  });

  letterModal.addEventListener('click', (e) => {
    if (e.target === letterModal) closeModal.click();
  });

  toGalleryBtn.addEventListener('click', () => {
    lenis.scrollTo('#gallery');
    
    // Trigger sequential reveal for Gadisku grid
    const items = document.querySelectorAll('.gadisku-item');
    items.forEach((item, index) => {
      gsap.to(item, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: index * 0.5, // 0.5s interval as requested
        ease: 'power2.out'
      });
    });
  });

  // 14. GSAP Cinematic Animations
  gsap.registerPlugin(ScrollTrigger);

  // Smooth Parallax for All Sections
  sections.forEach(section => {
    gsap.to(section.querySelector('.container'), {
      scrollTrigger: {
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
      },
      y: -30,
      ease: 'none'
    });
  });

  // Magnetic Buttons
  const magneticBtns = document.querySelectorAll('.magnetic');
  magneticBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      gsap.to(btn, {
        x: x * 0.3,
        y: y * 0.3,
        duration: 0.3,
        ease: 'power2.out'
      });
    });

    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: 'elastic.out(1, 0.3)'
      });
    });
  });

  // Custom Cursor Logic
  const cursorDot = document.querySelector('.cursor-dot');
  const cursorOutline = document.querySelector('.cursor-outline');
  const mouseGlow = document.getElementById('mouse-glow');

  if (window.innerWidth >= 1024) {
    window.addEventListener('mousemove', (e) => {
      const posX = e.clientX;
      const posY = e.clientY;

      // Cursor position
      gsap.to(cursorDot, { duration: 0.1, x: posX, y: posY });
      gsap.to(cursorOutline, { duration: 0.5, x: posX, y: posY });

      // Magical Trail
      createCursorTrail(posX, posY);

      // Mouse glow position
      if (mouseGlow) {
        mouseGlow.style.opacity = '1';
        gsap.to(mouseGlow, { duration: 2, x: posX, y: posY, ease: 'power2.out' });
      }

      // Card Spotlight
      document.querySelectorAll('.glass-premium').forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      });
    });

    function createCursorTrail(x, y) {
      const trail = document.createElement('div');
      trail.className = 'cursor-trail';
      trail.style.left = x + 'px';
      trail.style.top = y + 'px';
      document.body.appendChild(trail);

      gsap.to(trail, {
        scale: 0,
        opacity: 0,
        x: (Math.random() - 0.5) * 50,
        y: (Math.random() - 0.5) * 50,
        duration: 1,
        onComplete: () => trail.remove()
      });
    }

    // Cursor hover effects
    const clickables = document.querySelectorAll('a, button, .nav-btn, .nav-tag, .swiper-slide, .gift-box-premium');
    clickables.forEach(el => {
      el.addEventListener('mouseenter', () => {
        gsap.to(cursorOutline, { duration: 0.3, width: 60, height: 60, backgroundColor: 'rgba(212, 175, 55, 0.1)', borderColor: 'transparent' });
        gsap.to(cursorDot, { duration: 0.3, scale: 0.5 });
      });
      el.addEventListener('mouseleave', () => {
        gsap.to(cursorOutline, { duration: 0.3, width: 40, height: 40, backgroundColor: 'transparent', borderColor: 'rgba(212, 175, 55, 0.6)' });
        gsap.to(cursorDot, { duration: 0.3, scale: 1 });
      });
    });

    // Parallax for visual card
    gsap.to('.visual-card-premium', {
      scrollTrigger: {
        trigger: '#welcome',
        start: 'top top',
        end: 'bottom top',
        scrub: 1
      },
      y: -50,
      rotateY: 5
    });

    // Mouse Parallax for Background
    document.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      gsap.to('.bg-overlay', { duration: 1, x: x, y: y, ease: 'power2.out' });
    });
  }

    // Advanced Scroll Reveals
    sections.forEach(section => {
      gsap.to(section, {
        scrollTrigger: {
          trigger: section,
          start: 'top 85%',
          onEnter: () => {
            section.classList.add('is-visible');
            
            // Premium Staggered Text Reveal
            const revealTexts = section.querySelectorAll('.reveal-text');
            revealTexts.forEach((rt, idx) => {
              gsap.to(rt.querySelectorAll('span span'), {
                y: 0,
                duration: 1.5,
                stagger: 0.1,
                ease: 'power4.out',
                delay: idx * 0.2
              });
            });

            // Card Floating Entrance
            const cards = section.querySelectorAll('.glass-premium');
            gsap.from(cards, {
              y: 60,
              rotateX: 10,
              opacity: 0,
              duration: 2,
              stagger: 0.3,
              ease: 'expo.out'
            });
          }
        }
      });
    });

  // 18. Side Scroll Navigation Logic
  const dots = document.querySelectorAll('.nav-dot');
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const target = dot.getAttribute('data-target');
      lenis.scrollTo(target);
    });
  });

  ScrollTrigger.create({
    trigger: 'body',
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (self) => {
      const scrollPos = window.scrollY + window.innerHeight / 2;
      sections.forEach((section, i) => {
        if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
          dots.forEach(d => d.classList.remove('active'));
          if(dots[i]) dots[i].classList.add('active');
        }
      });
    }
  });

  // 19. Wishes Wall Overhaul (Sequential Typing)
  let currentWishIndex = 0;
  const wishesData = [
    { icon: '✨', text: 'Semoga semesta selalu berkonspirasi untuk mewujudkan setiap mimpi indahmu.' },
    { icon: '👑', text: 'Semoga kedewasaan membawamu menjadi pribadi yang semakin anggun dan bercahaya.' },
    { icon: '🌹', text: 'Semoga setiap langkahmu dihiasi dengan keberkahan dan kebahagiaan yang tak bertepi.' },
    { icon: '🕊️', text: 'Semoga kedamaian selalu menyelimuti hatimu, apa pun badai yang menghadang di luar sana.' },
    { icon: '💫', text: 'Semoga keberuntungan selalu menyertaimu, sebagaimana engkau menjadi keberuntungan bagiku.' },
    { icon: '♾️', text: 'Semoga kita terus melangkah bersama, mengukir keabadian dalam setiap detik yang kita lalui.' }
  ];

  function showWish(index) {
    const iconEl = document.getElementById('active-wish-icon');
    const textEl = document.getElementById('active-wish-text');
    const nextBtn = document.getElementById('next-wish-btn');
    const card = document.getElementById('active-wish-card');
    const actionsContainer = document.querySelector('.wishes-actions');

    // Reset card
    gsap.to(card, { opacity: 0, y: 20, duration: 0.5, onComplete: () => {
      iconEl.textContent = wishesData[index].icon;
      textEl.textContent = '';
      nextBtn.style.display = 'none';
      if (actionsContainer) actionsContainer.classList.remove('show');
      
      gsap.to(card, { opacity: 1, y: 0, duration: 0.5 });

      new Typed('#active-wish-text', {
        strings: [wishesData[index].text],
        typeSpeed: 40,
        showCursor: false,
        onComplete: () => {
          // Show the button with a more dramatic entrance
          nextBtn.style.display = 'inline-flex'; // Use flex for icon alignment
          if (actionsContainer) actionsContainer.classList.add('show');
          
          nextBtn.innerHTML = index < wishesData.length - 1 ? 
            'Hear Next Wish <i data-lucide="chevron-right" style="width:16px; margin-left:8px;"></i>' : 
            'The Grand Finale ❤️';
          
          lucide.createIcons(); // Re-render icons for the new button content
          
          gsap.fromTo(nextBtn, 
            { opacity: 0, y: 20, scale: 0.8 }, 
            { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'back.out(1.7)' }
          );

          if (index === wishesData.length - 1) {
            nextBtn.onclick = () => lenis.scrollTo('#final');
          } else {
            nextBtn.onclick = () => {
              currentWishIndex++;
              showWish(currentWishIndex);
            };
          }
        }
      });
    }});
  }

  document.getElementById('next-wish-btn').addEventListener('click', () => {
    if (currentWishIndex < wishesData.length - 1) {
      currentWishIndex++;
      showWish(currentWishIndex);
    }
  });

  function revealWishes() {
    currentWishIndex = 0;
    showWish(0);
  }

  // 20. Digital Cake Interaction
  const blowBtn = document.getElementById('blow-btn');
  const flame = document.getElementById('flame');
  
  blowBtn.addEventListener('click', () => {
    flame.classList.add('off');
    blowBtn.textContent = 'Wish Granted! ✨';
    blowBtn.classList.remove('glowing-gold');
    
    fireworkBurst(); // Premium Fireworks
    
    // Confetti Explosion
    confetti({
      particleCount: 200,
      spread: 90,
      origin: { y: 0.7 },
      colors: ['#d4af37', '#f1d592', '#ffffff', '#ffd700']
    });

    setTimeout(() => {
      lenis.scrollTo('#wishes');
      // Trigger Wishes Reveal after scroll
      setTimeout(revealWishes, 1000);
    }, 2000);
  });

  // 21. Floating Polaroids
  function spawnPolaroid() {
    const polaroid = document.createElement('div');
    polaroid.className = 'floating-polaroid';
    const randomImg = photoAssets[Math.floor(Math.random() * photoAssets.length)];
    polaroid.innerHTML = `<img src="${randomImg}" alt="Memory">`;
    
    const startX = Math.random() * window.innerWidth;
    const duration = 15 + Math.random() * 10;
    
    document.body.appendChild(polaroid);
    
    gsap.set(polaroid, {
      x: startX,
      y: window.innerHeight + 100,
      opacity: 0,
      rotation: Math.random() * 40 - 20
    });

    gsap.to(polaroid, {
      y: -200,
      opacity: 0.6,
      rotation: Math.random() * 40 - 20,
      duration: duration,
      ease: 'none',
      onComplete: () => polaroid.remove()
    });
  }

  setInterval(spawnPolaroid, 5000);

  // Initial reveal for hero if already visible
  setTimeout(() => {
    const heroReveal = document.querySelector('#welcome .reveal-text');
    if (heroReveal) heroReveal.classList.add('active');
  }, 2500);

  // 15. Final Section Actions
  const restartBtn = document.getElementById('restart-btn');
  if (restartBtn) {
    restartBtn.addEventListener('click', () => {
      lenis.scrollTo('#welcome');
      if (giftBox) giftBox.classList.remove('open');
      
      // Reset Typed State
      typedInitialized = false;
      const typedEl = document.getElementById('typed-text');
      if (typedEl) typedEl.textContent = '';
      
      // Clear message heart
      const msgHeart = document.getElementById('message-heart-mosaic');
      if (msgHeart) msgHeart.innerHTML = '';
    });
  }

  // 16. Sound Effects (Subtle)
  const playSFX = (type) => {
    // Note: You can add actual sound files here
    // For now we use the main music toggle as an example
  };

  const buttons = document.querySelectorAll('button');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => playSFX('click'));
  });

  // 17. Photo Heart Mosaic Animation (Repeating Every 5s)
  function createHeartMosaic(containerId, usePhotos = false) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = ''; // Clear existing
    
    const count = usePhotos ? 24 : 36; // More items for fuller heart
    const colors = ['var(--accent-gold)', '#ffffff', '#f1d592', 'var(--accent-pink)'];
    
    for (let i = 0; i < count; i++) {
      let element;
      if (usePhotos) {
        element = document.createElement('img');
        element.className = 'mosaic-photo';
        element.src = photoAssets[i % photoAssets.length];
      } else {
        element = document.createElement('div');
        element.className = 'mosaic-particle';
        const color = colors[Math.floor(Math.random() * colors.length)];
        element.style.cssText = `
          width: ${Math.random() * 8 + 4}px;
          height: ${Math.random() * 8 + 4}px;
          background: ${color};
          border-radius: 50%;
          box-shadow: 0 0 10px ${color};
        `;
      }
      
      container.appendChild(element);
      
      // Heart Shape Logic
      const angle = (i / count) * Math.PI * 2;
      const x = 16 * Math.pow(Math.sin(angle), 3);
      const y = -(13 * Math.cos(angle) - 5 * Math.cos(2 * angle) - 2 * Math.cos(3 * angle) - Math.cos(4 * angle));
      
      const multiplier = usePhotos ? 18 : 12;
      
      gsap.set(element, { x: 0, y: 0, opacity: 0, scale: 0 });
      
      gsap.to(element, {
        x: x * multiplier,
        y: y * multiplier,
        opacity: usePhotos ? 0.7 : 0.6,
        scale: 1,
        duration: 1.5,
        delay: i * 0.08,
        ease: 'back.out(1.7)',
        onComplete: () => {
          // Subtle hover animation
          gsap.to(element, {
            y: (y * multiplier) + 8,
            duration: 2.5,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: Math.random() * 2
          });
        }
      });
    }
  }

  // 13a. Initialize Heart Mosaics
  createHeartMosaic('message-heart-mosaic', false); // Keep particles for message
  createHeartMosaic('heart-mosaic', true); // Use photos for final section

  // Repeat final heart mosaic every 5 seconds (as requested)
   setInterval(() => {
     const finalSection = document.getElementById('final');
     if (finalSection && finalSection.classList.contains('is-visible')) {
       createHeartMosaic('heart-mosaic', true);
     }
   }, 5000);

  // Glow pulse for buttons
  gsap.to('.glowing-gold', {
    boxShadow: '0 0 40px rgba(212, 175, 55, 0.6)',
    duration: 1.5,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  });

});
