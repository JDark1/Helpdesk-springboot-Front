import { Injectable } from '@angular/core';
import { Credenciais } from 'src/app/models/Credentials';
import { HttpClient } from '@angular/common/http';
import { API_CONFIG } from '../config/api.config';
import { JwtHelperService } from '@auth0/angular-jwt';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  jwtService: JwtHelperService = new JwtHelperService();
  constructor(private http: HttpClient) { }

  authenticate(creds: Credenciais) {
    // CORREÇÃO: observe: 'response' permite acesso aos headers
    return this.http.post(
        `${API_CONFIG.baseUrl}/login`, 
        creds, 
        { 
            observe: 'response', // <-- Adicionado
            responseType: 'text' 
        }
    );
  }

  sucessfulLogin(authToken: string){
    localStorage.setItem('token', authToken);
  }
  
  isAuthenticated(){
    let token = localStorage.getItem('token');
    if(token != null){
      return !this.jwtService.isTokenExpired(token);
    }
    return false;
  }

  logout() {
    localStorage.clear();
  }
}