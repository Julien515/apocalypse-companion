// Rule helpers are deliberately limited to validated, source-confirmed procedures.
// Unknown or incomplete procedures must remain manual until checked against the rulebook.
export function d3FromD6(d6: number): number {
  if (!Number.isInteger(d6) || d6 < 1 || d6 > 6) throw new Error('D6 must be between 1 and 6');
  return Math.ceil(d6 / 2);
}
export function roundUp(value: number): number { return Math.ceil(value); }
export function clampModifiedRoll(value: number): number { return Math.max(1, value); }
export function rollMeetsTarget(roll: number, target: number, sides: 6 | 12): boolean {
  if (!Number.isInteger(roll) || roll < 1 || roll > sides) throw new Error(`Roll must be between 1 and ${sides}`);
  if (roll === 1) return false;
  if (roll === sides) return true;
  return roll >= target;
}
export const documentedPhases = ['initiative','orders','action','damage'] as const;
export const documentedOrders = ['Avance','Assaut','Tir Ajusté'] as const;
