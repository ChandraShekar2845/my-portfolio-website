const experienceStartDate = new Date(2025, 11, 1);

export const getExperienceDuration = (today = new Date()) => {
  let totalMonths = (today.getFullYear() - experienceStartDate.getFullYear()) * 12 +
    today.getMonth() - experienceStartDate.getMonth();

  if (today.getDate() < experienceStartDate.getDate()) {
    totalMonths -= 1;
  }

  return {
    years: Math.floor(totalMonths / 12),
    months: totalMonths % 12,
  };
};
