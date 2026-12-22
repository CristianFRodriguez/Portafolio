import scholar from "./scholar.json";

export { scholar };

export const scholarDate = new Date(scholar.actualizado).toLocaleDateString("en-US", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
