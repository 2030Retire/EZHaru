export const headline = 'Recording, transcription, summary — that’s where it starts, not where it ends.';
export const subheadline = 'The write-up happens on its own. Your AI reads it. Your AI uses it.';
export const catalogLine = 'From recording to a write-up your own AI can use.';
export const catalogLineKo = '녹음에서 문서 정리까지, 내 AI가 읽고 쓸 수 있는 기록으로.';
export const introduction = 'Record on your phone, check the details on your PC, and keep the records in your own cloud folders. Connect a compatible AI tool through MCP to use those records in your next report, follow-up, or study session.';
export const reportExample = {
  prompt: 'Read this week’s site visits and draft the monthly report.',
  context: 'With your synced recordings connected, your AI can pull in the field notes. Check the important details against the original audio before sharing the draft.',
};
export const setup = 'Structured drafts require desktop processing setup.';

export const proofs = [
  {
    title: 'Capture on your phone',
    short: 'Keep the conversation and the moments you flagged together.',
    detail: 'Record conversations, mark a moment, or take a reference photo during the recording.',
  },
  {
    title: 'Draft in your format',
    short: 'Start your review with notes organized under your usual headings.',
    detail: 'Assign a template to a category. With desktop processing set up, the draft can follow those headings after the recording syncs.',
  },
  {
    title: 'Keep records in your drive',
    short: 'Find uploaded audio and notes in the cloud folder you chose.',
    detail: 'Connect your cloud storage and choose where each category goes. Uploaded audio and notes appear in the assigned folder.',
  },
  {
    title: 'Check the source on your PC',
    short: 'Use a transcript timestamp to return to the audio when available.',
    detail: 'Search your synced recordings on desktop. When the transcript has timestamps and the audio is available, select a timestamp to hear that part.',
  },
  {
    title: 'Bring the records into your AI',
    short: 'Use your synced records in the AI tool you’ve connected.',
    detail: 'Connect a compatible AI tool through MCP to find and read recordings synced to your PC. Use them as source material for work you direct.',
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
