import React from 'react'

type CardProps = {
  title: string;
  text: string;
};

const Card = ({ title, text }: CardProps) => {
  return (
    <div className='bg-[#13151B] px-6 py-4 rounded-xl text-left max-w-200'>
      <div className=''>
        <p className='text-3xl text-[#460F9E] mb-2 max-w-md'>{title}</p>
        <p className='text-xl max-w-2xl'>{text}</p>
      </div>
    </div>
  )
}

export default Card
