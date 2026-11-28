export type SexType = 'men' | 'women';

export type CitizensMain = {
  id: number | string;
  firstName: string;
  lastName: string;
  middleName?: string;
  sex: SexType;
  dateBirtday: Date;
  city: string;
};
