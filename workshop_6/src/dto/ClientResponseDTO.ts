import { Client } from 'orm/entities/clients/Client';

export class ClientResponseDTO {
  id: number;
  fullname: string;
  passportnum: string;
  address: string;
  email: string;
  phone: string;

  constructor(client: Client) {
    this.id = client.id;
    this.fullname = client.fullname;
    this.passportnum = client.passportnum;
    this.address = client.address;
    this.email = client.email;
    this.phone = client.phone;
  }
}
