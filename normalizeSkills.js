function normalizeSkills(skills) {
  const unique = [...new Set(skills)];
  return unique.map(skill => skill.trim());
}

module.exports = normalizeSkills;
