import './cards.css'
import CardDeck from "./lib/CardDeck.ts";
import Card from './lib/Card.ts';
import {useState} from "react";

const Cards = () => {

    const [cardDeck] = useState(() => new CardDeck());
    const [cards, setCards] = useState<Card[]>([]);

    const getSuit = (suit: string) => {
        if (suit === 'hearts') return '♥';
        if (suit === 'diams') return '♦';
        if (suit === 'clubs') return '♣';
        if (suit === 'spades') return '♠';
    }

    if (cards.length === 0) {
        return (
            <div className="btn-container">
                <button className="btn" onClick={() => setCards(cardDeck.getCards(5))}> Deal the cards!</button>
            </div>
        )
    }

    return (
        <div className='playingCards faceImages'>
            {cards.map((card, index) => (
                <span className={`card rank-${card.rank.toLowerCase()} ${card.suit}`} key={index}>
                <span className="rank">{card.rank.toUpperCase()}</span>
                <span className="suit">{getSuit(card.suit)}</span>
            </span>
            ))}
        </div>
    );
};

export default Cards;