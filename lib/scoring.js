const EXPERIENCE_POINTS = { beginner: 0, under2: 8, '2to5': 14, over5: 20 };
const LEVEL_POINTS = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5, C2: 6, Native: 6, Natif: 6 };

function scoreLanguages(languages = []) {
  if (!languages.length) return 0;
  const average = languages.reduce((sum, language) => sum + (LEVEL_POINTS[language.readLevel] || 0) + (LEVEL_POINTS[language.writtenLevel] || 0) + (LEVEL_POINTS[language.spokenLevel] || 0), 0) / (languages.length * 3);
  return Math.round((average / 6) * 20);
}

function scoreAvailability(values = {}) {
  const hours = Number(values.hours);
  if (!Number.isFinite(hours)) return 0;
  if (hours >= 20) return 10;
  if (hours >= 10) return 7;
  if (hours >= 5) return 4;
  return 2;
}

function scoreEquipment(values = {}) {
  return (values.computer === 'yes' ? 6 : 0) + (values.headset === 'yes' ? 4 : 0);
}

function scoreApplication({ values = {}, languages = [], testPercent = null } = {}) {
  const test = testPercent === null || testPercent === undefined ? null : Math.max(0, Math.min(40, Math.round(Number(testPercent) * 0.4)));
  const languagesScore = scoreLanguages(languages);
  const experience = EXPERIENCE_POINTS[values.experienceLevel] || 0;
  const availability = scoreAvailability(values);
  const equipment = scoreEquipment(values);
  const total = (test || 0) + languagesScore + experience + availability + equipment;
  return {
    total,
    max: test === null ? 60 : 100,
    partial: test === null,
    components: { test, languages: languagesScore, experience, availability, equipment }
  };
}

module.exports = { scoreApplication, scoreLanguages, EXPERIENCE_POINTS, LEVEL_POINTS };
