const Conditional_Rendering =()=>{
    //!Conditional Rendering
    //1. ternary operator (conditional ? true : false )
    //2.short circuit logical AND (conditional && true ) 
   //if true it will execute ,if false it will not execute
   //3. nullish Operator (null || undefined ?? true)
   //if the statement is null/undefined, it will only execute.
   //4. Optional Chaining ( ? )
   //it belongs to string datatype..
   //if the statement is null/undefined, it will only NOT execute.
  //5.short circuit logical OR (variable = true || default)
  //works for the variable,not for the method..

    // let status ={}
    let status = []

    let value=""
    let res=value || 0
    console.log(res)

    return (
        <div>
            {
                status === true ? <h1>😍Happy</h1> : <h1>😓Sad</h1>
            }
            {
                status && <h1>😏😏😏</h1>
            }
            {
                status ?? <h1>SAD</h1>
            }
            {
                status.toUppercase()
            }
        </div>
    )
}
export default Conditional_Rendering