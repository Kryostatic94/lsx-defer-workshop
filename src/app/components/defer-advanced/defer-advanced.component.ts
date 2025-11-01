import { Component } from '@angular/core';
import { HeavyComponent } from '../heavy-component/heavy-component.component';

@Component({
  selector: 'app-defer-advanced',
  standalone: true,
  imports: [HeavyComponent],
  templateUrl: './defer-advanced.component.html',
  styleUrls: ['./defer-advanced.component.css']
})
export class DeferAdvancedComponent {
}
