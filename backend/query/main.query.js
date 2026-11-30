import ages from '../data/age.json' with { type: 'json' };
import citizens from '../data/citizens.json' with { type: 'json' };

export const getTopCities = () => {
    const counts = {};

    for (const { general: { city } } of citizens) {
        counts[city] = (counts[city] ?? 0) + 1;
    }

    return Object.entries(counts)
        .sort(([, countA], [, countB]) => countB - countA)
        .slice(0, 5)
        .map(([label, count]) => ({ label, count }));
};

export const getAgeStatistics = (today = new Date()) => {
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth() + 1;
    const currentDay = today.getDate();
    const groups = ages.map((range) => ({ ...range, count: 0 }));

    for (const { general } of citizens) {
        const [year, month, day] = general.dateBirtday.split('-').map(Number);

        const birthdayPassed =
            currentMonth > month ||
            (currentMonth === month && currentDay >= day);

        const age = currentYear - year - (birthdayPassed ? 0 : 1);
        const group = groups.find(
            ({ min, max }) => age >= min && (max === null || age <= max),
        );

        if (group) group.count++;
    }

    return groups.map(({ label, count }) => ({ label, count }));
};

export const getCitizensStatistics = () => {
    let men = 0;
    let women = 0;
    let withPassport = 0;

    for (const { general, documents } of citizens) {
        if (general.sex === 'men') men++;
        else if (general.sex === 'women') women++;

        const passport = documents?.passport;

        if (
            passport &&
            [
                passport.series,
                passport.number,
                passport.issuedBy,
                passport.issueDate,
                passport.departmentCode,
            ].every((value) => typeof value === 'string' && value.trim() !== '')
        ) {
            withPassport++;
        }
    }

    return { total: citizens.length, men, women, withPassport };
};