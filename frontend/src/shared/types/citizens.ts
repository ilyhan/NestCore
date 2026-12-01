export type SexType = 'men' | 'women';

export type PassportType = {
  series: string;
  number: string;
  issuedBy: string;
  issueDate: string;
  departmentCode: string;
};

export type CitizensMain = {
  id: number | string;
  firstName: string;
  lastName: string;
  middleName?: string;
  sex: SexType;
  dateBirtday: string;
  city: string;
};

export type CitizensDocuments = {
  passport?: Partial<PassportType>;
  snils?: string;
  inn?: string;
};

export type CitizensContacts = {
  phoneNumber: string;
  email?: string;
  telegram?: string;
  cite?: string;
};

export type Citizens = {
  general: CitizensMain;
  documents: CitizensDocuments;
  contacts: CitizensContacts;
};

export type CitizensFilterParam = {
  page: number;
  pageSize: number;
  search?: string;
  filters?: {
    city?: string[];
    sex?: string[];
    age?: string[];
  };
};

export type CitizensResponse = {
  items: CitizensMain[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
};

export type UpdateCitizenType =
  | { general: Omit<Citizens['general'], 'id'> }
  | { contacts: Citizens['contacts'] }
  | { documents: Citizens['documents'] };
