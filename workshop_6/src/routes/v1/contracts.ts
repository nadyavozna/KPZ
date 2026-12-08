import { Router } from 'express';

import { create, list, show, edit, destroy } from 'controllers/contracts';
import { validatorCreate } from 'middleware/validation/contracts/validatorCreate';
import { validatorEdit } from 'middleware/validation/contracts/validatorEdit';

const router = Router();

router.post('/', validatorCreate, create);

router.get('/', list);

router.get('/:id([0-9]+)', show);

router.patch('/:id([0-9]+)', validatorEdit, edit);

router.delete('/:id([0-9]+)', destroy);

export default router;
