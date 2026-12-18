export interface RiddleItem {
  /** Μοναδικό αναγνωριστικό γρίφου */
  id: string;
  /** Σύντομη ένδειξη γρίφου */
  chapterLabel: string;
  /** Τίτλος του γρίφου */
  title: string;
  /** Το κείμενο του γρίφου (προαιρετικό αν έχει εικόνα) */
  prompt?: string;
  /** Προαιρετική εικόνα γρίφου */
  imageSrc?: string;
  /** Περιγραφή εικόνας για προσβασιμότητα */
  imageAlt?: string;
  /** Προαιρετική λίστα ημερομηνιών */
  dates?: string[];
  /** Ειδική διάταξη γρίφου */
  variant?:
    | 'default'
    | 'instagram-arrow'
    | 'tiktok-repost-caps'
    | 'instagram-person-circle'
    | 'portrait-friend-firstname';
  /**
   * Αποδεκτοί κωδικοί (δεν παίζουν ρόλο τα κεφαλαία, τα κενά ή οι τόνοι).
   * Μπορείς να βάλεις έναν ή περισσότερους κωδικούς για τον ίδιο γρίφο.
   */
  acceptedCodes: string[];
  /** Προαιρετική βοήθεια αν κολλήσει */
  hint?: string;
  /** Τίτλος και μήνυμα που εμφανίζονται μόλις λυθεί ο γρίφος */
  successTitle: string;
  successMessage: string;
}

export const SITE_CONFIG = {
  /** Τίτλος στο πάνω μέρος της σελίδας */
  brandTitle: 'Εμείς',
  /** Κύριος τίτλος της αρχικής σελίδας */
  coverTitle: 'Πάτα το «Ξεκίνα» για να εμφανιστεί ο πρώτος γρίφος!',
  /** Προαιρετική σύντομη περιγραφή στην αρχική σελίδα (άδειο αν δεν θέλεις υπότιτλο) */
  coverDescription: '',
  /** Κείμενο του κύριου κουμπιού εκκίνησης */
  startButtonLabel: 'Ξεκίνα',
  /** Τελική οθόνη όταν ολοκληρωθούν όλοι οι γρίφοι */
  finaleTitle: 'Τώρα μπορούμε να ανταλλάξουμε επιτέλους δώρα.',
  finaleMessage: 'Σ’ αγαπώ πολύ.',
};

/**
 * ΛΙΣΤΑ ΓΡΙΦΩΝ
 * ----------------
 * Για να προσθέσεις νέο γρίφο, πρόσθεσε ένα ακόμα αντικείμενο μέσα στο array.
 */
export const RIDDLES: RiddleItem[] = [
  {
    id: 'riddle-1',
    chapterLabel: 'Γρίφος 01',
    title: 'Γρίφος 01',
    prompt: 'Laoura our little ...',
    acceptedCodes: ['comedian'],
    successTitle: 'Το βρήκες!',
    successMessage: 'Ο πρώτος γρίφος λύθηκε.',
  },
  {
    id: 'riddle-2',
    chapterLabel: 'Γρίφος 02',
    title: 'Γρίφος 02',
    imageSrc: './assets/aistudio/Screenshot_2026-12-17_221932_992895b8.jpg',
    imageAlt: 'Ανάποδη φωτογραφία γρίφου',
    acceptedCodes: ['hmsost'],
    successTitle: 'Το βρήκες!',
    successMessage: 'Ο δεύτερος γρίφος λύθηκε.',
  },
  {
    id: 'riddle-3',
    chapterLabel: 'Γρίφος 03',
    title: 'Γρίφος 03',
    variant: 'instagram-arrow',
    prompt: 'Μην ακούς κανέναν Λάουρα. Ούτε εμένα',
    acceptedCodes: ['_jasondam_', '@_jasondam_'],
    successTitle: 'Το βρήκες!',
    successMessage: 'Ο τρίτος γρίφος λύθηκε.',
  },
  {
    id: 'riddle-4',
    chapterLabel: 'Γρίφος 04',
    title: 'Γρίφος 04',
    dates: [
      '11/03/2025',
      '11/03/2025',
      '11/03/2025',
      '11/03/2025',
      '12/03/2025',
      '12/03/2025',
      '12/03/2025',
      '17/03/2025',
      '17/03/2025',
      '17/03/2025',
      '17/03/2025',
      '17/03/2025',
      '17/03/2025',
      '25/07/2026',
      '29/07/2026',
      '30/07/2026',
      '30/07/2026',
      '31/07/2026',
    ],
    acceptedCodes: ['paris18'],
    successTitle: 'Το βρήκες!',
    successMessage: 'Ο τέταρτος γρίφος λύθηκε.',
  },
  {
    id: 'riddle-5',
    chapterLabel: 'Γρίφος 05',
    title: 'Γρίφος 05',
    variant: 'tiktok-repost-caps',
    prompt: '11/12/2026',
    acceptedCodes: ['always'],
    successTitle: 'Το βρήκες!',
    successMessage: 'Ο πέμπτος γρίφος λύθηκε.',
  },
  {
    id: 'riddle-6',
    chapterLabel: 'Γρίφος 06',
    title: 'Γρίφος 06',
    variant: 'instagram-person-circle',
    prompt: 'Πάντως, σήμερα θα έχει ήλιο έξω',
    acceptedCodes: ['orestis.26', '@orestis.26'],
    successTitle: 'Το βρήκες!',
    successMessage: 'Ο έκτος γρίφος λύθηκε.',
  },
  {
    id: 'riddle-7',
    chapterLabel: 'Γρίφος 07',
    title: 'Γρίφος 07',
    variant: 'portrait-friend-firstname',
    imageSrc: './assets/aistudio/Screenshot_2026-12-18_120538_5226209b.jpg',
    imageAlt: 'Φωτογραφία γρίφου',
    acceptedCodes: ['dimitra'],
    successTitle: 'Το βρήκες!',
    successMessage: 'Ο έβδομος γρίφος λύθηκε.',
  },
];
