export interface UserModel {
  id: string;
  fullName: string;
  email: string;
  role: string;
  isActive: boolean;
  lastLoginAt: string;
  lastLoginIP: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserDataModel {
  user: UserModel;
  accessToken: string;
}

export interface SignUpDataModel {
  id: string;
  fullName: string;
  email: string;
}
