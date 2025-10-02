import { Directive, HostBinding, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appTweetHover]',
  standalone: true
})
export class TweetHoverDirective {
  /** Intensidad del efecto */
  @Input('appTweetHover') intensity: 'soft' | 'medium' | 'strong' = 'soft';
  /** Color de fondo en hover opcional (por defecto usa el primario suavizado) */
  @Input() hoverBg?: string;
  /** Radio opcional */
  @Input() radius: string = '16px';
  /** ¿Mostrar anillo de foco? */
  @Input() focusRing = true;

  // estilos base
  @HostBinding('style.background') background = 'var(--color-surface, #FFFFFF)';
  @HostBinding('style.border') border = '1px solid var(--color-border, #E2E8F0)';
  @HostBinding('style.borderRadius') borderRadius = this.radius;
  @HostBinding('style.boxShadow') boxShadow = '0 0 0 rgba(0,0,0,0)';
  @HostBinding('style.transform') transform = 'translateZ(0)';
  @HostBinding('style.transition')
  transition =
    'background-color .15s ease, box-shadow .15s ease, transform .12s ease, border-color .15s ease';

  private get hoverColor(): string {
    // azul principal muy suave por defecto
    return this.hoverBg ?? 'rgba(26, 143, 227, .06)';
  }

  private shadowByIntensity(): string {
    switch (this.intensity) {
      case 'strong': return '0 8px 24px rgba(2, 6, 23, .10)';
      case 'medium': return '0 4px 12px rgba(2, 6, 23, .08)';
      default:       return '0 2px 6px rgba(2, 6, 23, .06)';
    }
  }

  @HostListener('mouseenter')
  onEnter() {
    this.background = this.hoverColor;
    this.border = '1px solid rgba(26, 143, 227, .35)';
    this.boxShadow = this.shadowByIntensity();
  }

  @HostListener('mouseleave')
  onLeave() {
    this.reset();
  }

  @HostListener('focusin')
  onFocus() {
    if (this.focusRing) {
      this.border = '1px solid var(--color-primary, #1A8FE3)';
      this.boxShadow = '0 0 0 3px rgba(26, 143, 227, .20)';
    }
    this.background = this.hoverColor;
  }

  @HostListener('focusout')
  onBlur() {
    this.reset();
  }

  @HostListener('pointerdown')
  onDown() {
    this.transform = 'translateY(1px)'; // micro “press”
  }

  @HostListener('pointerup')
  onUp() {
    this.transform = 'translateY(0)';
  }

  ngOnInit() {
    // asegura radius inicial si lo cambias vía input
    this.borderRadius = this.radius;
  }

  private reset() {
    this.background = 'var(--color-surface, #FFFFFF)';
    this.border = '1px solid var(--color-border, #E2E8F0)';
    this.boxShadow = '0 0 0 rgba(0,0,0,0)';
    this.transform = 'translateY(0)';
  }
}
