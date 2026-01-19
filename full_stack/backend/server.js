import express from 'express';
const app = express();

// app.get('/', (req, res) => {
//     res.send('Server is running');
// });

// give me 5 cocking recipes fiels is id title content

app.get('/api/recipes', (req, res) => {
    const recipes = [
        { id: 1, title: 'Spaghetti Carbonara', content: 'A classic Italian pasta dish made with eggs, cheese, pancetta, and pepper.' },
        { id: 2, title: 'Chicken Tikka Masala', content: 'A rich and creamy Indian curry made with chicken and a tomato-based sauce.' },
        { id: 3, title: 'Beef Tacos', content: 'Delicious tacos filled with seasoned beef, lettuce, and cheese.' },
        { id: 4, title: 'Vegetable Stir Fry', content: 'A quick and healthy dish made with mixed vegetables and soy sauce.' },
        { id: 5, title: 'Pancakes', content: 'Fluffy pancakes served with syrup and butter.' }
    ];
    res.send(recipes);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});