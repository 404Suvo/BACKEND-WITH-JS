import express from 'express';

const app = express()

// get a list of 5 jokes

app.get('/jokes', (req, res) => {
    const jokes = [
        {
            id: 1,
            title: 'A first joke',
            content: 'This is a first joke'
        },
        {
            id: 2,
            title: 'A second joke',
            content: 'This is a second joke'
        },
        {
            id: 3,
            title: 'A third joke',
            content: 'This is a third joke'
        },
        {
            id: 4,
            title: 'A fourth joke',
            content: 'This is a fourth joke'
        },
        {
            id: 5,
            title: 'A fifth joke',
            content: 'This is a fifth joke'
        }
    ]
    res.send(jokes)
})

app.get('/',(req, res) => {
    res.send('server is ready')
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Serve at http://localhost:${port}`);
    
})