import { Input, Select, Textarea, ChoiceCards, Checkbox } from '../ui/FormControls';
import PhotoUpload from '../ui/PhotoUpload';
import { rules, ageFromDob } from '../../utils/validators';
import * as O from '../../data/options';

/**
 * Data shape (ready for the Phase 2 API):
 *   { creator: { relation }, profile: { ...fields below } }
 * `creator` = the person filling the form; `profile` = the person getting married.
 */
export const INITIAL_CREATOR = { relation: '' };
export const INITIAL_PROFILE = {
  photo: null,
  fullName: '', gender: '', dob: '', maritalStatus: '',
  heightCm: '', motherTongue: '', diet: '', smoking: '', drinking: '', about: '',
  education: '', institution: '', profession: '', employer: '', annualIncome: '',
  familyType: '', familyValues: '', fatherOccupation: '', motherOccupation: '', siblings: '',
  religion: '', community: '', subCommunity: '', gotra: '', manglik: '', birthTime: '', birthPlace: '',
  country: '', state: '', city: '', relocate: '',
  prefAgeMin: '', prefAgeMax: '', prefReligion: '', prefCommunity: '', prefEducation: '', prefProfession: '', prefLocation: '', prefNotes: '',
  visibility: '', contactVisibility: '', hidePhotoUntilInterest: false,
};

const req = (v, label) => rules.required(v, label);

/** Every section: id, title, blurb, validate(profile, creator) -> {field: msg}, Fields component. */
export const SECTIONS = [
  {
    id: 'basic', title: 'Basic Information', blurb: 'Who is this profile about, and who is creating it?',
    validate: (p, c) => ({
      relation: req(c.relation, 'Please choose who the profile is for'),
      fullName: req(p.fullName, 'Full name'), gender: req(p.gender, 'Gender'), dob: req(p.dob, 'Date of birth') || (ageFromDob(p.dob) < 18 ? 'Profiles are for adults aged 18 or over.' : ''),
      maritalStatus: req(p.maritalStatus, 'Marital status'),
    }),
    Fields: ({ p, c, e, h, setCreator }) => (
      <div className="space-y-6">
        <ChoiceCards label="This profile is being created for" name="relation" options={O.PROFILE_FOR} value={c.relation} onChange={(_, v) => setCreator('relation', v)} error={e.relation} columns="grid-cols-2 sm:grid-cols-3" required />
        <p className="-mt-3 text-xs text-ink-muted">Your relationship to the bride or groom is stored separately from the details below, which describe the person getting married.</p>
        <PhotoUpload value={p.photo} onChange={(file) => h({ target: { name: 'photo', type: 'file', value: file } })} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Input className="sm:col-span-2" label="Full name of the bride / groom" name="fullName" value={p.fullName} onChange={h} error={e.fullName} required />
          <Select label="Gender" name="gender" options={O.GENDERS} value={p.gender} onChange={h} error={e.gender} required />
          <Input label="Date of birth" name="dob" type="date" value={p.dob} onChange={h} error={e.dob} required />
          <Select label="Marital status" name="maritalStatus" options={O.MARITAL_STATUS} value={p.maritalStatus} onChange={h} error={e.maritalStatus} required />
        </div>
      </div>
    ),
  },
  {
    id: 'personal', title: 'Personal Details', blurb: 'Appearance, language, lifestyle and a short introduction.',
    validate: (p) => ({ heightCm: req(p.heightCm, 'Height'), motherTongue: req(p.motherTongue, 'Mother tongue'), about: req(p.about, 'About') || (p.about.trim().length < 30 ? 'Please write at least 30 characters.' : '') }),
    Fields: ({ p, e, h }) => (
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Height (cm)" name="heightCm" type="number" value={p.heightCm} onChange={h} error={e.heightCm} required />
        <Select label="Mother tongue" name="motherTongue" options={O.MOTHER_TONGUES} value={p.motherTongue} onChange={h} error={e.motherTongue} required />
        <Select label="Diet" name="diet" options={O.DIET} value={p.diet} onChange={h} />
        <Select label="Smoking" name="smoking" options={O.SMOKE_DRINK} value={p.smoking} onChange={h} />
        <Select label="Drinking" name="drinking" options={O.SMOKE_DRINK} value={p.drinking} onChange={h} />
        <Textarea className="sm:col-span-2" label="About" name="about" rows={5} value={p.about} onChange={h} error={e.about} required hint="A short, honest introduction (at least 30 characters)." />
      </div>
    ),
  },
  {
    id: 'career', title: 'Education & Career', blurb: 'Qualifications and work.',
    validate: (p) => ({ education: req(p.education, 'Education'), profession: req(p.profession, 'Profession') }),
    Fields: ({ p, e, h }) => (
      <div className="grid gap-4 sm:grid-cols-2">
        <Select label="Highest education" name="education" options={O.EDUCATION} value={p.education} onChange={h} error={e.education} required />
        <Input label="College / institution" name="institution" value={p.institution} onChange={h} />
        <Select label="Profession" name="profession" options={O.PROFESSIONS} value={p.profession} onChange={h} error={e.profession} required />
        <Input label="Employer / business" name="employer" value={p.employer} onChange={h} />
        <Input label="Annual income" name="annualIncome" value={p.annualIncome} onChange={h} hint="Optional. Shown only to logged-in members." />
      </div>
    ),
  },
  {
    id: 'family', title: 'Family Details', blurb: 'A little about the family.',
    validate: (p) => ({ familyType: req(p.familyType, 'Family type') }),
    Fields: ({ p, e, h }) => (
      <div className="grid gap-4 sm:grid-cols-2">
        <Select label="Family type" name="familyType" options={O.FAMILY_TYPE} value={p.familyType} onChange={h} error={e.familyType} required />
        <Select label="Family values" name="familyValues" options={O.FAMILY_VALUES} value={p.familyValues} onChange={h} />
        <Input label="Father's occupation" name="fatherOccupation" value={p.fatherOccupation} onChange={h} />
        <Input label="Mother's occupation" name="motherOccupation" value={p.motherOccupation} onChange={h} />
        <Input className="sm:col-span-2" label="Siblings" name="siblings" value={p.siblings} onChange={h} placeholder="e.g. 1 brother, 1 sister" />
      </div>
    ),
  },
  {
    id: 'religion', title: 'Religion & Community', blurb: 'Optional — share only what you are comfortable with.', optional: true,
    validate: () => ({}),
    Fields: ({ p, h }) => (
      <div className="grid gap-4 sm:grid-cols-2">
        <Select label="Religion" name="religion" options={O.RELIGIONS} value={p.religion} onChange={h} />
        <Input label="Community" name="community" value={p.community} onChange={h} />
        <Input label="Sub-community" name="subCommunity" value={p.subCommunity} onChange={h} />
        <Input label="Gotra" name="gotra" value={p.gotra} onChange={h} />
        <Select label="Manglik status" name="manglik" options={O.MANGLIK} value={p.manglik} onChange={h} />
        <Input label="Time of birth" name="birthTime" type="time" value={p.birthTime} onChange={h} hint="Optional, for horoscope matching." />
        <Input label="Place of birth" name="birthPlace" value={p.birthPlace} onChange={h} />
      </div>
    ),
  },
  {
    id: 'location', title: 'Location', blurb: 'Where the bride or groom lives.',
    validate: (p) => ({ country: req(p.country, 'Country'), city: req(p.city, 'City') }),
    Fields: ({ p, e, h }) => (
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Country" name="country" value={p.country} onChange={h} error={e.country} required />
        <Input label="State / region" name="state" value={p.state} onChange={h} />
        <Input label="City" name="city" value={p.city} onChange={h} error={e.city} required />
        <Select label="Open to relocating?" name="relocate" options={O.YES_NO} value={p.relocate} onChange={h} />
      </div>
    ),
  },
  {
    id: 'preferences', title: 'Partner Preferences', blurb: 'What you are looking for in a partner.',
    validate: (p) => ({
      prefAgeMin: req(p.prefAgeMin, 'Minimum age'), prefAgeMax: req(p.prefAgeMax, 'Maximum age'),
      ...(p.prefAgeMin && p.prefAgeMax && Number(p.prefAgeMin) > Number(p.prefAgeMax) ? { prefAgeMax: 'Maximum age must be at least the minimum age.' } : {}),
      ...(p.prefAgeMin && Number(p.prefAgeMin) < 18 ? { prefAgeMin: 'Minimum age is 18.' } : {}),
    }),
    Fields: ({ p, e, h }) => (
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Preferred age from" name="prefAgeMin" type="number" value={p.prefAgeMin} onChange={h} error={e.prefAgeMin} required />
        <Input label="Preferred age to" name="prefAgeMax" type="number" value={p.prefAgeMax} onChange={h} error={e.prefAgeMax} required />
        <Select label="Religion" name="prefReligion" options={O.RELIGIONS} value={p.prefReligion} onChange={h} />
        <Input label="Community" name="prefCommunity" value={p.prefCommunity} onChange={h} />
        <Select label="Education" name="prefEducation" options={O.EDUCATION} value={p.prefEducation} onChange={h} />
        <Select label="Profession" name="prefProfession" options={O.PROFESSIONS} value={p.prefProfession} onChange={h} />
        <Input className="sm:col-span-2" label="Location" name="prefLocation" value={p.prefLocation} onChange={h} />
        <Textarea className="sm:col-span-2" label="Other expectations" name="prefNotes" rows={3} value={p.prefNotes} onChange={h} />
      </div>
    ),
  },
  {
    id: 'privacy', title: 'Privacy Preferences', blurb: 'You decide who sees your profile.',
    validate: (p) => ({ visibility: req(p.visibility, 'Profile visibility'), contactVisibility: req(p.contactVisibility, 'Contact visibility') }),
    Fields: ({ p, e, h }) => (
      <div className="grid gap-4">
        <Select label="Who can see the full profile?" name="visibility" options={O.PROFILE_VISIBILITY} value={p.visibility} onChange={h} error={e.visibility} required />
        <Select label="When are contact details shown?" name="contactVisibility" options={O.CONTACT_VISIBILITY} value={p.contactVisibility} onChange={h} error={e.contactVisibility} required />
        <Checkbox name="hidePhotoUntilInterest" checked={p.hidePhotoUntilInterest} onChange={h} label="Hide photographs until an interest is accepted" />
      </div>
    ),
  },
];

export function validateSection(section, profile, creator) {
  const found = section.validate(profile, creator);
  return Object.fromEntries(Object.entries(found).filter(([, m]) => m));
}

/** Labelled values for the Review screen. */
export const REVIEW_ROWS = {
  basic: (p, c) => [['Created by', O.PROFILE_FOR.find((x) => x.value === c.relation)?.label], ['Profile photo', p.photo ? p.photo.name : ''], ['Full name', p.fullName], ['Gender', p.gender], ['Date of birth', p.dob], ['Marital status', p.maritalStatus]],
  personal: (p) => [['Height (cm)', p.heightCm], ['Mother tongue', p.motherTongue], ['Diet', p.diet], ['Smoking', p.smoking], ['Drinking', p.drinking], ['About', p.about]],
  career: (p) => [['Education', p.education], ['Institution', p.institution], ['Profession', p.profession], ['Employer', p.employer], ['Annual income', p.annualIncome]],
  family: (p) => [['Family type', p.familyType], ['Family values', p.familyValues], ["Father's occupation", p.fatherOccupation], ["Mother's occupation", p.motherOccupation], ['Siblings', p.siblings]],
  religion: (p) => [['Religion', p.religion], ['Community', p.community], ['Sub-community', p.subCommunity], ['Gotra', p.gotra], ['Manglik status', p.manglik], ['Time of birth', p.birthTime], ['Place of birth', p.birthPlace]],
  location: (p) => [['Country', p.country], ['State / region', p.state], ['City', p.city], ['Open to relocating', p.relocate]],
  preferences: (p) => [['Age range', p.prefAgeMin && p.prefAgeMax ? `${p.prefAgeMin} – ${p.prefAgeMax}` : ''], ['Religion', p.prefReligion], ['Community', p.prefCommunity], ['Education', p.prefEducation], ['Profession', p.prefProfession], ['Location', p.prefLocation], ['Other expectations', p.prefNotes]],
  privacy: (p) => [['Profile visibility', O.PROFILE_VISIBILITY.find((x) => x.value === p.visibility)?.label], ['Contact details', O.CONTACT_VISIBILITY.find((x) => x.value === p.contactVisibility)?.label], ['Hide photos until interest accepted', p.hidePhotoUntilInterest ? 'Yes' : 'No']],
};
