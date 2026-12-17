import { useRef, useState } from 'react'
import type { ChangeEvent, DragEvent } from 'react'
import styles from './ImagePicker.module.css'

export interface ImagePickerProps {
  files: File[]
  onChange: (files: File[]) => void
  onRemove?: (index: number) => void
  accept?: string
  multiple?: boolean
  disabled?: boolean
  className?: string
}

const IMAGE_EXTENSIONS = ['.png', '.jpg', '.jpeg', '.webp', '.gif']

function isImageFile(file: File, accept: string): boolean {
  const fileName = file.name.toLowerCase()
  const fileType = file.type.toLowerCase()

  const isImage =
    fileType.startsWith('image/') || IMAGE_EXTENSIONS.some((ext) => fileName.endsWith(ext))

  if (!isImage) return false

  const acceptedTypes = accept
    .split(',')
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean)

  if (acceptedTypes.length === 0 || acceptedTypes.includes('image/*')) {
    return true
  }

  return acceptedTypes.some((pattern) => {
    if (pattern.startsWith('.')) {
      return fileName.endsWith(pattern)
    }
    if (pattern.endsWith('/*')) {
      return fileType.startsWith(pattern.slice(0, -1))
    }
    return fileType === pattern
  })
}

export function ImagePicker({
  files,
  onChange,
  onRemove,
  accept = 'image/*',
  multiple = true,
  disabled = false,
  className,
}: ImagePickerProps) {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [isDragging, setIsDragging] = useState(false)

  const handleOpenDialog = () => {
    if (disabled) return
    inputRef.current?.click()
  }

  const handleFilesSelected = (
    selectedList: FileList | null,
    options?: { filterByAccept?: boolean },
  ) => {
    if (!selectedList || selectedList.length === 0) return

    let nextFiles = Array.from(selectedList)

    if (options?.filterByAccept) {
      nextFiles = nextFiles.filter((file) => isImageFile(file, accept))
    }

    if (nextFiles.length === 0) return

    onChange(multiple ? [...files, ...nextFiles] : [nextFiles[0]])
  }

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    handleFilesSelected(event.target.files)
    event.target.value = ''
  }

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    if (!disabled && !isDragging) {
      setIsDragging(true)
    }
  }

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    setIsDragging(false)
    if (disabled) return
    handleFilesSelected(event.dataTransfer.files, { filterByAccept: true })
  }

  const handleRemoveFile = (indexToRemove: number) => {
    if (onRemove) {
      onRemove(indexToRemove)
      return
    }
    onChange(files.filter((_, index) => index !== indexToRemove))
  }

  const dropzoneClasses = [
    styles.dropzone,
    isDragging && styles.dropzoneDragging,
    disabled && styles.dropzoneDisabled,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={styles.wrapper}>
      <div
        className={dropzoneClasses}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          onChange={handleInputChange}
          className={styles.hiddenInput}
        />

        <p className={styles.hint}>Перетащите или выберите изображения навыка</p>

        <button
          type="button"
          onClick={handleOpenDialog}
          disabled={disabled}
          className={styles.selectButton}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9.20951 10.8372C7.79555 10.8372 6.65137 9.69304 6.65137 8.27909C6.65137 6.86513 7.79555 5.72095 9.20951 5.72095C10.6235 5.72095 11.7676 6.86513 11.7676 8.27909C11.7676 9.69304 10.6235 10.8372 9.20951 10.8372ZM9.20951 7.1163C8.56765 7.1163 8.04672 7.63723 8.04672 8.27909C8.04672 8.92095 8.56765 9.44188 9.20951 9.44188C9.85137 9.44188 10.3723 8.92095 10.3723 8.27909C10.3723 7.63723 9.85137 7.1163 9.20951 7.1163Z"
              fill="#508826"
            />
            <path
              d="M14.7907 22H9.2093C4.15814 22 2 19.8419 2 14.7907V9.2093C2 4.15814 4.15814 2 9.2093 2H12.9302C13.3116 2 13.6279 2.31628 13.6279 2.69767C13.6279 3.07907 13.3116 3.39535 12.9302 3.39535H9.2093C4.92093 3.39535 3.39535 4.92093 3.39535 9.2093V14.7907C3.39535 19.0791 4.92093 20.6047 9.2093 20.6047H14.7907C19.0791 20.6047 20.6047 19.0791 20.6047 14.7907V10.1395C20.6047 9.75814 20.9209 9.44186 21.3023 9.44186C21.6837 9.44186 22 9.75814 22 10.1395V14.7907C22 19.8419 19.8419 22 14.7907 22Z"
              fill="#508826"
            />
            <path
              d="M20.605 6.18606H15.4887C15.1073 6.18606 14.791 5.86978 14.791 5.48838C14.791 5.10699 15.1073 4.79071 15.4887 4.79071H20.605C20.9864 4.79071 21.3026 5.10699 21.3026 5.48838C21.3026 5.86978 20.9864 6.18606 20.605 6.18606Z"
              fill="#508826"
            />
            <path
              d="M18.0463 8.74417C17.6649 8.74417 17.3486 8.42789 17.3486 8.0465V2.93022C17.3486 2.54882 17.6649 2.23254 18.0463 2.23254C18.4277 2.23254 18.744 2.54882 18.744 2.93022V8.0465C18.744 8.42789 18.4277 8.74417 18.0463 8.74417Z"
              fill="#508826"
            />
            <path
              d="M3.32029 19.1628C3.09704 19.1628 2.87378 19.0512 2.74355 18.8558C2.5296 18.5395 2.61332 18.1023 2.9296 17.8884L7.51564 14.8093C8.52029 14.1395 9.90634 14.2139 10.818 14.986L11.1249 15.2558C11.5901 15.6558 12.3808 15.6558 12.8366 15.2558L16.7063 11.9349C17.7017 11.0884 19.2459 11.0884 20.2412 11.9349L21.7575 13.2372C22.0459 13.4884 22.0831 13.9256 21.8319 14.2232C21.5808 14.5116 21.1436 14.5488 20.8459 14.2977L19.3296 12.9953C18.8645 12.5953 18.0738 12.5953 17.618 12.9953L13.7482 16.3163C12.7622 17.1628 11.2087 17.1628 10.2133 16.3163L9.90634 16.0465C9.47843 15.6837 8.77146 15.6465 8.29704 15.9721L3.72029 19.0512C3.59006 19.1256 3.45053 19.1628 3.32029 19.1628Z"
              fill="#508826"
            />
          </svg>
          <span>Выбрать изображения</span>
        </button>
      </div>

      {files.length > 0 && (
        <ul className={styles.fileList} aria-label="Выбранные изображения">
          {files.map((file, index) => (
            <li
              key={`${file.name}-${file.size}-${file.lastModified}-${index}`}
              className={styles.fileItem}
            >
              <span className={styles.fileName}>{file.name}</span>
              <button
                type="button"
                onClick={() => handleRemoveFile(index)}
                disabled={disabled}
                className={styles.removeButton}
                aria-label={`Удалить файл ${file.name}`}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
