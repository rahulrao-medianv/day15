import { Column, Entity, PrimaryGeneratedColumn, Timestamp } from "typeorm";



@Entity()
export class Client {
    @PrimaryGeneratedColumn('uuid')
    id:number;

   @Column()
  username: string;

  @Column()
  message: string;


  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  timestamp: Date;

}


