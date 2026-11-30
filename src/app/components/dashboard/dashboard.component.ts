import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';
import { WishItemService } from '../../services/wish-item.service';
import { AuthService } from '../../services/auth.service';
import { ItemFilters, ItemStatus, PageResponse, Priority, WishItem, WishItemRequest } from '../../models/wish-item.model';
import { ItemModalComponent } from '../item-modal/item-modal.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, ItemModalComponent],
  template: `
    <div class="max-w-[1200px] mx-auto px-6 py-10 space-y-16">

      <!-- ================= HERO BOARDING PASS ================= -->
      <section class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-2">
        <!-- Left: Hero Headline & GrandSlang Italic -->
        <div class="lg:col-span-7 flex flex-col justify-between py-2">
          <div>
            <div class="inline-flex items-center gap-2 mb-4">
              <span class="w-2.5 h-2.5 rounded-full bg-signal-violet shadow-violet-glow animate-pulse"></span>
              <span class="font-stamp-mono text-xs uppercase tracking-stamp text-soft-white">
                M A N I F E S T O   D E   D E S E J O S
              </span>
            </div>

            <h1 class="text-4xl sm:text-6xl lg:text-7xl font-whyte font-normal leading-[1.05] tracking-tight mb-4">
              <span class="font-display-italic text-almost-white block text-5xl sm:text-7xl lg:text-8xl">Sua coleção</span>
              de desejos exclusiva.
            </h1>

            <p class="text-steel text-base sm:text-lg font-light max-w-xl leading-relaxed mb-6">
              Organize seus objetivos de compra, tecnologia, setup pessoal e itens de desejo com catálogo preciso, lojas e prazos de entrega.
            </p>
          </div>

          <!-- Bottom Action Buttons in Hero -->
          <div class="flex flex-wrap items-center gap-4 pt-4">
            <button
              (click)="openCreateModal()"
              class="px-6 py-3.5 rounded-buttons bg-signal-violet text-white font-whyte font-medium text-xs uppercase tracking-label shadow-violet-glow hover:opacity-95 transition-all flex items-center gap-2">
              <span class="text-base leading-none">+</span>
              <span>Adicionar Desejo</span>
            </button>

            <button
              (click)="scrollToItems()"
              class="px-6 py-3.5 rounded-buttons bg-near-black text-almost-white hairline-border hover:bg-white/[0.04] text-xs uppercase tracking-label font-whyte transition-all">
              Explorar Catálogo ({{ totalElements }}) ↓
            </button>
          </div>
        </div>

        <!-- Right: Boarding Pass Translucent Glass Card -->
        <div class="lg:col-span-5">
          <div class="h-full rounded-cards hairline-border bg-white/[0.03] p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
            <!-- Background glow -->
            <div class="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-signal-violet/10 blur-3xl pointer-events-none"></div>

            <div>
              <!-- Pass Top Bar -->
              <div class="flex items-center justify-between pb-4 mb-4 hairline-divider">
                <div class="flex items-center gap-2">
                  <span class="font-stamp-mono text-xs text-signal-violet font-semibold">PASSE:</span>
                  <span class="text-xs uppercase font-stamp-mono tracking-widest text-almost-white">WL-PASS // VIP</span>
                </div>
                <span class="text-[10px] font-stamp-mono text-lavender-mist px-2.5 py-0.5 rounded-pills bg-signal-violet/10 border border-signal-violet/30">
                  CATÁLOGO ATIVO
                </span>
              </div>

              <!-- Origin -> Destination Route -->
              <div class="my-6">
                <div class="flex items-center justify-between text-xs font-stamp-mono text-steel uppercase mb-1">
                  <span>DESEJADO</span>
                  <span class="text-signal-violet tracking-widest">━━━━ ✈ ━━━━</span>
                  <span>ADQUIRIDO</span>
                </div>
                <div class="flex items-center justify-between text-xl font-whyte font-semibold text-almost-white">
                  <span>DESCOBERTA</span>
                  <span class="text-xs text-ash font-mono font-normal">PLANEJAMENTO</span>
                  <span>CONQUISTA</span>
                </div>
              </div>

              <!-- Barcode Graphic Simulation -->
              <div class="my-6 py-2 px-3 bg-black/40 rounded-smallcontrols hairline-border flex items-center justify-between">
                <div class="font-mono text-xs tracking-tighter text-white/50 select-none overflow-hidden">
                  ||||| | |||| || |||||| | ||||| ||| |||| | |||||| ||||| || |||
                </div>
                <span class="font-stamp-mono text-[10px] text-steel">WISHLIST // BR</span>
              </div>
            </div>

            <!-- Boarding pass quick stats -->
            <div class="grid grid-cols-2 gap-3 pt-4 hairline-divider">
              <div>
                <span class="text-[10px] uppercase font-stamp-mono text-steel block">VALOR ESTIMADO</span>
                <span class="text-lg font-whyte font-medium text-almost-white">
                  {{ formatCurrency(totalEstimatedCost) }}
                </span>
              </div>
              <div>
                <span class="text-[10px] uppercase font-stamp-mono text-steel block">CONQUISTADOS</span>
                <span class="text-lg font-whyte font-medium text-lavender-mist">
                  {{ purchasedCount }} / {{ totalElements }}
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      <!-- ================= ROUTE / METRICS ROW ================= -->
      <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
        <!-- 01: Total Items -->
        <div class="rounded-cards hairline-border bg-near-black p-6 flex flex-col justify-between group hover:border-white/30 transition-all">
          <div class="flex items-center justify-between mb-4">
            <span class="font-stamp-mono text-xs text-steel">01 // TOTAL</span>
            <span class="text-xs font-mono text-steel">ITENS</span>
          </div>
          <div>
            <div class="text-4xl font-whyte font-medium text-almost-white">{{ totalElements }}</div>
            <div class="text-xs text-steel mt-1 uppercase tracking-label">Total de Desejos</div>
          </div>
        </div>

        <!-- 02: High Priority Beacon -->
        <div class="rounded-cards hairline-border bg-near-black p-6 flex flex-col justify-between group hover:border-white/30 transition-all">
          <div class="flex items-center justify-between mb-4">
            <span class="font-stamp-mono text-xs text-signal-violet">02 // DESTAQUES</span>
            <span class="w-2 h-2 rounded-full bg-signal-violet shadow-violet-glow animate-ping"></span>
          </div>
          <div>
            <div class="text-4xl font-whyte font-medium text-almost-white">{{ highPriorityCount }}</div>
            <div class="text-xs text-steel mt-1 uppercase tracking-label">Alta Prioridade</div>
          </div>
        </div>

        <!-- 03: Pending Desires -->
        <div class="rounded-cards hairline-border bg-near-black p-6 flex flex-col justify-between group hover:border-white/30 transition-all">
          <div class="flex items-center justify-between mb-4">
            <span class="font-stamp-mono text-xs text-steel">03 // PLANEJADOS</span>
            <span class="text-xs font-mono text-amber-400">PENDENTE</span>
          </div>
          <div>
            <div class="text-4xl font-whyte font-medium text-almost-white">{{ pendingCount }}</div>
            <div class="text-xs text-steel mt-1 uppercase tracking-label">Aguardando Compra</div>
          </div>
        </div>

        <!-- 04: Violet Bloom Card -->
        <div class="rounded-cards bg-signal-violet p-6 flex flex-col justify-between text-white shadow-violet-glow relative overflow-hidden group">
          <div class="flex items-center justify-between mb-4">
            <span class="font-stamp-mono text-xs tracking-widest text-white/90">04 // ADQUIRIDOS</span>
            <span class="text-xs font-mono bg-white/20 px-2 py-0.5 rounded-pills">META</span>
          </div>
          <div>
            <div class="text-4xl font-whyte font-semibold text-white">{{ purchasedCount }}</div>
            <div class="text-xs text-white/90 mt-1 uppercase tracking-label">Conquistados com Sucesso</div>
          </div>
        </div>
      </section>

      <!-- ================= STAMPED SECTION HEADING ================= -->
      <section id="items-section" class="pt-8">
        <div class="section-stamp text-2xl sm:text-4xl lg:text-5xl mb-8 select-none overflow-hidden">
          M E U S   D E S E J O S
        </div>

        <!-- ================= CONTROLS & FILTER BAR ================= -->
        <div class="p-6 rounded-cards hairline-border bg-white/[0.02] space-y-6">
          <!-- Search input & Primary CTA -->
          <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 justify-between">
            <!-- Search Input -->
            <div class="relative flex-1 max-w-lg">
              <span class="absolute left-4 top-1/2 -translate-y-1/2 text-steel font-mono text-sm">⌕</span>
              <input
                type="text"
                [(ngModel)]="searchQuery"
                (ngModelChange)="onSearchChange($event)"
                placeholder="Buscar por título, loja ou descrição..."
                class="w-full pl-10 pr-10 py-3 rounded-buttons bg-near-black border border-white/15 text-almost-white placeholder:text-graphite text-sm focus:outline-none focus:border-signal-violet focus:ring-1 focus:ring-signal-violet transition-all"
              />
              <button
                *ngIf="searchQuery"
                (click)="clearSearch()"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-steel hover:text-white text-xs p-1">
                ✕
              </button>
            </div>

            <!-- Add Item Button -->
            <button
              (click)="openCreateModal()"
              class="px-5 py-3 rounded-buttons bg-signal-violet text-white font-whyte font-medium text-xs uppercase tracking-label shadow-violet-glow hover:opacity-95 transition-all flex items-center justify-center gap-2 shrink-0">
              <span>+ Adicionar Desejo</span>
            </button>
          </div>

          <!-- Category Pills Row -->
          <div class="pt-4 hairline-divider flex items-center gap-2 overflow-x-auto pb-1">
            <span class="text-xs font-stamp-mono text-steel uppercase mr-2 tracking-label shrink-0">Categoria:</span>

            <button
              *ngFor="let cat of availableCategories"
              (click)="setCategoryFilter(cat.value)"
              [ngClass]="selectedCategory === cat.value ? 'bg-signal-violet text-white font-semibold shadow-violet-glow' : 'bg-white/[0.03] text-steel hover:text-almost-white border border-white/10'"
              class="px-3.5 py-1.5 rounded-pills text-xs uppercase tracking-label transition-all shrink-0">
              {{ cat.label }}
            </button>
          </div>

          <!-- Combined Filters (Priority & Status) -->
          <div class="pt-4 hairline-divider flex flex-wrap items-center justify-between gap-6">
            <!-- Priority Filter Pills -->
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-xs font-stamp-mono text-steel uppercase mr-2 tracking-label">Prioridade:</span>

              <button
                (click)="setPriorityFilter('')"
                [ngClass]="selectedPriority === '' ? 'bg-almost-white text-near-black font-semibold' : 'bg-white/[0.03] text-steel hover:text-almost-white border border-white/10'"
                class="px-3.5 py-1.5 rounded-pills text-xs uppercase tracking-label transition-all">
                Todas
              </button>

              <button
                (click)="setPriorityFilter('HIGH')"
                [ngClass]="selectedPriority === 'HIGH' ? 'bg-signal-violet text-white font-semibold shadow-violet-glow' : 'bg-white/[0.03] text-steel hover:text-almost-white border border-white/10'"
                class="px-3.5 py-1.5 rounded-pills text-xs uppercase tracking-label transition-all flex items-center gap-1.5">
                <span class="w-1.5 h-1.5 rounded-full bg-signal-violet" [ngClass]="selectedPriority === 'HIGH' ? 'bg-white' : ''"></span>
                Alta
              </button>

              <button
                (click)="setPriorityFilter('MEDIUM')"
                [ngClass]="selectedPriority === 'MEDIUM' ? 'bg-almost-white text-near-black font-semibold' : 'bg-white/[0.03] text-steel hover:text-almost-white border border-white/10'"
                class="px-3.5 py-1.5 rounded-pills text-xs uppercase tracking-label transition-all">
                Média
              </button>

              <button
                (click)="setPriorityFilter('LOW')"
                [ngClass]="selectedPriority === 'LOW' ? 'bg-almost-white text-near-black font-semibold' : 'bg-white/[0.03] text-steel hover:text-almost-white border border-white/10'"
                class="px-3.5 py-1.5 rounded-pills text-xs uppercase tracking-label transition-all">
                Baixa
              </button>
            </div>

            <!-- Status Filter Pills -->
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-xs font-stamp-mono text-steel uppercase mr-2 tracking-label">Status:</span>

              <button
                (click)="setStatusFilter('')"
                [ngClass]="selectedStatus === '' ? 'bg-almost-white text-near-black font-semibold' : 'bg-white/[0.03] text-steel hover:text-almost-white border border-white/10'"
                class="px-3.5 py-1.5 rounded-pills text-xs uppercase tracking-label transition-all">
                Todos
              </button>

              <button
                (click)="setStatusFilter('PENDING')"
                [ngClass]="selectedStatus === 'PENDING' ? 'bg-amber-400 text-black font-semibold' : 'bg-white/[0.03] text-steel hover:text-almost-white border border-white/10'"
                class="px-3.5 py-1.5 rounded-pills text-xs uppercase tracking-label transition-all">
                Pendente
              </button>

              <button
                (click)="setStatusFilter('RESERVED')"
                [ngClass]="selectedStatus === 'RESERVED' ? 'bg-indigo-400 text-black font-semibold' : 'bg-white/[0.03] text-steel hover:text-almost-white border border-white/10'"
                class="px-3.5 py-1.5 rounded-pills text-xs uppercase tracking-label transition-all">
                Reservado
              </button>

              <button
                (click)="setStatusFilter('PURCHASED')"
                [ngClass]="selectedStatus === 'PURCHASED' ? 'bg-emerald-400 text-black font-semibold' : 'bg-white/[0.03] text-steel hover:text-almost-white border border-white/10'"
                class="px-3.5 py-1.5 rounded-pills text-xs uppercase tracking-label transition-all">
                Comprado
              </button>
            </div>
          </div>
        </div>

        <!-- ================= ITEM CARDS GRID ================= -->
        <div class="mt-8">
          <!-- Loading State -->
          <div *ngIf="isLoading" class="py-24 text-center">
            <div class="inline-block w-8 h-8 border-2 border-signal-violet border-t-transparent rounded-full animate-spin mb-4"></div>
            <div class="font-stamp-mono text-xs uppercase tracking-stamp text-steel">Carregando catálogo...</div>
          </div>

          <!-- Empty State -->
          <div *ngIf="!isLoading && displayedItems.length === 0" class="rounded-cards hairline-border bg-white/[0.01] p-16 text-center">
            <div class="w-12 h-12 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center mx-auto mb-4 text-signal-violet">
              ✧
            </div>
            <h3 class="text-xl font-whyte font-medium text-almost-white mb-2">Nenhum item encontrado</h3>
            <p class="text-steel text-sm max-w-md mx-auto mb-6">
              {{ searchQuery || selectedPriority || selectedStatus || selectedCategory ? 'Nenhum item corresponde aos filtros selecionados. Tente ajustar os parâmetros de busca.' : 'A sua lista de desejos está vazia. Adicione o seu primeiro item para iniciar o catálogo.' }}
            </p>
            <button
              (click)="openCreateModal()"
              class="px-6 py-3 rounded-buttons bg-signal-violet text-white text-xs uppercase tracking-label shadow-violet-glow hover:opacity-90 transition-all inline-flex items-center gap-2">
              <span>+ Adicionar Primeiro Desejo</span>
            </button>
          </div>

          <!-- Grid of Wish Items (19.2px radius, hairline border, shadowless elevation) -->
          <div *ngIf="!isLoading && displayedItems.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div
              *ngFor="let item of displayedItems"
              class="rounded-cards hairline-border bg-near-black p-6 flex flex-col justify-between group hover:border-white/30 transition-all relative overflow-hidden">

              <!-- Top Row: Priority & Status Badges -->
              <div>
                <div class="flex items-center justify-between mb-4">
                  <!-- Priority Badge with Signal Violet beacon -->
                  <div class="flex items-center gap-2">
                    <span
                      class="w-2 h-2 rounded-full"
                      [ngClass]="{
                        'bg-signal-violet shadow-violet-glow': item.priority === 'HIGH',
                        'bg-lavender-mist': item.priority === 'MEDIUM',
                        'bg-steel': item.priority === 'LOW'
                      }"></span>
                    <span class="font-stamp-mono text-[10px] uppercase tracking-wider"
                          [ngClass]="{
                            'text-lavender-mist font-semibold': item.priority === 'HIGH',
                            'text-steel': item.priority !== 'HIGH'
                          }">
                      {{ getPriorityLabel(item.priority) }}
                    </span>
                  </div>

                  <!-- Status Pill (Clickable quick toggle) -->
                  <button
                    (click)="cycleStatus(item)"
                    title="Clique para avançar o status"
                    [ngClass]="{
                      'bg-amber-950/40 text-amber-300 border-amber-500/30': item.status === 'PENDING',
                      'bg-indigo-950/40 text-indigo-300 border-indigo-500/30': item.status === 'RESERVED',
                      'bg-emerald-950/40 text-emerald-300 border-emerald-500/30': item.status === 'PURCHASED'
                    }"
                    class="px-2.5 py-1 rounded-pills text-[10px] font-stamp-mono border uppercase tracking-wider hover:opacity-80 transition-all flex items-center gap-1 cursor-pointer">
                    <span>{{ getStatusLabel(item.status) }}</span>
                    <span class="text-[9px] opacity-60">↻</span>
                  </button>
                </div>

                <!-- Image preview -->
                <div *ngIf="item.imageUrl" class="mb-4 rounded-buttons overflow-hidden hairline-border bg-black/40 h-44 relative">
                  <img
                    [src]="item.imageUrl"
                    [alt]="item.title"
                    class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    (error)="$any($event.target).style.display = 'none'"
                  />
                  <!-- Category tag badge overlaid on top right of image -->
                  <span *ngIf="item.category" class="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-pills text-[10px] font-whyte uppercase tracking-wider bg-black/75 backdrop-blur-sm border border-white/15 text-almost-white">
                    {{ item.category }}
                  </span>
                </div>

                <!-- Fallback category tag if no image -->
                <div *ngIf="!item.imageUrl && item.category" class="mb-2">
                  <span class="inline-block px-2.5 py-0.5 rounded-pills text-[10px] font-whyte uppercase tracking-wider bg-white/[0.04] border border-white/10 text-steel">
                    {{ item.category }}
                  </span>
                </div>

                <!-- Title & Description -->
                <h3 class="text-lg font-whyte font-medium text-almost-white group-hover:text-lavender-mist transition-colors line-clamp-1 mb-2">
                  {{ item.title }}
                </h3>

                <p *ngIf="item.description" class="text-steel text-xs font-light line-clamp-2 mb-3 leading-relaxed">
                  {{ item.description }}
                </p>

                <!-- Store & Shipping metadata info -->
                <div class="flex flex-wrap items-center gap-2 mb-4 text-[11px] text-steel">
                  <span *ngIf="item.store" class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/[0.03] border border-white/10 text-almost-white/90">
                    <span class="text-signal-violet text-xs">🛍</span> {{ item.store }}
                  </span>
                  <span *ngIf="item.shippingInfo" class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-950/30 border border-emerald-500/20 text-emerald-400">
                    <span class="text-xs">⚡</span> {{ item.shippingInfo }}
                  </span>
                </div>
              </div>

              <!-- Bottom Row: Price & Actions -->
              <div class="pt-4 hairline-divider mt-2">
                <div class="flex items-center justify-between mb-4">
                  <div>
                    <span class="text-[10px] font-stamp-mono text-steel uppercase block">VALOR ESTIMADO</span>
                    <span class="text-base font-whyte font-semibold text-almost-white">
                      {{ item.estimatedPrice ? formatCurrency(item.estimatedPrice) : 'Sob Consulta' }}
                    </span>
                  </div>

                  <!-- External Store Link -->
                  <a
                    *ngIf="item.url"
                    [href]="item.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="px-3 py-1.5 rounded-buttons bg-white/[0.04] text-almost-white hover:bg-white/[0.1] border border-white/10 text-xs font-whyte flex items-center gap-1.5 transition-all">
                    <span>Acessar Loja</span>
                    <span class="text-[10px]">↗</span>
                  </a>
                </div>

                <!-- Action Controls: Edit & Delete -->
                <div class="flex items-center justify-between text-xs text-steel pt-2">
                  <span class="font-mono text-[10px] text-ash">
                    {{ item.updatedAt | date:'dd/MM/yyyy' }}
                  </span>

                  <div class="flex items-center gap-2">
                    <button
                      (click)="openEditModal(item)"
                      class="px-2.5 py-1 rounded-buttons bg-transparent text-steel hover:text-almost-white border border-transparent hover:border-white/20 text-xs font-whyte transition-all">
                      Editar
                    </button>
                    <button
                      (click)="confirmDelete(item)"
                      class="px-2.5 py-1 rounded-buttons bg-transparent text-red-400 hover:text-red-300 border border-transparent hover:border-red-500/20 text-xs font-whyte transition-all">
                      Excluir
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      <!-- ================= DELETE CONFIRMATION MODAL ================= -->
      <div *ngIf="itemToDelete" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
        <div class="w-full max-w-md bg-near-black rounded-cards hairline-border p-6 relative">
          <span class="font-stamp-mono text-xs uppercase tracking-stamp text-red-400 block mb-2">
            E X C L U S Ã O   D E F I N I T I V A
          </span>
          <h3 class="text-xl font-whyte font-medium text-almost-white mb-3">
            Excluir "{{ itemToDelete.title }}"?
          </h3>
          <p class="text-steel text-xs mb-6">
            Esta ação removerá o artigo definitivamente da sua lista de desejos. Deseja prosseguir?
          </p>

          <div class="flex items-center justify-end gap-3">
            <button
              (click)="itemToDelete = null"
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

      <!-- ================= CREATE / EDIT MODAL ================= -->
      <app-item-modal
        *ngIf="isModalOpen"
        [itemToEdit]="selectedItemForEdit"
        (save)="handleSaveItem($event)"
        (close)="closeModal()">
      </app-item-modal>

    </div>
  `
})
export class DashboardComponent implements OnInit {
  private wishItemService = inject(WishItemService);
  authService = inject(AuthService);

  items: WishItem[] = [];
  totalElements = 0;
  isLoading = false;

  // Search & Filter state
  searchQuery = '';
  selectedPriority: Priority | '' = '';
  selectedStatus: ItemStatus | '' = '';
  selectedCategory: string = '';

  availableCategories = [
    { label: 'Todas', value: '' },
    { label: 'Tecnologia', value: 'Tecnologia' },
    { label: 'Setup', value: 'Setup' },
    { label: 'Casa & Café', value: 'Casa & Café' },
    { label: 'Vestuário', value: 'Vestuário' },
    { label: 'Livros', value: 'Livros' }
  ];

  private searchSubject = new Subject<string>();

  // Metrics
  totalEstimatedCost = 0;
  highPriorityCount = 0;
  pendingCount = 0;
  purchasedCount = 0;

  // Modal state
  isModalOpen = false;
  selectedItemForEdit: WishItem | null = null;
  itemToDelete: WishItem | null = null;

  ngOnInit(): void {
    this.setupSearchDebounce();
    this.loadItems();
  }

  get displayedItems(): WishItem[] {
    if (!this.selectedCategory) return this.items;
    return this.items.filter(it => it.category?.toLowerCase() === this.selectedCategory.toLowerCase());
  }

  private setupSearchDebounce(): void {
    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(() => {
      this.loadItems();
    });
  }

  onSearchChange(query: string): void {
    this.searchSubject.next(query);
  }

  clearSearch(): void {
    this.searchQuery = '';
    this.loadItems();
  }

  setCategoryFilter(cat: string): void {
    this.selectedCategory = cat;
  }

  setPriorityFilter(priority: Priority | ''): void {
    this.selectedPriority = priority;
    this.loadItems();
  }

  setStatusFilter(status: ItemStatus | ''): void {
    this.selectedStatus = status;
    this.loadItems();
  }

  loadItems(): void {
    this.isLoading = true;
    const filters: ItemFilters = {
      search: this.searchQuery,
      priority: this.selectedPriority,
      status: this.selectedStatus,
      page: 0,
      size: 100,
      sort: 'createdAt,desc'
    };

    this.wishItemService.getItems(filters).subscribe({
      next: (response: PageResponse<WishItem>) => {
        this.items = response.content;
        this.totalElements = response.totalElements;
        this.calculateMetrics(this.items);
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  private calculateMetrics(items: WishItem[]): void {
    this.totalEstimatedCost = items.reduce((acc, it) => acc + (it.estimatedPrice ? Number(it.estimatedPrice) : 0), 0);
    this.highPriorityCount = items.filter(it => it.priority === 'HIGH').length;
    this.pendingCount = items.filter(it => it.status === 'PENDING').length;
    this.purchasedCount = items.filter(it => it.status === 'PURCHASED').length;
  }

  openCreateModal(): void {
    this.selectedItemForEdit = null;
    this.isModalOpen = true;
  }

  openEditModal(item: WishItem): void {
    this.selectedItemForEdit = item;
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.selectedItemForEdit = null;
  }

  handleSaveItem(request: WishItemRequest): void {
    if (this.selectedItemForEdit) {
      this.wishItemService.updateItem(this.selectedItemForEdit.id, request).subscribe({
        next: () => {
          this.closeModal();
          this.loadItems();
        }
      });
    } else {
      this.wishItemService.createItem(request).subscribe({
        next: () => {
          this.closeModal();
          this.loadItems();
        }
      });
    }
  }

  confirmDelete(item: WishItem): void {
    this.itemToDelete = item;
  }

  executeDelete(): void {
    if (!this.itemToDelete) return;
    this.wishItemService.deleteItem(this.itemToDelete.id).subscribe({
      next: () => {
        this.itemToDelete = null;
        this.loadItems();
      }
    });
  }

  cycleStatus(item: WishItem): void {
    let nextStatus: ItemStatus = 'PENDING';
    if (item.status === 'PENDING') nextStatus = 'RESERVED';
    else if (item.status === 'RESERVED') nextStatus = 'PURCHASED';
    else if (item.status === 'PURCHASED') nextStatus = 'PENDING';

    const req: WishItemRequest = {
      title: item.title,
      description: item.description,
      category: item.category,
      store: item.store,
      shippingInfo: item.shippingInfo,
      url: item.url,
      imageUrl: item.imageUrl,
      estimatedPrice: item.estimatedPrice,
      priority: item.priority,
      status: nextStatus
    };

    this.wishItemService.updateItem(item.id, req).subscribe({
      next: (updated) => {
        item.status = updated.status;
        this.calculateMetrics(this.items);
      }
    });
  }

  formatCurrency(value?: number): string {
    if (value === undefined || value === null) return 'R$ 0,00';
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  }

  getPriorityLabel(priority: Priority): string {
    switch (priority) {
      case 'HIGH': return 'Alta Prioridade';
      case 'MEDIUM': return 'Média Prioridade';
      case 'LOW': return 'Baixa Prioridade';
      default: return priority;
    }
  }

  getStatusLabel(status: ItemStatus): string {
    switch (status) {
      case 'PENDING': return 'Pendente';
      case 'RESERVED': return 'Reservado';
      case 'PURCHASED': return 'Comprado';
      default: return status;
    }
  }

  scrollToItems(): void {
    const el = document.getElementById('items-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }
}

