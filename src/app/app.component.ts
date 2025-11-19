import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, OnDestroy, QueryList, ViewChild, ViewChildren } from '@angular/core';

interface Translation {
  badge: string;
  heading: string;
  lead: string;
  button: string;
  hint: string;
  intro: string;
  messages: string[];
}

interface LanguageOption {
  code: string;
  label: string;
}

const TRANSLATIONS: Record<string, Translation> = {
  en: {
    badge: 'mini win unlocked',
    heading: 'Confetti Time',
    lead: 'Celebrate any tiny victory by tapping the button below. Each tap launches confetti and a personalized hype message.',
    button: 'Let it rain',
    hint: 'press space / enter',
    intro: 'Psst! We set aside extra sparkle just for you.',
    messages: [
      'You did the thing. That deserves sparkle!',
      'Another win in the books—keep the streak alive!',
      'Small steps power the biggest glow-ups.',
      'Look at you, unstoppable confetti machine.',
      'Brb telling everyone how awesome you are.'
    ]
  },
  es: {
    badge: 'mini logro desbloqueado',
    heading: 'Momento Confeti',
    lead: 'Celebra cualquier victoria diminuta tocando el botón. Cada toque lanza confeti y un mensaje de ánimo.',
    button: 'Llueve confeti',
    hint: 'barra espaciadora / enter',
    intro: 'Tenemos chispa reservada para ti.',
    messages: [
      '¡Lo lograste! Eso merece brillo.',
      'Otro punto para tu marcador de victorias.',
      'Pasos pequeños, celebraciones gigantes.',
      'Eres una máquina de confeti en modo turbo.',
      'Tu energía ilumina a todo el equipo.'
    ]
  },
  fr: {
    badge: 'mini victoire débloquée',
    heading: 'Heure du Confetti',
    lead: 'Fête chaque mini victoire en appuyant sur le bouton. Chaque clic déclenche du confetti et un mot d’encouragement.',
    button: 'Fais tomber la pluie',
    hint: 'barre espace / entrée',
    intro: 'On a gardé des paillettes rien que pour toi.',
    messages: [
      'Bravo, cette étape mérite des paillettes!',
      'Encore une victoire de plus au compteur.',
      'Les petits pas écrivent les grandes histoires.',
      'Qui a activé le mode canon à confetti? Toi.',
      'Ton énergie rayonne jusque là.'
    ]
  },
  de: {
    badge: 'Mini-Erfolg freigeschaltet',
    heading: 'Konfetti-Zeit',
    lead: 'Feiere jeden noch so kleinen Erfolg mit einem Klick. Jeder Klick bringt Konfetti und eine motivierende Nachricht.',
    button: 'Lass es regnen',
    hint: 'Leertaste / Eingabe',
    intro: 'Wir haben extra Glitzer für dich reserviert.',
    messages: [
      'Geschafft! Das schreit nach Konfetti.',
      'Noch ein Häkchen auf deiner Siegesserie.',
      'Kleine Schritte, große Wirkung.',
      'Du bist offiziell die Konfetti-Kapitäin.',
      'Dein Flow steckt alle an.'
    ]
  },
  pa: {
    badge: 'ਛੋਟੀ ਜਿੱਤ ਹੋ ਗਈ',
    heading: 'ਕਨਫੇਟੀ ਦਾ ਸਮਾਂ',
    lead: 'ਹਰ ਛੋਟੀ ਜਿੱਤ ਨੂੰ ਹੇਠਾਂ ਵਾਲਾ ਬਟਨ ਦਬਾਕੇ ਮਨਾਓ। ਹਰ ਵਾਰ ਕਨਫੇਟੀ ਨਾਲ ਨਾਲ ਹੁੰਸਲੇ ਭਰੀ ਗੱਲ ਵੀ ਮਿਲੇਗੀ।',
    button: 'ਕਨਫੇਟੀ ਵਰਖਾ',
    hint: 'ਸਪੇਸ / ਐਂਟਰ',
    intro: 'ਤੈਨੂੰ ਵਾਸਤੇ ਵੱਖਰੀ ਚਮਕ ਰੱਖੀ ਹੈ।',
    messages: [
      'ਵਾਹ! ਇਹ ਜ਼ਰੂਰ ਜਸ਼ਨ ਮੰਗਦਾ ਸੀ।',
      'ਤੁਸੀਂ ਹਰ ਵਾਰ ਹੋਰ ਮਜ਼ਬੂਤ ਬਣ ਰਹੇ ਹੋ।',
      'ਛੋਟੇ ਕਦਮ ਵੱਡੇ ਸੁਪਨੇ ਬਣਾਉਂਦੇ ਹਨ।',
      'ਤੂੰ ਸੱਚਮੁੱਚ ਕਨਫੇਟੀ ਬਾਸ ਹੈਂ।',
      'ਤੇਰਾ ਜੋਸ਼ ਸਭ ਨੂੰ ਪ੍ਰੇਰਿਤ ਕਰ ਰਿਹਾ ਹੈ।'
    ]
  }
};

const LANGUAGES: LanguageOption[] = [
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
  { code: 'fr', label: 'Français' },
  { code: 'de', label: 'Deutsch' },
  { code: 'pa', label: 'ਪੰਜਾਬੀ' }
];

const CONFETTI_COLORS = ['#ff8bb3', '#ffd580', '#6ee7b7', '#93c5fd', '#c4b5fd'];
const FIREWORK_COLORS = ['#fff8c1', '#ffe066', '#ff6fb7', '#ff9776', '#9ad1ff', '#c8a6ff', '#7df9ff'];
const FIREWORK_THRESHOLD = 5;
const FIREWORK_WINDOW = 10_000;
const FIREWORK_RESET = 5_000;

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements AfterViewInit, OnDestroy {
  readonly languages = LANGUAGES;
  currentLang = 'en';
  message = TRANSLATIONS['en'].intro;
  messagePop = true;
  cardPulse = false;

  @ViewChild('confettiCanvas', { static: true }) confettiCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChildren('langBtn') languageButtons?: QueryList<ElementRef<HTMLButtonElement>>;

  private ctx?: CanvasRenderingContext2D;
  private particles = new Set<ConfettiParticle>();
  private fireworks = new Set<FireworkSpark>();
  private clickHistory: number[] = [];
  private animationFrameId?: number;
  private lastTime = 0;
  private prefersReducedMotion = false;
  private motionQuery?: MediaQueryList;
  private motionListener?: (event: MediaQueryListEvent) => void;
  private fireworkCooldown = false;
  private audioCtx?: AudioContext;
  private destroyed = false;

  private resizeHandler = () => this.resizeCanvas();

  get copy(): Translation {
    return TRANSLATIONS[this.currentLang] ?? TRANSLATIONS['en'];
  }

  ngAfterViewInit(): void {
    this.ctx = this.confettiCanvas.nativeElement.getContext('2d') ?? undefined;
    this.setupMotionPreference();
    this.resizeCanvas();
    window.addEventListener('resize', this.resizeHandler, { passive: true });
    this.animationFrameId = requestAnimationFrame(this.loop);
    setTimeout(() => {
      if (!this.prefersReducedMotion) {
        this.celebrate();
      }
    }, 1000);
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    window.removeEventListener('resize', this.resizeHandler);
    if (this.motionQuery && this.motionListener) {
      this.motionQuery.removeEventListener('change', this.motionListener);
    }
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
    this.audioCtx?.close().catch(() => undefined);
  }

  selectLanguage(lang: string): void {
    this.currentLang = lang;
    this.setMessage(this.copy.intro, false);
  }

  celebrate(event?: Event): void {
    const copy = this.copy;
    this.setMessage(this.getRandomMessage(copy.messages));
    this.trackFireworks();

    if (this.prefersReducedMotion) {
      this.triggerCardPulse();
      return;
    }

    const { innerWidth, innerHeight } = window;
    const target = (event?.currentTarget as HTMLElement | null) ?? undefined;
    const rect = target?.getBoundingClientRect();
    const originX = rect ? rect.left + rect.width / 2 : innerWidth / 2;
    const originY = rect ? rect.top : innerHeight / 2;
    this.spawnConfetti(originX, originY);
  }

  handleLanguageKeydown(event: KeyboardEvent): void {
    const keys = ['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown', 'Home', 'End'];
    if (!keys.includes(event.key)) {
      return;
    }
    event.preventDefault();
    const buttons = this.languageButtons?.toArray() ?? [];
    if (!buttons.length) {
      return;
    }
    const currentIndex = buttons.findIndex((btn) => btn.nativeElement.dataset['lang'] === this.currentLang);
    let nextIndex = currentIndex === -1 ? 0 : currentIndex;

    if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = buttons.length - 1;
    } else if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (nextIndex + 1) % buttons.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (nextIndex - 1 + buttons.length) % buttons.length;
    }

    const target = buttons[nextIndex]?.nativeElement;
    if (target) {
      target.focus();
      const lang = target.dataset['lang'];
      if (lang) {
        this.selectLanguage(lang);
      }
    }
  }

  private setupMotionPreference(): void {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return;
    }
    this.motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.prefersReducedMotion = this.motionQuery.matches;
    this.motionListener = (event: MediaQueryListEvent) => {
      this.prefersReducedMotion = event.matches;
    };
    this.motionQuery.addEventListener('change', this.motionListener);
  }

  private resizeCanvas(): void {
    if (!this.ctx) {
      return;
    }
    const canvas = this.confettiCanvas.nativeElement;
    const { innerWidth, innerHeight, devicePixelRatio = 1 } = window;
    canvas.width = innerWidth * devicePixelRatio;
    canvas.height = innerHeight * devicePixelRatio;
    canvas.style.width = `${innerWidth}px`;
    canvas.style.height = `${innerHeight}px`;
    this.ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  }

  private loop = (timestamp: number): void => {
    if (!this.ctx || this.destroyed) {
      return;
    }
    const delta = (timestamp - this.lastTime) / 1000;
    this.lastTime = timestamp;
    const canvas = this.confettiCanvas.nativeElement;
    this.ctx.clearRect(0, 0, canvas.width, canvas.height);

    this.particles.forEach((particle) => {
      if (particle.update(delta)) {
        particle.draw(this.ctx!);
      } else {
        this.particles.delete(particle);
      }
    });

    this.fireworks.forEach((spark) => {
      if (spark.update(delta)) {
        spark.draw(this.ctx!);
      } else {
        this.fireworks.delete(spark);
      }
    });

    this.animationFrameId = requestAnimationFrame(this.loop);
  };

  private spawnConfetti(originX: number, originY: number, count = 180): void {
    for (let i = 0; i < count; i += 1) {
      const angle = rand(-Math.PI / 2 - 0.6, -Math.PI / 2 + 0.6);
      const radius = rand(0, 80);
      const x = originX + Math.cos(angle) * radius;
      const y = originY + Math.sin(angle) * radius;
      this.particles.add(new ConfettiParticle(x, y));
    }
  }

  private trackFireworks(): void {
    if (this.fireworkCooldown || this.prefersReducedMotion) {
      return;
    }
    const now = performance.now();
    this.clickHistory.push(now);
    while (this.clickHistory.length && now - this.clickHistory[0] > FIREWORK_WINDOW) {
      this.clickHistory.shift();
    }
    if (this.clickHistory.length >= FIREWORK_THRESHOLD) {
      this.launchFireworks();
      this.fireworkCooldown = true;
      setTimeout(() => {
        this.fireworkCooldown = false;
        this.clickHistory = [];
      }, FIREWORK_RESET);
    }
  }

  private launchFireworks(): void {
    const { innerWidth, innerHeight } = window;
    const bursts = Math.floor(rand(2, 4));
    this.playFireworkSound();
    for (let i = 0; i < bursts; i += 1) {
      const originX = rand(innerWidth * 0.15, innerWidth * 0.85);
      const originY = rand(innerHeight * 0.2, innerHeight * 0.5);
      const sparks = Math.floor(rand(35, 55));
      for (let j = 0; j < sparks; j += 1) {
        const color = FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
        this.fireworks.add(new FireworkSpark(originX, originY, color));
      }
    }
  }

  private playFireworkSound(): void {
    try {
      const ctx = this.initAudioContext();
      if (!ctx) {
        return;
      }
      const now = ctx.currentTime;
      const frequencies = [220, 329, 392];
      frequencies.forEach((frequency, index) => {
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();
        oscillator.type = 'triangle';
        oscillator.frequency.value = frequency + rand(-20, 20);
        gainNode.gain.value = 0.18;
        gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
        oscillator.connect(gainNode).connect(ctx.destination);
        oscillator.start(now + index * 0.03);
        oscillator.stop(now + 0.65 + index * 0.03);
      });
    } catch {
      // ignore browser audio errors
    }
  }

  private initAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') {
      return null;
    }
    const AudioContextCtor = (window as typeof window & { webkitAudioContext?: typeof AudioContext }).AudioContext ||
      (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextCtor) {
      return null;
    }
    if (!this.audioCtx) {
      this.audioCtx = new AudioContextCtor();
    }
    if (this.audioCtx.state === 'suspended') {
      void this.audioCtx.resume();
    }
    return this.audioCtx;
  }

  private setMessage(text: string, animate = true): void {
    this.message = text;
    if (!animate) {
      this.messagePop = false;
      return;
    }
    this.messagePop = false;
    requestAnimationFrame(() => {
      if (!this.destroyed) {
        this.messagePop = true;
      }
    });
  }

  private triggerCardPulse(): void {
    if (this.cardPulse) {
      return;
    }
    this.cardPulse = true;
    setTimeout(() => (this.cardPulse = false), 450);
  }

  private getRandomMessage(list: string[]): string {
    if (!list?.length) {
      return '';
    }
    let choice = list[Math.floor(Math.random() * list.length)];
    if (list.length > 1) {
      while (choice === this.message) {
        choice = list[Math.floor(Math.random() * list.length)];
      }
    }
    return choice;
  }
}

class ConfettiParticle {
  private x: number;
  private y: number;
  private w: number;
  private h: number;
  private tilt: number;
  private speed: number;
  private spin: number;
  private rotation: number;
  private opacity: number;
  private color: string;
  private life = 0;
  private duration: number;
  private gravity: number;
  private drift: number;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
    this.w = rand(6, 14);
    this.h = rand(8, 18);
    this.tilt = rand(-10, 10);
    this.speed = rand(120, 240);
    this.spin = rand(-5, 5);
    this.rotation = Math.random() * Math.PI;
    this.opacity = rand(0.6, 1);
    this.color = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
    this.duration = rand(2.5, 4.5);
    this.gravity = rand(180, 260);
    this.drift = rand(-60, 60);
  }

  update(dt: number): boolean {
    this.life += dt;
    this.y += (this.speed + this.gravity * dt) * dt;
    this.x += this.drift * dt;
    this.rotation += this.spin * dt * 0.5;
    this.tilt += Math.sin(this.rotation * 2) * 0.5;
    return this.life < this.duration;
  }

  draw(ctx: CanvasRenderingContext2D): void {
    ctx.save();
    ctx.globalAlpha = this.opacity * (1 - this.life / this.duration);
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);
    ctx.fillStyle = this.color;
    ctx.fillRect(-this.w / 2, -this.h / 2 + this.tilt, this.w, this.h);
    ctx.restore();
  }
}

class FireworkSpark {
  private x: number;
  private y: number;
  private vx: number;
  private vy: number;
  private life = 0;
  private duration: number;
  private color: string;
  private size: number;

  constructor(x: number, y: number, color: string) {
    this.x = x;
    this.y = y;
    const angle = rand(0, Math.PI * 2);
    const speed = rand(160, 320);
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.duration = rand(1.1, 1.8);
    this.color = color;
    this.size = rand(2.5, 5);
  }

  update(dt: number): boolean {
    this.life += dt;
    this.vy += 100 * dt;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    return this.life < this.duration;
  }

  draw(ctx: CanvasRenderingContext2D): void {
    ctx.save();
    ctx.globalAlpha = 1 - this.life / this.duration;
    ctx.shadowColor = this.color;
    ctx.shadowBlur = 18;
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.restore();
  }
}

function rand(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}
