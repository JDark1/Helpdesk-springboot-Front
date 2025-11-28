import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service'; // Ajuste o caminho conforme necessário

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  
  constructor(
    private authService: AuthService, 
    private router: Router
  ) { }

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): boolean {
    
    // 1. Chama o método isAuthenticated() do AuthService
    if (this.authService.isAuthenticated()) {
      return true; // Permite o acesso à rota
    }
    
    // 2. Se não estiver autenticado, redireciona para a tela de login
    this.router.navigate(['/login']); 
    return false; // Bloqueia o acesso
  }
}