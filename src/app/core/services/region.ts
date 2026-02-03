import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { map } from 'rxjs/operators';
import { AuthService } from './auth';
import { environment } from '../../../environments/environments';

/**
 * Servicio para gestionar las regiones, incluyendo la obtención de datos paginados y autenticación con token.
 */
@Injectable({
  providedIn: 'root',
})
export class RegionService {
  constructor(
    private http: HttpClient,
    private authService: AuthService,
  ) {}

  /**
   * Obtiene la lista de regiones desde la API con paginación y ordenación.
   *
   * @param page Número de la página a solicitar (comienza en 0).
   * @param size Número de elementos por página.
   * @param sortColumn Nombre de la columna por la cual se ordenarán los resultados.
   * @param sortDirection Dirección de la ordenación ('asc' para ascendente, 'desc' para descendente).
   * @returns Observable que emite un objeto con el array de regiones y metadatos de paginación.
   */
  fetchRegions(page: number = 0, size: number = 10, sortColumn: string = 'name', sortDirection: string = 'asc'): Observable<any> {
    const token = this.authService.getToken(); // Obtén el token del AuthService
    if (!token) {
      // Si no hay token, lanza un error indicando que el usuario no está autorizado.
      return throwError(() => new Error('Unauthorized'));
    }

    // Construcción de los parámetros de la solicitud HTTP
    const params = new HttpParams()
      .set('page', page.toString()) // Página solicitada
      .set('size', size.toString()) // Cantidad de elementos por página
      .set('sort', `${sortColumn},${sortDirection}`); // Parámetro de ordenación en formato "columna,dirección"

    // Realiza la solicitud GET al endpoint de regiones con el token en el encabezado y parámetros de paginación
    return this.http.get<any>(`${environment.apiUrl}/regions`, {
      headers: new HttpHeaders({
        Authorization: `Bearer ${token}`,
      }),
      params: params
    }).pipe(
      // Transforma la respuesta para incluir tanto el contenido como los metadatos de paginación
      map((response: any) => {
        return {
          content: response.content || [],
          totalElements: response.totalElements || 0,
          totalPages: response.totalPages || 0,
          currentPage: response.number || 0,
          pageSize: response.size || size
        };
      })
    );
  }
}
