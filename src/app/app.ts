import { Component, signal, Injectable } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './Componentes/header/header';
import { Foto } from './Componentes/foto/foto';
import { Session } from './Componentes/session/session';
import { NavBar } from './Componentes/nav-bar/nav-bar';



///formulario reactivo, sesiones, señales, ngclases, ngmodel , ngbootstrap

@Component({
  selector: 'app-root',
  imports: [Header, Foto, Session, NavBar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Galery');


  IsLogin(respuesta:boolean):boolean{
    return respuesta
  }

  //valor:boolean = true
  valor = signal(true);

  IsClick(valor2: boolean): void {
    this.valor.set(valor2);
  }
  
  

}

@Injectable({providedIn: 'root'})
export class Ocultar {
  ActivoFormSesion = true
}