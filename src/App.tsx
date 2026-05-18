import { useState, useEffect, useRef } from 'react';

const COLORS = {
  cream: '#F5F0E8',
  dark: '#1C1410',
  brown: '#4A2C17',
  amber: '#C17A3A',
  gold: '#D4A853',
  sage: '#7A9E7E',
  rose: '#C27B7B',
  muted: '#8B7355',
  light: '#EDE8DF',
  white: '#FDFBF7',
};

const VALUES_LIST = [
  'Autenticidad',
  'Justicia',
  'Aventura',
  'Libertad',
  'Compasión',
  'Lealtad',
  'Creatividad',
  'Logro',
  'Disciplina',
  'Paz interior',
  'Familia',
  'Resiliencia',
  'Generosidad',
  'Respeto',
  'Gratitud',
  'Salud',
  'Honestidad',
  'Servicio',
  'Independencia',
  'Valentía',
  'Amor',
  'Crecimiento',
  'Integridad',
  'Propósito',
];

const WHEEL_AREAS = [
  { key: 'salud', label: 'Salud y Bienestar', icon: '🏥', color: '#7A9E7E' },
  {
    key: 'crecimiento',
    label: 'Crecimiento Personal',
    icon: '🌱',
    color: '#D4A853',
  },
  {
    key: 'finanzas',
    label: 'Finanzas y Abundancia',
    icon: '💰',
    color: '#C17A3A',
  },
  {
    key: 'diversion',
    label: 'Diversión y Recreación',
    icon: '🎭',
    color: '#C27B7B',
  },
  {
    key: 'relaciones',
    label: 'Relaciones y Amor',
    icon: '❤️',
    color: '#A07BC2',
  },
  { key: 'entorno', label: 'Entorno y Hogar', icon: '🏠', color: '#7BA8C2' },
  {
    key: 'carrera',
    label: 'Carrera y Propósito',
    icon: '🎯',
    color: '#C2A27B',
  },
  {
    key: 'espiritualidad',
    label: 'Espiritualidad',
    icon: '🔮',
    color: '#7BC2B8',
  },
];

const GRATITUDE_PROMPTS = [
  '¿Por qué estoy vivo/a hoy?',
  'Una persona que me hizo mejor esta semana',
  'Un reto que me hizo crecer',
  'Algo de mi cuerpo que funciona perfectamente',
  'Un recuerdo que me pone el corazón feliz',
  'Un privilegio cotidiano que doy por sentado',
  '¿Qué aprendí esta semana?',
  'Un lugar que me da paz',
  'Algo que tengo hoy que no tenía hace 5 años',
  'Una fortaleza mía que me ha sacado adelante',
  'Una conversación que me aportó mucho',
  'Una oportunidad que se abrió para mí',
  'Un mentor o inspiración en mi vida',
  'Algo pequeño que hoy me hizo sonreír',
  '¿Qué amo de mi trabajo o propósito?',
  'Una persona que me ama incondicionalmente',
  'Un hábito mío que me enorgullece',
  'Un libro, podcast o idea que cambió algo en mí',
  'Un error del que aprendí algo valioso',
  'Algo del mundo natural que me maravilla',
  'Un logro pequeño de esta semana',
  'Una forma en que he mejorado en el último año',
  '¿Qué es lo más bello de mi carácter?',
  'Un sueño que sigo creyendo posible',
  'Una dificultad que me hizo más fuerte',
  'Algo de mi historia que hoy tiene sentido',
  'Una cosa que tengo y muchos no',
  'Un cambio positivo que noto en mí',
  '¿A quién debo una carta de agradecimiento?',
  '¿Qué ha cambiado en mí este mes?',
];

const ESSENTIAL_QUESTIONS = [
  {
    q: 'Pregunta 1',
    text: 'Si tuvieras garantizado que no puedes fallar, ¿qué harías con tu vida?',
  },
  {
    q: 'Pregunta 2',
    text: '¿Qué quieres que las personas que amas recuerden de ti cuando ya no estés?',
  },
  {
    q: 'Pregunta 3',
    text: '¿En qué momento de tu vida te has sentido más verdaderamente tú mismo/a?',
  },
  {
    q: 'Pregunta 4',
    text: '¿Qué te impide ser la versión de ti que más admiras?',
  },
  {
    q: 'Pregunta 5',
    text: 'Si tu yo de 80 años pudiera darte un consejo hoy, ¿qué te diría?',
  },
];

const HABIT_EXAMPLES = [
  'Levantarme a la hora definida',
  'Meditar o respirar conscientemente',
  'Escribir 3 gratitudes',
  'Definir mis 3 prioridades del día',
  'Leer 10-20 páginas',
  'Movimiento físico (20 min)',
  'Beber suficiente agua',
  'Afirmaciones en voz alta',
  'Preparar el día siguiente',
  'Dormir a la hora definida',
];

const INSPIRING_QUOTES = [
  {
    text: 'El único modo de hacer un gran trabajo es amar lo que haces.',
    author: 'Steve Jobs',
  },
  { text: 'Cuídate: eres tu activo más valioso.', author: 'Jim Rohn' },
  {
    text: 'No esperes el momento perfecto. Toma el momento y hazlo perfecto.',
    author: 'Anónimo',
  },
  {
    text: 'La disciplina es elegir entre lo que quieres ahora y lo que quieres siempre.',
    author: 'Abraham Lincoln',
  },
  {
    text: 'La gratitud desbloquea la plenitud de la vida.',
    author: 'Melody Beattie',
  },
  {
    text: 'Sé el cambio que deseas ver en el mundo.',
    author: 'Mahatma Gandhi',
  },
  {
    text: 'No puedes volver atrás y cambiar el comienzo, pero puedes empezar donde estás.',
    author: 'C.S. Lewis',
  },
  {
    text: 'Quien tiene un porqué para vivir puede soportar casi cualquier cómo.',
    author: 'Viktor Frankl',
  },
];

// Styles
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Lora:ital,wght@0,400;0,500;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: ${COLORS.cream};
    color: ${COLORS.dark};
    min-height: 100vh;
  }

  .app { min-height: 100vh; }

  /* LANDING */
  .landing {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
    background: linear-gradient(135deg, #1C1410 0%, #2D1F12 40%, #4A2C17 100%);
    padding: 40px 20px;
  }

  .landing-bg {
    position: absolute; inset: 0;
    background: radial-gradient(ellipse at 20% 50%, rgba(193,122,58,0.15) 0%, transparent 60%),
                radial-gradient(ellipse at 80% 20%, rgba(212,168,83,0.1) 0%, transparent 50%);
  }

  .landing-ornament {
    position: absolute;
    width: 300px; height: 300px;
    border-radius: 50%;
    border: 1px solid rgba(212,168,83,0.1);
    top: -100px; right: -100px;
  }

  .landing-ornament2 {
    position: absolute;
    width: 200px; height: 200px;
    border-radius: 50%;
    border: 1px solid rgba(193,122,58,0.15);
    bottom: 50px; left: -50px;
  }

  .landing-content { position: relative; z-index: 1; text-align: center; max-width: 600px; }

  .landing-star { font-size: 28px; color: ${COLORS.gold}; margin-bottom: 24px; letter-spacing: 12px; }

  .landing-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(36px, 6vw, 64px);
    color: ${COLORS.cream};
    line-height: 1.15;
    margin-bottom: 12px;
    font-weight: 700;
  }

  .landing-title span { color: ${COLORS.gold}; font-style: italic; }

  .landing-subtitle {
    font-family: 'Lora', serif;
    font-size: clamp(14px, 2vw, 18px);
    color: rgba(245,240,232,0.65);
    margin-bottom: 48px;
    line-height: 1.7;
    font-style: italic;
  }

  .landing-divider {
    width: 80px; height: 1px;
    background: linear-gradient(90deg, transparent, ${COLORS.gold}, transparent);
    margin: 0 auto 48px;
  }

  .landing-modules {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
    gap: 12px;
    margin-bottom: 48px;
    width: 100%;
  }

  .landing-module {
    background: rgba(245,240,232,0.05);
    border: 1px solid rgba(212,168,83,0.2);
    border-radius: 12px;
    padding: 16px 12px;
    text-align: left;
    backdrop-filter: blur(4px);
  }

  .landing-module-icon { font-size: 20px; margin-bottom: 8px; }
  .landing-module-name {
    font-size: 11px;
    color: rgba(245,240,232,0.8);
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    line-height: 1.4;
  }

  .btn-primary {
    background: linear-gradient(135deg, ${COLORS.amber}, ${COLORS.gold});
    color: ${COLORS.dark};
    border: none;
    border-radius: 50px;
    padding: 18px 48px;
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    font-weight: 500;
    cursor: pointer;
    letter-spacing: 0.5px;
    transition: all 0.3s ease;
    box-shadow: 0 8px 32px rgba(193,122,58,0.3);
  }

  .btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 40px rgba(193,122,58,0.4);
  }

  /* MAIN APP */
  .main-app {
    display: flex;
    min-height: 100vh;
    flex-direction: column;
  }

  /* TOP NAV */
  .top-nav {
    background: ${COLORS.dark};
    padding: 0 24px;
    display: flex;
    align-items: center;
    gap: 0;
    overflow-x: auto;
    scrollbar-width: none;
    position: sticky;
    top: 0;
    z-index: 100;
    box-shadow: 0 2px 20px rgba(0,0,0,0.3);
  }

  .top-nav::-webkit-scrollbar { display: none; }

  .nav-logo {
    font-family: 'Playfair Display', serif;
    color: ${COLORS.gold};
    font-size: 14px;
    font-style: italic;
    white-space: nowrap;
    margin-right: 24px;
    padding-right: 24px;
    border-right: 1px solid rgba(212,168,83,0.3);
    flex-shrink: 0;
  }

  .nav-items { display: flex; gap: 0; }

  .nav-item {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 16px 16px;
    color: rgba(245,240,232,0.5);
    font-size: 11px;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    cursor: pointer;
    border-bottom: 2px solid transparent;
    transition: all 0.2s;
    white-space: nowrap;
    flex-shrink: 0;
    border: none;
    background: none;
    font-family: 'DM Sans', sans-serif;
  }

  .nav-item:hover { color: rgba(245,240,232,0.8); }
  .nav-item.active { color: ${COLORS.gold}; border-bottom: 2px solid ${COLORS.gold}; }
  .nav-item-icon { font-size: 14px; }

  /* CONTENT */
  .content { flex: 1; padding: 32px 24px; max-width: 900px; margin: 0 auto; width: 100%; }

  .section-header { margin-bottom: 32px; }

  .section-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(24px, 4vw, 36px);
    color: ${COLORS.brown};
    margin-bottom: 8px;
    font-weight: 700;
  }

  .section-title span { color: ${COLORS.amber}; font-style: italic; }

  .section-subtitle {
    font-family: 'Lora', serif;
    font-size: 15px;
    color: ${COLORS.muted};
    font-style: italic;
    line-height: 1.6;
  }

  .divider {
    height: 1px;
    background: linear-gradient(90deg, ${COLORS.amber}, transparent);
    margin: 16px 0 24px;
    width: 120px;
  }

  /* CARDS */
  .card {
    background: ${COLORS.white};
    border-radius: 20px;
    padding: 28px;
    margin-bottom: 24px;
    box-shadow: 0 2px 16px rgba(74,44,23,0.06);
    border: 1px solid rgba(193,122,58,0.1);
  }

  .card-title {
    font-family: 'Playfair Display', serif;
    font-size: 18px;
    color: ${COLORS.brown};
    margin-bottom: 16px;
    font-weight: 600;
  }

  /* WHEEL */
  .wheel-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 16px;
    margin-bottom: 24px;
  }

  .wheel-item {
    background: ${COLORS.white};
    border-radius: 16px;
    padding: 20px;
    border: 1px solid rgba(193,122,58,0.1);
    box-shadow: 0 2px 8px rgba(74,44,23,0.04);
  }

  .wheel-item-header { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }
  .wheel-item-icon { font-size: 22px; }
  .wheel-item-label { font-size: 13px; font-weight: 500; color: ${COLORS.brown}; line-height: 1.3; }

  .score-display {
    font-family: 'Playfair Display', serif;
    font-size: 32px;
    font-weight: 700;
    text-align: center;
    margin-bottom: 8px;
  }

  .score-bar-track {
    height: 6px;
    background: ${COLORS.light};
    border-radius: 3px;
    overflow: hidden;
    margin-bottom: 8px;
  }

  .score-bar-fill {
    height: 100%;
    border-radius: 3px;
    transition: width 0.3s ease;
  }

  .score-slider {
    width: 100%;
    appearance: none;
    height: 4px;
    background: ${COLORS.light};
    border-radius: 2px;
    outline: none;
    cursor: pointer;
  }

  .score-slider::-webkit-slider-thumb {
    appearance: none;
    width: 18px; height: 18px;
    border-radius: 50%;
    background: ${COLORS.amber};
    cursor: pointer;
    box-shadow: 0 2px 6px rgba(193,122,58,0.4);
  }

  /* RADAR */
  .radar-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 24px;
    background: ${COLORS.white};
    border-radius: 20px;
    border: 1px solid rgba(193,122,58,0.1);
    box-shadow: 0 2px 16px rgba(74,44,23,0.06);
    margin-bottom: 24px;
  }

  /* VALUES */
  .values-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 20px;
  }

  .value-chip {
    padding: 8px 16px;
    border-radius: 50px;
    font-size: 13px;
    cursor: pointer;
    transition: all 0.2s;
    border: 1.5px solid rgba(193,122,58,0.3);
    background: ${COLORS.white};
    color: ${COLORS.muted};
    font-weight: 400;
  }

  .value-chip:hover { border-color: ${COLORS.amber}; color: ${COLORS.amber}; }

  .value-chip.selected {
    background: ${COLORS.amber};
    color: white;
    border-color: ${COLORS.amber};
    font-weight: 500;
  }

  .value-chip.top5 {
    background: ${COLORS.brown};
    color: ${COLORS.gold};
    border-color: ${COLORS.brown};
    font-weight: 600;
  }

  /* QUESTIONS */
  .question-card {
    background: ${COLORS.white};
    border-radius: 20px;
    padding: 28px;
    margin-bottom: 20px;
    border-left: 4px solid ${COLORS.amber};
    box-shadow: 0 2px 12px rgba(74,44,23,0.06);
  }

  .question-number {
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: ${COLORS.amber};
    font-weight: 600;
    margin-bottom: 8px;
  }

  .question-text {
    font-family: 'Lora', serif;
    font-size: 16px;
    color: ${COLORS.brown};
    margin-bottom: 16px;
    line-height: 1.6;
    font-style: italic;
  }

  .answer-textarea {
    width: 100%;
    border: 1.5px solid rgba(193,122,58,0.2);
    border-radius: 12px;
    padding: 16px;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    color: ${COLORS.dark};
    background: ${COLORS.cream};
    resize: vertical;
    min-height: 100px;
    outline: none;
    transition: border-color 0.2s;
    line-height: 1.6;
  }

  .answer-textarea:focus { border-color: ${COLORS.amber}; background: ${COLORS.white}; }

  /* GRATITUDE */
  .gratitude-day-nav {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 24px;
  }

  .day-indicator {
    font-family: 'Playfair Display', serif;
    font-size: 48px;
    font-weight: 700;
    color: ${COLORS.amber};
    line-height: 1;
  }

  .day-label { font-size: 12px; color: ${COLORS.muted}; text-transform: uppercase; letter-spacing: 1px; }

  .nav-btn {
    width: 40px; height: 40px;
    border-radius: 50%;
    border: 1.5px solid rgba(193,122,58,0.3);
    background: ${COLORS.white};
    color: ${COLORS.amber};
    font-size: 16px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s;
    flex-shrink: 0;
  }

  .nav-btn:hover:not(:disabled) { background: ${COLORS.amber}; color: white; border-color: ${COLORS.amber}; }
  .nav-btn:disabled { opacity: 0.3; cursor: not-allowed; }

  .level-label {
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: ${COLORS.amber};
    font-weight: 600;
    margin-bottom: 6px;
    margin-top: 14px;
  }

  .days-progress {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 24px;
  }

  .day-dot {
    width: 28px; height: 28px;
    border-radius: 50%;
    border: 1.5px solid rgba(193,122,58,0.25);
    background: transparent;
    font-size: 9px;
    color: ${COLORS.muted};
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s;
    font-weight: 500;
  }

  .day-dot.completed { background: ${COLORS.sage}; border-color: ${COLORS.sage}; color: white; }
  .day-dot.current { background: ${COLORS.amber}; border-color: ${COLORS.amber}; color: white; }
  .day-dot:hover { border-color: ${COLORS.amber}; }

  /* AFFIRMATIONS */
  .affirmation-area-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 24px;
  }

  .area-tab {
    padding: 8px 16px;
    border-radius: 50px;
    font-size: 12px;
    font-weight: 500;
    cursor: pointer;
    border: 1.5px solid rgba(193,122,58,0.2);
    background: ${COLORS.white};
    color: ${COLORS.muted};
    transition: all 0.2s;
    font-family: 'DM Sans', sans-serif;
  }

  .area-tab:hover { border-color: ${COLORS.amber}; color: ${COLORS.amber}; }
  .area-tab.active { background: ${COLORS.brown}; color: ${COLORS.gold}; border-color: ${COLORS.brown}; }

  .affirmation-card {
    background: linear-gradient(135deg, ${COLORS.brown}, #2D1F12);
    border-radius: 24px;
    padding: 40px 32px;
    text-align: center;
    margin-bottom: 24px;
    position: relative;
    overflow: hidden;
  }

  .affirmation-card::before {
    content: '"';
    position: absolute;
    top: -10px; left: 20px;
    font-family: 'Playfair Display', serif;
    font-size: 120px;
    color: rgba(212,168,83,0.15);
    line-height: 1;
    pointer-events: none;
  }

  .affirmation-text {
    font-family: 'Playfair Display', serif;
    font-size: clamp(16px, 3vw, 22px);
    color: ${COLORS.cream};
    line-height: 1.6;
    font-style: italic;
    position: relative;
    z-index: 1;
    margin-bottom: 24px;
  }

  .affirmation-nav-row {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 20px;
  }

  .affirmation-counter {
    font-size: 12px;
    color: rgba(212,168,83,0.6);
    letter-spacing: 1px;
  }

  /* HABITS */
  .habits-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
    flex-wrap: wrap;
    gap: 12px;
  }

  .habit-row {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 16px 20px;
    background: ${COLORS.white};
    border-radius: 14px;
    margin-bottom: 10px;
    border: 1px solid rgba(193,122,58,0.1);
    flex-wrap: wrap;
  }

  .habit-name { font-size: 14px; font-weight: 500; color: ${COLORS.brown}; flex: 1; min-width: 120px; }

  .habit-checks {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
  }

  .habit-check {
    width: 24px; height: 24px;
    border-radius: 6px;
    border: 1.5px solid rgba(193,122,58,0.25);
    background: transparent;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 10px;
    transition: all 0.15s;
    flex-shrink: 0;
  }

  .habit-check.done { background: ${COLORS.sage}; border-color: ${COLORS.sage}; color: white; }
  .habit-check:hover:not(.done) { border-color: ${COLORS.amber}; }

  .add-habit-row {
    display: flex;
    gap: 10px;
    margin-top: 16px;
    flex-wrap: wrap;
  }

  .text-input {
    flex: 1;
    padding: 12px 16px;
    border: 1.5px solid rgba(193,122,58,0.2);
    border-radius: 12px;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    background: ${COLORS.white};
    color: ${COLORS.dark};
    outline: none;
    transition: border-color 0.2s;
    min-width: 200px;
  }

  .text-input:focus { border-color: ${COLORS.amber}; }

  .btn-secondary {
    padding: 12px 24px;
    border-radius: 12px;
    border: 1.5px solid ${COLORS.amber};
    background: transparent;
    color: ${COLORS.amber};
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
    white-space: nowrap;
  }

  .btn-secondary:hover { background: ${COLORS.amber}; color: white; }

  .btn-danger {
    padding: 4px 10px;
    border-radius: 8px;
    border: 1px solid rgba(194,123,123,0.3);
    background: transparent;
    color: ${COLORS.rose};
    font-size: 12px;
    cursor: pointer;
    transition: all 0.2s;
    font-family: 'DM Sans', sans-serif;
  }

  .btn-danger:hover { background: ${COLORS.rose}; color: white; }

  /* PRIORITIES */
  .priority-input-row {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 12px;
    background: ${COLORS.white};
    border-radius: 14px;
    padding: 16px 20px;
    border: 1px solid rgba(193,122,58,0.1);
    box-shadow: 0 2px 8px rgba(74,44,23,0.04);
  }

  .priority-number {
    font-family: 'Playfair Display', serif;
    font-size: 28px;
    font-weight: 700;
    width: 40px;
    flex-shrink: 0;
    text-align: center;
  }

  .p1 { color: ${COLORS.amber}; }
  .p2 { color: ${COLORS.sage}; }
  .p3 { color: ${COLORS.rose}; }

  .priority-text-input {
    flex: 1;
    border: none;
    outline: none;
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    color: ${COLORS.dark};
    background: transparent;
  }

  .priority-check {
    width: 32px; height: 32px;
    border-radius: 50%;
    border: 2px solid rgba(193,122,58,0.3);
    background: transparent;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    transition: all 0.2s;
    flex-shrink: 0;
  }

  .priority-check.done { background: ${COLORS.sage}; border-color: ${COLORS.sage}; color: white; }
  .priority-check:hover:not(.done) { border-color: ${COLORS.amber}; }

  /* AI COACH */
  .chat-container {
    background: ${COLORS.white};
    border-radius: 20px;
    border: 1px solid rgba(193,122,58,0.15);
    overflow: hidden;
    margin-bottom: 24px;
    box-shadow: 0 2px 16px rgba(74,44,23,0.06);
  }

  .chat-header {
    background: linear-gradient(135deg, ${COLORS.brown}, #2D1F12);
    padding: 20px 24px;
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .chat-avatar {
    width: 40px; height: 40px;
    border-radius: 50%;
    background: ${COLORS.gold};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    flex-shrink: 0;
  }

  .chat-name { font-weight: 600; color: ${COLORS.cream}; font-size: 15px; }
  .chat-status { font-size: 12px; color: rgba(245,240,232,0.6); }

  .chat-messages {
    padding: 24px;
    min-height: 300px;
    max-height: 400px;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .message {
    max-width: 80%;
    padding: 14px 18px;
    border-radius: 18px;
    font-size: 14px;
    line-height: 1.6;
  }

  .message.ai {
    background: ${COLORS.light};
    color: ${COLORS.dark};
    border-radius: 18px 18px 18px 4px;
    align-self: flex-start;
  }

  .message.user {
    background: ${COLORS.amber};
    color: white;
    border-radius: 18px 18px 4px 18px;
    align-self: flex-end;
  }

  .message.loading {
    background: ${COLORS.light};
    color: ${COLORS.muted};
    font-style: italic;
  }

  .chat-input-row {
    display: flex;
    gap: 10px;
    padding: 20px 24px;
    border-top: 1px solid rgba(193,122,58,0.1);
  }

  .chat-input {
    flex: 1;
    border: 1.5px solid rgba(193,122,58,0.2);
    border-radius: 50px;
    padding: 12px 20px;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    outline: none;
    background: ${COLORS.cream};
    color: ${COLORS.dark};
    transition: border-color 0.2s;
  }

  .chat-input:focus { border-color: ${COLORS.amber}; background: ${COLORS.white}; }

  .chat-send {
    width: 44px; height: 44px;
    border-radius: 50%;
    background: ${COLORS.amber};
    border: none;
    color: white;
    font-size: 16px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s;
    flex-shrink: 0;
  }

  .chat-send:hover { background: ${COLORS.brown}; }
  .chat-send:disabled { opacity: 0.5; cursor: not-allowed; }

  /* REVIEW */
  .review-question {
    margin-bottom: 20px;
  }

  .review-q-label {
    font-size: 13px;
    font-weight: 500;
    color: ${COLORS.amber};
    margin-bottom: 8px;
  }

  /* QUOTE */
  .quote-card {
    background: linear-gradient(135deg, ${COLORS.sage}, #5A7E5E);
    border-radius: 20px;
    padding: 32px;
    text-align: center;
    margin-bottom: 24px;
  }

  .quote-text {
    font-family: 'Playfair Display', serif;
    font-size: clamp(16px, 2.5vw, 20px);
    color: white;
    font-style: italic;
    line-height: 1.7;
    margin-bottom: 12px;
  }

  .quote-author {
    font-size: 13px;
    color: rgba(255,255,255,0.75);
    letter-spacing: 1px;
    text-transform: uppercase;
  }

  /* PROGRESS BAR */
  .progress-summary {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
    gap: 16px;
    margin-bottom: 24px;
  }

  .progress-stat {
    background: ${COLORS.white};
    border-radius: 16px;
    padding: 20px;
    text-align: center;
    border: 1px solid rgba(193,122,58,0.1);
  }

  .stat-number {
    font-family: 'Playfair Display', serif;
    font-size: 36px;
    font-weight: 700;
    color: ${COLORS.amber};
    line-height: 1;
    margin-bottom: 6px;
  }

  .stat-label { font-size: 12px; color: ${COLORS.muted}; text-transform: uppercase; letter-spacing: 0.5px; }

  /* SCROLLBAR */
  .chat-messages::-webkit-scrollbar { width: 4px; }
  .chat-messages::-webkit-scrollbar-track { background: transparent; }
  .chat-messages::-webkit-scrollbar-thumb { background: rgba(193,122,58,0.3); border-radius: 2px; }

  /* RESPONSIVE */
  @media (max-width: 600px) {
    .content { padding: 20px 16px; }
    .card { padding: 20px; }
    .top-nav { padding: 0 12px; }
    .nav-logo { margin-right: 12px; padding-right: 12px; }
    .nav-item { padding: 14px 10px; font-size: 10px; }
    .habit-checks { max-width: 200px; }
  }
`;

// RADAR CHART COMPONENT
function RadarChart({ scores }) {
  const size = 260;
  const cx = size / 2;
  const cy = size / 2;
  const maxR = 100;
  const n = WHEEL_AREAS.length;

  const getPoint = (i, r) => {
    const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
  };

  const gridLevels = [2, 4, 6, 8, 10];

  const polygonPoints = WHEEL_AREAS.map((a, i) => {
    const r = ((scores[a.key] || 1) / 10) * maxR;
    const p = getPoint(i, r);
    return `${p.x},${p.y}`;
  }).join(' ');

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{ maxWidth: '100%' }}
    >
      {gridLevels.map((level) => {
        const r = (level / 10) * maxR;
        const pts = WHEEL_AREAS.map((_, i) => {
          const p = getPoint(i, r);
          return `${p.x},${p.y}`;
        }).join(' ');
        return (
          <polygon
            key={level}
            points={pts}
            fill="none"
            stroke="rgba(193,122,58,0.15)"
            strokeWidth="1"
          />
        );
      })}
      {WHEEL_AREAS.map((_, i) => {
        const outer = getPoint(i, maxR);
        return (
          <line
            key={i}
            x1={cx}
            y1={cy}
            x2={outer.x}
            y2={outer.y}
            stroke="rgba(193,122,58,0.15)"
            strokeWidth="1"
          />
        );
      })}
      <polygon
        points={polygonPoints}
        fill="rgba(193,122,58,0.2)"
        stroke={COLORS.amber}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {WHEEL_AREAS.map((a, i) => {
        const r = ((scores[a.key] || 1) / 10) * maxR;
        const p = getPoint(i, r);
        return <circle key={i} cx={p.x} cy={p.y} r="4" fill={COLORS.amber} />;
      })}
      {WHEEL_AREAS.map((a, i) => {
        const labelR = maxR + 22;
        const p = getPoint(i, labelR);
        return (
          <text
            key={i}
            x={p.x}
            y={p.y}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="11"
            fill={COLORS.muted}
            fontFamily="DM Sans, sans-serif"
          >
            {a.icon}
          </text>
        );
      })}
    </svg>
  );
}

// AFFIRMATIONS DATA
const AFFIRMATIONS = {
  Autoestima: [
    'Soy suficiente exactamente como soy, mientras sigo creciendo.',
    'Me trato con la misma compasión que le daría a un amigo/a querido/a.',
    'Mi valor como persona no depende de mi productividad ni de la opinión de nadie.',
    'Merezco amor, descanso y abundancia, sin necesidad de ganármelos.',
    'Confío en mi intuición: es sabiduría acumulada de toda mi experiencia.',
    'Mis imperfecciones son parte de mi humanidad, no defectos que esconder.',
    'Cada día elijo verme con ojos amables y generosos.',
    'Soy digno/a de ocupar espacio en el mundo con mis ideas, mi voz y mis sueños.',
  ],
  Propósito: [
    'Mi trabajo tiene impacto y sentido: aporto valor real al mundo.',
    'Soy capaz de aprender cualquier habilidad que necesite para avanzar.',
    'Los obstáculos en mi camino son maestros disfrazados.',
    'Cada acción que tomo hoy está construyendo el futuro que deseo.',
    'Tengo ideas únicas y valiosas que el mundo necesita escuchar.',
    'Estoy exactamente donde debo estar, avanzando a mi ritmo ideal.',
    'Elijo el enfoque y la consistencia por encima de la perfección.',
  ],
  Relaciones: [
    'Atraigo relaciones honestas, nutritivas y basadas en el respeto mutuo.',
    'Comunico mis necesidades con claridad, amor y asertividad.',
    'Pongo límites sanos porque me amo y respeto mi energía.',
    'Soy capaz de dar y recibir amor con apertura y autenticidad.',
    'Mis relaciones crecen cuando soy auténtico/a y vulnerable.',
  ],
  Salud: [
    'Mi cuerpo es un aliado que merece cuidado, movimiento y nutrición.',
    'Cada decisión saludable que tomo es un acto de amor propio.',
    'Duermo profundamente y me despierto lleno/a de energía renovada.',
    'Escucho a mi cuerpo y respondo a sus señales con atención.',
    'La salud es mi prioridad: invierto en ella con alegría y constancia.',
  ],
  Abundancia: [
    'El dinero es una herramienta que uso con sabiduría para crear bienestar.',
    'Soy una persona que merece prosperidad y la recibe con gratitud.',
    'Tomo decisiones financieras inteligentes que aseguran mi futuro.',
    'La abundancia fluye hacia mí a medida que aporto valor al mundo.',
    'Cada peso que gasto o ahorro es una decisión consciente y alineada.',
  ],
  Mentalidad: [
    'Soy un/a aprendiz de por vida: cada experiencia me hace más sabio/a.',
    'El fracaso no me define: es información que me ayuda a mejorar.',
    'Puedo manejar la incertidumbre con calma y confianza.',
    'Mi mente es flexible, abierta y capaz de ver nuevas posibilidades.',
    'Elijo responder en lugar de reaccionar ante los desafíos.',
  ],
};

// STORAGE HELPERS (in-memory)
function createStorage() {
  const store = {};
  return {
    get: (k) => store[k],
    set: (k, v) => {
      store[k] = v;
    },
  };
}

const mem = createStorage();

// MAIN APP
export default function App() {
  const [screen, setScreen] = useState('landing');
  const [activeTab, setActiveTab] = useState('dashboard');

  // Data states
  const [wheelScores, setWheelScores] = useState(
    Object.fromEntries(WHEEL_AREAS.map((a) => [a.key, 5]))
  );
  const [selectedValues, setSelectedValues] = useState([]);
  const [top5Values, setTop5Values] = useState([]);
  const [identityAnswers, setIdentityAnswers] = useState(Array(5).fill(''));
  const [priorities, setPriorities] = useState([
    { text: '', done: false },
    { text: '', done: false },
    { text: '', done: false },
  ]);
  const [gratitudeDay, setGratitudeDay] = useState(0);
  const [gratitudeEntries, setGratitudeEntries] = useState(
    Array(30)
      .fill(null)
      .map(() => ({ what: '', why: '', impact: '' }))
  );
  const [affirmationArea, setAffirmationArea] = useState('Autoestima');
  const [affirmationIdx, setAffirmationIdx] = useState(0);
  const [habits, setHabits] = useState(
    HABIT_EXAMPLES.slice(0, 5).map((name) => ({
      name,
      checks: Array(30).fill(false),
    }))
  );
  const [newHabit, setNewHabit] = useState('');
  const [weeklyReview, setWeeklyReview] = useState(Array(6).fill(''));
  const [chatMessages, setChatMessages] = useState([
    {
      role: 'ai',
      text: '¡Hola! Soy tu coach personal de vida 🌟 Estoy aquí para acompañarte en tu proceso de transformación. Puedes contarme cómo te sientes hoy, hablar sobre tus metas, explorar tus valores, o simplemente reflexionar. ¿Por dónde quieres empezar?',
    },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef(null);
  const todayQuote =
    INSPIRING_QUOTES[new Date().getDay() % INSPIRING_QUOTES.length];

  useEffect(() => {
    if (chatEndRef.current)
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  // Stats
  const completedGratitude = gratitudeEntries.filter((e) =>
    e.what.trim()
  ).length;
  const completedPriorities = priorities.filter((p) => p.done).length;
  const totalHabitChecks = habits.reduce(
    (sum, h) => sum + h.checks.filter(Boolean).length,
    0
  );
  const answeredQuestions = identityAnswers.filter((a) => a.trim()).length;

  async function sendChat() {
    if (!chatInput.trim() || chatLoading) return;
    const userMsg = chatInput.trim();
    setChatInput('');
    setChatMessages((prev) => [...prev, { role: 'user', text: userMsg }]);
    setChatLoading(true);

    // Build context
    const ctx = `Eres un coach de vida cálido, sabio y empático especializado en psicología positiva, propósito de vida, hábitos y bienestar. 
Trabajas con la guía "Vive con Propósito" que incluye módulos sobre: autoconocimiento, prioridades, gratitud, afirmaciones, hábitos y revisión semanal.
El usuario ha completado: ${answeredQuestions}/5 preguntas de identidad, ${completedGratitude}/30 días de gratitud, ${completedPriorities}/3 prioridades del día.
Sus valores seleccionados: ${
      selectedValues.join(', ') || 'aún no seleccionados'
    }.
Responde siempre en español, con calidez y precisión. Sé breve (2-4 párrafos máximo). Usa referencias a la neurociencia o psicología positiva cuando sea relevante. No uses asteriscos para negritas.`;

    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: ctx,
          messages: [
            ...chatMessages
              .filter((m) => m.role !== 'ai' || chatMessages.indexOf(m) > 0)
              .map((m) => ({
                role: m.role === 'ai' ? 'assistant' : 'user',
                content: m.text,
              })),
            { role: 'user', content: userMsg },
          ],
        }),
      });
      const data = await res.json();
      const reply =
        data.content?.[0]?.text ||
        'Lo siento, hubo un error. Intenta de nuevo.';
      setChatMessages((prev) => [...prev, { role: 'ai', text: reply }]);
    } catch {
      setChatMessages((prev) => [
        ...prev,
        {
          role: 'ai',
          text: 'Hubo un problema de conexión. Por favor intenta de nuevo.',
        },
      ]);
    }
    setChatLoading(false);
  }

  function toggleValue(v) {
    if (top5Values.includes(v)) {
      setTop5Values(top5Values.filter((x) => x !== v));
      return;
    }
    if (selectedValues.includes(v)) {
      if (top5Values.length < 5) {
        setTop5Values([...top5Values, v]);
      }
    } else {
      if (selectedValues.length < 10) setSelectedValues([...selectedValues, v]);
    }
  }

  function removeValue(v) {
    setSelectedValues(selectedValues.filter((x) => x !== v));
    setTop5Values(top5Values.filter((x) => x !== v));
  }

  function toggleHabitCheck(hi, di) {
    setHabits(
      habits.map((h, i) =>
        i === hi
          ? { ...h, checks: h.checks.map((c, j) => (j === di ? !c : c)) }
          : h
      )
    );
  }

  function addHabit() {
    if (!newHabit.trim()) return;
    setHabits([
      ...habits,
      { name: newHabit.trim(), checks: Array(30).fill(false) },
    ]);
    setNewHabit('');
  }

  function removeHabit(i) {
    setHabits(habits.filter((_, j) => j !== i));
  }

  // TABS
  const tabs = [
    { id: 'dashboard', label: 'Inicio', icon: '✦' },
    { id: 'identity', label: 'Identidad', icon: '🪞' },
    { id: 'wheel', label: 'Rueda', icon: '⭕' },
    { id: 'priorities', label: 'Prioridades', icon: '🎯' },
    { id: 'gratitude', label: 'Gratitud', icon: '🙏' },
    { id: 'affirmations', label: 'Afirmaciones', icon: '💫' },
    { id: 'habits', label: 'Hábitos', icon: '📊' },
    { id: 'review', label: 'Revisión', icon: '📝' },
    { id: 'coach', label: 'Mi Coach IA', icon: '🤖' },
  ];

  if (screen === 'landing') {
    return (
      <>
        <style>{styles}</style>
        <div className="landing">
          <div className="landing-bg" />
          <div className="landing-ornament" />
          <div className="landing-ornament2" />
          <div className="landing-content">
            <div className="landing-star">✦ ✦ ✦</div>
            <h1 className="landing-title">
              Vive con
              <br />
              <span>Propósito</span>
            </h1>
            <div className="landing-divider" />
            <p className="landing-subtitle">
              Tu sistema diario para vivir con intención,
              <br />
              claridad y poder personal.
            </p>
            <div className="landing-modules">
              {[
                { icon: '🪞', name: 'Autoconocimiento profundo' },
                { icon: '🎯', name: 'Prioridades con propósito' },
                { icon: '🙏', name: 'Gratitud diaria guiada' },
                { icon: '💫', name: 'Afirmaciones transformadoras' },
                { icon: '📊', name: 'Tracker de hábitos 30 días' },
                { icon: '🤖', name: 'Coach de IA personal' },
              ].map((m, i) => (
                <div key={i} className="landing-module">
                  <div className="landing-module-icon">{m.icon}</div>
                  <div className="landing-module-name">{m.name}</div>
                </div>
              ))}
            </div>
            <button className="btn-primary" onClick={() => setScreen('app')}>
              Comenzar mi transformación →
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{styles}</style>
      <div className="main-app">
        <nav className="top-nav">
          <div className="nav-logo">Vive con Propósito</div>
          <div className="nav-items">
            {tabs.map((t) => (
              <button
                key={t.id}
                className={`nav-item ${activeTab === t.id ? 'active' : ''}`}
                onClick={() => setActiveTab(t.id)}
              >
                <span className="nav-item-icon">{t.icon}</span>
                {t.label}
              </button>
            ))}
          </div>
        </nav>

        <div className="content">
          {/* DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div>
              <div className="section-header">
                <h1 className="section-title">
                  Bienvenido/a a tu <span>espacio</span>
                </h1>
                <div className="divider" />
                <p className="section-subtitle">
                  "El momento de actuar es ahora." — Thich Nhat Hanh
                </p>
              </div>

              <div className="progress-summary">
                <div className="progress-stat">
                  <div className="stat-number">{completedGratitude}</div>
                  <div className="stat-label">Días de gratitud</div>
                </div>
                <div className="progress-stat">
                  <div className="stat-number">{completedPriorities}</div>
                  <div className="stat-label">Prioridades hoy</div>
                </div>
                <div className="progress-stat">
                  <div className="stat-number">{totalHabitChecks}</div>
                  <div className="stat-label">Hábitos marcados</div>
                </div>
                <div className="progress-stat">
                  <div className="stat-number">{answeredQuestions}</div>
                  <div className="stat-label">Preguntas respondidas</div>
                </div>
              </div>

              <div className="quote-card">
                <p className="quote-text">"{todayQuote.text}"</p>
                <p className="quote-author">— {todayQuote.author}</p>
              </div>

              <div className="card">
                <div className="card-title">🗺️ Tu plan de 30 días</div>
                {[
                  {
                    week: 'Semana 1',
                    theme: 'Fundamentos y Autodescubrimiento',
                    days: 'Días 1-7',
                    color: COLORS.amber,
                    tip: 'Completa los ejercicios de identidad, inicia tu diario de gratitud y define tus 3 prioridades diarias.',
                  },
                  {
                    week: 'Semana 2',
                    theme: 'Prioridades y Enfoque',
                    days: 'Días 8-14',
                    color: COLORS.sage,
                    tip: 'Aplica la Matriz de Eisenhower y practica el método 3PD con mayor consistencia.',
                  },
                  {
                    week: 'Semana 3',
                    theme: 'Hábitos y Momentum',
                    days: 'Días 15-21',
                    color: COLORS.rose,
                    tip: 'Consolida al menos 3 hábitos del tracker y profundiza en tus afirmaciones.',
                  },
                  {
                    week: 'Semana 4',
                    theme: 'Consolidación y Visión',
                    days: 'Días 22-30',
                    color: '#A07BC2',
                    tip: 'Completa el diario de gratitud, define metas de 90 días y diseña tu ritual de vida.',
                  },
                ].map((w, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      gap: 16,
                      marginBottom: 16,
                      padding: '16px',
                      background: COLORS.light,
                      borderRadius: 12,
                      borderLeft: `3px solid ${w.color}`,
                    }}
                  >
                    <div style={{ flexShrink: 0 }}>
                      <div
                        style={{
                          fontFamily: "'Playfair Display', serif",
                          fontWeight: 700,
                          color: w.color,
                          fontSize: 15,
                        }}
                      >
                        {w.week}
                      </div>
                      <div style={{ fontSize: 11, color: COLORS.muted }}>
                        {w.days}
                      </div>
                    </div>
                    <div>
                      <div
                        style={{
                          fontWeight: 500,
                          color: COLORS.brown,
                          marginBottom: 4,
                          fontSize: 14,
                        }}
                      >
                        {w.theme}
                      </div>
                      <div
                        style={{
                          fontSize: 13,
                          color: COLORS.muted,
                          lineHeight: 1.5,
                        }}
                      >
                        {w.tip}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="card">
                <div className="card-title">💡 Consejo del día</div>
                <p
                  style={{
                    fontFamily: "'Lora', serif",
                    fontStyle: 'italic',
                    color: COLORS.muted,
                    lineHeight: 1.7,
                    fontSize: 15,
                  }}
                >
                  Según investigaciones de Harvard, dedicar aunque sea 15
                  minutos al día a conectar con lo que de verdad importa tiene
                  un impacto enorme y medible en el bienestar, la productividad
                  y la satisfacción con la vida. Empieza hoy, un paso a la vez.
                </p>
              </div>
            </div>
          )}

          {/* IDENTITY */}
          {activeTab === 'identity' && (
            <div>
              <div className="section-header">
                <h1 className="section-title">
                  Tu <span>Identidad</span> esencial
                </h1>
                <div className="divider" />
                <p className="section-subtitle">
                  "Conocerte a ti mismo es el comienzo de toda sabiduría." —
                  Aristóteles
                </p>
              </div>

              <div className="card">
                <div className="card-title">🎯 Las 5 Preguntas Esenciales</div>
                <p
                  style={{
                    fontSize: 13,
                    color: COLORS.muted,
                    marginBottom: 20,
                    lineHeight: 1.6,
                  }}
                >
                  Tómate al menos 30 minutos. Estas preguntas están inspiradas
                  en la Terapia de Aceptación y Compromiso (ACT) y el trabajo de
                  Viktor Frankl sobre el sentido de vida.
                </p>
                {ESSENTIAL_QUESTIONS.map((q, i) => (
                  <div key={i} className="question-card">
                    <div className="question-number">{q.q}</div>
                    <p className="question-text">{q.text}</p>
                    <textarea
                      className="answer-textarea"
                      placeholder="Escribe tu reflexión aquí, con honestidad y sin juzgarte..."
                      value={identityAnswers[i]}
                      onChange={(e) => {
                        const arr = [...identityAnswers];
                        arr[i] = e.target.value;
                        setIdentityAnswers(arr);
                      }}
                    />
                  </div>
                ))}
              </div>

              <div className="card">
                <div className="card-title">
                  🧭 Tus Valores: La Brújula Interior
                </div>
                <p
                  style={{
                    fontSize: 13,
                    color: COLORS.muted,
                    marginBottom: 16,
                    lineHeight: 1.6,
                  }}
                >
                  Primero selecciona hasta 10 valores que resuenen contigo.
                  Luego, de esos 10, elige tus 5 más importantes haciendo clic
                  en ellos de nuevo.
                </p>
                <div
                  style={{
                    display: 'flex',
                    gap: 12,
                    marginBottom: 16,
                    flexWrap: 'wrap',
                  }}
                >
                  <div
                    style={{
                      padding: '8px 14px',
                      borderRadius: 8,
                      background: COLORS.amber,
                      color: 'white',
                      fontSize: 12,
                    }}
                  >
                    Seleccionados: {selectedValues.length}/10
                  </div>
                  <div
                    style={{
                      padding: '8px 14px',
                      borderRadius: 8,
                      background: COLORS.brown,
                      color: COLORS.gold,
                      fontSize: 12,
                    }}
                  >
                    Top 5: {top5Values.length}/5
                  </div>
                </div>
                <div className="values-grid">
                  {VALUES_LIST.map((v) => (
                    <button
                      key={v}
                      className={`value-chip ${
                        top5Values.includes(v)
                          ? 'top5'
                          : selectedValues.includes(v)
                          ? 'selected'
                          : ''
                      }`}
                      onClick={() => toggleValue(v)}
                    >
                      {v}
                    </button>
                  ))}
                </div>
                {top5Values.length > 0 && (
                  <div
                    style={{
                      marginTop: 20,
                      padding: 20,
                      background: COLORS.light,
                      borderRadius: 14,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontWeight: 600,
                        color: COLORS.brown,
                        marginBottom: 12,
                        fontSize: 15,
                      }}
                    >
                      ✨ Tus 5 valores fundamentales:
                    </div>
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                      {top5Values.map((v) => (
                        <div
                          key={v}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                            background: COLORS.brown,
                            color: COLORS.gold,
                            padding: '8px 14px',
                            borderRadius: 8,
                            fontSize: 13,
                            fontWeight: 600,
                          }}
                        >
                          {v}
                          <button
                            onClick={() => removeValue(v)}
                            style={{
                              background: 'none',
                              border: 'none',
                              color: COLORS.gold,
                              cursor: 'pointer',
                              fontSize: 14,
                              padding: 0,
                            }}
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* WHEEL */}
          {activeTab === 'wheel' && (
            <div>
              <div className="section-header">
                <h1 className="section-title">
                  Rueda de la <span>Vida</span>
                </h1>
                <div className="divider" />
                <p className="section-subtitle">
                  Diagnóstico honesto de las 8 áreas de tu vida. Evalúa cómo
                  realmente está cada área, no cómo crees que debería estar.
                </p>
              </div>

              <div className="radar-container">
                <RadarChart scores={wheelScores} />
                <p
                  style={{
                    fontSize: 12,
                    color: COLORS.muted,
                    marginTop: 12,
                    textAlign: 'center',
                  }}
                >
                  Puntuación promedio:{' '}
                  {(
                    Object.values(wheelScores).reduce((a, b) => a + b, 0) / 8
                  ).toFixed(1)}
                  /10
                </p>
              </div>

              <div className="wheel-grid">
                {WHEEL_AREAS.map((area) => (
                  <div key={area.key} className="wheel-item">
                    <div className="wheel-item-header">
                      <span className="wheel-item-icon">{area.icon}</span>
                      <span className="wheel-item-label">{area.label}</span>
                    </div>
                    <div
                      className="score-display"
                      style={{ color: area.color }}
                    >
                      {wheelScores[area.key]}
                    </div>
                    <div className="score-bar-track">
                      <div
                        className="score-bar-fill"
                        style={{
                          width: `${wheelScores[area.key] * 10}%`,
                          background: area.color,
                        }}
                      />
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={wheelScores[area.key]}
                      className="score-slider"
                      onChange={(e) =>
                        setWheelScores({
                          ...wheelScores,
                          [area.key]: +e.target.value,
                        })
                      }
                    />
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: 11,
                        color: COLORS.muted,
                        marginTop: 4,
                      }}
                    >
                      <span>1</span>
                      <span>10</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="card">
                <div className="card-title">📊 Reflexión de tu diagnóstico</div>
                {WHEEL_AREAS.sort(
                  (a, b) => wheelScores[a.key] - wheelScores[b.key]
                )
                  .slice(0, 3)
                  .map((area) => (
                    <div
                      key={area.key}
                      style={{
                        display: 'flex',
                        gap: 12,
                        marginBottom: 12,
                        padding: 14,
                        background: COLORS.light,
                        borderRadius: 12,
                      }}
                    >
                      <span style={{ fontSize: 20 }}>{area.icon}</span>
                      <div>
                        <div
                          style={{
                            fontWeight: 500,
                            color: COLORS.brown,
                            fontSize: 14,
                          }}
                        >
                          {area.label}
                        </div>
                        <div style={{ fontSize: 13, color: COLORS.muted }}>
                          Puntuación: {wheelScores[area.key]}/10 — Área de mayor
                          oportunidad de crecimiento
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* PRIORITIES */}
          {activeTab === 'priorities' && (
            <div>
              <div className="section-header">
                <h1 className="section-title">
                  Mis <span>3 Prioridades</span> del día
                </h1>
                <div className="divider" />
                <p className="section-subtitle">
                  "Lo que importa más nunca debe estar a merced de lo que
                  importa menos." — Goethe
                </p>
              </div>

              <div className="card">
                <div className="card-title">
                  ⭐ Método 3PD — Las 3 Prioridades Diarias
                </div>
                <p
                  style={{
                    fontSize: 13,
                    color: COLORS.muted,
                    marginBottom: 24,
                    lineHeight: 1.6,
                  }}
                >
                  Cada mañana, antes de revisar el teléfono, identifica las 3
                  tareas más importantes del día. La prioridad 1 es sagrada: no
                  termina el día sin completarse.
                </p>
                {priorities.map((p, i) => (
                  <div key={i} className="priority-input-row">
                    <span
                      className={`priority-number ${['p1', 'p2', 'p3'][i]}`}
                    >
                      {i + 1}
                    </span>
                    <input
                      className="priority-text-input"
                      placeholder={
                        [
                          'Prioridad sagrada del día (DEBE completarse)',
                          'Segunda prioridad más importante',
                          'Tercera tarea importante',
                        ][i]
                      }
                      value={p.text}
                      onChange={(e) => {
                        const arr = [...priorities];
                        arr[i] = { ...arr[i], text: e.target.value };
                        setPriorities(arr);
                      }}
                      style={{
                        textDecoration: p.done ? 'line-through' : 'none',
                        opacity: p.done ? 0.5 : 1,
                      }}
                    />
                    <button
                      className={`priority-check ${p.done ? 'done' : ''}`}
                      onClick={() => {
                        const arr = [...priorities];
                        arr[i] = { ...arr[i], done: !arr[i].done };
                        setPriorities(arr);
                      }}
                    >
                      {p.done ? '✓' : ''}
                    </button>
                  </div>
                ))}
                <div
                  style={{
                    marginTop: 20,
                    padding: 16,
                    background: COLORS.light,
                    borderRadius: 12,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span style={{ fontSize: 13, color: COLORS.muted }}>
                    Completadas hoy
                  </span>
                  <span
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: 24,
                      fontWeight: 700,
                      color: COLORS.amber,
                    }}
                  >
                    {completedPriorities}/3
                  </span>
                </div>
              </div>

              <div className="card">
                <div className="card-title">📐 Matriz de Eisenhower</div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 12,
                  }}
                >
                  {[
                    {
                      q: 'Q1',
                      title: 'Urgente + Importante',
                      action: 'Hacer ahora ✅',
                      desc: 'Crisis, fechas límite, emergencias',
                      color: '#C27B7B',
                      bg: 'rgba(194,123,123,0.08)',
                    },
                    {
                      q: 'Q2',
                      title: 'No urgente + Importante',
                      action: 'Planificar 🌟',
                      desc: 'Ejercicio, estudio, relaciones, proyectos',
                      color: COLORS.sage,
                      bg: 'rgba(122,158,126,0.08)',
                    },
                    {
                      q: 'Q3',
                      title: 'Urgente + No importante',
                      action: 'Delegar 📲',
                      desc: 'Algunas llamadas, emails no prioritarios',
                      color: COLORS.amber,
                      bg: 'rgba(193,122,58,0.08)',
                    },
                    {
                      q: 'Q4',
                      title: 'No urgente + No importante',
                      action: 'Eliminar 🚫',
                      desc: 'Scrolling, distracciones sin propósito',
                      color: COLORS.muted,
                      bg: 'rgba(139,115,85,0.08)',
                    },
                  ].map((q) => (
                    <div
                      key={q.q}
                      style={{
                        background: q.bg,
                        borderRadius: 14,
                        padding: 16,
                        borderTop: `3px solid ${q.color}`,
                      }}
                    >
                      <div
                        style={{
                          fontSize: 11,
                          fontWeight: 700,
                          color: q.color,
                          letterSpacing: 1,
                          marginBottom: 4,
                        }}
                      >
                        {q.q}
                      </div>
                      <div
                        style={{
                          fontWeight: 500,
                          color: COLORS.brown,
                          fontSize: 13,
                          marginBottom: 6,
                        }}
                      >
                        {q.title}
                      </div>
                      <div
                        style={{
                          fontSize: 12,
                          color: q.color,
                          fontWeight: 600,
                          marginBottom: 6,
                        }}
                      >
                        {q.action}
                      </div>
                      <div
                        style={{
                          fontSize: 11,
                          color: COLORS.muted,
                          lineHeight: 1.5,
                        }}
                      >
                        {q.desc}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* GRATITUDE */}
          {activeTab === 'gratitude' && (
            <div>
              <div className="section-header">
                <h1 className="section-title">
                  Diario de <span>Gratitud</span>
                </h1>
                <div className="divider" />
                <p className="section-subtitle">
                  La gratitud activa dopamina y serotonina, reprogramando tu
                  cerebro hacia el bienestar.
                </p>
              </div>

              <div className="card">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 20,
                    marginBottom: 24,
                    flexWrap: 'wrap',
                  }}
                >
                  <button
                    className="nav-btn"
                    disabled={gratitudeDay === 0}
                    onClick={() => setGratitudeDay(gratitudeDay - 1)}
                  >
                    ←
                  </button>
                  <div>
                    <div className="day-indicator">{gratitudeDay + 1}</div>
                    <div className="day-label">Día de 30</div>
                  </div>
                  <div style={{ flex: 1, minWidth: 200 }}>
                    <div
                      style={{
                        fontFamily: "'Lora', serif",
                        fontStyle: 'italic',
                        color: COLORS.brown,
                        fontSize: 15,
                        lineHeight: 1.5,
                      }}
                    >
                      "{GRATITUDE_PROMPTS[gratitudeDay]}"
                    </div>
                  </div>
                  <button
                    className="nav-btn"
                    disabled={gratitudeDay === 29}
                    onClick={() => setGratitudeDay(gratitudeDay + 1)}
                  >
                    →
                  </button>
                </div>

                <div>
                  <div className="level-label">Nivel 1 — El QUÉ</div>
                  <p
                    style={{
                      fontSize: 12,
                      color: COLORS.muted,
                      marginBottom: 8,
                    }}
                  >
                    Describe el hecho o momento específico.
                  </p>
                  <textarea
                    className="answer-textarea"
                    placeholder="Describe con detalle un hecho específico relacionado con este prompt..."
                    value={gratitudeEntries[gratitudeDay].what}
                    onChange={(e) => {
                      const arr = [...gratitudeEntries];
                      arr[gratitudeDay] = {
                        ...arr[gratitudeDay],
                        what: e.target.value,
                      };
                      setGratitudeEntries(arr);
                    }}
                    style={{ minHeight: 80 }}
                  />

                  <div className="level-label">Nivel 2 — El POR QUÉ</div>
                  <p
                    style={{
                      fontSize: 12,
                      color: COLORS.muted,
                      marginBottom: 8,
                    }}
                  >
                    ¿Por qué lo valoras? ¿Qué significa para ti?
                  </p>
                  <textarea
                    className="answer-textarea"
                    placeholder="Profundiza en por qué esto es importante o significativo para ti..."
                    value={gratitudeEntries[gratitudeDay].why}
                    onChange={(e) => {
                      const arr = [...gratitudeEntries];
                      arr[gratitudeDay] = {
                        ...arr[gratitudeDay],
                        why: e.target.value,
                      };
                      setGratitudeEntries(arr);
                    }}
                    style={{ minHeight: 80 }}
                  />

                  <div className="level-label">Nivel 3 — El IMPACTO</div>
                  <p
                    style={{
                      fontSize: 12,
                      color: COLORS.muted,
                      marginBottom: 8,
                    }}
                  >
                    ¿Cómo afecta esto a tu vida, tu energía o tu perspectiva?
                  </p>
                  <textarea
                    className="answer-textarea"
                    placeholder="¿Qué efecto tiene esto en ti? ¿Cómo te hace sentir o actuar?"
                    value={gratitudeEntries[gratitudeDay].impact}
                    onChange={(e) => {
                      const arr = [...gratitudeEntries];
                      arr[gratitudeDay] = {
                        ...arr[gratitudeDay],
                        impact: e.target.value,
                      };
                      setGratitudeEntries(arr);
                    }}
                    style={{ minHeight: 80 }}
                  />
                </div>
              </div>

              <div className="card">
                <div className="card-title">📅 Tu progreso de 30 días</div>
                <div className="days-progress">
                  {Array(30)
                    .fill(null)
                    .map((_, i) => (
                      <button
                        key={i}
                        className={`day-dot ${
                          i === gratitudeDay
                            ? 'current'
                            : gratitudeEntries[i].what.trim()
                            ? 'completed'
                            : ''
                        }`}
                        onClick={() => setGratitudeDay(i)}
                      >
                        {i + 1}
                      </button>
                    ))}
                </div>
                <div
                  style={{ marginTop: 16, fontSize: 13, color: COLORS.muted }}
                >
                  {completedGratitude} de 30 días completados
                </div>
              </div>
            </div>
          )}

          {/* AFFIRMATIONS */}
          {activeTab === 'affirmations' && (
            <div>
              <div className="section-header">
                <h1 className="section-title">
                  <span>Afirmaciones</span> que transforman
                </h1>
                <div className="divider" />
                <p className="section-subtitle">
                  La neuroplasticidad permite al cerebro crear nuevas conexiones
                  a través de pensamientos repetidos con intención.
                </p>
              </div>

              <div className="affirmation-area-tabs">
                {Object.keys(AFFIRMATIONS).map((area) => (
                  <button
                    key={area}
                    className={`area-tab ${
                      affirmationArea === area ? 'active' : ''
                    }`}
                    onClick={() => {
                      setAffirmationArea(area);
                      setAffirmationIdx(0);
                    }}
                  >
                    {area}
                  </button>
                ))}
              </div>

              <div className="affirmation-card">
                <p className="affirmation-text">
                  {AFFIRMATIONS[affirmationArea][affirmationIdx]}
                </p>
                <div className="affirmation-nav-row">
                  <button
                    className="nav-btn"
                    disabled={affirmationIdx === 0}
                    onClick={() => setAffirmationIdx(affirmationIdx - 1)}
                    style={{
                      borderColor: 'rgba(245,240,232,0.3)',
                      color: COLORS.cream,
                    }}
                  >
                    ←
                  </button>
                  <span className="affirmation-counter">
                    {affirmationIdx + 1} /{' '}
                    {AFFIRMATIONS[affirmationArea].length}
                  </span>
                  <button
                    className="nav-btn"
                    disabled={
                      affirmationIdx ===
                      AFFIRMATIONS[affirmationArea].length - 1
                    }
                    onClick={() => setAffirmationIdx(affirmationIdx + 1)}
                    style={{
                      borderColor: 'rgba(245,240,232,0.3)',
                      color: COLORS.cream,
                    }}
                  >
                    →
                  </button>
                </div>
              </div>

              <div className="card">
                <div className="card-title">
                  ⏱️ Rutina Matutina en 10 Minutos
                </div>
                {[
                  {
                    time: 'Min 1-2',
                    icon: '🌬️',
                    step: 'Respiración consciente',
                    desc: 'Técnica 4-7-8: inhala 4 seg, retén 7 seg, exhala 8 seg. Activa el sistema nervioso parasimpático.',
                  },
                  {
                    time: 'Min 3-5',
                    icon: '💬',
                    step: 'Lee tus afirmaciones en voz alta',
                    desc: 'Elige 5-7 afirmaciones que resuenen con tus metas actuales. Dícelas con convicción.',
                  },
                  {
                    time: 'Min 6-8',
                    icon: '✍️',
                    step: 'Escribe en tu diario',
                    desc: '¿Cómo te sentirías si ya fueras esa persona? Visualiza tu día desde esa versión de ti.',
                  },
                  {
                    time: 'Min 9-10',
                    icon: '🎯',
                    step: 'Define tu intención del día',
                    desc: "Una frase corta que guíe tus acciones: 'Hoy elijo actuar desde la calma y la claridad'.",
                  },
                ].map((s, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      gap: 14,
                      marginBottom: 16,
                      padding: 16,
                      background: COLORS.light,
                      borderRadius: 14,
                    }}
                  >
                    <div style={{ textAlign: 'center', flexShrink: 0 }}>
                      <div style={{ fontSize: 22 }}>{s.icon}</div>
                      <div
                        style={{
                          fontSize: 10,
                          color: COLORS.amber,
                          fontWeight: 600,
                          letterSpacing: 0.5,
                        }}
                      >
                        {s.time}
                      </div>
                    </div>
                    <div>
                      <div
                        style={{
                          fontWeight: 500,
                          color: COLORS.brown,
                          marginBottom: 4,
                          fontSize: 14,
                        }}
                      >
                        {s.step}
                      </div>
                      <div
                        style={{
                          fontSize: 13,
                          color: COLORS.muted,
                          lineHeight: 1.5,
                        }}
                      >
                        {s.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="card">
                <div className="card-title">
                  🔬 Fórmula PCIA para crear afirmaciones
                </div>
                {[
                  {
                    letter: 'P',
                    word: 'Presente',
                    desc: "Escríbelas en tiempo presente: 'Soy', 'Tengo', 'Puedo', 'Elijo'. No 'voy a ser' ni 'quiero ser'.",
                  },
                  {
                    letter: 'C',
                    word: 'Creíble',
                    desc: "Que tu mente pueda aceptarlas sin resistencia. 'Estoy construyendo mi prosperidad' en vez de algo que rechaces.",
                  },
                  {
                    letter: 'I',
                    word: 'Identidad',
                    desc: "Conéctala con quien quieres ser: 'Soy una persona que cuida su salud' es más poderoso que 'tengo un cuerpo perfecto'.",
                  },
                  {
                    letter: 'A',
                    word: 'Acción',
                    desc: "Incluye un proceso: 'Cada día elijo decisiones que me acercan a mi mejor versión'.",
                  },
                ].map((f) => (
                  <div
                    key={f.letter}
                    style={{ display: 'flex', gap: 14, marginBottom: 14 }}
                  >
                    <div
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: '50%',
                        background: COLORS.amber,
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: "'Playfair Display', serif",
                        fontWeight: 700,
                        fontSize: 16,
                        flexShrink: 0,
                      }}
                    >
                      {f.letter}
                    </div>
                    <div>
                      <div
                        style={{
                          fontWeight: 600,
                          color: COLORS.brown,
                          marginBottom: 2,
                        }}
                      >
                        {f.word}
                      </div>
                      <div
                        style={{
                          fontSize: 13,
                          color: COLORS.muted,
                          lineHeight: 1.5,
                        }}
                      >
                        {f.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* HABITS */}
          {activeTab === 'habits' && (
            <div>
              <div className="section-header">
                <h1 className="section-title">
                  Tracker de <span>Hábitos</span>
                </h1>
                <div className="divider" />
                <p className="section-subtitle">
                  "No nos elevamos al nivel de nuestras metas. Caemos al nivel
                  de nuestros sistemas." — James Clear
                </p>
              </div>

              <div className="card">
                <div className="habits-header">
                  <div className="card-title" style={{ marginBottom: 0 }}>
                    📊 Tus hábitos — 30 días
                  </div>
                  <div style={{ fontSize: 13, color: COLORS.muted }}>
                    {habits.length} hábitos activos
                  </div>
                </div>
                <p
                  style={{
                    fontSize: 12,
                    color: COLORS.muted,
                    marginBottom: 20,
                    lineHeight: 1.6,
                  }}
                >
                  Marca cada día que completes un hábito. Recuerda la Regla de
                  los 2 Días: nunca faltes dos días seguidos.
                </p>

                {habits.map((habit, hi) => (
                  <div key={hi} className="habit-row">
                    <div className="habit-name">{habit.name}</div>
                    <div
                      style={{
                        fontSize: 11,
                        color: COLORS.amber,
                        fontWeight: 600,
                        minWidth: 40,
                      }}
                    >
                      {habit.checks.filter(Boolean).length}/30
                    </div>
                    <div className="habit-checks">
                      {habit.checks.map((done, di) => (
                        <button
                          key={di}
                          className={`habit-check ${done ? 'done' : ''}`}
                          onClick={() => toggleHabitCheck(hi, di)}
                          title={`Día ${di + 1}`}
                        >
                          {done ? '✓' : ''}
                        </button>
                      ))}
                    </div>
                    <button
                      className="btn-danger"
                      onClick={() => removeHabit(hi)}
                    >
                      ✕
                    </button>
                  </div>
                ))}

                <div className="add-habit-row">
                  <input
                    className="text-input"
                    placeholder="Añadir nuevo hábito..."
                    value={newHabit}
                    onChange={(e) => setNewHabit(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addHabit()}
                  />
                  <button className="btn-secondary" onClick={addHabit}>
                    + Añadir
                  </button>
                </div>

                <div style={{ marginTop: 20 }}>
                  <div
                    style={{
                      fontSize: 12,
                      color: COLORS.muted,
                      marginBottom: 8,
                    }}
                  >
                    Sugerencias de hábitos:
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {HABIT_EXAMPLES.filter(
                      (h) => !habits.find((hb) => hb.name === h)
                    ).map((h) => (
                      <button
                        key={h}
                        className="value-chip"
                        style={{ fontSize: 11 }}
                        onClick={() => {
                          setHabits([
                            ...habits,
                            { name: h, checks: Array(30).fill(false) },
                          ]);
                        }}
                      >
                        + {h}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="card-title">🔬 El Bucle del Hábito</div>
                <div
                  style={{
                    display: 'flex',
                    gap: 12,
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexWrap: 'wrap',
                    marginBottom: 16,
                  }}
                >
                  {['Señal 🔔', '→', 'Rutina 🔄', '→', 'Recompensa 🎁'].map(
                    (s, i) => (
                      <div
                        key={i}
                        style={{
                          padding: s === '→' ? '0 4px' : '12px 20px',
                          background: s === '→' ? 'transparent' : COLORS.light,
                          borderRadius: 12,
                          fontWeight: s === '→' ? 400 : 500,
                          color: s === '→' ? COLORS.muted : COLORS.brown,
                          fontSize: s === '→' ? 20 : 14,
                          border:
                            s === '→'
                              ? 'none'
                              : `1.5px solid rgba(193,122,58,0.2)`,
                        }}
                      >
                        {s}
                      </div>
                    )
                  )}
                </div>
                <div
                  style={{
                    fontFamily: "'Lora', serif",
                    fontStyle: 'italic',
                    color: COLORS.muted,
                    fontSize: 14,
                    lineHeight: 1.7,
                  }}
                >
                  Fórmula para hábitos apilados: "Después de [hábito existente],
                  haré [nuevo hábito]." El contexto —lugar, hora, personas— es
                  uno de los predictores más fuertes del comportamiento
                  habitual.
                </div>
              </div>
            </div>
          )}

          {/* REVIEW */}
          {activeTab === 'review' && (
            <div>
              <div className="section-header">
                <h1 className="section-title">
                  Revisión <span>Semanal</span>
                </h1>
                <div className="divider" />
                <p className="section-subtitle">
                  "Una vida no examinada no merece ser vivida." — Sócrates
                </p>
              </div>

              <div className="card">
                <div className="card-title">
                  📋 Protocolo de Revisión Semanal (30 min)
                </div>
                <p
                  style={{
                    fontSize: 13,
                    color: COLORS.muted,
                    marginBottom: 20,
                    lineHeight: 1.6,
                  }}
                >
                  Dedica este tiempo todos los domingos. Un estudio de Harvard
                  Business School encontró que 15 minutos de reflexión mejoran
                  el desempeño en un 23% en solo 10 días.
                </p>

                <div
                  style={{
                    marginBottom: 24,
                    padding: 16,
                    background: 'rgba(212,168,83,0.08)',
                    borderRadius: 12,
                    borderLeft: `3px solid ${COLORS.amber}`,
                  }}
                >
                  <div
                    style={{
                      fontWeight: 600,
                      color: COLORS.amber,
                      marginBottom: 8,
                      fontSize: 13,
                    }}
                  >
                    Parte 1: Cierre de la semana pasada
                  </div>
                </div>

                {[
                  '¿Cuáles fueron tus 3 logros más importantes de esta semana? (Celébralos, aunque sean pequeños)',
                  '¿Qué no completaste y por qué? ¿Qué te enseña eso?',
                  '¿Qué momento de esta semana te hizo sentir más vivo/a y alineado/a?',
                  '¿Qué decisión tomaste esta semana de la que te sientes orgulloso/a?',
                  '¿Qué hábito funcionó bien? ¿Cuál debes fortalecer?',
                  'En una escala del 1 al 10, ¿cómo calificarías esta semana? ¿Qué la habría hecho un 10?',
                ].map((q, i) => (
                  <div key={i} className="review-question">
                    <div className="review-q-label">
                      {i + 1}. {i < 6 ? 'Reflexión' : 'Planificación'}
                    </div>
                    <p
                      style={{
                        fontSize: 14,
                        color: COLORS.brown,
                        fontFamily: "'Lora', serif",
                        fontStyle: 'italic',
                        marginBottom: 10,
                        lineHeight: 1.5,
                      }}
                    >
                      {q}
                    </p>
                    <textarea
                      className="answer-textarea"
                      placeholder="Tu reflexión..."
                      value={weeklyReview[i] || ''}
                      onChange={(e) => {
                        const arr = [...weeklyReview];
                        arr[i] = e.target.value;
                        setWeeklyReview(arr);
                      }}
                      style={{ minHeight: 80 }}
                    />
                  </div>
                ))}

                <div
                  style={{
                    marginTop: 24,
                    padding: 20,
                    background: 'rgba(122,158,126,0.1)',
                    borderRadius: 14,
                    borderLeft: `3px solid ${COLORS.sage}`,
                  }}
                >
                  <div
                    style={{
                      fontWeight: 600,
                      color: COLORS.sage,
                      marginBottom: 8,
                    }}
                  >
                    🎉 Ritual de celebración semanal
                  </div>
                  <p
                    style={{
                      fontSize: 13,
                      color: COLORS.muted,
                      lineHeight: 1.6,
                    }}
                  >
                    Al terminar tu revisión, haz algo especial: una comida que
                    amas, una caminata en un lugar hermoso, o escribe una carta
                    de reconocimiento hacia ti mismo/a. Celebrar los pequeños
                    pasos es lo que genera el momentum.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* COACH IA */}
          {activeTab === 'coach' && (
            <div>
              <div className="section-header">
                <h1 className="section-title">
                  Tu <span>Coach</span> de Vida IA
                </h1>
                <div className="divider" />
                <p className="section-subtitle">
                  Un espacio seguro para reflexionar, explorar y crecer. Tu
                  coach conoce tu progreso en la guía.
                </p>
              </div>

              <div className="chat-container">
                <div className="chat-header">
                  <div className="chat-avatar">✦</div>
                  <div>
                    <div className="chat-name">Tu Coach Personal</div>
                    <div className="chat-status">
                      Psicología Positiva · Neurociencia · Propósito
                    </div>
                  </div>
                </div>

                <div className="chat-messages">
                  {chatMessages.map((m, i) => (
                    <div key={i} className={`message ${m.role}`}>
                      {m.text}
                    </div>
                  ))}
                  {chatLoading && (
                    <div className="message ai loading">
                      Reflexionando contigo...
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </div>

                <div className="chat-input-row">
                  <input
                    className="chat-input"
                    placeholder="Cuéntame algo, haz una pregunta, o pide orientación..."
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && sendChat()}
                  />
                  <button
                    className="chat-send"
                    onClick={sendChat}
                    disabled={chatLoading}
                  >
                    →
                  </button>
                </div>
              </div>

              <div className="card">
                <div className="card-title">💡 Puedes preguntarle sobre...</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {[
                    '¿Cómo puedo mejorar mi disciplina?',
                    'Me siento estancado/a, ¿qué hago?',
                    'Ayúdame a definir mis valores',
                    '¿Cómo crear una rutina matutina?',
                    'Tengo miedo de empezar algo nuevo',
                    '¿Cómo manejar el fracaso?',
                    'Quiero mejorar mis relaciones',
                    'Cuéntame sobre la neurociencia de la gratitud',
                  ].map((s) => (
                    <button
                      key={s}
                      className="value-chip"
                      style={{ fontSize: 12 }}
                      onClick={() => {
                        setChatInput(s);
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
