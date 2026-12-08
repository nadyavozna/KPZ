import { Router } from 'express';

import { create, list, show, edit, destroy } from 'controllers/clients';
import { validatorCreate } from 'middleware/validation/clients/validatorCreate';
import { validatorEdit } from 'middleware/validation/clients/validatorEdit';

const router = Router();

router.post('/', validatorCreate, create);

router.get('/', list);

router.get('/:id([0-9]+)', show);

router.patch('/:id([0-9]+)', validatorEdit, edit);

router.delete('/:id([0-9]+)', destroy);

export default router;
