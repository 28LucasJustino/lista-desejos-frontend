import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AdminService } from '../../services/admin.service';
import { AuthService } from '../../services/auth.service';
import { AdminStats, AdminUser, Role } from '../../models/auth.model';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="max-w-[1200px] mx-auto px-6 py-10 space-y-12">

      <!-- Header do Painel Admin -->
      <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 hairline-divider">
        <div>
          <div class="inline-flex items-center gap-2 mb-2">
            <span class="w-2.5 h-2.5 rounded-full bg-signal-violet shadow-violet-glow animate-pulse"></span>
            <span class="font-stamp-mono text-xs uppercase tracking-stamp text-soft-white">
              PAINEL DE CONTROLE
            </span>
          </div>
          <h1 class="text-3xl sm:text-4xl font-whyte font-semibold text-almost-white tracking-tight">
            Administração da Plataforma
          </h1>
          <p class="text-steel text-sm font-light mt-1">
            Gestão de usuários, papéis de acesso e telemetria de desejos em tempo real.
          </p>
        </div>

        <div class="flex items-center gap-3">
          <a
            routerLink="/dashboard"
            class="px-4 py-2 rounded-buttons bg-white/[0.04] text-almost-white border border-white/15 hover:border-white text-xs font-whyte uppercase tracking-label transition-all flex items-center gap-1.5">
            <span>← Voltar ao Dashboard</span>
          </a>
        </div>
      </div>

      <!-- Métricas Globais (Cards Conectados) -->
      <section *ngIf="stats" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <!-- 01: Usuários -->
        <div class="p-6 rounded-cards hairline-border bg-near-black flex flex-col justify-between">
          <div class="flex items-center justify-between mb-4">
            <span class="font-stamp-mono text-xs text-steel">01 // USUÁRIOS</span>
            <span class="text-xs font-mono text-steel">TOTAL</span>
          </div>
          <div>
            <div class="text-4xl font-whyte font-semibold text-almost-white">{{ stats.totalUsers }}</div>
            <div class="text-xs text-steel mt-1 uppercase tracking-label">Contas Cadastradas</div>
          </div>
        </div>

        <!-- 02: Desejos Registrados -->
        <div class="p-6 rounded-cards hairline-border bg-near-black flex flex-col justify-between">
          <div class="flex items-center justify-between mb-4">
            <span class="font-stamp-mono text-xs text-steel">02 // ARTIGOS</span>
            <span class="text-xs font-mono text-signal-violet">GLOBAL</span>
          </div>
          <div>
            <div class="text-4xl font-whyte font-semibold text-almost-white">{{ stats.totalItems }}</div>
            <div class="text-xs text-steel mt-1 uppercase tracking-label">Desejos no Sistema</div>
          </div>
        </div>

        <!-- 03: Valor Total da Plataforma (Violet Bloom Card) -->
        <div class="p-6 rounded-cards bg-signal-violet text-white shadow-violet-glow flex flex-col justify-between">
          <div class="flex items-center justify-between mb-4">
            <span class="font-stamp-mono text-xs tracking-widest text-white/90">03 // VOLUME TOTAL</span>
            <span class="text-xs font-mono bg-white/20 px-2 py-0.5 rounded-pills">BRL</span>
          </div>
          <div>
            <div class="text-3xl font-whyte font-bold truncate">{{ formatCurrency(stats.totalEstimatedValue) }}</div>
            <div class="text-xs text-white/90 mt-1 uppercase tracking-label">Patrimônio Desejado</div>
          </div>
        </div>

        <!-- 04: Concluídos vs Pendentes -->
        <div class="p-6 rounded-cards hairline-border bg-near-black flex flex-col justify-between">
          <div class="flex items-center justify-between mb-4">
            <span class="font-stamp-mono text-xs text-steel">04 // TAXA CONVERSÃO</span>
            <span class="text-xs font-mono text-emerald-400">STATUS</span>
          </div>
          <div>
            <div class="text-2xl font-whyte font-semibold text-almost-white">
              {{ stats.purchasedCount }} <span class="text-steel text-sm font-normal">comprados</span>
            </div>
            <div class="text-xs text-steel mt-1 uppercase tracking-label">
              {{ stats.pendingCount }} aguardando aquisição
            </div>
          </div>
        </div>
      </section>

      <!-- Mensagens de Alerta -->
      <div *ngIf="actionMessage" class="p-4 rounded-buttons bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs font-mono">
        ✓ {{ actionMessage }}
      </div>
      <div *ngIf="errorMessage" class="p-4 rounded-buttons bg-red-950/40 border border-red-500/30 text-red-300 text-xs font-mono">
        ! {{ errorMessage }}
      </div>

      <!-- Tabela de Gestão de Usuários -->
      <section class="space-y-4">
        <div class="flex items-center justify-between">
          <h2 class="text-xl font-whyte font-medium text-almost-white">
            Usuários do Sistema ({{ users.length }})
          </h2>
          <button
            (click)="loadData()"
            class="text-xs font-stamp-mono text-steel hover:text-almost-white uppercase tracking-wider transition-colors">
            ↻ Atualizar Lista
          </button>
        </div>

        <div class="rounded-cards hairline-border bg-near-black overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs text-steel">
              <thead class="bg-white/[0.02] border-b border-white/10 uppercase font-stamp-mono tracking-wider text-[11px] text-soft-white">
                <tr>
                  <th class="px-6 py-4">Usuário</th>
                  <th class="px-6 py-4">Nível de Acesso</th>
                  <th class="px-6 py-4">Desejos Cadastrados</th>
                  <th class="px-6 py-4">Valor Total Estimado</th>
                  <th class="px-6 py-4">Data de Cadastro</th>
                  <th class="px-6 py-4 text-right">Ações</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-white/5 font-whyte">
                <tr *ngFor="let u of users" class="hover:bg-white/[0.02] transition-colors">
                  <!-- Nome e Email -->
                  <td class="px-6 py-4">
                    <div class="flex items-center gap-3">
                      <div class="w-8 h-8 rounded-full bg-white/[0.05] border border-white/10 text-almost-white font-semibold text-xs flex items-center justify-center shrink-0">
                        {{ u.name.substring(0, 1).toUpperCase() }}
                      </div>
                      <div>
                        <div class="font-medium text-almost-white text-sm">{{ u.name }}</div>
                        <div class="text-[11px] text-ash font-mono">{{ u.email }}</div>
                      </div>
                    </div>
                  </td>

                  <!-- Papel -->
                  <td class="px-6 py-4">
                    <span
                      [ngClass]="u.role === 'ADMIN' ? 'bg-signal-violet/20 text-lavender-mist border border-signal-violet/30' : 'bg-white/[0.03] text-steel border border-white/10'"
                      class="px-2.5 py-1 rounded-pills text-[10px] font-stamp-mono uppercase tracking-wider">
                      {{ u.role === 'ADMIN' ? 'Administrador' : 'Membro' }}
                    </span>
                  </td>

                  <!-- Quantidade de Itens -->
                  <td class="px-6 py-4 font-mono text-almost-white">
                    {{ u.itemsCount }} artigos
                  </td>

                  <!-- Valor Total -->
                  <td class="px-6 py-4 font-mono text-lavender-mist font-medium">
                    {{ formatCurrency(u.totalValue) }}
                  </td>

                  <!-- Data -->
                  <td class="px-6 py-4 font-mono text-ash text-[11px]">
                    {{ u.createdAt | date:'dd/MM/yyyy' }}
                  </td>

                  <!-- Ações -->
                  <td class="px-6 py-4 text-right">
                    <div class="flex items-center justify-end gap-2">
                      <!-- Alternar Papel -->
                      <button
                        (click)="toggleRole(u)"
                        [title]="u.role === 'ADMIN' ? 'Rebaixar para Membro' : 'Promover a Administrador'"
                        class="px-3 py-1.5 rounded-buttons bg-white/[0.04] hover:bg-white/[0.08] text-almost-white border border-white/10 text-[11px] font-whyte uppercase tracking-label transition-all">
                        {{ u.role === 'ADMIN' ? 'Tornar Membro' : 'Tornar Admin' }}
                      </button>

                      <!-- Excluir (desabilitado para a própria conta logada) -->
                      <button
                        *ngIf="u.id !== authService.getCurrentUser()?.id"
                        (click)="confirmDelete(u)"
                        title="Remover conta de usuário"
                        class="px-2.5 py-1.5 rounded-buttons bg-red-950/20 text-red-400 hover:bg-red-900/30 border border-red-500/20 text-[11px] transition-all">
                        Excluir
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- Modal de Confirmação de Exclusão de Usuário -->
      <div *ngIf="userToDelete" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
        <div class="w-full max-w-md bg-near-black rounded-cards hairline-border p-6 relative">
          <span class="font-stamp-mono text-xs uppercase tracking-stamp text-red-400 block mb-2">
            EXCLUSÃO DE CONTA
          </span>
          <h3 class="text-xl font-whyte font-medium text-almost-white mb-3">
            Excluir usuário "{{ userToDelete.name }}"?
          </h3>
          <p class="text-steel text-xs mb-6">
            Esta ação removerá a conta do usuário e todos os seus artigos cadastrados definitivamente do PostgreSQL. Deseja prosseguir?
          </p>

          <div class="flex items-center justify-end gap-3">
            <button
              (click)="userToDelete = null"
              class="px-4 py-2 rounded-buttons bg-near-black text-steel hover:text-almost-white border border-white/15 text-xs uppercase tracking-label transition-all">
              Cancelar
            </button>
            <button
              (click)="executeDelete()"
              class="px-4 py-2 rounded-buttons bg-red-600 text-white font-whyte text-xs uppercase tracking-label hover:bg-red-500 transition-all">
              Confirmar Exclusão
            </button>
          </div>
        </div>
      </div>

    </div>
  `
})
export class AdminComponent implements OnInit {
  private adminService = inject(AdminService);
  authService = inject(AuthService);

  stats: AdminStats | null = null;
  users: AdminUser[] = [];
  userToDelete: AdminUser | null = null;
  actionMessage = '';
  errorMessage = '';

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.adminService.getStats().subscribe({
      next: (data) => this.stats = data
    });

    this.adminService.getUsers().subscribe({
      next: (data) => this.users = data
    });
  }

  toggleRole(u: AdminUser): void {
    const newRole: Role = u.role === 'ADMIN' ? 'USER' : 'ADMIN';
    this.adminService.changeUserRole(u.id, newRole).subscribe({
      next: (updated) => {
        u.role = updated.role;
        this.actionMessage = `Papel de ${u.name} alterado para ${newRole === 'ADMIN' ? 'Administrador' : 'Membro'}.`;
        setTimeout(() => this.actionMessage = '', 4000);
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Falha ao alterar papel.';
        setTimeout(() => this.errorMessage = '', 4000);
      }
    });
  }

  confirmDelete(u: AdminUser): void {
    this.userToDelete = u;
  }

  executeDelete(): void {
    if (!this.userToDelete) return;

    this.adminService.deleteUser(this.userToDelete.id).subscribe({
      next: () => {
        this.actionMessage = `Usuário ${this.userToDelete?.name} removido com sucesso.`;
        this.userToDelete = null;
        this.loadData();
        setTimeout(() => this.actionMessage = '', 4000);
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Erro ao remover usuário.';
        this.userToDelete = null;
        setTimeout(() => this.errorMessage = '', 4000);
      }
    });
  }

  formatCurrency(val?: number): string {
    if (val === undefined || val === null) return 'R$ 0,00';
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);
  }
}
