const URL = require("../model/url.js");
const { nanoid } = require("nanoid");

const URL_LENGTH = 8;

// 🔥 Generate Short URL
async function handleGenerateShortUrl(req, res) {
  try {
    const { redirectUrl } = req.body;

    if (!redirectUrl) {
      return res.status(400).json({ err: "Send proper Url" });
    }

    const shortId = nanoid(URL_LENGTH);

    await URL.create({
      shortId,
      redirectUrl,
      visitedSite: [],
    });

    return res.status(201).json({
      message: "Url generated successfully",
      shortId,
    });

  } catch (err) {
    return res.status(500).json({ err: err.message });
  }
}

// 🔥 Redirect to Original URL
async function redirectToPreviousUrl(req, res) {
  try {
    const id = req.params.id;

    if (!id) {
      return res.status(400).json({ err: "Please Enter proper id" });
    }

    const outputUrl = await URL.findOneAndUpdate(
      { shortId: id },
      {
        $push: {
          visitedSite: {
            timestamp: Date.now(),
          },
        },
      }
    );

    if (!outputUrl) {
      return res.status(404).json({ err: "URL not found" });
    }

    return res.redirect(outputUrl.redirectUrl);

  } catch (err) {
    return res.status(500).json({ err: err.message });
  }
}

// 🔥 Analytics
async function getAnalyticsOfVisitedSite(req, res) {
  try {
    const id = req.params.id;

    if (!id) {
      return res.status(400).json({ err: "Please Enter proper id" });
    }

    const outputObj = await URL.findOne({ shortId: id });

    if (!outputObj) {
      return res.status(404).json({ err: "URL not found" });
    }

    return res.status(200).json({
      totalClicks: outputObj.visitedSite.length,
      analytics: outputObj.visitedSite,
      redirectedUrl: outputObj.redirectUrl
    });

  } catch (err) {
    return res.status(500).json({ err: err.message });
  }
}

module.exports = {
  handleGenerateShortUrl,
  redirectToPreviousUrl,
  getAnalyticsOfVisitedSite,
};