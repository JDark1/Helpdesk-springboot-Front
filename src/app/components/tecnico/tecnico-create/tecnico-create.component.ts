import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Tecnico } from 'src/app/models/tecnico';
import { AuthService } from 'src/app/services/auth.service'; // ✅ Importação do AuthService
import { TecnicoService } from 'src/app/services/tecnico.service';

@Component({
  selector: 'app-tecnico-create',
  templateUrl: './tecnico-create.component.html',
  styleUrls: ['./tecnico-create.component.css']
})
export class TecnicoCreateComponent implements OnInit {

  tecnico: Tecnico = {
    id: null,
    nome: '',
    cpf: '',
    email: '',
    senha: '',
    perfis: ['TECNICO', 'CLIENTE'], 
    dataCriacao: ''
  };

  // ✅ Variável de controle de permissão
  podeCriarAdmin: boolean = false;

  formGroup: FormGroup; 

  constructor(
    private service: TecnicoService,
    private router: Router,
    private toast: ToastrService,
    private fb: FormBuilder,
    private authService: AuthService // ✅ Injeção do AuthService
  ) { 
    this.formGroup = this.fb.group({
      nome: ['', Validators.required],
      cpf: ['', [Validators.required, Validators.minLength(11), Validators.maxLength(11)]],
      email: ['', [Validators.required, Validators.email]],
      senha: ['', Validators.required],
      perfis: [['TECNICO', 'CLIENTE'], Validators.required] 
    });
  }

  ngOnInit(): void {
    // ✅ Verifica se o usuário atual tem a role ADMIN
    // Usamos hasRole('ADMIN') que já trata o prefixo ROLE_ internamente
    this.podeCriarAdmin = this.authService.hasRole('ADMIN');
  }

  create(): void {
    if (this.formGroup.valid) {
        this.service.create(this.formGroup.value).subscribe(() => {
            this.toast.success('Técnico cadastrado com sucesso!', 'Cadastro');
            this.router.navigate(['nav/tecnicos']);
        }, ex => {
            if (Array.isArray(ex.error.errors)) {
                ex.error.errors.forEach(err => {
                    this.toast.error(`${err.fieldName}: ${err.message}`, 'Erro de Validação');
                });
            } else {
                this.toast.error(ex.error.error, 'Erro no Cadastro');
            }
        });
    } else {
        this.toast.warning('Preencha todos os campos corretamente!', 'Validação');
    }
  }

  addPerfil(perfil: string): void {
    const perfis: string[] = this.formGroup.get('perfis')?.value || []; 
    const perfilUpper = perfil.toUpperCase();

    if (perfis.includes(perfilUpper)) {
      // Remove perfil (exceto obrigatórios)
      if (perfilUpper !== 'CLIENTE' && perfilUpper !== 'TECNICO') {
          this.formGroup.get('perfis')?.setValue(perfis.filter(p => p !== perfilUpper));
      }
    } else {
      // ✅ PROTEÇÃO EXTRA: Impede inserção via código se não for admin
      if (perfilUpper === 'ADMIN' && !this.podeCriarAdmin) {
        this.toast.error('Você não tem permissão para criar administradores.', 'Acesso Negado');
        return;
      }
      // Adiciona perfil
      this.formGroup.get('perfis')?.setValue([...perfis, perfilUpper]);
    }
  }
}