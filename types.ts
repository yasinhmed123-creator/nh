
export enum ProductCondition {
  New = "جديد",
  LikeNew = "شبه جديد",
  Used = "مستعمل",
}

export interface User {
  id: string;
  name: string;
  avatarUrl: string;
  governorate: string;
  rating: number;
  reviews: number;
}

export interface Ad {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  images: string[];
  condition: ProductCondition;
  governorate: string;
  seller: User;
  postedDate: string;
}

export enum Page {
    Home,
    AdDetails,
    PostAd,
    Favorites,
    Seller,
}
