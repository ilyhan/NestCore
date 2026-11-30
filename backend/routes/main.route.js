import express from 'express';
import { mainController } from '../controllers/main.controller.js';

const mainRouter = express.Router();

mainRouter.get('/cities', mainController.getCities);
mainRouter.get('/ages', mainController.getAges);
mainRouter.get('/statistics', mainController.getStatistics);

export default mainRouter;