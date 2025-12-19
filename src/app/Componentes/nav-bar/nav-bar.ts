import { Component,ElementRef, Renderer2, ViewChild  } from '@angular/core';



@Component({
  selector: 'app-nav-bar',
  imports: [],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.css',
})
export class NavBar {

  Interruptor: boolean = false;

  @ViewChild('container') containerRef!: ElementRef;
  @ViewChild('button', { read: ElementRef }) btnRef!: ElementRef;

  constructor(private renderer: Renderer2) {}

  Ocular_y_Mostrar_Nav(): void {

    this.Interruptor = !this.Interruptor;
    
    if(this.Interruptor){
      const el = this.containerRef.nativeElement;
      // Añadir transición desde TS
      this.renderer.setStyle(el, 'transition', 'height 0.4s ease');
      // Cambiar el height para que se anime
      this.renderer.setStyle(el, 'height', '600px');
    }else{
      const el = this.containerRef.nativeElement;
      // Añadir transición desde TS
      this.renderer.setStyle(el, 'transition', 'height 0.4s ease');
      // Cambiar el height para que se anime
      this.renderer.setStyle(el, 'height', '64px');
    }

    const btn = this.btnRef.nativeElement;
    if (this.Interruptor) {
      this.renderer.addClass(btn, 'active');
    } else {
      this.renderer.removeClass(btn, 'active');
    }

    
  }


  
}
