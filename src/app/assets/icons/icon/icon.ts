import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-icon',
  templateUrl: './icon.html',
  styleUrl: './icon.css',
})
export class Icon {
  @Input() name!: 'user' | 'home' | 'logo' | 'sun' | 'moon' | 'plus';
  @Input() size = 28;
}
