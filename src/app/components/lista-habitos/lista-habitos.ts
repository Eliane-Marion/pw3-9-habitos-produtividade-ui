import { Component, OnInit, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { finalize, Observable } from 'rxjs';
import { HabitoService } from '../../services/habito-service';
import { Habito, HabitoRequest } from '../../models/habito';
import { FormHabito } from '../form-habito/form-habito';

@Component({
  selector: 'app-lista-habitos',
  imports: [FormHabito],
  templateUrl: './lista-habitos.html'
})
export class ListaHabitos implements OnInit {
  habitos = signal<Habito[]>([]);
  abriuForm = signal(false);
  selecionado = signal<Habito | null>(null);
  ocupado = signal(false);
  carregou = signal(false);
  aviso = signal('');
  erro = signal('');

  constructor(private service: HabitoService) {}

  ngOnInit() { this.carregar(); }

  carregar() {
    this.executar(this.service.listar(), dados => {
      this.habitos.set(dados);
      this.carregou.set(true);
    });
  }

  abrir(habito: Habito | null = null) {
    this.erro.set('');
    this.aviso.set('');
    this.selecionado.set(habito);
    this.abriuForm.set(true);
  }

  fecharFormulario() {
    this.abriuForm.set(false);
    if (this.erro()) this.carregar();
  }

  salvar(dados: HabitoRequest) {
    const atual = this.selecionado();
    const pedido = atual ? this.service.editar(atual.id, dados) : this.service.criar(dados);
    this.executar(pedido, salvo => {
      this.habitos.update(lista => atual ? lista.map(h => h.id === salvo.id ? salvo : h) : [...lista, salvo]);
      this.abriuForm.set(false);
      this.aviso.set(atual ? 'Hábito atualizado.' : 'Hábito cadastrado.');
    });
  }

  fazerCheckin(id: number) {
    this.executar(this.service.checkin(id), salvo => {
      this.habitos.update(lista => lista.map(h => h.id === id ? salvo : h));
      this.aviso.set(salvo.conquistaAlcancada ? 'Check-in registrado. Meta alcançada!' : 'Check-in registrado.');
    });
  }

  excluir(id: number) {
    if (confirm('Deseja excluir esse hábito?')) {
      this.executar(this.service.excluir(id), () => {
        this.habitos.update(lista => lista.filter(h => h.id !== id));
        this.aviso.set('Hábito excluído.');
      });
    }
  }

  private executar<T>(pedido: Observable<T>, sucesso: (valor: T) => void) {
    if (this.ocupado()) return;
    this.ocupado.set(true);
    this.erro.set('');
    this.aviso.set('');
    pedido.pipe(finalize(() => this.ocupado.set(false))).subscribe({
      next: sucesso,
      error: (e: HttpErrorResponse) => this.erro.set(e.error?.mensagem ??
        (e.status === 404 ? 'Hábito não encontrado. Atualize a lista.' :
         e.status === 0 ? 'Não foi possível conectar à API.' : 'Não foi possível concluir a operação.'))
    });
  }
}
