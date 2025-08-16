import { Router } from 'express';
import { MachineryController } from './machinery.controller';

export const machineryRouter = Router();
const c = new MachineryController();

machineryRouter.get('/', c.getAll.bind(c));
machineryRouter.get('/status/:status', c.getByStatus.bind(c));
machineryRouter.post('/', c.create.bind(c));
machineryRouter.put('/:id', c.update.bind(c));
machineryRouter.delete('/:id', c.delete.bind(c));
machineryRouter.get('/report', c.report.bind(c));

export default machineryRouter;
