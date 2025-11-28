import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { Chamado } from 'src/app/models/chamado';
import { ChamadoService } from 'src/app/services/chamado.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-chamado-list',
  templateUrl: './chamado-list.component.html',
  styleUrls: ['./chamado-list.component.css']
})
export class ChamadoListComponent implements OnInit {

  ELEMENT_DATA: Chamado[] = [];
  displayedColumns: string[] = ['id', 'titulo', 'cliente', 'tecnico', 'dataAbertura', 'prioridade', 'status', 'acoes'];
  dataSource = new MatTableDataSource<Chamado>(this.ELEMENT_DATA);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    private service: ChamadoService,
    private toast: ToastrService
  ) { }

  ngOnInit(): void {
    this.findAll();
  }

  findAll(): void {
    this.service.findAll().subscribe(resposta => {
      this.ELEMENT_DATA = resposta;
      this.dataSource = new MatTableDataSource<Chamado>(this.ELEMENT_DATA);
      this.dataSource.paginator = this.paginator;
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  // Método para deletar (solicitado no prompt)
  delete(id: any): void {
      if(confirm('Deseja realmente deletar este chamado?')) {
        this.service.delete(id).subscribe(() => {
            this.toast.success('Chamado deletado com sucesso', 'Deletar');
            this.findAll();
        }, ex => {
            this.toast.error(ex.error.error || 'Erro ao deletar', 'Erro');
        });
      }
  }

  // Métodos auxiliares de formatação visual
  retornaStatus(status: any): string {
    if(status == '0') return 'ABERTO';
    if(status == '1') return 'ANDAMENTO';
    if(status == '2') return 'ENCERRADO';
    return status;
  }

  retornaPrioridade(prioridade: any): string {
    if(prioridade == '0') return 'BAIXA';
    if(prioridade == '1') return 'MEDIA';
    if(prioridade == '2') return 'ALTA';
    return prioridade;
  }
}