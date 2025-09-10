import  { useState } from 'react';
import searcimg from '../FMFimages/personalflight.jpg';
import '../FMFsearchcomponent/search.css';

function Search({getdata}) {
    const [userData, setuserData] = useState({
        from: '',
        to: '',
        date: ''
    })
    function handleChange(e) {
        const { name, value } = e.target

        setuserData({
            ...userData,
            [name]: value
        })
    }
    function handelClick(e) {
        e.preventDefault()
        getdata(userData.from,userData.to,userData.date)
        
        setuserData({
            from: '',
            to: '',
            date: ''
        })

    }
    return (
        <>
        <div className='mainsearchbox'>
            <div className="imgbox">
                <p>Where would you want to go?</p>
                <h5>Book a Flight</h5>
                <img src={searcimg} alt="" />
            </div>
            <div className="findflight">
                <form action="">
                    <label htmlFor="">From</label>
                    <input type="text" placeholder='Chennai' onChange={handleChange} value={userData.from} name='from' />
                    <label htmlFor="">To</label>
                    <input type="text" placeholder='Mumbai' onChange={handleChange} value={userData.to} name='to' />
                    <label htmlFor="">Date</label>
                    <input type="Date" onChange={handleChange} value={userData.date} name='date' />
                    <button type='submit' onClick={handelClick}>Search</button>
                </form>
            </div>
        </div>
        
        </>

    )
}

export default Search