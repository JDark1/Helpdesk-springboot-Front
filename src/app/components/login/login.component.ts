import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms'; 
import { Credenciais } from 'src/app/models/Credentials';
import { AuthService } from 'src/app/services/auth.service';
import { ToastrService } from 'ngx-toastr'; // <-- NOVA IMPORTAÇÃO AQUI
import { HttpResponse } from '@angular/common/http';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})

export class LoginComponent implements OnInit {

  formGroup: FormGroup; 

  constructor(
    private fb: FormBuilder, 
    private authService: AuthService, 
    private router: Router,
    private toastr: ToastrService // <-- 1. INJEÇÃO DO SERVIÇO TOASTR
  ) { 
    this.formGroup = this.fb.group({
      email: ['', [Validators.required, Validators.email]], 
      senha: ['', [Validators.required, Validators.minLength(3)]]
    });
  }

  ngOnInit(): void {
    // Se o usuário já estiver autenticado, redireciona para a página principal
    if (this.authService.isAuthenticated()) {
        this.router.navigate(['/nav']);
    }
  }

  validaCampos(campo: string): boolean {
    const control = this.formGroup.get(campo);
    // Retorna true se o campo existe, é inválido E foi tocado (touched)
    if (control && control.invalid && control.touched) {
      return true;
    }
    return false;
  }

   fazerLogin() {
    if (this.formGroup.valid) {
      const creds: Credenciais = this.formGroup.value; 

      this.authService.authenticate(creds).subscribe({
        next: (response: HttpResponse<string>) => { 
          const tokenComBearer = response.headers.get('Authorization'); 
          
          if (tokenComBearer) {
            const token = tokenComBearer.substring(7); 
            
            // CORREÇÃO: Chama o método com o nome padronizado
            this.authService.successfulLogin(token); 
            
            this.toastr.success('Login efetuado com sucesso!', 'Login'); 
            this.router.navigate(['/nav']); 
          } else {
            this.toastr.error('Token não recebido. Verifique o backend.', 'Erro Crítico');
          }
        },
        error: (error) => {
          console.error('Erro no login:', error);
          this.toastr.error('Usuário e/ou Senha inválidos.', 'Falha no Login'); 
        }
      });
    } else {
      this.toastr.warning('Preencha todos os campos obrigatórios.', 'Validação');
      this.formGroup.markAllAsTouched();
    }
  }
}