import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { NgIf, AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NgIf, AsyncPipe],
  template: `
    <header class="sticky top-0 z-40 w-full frosted-nav transition-all duration-200">
      <div class="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
        <!-- Brand Wordmark -->
        <a routerLink="/dashboard" class="flex items-center gap-3 group">
          <div class="w-2.5 h-2.5 rounded-full bg-signal-violet shadow-violet-glow animate-pulse"></div>
          <div class="flex flex-col">
            <span class="font-whyte font-semibold text-almost-white text-sm tracking-[0.1em] uppercase group-hover:text-lavender-mist transition-colors">
              WISHLIST <span class="text-steel">//</span> TERMINAL
            </span>
          </div>
        </a>

        <!-- Center Nav items (Boarding-pass tracking) -->
        <nav class="hidden md:flex items-center gap-8" *ngIf="authService.currentUser$ | async as user">
          <a routerLink="/dashboard"
             routerLinkActive="text-almost-white border-b-signal-violet"
             class="text-xs uppercase font-whyte tracking-[0.07em] text-steel hover:text-almost-white transition-colors py-2 border-b-2 border-transparent">
            Vault Dashboard
          </a>
          <span class="text-xs uppercase font-whyte tracking-[0.07em] text-graphite cursor-default">
            STATUS: ENCRYPTED
          </span>
        </nav>

        <!-- Right Side: User session or Auth CTAs -->
        <div class="flex items-center gap-4">
          <ng-container *ngIf="authService.currentUser$ | async as user; else guestNav">
            <div class="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-pills bg-white/[0.04] border border-white/10 text-xs text-almost-white">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span class="font-mono text-steel">{{ user.email }}</span>
            </div>

            <button
              (click)="onLogout()"
              class="px-4 py-2 rounded-buttons bg-near-black text-almost-white border border-white/20 text-xs uppercase tracking-[0.07em] hover:border-white hover:bg-white/[0.05] transition-all">
              Sign Out
            </button>
          </ng-container>

          <ng-template #guestNav>
            <a routerLink="/login"
               class="px-4 py-2 text-xs uppercase tracking-[0.07em] text-steel hover:text-almost-white transition-colors">
              Log In
            </a>
            <a routerLink="/register"
               class="px-4 py-2 rounded-buttons bg-signal-violet text-white text-xs uppercase font-medium tracking-[0.07em] shadow-violet-glow hover:opacity-95 transition-all">
              Register
            </a>
          </ng-template>
        </div>
      </div>
    </header>
  `,
  styles: []
})
export class NavbarComponent {
  authService = inject(AuthService);
  private router = inject(Router);

  onLogout(): void {
    this.authService.logout();
  }
}
