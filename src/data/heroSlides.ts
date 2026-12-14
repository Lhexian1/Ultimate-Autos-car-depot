export interface HeroSlide {
  id: number;
  headline: string;
  description: string;
  accentWord?: string;
}

export const HERO_TYPING_TIMING = {
  typingMs: 54,
  headlinePauseMs: 700,
  descriptionRevealMs: 420,
  readingPauseMs: 2750,
  deletingMs: 30,
  transitionMs: 300,
} as const;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    headline: 'DRIVE HOME SOMETHING EXCEPTIONAL.',
    description:
      'Discover quality foreign and locally used vehicles selected to help you find the right car for your lifestyle.',
    accentWord: 'EXCEPTIONAL.',
  },
  {
    id: 2,
    headline: 'YOUR NEXT CAR STARTS HERE.',
    description:
      'From everyday comfort to executive luxury, explore vehicle options that match your taste and ambitions.',
    accentWord: 'STARTS HERE.',
  },
  {
    id: 3,
    headline: 'MORE THAN A CAR. A BETTER DRIVE.',
    description:
      'Find a vehicle that brings together style, comfort, performance and the experience you deserve.',
    accentWord: 'BETTER DRIVE.',
  },
  {
    id: 4,
    headline: 'THE ROAD TO YOUR DREAM CAR BEGINS HERE.',
    description:
      'Explore a world of foreign and locally used vehicles and take the next step towards owning your ideal ride.',
    accentWord: 'DREAM CAR',
  },
  {
    id: 5,
    headline: 'FIND THE DRIVE THAT DEFINES YOU.',
    description:
      'Your personality deserves a vehicle to match. Discover options that complement your lifestyle.',
    accentWord: 'DEFINES YOU.',
  },
  {
    id: 6,
    headline: 'QUALITY YOU CAN DRIVE HOME.',
    description:
      'Explore available vehicle options and let our team help you make your next car purchase a memorable experience.',
    accentWord: 'QUALITY',
  },
  {
    id: 7,
    headline: 'YOUR DREAM RIDE IS WORTH THE SEARCH.',
    description:
      'Whether you desire sophistication, versatility or everyday convenience, your next vehicle could be waiting here.',
    accentWord: 'DREAM RIDE',
  },
  {
    id: 8,
    headline: 'ARRIVE WITH CONFIDENCE.',
    description:
      'Discover vehicles that combine impressive styling, comfort and the presence you want on every journey.',
    accentWord: 'CONFIDENCE.',
  },
  {
    id: 9,
    headline: 'WHERE GREAT CARS MEET GREAT CHOICES.',
    description:
      'Explore foreign and locally used vehicles with a team ready to assist you throughout your search.',
    accentWord: 'GREAT CHOICES.',
  },
  {
    id: 10,
    headline: 'MAKE EVERY JOURNEY COUNT.',
    description:
      'Find a vehicle that makes your everyday movement more comfortable, convenient and enjoyable.',
    accentWord: 'COUNT.',
  },
  {
    id: 11,
    headline: 'THE RIGHT CAR CHANGES EVERYTHING.',
    description:
      'A better commute, a more comfortable journey and a drive that feels right. Start exploring today.',
    accentWord: 'EVERYTHING.',
  },
  {
    id: 12,
    headline: 'YOUR LIFESTYLE. YOUR KIND OF DRIVE.',
    description:
      'From practical everyday vehicles to premium automotive experiences, discover options that suit your needs.',
    accentWord: 'KIND OF DRIVE.',
  },
  {
    id: 13,
    headline: 'STEP INTO YOUR NEXT AUTOMOTIVE EXPERIENCE.',
    description:
      'Explore a selection of foreign and locally used cars and discover what your next drive could look like.',
    accentWord: 'AUTOMOTIVE EXPERIENCE.',
  },
  {
    id: 14,
    headline: 'GOOD TASTE DESERVES GREAT CARS.',
    description:
      'Find a vehicle that reflects your standards, matches your preferences and gets you excited about the road ahead.',
    accentWord: 'GREAT CARS.',
  },
  {
    id: 15,
    headline: 'DISCOVER THE JOY OF YOUR NEXT DRIVE.',
    description:
      'Your next vehicle search should be exciting. Let us help you explore the possibilities.',
    accentWord: 'NEXT DRIVE.',
  },
  {
    id: 16,
    headline: 'EVERY GREAT JOURNEY STARTS WITH THE RIGHT CAR.',
    description:
      'Find a vehicle suited to your everyday needs, personal style and future adventures.',
    accentWord: 'RIGHT CAR.',
  },
  {
    id: 17,
    headline: 'DRIVE YOUR AMBITION FORWARD.',
    description:
      'Discover vehicles that complement your progress and make every arrival feel special.',
    accentWord: 'FORWARD.',
  },
  {
    id: 18,
    headline: 'THE CAR YOU WANT. THE EXPERIENCE YOU DESERVE.',
    description:
      'Enjoy a more straightforward vehicle search with helpful assistance from our team.',
    accentWord: 'YOU DESERVE.',
  },
  {
    id: 19,
    headline: 'ELEVATE THE WAY YOU MOVE.',
    description:
      'Explore vehicles that bring together elegance, comfort and the freedom to go further.',
    accentWord: 'ELEVATE',
  },
  {
    id: 20,
    headline: 'FIND YOUR PERFECT ROAD COMPANION.',
    description:
      'From city drives to longer journeys, discover vehicle options designed around the way you live.',
    accentWord: 'ROAD COMPANION.',
  },
  {
    id: 21,
    headline: 'YOUR NEXT UPGRADE IS CALLING.',
    description:
      'Ready for something different? Explore foreign and locally used cars that could be your next big move.',
    accentWord: 'UPGRADE',
  },
  {
    id: 22,
    headline: 'MAKE ROOM FOR SOMETHING BETTER.',
    description:
      'Discover your next vehicle and take another step towards the comfort, style and convenience you desire.',
    accentWord: 'SOMETHING BETTER.',
  },
  {
    id: 23,
    headline: 'EXPERIENCE THE DIFFERENCE OF A GREAT DRIVE.',
    description:
      'Your search for a vehicle begins with the right options and the right people to guide you.',
    accentWord: 'GREAT DRIVE.',
  },
  {
    id: 24,
    headline: 'NOT JUST ANOTHER CAR PURCHASE.',
    description:
      'Make your next vehicle search count with personalised assistance and a range of options to explore.',
    accentWord: 'CAR PURCHASE.',
  },
  {
    id: 25,
    headline: 'FIND THE CAR THAT FEELS LIKE YOURS.',
    description:
      'Your preferences matter. Tell us what you are looking for and let us help you explore your options.',
    accentWord: 'LIKE YOURS.',
  },
  {
    id: 26,
    headline: 'BIG DREAMS DESERVE GREAT DRIVES.',
    description:
      "Whether you're upgrading or buying your first car, discover possibilities worth getting excited about.",
    accentWord: 'GREAT DRIVES.',
  },
  {
    id: 27,
    headline: 'FROM OUR COLLECTION TO YOUR DRIVEWAY.',
    description:
      'Explore available vehicles and take the next step towards driving home your preferred choice.',
    accentWord: 'YOUR DRIVEWAY.',
  },
  {
    id: 28,
    headline: 'YOUR SEARCH. YOUR CHOICE. YOUR NEXT DRIVE.',
    description:
      "Browse available options, compare your preferences and connect with our team when you're ready.",
    accentWord: 'YOUR NEXT DRIVE.',
  },
  {
    id: 29,
    headline: 'LET YOUR NEXT ARRIVAL MAKE A STATEMENT.',
    description:
      'Discover vehicles with the style, presence and comfort to make every journey feel different.',
    accentWord: 'STATEMENT.',
  },
  {
    id: 30,
    headline: "IT'S TIME TO FIND YOUR NEXT RIDE.",
    description:
      "The vehicle you've been thinking about could be closer than you imagine. Start exploring with Ultimate Autos NG.",
    accentWord: 'NEXT RIDE.',
  },
];

export interface HeadlineSegment {
  text: string;
  accent: boolean;
}

/**
 * Splits a partially typed headline prefix into normal & gold-accented segments
 * strictly based on its full slide text so accents animate seamlessly per character.
 */
export function splitTypedHeadlineWithAccent(
  visibleText: string,
  fullHeadline: string,
  accentWord?: string
): HeadlineSegment[] {
  if (!visibleText) return [];
  if (!accentWord) return [{ text: visibleText, accent: false }];

  const startIndex = fullHeadline.indexOf(accentWord);
  if (startIndex === -1) return [{ text: visibleText, accent: false }];

  const endIndex = startIndex + accentWord.length;
  const segments: HeadlineSegment[] = [];

  if (visibleText.length <= startIndex) {
    segments.push({ text: visibleText, accent: false });
    return segments;
  }

  if (startIndex > 0) {
    segments.push({ text: visibleText.slice(0, startIndex), accent: false });
  }

  const accentEnd = Math.min(visibleText.length, endIndex);
  if (accentEnd > startIndex) {
    segments.push({ text: visibleText.slice(startIndex, accentEnd), accent: true });
  }

  if (visibleText.length > endIndex) {
    segments.push({ text: visibleText.slice(endIndex), accent: false });
  }

  return segments;
}
