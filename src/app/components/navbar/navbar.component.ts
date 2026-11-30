import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ProfileModalComponent } from '../profile-modal/profile-modal.component';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, ProfileModalComponent],
  template: `
    <header class="sticky top-0 z-40 w-full frosted-nav transition-all duration-200 border-b border-white/[0.06]">
      <div class="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
        <!-- Brand Wordmark -->
        <a routerLink="/dashboard" class="flex items-center gap-3 group">
          <div class="w-2.5 h-2.5 rounded-full bg-signal-violet shadow-violet-glow animate-pulse"></div>
          <div class="flex flex-col">
            <span class="font-whyte font-semibold text-almost-white text-sm tracking-[0.1em] uppercase group-hover:text-lavender-mist transition-colors">
              WISHLIST <span class="text-signal-violet font-light">•</span> PREMIUM
            </span>
          </div>
        </a>

        <!-- Center Nav items -->
        <nav class="hidden md:flex items-center gap-6" *ngIf="authService.currentUser$ | async as user">
          <a routerLink="/dashboard"
             routerLinkActive="text-almost-white border-b-signal-violet"
             class="text-xs uppercase font-whyte tracking-[0.08em] text-steel hover:text-almost-white transition-colors py-2 border-b-2 border-transparent">
            Meus Desejos
          </a>

          <a *ngIf="authService.isAdmin()"
             routerLink="/admin"
             routerLinkActive="text-almost-white border-b-signal-violet"
             class="flex items-center gap-1.5 text-xs uppercase font-whyte tracking-[0.08em] text-lavender-mist hover:text-almost-white transition-colors py-2 border-b-2 border-transparent">
            <span class="w-1.5 h-1.5 rounded-full bg-signal-violet"></span>
            Painel Admin
          </a>
        </nav>

        <!-- Right Side: User session or Auth CTAs -->
        <div class="flex items-center gap-3">
          <ng-container *ngIf="authService.currentUser$ | async as user; else guestNav">
            <!-- User Profile Pill Button -->
            <button
              (click)="showProfileModal = true"
              class="flex items-center gap-2 px-3 py-1.5 rounded-pills bg-white/[0.04] border border-white/10 text-xs text-almost-white hover:border-signal-violet/50 hover:bg-white/[0.08] transition-all group cursor-pointer"
              title="Ver meu perfil">
              <span class="w-2 h-2 rounded-full bg-signal-violet"></span>
              <span class="font-mono text-steel group-hover:text-almost-white transition-colors max-w-[150px] truncate">
                {{ user.name || user.email }}
              </span>
              <span *ngIf="authService.isAdmin()" class="px-1.5 py-0.5 rounded text-[9px] font-mono tracking-wider bg-signal-violet/20 text-lavender-mist border border-signal-violet/40">
                ADMIN
              </span>
            </button>

            <!-- Logout Button -->
            <button
              (click)="onLogout()"
              class="px-3.5 py-1.5 rounded-buttons bg-near-black text-steel border border-white/15 text-xs uppercase tracking-[0.07em] hover:text-almost-white hover:border-white/40 hover:bg-white/[0.05] transition-all">
              Sair
            </button>
          </ng-container>

          <ng-template #guestNav>
            <a routerLink="/login"
               class="px-4 py-2 text-xs uppercase tracking-[0.07em] text-steel hover:text-almost-white transition-colors">
              Entrar
            </a>
            <a routerLink="/register"
               class="px-4 py-2 rounded-buttons bg-signal-violet text-white text-xs uppercase font-medium tracking-[0.07em] shadow-violet-glow hover:opacity-95 transition-all">
              Cadastrar
            </a>
          </ng-template>
        </div>
      </div>
    </header>

    <!-- Profile Slide-Over Drawer Modal -->
    <app-profile-modal
      [isOpen]="showProfileModal"
      (closeModal)="showProfileModal = false">
    </app-profile-modal>
  `,
  styles: []
})
export class NavbarComponent {
  authService = inject(AuthService);
  private router = inject(Router);
  showProfileModal = false;

  onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
