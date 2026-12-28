import { Component, inject } from '@angular/core';
import { ViewService } from '../../core/view.service';
import { DEMOS, PROFILE } from '../../data/portfolio.data';

@Component({
  selector: 'app-simple',
  templateUrl: './simple.html',
  styleUrl: './simple.scss',
})
export class Simple {
  protected readonly view = inject(ViewService);
  protected readonly profile = PROFILE;
  protected readonly quoteUrl = `https://wa.me/${PROFILE.whatsapp}?text=${encodeURIComponent('Olá, Guilherme! Vi seu site e quero um orçamento.')}`;

  protected readonly services = [
    { title: 'Site para o seu negócio', text: 'Uma página onde o cliente vê o que você oferece e chama no WhatsApp.' },
    { title: 'Suporte de TI', text: 'Ajudo quando o computador ou o sistema da empresa para de funcionar.' },
    { title: 'Sistema sob medida', text: 'Um programa para o que hoje você anota em caderno ou planilha.' },
  ];

  protected readonly demos = DEMOS;

  protected get base(): string {
    return window.location.pathname;
  }

  protected readonly steps = [
    { title: 'Conversa', text: 'Você conta o que precisa. Não precisa entender de tecnologia.' },
    { title: 'Proposta', text: 'Eu digo o que dá para fazer, o preço e o prazo.' },
    { title: 'Construção', text: 'Você vê o andamento e pede ajustes.' },
    { title: 'Entrega', text: 'Coloco no ar. O primeiro mês de manutenção é grátis.' },
  ];
}
