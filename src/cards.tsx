import './cards.css'
import CardDeck from "./lip/CardDeck.ts";

const Cards = () => {

    const props = {
       rank: 'k',
       suit: 'hearts'
    }

    const cardsClasses =`card rank-${props.rank} ${props.suit}`;

    let cardSuit= '';

    if(props.suit === 'hearts'){
        cardSuit ='♥';
    } else if(props.suit === 'diams'){
        cardSuit = '♦';
    } else if (props.suit === 'clubs'){
        cardSuit = '♣';
    } else {
        cardSuit ='♠'
    }

    const cardDeck = new CardDeck();
    console.log(cardDeck);

    return (

        <div className='playingCards faceImages'>
            <span className={cardsClasses}>
                <span className="rank">{props.rank.toUpperCase()}</span>
                <span className="suit">{cardSuit}</span>
            </span>
        </div>
    );
};

export default Cards;