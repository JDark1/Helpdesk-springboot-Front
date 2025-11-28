import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Cliente } from 'src/app/models/cliente';
import { ClienteService } from 'src/app/services/cliente.service';

@Component({
  selector: 'app-cliente-update',
  templateUrl: './cliente-update.component.html',
  styleUrls: ['./cliente-update.component.css']
})
export class ClienteUpdateComponent implements OnInit {

  cliente: Cliente = {
    id: null,
    nome: '',
    cpf: '',
    email: '',
    senha: '',
    perfis: [],
    dataCriacao: ''
  };

  formGroup: FormGroup;

  constructor(
    private service: ClienteService,
    private router: Router,
    private toast: ToastrService,
    private fb: FormBuilder,
    private route: ActivatedRoute
  ) {
    this.formGroup = this.fb.group({
      id: [null],
      nome: ['', Validators.required],
      cpf: ['', [Validators.required, Validators.minLength(11), Validators.maxLength(11)]],
      email: ['', [Validators.required, Validators.email]],
      senha: [''],
      perfis: ['', Validators.required],
      dataCriacao: [null]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.findById(id);
    }
  }

  findById(id: string): void {
    this.service.findById(id).subscribe(resposta => {
      this.cliente = resposta;
      this.formGroup.patchValue(this.cliente);

      // ESTA É A LINHA QUE DESABILITA O CAMPO:
     //this.formGroup.get('cpf')?.disable();
      //this.formGroup.get('email')?.disable();
    }, ex => {
      this.toast.error(ex.error.error || 'Cliente não encontrado!', 'Erro 404');
      this.router.navigate(['nav/clientes']);
    });
  }

  update(): void {
    // Re-habilita campos desabilitados para que seus valores sejam incluídos na requisição
    //this.formGroup.get('cpf')?.enable();
    //this.formGroup.get('email')?.enable();

    // Lógica para não enviar senha vazia
    if (this.formGroup.get('senha')?.value === '') {
      delete this.formGroup.value.senha;
    }

    this.formGroup.get('id')?.setValue(this.cliente.id);

    this.service.update(this.formGroup.value).subscribe(() => {
      this.toast.success('Cliente atualizado com sucesso!', 'Edição');
      this.router.navigate(['nav/clientes']);
    }, ex => {
      this.toast.error(ex.error.error || 'Erro ao atualizar o cliente.', 'Erro');
    });
  }

  // Método auxiliar para adicionar/remover perfis (igual ao create)
  addPerfil(perfil: string): void {
    const perfis: string[] = this.formGroup.get('perfis')?.value || [];
    if (perfis.includes(perfil)) {
      this.formGroup.get('perfis')?.setValue(perfis.filter(p => p !== perfil));
    } else {
      this.formGroup.get('perfis')?.setValue([...perfis, perfil]);
    }
  }
}