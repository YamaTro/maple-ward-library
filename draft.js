import { agency } from "./agency.js";
import { friendlyDate } from "./dates.js";
import { checkDraft, slots } from "./services.js";

export const definition = {
  title: "Review your library card draft",
  choice: "Card pickup time",
  choices: slots,
  key: "slot",
  label: value => value,
  check: checkDraft,
  detail: data => friendlyDate(data.date) + " at " + data.slot,
};

export { openDraft } from "./draft-form.js";
export { agency };
