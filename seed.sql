
-- Create the table
create table if not exists fortune_master (
  id uuid default gen_random_uuid() primary key,
  ilju text not null,
  mbti text not null,
  analysis_data jsonb not null
);

-- Insert dummy data
insert into fortune_master (ilju, mbti, analysis_data)
values
  ('갑자', 'ENTJ', '{
    "title": "The Ambition of the Blue Rat",
    "summary": "You are a born leader with the wisdom of the Rat. Your ENTJ drive combined with the intelligence of the Gap-Ja star makes you unstoppable.",
    "love_style": "Passionate but controlling. You need a partner who can keep up with your pace but also ground you.",
    "wealth_luck": "Great potential for wealth through strategic leadership and innovation.",
    "solution": "Learn to listen to others and practice patience. Your quick wit is an asset, but calculated moves win the war."
  }');
