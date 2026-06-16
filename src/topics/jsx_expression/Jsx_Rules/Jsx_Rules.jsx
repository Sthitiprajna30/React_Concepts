const Jsx_Rules=()=>{
    // we can write all js code

    let theme=true
    let arr=["Sthiti","Mikyy","Jyoti","Prajna"]
    
    return (
        <div>
            {
                //jsx expression
                //We can access the js but we can't create the js

                //Rules-->
                //1.We can't declare js variables but we can acess it and reinitialise it.
                //2.We can't use conditional statements like if,if-else,else-if,switch ...(use map())
                //3.We can't use loop like for loop, while loop, do-wwhile loop,for-in loop,for-of loop...(use ternary operator)
                //4.template literal string is allowed --->  { `hello${user}` } 
                //5.function declaration is note possible but initialize is possible..
            }
             <button>{theme?"light":"Dark"}</button>
             <ol>
                {
                    arr.map((ele)=>{
                        return <li>{ele}</li>
                    })
                }
             </ol>
        </div>
    )
}
export default Jsx_Rules