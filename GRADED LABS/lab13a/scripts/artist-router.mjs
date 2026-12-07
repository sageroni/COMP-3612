import { artists } from './artist-data-provider.mjs';

const jsonMessage = (msg) => {
    return { message: msg };
};

// /api/artists - Returns JSON for all artists
const handleAllArtists = (app) => {
    app.get('/api/artists', (req, resp) => {
        resp.json(artists);
    });
};

// /api/artists/id - Return JSON for single artist with the supplied ArtistId
const handleSingleArtist = (app) => {
    app.get('/api/artists/:id', (req, resp) => {
        const idToFind = req.params.id;
        const matches = artists.filter(obj => idToFind === obj.ArtistID);
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`Artist ID ${idToFind} not found`));
        }
    });
};

// /api/artists/nationality/value - Case-insensitive match on Nationality
const handleNationalitySearch = (app) => {
    app.get('/api/artists/nationality/:value', (req, resp) => {
        const nationality = req.params.value.toLowerCase();
        const matches = artists.filter(obj => obj.Nationality.toLowerCase() === nationality);
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No artists found with nationality ${req.params.value}`));
        }
    });
};

// /api/artists/name/value - Case-insensitive startsWith match on LastName
const handleNameSearch = (app) => {
    app.get('/api/artists/name/:value', (req, resp) => {
        const substring = req.params.value.toLowerCase();
        const matches = artists.filter(obj => obj.LastName.toLowerCase().startsWith(substring));
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No artists found starting with ${req.params.value}`));
        }
    });
};

export { 
    handleAllArtists, 
    handleSingleArtist, 
    handleNationalitySearch, 
    handleNameSearch 
};