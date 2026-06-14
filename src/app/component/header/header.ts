import { Component, inject } from '@angular/core';
import { Icon } from "../../assets/icons/icon/icon";
import { Theme } from '../../core/services/theme';

@Component({
  selector: 'app-header',
  imports: [Icon],
  templateUrl: './header.html',
  styleUrl: './header.css',
})


export class Header {
  imageUrl = 'assets/images/avatar.png';  

  themeService = inject(Theme)

  mode = this.themeService.theme

  toggleTheme() {
    this.themeService.toggle()
  }
}
