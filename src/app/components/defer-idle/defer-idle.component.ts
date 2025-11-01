import { Component } from '@angular/core';
import { HeavyComponent } from '../heavy-component/heavy-component.component';

@Component({
  selector: 'app-defer-idle',
  standalone: true,
  imports: [HeavyComponent],
  templateUrl: './defer-idle.component.html',
  styleUrls: ['./defer-idle.component.css']
})
export class DeferIdleComponent {
}
