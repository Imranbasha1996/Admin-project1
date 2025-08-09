import React, { useEffect } from 'react'
import './List.css'
import { useState } from 'react'
import axios from 'axios';
import { toast } from 'react-toastify';
const List = ({ urlprop }) => {
  let url = 'http://localhost:5000'

  let [list, setList] = useState([])

  let fetchList = async () => {
    let responce = await axios.get(`${url}/api/list`)
    console.log(responce.data)
    if (responce.data) {
      setList(responce.data)
      console.log(list)
    }
    else {
      toast.error('error')
    }
  }
  useEffect(() => {
    fetchList()
  }, [])

  let removemovie = async () => {

    console.log("removemovie")
    let responce = await axios.post(`${url}/api/del`, { id: movieId })
    await fetchList()
    console.log(responce.data)
    if (responce.data.success) {
      toast.success((await responce).data.message)
    } else {
      toast.error('error')
    }
  }


  return (
    <div>
      <div className='list add flex-col'>
        <p>All Movies list</p>
        <div className="list-table">
          <div className="list-table-format title">
            {/* <b>Image</b> */}
            <b>Name</b>
            <b>Category</b>
            <b>List</b>
            {/* <b>Action</b> */}


          </div>
          {
            list.map((item, index) => {
              return (
                <div key={index} className='list-table-format'>
                  <img src={`${url}/images/` + item.image} alt="" />
                  <p>{item.name}</p>
                  <p>{item.category}</p>
                  <p>{item.price}</p>
                  <p onClick={() => removemovie(item._id)} className='cursor'>X</p>

                </div>
              )


            })
          }
        </div>



      </div>

    </div>
  )
}

export default List
