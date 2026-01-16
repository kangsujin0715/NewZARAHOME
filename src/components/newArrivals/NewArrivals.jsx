import React, { useState } from 'react'
import './newArrivals.css'
import newArrivalsList from './newArrivalsList.Date';

const title = {

}


const NewArrivals = () => {
  return (
    <div className={`w-full`}>
      <h2 className='newArrivals-title'>NEW ARRIVALS</h2>
      <ul className='flex items-center justify-center gap-[50px]'>
        <li>A WEEKEND AT EDIE´S</li>
        <li>BEACHWEAR</li>
        <li>SPA COLLECTION</li>
        <li>KIDS</li>
      </ul>
      <div className='flex justify-center mt-[66px] mb-[130px] gap-[24px]'>
        {newArrivalsList.map((newArrivals, index) => <div key={index}>
            <a href="">
              <img className="w-[500px]" src={newArrivals.src} alt={newArrivals.title} />
            </a>
        </div>)}
      </div>
    </div>
  )
}

export default NewArrivals
