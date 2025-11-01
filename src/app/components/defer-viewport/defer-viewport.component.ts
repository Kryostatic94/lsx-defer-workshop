import { Component } from '@angular/core';
import { HeavyComponent } from '../heavy-component/heavy-component.component';

@Component({
  selector: 'app-defer-viewport',
  standalone: true,
  imports: [HeavyComponent],
  templateUrl: './defer-viewport.component.html',
  styleUrls: ['./defer-viewport.component.css']
})
export class DeferViewportComponent {
}
