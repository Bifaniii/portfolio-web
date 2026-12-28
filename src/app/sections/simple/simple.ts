import { Component, inject } from '@angular/core';
import { ViewService } from '../../core/view.service';
import { PROFILE } from '../../data/portfolio.data';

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
    { title: 'Site da sua empresa', text: 'Para o cliente conhecer o seu negócio, ver onde fica e falar com você.' },
    { title: 'Catálogo de produtos', text: 'Seus produtos organizados num só lugar, fáceis de ver pelo celular.' },
    { title: 'Sistema sob medida', text: 'Para controlar o que hoje está no caderno ou na planilha.' },
  ];

  protected readonly examples = [
    {
      name: 'Plantão de uma clínica veterinária',
      text: 'Mostra qual animal precisa de remédio, em que horário, e quem já foi medicado.',
      origin: 'Projeto de faculdade, feito em equipe',
      link: { label: 'Ver a tela de entrada', url: 'https://clinicavidapet.vercel.app' },
    },
    {
      name: 'Assistente de viagens',
      text: 'Uma conversa com inteligência artificial para ajudar a planejar a viagem.',
      origin: 'Projeto de faculdade, feito em grupo',
      link: { label: 'Experimentar', url: 'https://flyai-v4.vercel.app/' },
    },
    {
      name: 'Tarefas da casa',
      text: 'Os pais distribuem as tarefas, os filhos entregam e os pais aprovam.',
      origin: 'Projeto de estudo',
      link: null,
    },
  ];

  protected readonly steps = [
    { title: 'Conversa', text: 'Você me conta o que precisa, do seu jeito. Não precisa saber nada de tecnologia.' },
    { title: 'Proposta', text: 'Eu explico o que dá para fazer, quanto custa e em quanto tempo.' },
    { title: 'Construção', text: 'Você acompanha e pede ajustes antes de ficar pronto.' },
    { title: 'Entrega', text: 'Coloco no ar e combinamos como fica a manutenção.' },
  ];
}
