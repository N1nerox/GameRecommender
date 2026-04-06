import { useState } from "react";

const genres = [
        { name: "Action", slug: "action" },
        { name: "Adventure", slug: "adventure" },
        { name: "RPG", slug: "role-playing-games-rpg" },
        { name: "Strategy", slug: "strategy" },
        { name: "Racing", slug: "racing" },
        { name: "Shooter", slug: "shooter" },
        { name: "Fighting", slug: "fighting" },
        { name: "Puzzle", slug: "puzzle" },
        { name: "Arcade", slug: "arcade" },
        { name: "Simulation", slug: "simulation" },
        { name: "Sports", slug: "sports" },
        { name: "Family", slug: "family" },
        { name: "Board Games", slug: "board-games" },
        { name: "Educational", slug: "educational" },
        { name: "Casual", slug: "casual" },
        { name: "Indie", slug: "indie" },
        { name: "Massively Multiplayer", slug: "massively-multiplayer" },
        { name: "Platformer", slug: "platformer" },
        { name: "Card", slug: "card" }
    ]

    const platforms = [
        { name: "PC", slug: "4" },
        { name: "PlayStation 4", slug: "18" },
        { name: "PlayStation 5", slug: "187" },
        { name: "Xbox One", slug: "1" },
        { name: "Xbox Series S/X", slug: "186" },
        { name: "Nintendo Switch", slug: "7" },
        { name: "iOS", slug: "3" },
        { name: "Android", slug: "21" },
        { name: "Linux", slug: "6" },
        { name: "macOS", slug: "5" }
    ]

    const tags = [
        { name: "Multiplayer", slug: "multiplayer" },
        { name: "Singleplayer", slug: "singleplayer" },
        { name: "Co-op", slug: "co-op" },
        { name: "Atmospheric", slug: "atmospheric" },
        { name: "Open World", slug: "open-world" },
        { name: "Story Rich", slug: "story-rich" },
        { name: "Difficult", slug: "difficult" },
        { name: "First-Person", slug: "first-person" },
        { name: "Third-Person", slug: "third-person" },
        { name: "2D", slug: "2d" },
        { name: "3D", slug: "3d" },
        { name: "Horror", slug: "horror" },
        { name: "Sci-Fi", slug: "sci-fi" },
        { name: "Fantasy", slug: "fantasy" },
        { name: "Funny", slug: "funny" },
        { name: "Violent", slug: "violent" },
        { name: "Gore", slug: "gore" },
        { name: "Nostalgic", slug: "nostalgic" },
        { name: "Relaxing", slug: "relaxing" },
        { name: "Great Soundtrack", slug: "great-soundtrack" },
        { name: "Sandbox", slug: "sandbox" },
        { name: "FPS", slug: "fps" },
        { name: "Exploration", slug: "exploration" }
    ]



function SurveyForm({ onSubmit }) {

    const [selectedGenres, setSelectedGenres] = useState([])
    const [selectedPlatform, setSelectedPlatform] = useState("")
    const [selectedTags, setSelectedTags] = useState([])
    const [error, setError] = useState(null);

    const handleSubmit = () => {
        if(selectedGenres.length === 0 && !selectedPlatform && selectedTags.length === 0){
            setError("Please select at least one filter in each category.");
            return;
        }

        setError(null);

        onSubmit({
            genres: selectedGenres,
            platform: selectedPlatform,
            tags: selectedTags
        });

    };

    const toggleGenre = (slug) => {
        setSelectedGenres(prev =>
            prev.includes(slug) ? prev.filter(g => g !== slug) :[...prev, slug]
        );
    };

    const toggleTag = (slug) => {
        setSelectedTags(prev =>
            prev.includes(slug) ? prev.filter(t => t !== slug) : [...prev, slug]
        );
    };


    return(
        <div>
            <div className="form-section">
                <h2 className="form-title">What genre do you prefer?</h2>
                {genres.map((genre) => (
                        <button
                            key={genre.slug}
                            onClick={()=> toggleGenre(genre.slug)}
                            className={'genre-button ' + (selectedGenres.includes(genre.slug) ? "selected" : "")}
                        >
                            {genre.name}
                        </button>
                ))}
            </div>
            <div className="form-section">
                <h2 className="form-title">What platform do you prefer?</h2>
                {platforms.map((platform)=>(
                    <button
                            key={platform.slug}
                            className={'platform-button ' + (selectedPlatform=== platform.slug ? "selected" : "")}
                            onClick={()=>setSelectedPlatform(platform.slug)}
                        >
                            {platform.name}
                        </button>
                ))}
            </div>
            <div className="form-section">
                <h2 className="form-title">What tags do you prefer?</h2>
                {tags.map((tag)=>(
                    <button
                    key={tag.slug}
                    onClick={()=> toggleTag(tag.slug)}
                    className={'tag-button ' + (selectedTags.includes(tag.slug) ? "selected" : "")}
                    >
                        {tag.name}
                    </button>
                ))}
            </div>
            <div className="submit-section">
                <button className="submit-button" onClick={handleSubmit}>
                Find Games
                </button>
                {error && <p className="error">{error}</p>}
            </div>
        </div>

        
    )

    
}

export default SurveyForm;