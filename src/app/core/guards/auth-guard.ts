import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
    // Inyecta el AuthService para verificar el estado de autenticación.
    const authService = inject(AuthService);

    // Obtiene el token actual.
    const token = authService.getToken();
    if (token) {
        return true; // Si el token existe, permite la activación de la ruta.
    }

    // Si no hay token, redirige al usuario a la página de "forbidden".
    const router = inject(Router);
    router.navigate(['/forbidden']); // Redirige a la ruta de acceso prohibido.
    return false; // Bloquea la activación de la ruta.
};
