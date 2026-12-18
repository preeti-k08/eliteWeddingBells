// Form option lists (not user data). Later these can be served by the API.
const list = (arr) => arr.map((v) => ({ value: v, label: v }));


export const LOOKING_FOR = [
  { value: 'bride', label: 'Bride' },
  { value: 'groom', label: 'Groom' },
];
export const GENDERS = list(['Female', 'Male']);
export const MARITAL_STATUS = list(['Never married', 'Divorced', 'Widowed', 'Awaiting divorce', 'Annulled']);
export const RELIGIONS = list(['Hindu', 'Muslim', 'Christian', 'Sikh', 'Jain', 'Buddhist', 'Parsi', 'Jewish', 'Spiritual / Other', 'No religion']);
export const MOTHER_TONGUES = list(['English', 'Hindi', 'Bengali', 'Gujarati', 'Kannada', 'Malayalam', 'Marathi', 'Punjabi', 'Tamil', 'Telugu', 'Urdu', 'Other']);
export const EDUCATION = list(['High school', 'Diploma', "Bachelor's degree", "Master's degree", 'Doctorate', 'Professional qualification', 'Other']);
export const PROFESSIONS = list(['Business / Entrepreneur', 'Engineering', 'Information technology', 'Healthcare / Medical', 'Education / Academia', 'Finance / Accounting', 'Law', 'Government / Public service', 'Arts / Media / Design', 'Armed forces', 'Homemaker', 'Student', 'Other']);
export const DIET = list(['Vegetarian', 'Non-vegetarian', 'Eggetarian', 'Vegan', 'Jain']);
export const FAMILY_TYPE = list(['Joint family', 'Nuclear family']);
export const YES_NO = list(['No', 'Yes']);
export const SEARCH_SORT = [
  { value: 'recent', label: 'Recently joined' },
  { value: 'age-asc', label: 'Age: low to high' },
  { value: 'age-desc', label: 'Age: high to low' },
];

// Relationship of the person creating the profile to the person getting married.
export const PROFILE_FOR = [
  { value: 'self', label: 'Myself' },
  { value: 'son', label: 'Son' },
  { value: 'daughter', label: 'Daughter' },
  { value: 'brother', label: 'Brother' },
  { value: 'sister', label: 'Sister' },
  { value: 'other', label: 'Other family member' },
];
export const PROFILE_VISIBILITY = [
  { value: 'members', label: 'All logged-in members' },
  { value: 'interest', label: 'Only members I have expressed interest in' },
  { value: 'hidden', label: 'Hidden (not shown in search)' },
];
export const CONTACT_VISIBILITY = [
  { value: 'accepted', label: 'After an interest is accepted' },
  { value: 'members', label: 'All logged-in members' },
  { value: 'never', label: 'Never show contact details' },
];
export const SMOKE_DRINK = list(['No', 'Occasionally', 'Yes']);
export const FAMILY_VALUES = list(['Traditional', 'Moderate', 'Liberal']);
export const MANGLIK = list(['No', 'Yes', 'Anshik (partial)', "Don't know"]);
