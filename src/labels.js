import { z } from 'zod';

// The app accepts arbitrary label names, each containing a string value.
export function parseLabels(input) {
  return z.record(z.string()).parse(input);
}
