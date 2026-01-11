import { Component, computed, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MockDataService } from '../../services/mock-data.service';
import { CartService } from '../../services/cart.service';
import { WishlistService } from '../../services/wishlist.service';
import { GameService } from '../../services/game.service';
import { Game } from '../../models/game.model';

@Component({
  selector: 'app-game-detail',
  imports: [CommonModule, FormsModule],
  templateUrl: './game-detail.component.html',
  styleUrl: './game-detail.component.scss'
})
export class GameDetailComponent {
  game = signal<Game | undefined>(undefined);
  selectedImage = signal('');
  quantity = signal(1);
  showReviewForm = signal(false);
  newReview = signal({ rating: 5, text: '' });
  reviewerName = signal('');

  averageRating = computed(() => {
    if (!this.game()) return 0;
    const reviews = this.game()!.reviews;
    if (!reviews || reviews.length === 0) return this.game()!.rating;
    return reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  });

  constructor(
    private route: ActivatedRoute,
    private mockDataService: MockDataService,
    private cartService: CartService,
    private wishlistService: WishlistService,
    private gameService: GameService
  ) {
    this.route.params.subscribe(params => {
      const game = this.mockDataService.getGameById(params['id']);
      if (game) {
        this.game.set(game);
        this.selectedImage.set(game.image);
      }
    });
  }

  selectImage(image: string): void {
    this.selectedImage.set(image);
  }

  addToCart(): void {
    if (this.game()) {
      for (let i = 0; i < this.quantity(); i++) {
        this.cartService.addToCart(this.game()!);
      }
    }
  }

  toggleWishlist(): void {
    if (!this.game()) return;
    if (this.wishlistService.isInWishlist(this.game()!.id)) {
      this.wishlistService.removeFromWishlist(this.game()!.id);
    } else {
      this.wishlistService.addToWishlist(this.game()!);
    }
  }

  isInWishlist(): boolean {
    if (!this.game()) return false;
    return this.wishlistService.isInWishlist(this.game()!.id);
  }

  submitReview(): void {
    if (!this.game() || !this.reviewerName() || !this.newReview().text) return;

    this.gameService.addReview(
      this.game()!,
      this.newReview().rating,
      this.newReview().text,
      this.reviewerName()
    );

    this.newReview.set({ rating: 5, text: '' });
    this.reviewerName.set('');
    this.showReviewForm.set(false);
  }

  deleteReview(reviewId: number): void {
    if (this.game()) {
      this.gameService.deleteReview(this.game()!, reviewId);
    }
  }
}
