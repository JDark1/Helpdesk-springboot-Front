import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './auth/auth.guard'; // Certifique-se que o caminho esteja correto

// Componentes Gerais
import { NavComponent } from './components/nav/nav.component';
import { LoginComponent } from './components/login/login.component';
import { HomeComponent } from './components/home/home.component';

// Componentes de Tecnico
import { TecnicoComponent } from './components/tecnico/tecnico.component';
import { TecnicoListComponent } from './components/tecnico/tecnico-list/tecnico-list.component';
import { TecnicoCreateComponent } from './components/tecnico/tecnico-create/tecnico-create.component';
import { TecnicoUpdateComponent } from './components/tecnico/tecnico-update/tecnico-update.component';
import { TecnicoDeleteComponent } from './components/tecnico/tecnico-delete/tecnico-delete.component';

// Componentes de Cliente
import { ClienteComponent } from './components/cliente/cliente.component';
import { ClienteListComponent } from './components/cliente/cliente-list/cliente-list.component';
import { ClienteCreateComponent } from './components/cliente/cliente-create/cliente-create.component';
import { ClienteUpdateComponent } from './components/cliente/cliente-update/cliente-update.component';
import { ClienteDeleteComponent } from './components/cliente/cliente-delete/cliente-delete.component';

// Componentes de Chamado
import { ChamadoListComponent } from './components/chamado/chamado-list/chamado-list.component';
import { ChamadoCreateComponent } from './components/chamado/chamado-create/chamado-create.component';
import { ChamadoUpdateComponent } from './components/chamado/chamado-update/chamado-update.component';
import { ChamadoUpdateComponent as ChamadoReadComponent } from './components/chamado/chamado-update/chamado-update.component';


const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: 'nav', 
    component: NavComponent, 
    canActivate: [AuthGuard], // <-- ESTA LINHA PROTEGE TODAS AS ROTAS FILHAS
    children: [
      { path: 'home', component: HomeComponent },

      // ROTAS DE TÉCNICOS
      {
        path: 'tecnicos', component: TecnicoComponent, children: [
          { path: '', component: TecnicoListComponent },
          { path: 'create', component: TecnicoCreateComponent },
          { path: 'update/:id', component: TecnicoUpdateComponent },
          { path: 'delete/:id', component: TecnicoDeleteComponent },
        ]
      },

      // ROTAS DE CLIENTES
      {
        path: 'clientes', component: ClienteComponent, children: [
          { path: '', component: ClienteListComponent },
          { path: 'create', component: ClienteCreateComponent },
          { path: 'update/:id', component: ClienteUpdateComponent },
          { path: 'delete/:id', component: ClienteDeleteComponent },
        ]
      },

      // ROTAS DE CHAMADOS
      // Nota: Não criamos um ChamadoComponent container, então usamos rotas diretas
      { path: 'chamados', component: ChamadoListComponent },
      { path: 'chamados/create', component: ChamadoCreateComponent },
      { path: 'chamados/update/:id', component: ChamadoUpdateComponent },
      { path: 'chamados/read/:id', component: ChamadoReadComponent, data: { mode: 'read' } }, // Reutiliza Update para leitura
    ]
  },
  
  // Rota padrão
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }