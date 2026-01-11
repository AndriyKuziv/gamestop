import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MockDataService } from '../../services/mock-data.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  featuredGames: any[] = [];

  constructor(private mockDataService: MockDataService) {
    this.featuredGames = this.mockDataService.getGames().slice(0, 4);
  }
}
