/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Router } from 'express';
import { getSkills, getProjects, getProfile, submitContact, getDatabaseStatus } from '../controllers/portfolioController';

const router = Router();

// Retrieve database connection status
router.get('/db-status', getDatabaseStatus);

// Retrieve skills
router.get('/skills', getSkills);

// Retrieve projects
router.get('/projects', getProjects);

// Retrieve personal profile information
router.get('/profile', getProfile);

// Submit contact form
router.post('/contact', submitContact);

export default router;
