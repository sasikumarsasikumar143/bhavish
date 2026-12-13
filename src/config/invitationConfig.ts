import bhavishPortrait from '../assets/photos/bhavish-portrait.jpg';
import bhavishSmile from '../assets/photos/bhavish-smile.jpg';
import bhavishMilestone from '../assets/photos/bhavish-milestone.jpg';
import swethaPhoto from '../assets/photos/swetha.jpg';
import arunkumarPhoto from '../assets/photos/arunkumar.jpg';
import familyPhoto from '../assets/photos/family.jpg';
import keepsakeCard from '../assets/photos/invitation-keepsake.jpg';
import celebrationMusic from '../assets/audio/celebration-theme.mp3';

export interface GalleryPhoto {
  id: string;
  title: string;
  subtitle: string;
  category: 'bhavish' | 'parents' | 'family' | 'milestone';
  image: string;
  alt: string;
  objectPosition?: string;
}

/**
 * Editable invitation configuration.
 * Update text, event year, venue map URL, or swap files inside `src/assets/photos/`.
 */
export const INVITATION_CONFIG = {
  /** Configurable celebration year (Sunday, 20 December 2026) */
  eventYear: 2026,

  /** Exact Google Maps venue URL used for QR code and direction buttons */
  googleMapsUrl: 'https://maps.app.goo.gl/WJJzG8g3YFozV8b6A',

  /** Background celebration music uploaded for the invitation */
  audio: {
    src: celebrationMusic,
    title: "Bhavish's Birthday Melody",
  },

  welcome: {
    eyebrow: 'A LITTLE MAGIC, A LOT OF LOVE',
    lead: "You're warmly invited to celebrate",
    heading: "Bhavish's First Birthday",
    closingLabel: 'With love,',
    hosts: 'Arunkumar & Swetha',
    ctaLabel: '✨ VIEW BIRTHDAY INVITATION ✨',
  },

  poster: {
    eyebrow: 'YOU ARE INVITED TO',
    childName: 'BHAVISH',
    milestoneBadge: '1st Birthday',
    line1: "Let's celebrate a beautiful milestone — the very first birthday!",
    line2: 'Cheers to a year of tiny smiles, endless giggles, and precious memories.',
    dayOfWeek: 'SUNDAY',
    dayNumber: '20',
    month: 'DECEMBER',
    time: 'AT 12:00 PM',
    venueHeading: 'VENUE',
    venueLines: [
      'Shani Mahatma Temple Hall',
      'Guest Line Road',
      'Manchanahalli, Attibele',
    ],
    complimentsLabel: 'With best compliments from',
    hostsCaps: 'ARUNKUMAR AND SWETHA',
    qrCaption: 'SCAN ME FOR LOCATION',
    keepsakeImage: keepsakeCard,
  },

  portraits: {
    bhavish: {
      name: 'Bhavish',
      role: 'Birthday Prince',
      image: bhavishPortrait,
      alt: 'Birthday boy Bhavish smiling warmly',
    },
    swetha: {
      name: 'Swetha',
      role: 'Loving Mother',
      image: swethaPhoto,
      alt: 'Mother Swetha smiling warmly',
    },
    arunkumar: {
      name: 'Arunkumar',
      role: 'Proud Father',
      image: arunkumarPhoto,
      alt: 'Father Arunkumar smiling warmly',
    },
    family: {
      name: 'Arunkumar, Swetha & Bhavish',
      role: 'Family Together',
      image: familyPhoto,
      alt: 'Arunkumar, Swetha, and little Bhavish smiling together',
    },
  },

  gallery: {
    eyebrow: 'PRECIOUS MOMENTS',
    heading: 'Family Memories',
    description:
      'Every smile, cuddle, and little milestone has led us to this joyful first birthday celebration.',
    photos: [
      {
        id: 'bhavish-star',
        title: 'Little Prince Bhavish',
        subtitle: 'Turning One With Endless Joy',
        category: 'bhavish',
        image: bhavishPortrait,
        alt: 'Little Bhavish smiling brightly',
        objectPosition: 'center 25%',
      },
      {
        id: 'family-blessing',
        title: 'Family Together',
        subtitle: 'Arunkumar, Swetha & Bhavish',
        category: 'family',
        image: familyPhoto,
        alt: 'Arunkumar, Swetha, and baby Bhavish together outdoors',
        objectPosition: 'center 30%',
      },
      {
        id: 'first-tooth-milestone',
        title: '10 Months & First Tooth',
        subtitle: 'A Sweet Milestone Memory',
        category: 'milestone',
        image: bhavishMilestone,
        alt: 'Bhavish celebrating 10 months and his very first tooth',
        objectPosition: 'center center',
      },
      // You can add more photos here using bhavishSmile if needed
    ] as GalleryPhoto[],
  },

  venue: {
    eyebrow: 'CELEBRATION VENUE',
    heading: 'Join Us In Blessing Bhavish',
    name: 'Shani Mahatma Temple Hall',
    addressLines: ['Guest Line Road', 'Manchanahalli, Attibele'],
    directionsLabel: 'GET DIRECTIONS',
    mapsButtonLabel: 'Open in Google Maps',
  },

  closing: {
    eyebrow: 'WITH GRATITUDE & JOY',
    heading: 'A LITTLE CELEBRATION, A LIFETIME OF MEMORIES',
    message:
      "Your presence will make our little one's special day even more memorable.",
    signOffLabel: 'With love,',
    hosts: 'Arunkumar & Swetha',
    footerLine: "We can't wait to celebrate with you!",
  },
} as const;