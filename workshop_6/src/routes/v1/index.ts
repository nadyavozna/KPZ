import { Router } from 'express';

import auth from './auth';
import users from './users';
import clients from './clients';
import contracts from './contracts';

const router = Router();

router.use('/auth', auth);
router.use('/users', users);
router.use('/clients', clients);
router.use('/contracts', contracts);

export default router;
