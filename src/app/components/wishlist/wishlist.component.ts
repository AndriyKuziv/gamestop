import { Component, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { WishlistService } from '../../services/wishlist.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-wishlist',
  imports: [CommonModule, RouterLink],
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.scss'
})
export class WishlistComponent {
  wishlist = computed(() => this.wishlistService.getWishlist());

  constructor(private wishlistService: WishlistService, private cartService: CartService) {}

  removeFromWishlist(gameId: number): void {
    this.wishlistService.removeFromWishlist(gameId);
  }

  addToCart(gameId: number): void {
    const game = this.wishlist().find(g => g.id === gameId);
    if (game) {
      this.cartService.addToCart(game);
      this.removeFromWishlist(gameId);
    }
  }
}
