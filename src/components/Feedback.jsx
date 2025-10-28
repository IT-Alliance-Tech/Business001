import React from 'react'
import styles from '../style'

const Feedback = ({ content }) => {
  return (
    <div className="flex flex-col p-6 rounded-[20px] max-w-[370px] mx-4 my-4 bg-card-gradient feedback-card">
      <p className={`${styles.paragraph} text-white`}>
        {content}
      </p>
    </div>
  )
}

export default Feedback
