require("dotenv").config();
const axios = require("axios");
const email = process.argv[2];

const SEGMENT_API_URL = `https://profiles.segment.com/v1/spaces/${process.env.SEGMENT_SPACE_ID}/collections/users/profiles/email:`;

const headers = {
  Authorization: `Basic ${btoa(process.env.SEGMENT_PROFILES_TOKEN + ":")}`,
};

async function fetchProfileTraits() {
  console.log(`Fetching profile for ${email} from SEGMENT API`);
  try {
    const requestURL = `${SEGMENT_API_URL}${email}/traits`; 
    const profile = await axios.get(requestURL, { headers });
    console.log(profile.data);
    return profile.data;
  } catch (err) {
    console.error("Error:", err.message || err);
    process.exit(3);
  }
}

async function fetchProfileEvents() {
  console.log(`Fetching profile events for ${email} from SEGMENT API`);
  try {
    const requestURL = `${SEGMENT_API_URL}${email}/events`;
    const events = await axios.get(requestURL, { headers });
    console.log(events.data);
    return events.data;
  } catch (err) {
    console.error("Error:", err.message || err);
    process.exit(3);
  }
}

fetchProfileTraits();
fetchProfileEvents();
