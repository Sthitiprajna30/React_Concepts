const Jsx_Task = () => 
    {
    const name = "sthiti"          //String
    const age = 22;               //Number
    const isStudent = true;      //Boolean
    const skills = ["HTML", "CSS", "JS", "ReactJs"];    //Array
    const fruits = ["Apple", "Banana", "Orange", "Mango", "Grapes"];

    const user = {
        id: "1",
        name: "Sthiti",
        City: "Bhubaneswar"
    }                        //objects


    const products = [
        {
            id: 1,
            name: "Laptop",
            price: 50000,
        },
        {
            id: 2,
            name: "Mobile",
            price: 25000,
        },
        {
            id: 3,
            name: "Headphones",
            price: 3000,
        },
    ];

    const students = [
        {
            id: 1,
            name: "Rahul",
            skills: ["HTML", "CSS", "React"],
        },
        {
            id: 2,
            name: "Priya",
            skills: ["Java", "Spring"],
        },
    ];

    return (
        <div>
            <h1>{name}</h1>
            <h2>{age}</h2>
            <h3>{isStudent ? "true" : "false"}</h3>
            <div className="arrayList">
                {
                    skills.map((item, index) => {
                        return <p>{item}</p>
                    })
                }
            </div>

            {
                fruits.map((item, index) => {
                    return <h3>{item}:{index}</h3>
                })
            }


            <p>{user.id}</p>
            <p>{user.name}</p>
            <p>{user.City}</p>

            

            {
                products.map((product) => {
                    return (
                        <p key={product.id}>
                            {product.name} -💸{product.price}-
                            {product.price > 30000 ? "Expensive" : "cheap"}
                        </p>
                    );
                })
            }

            {
                students.map((student) => {
                    return (
                        <div>
                            <h2>{student.name}</h2>
                            <ul>
                                 {
                                student.skills.map((skill, index) => {
                                    return (
                                        <p>{} {skill}</p>
                                    )
                                })
                            }
                            </ul>

                           
                        </div>
                    )
                })
            }
        </div>
    )
}
export default Jsx_Task




