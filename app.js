import express from 'express';
import chalk from 'chalk';
import debug from 'debug';
import morgan from 'morgan';

const app = express();
const port = 3000;

app.use(morgan('combined'))

app.get("/", (req,res) => {
    res.send('hello Thanarit')
})

app.listen(port, () => {
    debug('run Thanarit',  chalk.red(port))
})