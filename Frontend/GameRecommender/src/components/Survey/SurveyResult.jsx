

function SurveyResult({ result }) {

    console.log("SurveyResult got:", result);
    
    return(
        <div className="result-section">
            <h2 className="result-title">We recommend you to try:</h2>
            <div className="game-cards">
                {result.map((game) => (
                    <div key={game.id} className="game-card">
                        <h3>{game.name}</h3>
                        <img src={game.background_Image} alt={game.name} />
                        <p>Released: {game.released}</p>
                        <p>Rating: {game.rating}</p>
                        <p>Metacritic: {game.metacritic}</p>
                        <p>Updated: {game.updated}</p>
                    </div>
                ))}
            </div>

        </div>
    )
}

export default SurveyResult;