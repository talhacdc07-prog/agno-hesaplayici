// shortcut: tek harf-notu tablosu (4'luk sistem); universiteye gore farkliysa GRADES duzenlenmeli.
export const GRADES = { AA: 4, BA: 3.5, BB: 3, CB: 2.5, CC: 2, DC: 1.5, DD: 1, FD: 0.5, FF: 0 };

// courses: [{credit, grade}]; prev: {gpa, credits} onceki donemlerin ozeti (opsiyonel)
export function gpa(courses, prev = { gpa: 0, credits: 0 }) {
  const valid = courses.filter((c) => c.credit > 0 && c.grade in GRADES);
  const credits = valid.reduce((a, c) => a + c.credit, 0);
  const points = valid.reduce((a, c) => a + c.credit * GRADES[c.grade], 0);
  const total = credits + (prev.credits || 0);
  return {
    semester: credits ? points / credits : 0,
    cumulative: total ? (points + (prev.gpa || 0) * (prev.credits || 0)) / total : 0,
    credits,
  };
}
