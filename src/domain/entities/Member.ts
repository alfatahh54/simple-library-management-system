export type Role = "ADMIN" | "MEMBER";
export class Member {
  constructor(
    public id: string,
    public name: string,
    public email: string,
    public password: string,
    public role: Role = "MEMBER"
  ) {}
}