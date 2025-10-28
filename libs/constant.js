const helpText = 
     `
    Welcome to Neurabot. Please use the following available commands

    -------------

    !help -> to show the guide
    !quote -> generate random quote
    !news -> generate latest news from media
    !quake -> generate earthquake news at the moment
    !halo -> generate greeting text
    !follow [text] -> the bot will follow the text you input

    -------------
    `

const invalidCommands = 'Sorry the command is not exists 🙏'

module.exports = {helpText, invalidCommands}