import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Cliente } from 'src/app/models/cliente';
import { ClienteService } from 'src/app/services/cliente.service';

@Component({
  selector: 'app-cliente-create',
  templateUrl: './cliente-create.component.html',
  styleUrls: ['./cliente-create.component.css']
})
export class ClienteCreateComponent implements OnInit {

  cliente: Cliente = {
    id: null,
    nome: '',
    cpf: '',
    email: '',
    senha: '',
    perfis: ['CLIENTE'], // Cliente deve ter o perfil CLIENTE
    dataCriacao: ''
  };

  formGroup: FormGroup; 

  constructor(
    private service: ClienteService,
    private router: Router,
    private toast: ToastrService,
    private fb: FormBuilder
  ) { 
    this.formGroup = this.fb.group({
      nome: ['', Validators.required],
      cpf: ['', [Validators.required, Validators.minLength(11), Validators.maxLength(11)]],
      email: ['', [Validators.required, Validators.email]],
      senha: ['', Validators.required],
      perfis: [['CLIENTE'], Validators.required]
    });
  }

  ngOnInit(): void { }

  create(): void {
    if (this.formGroup.valid) {
      this.service.create(this.formGroup.value).subscribe(() => {
        this.toast.success('Cliente cadastrado com sucesso!', 'Cadastro');
        this.router.navigate(['nav/clientes']);
      }, ex => {
        this.toast.error(ex.error.error || 'Erro ao cadastrar cliente.', 'Erro no Cadastro');
      });
    } else {
      this.toast.warning('Preencha todos os campos corretamente!', 'Validação');
    }
  }

  // Método auxiliar para adicionar/remover perfis (deixar apenas CLIENTE por padrão)
  // Nota: Deixei apenas o perfil CLIENTE para um cliente, mas pode ser expandido se o seu backend permitir.
  addPerfil(perfil: string): void {
    const perfis: string[] = this.formGroup.get('perfis')?.value || [];
    if (perfis.includes(perfil)) {
      this.formGroup.get('perfis')?.setValue(perfis.filter(p => p !== perfil));
    } else {
      this.formGroup.get('perfis')?.setValue([...perfis, perfil]);
    }
  }
}