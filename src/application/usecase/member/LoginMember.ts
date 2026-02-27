import bcrypt from "bcrypt";
import { MemberRepository } from "../../../domain/repositories/MemberRepository";
import { generateToken } from "../../../infrastructure/auth/jwt";

export class LoginMember {
  constructor(private readonly repo: MemberRepository) {}

  async execute(dto: any) {
    const member = this.repo.findByEmail(dto.email);
    if (!member) throw new Error("Member not found");

    const valid = await bcrypt.compare(dto.password, member.password);
    if (!valid) throw new Error("Invalid password");

    return generateToken({ id: member.id, email: member.email });
  }
}