// Tells OpenAI that an enquiry was sent, so Ads Manager can count which ChatGPT ad it came from.
//
// OpenAI's pixel can read email addresses and phone numbers out of forms and send them as hashes ("automatic advanced
// matching", a setting on OpenAI's side that is on by default). The privacy policy promises that form input does not go to
// advertisers, so the pixel never runs in the page itself: after a form was sent it loads in a hidden frame
// (public/openai-lead.html), an empty page of this site. There it finds no form, only the click ID in its own address.
import { OPENAI_PIXEL_ID } from './analytics';
import { allows } from './consent';
import { adClick } from './source';

export function reportLead() {
  if (!OPENAI_PIXEL_ID || !allows('openai')) return;
  // Only the live site: localhost and preview URLs would count test messages.
  if (location.hostname !== 'www.karatitsyn.com') return;
  const query = new URLSearchParams({ pixel: OPENAI_PIXEL_ID });
  const click = adClick();
  if (click) query.set('oppref', click);
  const frame = document.createElement('iframe');
  frame.hidden = true;
  frame.title = 'Conversion';
  frame.referrerPolicy = 'no-referrer'; // which page the form was on is not OpenAI's business
  frame.src = `/openai-lead.html?${query}`;
  document.body.append(frame);
}
