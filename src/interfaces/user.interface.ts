/**
 * User Interface
 * Defines the structure of a user object in the application
 */
export interface IUser {
  id: number;
  email: string;
  name: string;
  isAdmin: boolean;
  created_at: Date;
  updated_at: Date;
}

/**
 * User Response Interface
 * Structure returned from user endpoints
 */
export interface IUserResponse {
  id: number;
  email: string;
  name: string;
  isAdmin: boolean;
  created_at: Date;
  updated_at: Date;
}

/**
 * User List Response Interface
 * Structure for paginated user lists
 */
export interface IUserListResponse {
  data: IUserResponse[];
  total: number;
  page: number;
  limit: number;
}
