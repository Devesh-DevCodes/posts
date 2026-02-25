import React from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const CreatPost = () => {
  const navigate = useNavigate();
  const submitHandler = async (e)=>{
    e.preventDefault()

    const formData = new FormData(e.target);
    await axios.post("http://localhost:3000/create-post" , formData)
    .then((res)=>{
      // e.target.reset();
      navigate("/feed");
      console.log(res)

    }).catch((err)=>{
      console.log(err);
    })

  }
  return (
    <section className='create-post-section'>
        <h1>create post</h1>
        <form onSubmit={submitHandler}>
          <input type="file" name="image" id="" accept='image/*'/>
          <input type="text" name="caption" id="" placeholder='Enter Caption' required/>
          <button type='submit'>Post</button>
        </form>
    </section>
    
  )
}

export default CreatPost