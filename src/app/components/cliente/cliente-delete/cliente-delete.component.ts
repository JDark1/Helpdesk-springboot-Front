import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Cliente } from 'src/app/models/cliente';
import { ClienteService } from 'src/app/services/cliente.service';

@Component({
  selector: 'app-cliente-delete',
  templateUrl: './cliente-delete.component.html',
  styleUrls: ['./cliente-delete.component.css']
})
export class ClienteDeleteComponent implements OnInit {

  cliente: Cliente = {
    id: null,
    nome: '',
    cpf: '',
    email: '',
    senha: '',
    perfis: [],
    dataCriacao: ''
  };

  constructor(
    private service: ClienteService,
    private router: Router,
    private toast: ToastrService,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
        this.findById(id);
    }
  }

  findById(id: string): void {
    this.service.findById(id).subscribe(resposta => {
        this.cliente = resposta;
    }, ex => {
        this.toast.error(ex.error.error || 'Cliente não encontrado!', 'Erro 404');
        this.router.navigate(['nav/clientes']);
    });
  }

  deleteCliente(): void {
    if (this.cliente.id) {
        this.service.delete(this.cliente.id).subscribe(() => {
            this.toast.success('Cliente excluído com sucesso!', 'Exclusão');
            this.router.navigate(['nav/clientes']);
        }, ex => {
            // Clientes também podem ter Chamados abertos, gerando erro de integridade.
            this.toast.error(ex.error.error || 'Erro ao excluir o cliente. Verifique se ele possui Chamados abertos.', 'Erro');
        });
    }
  }

  /**
   * Método auxiliar para exibir os perfis de forma legível no HTML.
   * Converte um array de strings (perfis) em uma única string separada por vírgulas.
   * @param perfis Array de perfis (ex: ['CLIENTE'])
   * @returns String formatada (ex: "CLIENTE")
   */
  getPerfis(perfis: string[]): string {
    return perfis.join(', ');
  }
}