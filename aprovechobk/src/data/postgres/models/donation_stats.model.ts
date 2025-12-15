import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { User } from './user.model';

@Entity('donation_stats')
export class DonationStats {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @OneToOne(() => User)
@JoinColumn()
user: User;

  @Column({ type: 'float', default: 0 })
  total_kg_donated: number;

  @Column({ type: 'float', default: 0 })
  total_co2_saved: number;

  @Column({ type: 'int', default: 0 })
  total_items_donated: number;

  @Column({ type: 'int', default: 0 })
  total_items_claimed: number;

  @Column({ type: 'float', default: 0 })
  total_money_saved: number;

  @Column({ type: 'int', default: 0 })
  total_donations_given: number;

  @Column({ type: 'timestamp', nullable: true })
  last_update: Date;
}
