const TelegramBot = require('node-telegram-bot-api')
const commands = require('../libs/commands');
const {helpText, invalidCommands} = require('../libs/constant');

class Neurabot extends TelegramBot {
    constructor(token, options) {
        super(token, options)
        this.on('message', (data) => {
        console.log(`invalid command is executed by ${data.from.first_name} => ${data.text}`)
            const isInCommand = Object.values(commands).some(keyword => keyword.test(data.text))
            if(!isInCommand) {
                this.sendMessage(data.from.id, invalidCommands, {
                    reply_markup: {
                        inline_keyboard: [
                            [
                                {
                                    text: 'User guide',
                                    callback_data: 'go_to_help'
                                }
                            ]
                        ]
                    }
                })
            }
        })

        this.on('callback_query', (callback) => {
            const callbackName = callback.data
            if(callbackName == 'go_to_help') {
                this.sendMessage(callback.from.id, helpText)
            }
        })
    }

    getSticker() {
        this.on('sticker', (data) => {
            console.log('getSticker is executed by ->' + data.from.first_name)
            this.sendMessage(data.from.id, data.sticker.emoji)
        })
    }

    getGreeting() {
        this.onText(commands.greetings, (data) => {
            console.log('getGreeting is executed by ->' + data.from.first_name)
            this.sendMessage(data.from.id, 'Hello, what should i help?')
        })
    }

    getFollow() {
        this.onText(commands.follow, (data, after) => {
            console.log('getFollow is executed by ->' + data.from.first_name)
            this.sendMessage(data.from.id, `Your word is: ${after[1]}`)
        })
    }

    getQuote() {
        this.onText(commands.quote, async(data) => {
            console.log('getQuote is executed by ->' + data.from.first_name)
            //ambil data quotes dari internet
            const quoteEndpoint = process.env.QUOTE_ENP

            try {
                const apiCall = await fetch(quoteEndpoint)
                const {quote} = await apiCall.json()
                this.sendMessage(data.from.id, quote)
            } catch(error) {
                console.error(error)
                this.sendMessage(data.from.id, "Please repeat once again... 🙏")
            }
        })
    }

    getNews() {
        this.onText(commands.news, async (data) => {
            console.log('getNews is executed by ->' + data.from.first_name)
            const newsEndpoint = process.env.NEWS_ENP
            try {
                const apiCall = await fetch(newsEndpoint)
                const response = await apiCall.json()
                const maxNews = 2

                this.sendMessage(data.from.id, 'please wait...')
                for(let i = 0; i < maxNews; i++) {
                    const news = response.posts[i]
                    const {title, image, headline} = news
                    this.sendPhoto(data.from.id, image, 
                        {caption: `Title: ${title} \n\n Headline: ${headline}`}
                    )                       
                }
            } catch(error) {
                console.error(error)
            }
        })
    }

    getQuake() {
        const quakeEndpoint = process.env.QUAKE_ENP
        try{
            this.onText(commands.quake, async (data) => {
                console.log('getNews is executed by ->' + data.from.first_name)
                const apiCall = await fetch(quakeEndpoint)
                const response = await apiCall.json()
                const {gempa} = response.Infogempa
                const {Wilayah, Magnitude, Tanggal, Jam, Kedalaman, Shakemap} = gempa
                const imgSourceUrl = process.env.QUAKE_ENP_TEWS + Shakemap
                this.sendPhoto(data.from.id, imgSourceUrl, 
                    {caption: `Latest Earthquake Information ${Tanggal}/${Jam} \n\n Region: ${Wilayah} \n Magnitude: ${Magnitude} \n Deep: ${Kedalaman}`})
            })
        }catch(error) {
            console.error(error)
        }
    }

    getHelp() {
        this.onText(commands.help, async (data) => {
            const botProfile = await this.getMe()
            this.sendMessage(data.from.id, helpText)
        })
    }
}

module.exports = Neurabot