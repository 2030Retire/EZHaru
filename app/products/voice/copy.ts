export const headline = 'Get conversation notes in the format you already use.';
export const setup = 'Structured drafts require desktop processing setup.';

export const proofs = [
  {
    title: 'Draft in your format',
    short: 'Start your review with notes organized under your usual headings.',
    detail: 'Assign a template to a category. With desktop processing set up, the draft can follow those headings after the recording syncs.',
  },
  {
    title: 'File by category',
    short: 'Find uploaded audio and notes in the cloud folder you chose.',
    detail: 'Connect your cloud storage and choose where each category goes. Uploaded audio and notes appear in the assigned folder.',
  },
  {
    title: 'Check the source',
    short: 'Use a transcript timestamp to return to the audio when available.',
    detail: 'Search your synced recordings on desktop. When the transcript has timestamps and the audio is available, select a timestamp to hear that part.',
  },
] as const;

export const example = [
  ['Role', 'Service coordinator'],
  ['Experience discussed', 'Managed the weekly service schedule'],
  ['Next step', 'Confirm availability for a follow-up interview'],
  ['Hiring decision', 'For the interviewer to complete'],
] as const;

export const workflow = [
  ['Set up once', 'Sign in, connect storage, and configure desktop processing for structured drafts.'],
  ['Record', 'Start and stop recording. Change the category when the kind of conversation changes.'],
  ['Let processing run', 'Transcription and upload run automatically when their requirements are met. The configured desktop process can draft the notes after sync.'],
  ['Review', 'Check the draft against the audio and finish any judgment calls yourself.'],
] as const;

export const audiences = [
  ['Hiring interviews', 'Review candidates under the same headings and make the hiring decision yourself.'],
  ['Dealer visits', 'Return to issues, follow-ups, and reference photos when you’re back at your desk.'],
  ['Property showings', 'Review what came up at each property before planning the next visit.'],
] as const;
