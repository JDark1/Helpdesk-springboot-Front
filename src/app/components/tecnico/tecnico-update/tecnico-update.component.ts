import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Tecnico } from 'src/app/models/tecnico';
import { TecnicoService } from 'src/app/services/tecnico.service';
import { AuthService } from 'src/app/services/auth.service'; // ✅ Importado

@Component({
  selector: 'app-tecnico-update',
  templateUrl: './tecnico-update.component.html',
  styleUrls: ['./tecnico-update.component.css']
})
export class TecnicoUpdateComponent implements OnInit {

  // Objeto para armazenar os dados do técnico
  tecnico: Tecnico = {
    id: null,
    nome: '',
    cpf: '',
    email: '',
    senha: '',
    perfis: [],
    dataCriacao: ''
  };

  formGroup: FormGroup;

  // ✅ Variável de controle de permissão
  podeCriarAdmin: boolean = false;

  constructor(
    private service: TecnicoService,
    private router: Router,
    private toast: ToastrService,
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private authService: AuthService // ✅ Injetado
  ) {
    // Inicializa o formulário reativo
    this.formGroup = this.fb.group({
      id: [null], // Campo ID (oculto, mas necessário)
      nome: ['', Validators.required],
      cpf: ['', [Validators.required, Validators.minLength(11), Validators.maxLength(11)]],
      email: ['', [Validators.required, Validators.email]],
      senha: [''], // Senha não é obrigatória para update (só se for alterada)
      perfis: ['', Validators.required],
      dataCriacao: [null] // Data de criação (apenas leitura)
    });
  }

  ngOnInit(): void {
    // ✅ 1. Verifica se o usuário atual tem a role ADMIN
    this.podeCriarAdmin = this.authService.hasRole('ADMIN');

    // 2. Pega o ID da URL
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      // 3. Busca o técnico pelo ID
      this.findById(id);
    }
  }

  findById(id: string): void {
    this.service.findById(id).subscribe(resposta => {
      this.tecnico = resposta;
      this.formGroup.patchValue(this.tecnico);

      // ESTA É A LINHA QUE DESABILITA O CAMPO:
      //this.formGroup.get('cpf')?.disable();
      //this.formGroup.get('email')?.disable();
    }, ex => {
      this.toast.error(ex.error.error || 'Técnico não encontrado!', 'Erro 404');
      this.router.navigate(['nav/tecnicos']);
    });
  }

  update(): void {
    // Garante que os campos desabilitados voltem para o objeto antes de enviar
    //this.formGroup.get('cpf')?.enable();
    //this.formGroup.get('email')?.enable();

    // Lógica para não enviar senha vazia se o campo estiver vazio
    if (this.formGroup.get('senha')?.value === '') {
      // Se a senha estiver vazia, remove a propriedade antes de enviar
      delete this.formGroup.value.senha;
    }

    // O backend precisa do ID do técnico no objeto para fazer o PUT
    this.formGroup.get('id')?.setValue(this.tecnico.id);

    this.service.update(this.formGroup.value).subscribe(() => {
      this.toast.success('Técnico atualizado com sucesso!', 'Edição');
      this.router.navigate(['nav/tecnicos']);
    }, ex => {
      this.toast.error(ex.error.error || 'Erro ao atualizar o técnico.', 'Erro');
    });
  }

  // Método auxiliar para adicionar/remover perfis (atualizado com a lógica de segurança)
  addPerfil(perfil: string): void {
    const perfis: string[] = this.formGroup.get('perfis')?.value || [];
    const perfilUpper = perfil.toUpperCase();

    if (perfis.includes(perfilUpper)) {
      // Se presente: Remove o perfil
      this.formGroup.get('perfis')?.setValue(perfis.filter(p => p !== perfilUpper));
    } else {
      // ✅ PROTEÇÃO: Impede inserção de ADMIN se o usuário logado não tiver permissão
      if (perfilUpper === 'ADMIN' && !this.podeCriarAdmin) {
        this.toast.error('Você não tem permissão para adicionar o perfil de Administrador.', 'Acesso Negado');
        return;
      }
      // Se ausente: Adiciona o perfil
      this.formGroup.get('perfis')?.setValue([...perfis, perfilUpper]);
    }
  }
}