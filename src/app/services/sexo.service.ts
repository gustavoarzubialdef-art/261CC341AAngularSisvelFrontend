import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Sexo } from '../model/sexo';

@Service()
export class SexoService {
    private http = inject(HttpClient);

    getTipoDocumentos(): Observable<Sexo[]> {
        return this.http.get<Sexo[]>(`${environment.url}/sexo`);
    }
}
