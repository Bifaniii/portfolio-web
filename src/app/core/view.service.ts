import { Injectable, signal } from '@angular/core';

const KEY = 'detalhes';
const CLIENTS_PATH = '/servicos';

@Injectable({ providedIn: 'root' })
export class ViewService {
  readonly detailed = signal(this.initial());

  toggle(): void {
    this.detailed.update((value) => !value);
    this.save(this.detailed());
    if (this.detailed() && window.location.pathname === CLIENTS_PATH) {
      window.history.replaceState(null, '', '/');
    }
    document.documentElement.scrollTop = 0;
  }

  private initial(): boolean {
    const url = new URL(window.location.href);
    if (url.pathname === CLIENTS_PATH) {
      this.save(false);
      return false;
    }
    if (url.searchParams.has(KEY)) {
      this.save(true);
      // Sem a query na URL, os links de âncora não recarregam a página (base href="/").
      url.searchParams.delete(KEY);
      window.history.replaceState(null, '', url);
      return true;
    }
    try {
      return sessionStorage.getItem(KEY) === '1';
    } catch {
      return false;
    }
  }

  private save(detailed: boolean): void {
    try {
      sessionStorage.setItem(KEY, detailed ? '1' : '0');
    } catch {
      // Sem storage a escolha só não é lembrada.
    }
  }
}
