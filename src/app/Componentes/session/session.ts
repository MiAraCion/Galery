import { Component, Renderer2,ViewChild, ElementRef } from '@angular/core';

@Component({
  selector: 'app-session',
  imports: [],
  templateUrl: './session.html',
  styleUrl: './session.css',
})
export class Session {


  constructor(private renderer: Renderer2) {}
  @ViewChild('container') containerRef!: ElementRef;
  @ViewChild('button', { read: ElementRef }) btnRef!: ElementRef;
  @ViewChild('form_login', { read: ElementRef, static:false }) formLog!: ElementRef;
  @ViewChild('form_Register', { read: ElementRef, static:false }) formReg!: ElementRef;

  InterruptorFormulario: boolean = true;

  Interruptor_Nav:boolean = false;
  Ocular_y_Mostrar_Nav(): void {    
    
    this.Interruptor_Nav = !this.Interruptor_Nav 
    
    if(this.Interruptor_Nav){
      const el = this.containerRef.nativeElement;
      // Añadir transición desde TS
      this.renderer.setStyle(el, 'transition', 'height 0.4s ease');
      // Cambiar el height para que se anime
      this.renderer.setStyle(el, 'height', '250px');
    }else{
      const el = this.containerRef.nativeElement;
      // Añadir transición desde TS
      this.renderer.setStyle(el, 'transition', 'height 0.4s ease');
      // Cambiar el height para que se anime
      this.renderer.setStyle(el, 'height', '64px');
    }
    
    const btn = this.btnRef.nativeElement  
    if (this.Interruptor_Nav) {
      this.renderer.addClass(btn, 'active');
    } else {
      this.renderer.removeClass(btn, 'active');
    }    
  }

  InterruptorLogin: boolean = true;
  Activar_Login(): void {
  console.log("ingresamos a activar login");

  this.InterruptorFormulario = true;

  setTimeout(() => {
    if (!this.formLog) {
      console.warn("form_login todavía no existe");
      return;
    }

    if(this.InterruptorLogin){
      
      const el = this.formLog.nativeElement;
      const la = this.containerRef.nativeElement;    
      const btn = this.btnRef.nativeElement  
      this.renderer.setStyle(la, 'height','64px');
      this.renderer.setStyle(el, 'transition', 'height 0.4s ease');
      this.renderer.setStyle(el, 'display', 'flex');  
      this.renderer.removeClass(btn, 'active');    
      this.Interruptor_Nav = !this.Interruptor_Nav
      this.InterruptorRegister =false
    }else{

      const el = this.formLog.nativeElement;
      const la = this.containerRef.nativeElement;      
      const btn = this.btnRef.nativeElement
      this.renderer.setStyle(la, 'height','64px');
      this.renderer.setStyle(el, 'transition', 'height 0.4s ease');
      this.renderer.setStyle(el, 'display', 'none');                                          
      this.renderer.removeClass(btn, 'active');  
      this.Interruptor_Nav = !this.Interruptor_Nav
      this.InterruptorRegister =false
    }
    this.InterruptorLogin = !this.InterruptorLogin
  });
}

  /*Activar_Login(): void{
    this.InterruptorFormulario = true;
    if(this.InterruptorLogin){
      
      const el = this.formLog.nativeElement;
      const la = this.containerRef.nativeElement;    
      const btn = this.btnRef.nativeElement  
      this.renderer.setStyle(la, 'height','64px');
      this.renderer.setStyle(el, 'transition', 'height 0.4s ease');
      this.renderer.setStyle(el, 'display', 'flex');  
      this.renderer.removeClass(btn, 'active');    
      this.Interruptor = !this.Interruptor
    }else{

      const el = this.formLog.nativeElement;
      const la = this.containerRef.nativeElement;      
      const btn = this.btnRef.nativeElement
      this.renderer.setStyle(la, 'height','64px');
      this.renderer.setStyle(el, 'transition', 'height 0.4s ease');
      this.renderer.setStyle(el, 'display', 'none');                                          
      this.renderer.removeClass(btn, 'active');  
      this.Interruptor = !this.Interruptor
    }
    this.InterruptorLogin = !this.InterruptorLogin
  }*/

  InterruptorRegister: boolean = false
  Activar_Register(): void {
  console.log("ingresamos a activar register");

  this.InterruptorFormulario = false;

  // Esperar a que Angular cambie la vista
  setTimeout(() => {

    if (!this.formReg) {
      console.warn("form_Register no está disponible aún");
      return;
    }

    if(this.InterruptorRegister){       
      const el = this.formReg.nativeElement;
      const la = this.containerRef.nativeElement;      
      const btn = this.btnRef.nativeElement;
      this.renderer.setStyle(la, 'height','64px');
      this.renderer.setStyle(el, 'transition', 'height 0.4s ease');
      this.renderer.setStyle(el, 'display', 'none');                                          
      this.renderer.removeClass(btn, 'active');  
      this.Interruptor_Nav = !this.Interruptor_Nav      
      this.InterruptorLogin = true;
      
    }else{
      const el = this.formReg.nativeElement;
      const la = this.containerRef.nativeElement;    
      const btn = this.btnRef.nativeElement;  
      this.renderer.setStyle(la, 'height','64px');
      this.renderer.setStyle(el, 'transition', 'height 0.4s ease');
      this.renderer.setStyle(el, 'display', 'flex');  
      this.renderer.removeClass(btn, 'active');    
      this.Interruptor_Nav = !this.Interruptor_Nav;
      this.InterruptorLogin = true;
    }
    this.InterruptorRegister = !this.InterruptorRegister
  });
}

  /*Activar_Register():void{
    this.InterruptorFormulario = false;
    console.log("ingresamos a activar register")
    this.InterruptorRegister = !this.InterruptorRegister
    if(this.InterruptorRegister){ 
      const el = this.formReg.nativeElement;
      const la = this.containerRef.nativeElement;    
      const btn = this.btnRef.nativeElement;  
      this.renderer.setStyle(la, 'height','64px');
      this.renderer.setStyle(el, 'transition', 'height 0.4s ease');
      this.renderer.setStyle(el, 'display', 'flex');  
      this.renderer.removeClass(btn, 'active');    
      this.Interruptor = !this.Interruptor;
    }else{
      const el = this.formReg.nativeElement;
      const la = this.containerRef.nativeElement;      
      const btn = this.btnRef.nativeElement;
      this.renderer.setStyle(la, 'height','64px');
      this.renderer.setStyle(el, 'transition', 'height 0.4s ease');
      this.renderer.setStyle(el, 'display', 'none');                                          
      this.renderer.removeClass(btn, 'active');  
      this.Interruptor = !this.Interruptor
    }
  }*/

}
