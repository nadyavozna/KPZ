import { Router } from 'express';

import { create, list, show, edit, destroy } from 'controllers/contracts';

const router = Router();

router.post('/', create);

router.get('/', list);

router.get('/:id([0-9]+)', show);

router.patch('/:id([0-9]+)', edit);

router.delete('/:id([0-9]+)', destroy);

export default router;
