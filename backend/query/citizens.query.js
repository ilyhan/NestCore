import citizens from '../data/citizens.json' with { type: 'json' };
import cities from '../data/cities.json' with { type: 'json' };
import ages from '../data/age.json' with { type: 'json' };
import { rename, writeFile } from 'node:fs/promises';

const citizensFile = new URL('../data/citizens.json', import.meta.url);
const tempFile = new URL('../data/citizens.json.tmp', import.meta.url);

let pendingWrite = Promise.resolve();

export const updateCitizen = (id, patch) => {
    const operation = pendingWrite.then(async () => {
        const index = citizens.findIndex(({ general }) => String(general.id) === id);
        if (index === -1) return null;

        const current = citizens[index];
        const updated = {
            ...current,
            ...patch,
            general: { ...current.general, ...patch.general },
        };

        const next = [...citizens];
        next[index] = updated;

        await writeFile(tempFile, JSON.stringify(next, null, 2) + '\n', 'utf8');
        await rename(tempFile, citizensFile);

        citizens[index] = updated;
        return updated;
    });

    pendingWrite = operation.catch(() => undefined);
    return operation;
};

const getAge = (dateBirtday, today) => {
    const [year, month, day] = dateBirtday.split('-').map(Number);
    const currentMonth = today.getMonth() + 1;

    const birthdayPassed =
        currentMonth > month ||
        (currentMonth === month && today.getDate() >= day);

    return today.getFullYear() - year - (birthdayPassed ? 0 : 1);
};

export const getFilteredCitizens = ({ search = '', filters = {} } = {}) => {
    const { city = [], sex = [], age = [] } = filters;
    const terms = search.trim().toLowerCase().split(/\s+/).filter(Boolean);

    const cityNames = cities
        .filter(({ id }) => city.includes(id))
        .map(({ name }) => name);

    const ageRanges = ages.filter(({ id }) => age.includes(id));
    const today = new Date();

    return citizens
        .map(({ general }) => general)
        .filter((person) => {
            const fullName = [person.lastName, person.firstName, person.middleName]
                .join(' ')
                .toLowerCase();

            if (!terms.every((term) => fullName.includes(term))) return false;
            if (city.length && !cityNames.includes(person.city)) return false;
            if (sex.length && !sex.includes(person.sex)) return false;
            if (!age.length) return true;

            const years = getAge(person.dateBirtday, today);

            return ageRanges.some(
                ({ min, max }) => years >= min && (max === null || years <= max),
            );
        });
};

export const getCitizensPage = (params = {}) => {
    const page =
        Number.isSafeInteger(params.page) && params.page > 0 ? params.page : 1;

    const pageSize =
        Number.isSafeInteger(params.pageSize) && params.pageSize > 0
            ? params.pageSize
            : 10;

    const rows = getFilteredCitizens(params);
    const total = rows.length;
    const offset = (page - 1) * pageSize;

    return {
        items: rows.slice(offset, offset + pageSize),
        page,
        pageSize,
        total,
        totalPages: Math.ceil(total / pageSize),
    };
};

export const getCitizenById = (id) => {
    const result = citizens.find(({ general }) => String(general.id) === String(id))
    return result;
}
