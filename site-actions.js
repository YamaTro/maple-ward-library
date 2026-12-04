import { libraryDesk, slots } from "./services.js";

export const publicActions = [{
  name: "library_desk",
  description: "Read the Public Library's opening hours, new resident card requirements, fees and pickup times for an ISO service date.",
  inputSchema: { type: "object", properties: { date: { type: "string" } }, required: ["date"], additionalProperties: false },
  execute: libraryDesk,
}];

export const draftAction = {
  name: "library_card_draft",
  description: "Open a Library-owned card draft for a known date and pickup slot. Use only after an explicit request to open the form. Do not ask for personal details.",
  inputSchema: {
    type: "object", properties: { date: { type: "string" }, slot: { type: "string", enum: slots } },
    required: ["date", "slot"], additionalProperties: false,
  },
};

export function registerActions(actions) {
  for (const action of publicActions) actions.register({ ...action, effect: "read" });
}
