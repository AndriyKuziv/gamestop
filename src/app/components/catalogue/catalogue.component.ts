import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MockDataService } from '../../services/mock-data.service';
import { CartService } from '../../services/cart.service';
import { WishlistService } from '../../services/wishlist.service';
import { Game } from '../../models/game.model';

@Component({
  selector: 'app-catalogue',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './catalogue.component.html',
  styleUrl: './catalogue.component.scss'
})
export class CatalogueComponent {
  allGames: Game[] = [];
  filteredGames = signal<Game[]>([]);
  isLoading = signal(true);

  searchQuery = signal('');
  selectedGenre = signal('All');
  selectedDeveloper = signal('All');
  minPrice = signal(0);
  maxPrice = signal(100);

  genres: string[] = [];
  developers: string[] = [];

  constructor(
    private mockDataService: MockDataService,
    private cartService: CartService,
    private wishlistService: WishlistService
  ) {
    this.allGames = this.mockDataService.getGames();
    this.filteredGames.set(this.allGames);
    this.genres = ['All', ...new Set(this.allGames.map(g => g.genre))];
    this.developers = ['All', ...new Set(this.allGames.map(g => g.developer))];
    this.applyFilters();
    
    setTimeout(() => {
      this.isLoading.set(false);
    }, 2000);
  }

  applyFilters(): void {
    let filtered = this.allGames;

    if (this.searchQuery()) {
      filtered = this.mockDataService.searchGames(this.searchQuery());
    }

    if (this.selectedGenre() !== 'All') {
      filtered = filtered.filter(g => g.genre === this.selectedGenre());
    }

    filtered = this.mockDataService.getGamesByPriceRange(this.minPrice(), this.maxPrice());
    
    if (this.searchQuery() || this.selectedGenre() !== 'All' || this.selectedDeveloper() !== 'All') {
      filtered = filtered.filter(g => {
        const matchSearch = !this.searchQuery() || g.title.toLowerCase().includes(this.searchQuery().toLowerCase());
        const matchGenre = this.selectedGenre() === 'All' || g.genre === this.selectedGenre();
        const matchDeveloper = this.selectedDeveloper() === 'All' || g.developer === this.selectedDeveloper();
        return matchSearch && matchGenre && matchDeveloper;
      });
    }

    this.isLoading.set(true);
    setTimeout(() => {
      this.filteredGames.set(filtered);
      this.isLoading.set(false);
    }, 1000);
  }

  onSearch(): void {
    this.applyFilters();
  }

  onFilterChange(): void {
    this.applyFilters();
  }

  addToCart(game: Game): void {
    this.cartService.addToCart(game);
  }

  toggleWishlist(game: Game): void {
    if (this.wishlistService.isInWishlist(game.id)) {
      this.wishlistService.removeFromWishlist(game.id);
    } else {
      this.wishlistService.addToWishlist(game);
    }
  }

  isInWishlist(gameId: number): boolean {
    return this.wishlistService.isInWishlist(gameId);
  }
}
