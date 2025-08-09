import React, { useEffect, useState } from 'react'

import axios from 'axios'

import { use } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';



const Bookings = ({ urlprops }) => {
    let url = 'http://localhost:5000'
    let [image, setImage] = useState(false)
    let [data, setData] = useState({
        name: '',
        description: '',
        category: '',
        Ticket: ''


    })

    let onChangeHandler = (event) => {
        let name = event.target.name
        let value = event.target.value
        setData(data => ({ ...data, [name]: value }))
    }


    let onSubmitHandler = async (e) => {
        e.preventDefault()
        let formdata = new FormData()
        formdata.append('name', data.name)
        formdata.append('description', data.description)
        formdata.append('category', data.category)
        formdata.append('Ticket', data.price)
        let response = await axios.post(`http://localhost:5000/api/add`, FormData)
        if (response.data.success === true) {
            // console.log('entered if block');
            setData({
                name: "",
                description: "",
                price: "",
                category: "Salad"
            })
            // console.log("data is:", data)
            setImage(false)
            toast.success(response.data.message);
        }
        else {
            //fooddata is not got added  to database.
            console.log('movie data not add in database')
            toast.error(response.data.message);
        }
    }


    return (
        <div className='add'>
            <form className='flex-col' action="" onSubmit={onSubmitHandler}>
                {/* <div className="add-image-upload flex-col">
                <p>Upload Image</p>
                <label htmlFor="image">
                    <img src={assets.upload_area} alt="" />
                </label>
                <input type="file" id="image" hidden required />


            </div> */}
                <div className="add-product-name flex-col">
                    <p>Movie Name</p>
                    <input onChange={onChangeHandler} type="text" name='name' placeholder='Type here' />

                </div>
                <div className="add-product-description flex-col">
                    <p>Movie Description</p>
                    <textarea onChange={onChangeHandler} name="description" id="" rows="6" placeholder='Write Content here' required>

                    </textarea>
                </div>
                <div className="add-category-price">
                    <div className="add-category flex-col">
                        <p>Movie Category</p>
                        <select onChange={onChangeHandler} name="category" id="">



                            <option value="Telugu">Telugu</option>
                            <option value="Hindi">Hindi</option>
                            <option value="Kanada">Kanada</option>
                            <option value="English ">English</option>
                            <option value="Tamil">Tamil</option>







                        </select>
                    </div>
                    <div className="add-price flex-col">
                        <p>Ticket Price</p>
                        <input onChange={onChangeHandler} type="Number" name='price' placeholder='$20' />


                    </div>
                </div>
                <button type='submit' className='add-btn'>Book Now</button>


            </form>

        </div>
    )
}

export default Bookings
