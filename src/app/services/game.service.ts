import { Injectable } from '@angular/core';
import { signal } from '@angular/core';
import { Game, Review } from '../models/game.model';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  private nextReviewId = 100;

  addReview(game: Game, rating: number, text: string, userName: string): void {
    if (game.reviews) {
      const newReview: Review = {
        id: this.nextReviewId++,
        userId: Math.floor(Math.random() * 100),
        userName,
        rating,
        text,
        date: new Date()
      };
      game.reviews.push(newReview);
    }
  }

  getAverageRating(game: Game): number {
    if (!game.reviews || game.reviews.length === 0) return game.rating;
    const sum = game.reviews.reduce((acc, review) => acc + review.rating, 0);
    return sum / game.reviews.length;
  }

  deleteReview(game: Game, reviewId: number): void {
    if (game.reviews) {
      game.reviews = game.reviews.filter(r => r.id !== reviewId);
    }
  }
}
