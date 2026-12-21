export async function prepareImageUrl(image: Blob | string): Promise<string> {
  if (typeof image === 'string') {
    if (!image.startsWith('blob:')) return image

    const response = await fetch(image)
    if (!response.ok) throw new Error('Не удалось загрузить изображение')
    image = await response.blob()
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onloadend = () => {
      if (typeof reader.result === 'string') resolve(reader.result)
      else reject(reader.error ?? new Error('Не удалось прочитать изображение'))
    }
    reader.readAsDataURL(image)
  })
}
