/**
 * The monthly plans on Services. "Request a Quote" sends the visitor to
 * /?plan=<name>#contact, and the form there writes the plan into the message.
 */
export const PLAN_NAMES = ['Essentials', 'Growth', 'Enterprise'] as const

export type PlanName = (typeof PLAN_NAMES)[number]
