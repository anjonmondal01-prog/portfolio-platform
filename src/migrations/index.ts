import * as migration_20261126_175101_initial_portfolio from './20261126_175101_initial_portfolio';
import * as migration_20261126_181925_add_project_category from './20261126_181925_add_project_category';
import * as migration_20261126_235200_contact_rate_limits from './20261126_235200_contact_rate_limits';

export const migrations = [
  {
    up: migration_20261126_175101_initial_portfolio.up,
    down: migration_20261126_175101_initial_portfolio.down,
    name: '20261126_175101_initial_portfolio',
  },
  {
    up: migration_20261126_181925_add_project_category.up,
    down: migration_20261126_181925_add_project_category.down,
    name: '20261126_181925_add_project_category',
  },
  {
    up: migration_20261126_235200_contact_rate_limits.up,
    down: migration_20261126_235200_contact_rate_limits.down,
    name: '20261126_235200_contact_rate_limits'
  },
];
