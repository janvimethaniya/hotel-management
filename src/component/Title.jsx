import React from 'react'

const Title = ({title,subTitle,align,font}) => {
  return (
   <div
  className={`flex flex-col justify-center items-center text-center 
  ${align === "left" ? "md:items-start md:text-left" : ""} 
  space-y-1 mb-0`}   // ensure no bottom margin
>

      <h1 className={`text-4xl md:text=[40px] ${"font" || "font-playfair"}`}>{title}</h1>
      <p>{subTitle}</p>
      <p>{font}</p>
    </div>
  )
}

export default Title
