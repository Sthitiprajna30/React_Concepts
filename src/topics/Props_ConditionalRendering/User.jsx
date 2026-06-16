const User=(props)=>{
    const { data:{username,age,email,bike}}=props
    console.log(username)
    return(
        <div>
            {
                bike && <img src={bike} alt={username} width={400}/>
            }
            <h1>{username}</h1>
            <hr />
        </div>
    )
}
export default User