import { Injectable, signal } from '@angular/core';

export type ThemeMode = 'light' | 'dark';

@Injectable({
  providedIn: 'root',
})
export class Theme {
  theme = signal<ThemeMode>('light');

  constructor() {
    this.loadTheme();
  }

  private loadTheme() {
    if (typeof localStorage !== 'undefined') {
      const savedTheme = localStorage.getItem('theme') as ThemeMode | null;

      // if (savedTheme) {
      //   this.theme.set(savedTheme);
      // }

      const initialTheme = savedTheme ?? 'light';

      this.theme.set(initialTheme);

      this.applyTheme();
    }
  }

  darkMode() {
    if (typeof localStorage !== 'undefined') {
      const savedTheme = localStorage.getItem('theme') as ThemeMode | null;

      if (savedTheme !== 'light') {
        return false;
      }
      return true;
    }
    return;
  }

  toggle() {
    const nextTheme: ThemeMode = this.theme() === 'light' ? 'dark' : 'light';

    this.setTheme(nextTheme);
  }

  setTheme(theme: ThemeMode) {
    this.theme.set(theme);

    localStorage.setItem('theme', theme);

    this.applyTheme();
  }

  private applyTheme() {
    const html = document.documentElement;

    html.setAttribute('data-theme', this.theme());
  }
}
