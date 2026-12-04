const parseTimeToMinutes = (timeString) => {
  const [hours, minutes] = timeString.split(':').map(Number);
  return hours * 60 + minutes;
};

const isMeetingWithinWorkday = (workStart, workEnd, meetingStart, durationMinutes) => {
  const startOfDay = parseTimeToMinutes(workStart);
  const endOfDay = parseTimeToMinutes(workEnd);
  const startOfMeeting = parseTimeToMinutes(meetingStart);
  const endOfMeeting = startOfMeeting + durationMinutes;

  return startOfMeeting >= startOfDay && endOfMeeting <= endOfDay;
};

isMeetingWithinWorkday('08:00', '17:30', '14:00', 90);
isMeetingWithinWorkday('8:0', '10:0', '8:0', 120);
isMeetingWithinWorkday('08:00', '14:30', '14:00', 90);
isMeetingWithinWorkday('14:00', '17:30', '08:0', 90);
isMeetingWithinWorkday('8:00', '17:30', '08:00', 900);
