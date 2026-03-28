import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appDisableAfterClick]'
})
export class DisableAfterClickDirective {

  private originalHTML: string = '';

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  @HostListener('click')
  onClick() {

    const button = this.el.nativeElement;

    this.originalHTML = button.innerHTML;

    this.renderer.setProperty(button, 'disabled', true);

    this.renderer.setProperty(button, 'innerHTML', 'Processing...');

    setTimeout(() => {
      this.renderer.setProperty(button, 'disabled', false);
      this.renderer.setProperty(button, 'innerHTML', this.originalHTML);
    }, 3000);
  }
}