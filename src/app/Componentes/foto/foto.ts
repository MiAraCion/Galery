import { PeticionesConfig } from '../../servicios/peticiones-config';
import { FotoPublica } from '../../Interfaces/fotoPublica';
import { Component , inject, numberAttribute, OnInit, OnDestroy} from '@angular/core';

@Component({
  selector: 'app-foto',
  templateUrl: './foto.html',
  styleUrl: './foto.css',
})
export class Foto implements OnInit, OnDestroy {
  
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
  ngOnDestroy(): void {
    this.Peticion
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
    this.MAyorIndiceActual = this.indiceActual + 2;

    if(this.MenorIndiceActual<=0) this.MenorIndiceActual = 0;  
    if(this.MAyorIndiceActual<=5) this.MAyorIndiceActual = 4;

    this.grupoPequenio = this.imagenes.slice(this.MenorIndiceActual, this.MAyorIndiceActual+1)
    console.log("valores de grupo pequeño: ", this.grupoPequenio)
    console.log("Mayor al indice",this.MAyorIndiceActual)
    console.log("indice actual",this.indiceActual)
    console.log("Menor al indice",this.MenorIndiceActual)
  }

  Ocultar():void{
    this.imagenSeleccionada = null
  }

  siguienteImagen():void{
    
    //if(this.imagenes[this.MAyorIndiceActual+1].Url_CalidadBaja == undefined || null) return;
    this.indiceActual++;
    this.MenorIndiceActual++;
    this.MAyorIndiceActual++;
    this.imagenSeleccionada = `${this.url_base}/${this.imagenes[this.indiceActual].Url_CalidadMedia}`;    
    this.grupoPequenio = this.imagenes.slice(this.MenorIndiceActual, this.MAyorIndiceActual)
    console.log("valores de grupo pequeño: ", this.grupoPequenio)
    //console.log("Mayor al indice",this.MAyorIndiceActual)
    //console.log("indice actual",this.indiceActual)
    //console.log("Menor al indice",this.MenorIndiceActual)
  }
  ImagenAnterios():void{
    
    if(this.indiceActual == 0) return;//evitamos que el indice sea negativo
    this.MenorIndiceActual--;
    if(this.MenorIndiceActual<=0) this.MenorIndiceActual = 0;    
    this.MAyorIndiceActual--;
    if(this.MAyorIndiceActual<=5) this.MAyorIndiceActual = 5;

    this.indiceActual--;    
    
    this.imagenSeleccionada = `${this.url_base}/${this.imagenes[this.indiceActual].Url_CalidadMedia}`;    
    this.grupoPequenio = this.imagenes.slice(this.MenorIndiceActual, this.MAyorIndiceActual)
    console.log("valores de grupo pequeño: ", this.grupoPequenio)
    //console.log("Mayor al indice",this.MAyorIndiceActual)
    //console.log("indice actual",this.indiceActual)
    //console.log("Menor al indice",this.MenorIndiceActual)
  }



  /*
  columnas = Array.from({ length: 3 }, (_, i) => i);
//variable servicio para guardar data
  imagenes = [
    "https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image.jpg",
    "https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-1.jpg",
    "https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-2.jpg",
    "https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-3.jpg",
    "https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-4.jpg",
    "https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-5.jpg",
    "https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-6.jpg",
    "https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-7.jpg",
    "https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-8.jpg",
    "https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-9.jpg",
    "https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-10.jpg",
    "https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-11.jpg",   
    "https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-8.jpg",
    "https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-9.jpg",
    "https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-10.jpg",
    "https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-11.jpg",  
        
  ];

  


  grupos: string[][] = [];
  imagenSeleccionada: string | null = null;
  indiceActual: number = 0;

  dividirEnGrupos(tamano: number) {
    this.grupos = [];
    for (let i = 0; i < this.imagenes.length; i += tamano) {
      this.grupos.push(this.imagenes.slice(i, i + tamano));
    }    
  }

  abrirElemento(imagen: string) {    
    this.indiceActual = this.imagenes.indexOf(imagen);
    this.imagenSeleccionada = imagen;
  }

  cerrarElemento() {
    this.imagenSeleccionada = null;
  }

  siguiente() {
    this.indiceActual = (this.indiceActual + 1) % this.imagenes.length;
    this.imagenSeleccionada = this.imagenes[this.indiceActual];
  }

  anterior() {
    this.indiceActual = (this.indiceActual - 1 + this.imagenes.length) % this.imagenes.length;
    this.imagenSeleccionada = this.imagenes[this.indiceActual];
  }*/
}
