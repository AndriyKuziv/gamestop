export interface Game {
  id: number;
  title: string;
  genre: string;
  price: number;
  rating: number;
  description: string;
  image: string;
  releaseDate: Date;
  developer: string;
  reviews: Review[];
  images: string[];
}

export interface Review {
  id: number;
  userId: number;
  userName: string;
  rating: number;
  text: string;
  date: Date;
}

export interface CartItem {
  game: Game;
  quantity: number;
}

export interface Order {
  id: number;
  userId: number;
  games: Game[];
  totalPrice: number;
  date: Date;
  status: 'pending' | 'completed' | 'canceled';
}

export interface User {
  id: number;
  username: string;
  email: string;
  joinDate: Date;
  avatar: string;
}
