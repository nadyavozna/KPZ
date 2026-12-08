import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Client } from '../clients/Client';
import { Employee } from '../employees/Employee';

@Entity('contract')
export class Contract {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'timestamp' })
  timec: Date;

  @Column({ type: 'integer', nullable: false })
  client_id: number;

  @ManyToOne(() => Client, { nullable: false })
  @JoinColumn({ name: 'client_id' })
  client: Client;

  @Column({ type: 'integer', nullable: false })
  code_id: number;

  @ManyToOne(() => Employee, { nullable: false })
  @JoinColumn({ name: 'code_id' })
  employee: Employee;

  @Column({ type: 'varchar', length: 20 })
  status: string;

  @Column({ type: 'real' })
  budget: number;

  @Column({ type: 'varchar', length: 100 })
  locationrealty: string;

  @Column({ type: 'varchar', length: 35 })
  typerealty: string;
}
