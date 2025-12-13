/**
 * Movie Interface
 * Defines the structure of a movie object in the application
 */
export interface IMovie {
  id: number;
  title: string;
  description: string;
  release_date: string;
  director: string;
  rating: number;
  created_at: Date;
  updated_at: Date;
}

/**
 * Movie Response Interface
 * Structure returned from movie endpoints
 */
export interface IMovieResponse {
  id: number;
  title: string;
  description: string;
  release_date: string;
  director: string;
  rating: number;
  created_at: Date;
  updated_at: Date;
}

/**
 * Movie List Response Interface
 * Structure for paginated movie lists
 */
export interface IMovieListResponse {
  data: IMovieResponse[];
  total: number;
  page: number;
  limit: number;
}

/**
 * Create Movie Input Interface
 * Structure for creating a new movie
 */
export interface ICreateMovieInput {
  title: string;
  description: string;
  release_date: string;
  director: string;
  rating?: number;
}

/**
 * Update Movie Input Interface
 * Structure for updating an existing movie
 */
export interface IUpdateMovieInput {
  title?: string;
  description?: string;
  release_date?: string;
  director?: string;
  rating?: number;
}
