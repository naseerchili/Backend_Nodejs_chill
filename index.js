require('dotenv').config()
const express = require('express')
const app = express()
const port = 4000

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.get('/twitter', (req, res) => {
    res.send('naseer@gamil.com')
}
)

app.get('/login', (req, res) => {
    res.send('<h1>please login at chili learning</h1>')
}
)

app.get('/youtube', (req, res) => {
    res.send('<h2> Always Chill </h2>')
})
app.listen(process.env.PORT, () => {
    console.log(`Example app listening on port ${port}`)
})
