import { Injectable } from '@angular/core';
import { Credenciais } from '../models/Credentials';
import { HttpClient } from '@angular/common/http';
import { API_CONFIG } from '../config/api.config';
import { JwtHelperService } from '@auth0/angular-jwt';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Inicialização do JwtHelperService
  jwtService: JwtHelperService = new JwtHelperService();

  constructor(private http: HttpClient) { }

  authenticate(creds: Credenciais) {
    return this.http.post(
      `${API_CONFIG.baseUrl}/login`,
      creds,
      {
        observe: 'response',
        responseType: 'text'
      }
    );
  }

  successfulLogin(authToken: string) {
    localStorage.setItem('token', authToken);
  }

  isAuthenticated(): boolean {
    let token = localStorage.getItem('token');
    if (token != null) {
      return !this.jwtService.isTokenExpired(token);
    }
    return false;
  }

  logout() {
    localStorage.clear();
  }

  /**
   * Verifica se o token JWT do usuário logado possui a role especificada.
   * Assume que o back-end (Spring Security) armazena as roles com o prefixo 'ROLE_'.
   * @param role A role a ser verificada (ex: 'ADMIN', 'TECNICO').
   * @returns true se a role estiver presente no token decodificado, false caso contrário.
   */
  hasRole(role: string): boolean {
    const token = localStorage.getItem('token');
    if (!token) {
      return false;
    }

    try {
      // Decodifica o token. 'decodedToken' terá as claims (incluindo 'authorities')
      const decodedToken: any = this.jwtService.decodeToken(token);
      
      // 1. Acessa as autoridades (claims)
      // O Spring Security geralmente coloca as roles na claim 'authorities'
      const authorities: string[] = decodedToken.authorities; 
      
      if (!authorities || !Array.isArray(authorities)) {
        return false;
      }

      // 2. Define a role esperada com o prefixo 'ROLE_' em maiúsculas
      // Ex: 'ADMIN' se torna 'ROLE_ADMIN'
      const expectedRole = ('ROLE_' + role).toUpperCase(); 

      // 3. Verifica se o array de autoridades contém a role esperada
      return authorities.includes(expectedRole);
      
    } catch (error) {
      console.error('Erro ao decodificar token ou verificar role:', error);
      return false;
    }
  }

}