const contactSlot = document.getElementById('email-contact')
const revealEmail = document.createElement('button')
revealEmail.type = 'button'
revealEmail.textContent = 'Show email'
revealEmail.addEventListener('click', () => {
  // Obfuscation only. The public site must be able to reconstruct the address.
  const codes = [67, 92, 70, 93, 84, 94, 93, 70, 69, 84, 65, 80, 89, 117, 82, 88, 84, 92, 89, 27, 86, 90, 88]
  const address = String.fromCharCode(...codes.map(code => code ^ 53))
  const link = document.createElement('a')
  link.href = 'mailto:' + address
  link.textContent = address
  contactSlot.replaceChildren(link)
  link.focus()
}, { once: true })
contactSlot.replaceChildren(revealEmail)
