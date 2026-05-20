export async function sendToTelegram(text) {
    const BOT_TOKEN = '8997592920:AAGjhd9K_Vq4JxYIe6Az6iwXqHAqZ4NL6I8'
    const  CHAT_ID = 5188152723

    const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`

    await fetch(url, {
        method: 'POST',
        headers:{
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            chat_id: CHAT_ID,
            text: text
        })
    })
}