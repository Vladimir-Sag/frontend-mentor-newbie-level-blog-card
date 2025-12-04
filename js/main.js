const learningLink = document.getElementById('learningLink')
const htmlLink = document.getElementById('htmlLink')

learningLink.addEventListener('click',(e)=>{
    e.preventDefault()
    showNotification('You have followed the "Learning" link.')
})

htmlLink.addEventListener('click',(e)=>{
    e.preventDefault()
    showNotification('You have followed the "HTML & CSS foundations" link.')
})

function showNotification(message){
    const messageContainer = document.createElement('div')
    messageContainer.textContent = message
    
    messageContainer.style.position = "fixed";
    messageContainer.style.top = "20px";
    messageContainer.style.padding = "12px 20px";
    messageContainer.style.background = "var(--Gray-500)";
    messageContainer.style.color = "var(--White)";
    messageContainer.style.borderRadius = "8px";
    messageContainer.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";
    messageContainer.style.fontSize = "16px";
    messageContainer.style.zIndex = "9999";
    messageContainer.style.left = "50%";
    messageContainer.style.transform = "translateX(-50%)";

    document.body.appendChild(messageContainer)
    setTimeout(()=>{
        messageContainer.remove()
    },3000)
}