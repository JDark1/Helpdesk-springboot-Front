import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from '../services/auth.service';// Importe seu serviço de autenticação
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(
    private authService: AuthService,
    private router: Router,
    private toast: ToastrService
  ) { }

  /**
   * Verifica se o usuário tem permissão para ativar a rota.
   * Se o usuário estiver autenticado (token válido), permite o acesso. Caso contrário,
   * exibe uma mensagem de erro e redireciona para a página de login.
   */
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {

    // 1. Verifica se o usuário está autenticado usando o método do AuthService
    if (this.authService.isAuthenticated()) {
      // 2. Se estiver autenticado, permite a navegação
      return true;
    }

    // 3. Se não estiver autenticado (token inexistente ou expirado), notifica o usuário e redireciona para o login
    this.toast.error('Você precisa estar logado para acessar esta página!', 'Acesso Negado');
    this.router.navigate(['/login']);
    return false;
  }
}