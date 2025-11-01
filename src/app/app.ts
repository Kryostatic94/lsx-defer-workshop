import { Component } from '@angular/core';
import { DeferBasicComponent } from './components/defer-basic/defer-basic.component';
import { DeferViewportComponent } from './components/defer-viewport/defer-viewport.component';
import { DeferIdleComponent } from './components/defer-idle/defer-idle.component';
import { DeferInteractionComponent } from './components/defer-interaction/defer-interaction.component';
import { DeferAdvancedComponent } from './components/defer-advanced/defer-advanced.component';

@Component({
  selector: 'app-root',
  imports: [
    DeferBasicComponent,
    DeferViewportComponent,
    DeferIdleComponent,
    DeferInteractionComponent,
    DeferAdvancedComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'Angular Deferrable Views - Complete Guide';
}
