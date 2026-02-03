import { Injectable } from '@angular/core';

import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, catchError, throwError, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../../environments/environments';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private token = new BehaviorSubject<string | null>(this.getStoredToken());
  // BehaviorSubject almacena el token y permite a otros componentes reaccionar cuando cambia.

  constructor(
    private http: HttpClient,
    private router: Router,
  ) {}

  /**
* Método para autenticar al usuario.
* @param username - Nombre de usuario ingresado.
* @param password - Contraseña ingresada.
* @returns Observable que emite un objeto con el token de autenticación si la solicitud es exitosa.
*/
  login(username: string, password: string): Observable<{ token: string }> {
    return this.http.post<{ token: string }>(
      `${environment.apiUrl}/v1/authenticate`,
      { username, password },

      { headers: new HttpHeaders({ 'Content-Type': 'application/json' }) },
    );
  }

  /**
   * Almacena el token de autenticación en el BehaviorSubject y localStorage.
   * @param token - Token recibido tras una autenticación exitosa.
   */
  setToken(token: string): void {
    this.token.next(token); // Actualiza el valor del token.
    localStorage.setItem('auth_token', token); // Persiste el token en localStorage.
  }

  /**
   * Obtiene el token actual almacenado en el BehaviorSubject.
   * @returns El token actual o null si no está definido.
   */
  getToken(): string | null {
    return this.token.value;
  }

  /**
   * Recupera el token del localStorage si existe.
   * @returns El token almacenado o null.
   */
  private getStoredToken(): string | null {
    return localStorage.getItem('auth_token');
  }

  /**
* Devuelve un observable que emite el estado de autenticación basado en la existencia
del token.
* @returns Observable<boolean>
*/
  isLoggedIn(): Observable<boolean> {
    // Verifica si el token existe y emite un valor booleano.
    return this.token.asObservable().pipe(map((token: string | null) => !!token));
  }

  /**
   * Método para cerrar la sesión del usuario.
   * Elimina el token y redirige al usuario a la página de inicio de sesión.
   */
  logout(): void {
    this.token.next(null); // Limpia el token almacenado.
    localStorage.removeItem('auth_token'); // Elimina el token de localStorage.
    this.router.navigate(['/']); // Redirige al usuario a la ruta raíz.
  }
}
