import express from "express";
import cors from "cors";
import tasksRouter from './src/routes/tasks.routes.js'
import usersRouter from './src/routes/users.routes.js'

const app = express()
app.use(cors())
app.use(express.urlencoded({ extended: true }))
const port = 3001

app.get('/', (req, res) => {
  res
    .status(200)
    .json({
      mns: "Hola mundo"
    })
});

app.use('/tasks', tasksRouter)
app.use('/users', usersRouter)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
