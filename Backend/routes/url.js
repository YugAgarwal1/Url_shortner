const express = require('express');
const urlRouter = express.Router();
const {handleGenerateShortUrl, redirectToPreviousUrl, getAnalyticsOfVisitedSite} = require('../controllers/url.js');

urlRouter.post('/', handleGenerateShortUrl);

urlRouter.get('/:id', redirectToPreviousUrl);

urlRouter.get('/analytics/:id', getAnalyticsOfVisitedSite);

module.exports = {
    urlRouter
}