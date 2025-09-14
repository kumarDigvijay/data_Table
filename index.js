const express = require('express');
const app = express();
const port = 3000;
const mongoose = require('mongoose')
const cors = require('cors')
const User = require('./models/user.Model')

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors())
app.use(express.static('public'))


mongoose.connect("mongodb://127.0.0.1:27017/dataTables")
  .then(() => console.log("dataconnection established"))
  .catch(err => console.log(err.message))


app.get('/', async (req, res) => {
  const contacts = await User.find()
  res.render('index', { contacts })
})

//get all users
app.get('/api/users', async (req, res) => {
  const users = await User.find();
  res.json({ data: users })
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
}); 