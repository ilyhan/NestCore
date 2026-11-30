import cities from '../data/cities.json' with { type: 'json' };
import ages from '../data/age.json' with { type: 'json' };
import { getAgeStatistics, getTopCities, getCitizensStatistics } from '../query/main.query.js';


// В запросах использую задержку для имитацции задержки ответа от сервева
class MainController {
    async getCities(_, res) {
        try {
            setTimeout(() => {
                return res.status(200).json(cities)
            }, 1000);
        } catch (e) {
            return res.status(500).json({ error: "Произошла ошибка получения данных", message: e.message });
        }
    }

    async getAges(_, res) {
        try {
            setTimeout(() => {
                return res.status(200).json(ages)
            }, 1000);
        } catch (e) {
            return res.status(500).json({ error: "Произошла ошибка получения данных", message: e.message });
        }
    }

    async getStatistics(_, res) {
        try {
            const citizensStatistics = getCitizensStatistics();
            const topCities = getTopCities();
            const ageStatistics = getAgeStatistics();

            setTimeout(() => {
                return res.status(200).json({ common: citizensStatistics, cities: topCities, age: ageStatistics })
            }, 1000);
        } catch (e) {
            return res.status(500).json({ error: "Произошла ошибка получения данных", message: e.message });
        }
    }
}

export const mainController = new MainController(); 