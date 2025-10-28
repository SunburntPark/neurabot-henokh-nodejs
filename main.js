//simpen library API bot telegram di dalam kelas TelegramBot
require('dotenv').config()
const Neurabot = require('./app/Neurabot')

//process.env bawaan dari node.js buat panggil file .env dan panggil env yang kita butuh 
const token = process.env.TELEGRAM_TOKEN
const options = {
    polling: true
}

//inisiasi class TelegramBot
console.log('running neurabot..')
const neurabot = new Neurabot(token, options)

const main = () => {
    console.log('checking features...')
    neurabot.getSticker()
    neurabot.getGreeting()
    neurabot.getFollow()
    neurabot.getQuote()
    neurabot.getNews()
    neurabot.getQuake()
    neurabot.getHelp()
    console.log('features ready!')
}

main()
console.log('bot is ready now!')