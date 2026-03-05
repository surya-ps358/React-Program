function Wrapper({children,color="green"}){
    return(
        <div style={{color:color, border:"3px solid  red ",width:"300px",marginLeft:"50px"}}>
{children}
        </div>
    );
}
export default Wrapper;



