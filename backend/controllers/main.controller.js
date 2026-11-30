import cities from '../data/cities.json' with { type: 'json' };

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
}

export const mainController = new MainController(); 