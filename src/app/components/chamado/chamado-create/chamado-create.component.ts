import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ChamadoService } from 'src/app/services/chamado.service';
import { ClienteService } from 'src/app/services/cliente.service';
import { TecnicoService } from 'src/app/services/tecnico.service';
import { Cliente } from 'src/app/models/cliente';
import { Tecnico } from 'src/app/models/tecnico';
import { Chamado } from 'src/app/models/chamado';

@Component({
  selector: 'app-chamado-create',
  templateUrl: './chamado-create.component.html',
  styleUrls: ['./chamado-create.component.css']
})
export class ChamadoCreateComponent implements OnInit {

  formGroup: FormGroup;
  clientes: Cliente[] = [];
  tecnicos: Tecnico[] = [];

  constructor(
    private chamadoService: ChamadoService,
    private clienteService: ClienteService,
    private tecnicoService: TecnicoService,
    private toast: ToastrService,
    private router: Router,
    private fb: FormBuilder
  ) { 
    this.formGroup = this.fb.group({
      titulo: ['', Validators.required],
      status: ['', Validators.required],
      prioridade: ['', Validators.required],
      tecnico: ['', Validators.required],
      cliente: ['', Validators.required],
      observacoes: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.findAllClientes();
    this.findAllTecnicos();
  }

  create(): void {
    if(this.formGroup.valid) {
      this.chamadoService.create(this.formGroup.value).subscribe(() => {
        this.toast.success('Chamado criado com sucesso', 'Novo Chamado');
        this.router.navigate(['nav/chamados']);
      }, ex => {
        this.toast.error(ex.error.error || 'Erro ao criar chamado', 'Erro');
      })
    }
  }

  findAllClientes(): void {
    this.clienteService.findAll().subscribe(resposta => {
      this.clientes = resposta;
    })
  }

  findAllTecnicos(): void {
    this.tecnicoService.findAll().subscribe(resposta => {
      this.tecnicos = resposta;
    })
  }
}