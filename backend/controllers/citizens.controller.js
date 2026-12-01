import { getCitizensPage, getCitizenById, updateCitizen } from "../query/citizens.query.js";

class CitizensController {
    async getCitizens(req, res) {
        try {
            const citizens = getCitizensPage(req.body);

            setTimeout(() => {
                return res.status(200).json(citizens)
            }, 1000);
        } catch (e) {
            return res.status(500).json({ error: "Произошла ошибка получения данных", message: e.message });
        }
    }

    async getCitizenById(req, res) {
        try {
            const id = req.params.id;
            const citizens = getCitizenById(id);

            setTimeout(() => {
                return res.status(200).json(citizens)
            }, 1000);
        } catch (e) {
            return res.status(500).json({ error: "Произошла ошибка получения данных", message: e.message });
        }
    }

    async updateCitizen(req, res) {
        try {
            const citizen = await updateCitizen(req.params.id, req.body);

            setTimeout(() => {
                return res.json(citizen);
            }, 1000);
        } catch (e) {
            return res.status(500).json({ error: "Произошла ошибка получения данных", message: e.message });
        }
    }
}

export const citizensController = new CitizensController(); 