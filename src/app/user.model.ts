export interface Company {
  name: string;
  catchPhrase?: string;
  bs?: string;
}

export interface Address {
  city: string;
  street?: string;
  suite?: string;
  zipcode?: string;
}

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone?: string;
  website?: string;
  company: Company;
  address?: Address;
  // local only field:
  status?: 'Active' | 'In-Active';
}
