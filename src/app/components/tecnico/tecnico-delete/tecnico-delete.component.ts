import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Tecnico } from 'src/app/models/tecnico';
import { TecnicoService } from 'src/app/services/tecnico.service';

@Component({
  selector: 'app-tecnico-delete',
  templateUrl: './tecnico-delete.component.html',
  styleUrls: ['./tecnico-delete.component.css']
})
export class TecnicoDeleteComponent implements OnInit {

  tecnico: Tecnico = {
    id: null,
    nome: '',
    cpf: '',
    email: '',
    senha: '',
    perfis: [],
    dataCriacao: ''
  };

  constructor(
    private service: TecnicoService,
    private router: Router,
    private toast: ToastrService,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    // 1. Pega o ID da URL
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
        // 2. Busca o técnico para exibir os dados antes de deletar
        this.findById(id);
    }
  }

  findById(id: string): void {
    this.service.findById(id).subscribe(resposta => {
        this.tecnico = resposta;
    }, ex => {
        this.toast.error(ex.error.error || 'Técnico não encontrado!', 'Erro 404');
        this.router.navigate(['nav/tecnicos']);
    });
  }

  deleteTecnico(): void {
    if (this.tecnico.id) {
        this.service.delete(this.tecnico.id).subscribe(() => {
            this.toast.success('Técnico excluído com sucesso!', 'Exclusão');
            this.router.navigate(['nav/tecnicos']);
        }, ex => {
            // Se houver chamados associados, o backend pode retornar um erro
            this.toast.error(ex.error.error || 'Erro ao excluir o técnico. Verifique se ele possui Chamados abertos.', 'Erro');
        });
    }
  }

  /**
   * Método auxiliar para exibir os perfis de forma legível no HTML.
   * Converte um array de strings (perfis) em uma única string separada por vírgulas.
   * @param perfis Array de perfis (ex: ['ADMIN', 'TECNICO'])
   * @returns String formatada (ex: "ADMIN, TECNICO")
   */
  getPerfis(perfis: string[]): string {
    return perfis.join(', ');
  }
}