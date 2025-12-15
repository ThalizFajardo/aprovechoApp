import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';
import { User } from './user.model';
import { Badge } from './badges.model';

@Entity('user_badges')
export class UserBadge {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, (user) => user.badges, { onDelete: 'CASCADE' })
  user: User;

  @ManyToOne(() => Badge, { onDelete: 'CASCADE' })
  badge: Badge;

  @CreateDateColumn()
  awarded_at: Date;
}
