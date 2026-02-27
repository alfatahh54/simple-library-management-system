import { MemberRepository } from "../../domain/repositories/MemberRepository";
import { Member } from "../../domain/entities/Member";
import { db } from "../database/sqlite";

export class MemberRepositoryImpl implements MemberRepository {
  create(member: Member): Member {
    db.prepare(
      "INSERT INTO members VALUES (?, ?, ?, ?, ?)"
    ).run(
      member.id,
      member.name,
      member.email,
      member.password,
      member.role
    );
    return member;
  }

  findByEmail(email: string): Member | undefined {
    return db.prepare("SELECT * FROM members WHERE email=?").get(email) as Member | undefined;
  }

  findById(id: string) : Member | undefined {
    return db.prepare("SELECT * FROM members WHERE id=?").get(id) as Member | undefined;
  }
}