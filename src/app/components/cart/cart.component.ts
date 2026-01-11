import { Component, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent {
  cartItems = computed(() => this.cartService.getCartItems());
  cartTotal = computed(() => this.cartService.cartTotal());

  constructor(private cartService: CartService) {}

  updateQuantity(gameId: number, quantity: number): void {
    this.cartService.updateQuantity(gameId, quantity);
  }

  removeFromCart(gameId: number): void {
    this.cartService.removeFromCart(gameId);
  }

  checkout(): void {
    const order = this.cartService.checkout();
    if (order) {
      alert(`Order #${order.id} placed successfully! Total: $${order.totalPrice.toFixed(2)}`);
    }
  }
}
