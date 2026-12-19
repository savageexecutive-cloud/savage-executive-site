/**
 * The Briefing, Field Notes format: one real moment from Steve's week,
 * one thing to try, and one question. Matches the issues scheduled in Kit
 * for Jan to Mar 2027, so later issues read as the same newsletter.
 */
export interface FieldNote {
  title: string;
  opening: string;
  oneThing: string;
  question: string;
  scripture?: string;
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const label = (t: string) =>
  `<p style="font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: #C8A55C; font-weight: 600; margin: 0 0 8px 0;">${t}</p>`;

export function isFieldNote(body: unknown): body is FieldNote {
  const b = body as Partial<FieldNote> | null;
  return Boolean(
    b &&
      typeof b.title === "string" && b.title.trim() &&
      typeof b.opening === "string" && b.opening.trim() &&
      typeof b.oneThing === "string" && b.oneThing.trim() &&
      typeof b.question === "string" && b.question.trim()
  );
}

export function fieldNoteSubject(note: FieldNote): string {
  return `${note.title.trim()} | The Briefing`;
}

export function fieldNoteHtml(note: FieldNote, siteUrl: string): string {
  return `<div style="font-family: Georgia, 'Times New Roman', serif; max-width: 580px; margin: 0 auto; color: #1a1a1a; line-height: 1.7;">
<table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 28px;"><tbody><tr><td><span style="font-size: 11px; letter-spacing: 0.15em; text-transform: uppercase; color: #C8A55C; font-weight: 600;">The Briefing</span><span style="font-size: 11px; color: #bbb;">&nbsp;&nbsp;|&nbsp;&nbsp;Savage Executive</span></td></tr></tbody></table>
<h2 style="font-size: 24px; font-weight: bold; color: #111; margin: 0 0 20px 0; line-height: 1.3;">${esc(note.title)}</h2>
<p style="font-size: 16px; color: #333; margin-bottom: 28px;">${esc(note.opening)}</p>
<div style="margin-bottom: 28px; padding: 20px 24px; background-color: #faf8f4; border-left: 3px solid #C8A55C;">${label("One Thing to Try")}<p style="font-size: 15px; color: #333; margin: 0;">${esc(note.oneThing)}</p></div>
${label("A Question for Your Week")}<p style="font-size: 16px; color: #111; margin: 0 0 24px 0; font-style: italic;">${esc(note.question)}</p>
${note.scripture ? `<p style="font-size: 14px; color: #666; margin: 0 0 24px 0;">${esc(note.scripture)}</p>` : ""}
<p style="font-size: 15px; color: #333; margin: 0 0 4px 0;">Hit reply and tell me. I read every one.</p>
<p style="font-size: 15px; color: #333; margin: 0 0 32px 0;">Steve</p>
<hr style="border: none; border-top: 1px solid #e5e5e5; margin: 0 0 24px 0;">
${label("From the Podcast")}<p style="font-size: 13px; color: #888; margin: 0 0 8px 0;">The Savage Executive Podcast</p>
<p style="margin: 0 0 32px 0;"><a href="https://podcasts.apple.com/us/podcast/savage-executive-podcast/id1811171361" style="font-size: 13px; color: #C8A55C; text-decoration: none; margin-right: 16px;">Apple Podcasts</a> <a href="https://open.spotify.com/show/2t9V7W1MohExbvUB0KhTzp" style="font-size: 13px; color: #C8A55C; text-decoration: none; margin-right: 16px;">Spotify</a> <a href="https://www.youtube.com/@SavageExecutive/podcasts" style="font-size: 13px; color: #C8A55C; text-decoration: none;">YouTube</a></p>
<hr style="border: none; border-top: 1px solid #e5e5e5; margin: 0 0 24px 0;">
<p style="font-size: 13px; color: #999; line-height: 1.6;">You're receiving The Briefing because you subscribed at <a href="${siteUrl}" style="color: #C8A55C;">savageexecutive.com</a>. Weekly insights for leaders who build to last.</p>
</div>`;
}
