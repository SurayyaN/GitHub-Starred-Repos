export const GetBackdatedDate = (date, days) => {
  date.setUTCDate(date.getUTCDate() - days);
  return date.toISOString().split("T")[0];
};
