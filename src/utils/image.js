export function processImage(file, { width, height, quality = 0.85, focusY = 0.5 }) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = reject
    reader.onload = () => {
      const img = new Image()
      img.onerror = reject
      img.onload = () => {
        // Target ratio ke hisaab se crop, focusY se upar/neeche ka jhukao
        const targetRatio = width / height
        let sw = img.width
        let sh = img.height
        if (sw / sh > targetRatio) sw = sh * targetRatio
        else sh = sw / targetRatio

        const sx = (img.width - sw) / 2
        const sy = (img.height - sh) * focusY

        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        ctx.imageSmoothingQuality = 'high'
        ctx.fillStyle = '#ffffff' // transparent PNG par kala background na aaye
        ctx.fillRect(0, 0, width, height)
        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, width, height)

        resolve(canvas.toDataURL('image/jpeg', quality))
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}

// Poori image save hoti hai, bas bari ho to chhoti kar di jati hai (crop nahi hota)
export function resizeImage(file, { maxSize = 900, quality = 0.85 } = {}) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = reject
    reader.onload = () => {
      const img = new Image()
      img.onerror = reject
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height))
        const canvas = document.createElement('canvas')
        canvas.width = Math.round(img.width * scale)
        canvas.height = Math.round(img.height * scale)
        const ctx = canvas.getContext('2d')
        ctx.imageSmoothingQuality = 'high'
        ctx.fillStyle = '#ffffff'
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        resolve(canvas.toDataURL('image/jpeg', quality))
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}