import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import * as z from 'zod';

/**
 * Content the campaign edits most often lives in YAML under src/content/,
 * not in page markup. Adding an endorser or an event is a one-line edit to a
 * data file — no component changes, no layout risk.
 *
 * Note: getCollection() returns entries sorted by id, not by file order, so
 * anything whose sequence matters carries an explicit `order`. The endorsement
 * lists are ordered as they appear on Heather's flyer.
 */

const organizations = defineCollection({
  loader: file('src/content/organizations.yaml'),
  schema: z.object({
    order: z.number(),
    name: z.string(),
    note: z.string(),
  }),
});

const featured = defineCollection({
  loader: file('src/content/featured-endorsers.yaml'),
  schema: z.object({
    order: z.number(),
    name: z.string(),
    role: z.string(),
    /** Featured on the home page preview as well as the endorsements page. */
    home: z.boolean().default(true),
  }),
});

const supporters = defineCollection({
  loader: file('src/content/supporters.yaml'),
  schema: z.object({
    order: z.number(),
    name: z.string(),
    /** Title or neighborhood, shown after the name. */
    role: z.string(),
  }),
});

const events = defineCollection({
  loader: file('src/content/events.yaml'),
  schema: z.object({
    /** Short display date, e.g. "Sep 12". */
    date: z.string(),
    /** ISO date, used only to sort and to drop past events. */
    on: z.coerce.date(),
    title: z.string(),
  }),
});

const priorities = defineCollection({
  loader: file('src/content/priorities.yaml'),
  schema: z.object({
    num: z.string(),
    title: z.string(),
    /** Short version, used on the home page preview. */
    summary: z.string(),
    /** Long version, used on the priorities page. */
    body: z.string(),
    points: z.array(z.string()),
    /** Only the first three appear on the home page. */
    home: z.boolean().default(false),
  }),
});

export const collections = { organizations, featured, supporters, events, priorities };
