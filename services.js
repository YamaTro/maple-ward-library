import { validDate } from "./dates.js";
import { partners } from "./agency.js";

export const hours = { opens: "10:00", closes: "17:00", days: "Daily" };
export const slots = ["10:05", "10:35", "11:05", "11:35", "14:05", "15:05"];
export const card = { fee: 0, minutes: 10, documents: ["Resident Certificate", "Photo ID"] };

export function libraryDesk({ date }) {
  if (!validDate(date)) return { ok: false, reason: "Choose a valid service date." };
  return {
    ok: true, date, ...hours, ...card, slots, firstMorningSlot: slots[0],
    agencies: Object.fromEntries(Object.entries(partners).map(([id, peer]) => [id, peer.base])),
  };
}

export function checkDraft({ date, slot }) {
  if (!validDate(date) || !slots.includes(slot)) {
    return { ok: false, reason: "Choose a valid date and a listed collection time." };
  }
  return { ok: true, date, slot, documents: card.documents };
}
