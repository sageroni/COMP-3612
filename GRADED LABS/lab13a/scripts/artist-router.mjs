import { artists } from './artist-data-provider.mjs';

const jsonMessage = (msg) => {
    return { message: msg };
};

// 1. Return all artists
const handleAllArtists = (app) => {
    app.get('/api/artists', (req, resp) => {
        resp.json(artists);
    });
};

// 2. Return single artist with supplied ArtistId
const handleSingleArtist = (app) => {
    app.get('/api/artists/:id', (req, resp) => {
        const idToFind = parseInt(req.params.id);
        const matches = artists.filter(obj => obj.ArtistId === idToFind);
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`Artist ID ${req.params.id} not found`));
        }
    });
};

// 3. Return all artists with specified Nationality (case-insensitive)
const handleNationalitySearch = (app) => {
    app.get('/api/artists/nationality/:value', (req, resp) => {
        const natToFind = req.params.value.toLowerCase();
        const matches = artists.filter(obj => 
            obj.Nationality && obj.Nationality.toLowerCase() === natToFind
        );
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No artists found with nationality ${req.params.value}`));
        }
    });
};

// 4. Return all artists whose LastName starts with specified value (case-insensitive)
const handleNameSearch = (app) => {
    app.get('/api/artists/name/:value', (req, resp) => {
        const prefix = req.params.value.toLowerCase();
        const matches = artists.filter(obj => 
            obj.LastName && obj.LastName.toLowerCase().startsWith(prefix)
        );
        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(`No artist matches found starting with ${req.params.value}`));
        }
    });
};

export { handleAllArtists, handleSingleArtist, handleNationalitySearch, handleNameSearch };