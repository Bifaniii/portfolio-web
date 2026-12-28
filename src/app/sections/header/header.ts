import { Component, computed, inject, signal } from '@angular/core';
import { ThemeService } from '../../core/theme.service';
import { ViewService } from '../../core/view.service';
import { PROFILE } from '../../data/portfolio.data';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  protected readonly theme = inject(ThemeService);
  protected readonly menuOpen = signal(false);
  protected readonly whatsappUrl = `https://wa.me/${PROFILE.whatsapp}`;

  protected readonly view = inject(ViewService);

  protected get base(): string {
    return window.location.pathname;
  }

  protected readonly links = computed(() =>
    this.view.detailed()
      ? [
          { href: '#sobre', label: 'Sobre' },
          { href: '#projetos', label: 'Projetos' },
          { href: '#stack', label: 'Stack' },
          { href: '#contato', label: 'Contato' },
        ]
      : [
          { href: '#servicos', label: 'O que faço' },
          { href: '#exemplos', label: 'Exemplos' },
          { href: '#como-funciona', label: 'Como funciona' },
          { href: '#contato', label: 'Contato' },
        ],
  );
}
