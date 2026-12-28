import CMS from '@sveltia/cms';
import { config } from './config';

// The site won't build with a published article that has no date or description. Say so when it's saved.
CMS.registerEventListener({
  name: 'preSave',
  handler: ({ entry }) => {
    const data = entry.get('data');
    if (data.has('draft') && !data.get('draft') && !(data.get('date') && data.get('description'))) {
      throw new Error('Add a date and a description first, or turn on “Keep off the site”.');
    }
  },
});

CMS.init({ config });
