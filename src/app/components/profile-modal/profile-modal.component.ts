import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { AuthService } from '../../services/auth.service';
import { UserProfile } from '../../models/auth.model';

@Component({
  selector: 'app-profile-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <!-- Backdrop com blur -->
    <div *ngIf="isOpen"
         class="fixed inset-0 z-50 flex items-center justify-center sm:justify-end p-0 sm:p-4 bg-black/80 backdrop-blur-sm animate-fade-in"
         (click)="onClose()">

      <!-- Drawer / Painel lateral elegante (30-40% da tela em desktop) -->
      <div
        class="w-full sm:max-w-md h-full sm:h-auto sm:max-h-[92vh] sm:rounded-cards hairline-border bg-near-black p-6 sm:p-8 flex flex-col justify-between overflow-y-auto relative shadow-2xl"
        (click)="$event.stopPropagation()">

        <div>
          <!-- Top Bar -->
          <div class="flex items-center justify-between pb-4 mb-6 hairline-divider">
            <div class="flex items-center gap-2">
              <span class="w-2 h-2 rounded-full bg-signal-violet shadow-violet-glow animate-pulse"></span>
              <span class="font-stamp-mono text-xs uppercase tracking-stamp text-soft-white">
                MEU PERFIL
              </span>
            </div>
            <button
              (click)="onClose()"
              class="w-8 h-8 rounded-buttons bg-white/[0.04] text-steel hover:text-almost-white border border-white/10 flex items-center justify-center text-sm hover:border-white transition-all">
              ✕
            </button>
          </div>

          <!-- Loading State -->
          <div *ngIf="isLoading" class="py-12 text-center">
            <div class="inline-block w-6 h-6 border-2 border-signal-violet border-t-transparent rounded-full animate-spin mb-2"></div>
            <p class="text-xs font-stamp-mono text-steel uppercase">Carregando dados...</p>
          </div>

          <!-- Profile Content -->
          <div *ngIf="!isLoading && profile" class="space-y-6">
            <!-- Header do Usuário -->
            <div class="flex items-center gap-4">
              <div class="w-14 h-14 rounded-full bg-signal-violet/20 border border-signal-violet/40 text-lavender-mist flex items-center justify-center text-xl font-bold font-whyte shadow-violet-glow shrink-0">
                {{ getInitials(profile.name) }}
              </div>
              <div class="overflow-hidden">
                <h3 class="text-lg font-whyte font-semibold text-almost-white truncate">
                  {{ profile.name }}
                </h3>
                <p class="text-xs text-steel truncate font-mono">{{ profile.email }}</p>
                <div class="mt-1.5 flex items-center gap-2">
                  <span
                    [ngClass]="profile.role === 'ADMIN' ? 'bg-signal-violet text-white shadow-violet-glow' : 'bg-white/[0.05] text-lavender-mist border border-white/10'"
                    class="px-2.5 py-0.5 rounded-pills text-[10px] font-stamp-mono uppercase tracking-wider">
                    {{ profile.role === 'ADMIN' ? 'Administrador' : 'Membro' }}
                  </span>
                  <span class="text-[10px] text-ash font-mono">
                    Desde {{ profile.createdAt | date:'MM/yyyy' }}
                  </span>
                </div>
              </div>
            </div>

            <!-- Cards de Métricas Pessoais -->
            <div class="grid grid-cols-2 gap-3 pt-2">
              <div class="p-3.5 rounded-cards hairline-border bg-white/[0.02]">
                <span class="text-[10px] font-stamp-mono text-steel uppercase block">Desejos Totais</span>
                <span class="text-xl font-whyte font-semibold text-almost-white mt-1 block">
                  {{ profile.totalItems }}
                </span>
              </div>

              <div class="p-3.5 rounded-cards hairline-border bg-white/[0.02]">
                <span class="text-[10px] font-stamp-mono text-steel uppercase block">Valor Total</span>
                <span class="text-xl font-whyte font-semibold text-lavender-mist mt-1 block">
                  {{ formatCurrency(profile.totalEstimatedValue) }}
                </span>
              </div>

              <div class="p-3.5 rounded-cards hairline-border bg-white/[0.02]">
                <span class="text-[10px] font-stamp-mono text-steel uppercase block">Adquiridos</span>
                <span class="text-lg font-whyte font-semibold text-emerald-400 mt-1 block">
                  {{ profile.purchasedItems }}
                </span>
              </div>

              <div class="p-3.5 rounded-cards hairline-border bg-white/[0.02]">
                <span class="text-[10px] font-stamp-mono text-steel uppercase block">Em Espera</span>
                <span class="text-lg font-whyte font-semibold text-amber-400 mt-1 block">
                  {{ profile.pendingItems }}
                </span>
              </div>
            </div>

            <!-- Formulário de Atualização -->
            <div class="pt-4 hairline-divider">
              <h4 class="text-xs uppercase tracking-label font-whyte text-almost-white font-medium mb-3">
                Editar Informações da Conta
              </h4>

              <div *ngIf="successMessage" class="mb-4 p-3 rounded-buttons bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs font-mono">
                ✓ {{ successMessage }}
              </div>
              <div *ngIf="errorMessage" class="mb-4 p-3 rounded-buttons bg-red-950/40 border border-red-500/30 text-red-300 text-xs font-mono">
                ! {{ errorMessage }}
              </div>

              <form [formGroup]="profileForm" (ngSubmit)="onSave()" class="space-y-3.5">
                <div>
                  <label class="block text-[11px] uppercase tracking-label text-steel mb-1 font-whyte">
                    Nome Completo
                  </label>
                  <input
                    type="text"
                    formControlName="name"
                    class="w-full px-3.5 py-2 rounded-buttons bg-white/[0.03] border border-white/15 text-almost-white text-xs focus:outline-none focus:border-signal-violet focus:ring-1 focus:ring-signal-violet transition-all"
                  />
                </div>

                <div>
                  <label class="block text-[11px] uppercase tracking-label text-steel mb-1 font-whyte">
                    Senha Atual (para alterar senha)
                  </label>
                  <input
                    type="password"
                    formControlName="currentPassword"
                    placeholder="••••••••"
                    class="w-full px-3.5 py-2 rounded-buttons bg-white/[0.03] border border-white/15 text-almost-white text-xs focus:outline-none focus:border-signal-violet focus:ring-1 focus:ring-signal-violet transition-all"
                  />
                </div>

                <div>
                  <label class="block text-[11px] uppercase tracking-label text-steel mb-1 font-whyte">
                    Nova Senha
                  </label>
                  <input
                    type="password"
                    formControlName="newPassword"
                    placeholder="Mínimo 6 caracteres"
                    class="w-full px-3.5 py-2 rounded-buttons bg-white/[0.03] border border-white/15 text-almost-white text-xs focus:outline-none focus:border-signal-violet focus:ring-1 focus:ring-signal-violet transition-all"
                  />
                </div>

                <button
                  type="submit"
                  [disabled]="isSaving"
                  class="w-full py-2.5 px-4 rounded-buttons bg-signal-violet text-white text-xs font-whyte font-medium uppercase tracking-label shadow-violet-glow hover:opacity-90 disabled:opacity-50 transition-all flex items-center justify-center gap-2 mt-2">
                  <span *ngIf="isSaving" class="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  <span>{{ isSaving ? 'Salvando...' : 'Atualizar Dados' }}</span>
                </button>
              </form>
            </div>
          </div>
        </div>

        <!-- Rodapé do Modal -->
        <div class="pt-6 hairline-divider flex items-center justify-between gap-3 mt-6">
          <button
            type="button"
            (click)="onLogout()"
            class="px-4 py-2 rounded-buttons bg-red-950/30 text-red-400 hover:bg-red-900/40 border border-red-500/20 text-xs font-whyte uppercase tracking-label transition-all">
            Sair da Conta
          </button>
          <button
            type="button"
            (click)="onClose()"
            class="px-4 py-2 rounded-buttons bg-white/[0.03] text-steel hover:text-almost-white border border-white/15 text-xs font-whyte uppercase tracking-label transition-all">
            Fechar
          </button>
        </div>

      </div>
    </div>
  `
})
export class ProfileModalComponent implements OnInit, OnChanges {
  private userService = inject(UserService);
  private authService = inject(AuthService);
  private fb = inject(FormBuilder);

  @Input() isOpen = false;
  @Output() closeModal = new EventEmitter<void>();

  profile: UserProfile | null = null;
  isLoading = true;
  isSaving = false;
  successMessage = '';
  errorMessage = '';

  profileForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    currentPassword: [''],
    newPassword: ['', [Validators.minLength(6)]]
  });

  ngOnInit(): void {
    if (this.isOpen) {
      this.loadProfile();
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['isOpen']?.currentValue === true) {
      this.loadProfile();
      this.successMessage = '';
      this.errorMessage = '';
    }
  }

  loadProfile(): void {
    this.isLoading = true;
    this.userService.getProfile().subscribe({
      next: (data) => {
        this.profile = data;
        this.profileForm.patchValue({ name: data.name, currentPassword: '', newPassword: '' });
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  getInitials(name: string): string {
    if (!name) return 'U';
    const parts = name.trim().split(' ');
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  formatCurrency(value?: number): string {
    if (value === undefined || value === null) return 'R$ 0,00';
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  }

  onSave(): void {
    if (this.profileForm.invalid) return;

    this.isSaving = true;
    this.successMessage = '';
    this.errorMessage = '';

    const val = this.profileForm.value;
    const req: any = { name: val.name.trim() };
    if (val.newPassword && val.newPassword.trim()) {
      req.newPassword = val.newPassword.trim();
      req.currentPassword = val.currentPassword || '';
    }

    this.userService.updateProfile(req).subscribe({
      next: (updated) => {
        this.profile = updated;
        this.authService.updateLocalUserName(updated.name);
        this.isSaving = false;
        this.successMessage = 'Dados atualizados com sucesso!';
        this.profileForm.patchValue({ currentPassword: '', newPassword: '' });
      },
      error: (err) => {
        this.isSaving = false;
        this.errorMessage = err.error?.message || 'Erro ao atualizar dados.';
      }
    });
  }

  onLogout(): void {
    this.onClose();
    this.authService.logout();
  }

  onClose(): void {
    this.closeModal.emit();
  }
}
