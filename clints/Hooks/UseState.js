export default function getTodayAndNextWeek() {
  const today = new Date();
  const nextWeek = new Date();
  nextWeek.setDate(today.getDate() + 7);
  const formatDate = (date) => {
    return date.toISOString().split('T')[0];
  };
  return {
    today: formatDate(today),
    nextWeek: formatDate(nextWeek)
  };
}


