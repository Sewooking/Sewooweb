const quotes = [
    {
        quote: "Black Monster no life",
        author: "Walt Disney",
    },
    {
        quote: "내가 살아있는한 모든게 죽는다.",
        author: "레넥톤",
    },
    {
        quote: "화살 한발로 세상을 평정해주지",
        author: "애쉬",
    },
    {
        quote: "티모대위 준비완료",
        author: "티모",
    },
    {
        quote: "인간 시대의 끝은 도래했다.",
        author: "블리츠크랭크",
    },
    {
        quote: "마술하나 보여줄까",
        author: "샤코",
    },
];

const quote = document.querySelector("#quotes span:first-child");
const author = document.querySelector("#quotes span:last-child");

const todayQuote = quotes[Math.floor(Math.random() *quotes.length)];

quote.innerText = todayQuote.quote;
author.innerText = todayQuote.author;

