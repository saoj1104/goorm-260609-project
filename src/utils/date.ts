export const toDateStr = (date: Date) => date.toISOString().split('T')[0];

export const formatDisplayDate = (dateStr: string) => {
  const [year, month, day] = dateStr.split('-');
  return `${year}.${month}.${day}`;
};

export const getWeekdayLabel = (dateStr: string) => {
  const labels = ['일', '월', '화', '수', '목', '금', '토'];
  return labels[new Date(dateStr).getDay()];
};

export const addDays = (dateStr: string, days: number) => {
  const date = new Date(dateStr);
  date.setDate(date.getDate() + days);
  return toDateStr(date);
};

export const formatTime = (isoString: string) => {
  const date = new Date(isoString);
  const hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, '0');
  const period = hours < 12 ? '오전' : '오후';
  const displayHour = hours % 12 || 12;
  return `${period} ${displayHour}:${minutes}`;
};
