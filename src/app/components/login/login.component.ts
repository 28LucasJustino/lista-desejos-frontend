import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="min-h-[calc(100vh-64px-89px)] flex items-center justify-center py-12 px-6">
      <div class="max-w-[1200px] w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

        <!-- Left Column: Editorial Display Typography -->
        <div class="lg:col-span-7 flex flex-col justify-center">
          <div class="inline-flex items-center gap-2 mb-6">
            <span class="w-2 h-2 rounded-full bg-signal-violet shadow-violet-glow"></span>
            <span class="font-stamp-mono text-xs uppercase tracking-stamp text-soft-white">
              A U T E N T I C A Ç Ã O
            </span>
          </div>

          <h1 class="text-5xl sm:text-6xl lg:text-7xl font-whyte font-normal leading-[1.05] tracking-tight mb-4">
            <span class="font-display-italic text-almost-white block text-6xl sm:text-7xl lg:text-8xl">Acesse</span>
            sua lista de desejos.
          </h1>

          <p class="text-steel text-lg font-light max-w-lg mb-8 leading-relaxed">
            Organize e acompanhe seus itens de desejo, lojas favoritas, prazos de entrega e prioridades com máxima elegância e privacidade.
          </p>

          <!-- Boarding pass flight route visual element -->
          <div class="p-5 rounded-cards hairline-border bg-white/[0.02] max-w-md hidden sm:block">
            <div class="flex items-center justify-between text-xs font-stamp-mono text-steel uppercase mb-3">
              <span>DESCOBERTA</span>
              <span class="text-signal-violet">────✈────</span>
              <span>CONQUISTA</span>
            </div>
            <div class="flex items-center justify-between text-xs text-ash">
              <span>SEGURANÇA: BCRYPT & JWT</span>
              <span class="text-emerald-400">STATUS: ATIVO</span>
            </div>
          </div>
        </div>

        <!-- Right Column: Login Card -->
        <div class="lg:col-span-5">
          <div class="rounded-cards hairline-border bg-near-black p-8 sm:p-10 relative overflow-hidden">
            <!-- Subtle violet beacon light in top corner -->
            <div class="absolute -top-16 -right-16 w-32 h-32 rounded-full bg-signal-violet/15 blur-2xl pointer-events-none"></div>

            <div class="flex items-center justify-between pb-6 mb-6 hairline-divider">
              <div>
                <span class="font-stamp-mono text-[10px] uppercase tracking-label text-steel block">CREDENCIAL</span>
                <h2 class="text-xl font-medium text-almost-white mt-1">Iniciar Sessão</h2>
              </div>
              <span class="text-xs font-stamp-mono px-2.5 py-1 rounded-pills bg-white/[0.04] text-lavender-mist border border-white/10">
                PRODUÇÃO
              </span>
            </div>

            <!-- Error Notification -->
            <div *ngIf="errorMessage" class="mb-6 p-4 rounded-buttons bg-red-950/40 border border-red-500/30 text-red-200 text-xs font-mono">
              [!] {{ errorMessage }}
            </div>

            <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="space-y-5">
              <div>
                <label class="block text-xs uppercase tracking-label font-whyte text-steel mb-2">
                  E-mail
                </label>
                <input
                  type="email"
                  formControlName="email"
                  placeholder="seu.email@exemplo.com.br"
                  class="w-full px-4 py-3 rounded-buttons bg-white/[0.03] border border-white/15 text-almost-white placeholder:text-graphite text-sm focus:outline-none focus:border-signal-violet focus:ring-1 focus:ring-signal-violet transition-all"
                  [ngClass]="{'border-red-500/50': isFieldInvalid('email')}"
                />
                <span *ngIf="isFieldInvalid('email')" class="text-[11px] text-red-400 mt-1 block">
                  Por favor, insira um e-mail válido.
                </span>
              </div>

              <div>
                <div class="flex items-center justify-between mb-2">
                  <label class="text-xs uppercase tracking-label font-whyte text-steel">
                    Senha
                  </label>
                </div>
                <input
                  type="password"
                  formControlName="password"
                  placeholder="••••••••••••"
                  class="w-full px-4 py-3 rounded-buttons bg-white/[0.03] border border-white/15 text-almost-white placeholder:text-graphite text-sm focus:outline-none focus:border-signal-violet focus:ring-1 focus:ring-signal-violet transition-all"
                  [ngClass]="{'border-red-500/50': isFieldInvalid('password')}"
                />
                <span *ngIf="isFieldInvalid('password')" class="text-[11px] text-red-400 mt-1 block">
                  A senha é obrigatória.
                </span>
              </div>

              <!-- Filled Action Button / Signal Violet -->
              <button
                type="submit"
                [disabled]="isLoading"
                class="w-full mt-2 py-3.5 px-6 rounded-buttons bg-signal-violet text-white font-whyte font-medium text-sm tracking-wide shadow-violet-glow hover:opacity-90 disabled:opacity-50 transition-all flex items-center justify-center gap-2">
                <span *ngIf="isLoading" class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                <span>{{ isLoading ? 'Autenticando...' : 'Acessar Catálogo →' }}</span>
              </button>

              <!-- Quick Demo Fill Buttons -->
              <div class="grid grid-cols-2 gap-2 pt-2">
                <button
                  type="button"
                  (click)="fillUser('lucas@wishlist.com.br', 'lucas123')"
                  class="py-2 px-3 rounded-pills bg-white/[0.03] hover:bg-white/[0.08] text-steel hover:text-almost-white text-[11px] font-mono tracking-wider transition-all border border-white/10 truncate">
                  👤 Usuário Comum
                </button>
                <button
                  type="button"
                  (click)="fillUser('admin@wishlist.com.br', 'admin123')"
                  class="py-2 px-3 rounded-pills bg-signal-violet/10 hover:bg-signal-violet/20 text-lavender-mist hover:text-white text-[11px] font-mono tracking-wider transition-all border border-signal-violet/30 truncate">
                  ⚡ Administrador
                </button>
              </div>
            </form>

            <div class="mt-8 pt-6 hairline-divider text-center text-xs text-steel">
              Ainda não tem cadastro?
              <a routerLink="/register" class="text-almost-white underline hover:text-lavender-mist ml-1 transition-colors">
                Criar uma nova conta
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  `
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  isLoading = false;
  errorMessage = '';

  loginForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]]
  });

  isFieldInvalid(fieldName: string): boolean {
    const field = this.loginForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  fillUser(email: string, pass: string): void {
    this.loginForm.patchValue({
      email,
      password: pass
    });
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.authService.login(this.loginForm.value).subscribe({
      next: () => {
        this.isLoading = false;
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Falha na autenticação. Verifique as suas credenciais.';
      }
    });
  }
}

