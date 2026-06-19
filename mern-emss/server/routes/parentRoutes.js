import express from 'express';
import {
  getParents,
  getParentById
} from '../controllers/parentController.js';

const router = express.Router();

router.get('/', getParents);
router.get('/:id', getParentById);

export default router;
