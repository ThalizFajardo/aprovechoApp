import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';
import { User } from './user.model';



@Entity('items')
export class Item{
@PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, (user) => user.items, { onDelete: 'CASCADE' })
  user: User;

  @Column()
  title: string;

  @Column()
  category: string;

  @Column({ type: 'float' })
  amount_kg: number;

  @Column({ type: 'float' })
  price_mxn: number;

  @Column()
  address: string;

  @Column()
  district: string;

  @Column()
  zipcode: string;

  @Column({ type: 'date' })
  expires_at: string;

  @Column()
  status: string;

  @Column()
  image_url: string;

  @CreateDateColumn()
  created_at: Date;
}