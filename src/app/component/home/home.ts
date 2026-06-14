import { Component, inject } from '@angular/core';
import { Icon } from "../../assets/icons/icon/icon";
import { Theme } from '../../core/services/theme';
import { NgClass } from '@angular/common';


@Component({
  selector: 'app-home',
  imports: [Icon, NgClass],
  host: {
    class: 'flex flex-1 flex-col min-h-0',
  },
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  themeService = inject(Theme)
  modal = false

  imageUrl = 'assets/images/email.png'; 

  toggleTheme() {
    this.themeService.toggle()
  }

  toggleModal() {
    this.modal = !this.modal
  }
}
