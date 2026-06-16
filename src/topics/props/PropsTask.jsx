import React from 'react'
import Card from './Card'
// import './App.css'

const PropsTask = () => {
  const data = [
    { username: "Priyanka", posts: "829", following: "201", followers: "124k", img: " https://mewingemoji.com/wp-content/uploads/2024/07/cute-cartoon-dp32.jpg " },
    { username: "Sthitiprajna", posts: "202", following: "180", followers: "89k", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTt9ZVDqxjKoLm9aZBLt_oU9teW_LAxz_GHyMr3_Qjg9JxgLBhFVhhyqfg&s=10" },
    { username: "Alisha", posts: "115", following: "340", followers: "12k", img: " https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZC6dUuGADI_D3Qy_WEwMDBQCoh0FWwj5dITmOeh38hQ&s=10" },
    { username: "Jyotismita", posts: "89", following: "512", followers: "5.6k", img: " https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQk5PQzXEGHbInMHMxODf_XAPzHAT0DxIqfjqHo1EYh4g&s=10 " },
    { username: "Sadhna", posts: "563", following: "290", followers: "45k", img: " https://i.pinimg.com/564x/0e/df/e6/0edfe6cafdb087afb0d185020066ead9.jpg" },
    { username: "Rahul", posts: "204", following: "115", followers: "98k", img: " https://media.craiyon.com/2025-10-02/yMI10diYSjKmQHkOX1z_4Q.webp " },
    { username: "Ritwik", posts: "331", following: "420", followers: "21k", img: " https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgU25zqovFphpNoGecfdSdbNwAITb8NVS8cPD5DSbcYa2OjDkyDSrT5Ae9&s=10 " },
    { username: "Pratik", posts: "72", following: "98", followers: "1.2k", img: " https://clipart-library.com/2024/cartoon-boy-pictures/cartoon-boy-pictures-1.webp " },
    { username: "Soumyashree", posts: "840", following: "610", followers: "210k", img: " https://i.pinimg.com/736x/6f/70/77/6f7077420c740d968ba9d5fe24bdef67.jpg " },
    { username: "Biswajeet", posts: "198", following: "154", followers: "34k", img: " https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdWudbD0dqWlZlqpoEG9BfbTNnRKpt0GU9lB_fI0LR4GLQ2jU0DP7gbHyZ&s=10" }
  ];

  return (
    <div className="page-wrapper">
      <h2 className="page-heading">Profile Cards✨</h2>
      <div className="cards-grid">
        {data.map((user, index) => (
          <Card key={index} user={user} />
        ))}
      </div>
    </div>
  )
}

export default PropsTask