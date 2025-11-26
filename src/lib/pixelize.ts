export function pixelizeImage(canvas: HTMLCanvasElement, img: HTMLImageElement, ratio: number) {
  if (!canvas || !img) return

  canvas.width = 350
  canvas.height = 500

  const ctx = canvas.getContext("2d")
  if (!ctx) return

  ctx.imageSmoothingEnabled = false

  const smallCanvas = reduceImage(img, ratio)
  ctx.drawImage(smallCanvas, 0, 0, smallCanvas.width, smallCanvas.height, 0, 0, canvas.width, canvas.height)
}

export function reduceImage(img: HTMLImageElement, ratio: number) {
  const offscreen = document.createElement("canvas")
  offscreen.width = img.naturalWidth / ratio
  offscreen.height = img.naturalHeight / ratio

  const ctx = offscreen.getContext("2d")
  if (!ctx) return offscreen

  ctx.drawImage(img, 0, 0, offscreen.width, offscreen.height)
  return offscreen
}
