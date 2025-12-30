import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {


  // No seu componente
  interests = [
    { title: 'Livros', icon: 'auto_stories' },
    { title: 'Filmes', icon: 'movie' },
    { title: 'Música', icon: 'library_music' },
    { title: 'Tecnologia', icon: 'biotech' },
    { title: 'Programação', icon: 'terminal' }
  ];
}
