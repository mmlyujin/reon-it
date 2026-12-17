import * as migration_20261213_074224_initial from './20261213_074224_initial';
import * as migration_20261213_075617_navigation from './20261213_075617_navigation';
import * as migration_20261213_135912_storage_fields from './20261213_135912_storage_fields';
import * as migration_20261217_034704_page_images from './20261217_034704_page_images';

export const migrations = [
  {
    up: migration_20261213_074224_initial.up,
    down: migration_20261213_074224_initial.down,
    name: '20261213_074224_initial',
  },
  {
    up: migration_20261213_075617_navigation.up,
    down: migration_20261213_075617_navigation.down,
    name: '20261213_075617_navigation',
  },
  {
    up: migration_20261213_135912_storage_fields.up,
    down: migration_20261213_135912_storage_fields.down,
    name: '20261213_135912_storage_fields',
  },
  {
    up: migration_20261217_034704_page_images.up,
    down: migration_20261217_034704_page_images.down,
    name: '20261217_034704_page_images'
  },
];
