const dateFormat = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "long",
  timeZone: "UTC",
});

export function formatArticleDate(iso: string) {
  return dateFormat.format(new Date(iso));
}
