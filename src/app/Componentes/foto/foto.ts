import { PeticionesConfig } from '../../servicios/peticiones-config';
import { FotoPublica } from '../../Interfaces/fotoPublica';
import { Component , inject, numberAttribute, OnInit} from '@angular/core';

@Component({
  selector: 'app-foto',
  templateUrl: './foto.html',
  styleUrl: './foto.css',
})
export class Foto implements OnInit {
  
  ngOnInit(): void{
    
    this.url_base = this.Peticion.url_base
    
    this.Peticion.EjectuarConsultaPost<FotoPublica[]>("/api/foto/list-allFoto",null)
    .subscribe({
      next: (data)=>{          
        const tamaño = 10  
        this.grupos = []
        for (let i = 0; i < data.length; i += tamaño) {
          this.grupos.push(data.slice(i, i + tamaño));
        }
        //console.log("valores: ", this.grupos)

        this.imagenes = data;                    
      },
      error:(error)=>{

      }
    });
  }
  
  Peticion = inject(PeticionesConfig);
  imagenes: FotoPublica[] = []
  grupos: FotoPublica[][] = []
  grupoPequenio: FotoPublica[]=[]
  url_base: string = ""
  imagenSeleccionada : string | null = null
  indiceActual : number = 0;
  MenorIndiceActual: number = 0;
  MAyorIndiceActual: number = 0;
  

  MostrarImagen(g: number, i: number, image: FotoPublica) {
    
    

    this.imagenSeleccionada = `${this.url_base}/${image.Url_CalidadMedia}`
    this.indiceActual = this.imagenes.indexOf(image)

    this.MenorIndiceActual = this.indiceActual - 2;
    this.MAyorIndiceActual = this.indiceActual + 3;

    if(this.MenorIndiceActual<=0) this.MenorIndiceActual = 0;  
    if(this.MAyorIndiceActual<=5) this.MAyorIndiceActual = 5;

    this.grupoPequenio = this.imagenes.slice(this.MenorIndiceActual, this.MAyorIndiceActual)
    console.log("valores de grupo pequeño: ", this.grupoPequenio)
    console.log("Mayor al indice",this.MAyorIndiceActual)
    console.log("indice actual",this.indiceActual)
    console.log("Menor al indice",this.MenorIndiceActual)
  }

  Ocultar():void{
    this.imagenSeleccionada = null
  }

  siguienteImagen():void{
    
    this.indiceActual++;
    if(this.imagenes[this.indiceActual]?.Url_CalidadBaja == undefined){
      this.indiceActual--;
      return;
    }
    
    this.MenorIndiceActual++;
    this.MAyorIndiceActual++;
    this.imagenSeleccionada = `${this.url_base}/${this.imagenes[this.indiceActual].Url_CalidadMedia}`;    
    this.grupoPequenio = this.imagenes.slice(this.MenorIndiceActual, this.MAyorIndiceActual)

    console.log("valores de grupo pequeño: ", this.grupoPequenio)
    console.log("valores de grupo pequeño: ", this.grupoPequenio)
    console.log("Mayor al indice",this.MAyorIndiceActual)
    console.log("indice actual",this.indiceActual)
    console.log("Menor al indice",this.MenorIndiceActual)
  }
  ImagenAnterios():void{
    
    this.indiceActual--;
    if(this.imagenes[this.indiceActual]?.Url_CalidadBaja == undefined){//evitamos que el indice sea negativo
      this.indiceActual++;
      return;
    }
    
    this.MenorIndiceActual--;
    if(this.MenorIndiceActual<=0) this.MenorIndiceActual = 0;    
    this.MAyorIndiceActual--;
    if(this.MAyorIndiceActual<=5) this.MAyorIndiceActual = 5;

        
    
    this.imagenSeleccionada = `${this.url_base}/${this.imagenes[this.indiceActual].Url_CalidadMedia}`;    
    this.grupoPequenio = this.imagenes.slice(this.MenorIndiceActual, this.MAyorIndiceActual)
    console.log("valores de grupo pequeño: ", this.grupoPequenio)
    console.log("Mayor al indice",this.MAyorIndiceActual)
    console.log("indice actual",this.indiceActual)
    console.log("Menor al indice",this.MenorIndiceActual)
  }
}
