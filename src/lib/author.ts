import { site } from '../config/site';
import { formatLocation } from './format';

/**
 * The parts list for "Fig. 0 — Author". Each part has a numbered balloon on the
 * drawing; `balloon` and `anchor` are coordinates in the figure's 400 × 500 viewBox.
 */
export const authorParts = [
  { n: 1, label: 'Role', value: site.status.label, dot: site.status.open, balloon: [372, 96], anchor: [286, 150] },
  { n: 2, label: 'Stack', value: site.primaryStack.join(', '), dot: false, balloon: [372, 252], anchor: [284, 324] },
  { n: 3, label: 'Based in', value: formatLocation(site.location), dot: false, balloon: [372, 472], anchor: [300, 437] },
] as const;

/**
 * "Fig. 0": the author as a line drawing in a 400 × 500 viewBox, grouped in the
 * order the arrival inks it. AuthorFigure draws all of it.
 */
export const authorFigureGroups = [
  {
    // Body, hood worn up (soft peak at the back, open front), arms and hands.
    name: 'outline',
    width: 1.75,
    paths: [
      'M104 284c-22 8-34 18-39 32-6 25-10 61-11 92-1 19 8 32 25 36 14 4 31 1 47-5l13-5c3 6 8 11 9 18 36 12 101 13 149 1 3-9 5-19 5-28 24-3 39-14 42-32 3-25-7-63-18-88-6-15-14-26-24-34',
      'M102 286C90 262 84 244 86 224C88 210 80 198 82 184C86 150 98 114 120 82C132 64 140 50 152 38C160 30 170 28 178 30C186 32 192 26 202 26C208 26 212 29 218 30C256 34 288 58 304 96C312 116 320 138 318 160C316 176 322 192 318 210C314 236 308 256 300 272',
      'M218 58C200 54 184 60 170 66C154 74 144 92 137 116C128 148 122 168 128 190C132 204 132 216 139 232C150 262 174 284 206 293C224 298 246 296 264 289',
      'M218 58C256 62 286 86 298 122C304 144 308 166 302 188C298 204 302 214 298 224C292 248 280 268 264 289',
      'M105 299c-13 25-16 61-21 93 28-7 49-14 68-18 7 4 12 21 11 32-8 10-15 21-24 28',
      'M290 296c14 24 19 54 23 79-20-1-39-2-60-1-5 7-8 20-6 31 11 9 33 19 55 20',
      'M152 374c6-2 11-4 16-4 7 6 11 21 11 29l-16 7',
      'M253 374l-14-3c-6 8-9 18-7 30l15 4',
    ],
  },
  {
    // Face, aviator glasses, nose, neck and T-shirt collar.
    name: 'face',
    width: 1.5,
    paths: [
      'M274 128C280 150 282 172 278 192C272 214 254 232 230 236C202 240 178 226 166 205C162 196 160 184 159 171',
      'M164 146C184 138 218 137 236 143C242 160 237 186 219 191C196 197 168 180 164 146Z',
      'M248 143C259 138 272 137 281 140C284 155 279 175 267 179C254 182 247 167 248 143Z',
      'M236 144c4-3 9-3 12-1m-12 9c4-3 9-3 12 0M164 147l-8 1',
      'M207 159q2-2 3 1l-1 5q-2 2-3-1zm58-6q2-2 3 0l-1 5q-2 2-3 0z',
      'M248 180c2 5 4 9 5 13 1 4-2 6-6 6-3 0-5-1-7-2',
      'M230 214c9 3 17 1 23-4',
      'M244 234c0 10 2 18 6 26M196 270c12 8 30 8 44 0',
    ],
  },
  {
    // Shoulder-length hair: a swept fringe, and locks falling past the jaw into the hood.
    name: 'hair',
    width: 1.5,
    paths: [
      'M238 64C225 87 200 106 166 120M246 66C236 92 214 112 186 126M254 68C250 94 238 112 222 124M262 72C266 90 270 104 276 118',
      'M168 120C160 140 158 160 159 171M166 205C168 225 174 240 184 250c-3 5-8 6-11 1-3 5-8 6-12 1-3 4-8 5-12 0',
      'M278 118C290 140 298 176 298 214C298 232 294 246 288 256c-2 4-5 5-7 1-2 3-5 3-7-1M272 206c6 14 9 30 10 46',
    ],
  },
  {
    name: 'details',
    width: 1,
    paths: [
      'M218 68C200 66 186 70 174 76C160 84 154 98 150 116C143 140 140 164 143 186',
      'M200 64C185 77 170 93 156 110M222 62C204 84 182 99 162 108M150 140c2 30 6 60 14 96M158 128c0 25 2 50 8 70M284 140c6 22 8 46 6 70',
      'M183 134c12-5 24-6 33-5m33 1c6-4 12-5 19-5',
      'M176 162l10-8m-4 15 16-13m56-6 7-6',
      'M178 233c9 8 21 12 33 13',
      'M112 262C104 236 102 206 106 178M146 60C134 80 126 104 124 130M218 58C200 46 180 38 160 34M174 280c6-4 10-10 12-16M118 288c10 6 22 8 34 6m144-8c-6 6-14 10-22 12',
      'M79 395c-9 5-14 12-16 19m255-36c6 2 11 5 14 10',
      'M190 290c2 14 2 27-1 39m34-35c-2 11 1 25 7 32m-44 4-1 7m46-11 3 7',
      'M93 403c15-4 35-9 51-13m114 0c18-2 38-1 52 0',
      'M171 370c6-7 14-11 22-11l13 2c4 1 4 5 0 6l-13 1c10-1 21 0 29 4 4 2 2 6-2 6l-19-3 17 6c5 2 4 6-1 6l-19-4 14 6c4 2 3 6-2 6l-16-5 7 5c3 3 1 6-3 5l-19-5',
      'M238 374c-7-2-12-3-16-2m10 26c-8-1-16-3-22-6',
      'M160 432c33 9 83 12 128 1',
      'M258 319l-6 5 6 5m9-12-4 14m9-12 6 5-6 5',
    ],
  },
  {
    name: 'hatch',
    width: 0.75,
    paths: [
      'm175 211 9-4m-5 9 12-6m-7 10 13-7m-6 10 12-6',
      'm84 427 13-13m-7 16 15-16m-7 16 13-14',
    ],
  },
];

/** The author's initials: balloon mark (contents rail, link-preview cards) and revision table. */
export const authorInitials = `${site.givenName[0]}${site.familyName[0]}`.toUpperCase();
