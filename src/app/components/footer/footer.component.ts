import { Component, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="w-full border-t border-white/10 bg-near-black py-8 mt-24">
      <div class="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-steel font-whyte">
        <!-- Left: Stamp Label with + icon -->
        <div class="flex items-center gap-3">
          <span class="text-almost-white text-base font-mono">+</span>
          <span class="text-almost-white text-xs uppercase tracking-[0.1em]">Wishlist Terminal</span>
          <span class="text-graphite">/</span>
          <span class="text-xs tracking-[0.05em] text-ash">Encrypted Desires Database</span>
        </div>

        <!-- Right: GPS Coordinate Stamp & Signal Violet beacon -->
        <div class="flex items-center gap-3 font-mono text-xs">
          <span class="inline-block w-2 h-2 rounded-full bg-signal-violet shadow-violet-glow"></span>
          <span class="text-soft-white tracking-widest">{{ coordinate }}</span>
          <span class="text-almost-white">♥</span>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent implements OnInit, OnDestroy {
  coordinate = '38.7223° N, 9.1393° W';
  private timer: any;

  ngOnInit(): void {
    // Subtle coordinate drift simulation to feel alive like a live GPS terminal
    this.timer = setInterval(() => {
      const latOffset = (Math.random() * 0.0008 - 0.0004).toFixed(4);
      const lonOffset = (Math.random() * 0.0008 - 0.0004).toFixed(4);
      this.coordinate = `38.${(7223 + parseFloat(latOffset)).toFixed(0)}° N, 9.${(1393 + parseFloat(lonOffset)).toFixed(0)}° W`;
    }, 5000);
  }

  ngOnDestroy(): void {
    if (this.timer) clearInterval(this.timer);
  }
}

