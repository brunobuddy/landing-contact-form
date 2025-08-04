export interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  message: string;
}

export interface CreateUpdateContactDto {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
}
