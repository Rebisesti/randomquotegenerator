// Random Quote Generator Function

function generateQuote() {
    const quotes = [
        {
            quote: "I have witnessed their capacity for courage, and though we are worlds apart, like us, there’s more to them than meets the eye. I am Optimus Prime and I send this message to any surviing Autobots taking refuge amoung the stars. We are here. We are waiting",
            author: "Optimus Prime"
           
        },
        {
            quote: "Whether you win or lose, looking back and learning from your experience is a part of life.",
            author: "All-Might"
        },
        {
            quote: "The ability to destroy a plant is insigficant next to the power of the force.",
            author: "Darth Vader"
        },
        {
            quote: "I know what it’s like to lose. To feel so desperately that you’re right, yet to fail nonetheless. Dread it. Run from it. Destiny arrives all the same. And now it’s here. Or should I say, I am.",
            author: "Thanos"
        }
    ];

    let arrayIndex = Math.floor(Math.random() * quotes.length);

    document.getElementById("quotation").innerHTML = quotes [arrayIndex].quote;
    document.getElementById("author").innerHTML = quotes [arrayIndex].author;
}

window.onload = function () {
    generateQuote();
    this.document.getElementById("generate").addEventListener('click', generateQuote);
}