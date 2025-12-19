import { HttpClient } from '@angular/common/http';
import { inject, Injectable} from '@angular/core';


@Injectable({
  providedIn: 'root',
})
export class PeticionesConfig {
  
  private http = inject(HttpClient);
  //public url_base: string = "http://192.168.100.6:3000";
  public url_base: string = "https://94086308e036.ngrok-free.app";


  EjectuarConsultaPost<T>(url_Relativa: string, body:any){    
    return this.http.post<T>(`${this.url_base}${url_Relativa}`, body);    
  }

  EjectuarConsultaGet<T>(url_Relativa: string){    
    return this.http.get<T>(`${this.url_base}${url_Relativa}`);    
  }
  

}
