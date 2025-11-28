import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Tecnico } from 'src/app/models/tecnico';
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
    perfis: ['CLIENTE'], // Perfil inicial padrão
    dataCriacao: ''
  };

  formGroup: FormGroup; 

  constructor(
    private service: TecnicoService,
    private router: Router,
    private toast: ToastrService,
    private fb: FormBuilder
  ) { 
    this.formGroup = this.fb.group({
      nome: ['', Validators.required],
      cpf: ['', [Validators.required, Validators.minLength(11), Validators.maxLength(11)]], // Adicionar validação de CPF se necessário
      email: ['', [Validators.required, Validators.email]],
      senha: ['', Validators.required],
      perfis: [['CLIENTE'], Validators.required] // Usar array para perfis
    });
  }

  ngOnInit(): void { }

  create(): void {
    if (this.formGroup.valid) {
      this.service.create(this.formGroup.value).subscribe(() => {
        this.toast.success('Técnico cadastrado com sucesso!', 'Cadastro');
        this.router.navigate(['nav/tecnicos']);
      }, ex => {
        this.toast.error(ex.error.error, 'Erro no Cadastro');
      });
    } else {
      this.toast.warning('Preencha todos os campos corretamente!', 'Validação');
    }
  }

  // Método auxiliar para adicionar/remover perfis
  addPerfil(perfil: string): void {
    const perfis: string[] = this.formGroup.get('perfis')?.value || [];
    if (perfis.includes(perfil)) {
      this.formGroup.get('perfis')?.setValue(perfis.filter(p => p !== perfil));
    } else {
      this.formGroup.get('perfis')?.setValue([...perfis, perfil]);
    }
  }
}