import React,{useState , useEffect} from 'react'
import axios from 'axios'
const Feed = () => {
    const [posts, setPosts] = useState([
        {
            _id : "1",
            image : "https://images.unsplash.com/photo-1543287921-ea47fe5c13c4?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            caption : "hello",
            date : "2023-01-01",

        }
    ])

    useEffect(()=>{
        axios.get("http://localhost:3000/posts")
        .then((res)=>{
            // console.log(res.data);
            setPosts(res.data.posts);
        })
        .catch((err)=>{
            console.log(err);
        })
    },[])


    return (
        <section className='feed-section'>
        {

            posts.map((post)=>{
                return <div key={post._id} className='post-card'>
                    <img src={post.image} alt="" />
                    <div className='post-details'>
                        <p>{post.caption}</p>
                        <p>{new Date(post.date).toLocaleString('en-IN' , { day : "numeric" , month : "short" , year : "numeric" ,hour12 : true , hour : "numeric"})}</p>
                    </div>
                </div>
            })
        }
        </section>
    )
}

export default Feed
