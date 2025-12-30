import { Component, HostListener, signal } from '@angular/core';
import { Home } from './home/home';
import { WelcomePage } from './welcome-page/welcome-page';
import { Hobbies } from "./hobbies/hobbies";
import { Projects } from './projects/projects';

@Component({
  selector: 'app-root',
  imports: [Home, WelcomePage, Hobbies, Projects],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('anawebsite');

  sections = [
    { title: 'Welcome' },
    { title: 'Home' },
    { title: 'Projects' },
    { title: 'Hobbies' }
  ];

  activeSection = 'Welcome';

  // 1. Função para clicar e rolar
  scrollTo(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      this.activeSection = sectionId;
    }
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    // Pega a posição atual do scroll
    const scrollOffset = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;

    // Pega a altura de uma "tela" (100vh)
    const vh = window.innerHeight;

    // Calcula qual seção está mais visível (arredondando para o índice mais próximo)
    const index = Math.round(scrollOffset / vh);

    // Garante que o índice existe no array e atualiza a seção ativa
    if (this.sections[index]) {
      this.activeSection = this.sections[index].title;
    }
  }
}
