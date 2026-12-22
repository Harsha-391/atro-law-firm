import { practiceDetails } from '../content/practice-details';

// Every practice area with copy in practice-details.ts has a page at /expertise/<id>.
export const practiceHref: Record<string, string> = Object.fromEntries(
  Object.keys(practiceDetails).map((id) => [id, `/expertise/${id}`]),
);
