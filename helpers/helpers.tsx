function calcDaysDifferent(date: string): number {
  const today = new Date().getTime();
  const pickedTime = new Date(date).getTime();
  const diffrent = today - pickedTime;
  const daysDiffrent = Math.floor(diffrent / (1000 * 60 * 60 * 24));

  return daysDiffrent;
}

export function dateFormater(date: string): string {
  if (!date) return "";

  const formattedDate = new Intl.DateTimeFormat("en-Us", {
    year: "numeric",
    day: "numeric",
    month: "short",
  }).format(new Date(date));

  const renderedDate = dateDisplay(formattedDate);

  return renderedDate;
}

export function dateDisplay(date: string): string {
  const daysDiffrent = calcDaysDifferent(date);

  let renderedDate;

  if (daysDiffrent === 0) {
    renderedDate = "Today";
  } else if (daysDiffrent === -1) {
    renderedDate = "Tomorrow";
  } else if (daysDiffrent === 1) {
    renderedDate = "Yesterday";
  } else if (daysDiffrent >= 2 && daysDiffrent <= 7) {
    renderedDate = new Date(date).toLocaleDateString("en", {
      weekday: "long",
    });
  } else {
    renderedDate = date;
  }

  return renderedDate;
}

export function firstLetterCapitalizer(word: string): string {
  const capitalized = word.charAt(0).toUpperCase() + word.slice(1);
  return capitalized;
}
