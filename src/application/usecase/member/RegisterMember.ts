import { v4 as uuid } from "uuid";
import bcrypt from "bcrypt";
import { MemberRepository } from "../../../domain/repositories/MemberRepository";
import { Member } from "../../../domain/entities/Member";

export class RegisterMember {
  constructor(private readonly repo: MemberRepository) {}

  async execute(dto: any) {
    const hashed = await bcrypt.hash(dto.password, 10);
    const member = new Member(uuid(), dto.name, dto.email, hashed, 'MEMBER');
    return this.repo.create(member);
  }
}