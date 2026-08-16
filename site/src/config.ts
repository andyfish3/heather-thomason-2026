/**
 * Campaign-wide settings.
 *
 * Everything the design handoff flagged as unresolved lives here, in one file,
 * so the campaign can fill it in without touching page markup. Items marked
 * TODO must be confirmed before the site goes public.
 */

export const site = {
  name: 'Heather Thomason',
  office: 'Santa Monica Rent Control Board',
  officeShort: 'Rent Control Board · Santa Monica',
  electionDate: 'November 3, 2026',
  year: '2026',
  description:
    'Heather Thomason is running for the Santa Monica Rent Control Board — a Sunset Park mother and 16-year renter defending rent-controlled housing and the stability it gives our neighbors.',
};

export const contact = {
  /** TODO: confirm the campaign's public inbox. */
  email: 'info@heatherthomason.com',
  /** TODO: replace with real profiles, or set to null to hide the pill. */
  instagram: null as string | null,
  facebook: null as string | null,
};

export const legal = {
  /**
   * TODO (BLOCKING): the committee's FPPC ID number. California requires this
   * disclaimer site-wide and on every paid digital asset. Confirm the exact
   * wording with the campaign treasurer before publishing.
   */
  fppcId: null as string | null,
  committeeName: 'Heather Thomason for Rent Control Board 2026',
};

export const donate = {
  /**
   * TODO (BLOCKING): the campaign's payment processor. Use ActBlue, Anedot, or
   * eFundraising Connections — they capture the name, address, occupation, and
   * employer that California requires. Do not hand-roll payment collection.
   *
   * When set, the donate form posts the chosen amount straight through to the
   * processor. While null, the form captures intent via Netlify Forms and tells
   * the visitor the campaign will follow up.
   */
  processorUrl: null as string | null,
  /** Query parameter the processor expects for a preset amount, e.g. 'amount'. */
  amountParam: 'amount',
  /**
   * TODO: confirm the current Santa Monica per-person, per-election limit and
   * replace 'Max'. Leaving it as a word is deliberate — do not invent a figure.
   */
  amounts: ['$25', '$50', '$100', '$250', '$500', 'Max'],
};

/** Assembled FPPC disclaimer. Falls back to a visible placeholder until set. */
export function fppcLine(): string {
  const id = legal.fppcId ? `FPPC ID# ${legal.fppcId}` : 'FPPC ID# [add]';
  return `Paid for by ${legal.committeeName} · ${id}`;
}
