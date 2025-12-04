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
    public authService: AuthService // NOVO: Injeção do AuthService
  ) { }

  ngOnInit(): void {
    this.router.navigate(['nav/home']); 
  }

  logout() {
    this.router.navigate(['/login']);
    
    // CORREÇÃO: Chama o método do serviço
    this.authService.logout(); 
    
    this.toastr.info('Sessão encerrada com sucesso!', 'Logout');
  }
}