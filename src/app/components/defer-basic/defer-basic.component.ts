import { Component } from '@angular/core';
import { HeavyComponent } from '../heavy-component/heavy-component.component';

@Component({
  selector: 'app-defer-basic',
  standalone: true,
  imports: [HeavyComponent],
  templateUrl: './defer-basic.component.html',
  styleUrls: ['./defer-basic.component.css']
})
export class DeferBasicComponent {
  showComponent = false;
  
  loadComponent(): void {
    console.log('[DeferBasic] Manual trigger - Loading component...');
    this.showComponent = true;
  }
}
