import { IsEmail, IsNotEmpty } from "class-validator";

export class LoginMemberDTO {
  @IsEmail()
  email!: string;

  @IsNotEmpty()
  password!: string;
}