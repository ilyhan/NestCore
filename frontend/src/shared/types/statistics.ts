export type CityType = {
  id: string;
  name: string;
};

export type AgeRangeType = {
  id: string;
  label: string;
  min: number;
  max: number | null;
};

export type StatisticsGroup = {
  label: string;
  count: number;
};

export type CitiesResponse = CityType[];

export type AgesResponse = AgeRangeType[];

export type CommonStatistics = {
  total: number;
  men: number;
  women: number;
  withPassport: number;
};

export type StatisticsResponse = {
  common: CommonStatistics;
  cities: StatisticsGroup[];
  age: StatisticsGroup[];
};
