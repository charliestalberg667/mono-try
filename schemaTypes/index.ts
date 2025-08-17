// Import schema types
import blockContent from './blockContent';
import post from './post';
import author from './author';
import category from './category';
import code from './code';

// Export all schema types
export const schemaTypes = [
  // The following are document types which will appear
  // in the Sanity Studio's schema navigator.
  post,
  author,
  category,
  
  // When added to this list, object types can be used as
  // { type: 'typename' } in other document schemas
  blockContent,
  code,
]
