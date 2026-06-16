import Child from "./Child"
const Parent=()=>{
  const data =["Sthiti","Prajna","Mikyy"]
    return (
      <div>
        <Child name="Sthiti" />
        <Child name="Prajna" />
        <Child name="Mikyyy" />
        <Child/>
      </div>
    )
}
export default Parent