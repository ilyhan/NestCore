import express from 'express';
import { citizensController } from '../controllers/citizens.controller.js';

const citizensRouter = express.Router();

citizensRouter.post('/citizens', citizensController.getCitizens);
citizensRouter.get('/citizens/:id', citizensController.getCitizenById);
citizensRouter.patch('/citizens/update/:id', citizensController.updateCitizen);

export default citizensRouter;