import {
  BaseEntity,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  OneToMany,
  OneToOne,
} from "typeorm";
import { Item } from './items.model'
import { Claim } from './claims.model';
import { UserBadge } from './user_badges.model';
import { DonationStats } from './donation_stats.model';

@Entity("users")
export class User extends BaseEntity {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ length: 100 })
  name: string;

  @Column({ length: 100 })
  surname: string;

  @Column({ length: 150, unique: true })
  email: string;

  @Column({ length: 150 })
  password_hash: string;

  @Column({ length: 20 })
  phone: string;

  @Column({ length: 20 })
  district: string;

  @Column({ type: "int", default: 0 })
  points: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  // RELATIONS
  @OneToMany(() => Item, (item) => item.user)
  items: Item[];

  @OneToMany(() => Claim, (claim) => claim.claimer)
  claims: Claim[];

  @OneToMany(() => UserBadge, (userBadge) => userBadge.user)
  badges: UserBadge[];

  @OneToOne(() => DonationStats, (stats) => stats.user)
  donationStats: DonationStats;
}
