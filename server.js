const express = require('express')
const app = express()
const port = 3000

const posts = [
    {
        title: "Guida introduttiva a Node.js",
        content: "Node.js permette di eseguire JavaScript lato server utilizzando il motore V8.",
        image: "https://example.com/images/nodejs.jpg",
        tags: ["nodejs", "backend", "javascript"]
    },
    {
        title: "Cos'è Express.js",
        content: "Express è un framework minimal per Node.js che semplifica la creazione di API e server web.",
        image: "https://example.com/images/express.jpg",
        tags: ["express", "nodejs", "api"]
    },
    {
        title: "Middleware in Express",
        content: "I middleware sono funzioni che intercettano le richieste prima che arrivino alla route finale.",
        image: "https://example.com/images/middleware.jpg",
        tags: ["express", "middleware", "backend"]
    },
    {
        title: "Creare una REST API",
        content: "Una REST API permette di gestire risorse tramite metodi HTTP come GET, POST, PUT e DELETE.",
        image: "https://example.com/images/rest-api.jpg",
        tags: ["api", "rest", "http"]
    },
    {
        title: "Gestire le route dinamiche",
        content: "Con Express possiamo usare parametri dinamici nelle route, ad esempio /posts/:id.",
        image: "https://example.com/images/routes.jpg",
        tags: ["routing", "express", "web"]
    }
];



app.get('/', (req, res) => {
    res.send('Server del mio blog')
})

app.get('/bacheca', (req, res) => {
    res.json(posts)
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
