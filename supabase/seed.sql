-- =============================================================================
-- Exora Events — Initial Seed Data
-- Run this right after supabase/schema.sql in the Supabase SQL Editor.
-- Re-running is safe (existing rows are left untouched via ON CONFLICT DO NOTHING).
-- =============================================================================

insert into public.site_settings (
  id,
  name,
  url,
  city,
  email,
  phone,
  whatsapp,
  whatsapp_message,
  delivery_time,
  instagram_handle,
  instagram_url,
  facebook_label,
  facebook_url,
  youtube_label,
  youtube_url,
  social_links,
  logo_dark_url,
  logo_light_url,
  logo_animation_url,
  og_image_url,
  hero_video_url,
  hero_video_poster_url,
  hero_video_title,
  hero_featured_reel_id,
  seo_title,
  seo_description,
  seo_og_alt,
  nav_items,
  nav_cta,
  hero_headline,
  hero_subline,
  hero_primary_cta,
  hero_secondary_cta,
  occasions,
  reels_heading,
  reels_intro,
  reels_placeholder_note,
  how_heading,
  how_steps,
  why_heading,
  why_vertical,
  why_story,
  why_music,
  why_delivery,
  packages_heading,
  packages_intro,
  vision_heading,
  vision_intro,
  vision_available_label,
  vision_coming_soon_label,
  faq_heading,
  faq_intro,
  faq_cta,
  faq_review_label,
  form_heading,
  form_intro,
  form_submit,
  form_success_title,
  form_success_text,
  form_success_cta,
  form_again,
  footer_line
) values (
  1,
  'Exora Events',
  'https://exoraevents.com',
  'Mumbai',
  'hello@exoraevents.com',
  '+91 98765 43210',
  '+91 98765 43210',
  'Hi Exora Events, I would like to book a reel shoot for my function.',
  '48 hours',
  '@exoraevents',
  'https://www.instagram.com/exoraevents',
  'Facebook',
  'https://www.facebook.com/exoraevents',
  'YouTube',
  '',
  '[]'::jsonb,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  'Exora Events | Wedding and function reels',
  'Wedding and function reels, shot vertically and edited to share. Haldi, mehendi, sangeet, wedding, reception and more.',
  'Exora Events. Your moments, reel ready.',
  '[
    { "label": "Reels", "href": "#reels" },
    { "label": "How it works", "href": "#how-it-works" },
    { "label": "Packages", "href": "#packages" },
    { "label": "Our vision", "href": "#vision" },
    { "label": "FAQ", "href": "#faq" }
  ]'::jsonb,
  'Book a Reel',
  '["Your moments,", "*reel* ready."]'::jsonb,
  'Wedding and function reels, shot and edited to share.',
  'Book on WhatsApp',
  'Watch our reels',
  '["Haldi", "Mehendi", "Sangeet", "Wedding", "Reception", "Engagement", "Birthday"]'::jsonb,
  'Press play on the *celebration*',
  'Swipe through, then tap any reel to watch it full screen with sound.',
  'This reel is on its way.',
  'From first message to *final cut*',
  '[
    {
      "id": "book",
      "title": "Book",
      "text": "Message us on WhatsApp with your function, date and city. We confirm whether we are free."
    },
    {
      "id": "plan",
      "title": "Plan",
      "text": "Tell us the rituals, people and little details that matter, and the mood you want. We build the shoot around them."
    },
    {
      "id": "shoot",
      "title": "Shoot",
      "text": "We film your function vertically from the first frame, so every shot is made for the phone screen."
    },
    {
      "id": "receive",
      "title": "Receive",
      "text": "Your finished reel arrives within 48 hours, edited and ready to post."
    }
  ]'::jsonb,
  'Made for the screen *everyone* is holding',
  '{
    "title": "Vertical-first shooting",
    "text": "We frame for 9:16 while filming. Nothing gets cropped out later to make it fit."
  }'::jsonb,
  '{
    "title": "Story-led editing",
    "text": "Each reel has a beginning, a build and a finish, not just a string of pretty clips.",
    "beats": ["Arrival", "Ritual", "Dance", "Farewell"]
  }'::jsonb,
  '{
    "title": "Music-matched cuts",
    "text": "Every cut lands on the beat of your track."
  }'::jsonb,
  '{
    "title": "Delivery in",
    "text": "From the end of your shoot to a reel you can share."
  }'::jsonb,
  'Choose how much to *remember*',
  'Pick the closest fit. We settle the details together on WhatsApp.',
  'Today reels. Tomorrow, your *entire celebration*.',
  'Reel shooting is the one service we offer right now. This is where we are headed next.',
  'Available now',
  'Coming soon',
  'Before you *book*',
  'Asking something else? Message us and a person will reply.',
  'Ask on WhatsApp',
  'Draft answer, to be reviewed',
  'Tell us the *date*',
  'Fill this in to save your enquiry and open WhatsApp with your details already written.',
  'Send & Open WhatsApp',
  'Your enquiry is ready',
  'WhatsApp should have opened with your details. Press send there to reach us. If it did not open, use the button below.',
  'Open WhatsApp',
  'Edit my details',
  'Wedding and function reels, shot and edited to share.'
)
on conflict (id) do nothing;

insert into public.reels (id, title, video_url, poster_url, scene, is_featured_hero, is_active, sort_order) values
  ('reel-1', 'Haldi',      '/reels/reel-1.mp4', '/reels/reel-1.jpg', 'haldi',      true,  true, 1),
  ('reel-2', 'Mehendi',    '/reels/reel-2.mp4', '/reels/reel-2.jpg', 'mehendi',    false, true, 2),
  ('reel-3', 'Sangeet',    '/reels/reel-3.mp4', '/reels/reel-3.jpg', 'sangeet',    false, true, 3),
  ('reel-4', 'Wedding',    '/reels/reel-4.mp4', '/reels/reel-4.jpg', 'wedding',    false, true, 4),
  ('reel-5', 'Reception',  '/reels/reel-5.mp4', '/reels/reel-5.jpg', 'reception',  false, true, 5),
  ('reel-6', 'Engagement', '/reels/reel-6.mp4', '/reels/reel-6.jpg', 'engagement', false, true, 6)
on conflict (id) do nothing;

insert into public.packages (id, name, summary, price, inclusions, cta, message, is_active, sort_order) values
  (
    'single-function',
    'Single Function',
    'For one event: a haldi, a sangeet, a birthday.',
    '₹7,999',
    '["Up to 4 hours of vertical coverage", "1 edited highlight reel (45–60 sec)", "Music-matched cuts & colour grading", "1 round of edits included"]'::jsonb,
    'Book Single Function',
    'Hi Exora Events, I am interested in the Single Function reel package. My function is on ',
    true,
    1
  ),
  (
    'wedding-day',
    'Wedding Day',
    'For the day you both say yes.',
    '₹14,999',
    '["Full-day vertical wedding coverage", "2 edited highlight reels (60 sec each)", "Priority delivery within 48 hours", "2 rounds of edits included"]'::jsonb,
    'Book Wedding Day',
    'Hi Exora Events, I am interested in the Wedding Day reel package. Our wedding is on ',
    true,
    2
  ),
  (
    'full-celebration',
    'Full Celebration',
    'For every function, start to finish.',
    '₹29,999',
    '["Haldi, Mehendi, Sangeet, Wedding & Reception", "Up to 5 vertical reels + same-day teaser", "Dedicated on-site reel director", "2 rounds of edits per reel"]'::jsonb,
    'Book Full Celebration',
    'Hi Exora Events, I am interested in the Full Celebration reel package. Our functions are from ',
    true,
    3
  )
on conflict (id) do nothing;

insert into public.services (id, name, description, status, is_active, sort_order) values
  ('reel-shooting',      'Reel Shooting',      'Weddings and functions, shot and edited as vertical reels.', 'available',   true, 1),
  ('planning',           'Planning',           'Timelines, budgets and the running order.',                  'coming-soon', true, 2),
  ('decor',              'Decor',              'Mandaps, flowers, lighting and styling.',                    'coming-soon', true, 3),
  ('vendor-management',  'Vendor Management',  'One contact for everyone working on your event.',            'coming-soon', true, 4),
  ('end-to-end-wedding', 'End-to-End Weddings','The whole celebration, in one pair of hands.',               'coming-soon', true, 5)
on conflict (id) do nothing;

insert into public.faqs (id, question, answer, needs_review, is_active, sort_order) values
  (
    'faq-1',
    'How early should we book?',
    'We suggest booking 2 to 4 weeks ahead, and earlier in peak wedding season. If your date is close, message us anyway and we will tell you if we are free.',
    false, true, 1
  ),
  (
    'faq-2',
    'What do you need from us before the shoot?',
    'The venue, the timings, a contact person on the day and a short list of moments you do not want missed. Reference reels you like are helpful too.',
    false, true, 2
  ),
  (
    'faq-3',
    'When will we get our reel?',
    'Within 48 hours of the shoot, delivered straight to you in full quality and ready to share.',
    false, true, 3
  ),
  (
    'faq-4',
    'Can we choose the music and ask for changes?',
    'Yes, send us the track you have in mind before we edit. Your package includes up to 2 rounds of revisions.',
    false, true, 4
  ),
  (
    'faq-5',
    'Do you travel outside your city?',
    'We are based in Mumbai. For destination weddings and functions elsewhere, travel and stay are billed at actuals.',
    false, true, 5
  ),
  (
    'faq-6',
    'Do you plan or manage weddings as well?',
    'Not yet. Today we only shoot and edit reels. Planning, decor and full wedding management are coming soon.',
    false, true, 6
  )
on conflict (id) do nothing;
