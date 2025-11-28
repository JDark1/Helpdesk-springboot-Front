import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ChamadoService } from 'src/app/services/chamado.service';
import { ClienteService } from 'src/app/services/cliente.service';
import { TecnicoService } from 'src/app/services/tecnico.service';
import { Cliente } from 'src/app/models/cliente';
import { Tecnico } from 'src/app/models/tecnico';
import { Chamado } from 'src/app/models/chamado';

@Component({
  selector: 'app-chamado-update',
  templateUrl: './chamado-update.component.html',
  styleUrls: ['./chamado-update.component.css'] // Reutiliza o CSS do Create
})
export class ChamadoUpdateComponent implements OnInit {

  formGroup: FormGroup;
  clientes: Cliente[] = [];
  tecnicos: Tecnico[] = [];
  chamado: Chamado = {
    id: '', dataAbertura: '', dataFechamento: '', prioridade: '', status: '',
    titulo: '', observacoes: '', tecnico: 0, cliente: 0, nomeTecnico: '', nomeCliente: ''
  };

  constructor(
    private chamadoService: ChamadoService,
    private clienteService: ClienteService,
    private tecnicoService: TecnicoService,
    private toast: ToastrService,
    private router: Router,
    private route: ActivatedRoute,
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
    this.chamado.id = this.route.snapshot.paramMap.get('id');
    this.findAllClientes();
    this.findAllTecnicos();
    this.findById();
  }

  findById(): void {
    this.chamadoService.findById(this.chamado.id).subscribe(resposta => {
      this.chamado = resposta;
      // Ajuste de patchValue para formulário
      this.formGroup.patchValue({
        titulo: this.chamado.titulo,
        status: this.chamado.status, // Certifique-se que backend retorna o código (0, 1, 2)
        prioridade: this.chamado.prioridade, // Certifique-se que backend retorna o código
        tecnico: this.chamado.tecnico,
        cliente: this.chamado.cliente,
        observacoes: this.chamado.observacoes
      });
    }, ex => {
      this.toast.error(ex.error.error || 'Erro ao buscar chamado', 'Erro');
    })
  }

  update(): void {
    if(this.formGroup.valid) {
      // Mescla o ID do objeto original com os dados do form
      const chamadoAtualizado: Chamado = { 
        ...this.formGroup.value, 
        id: this.chamado.id 
      };
      
      this.chamadoService.update(chamadoAtualizado).subscribe(() => {
        this.toast.success('Chamado atualizado com sucesso', 'Atualizar Chamado');
        this.router.navigate(['nav/chamados']);
      }, ex => {
        this.toast.error(ex.error.error || 'Erro ao atualizar chamado', 'Erro');
      })
    }
  }

  findAllClientes(): void {
    this.clienteService.findAll().subscribe(res => this.clientes = res);
  }

  findAllTecnicos(): void {
    this.tecnicoService.findAll().subscribe(res => this.tecnicos = res);
  }
}