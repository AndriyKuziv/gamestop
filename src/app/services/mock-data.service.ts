import { Injectable } from '@angular/core';
import { signal } from '@angular/core';
import { Game, Review } from '../models/game.model';

@Injectable({
  providedIn: 'root'
})
export class MockDataService {
  private games: Game[] = [
    {
      id: 1,
      title: 'Elden Ring',
      genre: 'Action RPG',
      price: 49.99,
      rating: 4.8,
      description: 'Elden Ring description',
      image: 'games/placeholder-main.jpg',
      releaseDate: new Date('2022-02-25'),
      developer: 'FromSoftware',
      reviews: [
        { id: 1, userId: 1, userName: 'MockUser4', rating: 5, text: 'Amazing!', date: new Date('2024-01-15') },
        { id: 2, userId: 2, userName: 'MockUser0', rating: 4, text: 'Very hard >:(', date: new Date('2024-02-20') }
      ],
      images: [
        'games/placeholder1.png',
        'games/placeholder2.jpg',
        'games/placeholder3.jpg'
      ]
    },
    {
      id: 2,
      title: 'Cyberpunk 2077',
      genre: 'Action RPG',
      price: 25,
      rating: 4.2,
      description: 'Cyberpunk description',
      image: 'games/placeholder-main.jpg',
      releaseDate: new Date('2020-12-10'),
      developer: 'CD Projekt Red',
      reviews: [
        { id: 3, userId: 3, userName: 'MockUser1', rating: 4, text: 'Dystopia type world', date: new Date('2024-01-10') }
      ],
      images: [
        'games/placeholder3.jpg',
        'games/placeholder4.jpg'
      ]
    },
    {
      id: 3,
      title: 'The Witcher 3',
      genre: 'Action RPG',
      price: 36,
      rating: 4.9,
      description: 'The Witcher 3 description',
      image: 'games/placeholder1.png',
      releaseDate: new Date('2015-05-19'),
      developer: 'CD Projekt Red',
      reviews: [
        { id: 4, userId: 1, userName: 'MockUser4', rating: 5, text: 'Best RPG', date: new Date('2024-01-20') },
        { id: 5, userId: 4, userName: 'MockUser2', rating: 5, text: 'Wow!', date: new Date('2024-02-15') }
      ],
      images: [
        'games/placeholder1.png',
        'games/placeholder2.jpg'
      ]
    },
    {
      id: 4,
      title: 'Baldurs Gate 3',
      genre: 'RPG',
      price: 29.99,
      rating: 4.9,
      description: 'Baldurs Gate description',
      image: 'games/placeholder2.jpg',
      releaseDate: new Date('2023-08-03'),
      developer: 'Larian Studios',
      reviews: [
        { id: 6, userId: 2, userName: 'MockUser0', rating: 5, text: 'It is an RPG', date: new Date('2024-02-10') }
      ],
      images: [
        'games/placeholder2.jpg'
      ]
    },
    {
      id: 5,
      title: 'Starfield',
      genre: 'Action RPG',
      price: 69.99,
      rating: 4.1,
      description: 'Starfield description',
      image: 'games/placeholder3.jpg',
      releaseDate: new Date('2023-09-06'),
      developer: 'Bethesda Game Studios',
      reviews: [
        { id: 7, userId: 3, userName: 'MockUser1', rating: 4, text: 'Big ships', date: new Date('2024-01-25') }
      ],
      images: [
        'games/placeholder3.jpg'
      ]
    },
    {
      id: 6,
      title: 'Hollow Knight',
      genre: 'Metroidvania',
      price: 15,
      rating: 4.7,
      description: 'Hollow Knight description',
      image: 'games/placeholder4.jpg',
      releaseDate: new Date('2017-02-24'),
      developer: 'Team Cherry',
      reviews: [
        { id: 8, userId: 4, userName: 'MockUser2', rating: 5, text: 'Hard(', date: new Date('2024-02-05') }
      ],
      images: [
        'games/placeholder4.jpg'
      ]
    },
    {
      id: 7,
      title: 'Hades',
      genre: 'Roguelike',
      price: 25,
      rating: 4.8,
      description: 'Hades description',
      image: 'games/placeholder-main.jpg',
      releaseDate: new Date('2020-09-17'),
      developer: 'Supergiant Games',
      reviews: [
        { id: 9, userId: 1, userName: 'MockUser4', rating: 5, text: 'Perfect', date: new Date('2024-01-30') }
      ],
      images: [
        'games/placeholder-main.jpg'
      ]
    },
    {
      id: 8,
      title: 'Portal 2',
      genre: 'Puzzle',
      price: 9.99,
      rating: 4.6,
      description: 'Portal 2 description',
      image: 'games/placeholder1.png',
      releaseDate: new Date('2011-04-19'),
      developer: 'Valve',
      reviews: [
        { id: 10, userId: 2, userName: 'MockUser0', rating: 5, text: 'Clever', date: new Date('2024-02-12') }
      ],
      images: [
        'games/placeholder1.png'
      ]
    },
    {
      id: 9,
      title: 'Minecraft',
      genre: 'Sandbox',
      price: 26.50,
      rating: 4.5,
      description: 'Minecraft description',
      image: 'games/placeholder2.jpg',
      releaseDate: new Date('2011-11-18'),
      developer: 'Mojang Studios',
      reviews: [
        { id: 11, userId: 3, userName: 'MockUser1', rating: 5, text: 'Some text', date: new Date('2024-02-08') }
      ],
      images: [
        'games/placeholder2.jpg'
      ]
    },
    {
      id: 10,
      title: 'The Last of Us',
      genre: 'Action Adventure',
      price: 49.99,
      rating: 4.7,
      description: 'The Last of Us description',
      image: 'games/placeholder3.jpg',
      releaseDate: new Date('2013-06-14'),
      developer: 'Naughty Dog',
      reviews: [
        { id: 12, userId: 4, userName: 'MockUser2', rating: 5, text: 'Storytelling', date: new Date('2024-01-28') }
      ],
      images: [
        'games/placeholder3.jpg'
      ]
    }
  ];

  private currentUser = signal({
    id: 1,
    username: 'Test_User',
    email: 'test@test.com',
    joinDate: new Date('2023-01-15'),
    avatar: 'games/placeholder-main.jpg'
  });

  getGames(): Game[] {
    return this.games;
  }

  getGameById(id: number): Game | undefined {
    return this.games.find(g => g.id === Number(id));
  }

  getCurrentUser() {
    return this.currentUser;
  }

  getGamesByGenre(genre: string): Game[] {
    return this.games.filter(g => g.genre.toLowerCase() === genre.toLowerCase());
  }

  getGamesByPriceRange(minPrice: number, maxPrice: number): Game[] {
    return this.games.filter(g => g.price >= minPrice && g.price <= maxPrice);
  }

  getGamesByRating(minRating: number): Game[] {
    return this.games.filter(g => g.rating >= minRating);
  }

  searchGames(query: string): Game[] {
    return this.games.filter(g =>
      g.title.toLowerCase().includes(query.toLowerCase()) ||
      g.developer.toLowerCase().includes(query.toLowerCase())
    );
  }
}
