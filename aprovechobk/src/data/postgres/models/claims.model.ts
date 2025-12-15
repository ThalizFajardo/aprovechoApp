import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';
import { Item } from './items.model';
import { User } from './user.model';



@Entity('claims')
export class Claim {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Item, { onDelete: 'CASCADE' })
  item: Item;

  @ManyToOne(() => User, (user) => user.claims, { onDelete: 'CASCADE' })
  claimer: User;

  @CreateDateColumn()
  claimed_at: Date;
}