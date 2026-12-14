export type ReviewSortOption = 'relevant' | 'newest' | 'highest' | 'lowest';

export interface GoogleReview {
  id: string;
  author: string;
  reviewerMeta?: string;
  dateLabel: string;
  isNew?: boolean;
  rating: 4 | 5;
  quote: string;
  reaction?: string;
  ownerReply?: {
    dateLabel: string;
    text: string;
  };
  relevanceIndex: number;
  recencyMinutes: number;
}

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: 'grev-1',
    author: 'Michael Chimezie',
    reviewerMeta: '5 reviews',
    dateLabel: 'a week ago',
    isNew: true,
    rating: 5,
    quote:
      'Bought my second car here and I can tell you that one thing that endeared me to this dealer is the integrity and honesty. I recommend anyday and I am looking forward to get more cars from them.',
    relevanceIndex: 0,
    recencyMinutes: 7 * 24 * 60,
  },
  {
    id: 'grev-2',
    author: 'Kenechukwu Unamadu',
    reviewerMeta: '1 review',
    dateLabel: 'a week ago',
    isNew: true,
    rating: 5,
    quote:
      'I got my car from there,I actually pleaded with them to come on Sunday because that is the day I will be having time,and fortunately he came through for me and advised me on a car to get,I am happy and fulfilled. He is trusted.',
    relevanceIndex: 1,
    recencyMinutes: 7 * 24 * 60 + 1,
  },
  {
    id: 'grev-3',
    author: 'Prince Ndubueze',
    reviewerMeta: '2 reviews',
    dateLabel: '3 months ago',
    rating: 5,
    quote:
      "Thank you car depot. It's good to know that Nigeria still has trusted and good car dealers,the car came on time,I paid without seeing you. I will keep recommending this company. I am happy,thank you.",
    relevanceIndex: 2,
    recencyMinutes: 90 * 24 * 60,
  },
  {
    id: 'grev-4',
    author: 'Godspower Moses',
    reviewerMeta: '1 review',
    dateLabel: '5 days ago',
    isNew: true,
    rating: 5,
    quote:
      'I got a value for my money. Very clean cars. They are truly a very reliable brand!',
    relevanceIndex: 3,
    recencyMinutes: 5 * 24 * 60,
  },
  {
    id: 'grev-5',
    author: 'adisa olakunle',
    reviewerMeta: '1 review',
    dateLabel: '2 months ago',
    rating: 5,
    quote:
      'Exceptional service .the car was in excellent condition. we are very satisfied with your recommendation and the car we bought.God bless you',
    reaction: '❤️ 1',
    relevanceIndex: 4,
    recencyMinutes: 60 * 24 * 60,
  },
  {
    id: 'grev-6',
    author: 'adisa toyosi',
    reviewerMeta: '2 reviews',
    dateLabel: '2 months ago',
    rating: 5,
    quote:
      'I really love this car and I am enjoying every bit of it,you are highly trusted,i will definitely recommend you to my friends.',
    relevanceIndex: 5,
    recencyMinutes: 60 * 24 * 60 + 1,
  },
  {
    id: 'grev-7',
    author: 'iliasu Shaibu',
    reviewerMeta: '1 review',
    dateLabel: 'a week ago',
    isNew: true,
    rating: 5,
    quote:
      "I wouldn't have done a review if I wasn't impressed with the service that I was given,you are trust worthy,thank you",
    relevanceIndex: 6,
    recencyMinutes: 7 * 24 * 60 + 2,
  },
  {
    id: 'grev-8',
    author: 'France Chuks',
    reviewerMeta: '1 review',
    dateLabel: 'a week ago',
    isNew: true,
    rating: 5,
    quote:
      'Unbelievably the most trustworthy car dealer I recommended to a friend and they delivered.',
    relevanceIndex: 7,
    recencyMinutes: 7 * 24 * 60 + 3,
  },
  {
    id: 'grev-9',
    author: 'NDUBUEZE PRINCE',
    reviewerMeta: '1 review',
    dateLabel: '3 months ago',
    rating: 5,
    quote:
      "This car is in top condition, delivery was on time, considering I didn't have time to go there. The car is perfect.thank you again.",
    relevanceIndex: 8,
    recencyMinutes: 90 * 24 * 60 + 1,
  },
  {
    id: 'grev-10',
    author: 'Ekegbu Goodness',
    reviewerMeta: '2 reviews',
    dateLabel: '3 months ago',
    rating: 5,
    quote:
      'I just got my first car from this company and I am really impressed, the transaction was seamless and stressfree,the car is lovely 😊',
    relevanceIndex: 9,
    recencyMinutes: 90 * 24 * 60 + 2,
  },
  {
    id: 'grev-11',
    author: 'Helen Moses',
    reviewerMeta: '1 review',
    dateLabel: '5 months ago',
    rating: 5,
    quote:
      'I was in doubt until the car got to me. Now I can eat properly 🙂.i am happy the car came as I saw it on the pictures. I appreciate you for being genuine.',
    ownerReply: {
      dateLabel: '5 months ago',
      text: 'Thank you for trusting us.',
    },
    relevanceIndex: 10,
    recencyMinutes: 150 * 24 * 60,
  },
  {
    id: 'grev-12',
    author: 'chinenye oradiegwu',
    reviewerMeta: '1 review',
    dateLabel: '8 months ago',
    rating: 5,
    quote:
      'Impressive customer service.i like how you took your time to teach me on the car I wanted to get,being that it is my first car.thank you.',
    relevanceIndex: 11,
    recencyMinutes: 240 * 24 * 60,
  },
  {
    id: 'grev-13',
    author: 'chibuzor chris',
    reviewerMeta: '1 review',
    dateLabel: '4 months ago',
    rating: 5,
    quote: '👍🏼transparent and sincer. best car company that I have met.',
    relevanceIndex: 12,
    recencyMinutes: 120 * 24 * 60,
  },
  {
    id: 'grev-14',
    author: 'Joseph Okeke',
    reviewerMeta: '1 review',
    dateLabel: '5 months ago',
    rating: 5,
    quote: 'I sincerely don’t know the words to use.. Thank you car depot.you did me well.',
    ownerReply: {
      dateLabel: '5 months ago',
      text: 'We are glad that you are happy',
    },
    relevanceIndex: 13,
    recencyMinutes: 150 * 24 * 60 + 1,
  },
  {
    id: 'grev-15',
    author: 'Marc Makolo',
    reviewerMeta: '1 review',
    dateLabel: '11 months ago',
    rating: 5,
    quote:
      'You made my 2025 by giving me a car that has not taken me to the mechanic since I got it,my friend wants to get a car,we were searching through,then I saw your page again and said I must drop a review.',
    reaction: '❤️ 1',
    ownerReply: {
      dateLabel: '11 months ago',
      text: 'We appreciate you',
    },
    relevanceIndex: 14,
    recencyMinutes: 330 * 24 * 60,
  },
  {
    id: 'grev-16',
    author: 'Jasper Umeh',
    reviewerMeta: '1 review',
    dateLabel: '11 months ago',
    rating: 5,
    quote:
      'I made the best decision getting a car from you. Words cannot describe how grateful I am to you, and how excited I am thank you very much,I really do love this …',
    ownerReply: {
      dateLabel: '11 months ago',
      text: 'Thank you',
    },
    relevanceIndex: 15,
    recencyMinutes: 330 * 24 * 60 + 1,
  },
  {
    id: 'grev-17',
    author: 'Femi Ambrose',
    reviewerMeta: '1 review',
    dateLabel: 'a year ago',
    rating: 5,
    quote:
      'I said I was going to add a review,because I read the ones that was posted before calling you,and when I called you I did not regret it,you did. It disappoint,you are very Reliable, swift and transparent.here is a five star from me',
    reaction: '❤️ 1',
    ownerReply: {
      dateLabel: 'a year ago',
      text: 'We appreciate this sir. We are at your service, and just one call away. Thank you.',
    },
    relevanceIndex: 16,
    recencyMinutes: 365 * 24 * 60,
  },
  {
    id: 'grev-18',
    author: 'Ochei Favour',
    reviewerMeta: '1 review',
    dateLabel: 'a year ago',
    rating: 5,
    quote:
      'Just got the car and I’m loving it! Smooth drive, great fuel efficiency,Definitely a great buy!you have done well.',
    ownerReply: {
      dateLabel: '11 months ago',
      text: 'Thank you sir',
    },
    relevanceIndex: 17,
    recencyMinutes: 365 * 24 * 60 + 1,
  },
  {
    id: 'grev-19',
    author: 'olowookere azeezat',
    reviewerMeta: '3 reviews',
    dateLabel: '2 years ago',
    rating: 5,
    quote:
      'Good job I got a clean car and I was really satisfied,that’s why I am posting a review,I don’t usually post reviews,but you really impressed me.',
    reaction: '❤️ 1',
    relevanceIndex: 18,
    recencyMinutes: 730 * 24 * 60,
  },
  {
    id: 'grev-20',
    author: 'ststanlyn okoye emeka',
    reviewerMeta: '1 review',
    dateLabel: '3 years ago',
    rating: 5,
    quote:
      'Great service. Very customer friendly.. Well I enjoyed my stay at your office,as well and getting the exact car I wanted. Nice one',
    ownerReply: {
      dateLabel: '3 years ago',
      text: 'Thank you sir',
    },
    relevanceIndex: 19,
    recencyMinutes: 1095 * 24 * 60,
  },
  {
    id: 'grev-21',
    author: 'Chinenye Priscillia Obianozie',
    reviewerMeta: '1 review',
    dateLabel: 'a year ago',
    rating: 5,
    quote:
      'Trusted brand, my experience with the car I bought is top notch, highly recommend.thank you sir Now I have a new baby',
    reaction: '❤️ 1',
    ownerReply: {
      dateLabel: 'a year ago',
      text: 'I knew you were going to love it. Thank you.',
    },
    relevanceIndex: 20,
    recencyMinutes: 365 * 24 * 60 + 2,
  },
  {
    id: 'grev-22',
    author: 'Abigail Omotayo',
    reviewerMeta: '1 review',
    dateLabel: '3 years ago',
    rating: 5,
    quote:
      'I was given the best service ever,in all my years of buying cars..kudos to you.. And the car is still working perfectly fine.',
    ownerReply: {
      dateLabel: '3 years ago',
      text: "Thank you ma'am..we truly appreciate.",
    },
    relevanceIndex: 21,
    recencyMinutes: 1095 * 24 * 60 + 1,
  },
  {
    id: 'grev-23',
    author: 'Amuche Ozoude',
    reviewerMeta: '1 review',
    dateLabel: '3 years ago',
    rating: 4,
    quote:
      'Your service was wonderful.and the car I got was perfect.but I am giving you a 4 star because I walked under the sun a little.',
    reaction: '🙏 1',
    ownerReply: {
      dateLabel: '3 years ago',
      text: "Am sorry for the trouble sir...won't happen again.thank you",
    },
    relevanceIndex: 22,
    recencyMinutes: 1095 * 24 * 60 + 2,
  },
  {
    id: 'grev-24',
    author: 'Kingsley Richard',
    reviewerMeta: '1 review',
    dateLabel: '4 years ago',
    rating: 5,
    quote:
      'I took the risk of sending money for the car I requested,and it was delivered the exact day they said it would,the car was in perfect condition.i am very happy',
    reaction: '🙏 1',
    ownerReply: {
      dateLabel: '3 years ago',
      text: 'We told you we are truth worthy.thank you for trusting.',
    },
    relevanceIndex: 23,
    recencyMinutes: 1460 * 24 * 60,
  },
  {
    id: 'grev-25',
    author: 'usonka Samuel',
    reviewerMeta: '1 review',
    dateLabel: '11 months ago',
    rating: 5,
    quote: 'I am enjoying the car,I got more than I expected.thank you',
    reaction: '❤️ 1',
    relevanceIndex: 24,
    recencyMinutes: 330 * 24 * 60 + 2,
  },
  {
    id: 'grev-26',
    author: 'Tokumbor Tokumbor',
    reviewerMeta: '3 reviews',
    dateLabel: 'Edited 4 years ago',
    rating: 5,
    quote:
      'Dealer was very transparent. It was a straightforward and value for your money car purchase experience for me. Keep it up.',
    reaction: '🙏 1',
    relevanceIndex: 25,
    recencyMinutes: 1460 * 24 * 60 + 1,
  },
  {
    id: 'grev-27',
    author: 'IMAbsolute',
    reviewerMeta: '2 reviews',
    dateLabel: '3 years ago',
    rating: 5,
    quote:
      "I got the car I ordered for,and I am satisfied with what I got,it was exactly what I ordered for.and it's my first time of dealing with you,thank you.",
    ownerReply: {
      dateLabel: '3 years ago',
      text: 'Thank you sir.',
    },
    relevanceIndex: 26,
    recencyMinutes: 1095 * 24 * 60 + 3,
  },
  {
    id: 'grev-28',
    author: 'Friday',
    reviewerMeta: '1 review',
    dateLabel: '11 months ago',
    rating: 5,
    quote: 'Great car Best customer service 👍',
    relevanceIndex: 27,
    recencyMinutes: 330 * 24 * 60 + 3,
  },
  {
    id: 'grev-29',
    author: 'OMAH GRANDEUR',
    reviewerMeta: '1 review',
    dateLabel: '3 years ago',
    rating: 5,
    quote:
      'My company appreciates your quick response and sincerity.the cars we purchased from you are wonderful.thank you.',
    reaction: '🙏 1',
    ownerReply: {
      dateLabel: '3 years ago',
      text: 'Thank you sir',
    },
    relevanceIndex: 28,
    recencyMinutes: 1095 * 24 * 60 + 4,
  },
  {
    id: 'grev-30',
    author: 'Timothy Ajiboye',
    reviewerMeta: '1 review',
    dateLabel: 'a year ago',
    rating: 5,
    quote: 'Clean interior smooth drive i got my money worth.thank you',
    relevanceIndex: 29,
    recencyMinutes: 365 * 24 * 60 + 3,
  },
  {
    id: 'grev-31',
    author: 'Kwegyir Aggrey Faith',
    reviewerMeta: '1 review',
    dateLabel: 'a year ago',
    rating: 5,
    quote:
      'Thank you Fully trusted.i had little doubt before buying ,but you cleared it. Thank you.',
    reaction: '❤️ 1',
    relevanceIndex: 30,
    recencyMinutes: 365 * 24 * 60 + 4,
  },
  {
    id: 'grev-32',
    author: 'Paschal Iron',
    reviewerMeta: '1 review',
    dateLabel: '11 months ago',
    rating: 5,
    quote: 'I was impressed the service I saw. Thank you',
    ownerReply: {
      dateLabel: '11 months ago',
      text: 'Thank you',
    },
    relevanceIndex: 31,
    recencyMinutes: 330 * 24 * 60 + 4,
  },
  {
    id: 'grev-33',
    author: 'Obi Kingsley',
    reviewerMeta: '1 review',
    dateLabel: 'a year ago',
    rating: 5,
    quote: 'My friend ,this your car is giving me happiness,you must see me again for my next car',
    relevanceIndex: 32,
    recencyMinutes: 365 * 24 * 60 + 5,
  },
  {
    id: 'grev-34',
    author: 'Samuel Ekene',
    reviewerMeta: '1 review',
    dateLabel: '4 years ago',
    rating: 5,
    quote:
      'Best place to buy your tokunbo cars. The cars I got there were in perfect condition and were very very clean',
    reaction: '🙏 1',
    ownerReply: {
      dateLabel: '3 years ago',
      text: 'Thank you',
    },
    relevanceIndex: 33,
    recencyMinutes: 1460 * 24 * 60 + 2,
  },
  {
    id: 'grev-35',
    author: 'Stanley Umunnakwe',
    reviewerMeta: '1 review',
    dateLabel: '3 years ago',
    rating: 5,
    quote:
      'Thanks to Ultimate Autos My car was delivered to my doorstep in portharcourt ...am greatful and I am happy.',
    reaction: '🙏 1',
    ownerReply: {
      dateLabel: '3 years ago',
      text: 'Much appreciated sir',
    },
    relevanceIndex: 34,
    recencyMinutes: 1095 * 24 * 60 + 5,
  },
  {
    id: 'grev-36',
    author: 'Micheal Oshea',
    reviewerMeta: '1 review',
    dateLabel: '3 months ago',
    rating: 5,
    quote: 'Awesome service',
    relevanceIndex: 35,
    recencyMinutes: 90 * 24 * 60 + 3,
  },
  {
    id: 'grev-37',
    author: 'Ajiboye Timothy',
    reviewerMeta: '1 review',
    dateLabel: 'a year ago',
    rating: 5,
    quote: 'Nice cars. Great service 👍🏽',
    relevanceIndex: 36,
    recencyMinutes: 365 * 24 * 60 + 6,
  },
  {
    id: 'grev-38',
    author: 'Cbnautos _03',
    reviewerMeta: '2 reviews',
    dateLabel: '4 months ago',
    rating: 5,
    quote: 'Great dealer',
    reaction: '❤️ 1',
    relevanceIndex: 37,
    recencyMinutes: 120 * 24 * 60 + 1,
  },
  {
    id: 'grev-39',
    author: 'EGBAKORO VICTORY',
    reviewerMeta: 'Local Guide · 20 reviews',
    dateLabel: 'a year ago',
    rating: 5,
    quote: 'Cars are superb here 💥😍',
    reaction: '❤️ 1',
    relevanceIndex: 38,
    recencyMinutes: 365 * 24 * 60 + 7,
  },
  {
    id: 'grev-40',
    author: 'teddy bruce',
    reviewerMeta: '2 reviews',
    dateLabel: '2 years ago',
    rating: 5,
    quote: 'Amazing customer experience Wonderful dealer Thank you',
    relevanceIndex: 39,
    recencyMinutes: 730 * 24 * 60 + 1,
  },
  {
    id: 'grev-41',
    author: 'jude motors',
    reviewerMeta: '1 review',
    dateLabel: '11 months ago',
    rating: 5,
    quote: 'Outstanding cars and outstanding service.',
    relevanceIndex: 40,
    recencyMinutes: 330 * 24 * 60 + 5,
  },
  {
    id: 'grev-42',
    author: 'BLESSING PATRICK',
    reviewerMeta: '1 review',
    dateLabel: '3 years ago',
    rating: 5,
    quote:
      'I wasn’t really expecting what I got to be this clean,it turns out being exactly what I prayed for.thank you',
    ownerReply: {
      dateLabel: '3 years ago',
      text: "We always give the best ma'am.",
    },
    relevanceIndex: 41,
    recencyMinutes: 1095 * 24 * 60 + 6,
  },
  {
    id: 'grev-43',
    author: 'Samrood',
    reviewerMeta: '3 reviews',
    dateLabel: 'a year ago',
    rating: 5,
    quote: 'Hi PLEASE SHARE YOUR WHATSAPP NUMBER AM FROM UAE',
    reaction: '❤️ 1',
    ownerReply: {
      dateLabel: '3 months ago',
      text: '+2348165695833',
    },
    relevanceIndex: 42,
    recencyMinutes: 365 * 24 * 60 + 8,
  },
  {
    id: 'grev-44',
    author: 'OBINNA OBINNA BISHOP',
    reviewerMeta: '1 review',
    dateLabel: '3 years ago',
    rating: 5,
    quote: 'Great service Keep up the sincerity,I like that.',
    ownerReply: {
      dateLabel: '3 years ago',
      text: 'Thank you sir',
    },
    relevanceIndex: 43,
    recencyMinutes: 1095 * 24 * 60 + 7,
  },
  {
    id: 'grev-45',
    author: 'Aju Tina',
    reviewerMeta: '1 review',
    dateLabel: '3 years ago',
    rating: 5,
    quote: 'Thank you sir for this lovely car you got me',
    ownerReply: {
      dateLabel: '3 years ago',
      text: 'Am glad you like it.',
    },
    relevanceIndex: 44,
    recencyMinutes: 1095 * 24 * 60 + 8,
  },
  {
    id: 'grev-46',
    author: 'Kelechi Obi',
    reviewerMeta: '1 review',
    dateLabel: '3 years ago',
    rating: 5,
    quote: "I was Impressed with the smooth service,it wasn't stressful atall",
    reaction: '🙏 1',
    ownerReply: {
      dateLabel: '3 years ago',
      text: 'We give our customers a stress less deal.thank you for the review',
    },
    relevanceIndex: 45,
    recencyMinutes: 1095 * 24 * 60 + 9,
  },
  {
    id: 'grev-47',
    author: 'Uchechukwu Okonkwo',
    reviewerMeta: '1 review',
    dateLabel: '3 years ago',
    rating: 5,
    quote: 'What I got was everything I wanted.thank you very much',
    ownerReply: {
      dateLabel: '3 years ago',
      text: "I appreciate ma'am",
    },
    relevanceIndex: 46,
    recencyMinutes: 1095 * 24 * 60 + 10,
  },
  {
    id: 'grev-48',
    author: 'OLUWATOBI DAMILOLA IDOWU',
    reviewerMeta: '1 review',
    dateLabel: '3 years ago',
    rating: 5,
    quote: 'Nice service..thumbs up.',
    ownerReply: {
      dateLabel: '3 years ago',
      text: 'I appreciate.',
    },
    relevanceIndex: 47,
    recencyMinutes: 1095 * 24 * 60 + 11,
  },
  {
    id: 'grev-49',
    author: 'Ojo Elijah',
    reviewerMeta: '4 reviews',
    dateLabel: '11 months ago',
    rating: 5,
    quote: 'Great',
    relevanceIndex: 48,
    recencyMinutes: 330 * 24 * 60 + 6,
  },
  {
    id: 'grev-50',
    author: 'Boluwaji Iseoluwa Paul',
    reviewerMeta: 'Local Guide · 35 reviews',
    dateLabel: '4 years ago',
    rating: 5,
    quote: 'Great experience',
    relevanceIndex: 49,
    recencyMinutes: 1460 * 24 * 60 + 3,
  },
  {
    id: 'grev-51',
    author: 'Divine Favour',
    dateLabel: '28 minutes ago',
    isNew: true,
    rating: 5,
    quote:
      'Thank you so much….one of the best and neat car I’ve ever gotten, I appreciate your selfless service and how neat the car is….definitely would come back for more and refer as much as I can ..once again thank you so much',
    relevanceIndex: 50,
    recencyMinutes: 28,
  },
  {
    id: 'grev-52',
    author: 'Chidiebere Obi (MarshaII)',
    reviewerMeta: '1 review',
    dateLabel: 'a day ago',
    isNew: true,
    rating: 5,
    quote:
      "Just got my ride delivered without any stress or repeated inquiry calls. Don't usually leave reviews but if it means anything to a potential customer looking for a sign to patronize car depot, you should. They're solid",
    relevanceIndex: 51,
    recencyMinutes: 24 * 60,
  },
  {
    id: 'grev-53',
    author: 'Abraham Aluku',
    dateLabel: '4 months ago',
    rating: 5,
    quote: '',
    relevanceIndex: 52,
    recencyMinutes: 120 * 24 * 60 + 2,
  },
  {
    id: 'grev-54',
    author: 'BAKRE RAHMON',
    dateLabel: '5 months ago',
    rating: 5,
    quote: '',
    relevanceIndex: 53,
    recencyMinutes: 150 * 24 * 60 + 2,
  },
];

export function sortGoogleReviews(
  reviews: GoogleReview[],
  sortBy: ReviewSortOption
): GoogleReview[] {
  const copy = [...reviews];

  switch (sortBy) {
    case 'newest':
      return copy.sort(
        (a, b) => a.recencyMinutes - b.recencyMinutes || a.relevanceIndex - b.relevanceIndex
      );
    case 'highest':
      return copy.sort((a, b) => b.rating - a.rating || a.relevanceIndex - b.relevanceIndex);
    case 'lowest':
      return copy.sort((a, b) => a.rating - b.rating || a.relevanceIndex - b.relevanceIndex);
    case 'relevant':
    default:
      return copy.sort((a, b) => a.relevanceIndex - b.relevanceIndex);
  }
}
