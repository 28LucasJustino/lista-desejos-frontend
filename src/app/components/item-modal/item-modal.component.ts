import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ItemStatus, Priority, WishItem, WishItemRequest } from '../../models/wish-item.model';

@Component({
  selector: 'app-item-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <!-- Backdrop with blur -->
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div
        class="w-full max-w-2xl bg-near-black rounded-cards hairline-border p-6 sm:p-8 max-h-[90vh] overflow-y-auto relative shadow-2xl"
        (click)="$event.stopPropagation()">

        <!-- Header -->
        <div class="flex items-center justify-between pb-5 mb-6 hairline-divider">
          <div>
            <span class="font-stamp-mono text-[10px] uppercase tracking-stamp text-signal-violet block">
              {{ itemToEdit ? 'E D I Ç Ã O   D E   A R T I G O' : 'N O V O   D E S E J O' }}
            </span>
            <h2 class="text-2xl font-whyte font-medium text-almost-white mt-1">
              {{ itemToEdit ? 'Editar Artigo' : 'Adicionar à Lista de Desejos' }}
            </h2>
          </div>

          <button
            type="button"
            (click)="closeModal()"
            class="w-8 h-8 rounded-buttons bg-white/[0.04] text-steel hover:text-almost-white border border-white/10 flex items-center justify-center text-sm hover:border-white transition-all">
            ✕
          </button>
        </div>

        <form [formGroup]="itemForm" (ngSubmit)="onSubmit()" class="space-y-5">
          <!-- Title & Category -->
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div class="sm:col-span-2">
              <label class="block text-xs uppercase tracking-label font-whyte text-steel mb-1.5">
                Título do Artigo <span class="text-signal-violet">*</span>
              </label>
              <input
                type="text"
                formControlName="title"
                placeholder="ex: Apple Studio Display, Kindle Paperwhite..."
                class="w-full px-4 py-2.5 rounded-buttons bg-white/[0.03] border border-white/15 text-almost-white placeholder:text-graphite text-sm focus:outline-none focus:border-signal-violet focus:ring-1 focus:ring-signal-violet transition-all"
                [ngClass]="{'border-red-500/50': isFieldInvalid('title')}"
              />
              <span *ngIf="isFieldInvalid('title')" class="text-[11px] text-red-400 mt-1 block">
                O título é obrigatório.
              </span>
            </div>

            <div>
              <label class="block text-xs uppercase tracking-label font-whyte text-steel mb-1.5">
                Categoria
              </label>
              <select
                formControlName="category"
                class="w-full px-3 py-2.5 rounded-buttons bg-[#111111] border border-white/15 text-almost-white text-sm focus:outline-none focus:border-signal-violet focus:ring-1 focus:ring-signal-violet transition-all">
                <option value="Tecnologia">Tecnologia</option>
                <option value="Setup">Setup</option>
                <option value="Casa & Café">Casa & Café</option>
                <option value="Vestuário">Vestuário</option>
                <option value="Livros">Livros</option>
                <option value="Geral">Geral</option>
              </select>
            </div>
          </div>

          <!-- Description -->
          <div>
            <label class="block text-xs uppercase tracking-label font-whyte text-steel mb-1.5">
              Descrição / Notas
            </label>
            <textarea
              formControlName="description"
              rows="3"
              placeholder="Especificações técnicas, cor preferida, tamanho ou motivos da escolha..."
              class="w-full px-4 py-2.5 rounded-buttons bg-white/[0.03] border border-white/15 text-almost-white placeholder:text-graphite text-sm focus:outline-none focus:border-signal-violet focus:ring-1 focus:ring-signal-violet transition-all resize-none"></textarea>
          </div>

          <!-- Store & Shipping Info -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs uppercase tracking-label font-whyte text-steel mb-1.5">
                Loja de Compra
              </label>
              <input
                type="text"
                formControlName="store"
                placeholder="ex: Amazon Brasil, KaBuM!, Mercado Livre, Apple Store"
                class="w-full px-4 py-2.5 rounded-buttons bg-white/[0.03] border border-white/15 text-almost-white placeholder:text-graphite text-sm focus:outline-none focus:border-signal-violet focus:ring-1 focus:ring-signal-violet transition-all"
              />
            </div>

            <div>
              <label class="block text-xs uppercase tracking-label font-whyte text-steel mb-1.5">
                Frete & Prazo de Entrega
              </label>
              <input
                type="text"
                formControlName="shippingInfo"
                placeholder="ex: Frete Grátis • Chega em 2 dias"
                class="w-full px-4 py-2.5 rounded-buttons bg-white/[0.03] border border-white/15 text-almost-white placeholder:text-graphite text-sm focus:outline-none focus:border-signal-violet focus:ring-1 focus:ring-signal-violet transition-all"
              />
            </div>
          </div>

          <!-- URL and Image URL -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs uppercase tracking-label font-whyte text-steel mb-1.5">
                Link do Produto
              </label>
              <input
                type="url"
                formControlName="url"
                placeholder="https://..."
                class="w-full px-4 py-2.5 rounded-buttons bg-white/[0.03] border border-white/15 text-almost-white placeholder:text-graphite text-sm focus:outline-none focus:border-signal-violet focus:ring-1 focus:ring-signal-violet transition-all"
              />
            </div>

            <div>
              <label class="block text-xs uppercase tracking-label font-whyte text-steel mb-1.5">
                URL da Imagem
              </label>
              <input
                type="url"
                formControlName="imageUrl"
                placeholder="https://images.unsplash..."
                class="w-full px-4 py-2.5 rounded-buttons bg-white/[0.03] border border-white/15 text-almost-white placeholder:text-graphite text-sm focus:outline-none focus:border-signal-violet focus:ring-1 focus:ring-signal-violet transition-all"
              />
            </div>
          </div>

          <!-- Price, Priority & Status -->
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <!-- Estimated Price -->
            <div>
              <label class="block text-xs uppercase tracking-label font-whyte text-steel mb-1.5">
                Preço Estimado (R$)
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                formControlName="estimatedPrice"
                placeholder="0.00"
                class="w-full px-4 py-2.5 rounded-buttons bg-white/[0.03] border border-white/15 text-almost-white placeholder:text-graphite text-sm focus:outline-none focus:border-signal-violet focus:ring-1 focus:ring-signal-violet transition-all"
              />
            </div>

            <!-- Priority -->
            <div>
              <label class="block text-xs uppercase tracking-label font-whyte text-steel mb-1.5">
                Prioridade
              </label>
              <select
                formControlName="priority"
                class="w-full px-3 py-2.5 rounded-buttons bg-[#111111] border border-white/15 text-almost-white text-sm focus:outline-none focus:border-signal-violet focus:ring-1 focus:ring-signal-violet transition-all">
                <option value="LOW">Baixa</option>
                <option value="MEDIUM">Média</option>
                <option value="HIGH">Alta (Destaque)</option>
              </select>
            </div>

            <!-- Status -->
            <div>
              <label class="block text-xs uppercase tracking-label font-whyte text-steel mb-1.5">
                Status
              </label>
              <select
                formControlName="status"
                class="w-full px-3 py-2.5 rounded-buttons bg-[#111111] border border-white/15 text-almost-white text-sm focus:outline-none focus:border-signal-violet focus:ring-1 focus:ring-signal-violet transition-all">
                <option value="PENDING">Pendente</option>
                <option value="RESERVED">Reservado</option>
                <option value="PURCHASED">Comprado</option>
              </select>
            </div>
          </div>

          <!-- Image Preview -->
          <div *ngIf="itemForm.get('imageUrl')?.value" class="p-3 rounded-buttons hairline-border bg-white/[0.02] flex items-center gap-4">
            <img
              [src]="itemForm.get('imageUrl')?.value"
              alt="Prévia"
              class="w-16 h-16 rounded-buttons object-cover bg-black hairline-border"
              (error)="$any($event.target).style.display = 'none'"
            />
            <div class="text-xs text-steel">
              <span class="text-almost-white font-medium block">Pré-visualização da Imagem</span>
              <span class="font-mono text-[10px] text-ash truncate max-w-sm block">{{ itemForm.get('imageUrl')?.value }}</span>
            </div>
          </div>

          <!-- Actions -->
          <div class="pt-6 hairline-divider flex items-center justify-end gap-3">
            <button
              type="button"
              (click)="closeModal()"
              class="px-5 py-2.5 rounded-buttons bg-near-black text-steel hover:text-almost-white border border-white/15 hover:border-white text-xs uppercase tracking-label transition-all">
              Cancelar
            </button>
            <button
              type="submit"
              [disabled]="isSaving"
              class="px-6 py-2.5 rounded-buttons bg-signal-violet text-white font-whyte font-medium text-xs uppercase tracking-label shadow-violet-glow hover:opacity-90 disabled:opacity-50 transition-all flex items-center gap-2">
              <span *ngIf="isSaving" class="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              <span>{{ itemToEdit ? 'Salvar Alterações' : 'Adicionar Desejo' }}</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  `
})
export class ItemModalComponent implements OnInit {
  private fb = inject(FormBuilder);

  @Input() itemToEdit: WishItem | null = null;
  @Output() save = new EventEmitter<WishItemRequest>();
  @Output() close = new EventEmitter<void>();

  isSaving = false;
  itemForm: FormGroup = this.fb.group({
    title: ['', [Validators.required, Validators.maxLength(255)]],
    description: [''],
    category: ['Tecnologia'],
    store: [''],
    shippingInfo: [''],
    url: ['', [Validators.maxLength(2048)]],
    imageUrl: ['', [Validators.maxLength(2048)]],
    estimatedPrice: [null],
    priority: ['MEDIUM', [Validators.required]],
    status: ['PENDING', [Validators.required]]
  });

  ngOnInit(): void {
    if (this.itemToEdit) {
      this.itemForm.patchValue({
        title: this.itemToEdit.title,
        description: this.itemToEdit.description || '',
        category: this.itemToEdit.category || 'Tecnologia',
        store: this.itemToEdit.store || '',
        shippingInfo: this.itemToEdit.shippingInfo || '',
        url: this.itemToEdit.url || '',
        imageUrl: this.itemToEdit.imageUrl || '',
        estimatedPrice: this.itemToEdit.estimatedPrice || null,
        priority: this.itemToEdit.priority,
        status: this.itemToEdit.status
      });
    }
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.itemForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  closeModal(): void {
    this.close.emit();
  }

  onSubmit(): void {
    if (this.itemForm.invalid) {
      this.itemForm.markAllAsTouched();
      return;
    }

    const val = this.itemForm.value;
    const request: WishItemRequest = {
      title: val.title.trim(),
      description: val.description ? val.description.trim() : '',
      category: val.category || 'Tecnologia',
      store: val.store ? val.store.trim() : undefined,
      shippingInfo: val.shippingInfo ? val.shippingInfo.trim() : undefined,
      url: val.url ? val.url.trim() : '',
      imageUrl: val.imageUrl ? val.imageUrl.trim() : '',
      estimatedPrice: val.estimatedPrice ? parseFloat(val.estimatedPrice) : undefined,
      priority: val.priority as Priority,
      status: val.status as ItemStatus
    };

    this.save.emit(request);
  }
}

