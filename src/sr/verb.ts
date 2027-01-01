/** At være, biti, i presente: de korte former, de nægtende og de lange til korte svar. Personerne er jeg, du, han/hun/det, vi, I/De, de. */
export const PERSONS: [string, string][] = [['ja', 'jeg'], ['ti', 'du'], ['on, ona, ono', 'han, hun, det'], ['mi', 'vi'], ['vi, Vi', 'I, De'], ['oni, one, ona', 'de']]
export const SHORT = ['sam', 'si', 'je', 'smo', 'ste', 'su']
export const NEG = ['nisam', 'nisi', 'nije', 'nismo', 'niste', 'nisu']
export const LONG = ['jesam', 'jesi', 'jeste', 'jesmo', 'jeste', 'jesu']
export const FORMS = { short: SHORT, neg: NEG, long: LONG }
export type FormKind = keyof typeof FORMS
