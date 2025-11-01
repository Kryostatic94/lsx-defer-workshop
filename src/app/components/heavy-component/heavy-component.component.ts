import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-heavy-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './heavy-component.component.html',
  styleUrls: ['./heavy-component.component.css']
})
export class HeavyComponent implements OnInit, OnDestroy {
  #loadTime = Date.now();
  loadedAt = new Date().toLocaleTimeString();
  
  data: string[] = [];
  
  ngOnInit(): void {
    console.log('[HeavyComponent] Component loaded and initialized');
    
    // Simula caricamento pesante
    this.data = Array.from({ length: 100 }, (_, i) => 
      `Heavy data item ${i + 1} - Loaded at ${this.loadedAt}`
    );
  }
  
  ngOnDestroy(): void {
    const timeAlive = Date.now() - this.#loadTime;
    console.log(`[HeavyComponent] Component destroyed after ${timeAlive}ms`);
  }
  
  performHeavyOperation(): void {
    console.log('[HeavyComponent] Performing heavy operation...');
    const start = Date.now();
    
    // Simula operazione pesante
    let result = 0;
    for (let i = 0; i < 1000000; i++) {
      result += Math.sqrt(i);
    }
    
    const duration = Date.now() - start;
    console.log(`[HeavyComponent] Operation completed in ${duration}ms`);
  }
}
