import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { BOOKS, DEMOS, PATH, PROJECTS } from './data/portfolio.data';

describe('App', () => {
  beforeEach(async () => {
    sessionStorage.setItem('detalhes', '1');
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  });

  it('mostra nome e cargo no topo', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('h1')?.textContent).toContain('Guilherme Bifani');
    expect(el.querySelector('.role')?.textContent).toContain('Backend Java');
    expect(el.querySelector('.hero img')?.getAttribute('src')).toBe('img/guilherme.webp');
  });

  it('renderiza um card por projeto, com link para o repositório', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelectorAll('.featured, .card').length).toBe(PROJECTS.length);
    for (const project of PROJECTS) {
      expect(el.querySelector(`a[href="${project.repo}"]`)).not.toBeNull();
    }
  });

  it('conta a trajetória e mostra os livros favoritos', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelectorAll('.path li').length).toBe(PATH.length);
    expect(el.querySelector('.path .current')?.textContent).toContain('Análise e Desenvolvimento de Sistemas');
    expect(el.querySelector('.setup-text')?.textContent).toContain('Neovim');
    expect(el.querySelector('.setup-text')?.textContent).toContain('Debian 13');
    for (const book of BOOKS) {
      expect(el.querySelector('.shelf')?.textContent).toContain(book.title);
    }
  });

  it('abre na versão simples e mostra os detalhes pelo botão', async () => {
    sessionStorage.clear();
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('h1')?.textContent).toContain('pequenos negócios');
    expect(el.querySelector('.featured')).toBeNull();

    el.querySelector<HTMLButtonElement>('.mode-btn')!.click();
    await fixture.whenStable();

    expect(el.querySelector('h1')?.textContent).toContain('Guilherme Bifani');
    expect(el.querySelector('.featured')).not.toBeNull();
  });

  it('em /servicos abre a página de clientes, com os exemplos e o WhatsApp', async () => {
    window.history.replaceState(null, '', '/servicos');
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelectorAll('.demo').length).toBe(DEMOS.length);
    expect(el.querySelector('.hero a[href^="https://wa.me/5511964834564"]')).not.toBeNull();
    window.history.replaceState(null, '', '/');
  });
});
