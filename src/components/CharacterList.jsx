

function CharacterList ( {characters} ) {


    return(
        <div className="character-list">
            {characters.map((character)=>{
                return (
                    <div className="character-list-item">
                
                <div className="img-item">
                    <img src={character.img} alt="gruzitsa" />
                    <div className="super"></div>
                </div>
                <div className="about">
                    <h3 className="char-name">{character.name}</h3>
                    <span className="char-actor">{character.actor}</span>
                    <span className="char-gender">{character.gender}</span>
                    <span className="char-house">{character.house}</span>
                    <span className="char-wand-core">{character.wand}</span>
                    <span className="char-alive">{character.alive}</span>
                </div>
                </div>
                )
            })}
            
        </div>
    )

}

export default CharacterList;