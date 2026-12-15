/**
 * DEMO DATA — TESTING AID ONLY.
 * Every name, detail and number below is invented so the logged-in (Member preview) screens look realistic.
 * It is only served while the "Member" testing switch is on. Delete this file (and src/services/demo.js)
 * before launch; the app falls back to its normal empty states.
 */

export const DEMO_ACCOUNT = {
  preview: true, displayName: 'Ananya Verma', firstName: 'Ananya', memberSince: 'March 2026', plan: 'Free plan',
};

const profile = (id, o) => ({
  id: String(id), maritalStatus: 'Never married', country: 'India', createdBy: 'Self', ...o,
});

export const DEMO_PROFILES = [
  profile(101, { displayName: 'Rohan Mehta', age: 29, height: `5'11" (180 cm)`, motherTongue: 'Hindi', religion: 'Hindu', community: 'Agarwal', diet: 'Vegetarian', city: 'Gurugram', state: 'Haryana', education: "Master's degree", institution: 'IIM Lucknow', profession: 'Finance / Accounting', employer: 'Investment firm', income: '₹28 – 32 lakh per year', familyType: 'Nuclear family', father: 'Retired bank manager', mother: 'Homemaker', siblings: '1 younger sister', createdBy: 'Parent', about: 'Grounded, family-oriented and close to my parents. I enjoy cooking on weekends, early-morning runs and long drives. Looking for a kind, curious partner to build a warm home with.', prefAge: '24 – 28', prefReligion: 'Hindu', prefCommunity: 'Open', prefEducation: "Bachelor's or above", prefLocation: 'Delhi NCR' }),
  profile(102, { displayName: 'Arjun Nair', age: 31, height: `5'10" (178 cm)`, motherTongue: 'Malayalam', religion: 'Hindu', community: 'Nair', diet: 'Non-vegetarian', city: 'Bengaluru', state: 'Karnataka', education: "Bachelor's degree", institution: 'NIT Calicut', profession: 'Information technology', employer: 'Product company', income: '₹35 – 40 lakh per year', familyType: 'Nuclear family', father: 'Retired engineer', mother: 'Teacher', siblings: '1 elder brother', about: 'Software engineer who loves trekking, filter coffee and old Malayalam films. I value honesty, humour and a calm home. Open to relocating for the right person.', prefAge: '25 – 29', prefReligion: 'Hindu', prefCommunity: 'Open', prefEducation: "Bachelor's or above", prefLocation: 'South India or metro cities' }),
  profile(103, { displayName: 'Kabir Singh Chauhan', age: 30, height: `6'0" (183 cm)`, motherTongue: 'Punjabi', religion: 'Sikh', community: 'Jat Sikh', diet: 'Non-vegetarian', city: 'Chandigarh', state: 'Chandigarh', education: "Master's degree", institution: 'Punjab University', profession: 'Business / Entrepreneur', employer: 'Family agri-business', income: '₹40 lakh+ per year', familyType: 'Joint family', father: 'Business owner', mother: 'Homemaker', siblings: '1 elder sister (married)', createdBy: 'Mother', about: 'I run our family business and enjoy cricket, travel and good food. Family is everything to me. Hoping to meet someone warm, independent and ambitious.', prefAge: '24 – 28', prefReligion: 'Sikh / Hindu', prefCommunity: 'Open', prefEducation: "Bachelor's or above", prefLocation: 'North India' }),
  profile(104, { displayName: 'Vihaan Kulkarni', age: 28, height: `5'9" (175 cm)`, motherTongue: 'Marathi', religion: 'Hindu', community: 'Deshastha Brahmin', diet: 'Vegetarian', city: 'Pune', state: 'Maharashtra', education: "Master's degree", institution: 'COEP Pune', profession: 'Engineering', employer: 'Automotive company', income: '₹22 – 26 lakh per year', familyType: 'Nuclear family', father: 'Professor', mother: 'Homemaker', siblings: 'None', about: 'Mechanical engineer who plays tabla and loves weekend road trips to the Sahyadris. Simple tastes, big on respect and communication.', prefAge: '23 – 27', prefReligion: 'Hindu', prefCommunity: 'Brahmin preferred', prefEducation: "Bachelor's or above", prefLocation: 'Pune or Mumbai' }),
  profile(105, { displayName: 'Aditya Reddy', age: 32, height: `5'10" (178 cm)`, motherTongue: 'Telugu', religion: 'Hindu', community: 'Reddy', diet: 'Non-vegetarian', city: 'Hyderabad', state: 'Telangana', education: "Master's degree", institution: 'University of Hyderabad', profession: 'Healthcare / Medical', employer: 'Multi-speciality hospital', income: '₹30 – 35 lakh per year', familyType: 'Joint family', father: 'Retired civil servant', mother: 'Homemaker', siblings: '1 younger brother', createdBy: 'Brother', about: 'Doctor by profession, musician by passion. I like quiet evenings, good conversations and giving back through weekend health camps.', prefAge: '25 – 30', prefReligion: 'Hindu', prefCommunity: 'Open', prefEducation: "Master's or professional", prefLocation: 'Hyderabad or Bengaluru' }),
  profile(106, { displayName: 'Ishaan Banerjee', age: 30, height: `5'8" (173 cm)`, motherTongue: 'Bengali', religion: 'Hindu', community: 'Bengali Kayastha', diet: 'Non-vegetarian', city: 'Kolkata', state: 'West Bengal', education: "Master's degree", institution: 'Jadavpur University', profession: 'Education / Academia', employer: 'University', income: '₹14 – 18 lakh per year', familyType: 'Nuclear family', father: 'Retired professor', mother: 'Writer', siblings: '1 elder sister', about: 'Assistant professor who reads too much, cooks a decent fish curry and loves adda over chai. Looking for a thoughtful partner who enjoys ideas and laughter.', prefAge: '24 – 29', prefReligion: 'Hindu', prefCommunity: 'Open', prefEducation: "Master's preferred", prefLocation: 'Kolkata or Bengaluru' }),
];

/** The logged-in demo member's own profile (matches the form field names). 6 of 7 sections complete. */
export const DEMO_MY_PROFILE = {
  creator: { relation: 'self' },
  profile: {
    photo: null, fullName: 'Ananya Verma', gender: 'Female', dob: '1998-08-14', maritalStatus: 'Never married',
    heightCm: '165', motherTongue: 'Hindi', diet: 'Vegetarian', smoking: 'No', drinking: 'No',
    about: 'Marketing professional who loves reading, classical dance and weekend trips. Close to my family and looking for a kind, ambitious partner who enjoys both quiet evenings and new adventures.',
    education: "Master's degree", institution: 'Delhi University', profession: 'Arts / Media / Design', employer: 'Media agency', annualIncome: '₹14 – 18 lakh per year',
    familyType: 'Nuclear family', familyValues: 'Moderate', fatherOccupation: 'Retired government officer', motherOccupation: 'Teacher', siblings: '1 younger brother',
    religion: 'Hindu', community: 'Kayastha', subCommunity: '', gotra: '', manglik: 'No', birthTime: '', birthPlace: 'New Delhi',
    country: 'India', state: 'Delhi', city: 'New Delhi', relocate: 'Yes',
    prefAgeMin: '27', prefAgeMax: '33', prefReligion: 'Hindu', prefCommunity: 'Open', prefEducation: "Bachelor's degree", prefProfession: 'Any', prefLocation: 'Delhi NCR, Bengaluru, Mumbai', prefNotes: 'Family-oriented, ambitious and kind.',
    visibility: '', contactVisibility: '', hidePhotoUntilInterest: false,
  },
};

export const DEMO_SHORTLIST_IDS = ['101', '104', '105'];

export const DEMO_INTERESTS = {
  sent: [
    { id: 's1', profileId: '102', profileName: 'Arjun Nair', status: 'accepted', sentAt: '2 days ago' },
    { id: 's2', profileId: '105', profileName: 'Aditya Reddy', status: 'pending', sentAt: '4 days ago' },
    { id: 's3', profileId: '103', profileName: 'Kabir Singh Chauhan', status: 'declined', sentAt: '1 week ago' },
  ],
  received: [
    { id: 'r1', profileId: '101', profileName: 'Rohan Mehta', status: 'pending', sentAt: 'today' },
    { id: 'r2', profileId: '104', profileName: 'Vihaan Kulkarni', status: 'pending', sentAt: 'yesterday' },
    { id: 'r3', profileId: '106', profileName: 'Ishaan Banerjee', status: 'accepted', sentAt: '1 week ago' },
  ],
};

/**
 * Illustrated portrait for the logged-in demo member only (keyed by display name). Everyone else shows initials.
 * skin: tone, hair: colour, style: short | side | turban | long, shirt/bg: colours, beard: none | stubble | full, glasses: bool.
 */
export const DEMO_AVATARS = {
  'Ananya Verma': { gender: 'f', skin: '#D9A27C', hair: '#2B1B14', style: 'long', shirt: '#7B5A9E', bg: ['#EBDDF4', '#CDB5E3'], bindi: true },
};
