import { Injectable } from '@angular/core';
import { signal } from '@angular/core';
import { Game } from '../models/game.model';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {
  private wishlist = signal<Game[]>([]);

  wishlist$ = this.wishlist.asReadonly();

  addToWishlist(game: Game): void {
    if (!this.isInWishlist(game.id)) {
      this.wishlist.set([...this.wishlist(), game]);
    }
  }

  removeFromWishlist(gameId: number): void {
    this.wishlist.set(this.wishlist().filter(game => game.id !== gameId));
  }

  isInWishlist(gameId: number): boolean {
    return this.wishlist().some(game => game.id === gameId);
  }

  getWishlist(): Game[] {
    return this.wishlist();
  }

  clearWishlist(): void {
    this.wishlist.set([]);
  }
}
