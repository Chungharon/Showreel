// Past events shown in "Welcome to the table". Everything here is placeholder
// copy — replace titles, dates, descriptions, credits, photos and videos.
//
// video.src: an .mp4/.webm URL. Put small files in /public/video/ or, better
// for big files, use a video host (Cloudinary, Mux, Bunny, Vimeo direct link…)
// and paste the file URL. Leave it '' to show the poster with "Video soon".

export type Credit = { role: string; name: string }

export type PastEvent = {
  slug: string
  title: string
  edition: string
  date: string
  venue: string
  cover: string
  video: { src: string; poster: string }
  about: string
  details: string
  images: { src: string; alt: string }[]
  credits: Credit[]
}

export const pastEvents: PastEvent[] = [
  {
    slug: 'usiku',
    title: 'Usiku',
    edition: 'Edition 00',
    date: 'Date TBA',
    venue: 'Venue, Nairobi',
    cover: '/image/event/dj.jpg',
    video: { src: '', poster: '/image/event/dj.jpg' },
    about:
      'The night it started: a long table, a borrowed sound system and a rail of pieces from five Nairobi makers.',
    details:
      'Placeholder: describe what the event was about — who showed work, what was on the rails, the music, the food, and the moment people still talk about.',
    images: [
      { src: '/image/event/dj.jpg', alt: 'DJ playing a set' },
      { src: '/image/event/crowd.jpg', alt: 'Guests gathered around the table' },
      { src: '/image/event/dancer.jpg', alt: 'Dancer under red light' },
      { src: '/image/img01.jpg', alt: 'Crowd dancing' },
    ],
    credits: [
      { role: 'Stylist', name: 'Name Surname' },
      { role: 'Photography', name: 'Name Surname' },
      { role: 'Music', name: 'Name Surname' },
      { role: 'Models', name: 'Name Surname, Name Surname' },
      { role: 'Creators', name: 'Brand, Brand, Brand' },
    ],
  },
  {
    slug: 'mchanga',
    title: 'Mchanga',
    edition: 'Lookbook shoot',
    date: 'Date TBA',
    venue: 'Studio, Nairobi',
    cover: '/image/event/model.jpg',
    video: { src: '', poster: '/image/event/model.jpg' },
    about:
      'A day on red sand with the first drop — pleats, cobalt and bare light, styled for the pop-up lookbook.',
    details:
      'Placeholder: describe the shoot — the idea behind the set, the styling choices and the pieces each model wore.',
    images: [
      { src: '/image/event/model.jpg', alt: 'Model in the pleated coat on sand' },
      { src: '/image/event/coat-detail.jpg', alt: 'Pleat detail' },
      { src: '/image/event/sandals.jpg', alt: 'Cobalt sandals on sand' },
    ],
    credits: [
      { role: 'Stylist', name: 'Name Surname' },
      { role: 'Photography', name: 'Name Surname' },
      { role: 'Set design', name: 'Name Surname' },
      { role: 'Models', name: 'Name Surname' },
      { role: 'Creators', name: 'Brand, Brand' },
    ],
  },
  {
    slug: 'rangi',
    title: 'Rangi',
    edition: 'Edition 01 preview',
    date: 'Date TBA',
    venue: 'Venue, Nairobi',
    cover: '/image/event/dancer.jpg',
    video: { src: '', poster: '/image/event/dancer.jpg' },
    about: 'Colour, sweat and a dance floor that did not empty until the lights came on.',
    details:
      'Placeholder: describe the night — the line-up, the creators who showed, and what people took home.',
    images: [
      { src: '/image/event/dancer.jpg', alt: 'Dancer under red light' },
      { src: '/image/img02.jpg', alt: 'Performer on stage' },
      { src: '/image/event/crowd.jpg', alt: 'Guests celebrating' },
    ],
    credits: [
      { role: 'Stylist', name: 'Name Surname' },
      { role: 'Photography', name: 'Name Surname' },
      { role: 'Music', name: 'Name Surname' },
      { role: 'Models', name: 'Name Surname' },
    ],
  },
]

export function getPastEvent(slug: string) {
  return pastEvents.find((e) => e.slug === slug)
}
