export const isEventPassed = (eventDate: Date): boolean => {
  return eventDate.getTime() < Date.now();
};
