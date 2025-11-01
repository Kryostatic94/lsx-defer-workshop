import { Component } from '@angular/core';
import { HeavyComponent } from '../heavy-component/heavy-component.component';

@Component({
  selector: 'app-defer-interaction',
  standalone: true,
  imports: [HeavyComponent],
  templateUrl: './defer-interaction.component.html',
  styleUrls: ['./defer-interaction.component.css']
})
export class DeferInteractionComponent {
}
