export const queryKeys = {
  infrastructure: {
    all: ['infrastructure'] as const,
    cities: () => ['infrastructure', 'cities'] as const,
    hospitals: () => ['infrastructure', 'hospitals'] as const,
    powerStations: () => ['infrastructure', 'power-stations'] as const,
    shelters: () => ['infrastructure', 'shelters'] as const,
    substations: () => ['infrastructure', 'substations'] as const,
  },
} as const
