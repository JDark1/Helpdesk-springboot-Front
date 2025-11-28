import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from 'src/app/services/auth.service'; // NOVO: Importar AuthService

@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.css']
})
export class NavComponent implements OnInit {

  constructor(
    private router: Router,
    private toastr: ToastrService,
    private authService: AuthService // NOVO: Injeção do AuthService
  ) { }

  ngOnInit(): void {
    // Garante que, ao acessar /nav, o conteúdo inicial seja a home
    this.router.navigate(['nav/home']); 
  }

  logout() {
    // 1. Redireciona para o login
    this.router.navigate(['/login']);
    
    // 2. Limpa o token armazenado (finaliza a sessão)
    this.authService.logout(); 
    
    // 3. Notifica o usuário
    this.toastr.info('Sessão encerrada com sucesso!', 'Logout');
  }
}