import { Router } from 'express';
import { addShortlist, listShortlist, receivedInterests, removeShortlist, respondToInterest, sendInterest, sentInterests, validId } from '../controllers/social.controller.js';

export const shortlist = Router();
shortlist.get('/', listShortlist);
shortlist.post('/:id', validId, addShortlist);
shortlist.delete('/:id', validId, removeShortlist);

export const interests = Router();
interests.get('/sent', sentInterests);
interests.get('/received', receivedInterests);
interests.post('/:id', validId, sendInterest);
interests.patch('/:id', validId, respondToInterest);
