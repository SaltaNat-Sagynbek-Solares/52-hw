import  Card from "./Card";

class CardDeck{
    public cardDeck: Card[] = [];

    private suits  = ['diams', 'hearts', 'clubs', 'spades'];
    private ranks = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];

    constructor() {
        this.suits.forEach(suite => {
            this.ranks.forEach(rank =>{
                const card = new Card(rank, suite);
                this.cardDeck.push(card);
            })
        })
    }

    getCard(): Card {
        const randomNum = Math.floor(Math.random() * this.cardDeck.length);
        return this.cardDeck[randomNum];
    }

    getCards(howMany: number): Card[]
}

export default CardDeck;