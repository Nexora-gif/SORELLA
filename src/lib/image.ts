const MAX_SIDE = 720

/**
 * Convierte la foto elegida en una miniatura JPEG que cabe en el pedido guardado.
 * Todo ocurre en el dispositivo: la imagen no se sube a ningún servidor.
 * Falla si el navegador no sabe abrir el archivo.
 */
export async function toThumbnail(file: File): Promise<string> {
  const url = URL.createObjectURL(file)
  try {
    const image = new Image()
    image.src = url
    await image.decode()

    const scale = Math.min(1, MAX_SIDE / Math.max(image.naturalWidth, image.naturalHeight))
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale))
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale))

    const context = canvas.getContext('2d')
    if (!context) throw new Error('canvas no disponible')
    context.fillStyle = '#fff' // el JPEG no guarda transparencia
    context.fillRect(0, 0, canvas.width, canvas.height)
    context.drawImage(image, 0, 0, canvas.width, canvas.height)
    return canvas.toDataURL('image/jpeg', 0.75)
  } finally {
    URL.revokeObjectURL(url)
  }
}
