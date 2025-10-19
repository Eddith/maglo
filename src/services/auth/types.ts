import { SignUpDataModel, UserDataModel } from "./model";

export interface SignInDTO {
  success: boolean;
  message: string;
  data: UserDataModel;
}

export interface SignUpDTO {
  success: boolean;
  message: string;
  data: SignUpDataModel;
}
