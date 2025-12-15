import { DataSource } from "typeorm";
import { User } from "./models/user.model";
import { UserBadge } from "./models/user_badges.model";
import { Item } from "./models/items.model";
import { Claim } from "./models/claims.model";
import { DonationStats } from "./models/donation_stats.model";
import { Badge } from "./models/badges.model";

interface Options {
  host: string;
  port: number;
  username: string;
  password: string;
  database: string;
}

export class PostgresDataBase {
  public datasource: DataSource;

  constructor(options: Options) {
    this.datasource = new DataSource({
      type: "postgres",
      host: options.host,
      port: options.port,
      username: options.username,
      password: options.password,
      database: options.database,
      entities : [User,UserBadge,Item,Claim,DonationStats,Badge],
      synchronize: true,
      ssl:{
        rejectUnauthorized : false
      }
    });
  }

  async connect(){
    try{
        await this.datasource.initialize()
        console.log('database connected 😏😏')
    }catch(error){
        console.log(error)
    }
  }
}
