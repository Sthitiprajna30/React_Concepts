import User from "./User"
const Props_Conditional = () => {

    let data = [
        {
            username: "Sthiti",
            age: 23,
            email="sthiti@gmail.com",
            bike="https://cdn.bikedekho.com/processedimages/revolt-motors/rv-400/source/rv-40069cba261aa690.jpg?tr=w-360"
        }
        ,
         {
            username: "Mikyy",
            age: 22,
            email="miky@gmail.com",
            bike=null
        }
        ,
         {
            username: "Prajna",
            age: 20,
            email="prajna@gmail.com",
            bike="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6SLaKIjOW7gHOdbJr9CoOC6om3cLEmyPI_rMlZEwbcEVX-Gdg_B5C0oM&s=10"
        }

    ]

    return (
        <div>
            {
                data.map((ele)=>{
                    return <user data={ele}/>
                })
             }
        </div>

    )
}
export default Props_Conditional