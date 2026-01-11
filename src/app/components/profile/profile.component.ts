import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MockDataService } from '../../services/mock-data.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-profile',
  imports: [CommonModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent {
  currentUser: any;
  orders = computed(() => this.cartService.getOrders());

  constructor(private mockDataService: MockDataService, private cartService: CartService) {
    this.currentUser = this.mockDataService.getCurrentUser();
  }

  getTotalSpent(): number {
    return this.orders().reduce((sum, order) => sum + order.totalPrice, 0);
  }

  getTotalGamesPurchased(): number {
    return this.orders().reduce((sum, order) => sum + order.games.length, 0);
  }
}
