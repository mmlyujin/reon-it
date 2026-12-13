import * as migration_20261213_074224_initial from './20261213_074224_initial';
import * as migration_20261213_075617_navigation from './20261213_075617_navigation';

export const migrations = [
  {
    up: migration_20261213_074224_initial.up,
    down: migration_20261213_074224_initial.down,
    name: '20261213_074224_initial',
  },
  {
    up: migration_20261213_075617_navigation.up,
    down: migration_20261213_075617_navigation.down,
    name: '20261213_075617_navigation'
  },
];
