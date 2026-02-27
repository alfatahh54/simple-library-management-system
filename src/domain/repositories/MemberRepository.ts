import { Member } from "../entities/Member";

export interface MemberRepository {
  create(member: Member): Member;
  findByEmail(email: string): Member | undefined;
  findById(id: string): Member | undefined;
}