import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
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
              C A D A S T R O   D E   U S U Á R I O
            </span>
          </div>

          <h1 class="text-5xl sm:text-6xl lg:text-7xl font-whyte font-normal leading-[1.05] tracking-tight mb-4">
            <span class="font-display-italic text-almost-white block text-6xl sm:text-7xl lg:text-8xl">Crie</span>
            seu catálogo pessoal.
          </h1>

          <p class="text-steel text-lg font-light max-w-lg mb-8 leading-relaxed">
            Tenha controle total sobre as suas metas e desejos. Organize níveis de prioridade, links de lojas, prazos de frete e custos estimados.
          </p>

          <div class="grid grid-cols-3 gap-4 max-w-md">
            <div class="p-4 rounded-cards hairline-border bg-white/[0.02]">
              <span class="text-xs font-stamp-mono text-steel block">01</span>
              <span class="text-xs text-almost-white font-medium mt-1 block">Autenticação JWT</span>
            </div>
            <div class="p-4 rounded-cards hairline-border bg-white/[0.02]">
              <span class="text-xs font-stamp-mono text-signal-violet block">02</span>
              <span class="text-xs text-almost-white font-medium mt-1 block">Segurança BCrypt</span>
            </div>
            <div class="p-4 rounded-cards hairline-border bg-white/[0.02]">
              <span class="text-xs font-stamp-mono text-steel block">03</span>
              <span class="text-xs text-almost-white font-medium mt-1 block">Sincronização</span>
            </div>
          </div>
        </div>

        <!-- Right Column: Registration Card -->
        <div class="lg:col-span-5">
          <div class="rounded-cards hairline-border bg-near-black p-8 sm:p-10 relative overflow-hidden">
            <div class="absolute -top-16 -right-16 w-32 h-32 rounded-full bg-signal-violet/15 blur-2xl pointer-events-none"></div>

            <div class="flex items-center justify-between pb-6 mb-6 hairline-divider">
              <div>
                <span class="font-stamp-mono text-[10px] uppercase tracking-label text-steel block">NOVA CONTA</span>
                <h2 class="text-xl font-medium text-almost-white mt-1">Criar Perfil</h2>
              </div>
              <span class="text-xs font-stamp-mono px-2.5 py-1 rounded-pills bg-white/[0.04] text-lavender-mist border border-white/10">
                ACESSO LIVRE
              </span>
            </div>

            <!-- Error Notification -->
            <div *ngIf="errorMessage" class="mb-6 p-4 rounded-buttons bg-red-950/40 border border-red-500/30 text-red-200 text-xs font-mono">
              [!] {{ errorMessage }}
            </div>

            <form [formGroup]="registerForm" (ngSubmit)="onSubmit()" class="space-y-4">
              <div>
                <label class="block text-xs uppercase tracking-label font-whyte text-steel mb-1.5">
                  Nome Completo
                </label>
                <input
                  type="text"
                  formControlName="name"
                  placeholder="ex: Lucas Silva"
                  class="w-full px-4 py-3 rounded-buttons bg-white/[0.03] border border-white/15 text-almost-white placeholder:text-graphite text-sm focus:outline-none focus:border-signal-violet focus:ring-1 focus:ring-signal-violet transition-all"
                  [ngClass]="{'border-red-500/50': isFieldInvalid('name')}"
                />
                <span *ngIf="isFieldInvalid('name')" class="text-[11px] text-red-400 mt-1 block">
                  O nome deve conter pelo menos 2 caracteres.
                </span>
              </div>

              <div>
                <label class="block text-xs uppercase tracking-label font-whyte text-steel mb-1.5">
                  E-mail
                </label>
                <input
                  type="email"
                  formControlName="email"
                  placeholder="lucas@exemplo.com.br"
                  class="w-full px-4 py-3 rounded-buttons bg-white/[0.03] border border-white/15 text-almost-white placeholder:text-graphite text-sm focus:outline-none focus:border-signal-violet focus:ring-1 focus:ring-signal-violet transition-all"
                  [ngClass]="{'border-red-500/50': isFieldInvalid('email')}"
                />
                <span *ngIf="isFieldInvalid('email')" class="text-[11px] text-red-400 mt-1 block">
                  Por favor, insira um e-mail válido.
                </span>
              </div>

              <div>
                <label class="block text-xs uppercase tracking-label font-whyte text-steel mb-1.5">
                  Senha (mínimo 6 caracteres)
                </label>
                <input
                  type="password"
                  formControlName="password"
                  placeholder="••••••••••••"
                  class="w-full px-4 py-3 rounded-buttons bg-white/[0.03] border border-white/15 text-almost-white placeholder:text-graphite text-sm focus:outline-none focus:border-signal-violet focus:ring-1 focus:ring-signal-violet transition-all"
                  [ngClass]="{'border-red-500/50': isFieldInvalid('password')}"
                />
                <span *ngIf="isFieldInvalid('password')" class="text-[11px] text-red-400 mt-1 block">
                  A senha deve ter no mínimo 6 caracteres.
                </span>
              </div>

              <div>
                <label class="block text-xs uppercase tracking-label font-whyte text-steel mb-1.5">
                  Confirmar Senha
                </label>
                <input
                  type="password"
                  formControlName="confirmPassword"
                  placeholder="••••••••••••"
                  class="w-full px-4 py-3 rounded-buttons bg-white/[0.03] border border-white/15 text-almost-white placeholder:text-graphite text-sm focus:outline-none focus:border-signal-violet focus:ring-1 focus:ring-signal-violet transition-all"
                  [ngClass]="{'border-red-500/50': passwordMismatch}"
                />
                <span *ngIf="passwordMismatch" class="text-[11px] text-red-400 mt-1 block">
                  As senhas não coincidem.
                </span>
              </div>

              <!-- Submit button -->
              <button
                type="submit"
                [disabled]="isLoading"
                class="w-full mt-3 py-3.5 px-6 rounded-buttons bg-signal-violet text-white font-whyte font-medium text-sm tracking-wide shadow-violet-glow hover:opacity-90 disabled:opacity-50 transition-all flex items-center justify-center gap-2">
                <span *ngIf="isLoading" class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                <span>{{ isLoading ? 'Cadastrando Perfil...' : 'Criar Minha Conta →' }}</span>
              </button>
            </form>

            <div class="mt-8 pt-6 hairline-divider text-center text-xs text-steel">
              Já possui uma conta?
              <a routerLink="/login" class="text-almost-white underline hover:text-lavender-mist ml-1 transition-colors">
                Fazer login
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  `
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  isLoading = false;
  errorMessage = '';

  registerForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', [Validators.required]]
  });

  get passwordMismatch(): boolean {
    const pwd = this.registerForm.get('password')?.value;
    const confirm = this.registerForm.get('confirmPassword')?.value;
    const touched = this.registerForm.get('confirmPassword')?.touched;
    return !!(touched && pwd && confirm && pwd !== confirm);
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.registerForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  onSubmit(): void {
    if (this.registerForm.invalid || this.passwordMismatch) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    const { name, email, password } = this.registerForm.value;

    this.authService.register({ name, email, password }).subscribe({
      next: () => {
        this.isLoading = false;
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Erro ao criar conta. Tente novamente.';
      }
    });
  }
}

