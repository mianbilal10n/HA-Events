/**
 * Generates and downloads an RFC 5545 .ics calendar file for the user's selected event date.
 */
export function downloadEventIcs(params: {
  eventType: string;
  eventDate: string; // YYYY-MM-DD
  eventStyle: string;
  guestCount: string;
  venueOrCity?: string;
}): void {
  if (!params.eventDate) return;

  const cleanDate = params.eventDate.replace(/-/g, '');
  const nextDayDate = new Date(`${params.eventDate}T00:00:00`);
  nextDayDate.setDate(nextDayDate.getDate() + 1);
  const nextDayStr = nextDayDate.toISOString().slice(0, 10).replace(/-/g, '');

  const nowStamp = new Date()
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z');

  const escapeIcs = (val: string) =>
    val.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');

  const summary = `HA Events — ${params.eventType || 'Celebration'}`;
  const description = [
    `Event Type: ${params.eventType}`,
    `Preferred Style: ${params.eventStyle}`,
    `Estimated Guests: ${params.guestCount}`,
    'Planned with HA Events | WhatsApp: +92 310 5484925',
  ].join('\\n');

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//HA Events//Event Planner//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:ha-events-${cleanDate}-${Date.now()}@haevents`,
    `DTSTAMP:${nowStamp}`,
    `DTSTART;VALUE=DATE:${cleanDate}`,
    `DTEND;VALUE=DATE:${nextDayStr}`,
    `SUMMARY:${escapeIcs(summary)}`,
    `DESCRIPTION:${description}`,
    params.venueOrCity ? `LOCATION:${escapeIcs(params.venueOrCity)}` : '',
    'END:VEVENT',
    'END:VCALENDAR',
  ].filter(Boolean);

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `HA-Events-${(params.eventType || 'Celebration').replace(/\s+/g, '-')}-${params.eventDate}.ics`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
