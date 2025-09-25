import { useRef, useState, Fragment, useEffect } from 'react'
import { FaStar } from 'react-icons/fa'
import { Rating } from '@mui/material'
import { useToast } from '../../hooks/useToast'
import { useNavigate, useLocation } from 'react-router-dom'
import axios, { BASE_URL } from '../../api/axios'

const EditReview = ({ id, setReviewId }) => {
    const navigate = useNavigate()
    const location = useLocation()
    const [removedImages, setRemovedImages] = useState([])
    const [existingImages, setExistingImages] = useState([])
    const [newImages, setNewImages] = useState([])
    const imageRef = useRef()
    const [rating, setRating] = useState(0)
    const [comment, setComment] = useState('')

    const successNotification = useToast()

    const handleDragStart = (e, index, type) => {
        e.dataTransfer.setData('text/plain', JSON.stringify({ index, type }))
    }

    const handleDropReorder = (e, targetIndex, targetType) => {
        e.preventDefault()
        const data = JSON.parse(e.dataTransfer.getData('text/plain'))
        const { index: draggedIndex, type: draggedType } = data

        if (draggedType === 'existing' && targetType === 'existing') {
            const reordered = [...existingImages]
            const dragged = reordered.splice(draggedIndex, 1)[0]
            reordered.splice(targetIndex, 0, dragged)
            setExistingImages(reordered)
        } else if (draggedType === 'new' && targetType === 'new') {
            const reordered = [...newImages]
            const dragged = reordered.splice(draggedIndex, 1)[0]
            reordered.splice(targetIndex, 0, dragged)
            setNewImages(reordered)
        }
    }

    // Drag/drop or file select handler
    const handleFileInput = (e) => {
        e.preventDefault()
        const files = Array.from(e?.target?.files || e?.dataTransfer?.files)
        setNewImages((prev) => [...prev, ...files])
    }

    const removeImage = (index, type) => {
        if (type === 'existing') {
            setRemovedImages((prev) => [...prev, existingImages[index].replace(BASE_URL, '')])
            const updated = existingImages.filter((_, i) => i !== index)
            setExistingImages(updated)
        } else if (type === 'new') {
            setRemovedImages((prev) => [...prev, newImages[index]])
            const updated = newImages.filter((_, i) => i !== index)
            setNewImages(updated)
        }
    }

    const handleSubmit = async () => {
        try {
            const formData = new FormData()
            formData.append('id', id)
            formData.append('comment', comment)
            formData.append('rating', rating)

            existingImages.forEach((file) => {
                formData.append('existingImages[]', file)
            })

            newImages.forEach((file) => {
                formData.append('images', file)
            })

            formData.append('removedImages', JSON.stringify(removedImages))

            await axios.patch(`/api/products/reviews/one/${id}`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            })

            navigate(location)
            setReviewId('')
            successNotification("Data Uploaded Successfully")

        } catch (err) {
            console.error('Upload failed: ', err)
        }
    }

    useEffect(() => {
        const fetchData = async () => {
            try {
                const reviews = await axios.get(`/api/products/reviews/one/${id}`)
                
                setRating(reviews?.data.rating)
                setComment(reviews?.data.comment)
                setExistingImages(reviews?.data.images || [])
            } catch (err) {
                console.log(err)
            }
        }
        fetchData()
    }, [id])

    return (
        <Fragment>
            <div className="review-wrapper">
                <div className="rev_navbar">
                    <div className="title">
                        Edit Product Review
                    </div>
                </div>
                <div className="container">
                    <div className="left">
                        <div className="file">
                            <input type="file" accept="image/*" multiple hidden ref={imageRef} onChange={handleFileInput} />

                            {(existingImages.length > 0 || newImages.length > 0) ? (
                                <div
                                    className="image_list"
                                    onDrop={handleFileInput}
                                    onDragOver={(e) => e.preventDefault()}
                                >
                                    {existingImages.map((file, index) => (
                                        <div
                                            key={`existing-${index}`}
                                            className={`image-container ${index === 0 ? 'ind' : ''}`}
                                            draggable
                                            onDragStart={(e) => handleDragStart(e, index, 'existing')}
                                            onDrop={(e) => handleDropReorder(e, index, 'existing')}
                                        >
                                            <img src={`${BASE_URL}${file}`} width={200} alt={`preview-existing-${index}`} />
                                            <button className="remove" onClick={() => removeImage(index, 'existing')}>
                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" fill='white'>
                                                    <path d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z" />
                                                </svg>
                                            </button>
                                        </div>
                                    ))}
                                    {newImages.map((file, index) => (
                                        <div
                                            key={`new-${index}`}
                                            className={`image-container ${index === 0 && existingImages.length === 0 ? 'ind' : ''}`}
                                            draggable
                                            onDragStart={(e) => handleDragStart(e, index, 'new')}
                                            onDrop={(e) => handleDropReorder(e, index, 'new')}
                                        >
                                            <img src={URL.createObjectURL(file)} width={200} alt={`preview-new-${index}`} />
                                            <button className="remove" onClick={() => removeImage(index, 'new')}>
                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" fill='white'>
                                                    <path d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z" />
                                                </svg>
                                            </button>
                                        </div>
                                    ))}
                                    <button onClick={() => imageRef.current.click()}>
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" width={50} height={50}>
                                            <path d="M256 80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 144L48 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l144 0 0 144c0 17.7 14.3 32 32 32s32-14.3 32-32l0-144 144 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-144 0 0-144z" />
                                        </svg>
                                    </button>
                                    <div className='image-container placeholder'></div>
                                    <div className='image-container placeholder'></div>
                                </div>
                            ) : (
                                <div className="image_upload" >
                                    <div
                                        className="input_area"
                                        onDrop={handleFileInput}
                                        onDragOver={(e) => e.preventDefault()}
                                        onClick={() => imageRef.current.click()}
                                    >
                                        <div className="ico">
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512" fill='white'>
                                                <path d="M144 480C64.5 480 0 415.5 0 336c0-62.8 40.2-116.2 96.2-135.9c-.1-2.7-.2-5.4-.2-8.1c0-88.4 71.6-160 160-160c59.3 0 111 32.2 138.7 80.2C409.9 102 428.3 96 448 96c53 0 96 43 96 96c0 12.2-2.3 23.8-6.4 34.6C596 238.4 640 290.1 640 352c0 70.7-57.3 128-128 128l-368 0zm79-217c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l39-39L296 392c0 13.3 10.7 24 24 24s24-10.7 24-24l0-134.1 39 39c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-80-80c-9.4-9.4-24.6-9.4-33.9 0l-80 80z" />
                                            </svg>
                                        </div>
                                        <div className="msg">Upload a File</div>
                                        <div className="sub">Drag and Drop Files Here</div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="right">
                        <div className="container">
                            <div className="input">
                                <div className="title">Rating</div>
                                <Rating
                                    className="ratings"
                                    defaultValue={0}
                                    value={rating}
                                    onChange={(e, newRating) => {
                                        setRating(newRating)
                                    }}
                                    icon={<FaStar className='icon selected' />}
                                    emptyIcon={<FaStar className='icon unselected' />}
                                />
                            </div>
                            <div className="input">
                                <div className="title">Comment</div>
                                <textarea name="comment" value={comment} onChange={(e) => setComment(e.target.value)}></textarea>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="rev_footer">
                    <button className="submit" onClick={handleSubmit}>
                        Submit
                    </button>
                </div>
            </div>
        </Fragment>
    )
}

export default EditReview