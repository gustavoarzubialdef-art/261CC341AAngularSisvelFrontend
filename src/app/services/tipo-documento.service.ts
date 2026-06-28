import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { TipoDocumento } from '../model/tipo-documento';

@Service()
export class TipoDocumentoService {
    private http = inject(HttpClient);

    getTipoDocumentos(): Observable<TipoDocumento[]> {
        return this.http.get<TipoDocumento[]>(`${environment.url}/tipodocumento`);
    }
}
