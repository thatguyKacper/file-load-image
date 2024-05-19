function readImageFile(file) {
  const reader = new FileReader()

  return new Promise((resolve, reject) => {
    reader.addEventListener('load', (event) => {
      resolve(event.target.result)
    })

    reader.addEventListener('error', reject)

    reader.readAsDataURL(file)
  })
}

async function showImageFile(file) {
  try {
    const content = await readImageFile(file)
    const image = document.querySelector('#placeholder-image')
    image.src = content
  } catch (error) {
    console.error('Error reading file content:', error)
  }
}

const fileInput = document.querySelector('#select-file')

fileInput.addEventListener('change', (event) => {
  const [file] = fileInput.files

  showImageFile(file)
})
