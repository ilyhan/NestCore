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
  dateBirtday: Date;
  city: string;
};

export type CitizensDocuments = {
  passport: PassportType;
  snils: string;
  inn: string;
};

export type CitizensContacts = {
  phoneNumber: string;
  email: string;
  telegram: string;
  cite: string;
};

export type Citizens = {
  general: CitizensMain;
  documents: CitizensDocuments;
  contacts: CitizensContacts;
};
