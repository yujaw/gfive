import { Fragment, useState } from "react"
import { FaStar } from 'react-icons/fa'
import { Rating } from '@mui/material'
import { BASE_URL } from "../../api/axios"
import useAuth from "../../hooks/useAuth"
import EditReview from "./edit"

const Review = ({ id, rating, comment, images, user_id, createdat }) => {

    const { auth } = useAuth()

    const [reviewId, setReviewId] = useState('')

    return (
        <Fragment>
            {
                reviewId && (
                    <Fragment>
                        <div className="review-overlay" onClick={() => setReviewId('')} />
                        <EditReview id={id} setReviewId={setReviewId} />
                    </Fragment>
                )
            }
            <div className="item" key={id}>
                <div className="desc">
                    <div className="title">
                        <Rating
                            className="ratings"
                            defaultValue={parseInt(rating)}
                            value={parseInt(rating)}
                            precision={0.5}
                            icon={<FaStar className='icon selected' />}
                            emptyIcon={<FaStar className='icon unselected' />}
                            readOnly
                        />
                        <div className="sub_title">
                            <div className="name">{`${user_id}`}</div>
                            <div className="edit-container">
                                {
                                    user_id === auth?.username ? (
                                        <button
                                            className="edit"
                                            onClick={() => setReviewId(id)}
                                        >
                                            edit
                                        </button>
                                    ) : null
                                }
                            </div>
                        </div>
                    </div>
                    <div className="cont">
                        {comment}
                    </div>
                </div>
                <div className="image-container">
                    {
                        images && images.length > 0 ?
                            images?.map((img, index) => (
                                <img key={index} src={`${BASE_URL}${img}`} alt="rating" />
                            )) : null
                    }
                </div>
                <div className="rev-footer">
                    <span>{new Date(createdat).toLocaleDateString()}</span>
                </div>
            </div>
        </Fragment>
    )
}

export default Review